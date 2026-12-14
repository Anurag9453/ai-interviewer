import type { PaymentProvider } from "@ai/core";

export interface ActiveSubscriptionRow {
  id: string;
  user_id: string;
  provider_subscription_id: string | null;
  status: string;
  cancel_at_period_end: boolean;
  current_period_end: string | null;
}

export interface SubscriptionCancelStore {
  findActiveSubscription(userId: string): Promise<ActiveSubscriptionRow | null>;
  markCancelAtPeriodEnd(subscriptionId: string, userId: string): Promise<void>;
}

export type CancelSubscriptionOutcome =
  | { ok: true; subscriptionId: string; cancelAtPeriodEnd: true; currentPeriodEnd: string | null }
  | { ok: false; code: "no_active_subscription" | "already_cancelling" | "missing_provider_id" | "provider_error" };

/**
 * Cancels the caller's active subscription at the end of its current billing
 * cycle. Never claws back already-granted credits — the user keeps their
 * balance and access until `current_period_end`, and Razorpay stops future
 * charges.
 */
export async function cancelActiveSubscription(
  userId: string,
  store: SubscriptionCancelStore,
  provider: Pick<PaymentProvider, "cancelSubscription">,
): Promise<CancelSubscriptionOutcome> {
  const active = await store.findActiveSubscription(userId);
  if (!active || active.status !== "active") {
    return { ok: false, code: "no_active_subscription" };
  }
  if (active.cancel_at_period_end) {
    return { ok: false, code: "already_cancelling" };
  }
  if (!active.provider_subscription_id) {
    return { ok: false, code: "missing_provider_id" };
  }

  try {
    await provider.cancelSubscription({
      providerSubscriptionId: active.provider_subscription_id,
      cancelAtCycleEnd: true,
    });
  } catch {
    return { ok: false, code: "provider_error" };
  }

  await store.markCancelAtPeriodEnd(active.id, userId);
  return {
    ok: true,
    subscriptionId: active.id,
    cancelAtPeriodEnd: true,
    currentPeriodEnd: active.current_period_end,
  };
}
