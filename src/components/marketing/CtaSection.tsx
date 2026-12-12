import Link from "next/link";
import { CanvasLink } from "@/components/auth/CanvasLink";
import { brand } from "@/config/brand";
import { authConfig } from "@/config/auth";
import { siteConfig } from "@/config/site";

const CTA_LINKS = [
  { label: "Contact Us", href: `mailto:${siteConfig.email}` },
  { label: "Pricing", href: "/pricing" },
  { label: "Companion", href: "/companion" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

/** Frame 26 — 1360×445, links in Frame 137. */
export function CtaSection() {
  return (
    <section
      className="landing-cta"
      id="cta"
      aria-labelledby="landing-cta-title"
    >
      <div className="landing-cta-inner">
        <div className="landing-cta-card" data-reveal>
          <div className="landing-cta-media" aria-hidden />
          <h2 id="landing-cta-title" className="landing-cta-title">
            Ready to see it differently?
          </h2>
          <p className="landing-cta-subtitle">
            Bring your ideas, information, and complexity to{" "}
            {brand.shortName}—and turn them into something you can see,
            understand, and explore.
          </p>
          <CanvasLink href={authConfig.routes.signup} className="landing-cta-btn">
            Visualise with {brand.shortName}
          </CanvasLink>
          <nav className="landing-cta-links" aria-label="More">
            {CTA_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="landing-cta-link">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
