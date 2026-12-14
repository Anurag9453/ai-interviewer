import { test } from "node:test";
import assert from "node:assert/strict";
import { FakePaymentProvider } from "@ai/core";
import {
  cancelActiveSubscription,
  type ActiveSubscriptionRow,
  type SubscriptionCancelStore,
} from "./subscription-cancel.js";

function makeStore(row: ActiveSubscriptionRow | null): SubscriptionCancelStore & { markedIds: string[] } {
  const markedIds: string[] = [];
  return {
    markedIds,
    async findActiveSubscription() {
      return row;
    },
    async markCancelAtPeriodEnd(id) {
      markedIds.push(id);
    },
  };
}

test("cancels an active subscription at cycle end and marks cancel_at_period_end", async () => {
  const store = makeStore({
    id: "sub-row-1",
    user_id: "user-1",
    provider_subscription_id: "sub_rzp_123",
    status: "active",
    cancel_at_period_end: false,
    current_period_end: "2026-10-10T00:00:00Z",
  });
  const provider = new FakePaymentProvider();

  const res = await cancelActiveSubscription("user-1", store, provider);
  assert.deepEqual(res, {
    ok: true,
    subscriptionId: "sub-row-1",
    cancelAtPeriodEnd: true,
    currentPeriodEnd: "2026-10-10T00:00:00Z",
  });
  assert.deepEqual(provider.subscriptionsCancelled, [
    { providerSubscriptionId: "sub_rzp_123", cancelAtCycleEnd: true },
  ]);
  assert.deepEqual(store.markedIds, ["sub-row-1"]);
});

test("returns no_active_subscription when user has no active subscription", async () => {
  const store = makeStore(null);
  const provider = new FakePaymentProvider();

  const res = await cancelActiveSubscription("user-1", store, provider);
  assert.deepEqual(res, { ok: false, code: "no_active_subscription" });
  assert.equal(provider.subscriptionsCancelled.length, 0);
  assert.equal(store.markedIds.length, 0);
});

test("returns already_cancelling when cancel_at_period_end is already true", async () => {
  const store = makeStore({
    id: "sub-row-1",
    user_id: "user-1",
    provider_subscription_id: "sub_rzp_123",
    status: "active",
    cancel_at_period_end: true,
    current_period_end: "2026-10-10T00:00:00Z",
  });
  const provider = new FakePaymentProvider();

  const res = await cancelActiveSubscription("user-1", store, provider);
  assert.deepEqual(res, { ok: false, code: "already_cancelling" });
  assert.equal(provider.subscriptionsCancelled.length, 0);
  assert.equal(store.markedIds.length, 0);
});

test("returns provider_error and does not mutate DB if provider call throws", async () => {
  const store = makeStore({
    id: "sub-row-1",
    user_id: "user-1",
    provider_subscription_id: "sub_rzp_123",
    status: "active",
    cancel_at_period_end: false,
    current_period_end: null,
  });
  const failingProvider = {
    async cancelSubscription() {
      throw new Error("razorpay 502");
    },
  };

  const res = await cancelActiveSubscription("user-1", store, failingProvider);
  assert.deepEqual(res, { ok: false, code: "provider_error" });
  assert.equal(store.markedIds.length, 0);
});
