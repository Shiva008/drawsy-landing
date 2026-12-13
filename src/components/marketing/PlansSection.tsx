"use client";

import { useBillingEntitlement } from "@/lib/billing/useBillingEntitlement";
import { CanvasLink } from "@/components/auth/CanvasLink";
import { EnterpriseContact } from "./EnterpriseContact";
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
};

export function PlanPicker({ period, setPeriod, pricingPage }: PlanPickerProps) {
  const { plan: access, refresh } = useBillingEntitlement();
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

          {access === "error" && (
            <p role="status" className="text-center">
              We couldn’t verify your current plan.{" "}
              <button type="button" className="underline cursor-pointer" onClick={refresh}>Check again</button>
            </p>
          )}
          <div className="landing-plans-grid">
            {pricingPlans.map((plan) => {
              const paid = plan.id === "pro" || plan.id === "pro2";
              const current = paid && access === plan.id;
              const checking = paid && access === "checking";
              const failed = paid && access === "error";
              const primary = !current && plan.ctaVariant === "primary";
              const unit = paid ? (period === "yearly" ? "/year" : "/month") : plan.price.suffix;
              const [first, ...rest] = plan.features;
              return (
                <article className="landing-plans-card" key={plan.id}>
                  <div className="landing-plans-panel">
                    <PlanHeading className={`landing-plans-name${paid ? " landing-plans-name-accent" : ""}`}>
                      {plan.name}{" "}
                      {current && <span className="plan-workspace-label">Current</span>}
                      {!current && plan.badge && <span className="plan-workspace-label">{plan.badge}</span>}
                    </PlanHeading>
                    <p className="landing-plans-sub">{plan.subtitle}</p>
                    <p className="landing-plans-price">
                      {plan.price[period]}
                      {unit && <span className="landing-plans-price-unit"> {unit}</span>}
                    </p>
                    {paid && <noscript>{plan.price.yearly} per year</noscript>}
                    {plan.id === "enterprise" ? (
                      <EnterpriseContact href={plan.ctaHref(period)} label={plan.cta} />
                    ) : current || plan.id === "free" ? (
                      <CanvasLink className="landing-plans-cta" href={current ? "/login" : plan.ctaHref(period)}>
                        {current ? "Open Drawsy AI" : plan.cta}
                      </CanvasLink>
                    ) : <a
                      href={checking || failed ? undefined : plan.ctaHref(period)}
                      aria-disabled={checking || failed || undefined}
                      className={`landing-plans-cta${primary ? " is-primary" : ""}`}
                    >
                      {failed ? "Plan unavailable" : checking ? "Checking plan…" : plan.cta}
                    </a>}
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
          <p className="plans-currency">Prices shown in USD. Customers in India are billed in INR. Review your total before subscribing.</p>
        </div>
      </div>
    </section>
  );
}
