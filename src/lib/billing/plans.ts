import { z } from "zod";

export const paidPlan = z.enum(["pro", "pro2"]);
export const billingPeriod = z.enum(["monthly", "yearly"]);

export type PaidPlanId = z.infer<typeof paidPlan>;
export type BillingPeriod = z.infer<typeof billingPeriod>;

export const planNames = { pro: "Pro", pro2: "Pro Cloud" } as const;
export const periodUnits = { monthly: "month", yearly: "year" } as const;

export function billingSelection(params: Pick<URLSearchParams, "get">) {
  const plan = paidPlan.safeParse(params.get("plan") ?? "pro");
  const period = params.get("period") ?? params.get("cadence") ?? "monthly";
  const interval = billingPeriod.safeParse(period === "annual" ? "yearly" : period);
  if (!plan.success || !interval.success) return null;
  return { plan: plan.data, period: interval.data };
}

export function checkoutPath(mode: "start" | "ready" | "expired" | "invalid", plan: PaidPlanId, period: BillingPeriod) {
  return "/checkout?" + new URLSearchParams({billing: mode, plan, period});
}
