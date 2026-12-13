"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CheckoutReview from "@/components/account/CheckoutReview";
import { pricingPlans } from "@/lib/pricing";
import type { PaidPlanId } from "@/lib/billing/plans";
import CheckoutSuccess from "@/components/account/CheckoutSuccess";
import styles from "./preview.module.css";

const sampleEmail = "alex@example.com";

export default function Preview() {
  const [plan, setPlan] = useState<PaidPlanId>("pro");
  const [clicked, setClicked] = useState(false);

  const [review, setReview] = useState(false);
  const displayPrice = pricingPlans.find(item => item.id === plan)!.price.monthly;

  return (
    <main className="checkout">
      <Link className="checkout-brand" href="/">
        <Image src="/assets/drawsy-mark.svg" alt="" width={32} height={32} />
        Drawsy AI
      </Link>
      {review ? (
        <CheckoutReview plan={plan} period="monthly" price={{ currency: "USD", displayPrice }}>
          <button type="button" className="pay" onClick={() => setReview(false)}>
            Subscribe for {displayPrice} / month
          </button>
        </CheckoutReview>
      ) : (
        <CheckoutSuccess plan={plan} email={sampleEmail} onOpen={() => setClicked(true)} />
      )}
      <aside className={styles.preview}>
        <button type="button" onClick={() => {
          setClicked(false);
          setReview(!review);
        }}>{review ? "Show success" : "Show review"}</button>
        <select aria-label="Preview plan" value={plan} onChange={event => {
          setPlan(event.target.value === "pro2" ? "pro2" : "pro");
          setClicked(false);
        }}>
          <option value="pro">Pro</option>
          <option value="pro2">Pro Cloud</option>
        </select>
        <small role="status">{clicked ? "Canvas redirect paused for preview" : "Preview only · No payment made"}</small>
      </aside>
    </main>
  );
}
