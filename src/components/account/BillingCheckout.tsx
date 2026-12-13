"use client";

import { checkoutHref, pricingPlans } from "@/lib/pricing";
import { completeAuthRedirect } from "@/lib/auth/redirect";
import { clearRevokedSession } from "@/lib/auth/logout";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getIdToken } from "firebase/auth";
import type { z } from "zod";

import { getDrawsyAuth } from "@/lib/auth/firebase";
import { notifyAccountChanged } from "@/lib/auth/accountEvents";
import { completeProviderSignIn, ensureDrawsySession, getFirebaseAuthErrorCode } from "@/lib/auth/google";
import { getDrawsyCanvasOrigin } from "@/lib/auth/canvasHandoff";

import {
  billingError,
  checkoutCatalog,
  checkoutVerification,
  recurringCheckout,
} from "@/lib/billing/client";
import {
  billingSelection,
  checkoutPath,
  periodUnits,
  planNames,
  type BillingPeriod,
  type PaidPlanId,
} from "@/lib/billing/plans";

type CheckoutPrice = z.infer<typeof checkoutCatalog>["variants"][number] & { session: string };
type CheckoutReference = { subscriptionId: string } | { orderId: string };
type PaymentProof = { paymentId: string; signature: string };
type ConfirmedSubscription = {
  plan: PaidPlanId;
  scheduled: boolean;
};

const pendingOrderKey = "drawsy_billing_pending_order";
const pendingSubscriptionKey = (plan: PaidPlanId, period: BillingPeriod) =>
  `drawsy_billing_pending_subscription_${plan}_${period}`;

type RazorpaySuccess = {
  razorpay_payment_id: string;
  razorpay_subscription_id: string;
  razorpay_signature: string;
};

type RazorpayFailure = {
  error?: { description?: string; reason?: string };
};

type RazorpayInstance = {
  open: () => void;
  on: (event: "payment.failed", handler: (e: RazorpayFailure) => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

let scriptLoad: Promise<void> | undefined;

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  scriptLoad ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      window.clearTimeout(timeout);
      script.remove();
      reject(new Error("The payment window could not load. Try again."));
    };
    const timeout = window.setTimeout(fail, 15_000);
    script.src = CHECKOUT_SCRIPT;
    script.async = true;
    script.addEventListener("load", () => {
      window.clearTimeout(timeout);
      if (window.Razorpay) resolve();
      else fail();
    }, { once: true });
    script.addEventListener("error", fail, { once: true });
    document.body.append(script);
  }).catch((error: unknown) => {
    scriptLoad = undefined;
    throw error;
  });
  return scriptLoad;
}

function rememberCheckout(key: string, value: string | null) {
  try {
    if (value) sessionStorage.setItem(key, value);
    else sessionStorage.removeItem(key);
  } catch {
    // The backend still tracks the checkout if browser storage is unavailable.
  }
}

async function verifyCheckout(
  body: CheckoutReference & Partial<PaymentProof>,
  signal: AbortSignal,
) {
  const response = await fetch("/api/billing/verify", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok) {
    const error = await billingError(response, "We could not confirm this checkout yet.");
    return { ok: false as const, status: response.status, message: error.message };
  }
  const decoded = checkoutVerification.safeParse(await response.json());
  if (!decoded.success) throw new Error("We could not confirm this checkout yet.");
  return { ok: true as const, data: decoded.data };
}

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const finish = () => {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    };
    const timer = window.setTimeout(finish, ms);
    signal.addEventListener("abort", finish, { once: true });
  });

export function BillingCheckout() {
  const params = useSearchParams();
  const mode = params.get("billing");
  const selection = billingSelection(params);
  if (!selection || (mode !== "ready" && mode !== "start")) {
    return <section className="checkout-panel result">
      <h1>This checkout link has expired</h1>
      <p>Choose your plan again to start a fresh checkout.</p>
      <a className="pay" href={selection ? checkoutHref(selection.plan, selection.period) : "/pricing"}>Start again</a>
    </section>;
  }
  const { plan, period } = selection;
  return <CheckoutFlow key={[mode, plan, period].join("-")} mode={mode} plan={plan} period={period} />;
}

