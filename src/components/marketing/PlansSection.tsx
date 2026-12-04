"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { authConfig } from "@/config/auth";
import { siteConfig } from "@/config/site";

type BillingPeriod = "monthly" | "annual";

const PRO_MONTHLY = 499;

const freeFeatures = [
  "Unlimited local canvas boards",
  "Local presentations and Kanban",
  "Sign in without moving local work",
  "Public sharing and export",
];

const proFeatures = [
  "10 GB cloud media storage",
  "Cloud sync for every canvas",
  "Presentation sync",
  "Kanban sync",
  "Invite people to Kanban boards",
  "Cloud comments",
];

const enterpriseFeatures = [
  "SAML SSO / SCIM",
  "Advanced security and compliance",
  "Audit logs",
  "Data residency options",
  "Custom connectors",
  "Dedicated support",
  "Custom contracts",
];

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** Frame 229 — plans band under the desktop download section. */
export function PlansSection() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const proAmount =
    period === "annual" ? Math.round(PRO_MONTHLY * 0.8) : PRO_MONTHLY;
  const cadence = period === "annual" ? "annual" : "monthly";

  return (
    <section className="landing-plans" id="plans" aria-labelledby="landing-plans-title">
      <div className="landing-plans-frame">
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="(max-width: 1440px) 19vw, 272px"
          className="landing-plans-cloud landing-plans-cloud-left"
        />
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="(max-width: 1440px) 23vw, 332px"
          className="landing-plans-cloud landing-plans-cloud-right"
        />
        <div className="landing-plans-stack">
          <div className="landing-plans-head">
            <div className="landing-plans-intro">
              <h2 id="landing-plans-title" className="landing-plans-title">
                <span>
                  <span className="landing-plans-title-accent">Plans</span> for
                  every way
                </span>{" "}
                <span>you work.</span>
              </h2>
              <p className="landing-plans-lead">
                Start free and upgrade when you need more. Cancel anytime.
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
                    period === "annual"
                      ? "landing-plans-toggle-annual is-active"
                      : "landing-plans-toggle-annual"
                  }
                  aria-pressed={period === "annual"}
                  onClick={() => setPeriod("annual")}
                >
                  <span>Annual Billing</span>
                  <span className="landing-plans-off">20% Off</span>
                </button>
              </div>
            </div>
          </div>

          <div className="landing-plans-grid">
            <article className="landing-plans-card">
              <div className="landing-plans-panel">
                <h3 className="landing-plans-name">Free</h3>
                <p className="landing-plans-sub">Explore Drawsy</p>
                <p className="landing-plans-price">
                  ₹0<span className="landing-plans-price-unit">/month</span>
                </p>
                <Link
                  href={authConfig.routes.signup}
                  className="landing-plans-cta"
                >
                  <span>Start building free</span>
                </Link>
              </div>
              <ul className="landing-plans-features">
                {freeFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="landing-plans-card">
              <div className="landing-plans-panel">
                <h3 className="landing-plans-name landing-plans-name-accent">
                  Pro
                </h3>
                <p className="landing-plans-sub">
                  For individuals, building more
                </p>
                <p className="landing-plans-price">
                  {formatInr(proAmount)}
                  <span className="landing-plans-price-unit">/month</span>
                </p>
                <Link
                  href={`/billing/start?cadence=${cadence}`}
                  className="landing-plans-cta is-primary"
                >
                  Start Pro
                </Link>
              </div>
              <p className="landing-plans-plus">Everything in Free, plus:</p>
              <ul className="landing-plans-features is-bulleted">
                {proFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="landing-plans-card">
              <div className="landing-plans-panel">
                <h3 className="landing-plans-name">Enterprise</h3>
                <p className="landing-plans-sub">Explore Drawsy</p>
                <p className="landing-plans-price">Custom</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="landing-plans-cta"
                >
                  <span>Contact Sales</span>
                </a>
              </div>
              <p className="landing-plans-plus">Everything in Pro, plus:</p>
              <ul className="landing-plans-features is-bulleted">
                {enterpriseFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
