import test from "node:test";
import assert from "node:assert/strict";
import { canCancel, cancellationConfirmed, renewalKey } from "../src/lib/billing/renewal.ts";

const item = {
  subscriptionId: "sub_demo", plan: "pro2", period: "monthly",
  providerStatus: "active", chargeAt: 123, cancelAtCycleEnd: false,
};

test("confirmation is bound to the subscription, terms and setup state", () => {
  for (const change of [{ providerStatus: "created" }, { plan: "pro" }, { period: "yearly" },
    { subscriptionId: "sub_other" }, { chargeAt: 456 }]) {
    assert.notEqual(renewalKey(item), renewalKey({ ...item, ...change }));
  }
});

test("only a confirmed stop or explicit absence of a subscription counts", () => {
  const confirmed = recurring => cancellationConfirmed({ recurring }, item.subscriptionId);
  assert.equal(confirmed(undefined), false);
  assert.equal(confirmed(null), true);
  assert.equal(confirmed({ ...item, subscriptionId: "sub_other", cancelAtCycleEnd: true }), false);
  for (const providerStatus of ["created", "authenticated", "active", "pending", "halted", "paused"]) {
    assert.equal(confirmed({ ...item, providerStatus }), false);
  }
  for (const stopped of [{ cancelAtCycleEnd: true }, ...["cancelled", "expired", "completed"].map(providerStatus => ({ providerStatus }))]) {
    assert.equal(canCancel({ ...item, ...stopped }), false);
    assert.equal(confirmed({ ...item, ...stopped }), true);
  }
});
