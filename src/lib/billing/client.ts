import { z } from "zod";

import { billingPeriod, paidPlan } from "@/lib/billing/plans";

const currency = z.enum(["INR", "USD"]);
const paidPeriodEnd = z.number().int().positive().nullable();
export const checkoutCatalog = z.object({
  available: z.boolean(),
  variants: z.array(z.object({
    plan: paidPlan,
    period: billingPeriod,
    amount: z.number().int().positive(),
    currency,
    displayPrice: z.string().min(1),
  })),
});

export const recurringCheckout = z.object({
  keyId: z.string().min(1),
  subscriptionId: z.string().startsWith("sub_"),
  amount: z.number().int().positive(),
  currency,
  name: z.string(),
  description: z.string(),
  prefill: z.object({ name: z.string(), email: z.string() }),
  firstChargeAt: paidPeriodEnd,
  variant: z.object({ plan: paidPlan, period: billingPeriod }),
});

export const checkoutVerification = z.object({
  entitlement: z.object({ plan: z.enum(["free", "pro", "pro2"]) }),
  checkout: z.object({
    paymentStatus: z.enum(["paid", "scheduled", "pending", "failed", "open"]),
    message: z.string().nullable().optional(),
  }),
});

export async function billingError(response: Response, fallback: string) {
  const parsed = z.object({
    message: z.string().optional(),
    error: z.object({ message: z.string().optional() }).optional(),
  }).safeParse(await response.json().catch(() => null));
  const message = parsed.success
    ? (parsed.data.error?.message ?? parsed.data.message)
    : undefined;
  return new Error(message || fallback);
}
