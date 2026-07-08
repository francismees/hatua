type PaymentMethodType = "mpesa" | "tigo_pesa" | "airtel_money" | "halotel_pesa" | "bank";
type PublishTrack = "hourly_queue" | "publish_now_to_feed" | "direct_message";
type SubscriptionTier = "one_child" | "two_children" | "three_children" | "four_plus";

export function formatTzs(amount: number): string {
  return new Intl.NumberFormat("en-TZ", {
    style: "currency",
    currency: "TZS",
    maximumFractionDigits: 0
  }).format(amount);
}

export function subscriptionTierForChildCount(childCount: number): SubscriptionTier {
  if (childCount <= 1) return "one_child";
  if (childCount === 2) return "two_children";
  if (childCount === 3) return "three_children";
  return "four_plus";
}

export function paymentMethodLabel(method: PaymentMethodType): string {
  const labels: Record<PaymentMethodType, string> = {
    mpesa: "M-Pesa",
    tigo_pesa: "Tigo Pesa",
    airtel_money: "Airtel Money",
    halotel_pesa: "Halotel Pesa",
    bank: "Bank"
  };
  return labels[method];
}

export function isSensitivePublishTrack(track: PublishTrack): boolean {
  return track === "direct_message";
}

export function canAppearInFeed(track: PublishTrack): boolean {
  return track === "hourly_queue" || track === "publish_now_to_feed";
}

export * from "./ai-stubs";
export * from "./session-store";
