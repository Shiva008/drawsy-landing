import { NavArrow } from "@/components/NavArrow";
import Image from "next/image";
import type { ReactNode } from "react";
import { periodUnits, type BillingPeriod, type PaidPlanId } from "@/lib/billing/plans";
import { pricingPlans } from "@/lib/pricing";

type Props = {
  plan: PaidPlanId;
  period: BillingPeriod;
  price: { displayPrice: string; currency: string } | null;
  priceFailed?: boolean;
  fromCanvas?: boolean;
  children: ReactNode;
};

export default function CheckoutReview({ plan, period, price, priceFailed, fromCanvas, children }: Props) {
  const selected = pricingPlans.find(item => item.id === plan)!;
  const unit = periodUnits[period];
  return <div className="checkout-wrap">
    <a className="back" href={"/pricing?period=" + period}><NavArrow direction="back" /> Back to plans</a>
    <section className="checkout-panel review">
      <div className="summary">
        <p>Your plan</p>
        <h1>Drawsy AI <span>{selected.name}</span></h1>
        <ul>{selected.features.slice(0, 4).map(feature => {
          const text = typeof feature === "string" ? feature : feature.label;
          return <li key={text}>{text}</li>;
        })}</ul>
        <Image className="plan-mascot" alt="" src="/assets/footer-orange-mascot.png" width={3268} height={2408} sizes="180px" />
      </div>
      <div className="payment">
        <h2>Review your plan</h2>
        <div className="price">
          <span>{period === "yearly" ? "Yearly" : "Monthly"} total{price && " (" + price.currency + ")"}</span>
          <strong>{price?.displayPrice ?? (priceFailed ? "Unavailable" : "…")}</strong>
        </div>
        {price && <p>Renews at {price.displayPrice} per {unit}. Cancel auto-renewal anytime in <a className="underline" href={fromCanvas ? "/billing?from=canvas" : "/billing"}>Billing</a>.</p>}
        {children}
        <p className="secure">Pay securely with <b>Razorpay</b></p>
        <p className="policies">By subscribing, you agree to the <a href="/terms" target="_blank" rel="noopener">Terms</a>, <a href="/refund-policy" target="_blank" rel="noopener">Refund Policy</a> and <a href="/acceptable-use" target="_blank" rel="noopener">Acceptable Use Policy</a>.</p>
      </div>
    </section>
  </div>;
}
