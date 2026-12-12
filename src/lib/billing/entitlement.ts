import { z } from "zod";

// Only /v1/me grants access. A provider subscription can exist before payment.
const account = z.object({
  entitlement: z.object({
    plan: z.enum(["free", "pro", "pro2"]),
    paidThrough: z.number().nullable().optional(),
    graceUntil: z.number().nullable().optional(),
  }),
});

export function currentAccess(payload: unknown, now = Date.now()) {
  const { plan, paidThrough, graceUntil } = account.parse(payload).entitlement;
  if (plan === "free") return { plan, expiresAt: null };
  const expiresAt = paidThrough == null ? null : Math.max(paidThrough, graceUntil ?? 0);
  if (expiresAt !== null && expiresAt <= now) {
    return { plan: "free" as const, expiresAt: null };
  }
  return { plan, expiresAt };
}
