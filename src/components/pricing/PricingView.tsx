"use client";

import { CalendarCheck, CreditCard, ShieldCheck, UsersRound } from "lucide-react";
import { CanvasLink } from "@/components/auth/CanvasLink";
import { PlanPicker } from "@/components/marketing/PlansSection";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  compareRows,
  pricingPlans,
  type BillingPeriod,
} from "@/lib/pricing";

const pricingTrust = [
  { title: "No card required", icon: CreditCard },
  { title: "Cancel anytime", icon: CalendarCheck },
  { title: "Your data stays yours", icon: ShieldCheck },
  { title: "Built for teams", icon: UsersRound },
];

// Preserve bookmarks from earlier pricing checkouts.
function BillingQuery({ onChange }: { onChange: (period: BillingPeriod) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    if (params.has("billing")) {
      window.location.replace("/checkout?" + params.toString());
      return;
    }
    onChange(params.get("period") === "yearly" || params.get("cadence") === "annual" ? "yearly" : "monthly");
  }, [params, onChange]);
  return null;
}

export function PricingView() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <>
      <Suspense fallback={null}>
        <BillingQuery onChange={setBilling} />
      </Suspense>
      <PlanPicker period={billing} setPeriod={setBilling} pricingPage />

      <section
        className="pricing-trust"
        aria-label="Why Drawsy AI"
        data-reveal
        data-reveal-stagger
      >
        {pricingTrust.map(({ title, icon: Icon }) => (
          <div key={title} className="pricing-trust-item" data-reveal-child>
            <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
            <span className="pricing-trust-title">{title}</span>
          </div>
        ))}
      </section>

      <section className="pricing-compare" id="compare" data-reveal>
        <div className="pricing-compare-head">
          <h2 className="pricing-compare-title"><span>Choose</span> what fits how you work</h2>
          <p className="pricing-lead">
            Compare Free, Pro, Pro Cloud and Enterprise.
          </p>
        </div>

        <p className="pricing-swipe">Swipe to compare all plans →</p>
        <div className="pricing-table-wrap" tabIndex={0} role="region" aria-label="Plan comparison">
          <table className="pricing-table">
            <caption className="sr-only">Compare Drawsy AI plan features</caption>
            <thead>
              <tr>
                <th scope="col">Features</th>
                {pricingPlans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td>{row.free}</td>
                  <td>{row.pro}</td>
                  <td>{row.pro2}</td>
                  <td>{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CanvasLink href={siteConfig.appUrl} className="pricing-compare-cta landing-plans-cta is-primary">
          Start building free
        </CanvasLink>
      </section>
    </>
  );
}
