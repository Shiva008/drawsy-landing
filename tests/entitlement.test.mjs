import test from "node:test";
import assert from "node:assert/strict";
import { currentAccess } from "../src/lib/billing/entitlement.ts";

test("checkout attempts never grant access", () => {
  for (const providerStatus of ["created", "pending", "authenticated", "active", "failed", "cancelled"]) {
    const attempt = { recurring: { plan: "pro2", providerStatus }, subscription: { status: providerStatus } };
    for (const plan of ["free", "pro", "pro2"]) {
      assert.equal(currentAccess({ ...attempt, entitlement: { plan } }).plan, plan);
    }
  }
});

test("paid periods and grace expire even if the recorded tier is still paid", () => {
  const entitlement = { plan: "pro2", paidThrough: 500, graceUntil: 600, cancelAtCycleEnd: true };
  assert.equal(currentAccess({ entitlement }, 450).plan, "pro2");
  assert.equal(currentAccess({ entitlement }, 550).plan, "pro2");
  assert.equal(currentAccess({ entitlement }, 600).plan, "free");
  assert.equal(currentAccess({ entitlement: { ...entitlement, plan: "free" } }, 400).plan, "free");
});

test("missing or unrecognised account data is a failed check", () => {
  assert.throws(() => currentAccess({ recurring: { plan: "pro2" } }));
  assert.throws(() => currentAccess({ entitlement: { plan: "unknown" } }));
});