function CheckoutFlow({ mode, plan, period }: {
  mode: "ready" | "start";
  plan: PaidPlanId;
  period: BillingPeriod;
}) {
  const [busy, setBusy] = useState(mode === "start");
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState<ConfirmedSubscription | null>(null);
  const [price, setPrice] = useState<CheckoutPrice | null>(null);
  const [priceFailed, setPriceFailed] = useState(false);
  const [firstChargeAt, setFirstChargeAt] = useState<number | null>(null);
  const fromCanvas = useSearchParams().get("from") === "canvas";
  const [pending, setPending] = useState<CheckoutReference | null>(null);
  const opening = useRef(false);
  const verification = useRef<AbortController | null>(null);
  const submittedSubscription = useRef<string | null>(null);

  useEffect(() => {
    if (mode !== "ready") return;
    const controller = new AbortController();
    void fetch("/api/billing/catalog?checkout=1", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 401) {
          throw new Error("expired");
        }
        if (!response.ok) throw new Error("catalog");
        const catalog = checkoutCatalog.safeParse(await response.json());
        const selected = catalog.success && catalog.data.available
          ? catalog.data.variants.find((variant) => variant.plan === plan && variant.period === period)
          : undefined;
        const session = response.headers.get("x-checkout-session");
        if (!selected || !session) throw new Error("catalog");
        if (!controller.signal.aborted) setPrice({ ...selected, session });
      })
      .catch(() => {
        if (!controller.signal.aborted) setPriceFailed(true);
      });
    return () => controller.abort();
  }, [mode, plan, period]);

  useEffect(() => {
    if (mode !== "start") return;
    const controller = new AbortController();
    const { signal } = controller;
    const login = () => {
      const target = checkoutPath("start", plan, period);
      window.location.replace("/login?returnTo=" + encodeURIComponent(target));
    };
    async function prepare() {
      const auth = getDrawsyAuth();
      await auth.authStateReady();
      if (signal.aborted) return;
      if (!auth.currentUser) return login();
      const user = await ensureDrawsySession(auth.currentUser);
      const idToken = await getIdToken(user);
      if (signal.aborted) return;
      const response = await fetch("/api/billing/handoff", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ idToken }),
        signal,
      });
      if (signal.aborted) return;
      if (response.status === 401 && auth.currentUser === user) {
        await clearRevokedSession();
        return login();
      }
      if (!response.ok) throw new Error("Billing is temporarily unavailable.");
      window.location.replace(checkoutPath("ready", plan, period));
    }
    void prepare().catch(error => {
      if (signal.aborted) return;
      if (["AUTH_EMAIL_NOT_VERIFIED", "AUTH_EXPIRED"].includes(getFirebaseAuthErrorCode(error))) return login();
      setMessage("We couldn’t connect to billing. Please try again.");
      setBusy(false);
    });
    return () => controller.abort();
  }, [mode, plan, period]);

  const confirmPayment = useCallback(async (
    reference: CheckoutReference,
    proof?: PaymentProof,
  ) => {
    verification.current?.abort();
    const controller = new AbortController();
    verification.current = controller;
    const { signal } = controller;
    const storageKey = "subscriptionId" in reference
      ? pendingSubscriptionKey(plan, period)
      : pendingOrderKey;
    const submitted = "subscriptionId" in reference &&
      submittedSubscription.current === reference.subscriptionId;
    const clearPending = () => {
      rememberCheckout(storageKey, null);
      rememberCheckout(storageKey + "_submitted", null);
      submittedSubscription.current = null;
      setPending(null);
    };

    setBusy(true);
    setPending(reference);
    setMessage("Confirming with Razorpay…");
    try {
      let delay = 1000;
      const deadline = Date.now() + 120_000;
      let result = await verifyCheckout({ ...reference, ...proof }, signal);
      while (!signal.aborted) {
        if (!result.ok) {
          if (result.status === 401) {
            window.location.replace(checkoutHref(plan, period));
            return;
          }
          if (result.status === 403 || result.status === 404) {
            clearPending();
          }
          throw new Error(result.message);
        }
        const { entitlement, checkout } = result.data;
        if (checkout.paymentStatus === "scheduled" ||
            (checkout.paymentStatus === "paid" && entitlement.plan === plan)) {
          clearPending();
          notifyAccountChanged("entitlement-changed");
          setConfirmed({
            plan,
            scheduled: checkout.paymentStatus === "scheduled",
          });
          setMessage("");
          return;
        }
        // The gateway can report success before the backend sees the payment.
        // Only a dismissed window can safely return to an open checkout.
        if (checkout.paymentStatus === "failed" || (checkout.paymentStatus === "open" && !submitted)) {
          clearPending();
          setMessage(checkout.message || "You can return to checkout to continue.");
          return;
        }
        if (Date.now() >= deadline) {
          setMessage("Razorpay is still confirming. Check the status again in a moment.");
          return;
        }
        setMessage("Waiting for Razorpay to confirm…");
        await wait(delay, signal);
        if (signal.aborted) return;
        delay = Math.min(delay * 1.5, 10_000);
        result = await verifyCheckout(reference, signal);
      }
    } catch (error) {
      if (!signal.aborted) {
        const message = error instanceof Error
          ? error.message
          : "We could not confirm this checkout yet.";
        setMessage(`${message} Check the status before trying again.`);
      }
    } finally {
      if (!signal.aborted) {
        opening.current = false;
        setBusy(false);
      }
    }
  }, [plan, period]);

  useEffect(() => {
    if (mode !== "ready") return;
    let timer: number | undefined;
    try {
      const key = pendingSubscriptionKey(plan, period);
      const subscriptionId = sessionStorage.getItem(key);
      submittedSubscription.current = sessionStorage.getItem(key + "_submitted");
      const orderId = period === "monthly" ? sessionStorage.getItem(pendingOrderKey) : null;
      const reference = subscriptionId ? { subscriptionId } : orderId ? { orderId } : null;
      if (reference) {
        timer = window.setTimeout(() => void confirmPayment(reference), 0);
      }
    } catch {
      // Verification still works in this tab without session storage.
    }
    return () => {
      window.clearTimeout(timer);
      verification.current?.abort();
    };
  }, [confirmPayment, mode, plan, period]);

  const begin = async () => {
    if (opening.current || !price || pending) return;
    opening.current = true;
    setBusy(true);
    setMessage("");
    try {
      await loadRazorpay();
      const response = await fetch("/api/billing/subscription", {
        method: "POST",
        headers: { "content-type": "application/json", "x-checkout-session": price.session },
        body: JSON.stringify({ plan, period }),
      });
      if (response.status === 401) {
        window.location.replace(checkoutHref(plan, period));
        return;
      }
      if (response.status === 412) {
        setPrice(null);
        setPriceFailed(true);
        throw new Error("Your billing session changed in another tab.");
      }
      if (!response.ok) {
        throw await billingError(response, "Checkout could not be started.");
      }
      const parsed = recurringCheckout.safeParse(await response.json());
      if (!parsed.success) throw new Error("Subscription checkout is unavailable. Try again.");
      const subscription = parsed.data;
      if (subscription.currency !== price.currency || subscription.amount !== price.amount ||
          subscription.variant.plan !== plan || subscription.variant.period !== period) {
        setPrice(null);
        setPriceFailed(true);
        throw new Error("The subscription price changed.");
      }
      if (!window.Razorpay) throw new Error("The payment window could not load.");
      const reference = { subscriptionId: subscription.subscriptionId };
      rememberCheckout(pendingSubscriptionKey(plan, period), reference.subscriptionId);
      setFirstChargeAt(subscription.firstChargeAt);
      let submitted = false;
      const checkout = new window.Razorpay({
        key: subscription.keyId,
        subscription_id: reference.subscriptionId,
        name: subscription.name,
        description: subscription.description,
        prefill: subscription.prefill,
        theme: { color: "#ff6b35" },
        modal: {
          ondismiss: () => {
            if (!submitted) {
              submitted = true;
              void confirmPayment(reference);
            }
          },
        },
        handler: (payment: RazorpaySuccess) => {
          if (submitted) return;
          submitted = true;
          submittedSubscription.current = reference.subscriptionId;
          rememberCheckout(pendingSubscriptionKey(plan, period) + "_submitted", reference.subscriptionId);
          if (payment.razorpay_subscription_id !== reference.subscriptionId) {
            void confirmPayment(reference);
            return;
          }
          void confirmPayment(reference, {
            paymentId: payment.razorpay_payment_id,
            signature: payment.razorpay_signature,
          });
        },
      });
      checkout.on("payment.failed", (event) => {
        setMessage(
          event.error?.description ||
            "The payment did not go through. You can try again.",
        );
      });
      checkout.open();
    } catch (error) {
      opening.current = false;
      setMessage(
        error instanceof Error ? error.message : "Checkout could not start.",
      );
      setBusy(false);
    }
  };


  const returning = useRef(false);
  const openCanvas = useCallback(async () => {
    if (returning.current) return;
    returning.current = true;
    const target = new URL("/?billing=success", getDrawsyCanvasOrigin()).href;
    // A checkout opened by the canvas already has its own signed-in browser
    // session. Never overwrite it with a different marketing-site account.
    if (fromCanvas) return window.location.replace(target);
    try {
      const auth = getDrawsyAuth();
      await auth.authStateReady();
      if (auth.currentUser) {
        const result = await completeProviderSignIn(auth.currentUser, true);
        if (result.handoffCode) return completeAuthRedirect(result, target);
      }
    } catch {
      // The payment is final even when the separate login handoff fails.
    }
    window.location.replace("/login?returnTo=" + encodeURIComponent(target));
  }, [fromCanvas]);

  useEffect(() => {
    if (!confirmed) return;
    const timer = window.setTimeout(openCanvas, 2100);
    return () => window.clearTimeout(timer);
  }, [confirmed, openCanvas]);

  const selected = pricingPlans.find(item => item.id === plan)!;
  const unit = periodUnits[period];
  const restart = checkoutHref(plan, period);
  if (confirmed) {
    return <section className="checkout-panel result" role="status">
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="36" fill="var(--theme-primary)" />
        <path d="m20 37 11 11 22-25" pathLength="1" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5"/>
      </svg>
      <h1>{confirmed.scheduled ? "Subscription scheduled" : "Payment confirmed"}</h1>
      <p>{confirmed.scheduled ? "Your current access continues until your new plan starts." : "Drawsy AI " + planNames[confirmed.plan] + " is active."} Opening your canvas…</p>
      <button className="pay" onClick={openCanvas}>Open Drawsy AI now</button>
    </section>;
  }

  return <div className="checkout-wrap">
    <a className="back" href={"/pricing?period=" + period}>← Back to plans</a>
    <section className="checkout-panel review">
      <div className="summary">
        <p>Your plan</p>
        <h1>Drawsy AI <span>{selected.name}</span></h1>
        <ul>{selected.features.slice(0, 4).map(feature => {
          const text = typeof feature === "string" ? feature : feature.label;
          return <li key={text}>{text}</li>;
        })}</ul>
      </div>
      <div className="payment">
        <h2>Review your subscription</h2>
        <div className="price">
          <span>{period === "yearly" ? "Yearly" : "Monthly"} total{price && " (" + price.currency + ")"}</span>
          <strong>{price?.displayPrice ?? (priceFailed ? "Unavailable" : "…")}</strong>
        </div>
        {price && <p>Renews every {unit} at {price.displayPrice}. You can cancel auto-renewal in <a className="underline" href={fromCanvas ? "/billing?from=canvas" : "/billing"}>Billing</a>.</p>}
        {firstChargeAt && <p>First scheduled charge on {new Date(firstChargeAt).toLocaleDateString()}.</p>}
        {message && <p role="status" className="notice">{message}</p>}
        {pending ? (
          <button className="pay" disabled={busy} onClick={() => confirmPayment(pending)}>
            {busy ? "Checking payment…" : "Check payment status"}
          </button>
        ) : priceFailed || (mode === "start" && !busy) ? (
          <>
            {priceFailed && <p role="alert">We couldn’t load the current price. Restart checkout to refresh your session.</p>}
            <a className="pay" href={restart}>Restart checkout</a>
          </>
        ) : (
          <button className="pay" disabled={busy || !price} onClick={begin}>
            {mode === "start" || !price ? "Preparing checkout…" : busy ? "Opening Razorpay…" : "Subscribe for " + price.displayPrice + " / " + unit}
          </button>
        )}
        <p className="secure">Secure checkout with <b>Razorpay</b></p>
        <p className="policies">By subscribing, you agree to the <a href="/terms" target="_blank" rel="noopener">Terms</a>, <a href="/refund-policy" target="_blank" rel="noopener">Refund Policy</a> and <a href="/acceptable-use" target="_blank" rel="noopener">Acceptable Use Policy</a>.</p>
      </div>
    </section>
  </div>;
}
