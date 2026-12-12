"use client";

import Image from "next/image";
import { useState } from "react";
import { pricingIntro, pricingPlans, type BillingPeriod } from "@/lib/pricing";

/** Frame 229 — plans band under the desktop download section. */
export function PlansSection() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  return <PlanPicker period={period} setPeriod={setPeriod} />;
}

type PlanPickerProps = {
  period: BillingPeriod;
  setPeriod: (period: BillingPeriod) => void;
  pricingPage?: boolean;
  activePlan?: "pro" | "pro2";
  proAction?: {
    label: string;
    href: string;
    variant: "primary" | "outline";
    busy: boolean;
    current: boolean;
    subtitle?: string;
  };
};

export function PlanPicker({ period, setPeriod, proAction, activePlan, pricingPage }: PlanPickerProps) {
  const Heading = pricingPage ? "h1" : "h2";
  const PlanHeading = pricingPage ? "h2" : "h3";
  return (
    <section className="landing-plans" id="plans" aria-labelledby="landing-plans-title">
      <div className="landing-plans-frame">
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="min(19vw, 520px)"
          className="landing-plans-cloud landing-plans-cloud-left"
        />
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="min(23vw, 560px)"
          className="landing-plans-cloud landing-plans-cloud-right"
        />
        <div className="landing-plans-stack">
          <div className="landing-plans-head">
            <div className="landing-plans-intro">
              <Heading id="landing-plans-title" className="landing-plans-title">
                <span>
                  <span className="landing-plans-title-accent">Plans</span> for
                  every way
                </span>{" "}
                <span>you work.</span>
              </Heading>
              <p className="landing-plans-lead">
                {pricingPage ? "Start free and upgrade when you need more. Cancel anytime." : pricingIntro}
              </p>
            </div>

            <div
              className="landing-plans-toggle"
              role="group"
              aria-label="Billing period"
            >
              <div className="landing-plans-toggle-row">
                <button
                  type="button"
                  className={
                    period === "monthly"
                      ? "landing-plans-toggle-btn is-active"
                      : "landing-plans-toggle-btn"
                  }
                  aria-pressed={period === "monthly"}
                  onClick={() => setPeriod("monthly")}
                >
                  <span>Monthly Billing</span>
                </button>
                <button
                  type="button"
                  className={
                    period === "yearly"
                      ? "landing-plans-toggle-annual is-active"
                      : "landing-plans-toggle-annual"
                  }
                  aria-pressed={period === "yearly"}
                  onClick={() => setPeriod("yearly")}
                >
                  <span>Annual Billing</span>
                  <span className="landing-plans-off">2 months free</span>
                </button>
              </div>
            </div>
          </div>

          <div className="landing-plans-grid">
            {pricingPlans.map((plan) => {
              const action = plan.id === (activePlan ?? "pro") ? proAction : undefined;
              const primary = (action?.variant ?? plan.ctaVariant) === "primary";
              const paid = plan.id === "pro" || plan.id === "pro2";
              const unit = paid ? (period === "yearly" ? "/year" : "/month") : plan.price.suffix;
              const [first, ...rest] = plan.features;
              return (
                <article className="landing-plans-card" key={plan.id}>
                  <div className="landing-plans-panel">
                    <PlanHeading className={`landing-plans-name${paid ? " landing-plans-name-accent" : ""}`}>
                      {plan.name}{" "}
                      {action?.current && <span className="plan-workspace-label">Current</span>}
                      {plan.badge && <span className="plan-workspace-label">{plan.badge}</span>}
                    </PlanHeading>
                    <p className="landing-plans-sub">{action?.subtitle ?? plan.subtitle}</p>
                    <p className="landing-plans-price">
                      {plan.price[period]}
                      {unit && <span className="landing-plans-price-unit"> {unit}</span>}
                    </p>
                    {paid && <noscript>{plan.price.yearly} per year</noscript>}
                    <a
                      href={action?.busy ? undefined : action?.href ?? plan.ctaHref(period)}
                      aria-disabled={action?.busy || undefined}
                      className={`landing-plans-cta${primary ? " is-primary" : ""}`}
                    >
                      {action?.label ?? plan.cta}
                    </a>
                  </div>
                  {plan.id !== "free" && typeof first === "string" && (
                    <p className="landing-plans-plus">{first}</p>
                  )}
                  <ul className={`landing-plans-features${plan.id === "free" ? "" : " is-bulleted"}`}>
                    {(plan.id === "free" ? plan.features : rest).map((item) => {
                      const text = typeof item === "string" ? item : item.label;
                      return <li key={text}>{text}</li>;
                    })}
                  </ul>
                  {plan.footer && <p className="landing-plans-plus">{plan.footer}</p>}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
