"use client";

import { NavArrow } from "@/components/NavArrow";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, CreditCard, Layers, Receipt, Repeat2 } from "lucide-react";
import { currentAccess } from "@/lib/billing/entitlement";
import { canCancel, cancellationConfirmed, renewalKey, type Statement } from "@/lib/billing/renewal";
import { siteConfig } from "@/config/site";
import { getDrawsyAuth } from "@/lib/auth/firebase";
import { ensureDrawsySession } from "@/lib/auth/google";
import { notifyAccountChanged } from "@/lib/auth/accountEvents";
import { billingAccount } from "@/lib/billing/client";
import { planNames } from "@/lib/billing/plans";
import { checkoutHref } from "@/lib/pricing";
import { CanvasLink } from "@/components/auth/CanvasLink";

const date = (value: number) => new Date(value).toLocaleDateString(undefined, { dateStyle: "medium" });

export function Renewal({ fromCanvas, expired }: { fromCanvas: boolean; expired: boolean }) {
  const [statement, setStatement] = useState<Statement>();
  const [now, setNow] = useState(0);
  const [message, setMessage] = useState(expired ? "This link has expired. Reopen Billing from Drawsy AI." : "Checking your subscription…");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [canRetry, setCanRetry] = useState(false);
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
      setNow(Date.now());
      setStatement(data);
      setMessage("");
    }
    void load().catch(() => {
      if (signal.aborted) return;
      setCanRetry(true);
      setMessage("We couldn’t verify this billing session. Reopen Billing from Drawsy AI or contact support.");
    });
    return () => controller.abort();
  }, [expired, fromCanvas]);

  const access = statement && currentAccess(statement, now);
  const expiresAt = access?.expiresAt;
  useEffect(() => {
    if (!expiresAt) return;
    const timer = window.setTimeout(() => setNow(Date.now()), Math.min(86400000, Math.max(1, expiresAt - Date.now())));
    return () => window.clearTimeout(timer);
  }, [expiresAt, now]);

  const recurring = statement?.recurring;
  const incomplete = recurring?.providerStatus === "created";
  const renewable = recurring && canCancel(recurring);
  async function cancel() {
    if (!confirm || !recurring || !renewable || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setMessage("Checking cancellation…");
    try {
      const response = await fetch("/api/billing/subscription", {
        method: "DELETE",
        headers: { "x-checkout-session": session.current, "x-reviewed-renewal": renewalKey(recurring) },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error();
      const data = billingAccount.parse(await response.json());
      if (!cancellationConfirmed(data, recurring.subscriptionId)) throw new Error();
      setNow(Date.now());
      setStatement(data);
      setMessage(incomplete ? "Setup cancelled." : "Auto-renewal is off.");
      notifyAccountChanged("entitlement-changed");
    } catch {
      setStatement(undefined);
      setCanRetry(true);
      setMessage("We couldn’t confirm the change. Check your billing status before trying again.");
    } finally {
      setBusy(false);
      setConfirm(false);
      submitting.current = false;
    }
  }

  const status = recurring?.providerStatus;
  const scheduled = renewable && (status === "active" || status === "authenticated");
  const recovery = renewable && (status === "pending" || status === "halted");
  const paid = access && access.plan !== "free";
  const paidThrough = statement?.entitlement.paidThrough;
  const inGrace = paid && paidThrough != null && paidThrough <= now;
  const label = !renewable ? "Off" : incomplete ? "Setup incomplete" :
    status === "pending" ? "Payment pending" : status === "halted" ? "Payment failed" :
    status === "paused" ? "Paused" : status === "authenticated" ? "Scheduled" : "On";
  const returnLabel = <>Return to Drawsy AI <NavArrow /></>;

  return <>
    {statement && access && <>
      <div className="billing-plan">
        <Layers size={26} aria-hidden />
        <div><p>Current plan</p><h2>{access.plan === "free" ? "Free" : planNames[access.plan]}</h2></div>
        <Link href="/pricing">See plans <NavArrow inline /></Link>
      </div>
      <dl className="billing-details">
        <div><dt><Repeat2 aria-hidden />Auto-renewal</dt><dd>{label}</dd></div>
        {renewable && <div><dt><Receipt aria-hidden />{recurring.plan === access.plan ? "Billing cycle" : "Subscription"}</dt>
          <dd>{recurring.plan !== access.plan && planNames[recurring.plan] + " · "}{recurring.period === "monthly" ? "Monthly" : "Yearly"}</dd></div>}
        {paid && expiresAt && <div><dt><CalendarDays aria-hidden />{inGrace ? "Grace period ends" : "Paid through"}</dt>
          <dd>{date(inGrace ? expiresAt : paidThrough ?? expiresAt)}</dd></div>}
        {scheduled && recurring.chargeAt && <div><dt><CreditCard aria-hidden />Next charge</dt><dd>{date(recurring.chargeAt)}</dd></div>}
      </dl>
      {!renewable && <p>{paid ? "Your paid access continues. No renewal is scheduled." : "No payment is scheduled."}</p>}
      {renewable && !confirm && <>
        {incomplete && (fromCanvas
          ? <p>Reopen checkout from Drawsy AI to finish setup for this account.</p>
          : <a className="back underline" href={checkoutHref(recurring.plan, recurring.period)}>Finish setup <NavArrow inline /></a>)}
        {status === "pending" && <p>Razorpay is confirming your payment. Check here again before starting another subscription.</p>}
        {status === "halted" && <p>Razorpay couldn’t collect your payment. Review your payment details or contact billing support.</p>}
        {status === "paused" && <p>Contact billing support to resume your subscription.</p>}
        {recovery && recurring.recoveryUrl && <a className="back underline" href={recurring.recoveryUrl}>Resolve payment with Razorpay <NavArrow inline /></a>}
        {scheduled && <p>To switch plans or billing periods, turn off auto-renewal and choose a new plan when your paid period ends.</p>}
        <button className="billing-secondary" onClick={() => setConfirm(true)}>{incomplete ? "Cancel setup" : "Cancel auto-renewal"}</button>
      </>}
      {renewable && confirm && <div className="billing-confirm">
        <h2>{incomplete ? "Cancel setup" : "Stop renewals"} for {planNames[recurring.plan]}?</h2>
        <p>{paid && expiresAt ? "You’ll keep access through " + date(expiresAt) + "." : "Any time you’ve already paid for stays available."}</p>
        <button className="billing-secondary" disabled={busy} onClick={cancel}>{busy ? "Cancelling…" : "Confirm cancellation"}</button>
        <button className="billing-secondary" disabled={busy} onClick={() => setConfirm(false)}>{incomplete ? "Keep setup" : "Keep subscription"}</button>
      </div>}
    </>}
    {message && <p role="status">{message}</p>}
    {canRetry && <button className="billing-secondary" onClick={() => window.location.reload()}>Check billing status</button>}
    {!confirm && (fromCanvas || expired ? <a className="pay" href={siteConfig.appUrl}>{returnLabel}</a> :
      <CanvasLink className="pay" href="/login">{returnLabel}</CanvasLink>)}
    <footer>
      <a href={"mailto:" + siteConfig.salesEmail}>Billing support</a>
      <Link href="/refund-policy">Refund policy</Link>
    </footer>
  </>;
}
