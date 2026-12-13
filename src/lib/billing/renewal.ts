import type { z } from "zod";
import type { billingAccount } from "./client";

export type Statement = z.infer<typeof billingAccount>;
type Recurring = NonNullable<Statement["recurring"]>;

export function canCancel(item: Recurring) {
  return !item.cancelAtCycleEnd && !["cancelled", "expired", "completed"].includes(item.providerStatus);
}

// Bind confirmation to the terms the customer saw, including incomplete setup.
export function renewalKey(item: Recurring) {
  return [item.subscriptionId, item.plan, item.period, item.providerStatus, item.chargeAt].join(":");
}

export function cancellationConfirmed(data: Statement, subscriptionId: string) {
  const item = data.recurring;
  return item === null || (!!item && item.subscriptionId === subscriptionId && !canCancel(item));
}
