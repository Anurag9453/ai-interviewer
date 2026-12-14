import { NextResponse } from "next/server";
import { RazorpayProvider } from "@ai/core";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { cancelActiveSubscription, type ActiveSubscriptionRow } from "@/lib/subscription-cancel";

/**
 * Self-service subscription cancellation at period end.
 *
 * Calls Razorpay to stop future renewals (`cancel_at_cycle_end = 1`) and
 * records `cancel_at_period_end = true` on the user's active subscription row.
 * Already-granted interview credits are never clawed back.
 */
export async function POST() {
  const missing = (["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET"] as const).filter((k) => !process.env[k]);
  if (missing.length > 0) {
    return NextResponse.json({ error: "billing_not_configured", missingEnv: missing }, { status: 503 });
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });

  const service = createServiceClient();
  const provider = new RazorpayProvider({
    keyId: process.env.RAZORPAY_KEY_ID!,
    keySecret: process.env.RAZORPAY_KEY_SECRET!,
  });

  const outcome = await cancelActiveSubscription(
    userId,
    {
      async findActiveSubscription(uid) {
        const { data } = await service
          .from("subscriptions")
          .select("id, user_id, provider_subscription_id, status, cancel_at_period_end, current_period_end")
          .eq("user_id", uid)
          .eq("status", "active")
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();
        return (data as ActiveSubscriptionRow | null) ?? null;
      },
      async markCancelAtPeriodEnd(subscriptionId, uid) {
        await service
          .from("subscriptions")
          .update({ cancel_at_period_end: true, updated_at: new Date().toISOString() })
          .eq("id", subscriptionId)
          .eq("user_id", uid);
      },
    },
    provider,
  );

  if (!outcome.ok) {
    const status =
      outcome.code === "no_active_subscription" ? 404
      : outcome.code === "already_cancelling" ? 409
      : outcome.code === "missing_provider_id" ? 422
      : 502;
    return NextResponse.json({ error: outcome.code }, { status });
  }

  return NextResponse.json({
    ok: true,
    subscriptionId: outcome.subscriptionId,
    cancelAtPeriodEnd: outcome.cancelAtPeriodEnd,
    currentPeriodEnd: outcome.currentPeriodEnd,
  });
}
