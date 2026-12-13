"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { z } from "zod";
import { siteConfig } from "@/config/site";
import { getDrawsyAuth } from "@/lib/auth/firebase";
import { ensureDrawsySession } from "@/lib/auth/google";
import { notifyAccountChanged } from "@/lib/auth/accountEvents";
import { billingAccount } from "@/lib/billing/client";
import { planNames } from "@/lib/billing/plans";
import { CanvasLink } from "@/components/auth/CanvasLink";

type Statement = z.infer<typeof billingAccount>;
const ended = ["cancelled", "completed", "expired"];
const date = (value: number) => new Date(value).toLocaleDateString(undefined, { dateStyle: "medium" });

export function Renewal({ fromCanvas, expired }: { fromCanvas: boolean; expired: boolean }) {
  const [statement, setStatement] = useState<Statement>();
  const [message, setMessage] = useState(expired ? "This link has expired. Reopen Billing from Drawsy AI." : "Checking your subscription…");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const session = useRef("");
  const submitting = useRef(false);
  useEffect(() => {
    if (expired) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      let reviewedSession: string | null = null;
      // Canvas handoffs already selected the paying account. Do not replace it
      // with a different signed-in account on the marketing origin.
      if (!fromCanvas) {
        const auth = getDrawsyAuth();
        await auth.authStateReady();
        if (signal.aborted) return;
        if (!auth.currentUser) {
          window.location.replace("/login?returnTo=%2Fbilling");
          return;
        }
        const user = await ensureDrawsySession(auth.currentUser);
        const idToken = await user.getIdToken();
        if (user !== auth.currentUser) throw new Error();
        const response = await fetch("/api/billing/session/refresh", {
          signal, method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ idToken }),
        });
        if (!response.ok) throw new Error();
        reviewedSession = response.headers.get("x-checkout-session");
      }
      const response = await fetch("/api/billing/subscription", { signal, cache: "no-store" });
      const tag = response.headers.get("x-checkout-session");
      if (!response.ok || !tag || (!fromCanvas && reviewedSession !== tag)) throw new Error();
      const data = billingAccount.parse(await response.json());
      if (signal.aborted) return;
      session.current = tag;
      setStatement(data);
      setMessage("");
    }
    void load().catch(() => {
      if (!signal.aborted) setMessage("We couldn’t verify this billing session. Reopen Billing from Drawsy AI or contact support.");
    });
    return () => controller.abort();
  }, [expired, fromCanvas]);

  const recurring = statement?.recurring;
  const renewable = recurring && !ended.includes(recurring.providerStatus) && !recurring.cancelAtCycleEnd;
  async function cancel() {
    if (!confirm || !recurring || !renewable || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setMessage("Checking cancellation…");
    try {
      const response = await fetch("/api/billing/subscription", {
        method: "DELETE",
        headers: { "x-checkout-session": session.current, "x-subscription-id": recurring.subscriptionId },
      });
      if (!response.ok) throw new Error();
      const data = billingAccount.parse(await response.json());
      if (data.recurring && (data.recurring.subscriptionId !== recurring.subscriptionId ||
          (!data.recurring.cancelAtCycleEnd && !ended.includes(data.recurring.providerStatus)))) throw new Error();
      setStatement(data);
      setMessage("Auto-renewal is off.");
      notifyAccountChanged("entitlement-changed");
    } catch {
      setStatement(undefined);
      setMessage("We couldn’t confirm the change. Reopen Billing to check the status before trying again.");
    } finally {
      setBusy(false);
      setConfirm(false);
      submitting.current = false;
    }
  }

  return <>
    {statement && <>
      <p>Current access · {statement.entitlement.plan === "free" ? "Free" : planNames[statement.entitlement.plan]}</p>
      {statement.entitlement.paidThrough && <p>Paid through {date(statement.entitlement.paidThrough)}</p>}
      {recurring && <p>{planNames[recurring.plan]} · {recurring.period} · {recurring.providerStatus === "created" ? "Setup incomplete" : recurring.providerStatus}</p>}
      {renewable ? <>
        {recurring.chargeAt && ["active", "authenticated"].includes(recurring.providerStatus) &&
          <p>Next scheduled charge on {date(recurring.chargeAt)}</p>}
        {recurring.recoveryUrl && ["pending", "halted"].includes(recurring.providerStatus) &&
          <a className="back underline" href={recurring.recoveryUrl}>Resolve payment with Razorpay</a>}
        {confirm ? <>
          <p>Stop future renewals for {planNames[recurring.plan]}? You’ll keep access through any paid period.</p>
          <button className="pay" disabled={busy} onClick={cancel}>Confirm cancellation</button>
          <button className="back underline" disabled={busy} onClick={() => setConfirm(false)}>Keep subscription</button>
        </> : <button className="pay" onClick={() => setConfirm(true)}>Cancel auto-renewal</button>}
      </> : !message && <p>No automatic renewal is scheduled.</p>}
    </>}
    <p role="status">{message}</p>
    <p><Link className="underline" href="/pricing">See plans</Link> · <a className="underline" href={"mailto:" + siteConfig.salesEmail}>Billing support</a></p>
    {fromCanvas || expired ? <a className="back" href={siteConfig.appUrl}>Return to Drawsy AI</a> :
      <CanvasLink className="back" href="/login">Return to Drawsy AI</CanvasLink>}
  </>;
}
