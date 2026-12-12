import Link from "next/link";
import type { Metadata } from "next";
import { seoConfig, socialImage } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { brand } from "@/config/brand";
import { authConfig } from "@/config/auth";
import { LandingNav } from "@/components/marketing/LandingNav";
import { HeroFloatingFrames } from "@/components/marketing/HeroFloatingFrames";
import { HeroScene } from "@/components/marketing/HeroScene";
import { HeroRibbon } from "@/components/marketing/HeroRibbon";
import { AudienceIntroSection } from "@/components/marketing/AudienceIntroSection";
import { AudienceSection } from "@/components/marketing/AudienceSection";
import { ContextSection } from "@/components/marketing/ContextSection";
import { CanDoSection } from "@/components/marketing/CanDoSection";
import { ClaritySection } from "@/components/marketing/ClaritySection";
import { HarnessSection } from "@/components/marketing/HarnessSection";
import { ConnectedSection } from "@/components/marketing/ConnectedSection";
import { AloneSection } from "@/components/marketing/AloneSection";
import { PlansSection } from "@/components/marketing/PlansSection";
import { CtaSection } from "@/components/marketing/CtaSection";
import { FooterSection } from "@/components/marketing/FooterSection";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const preview = {
  title: seoConfig.defaultTitle,
  description: seoConfig.description,
  images: [socialImage],
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...preview, type: "website", siteName: siteConfig.name, url: "/" },
  twitter: { ...preview, card: "summary_large_image", site: siteConfig.social.twitter },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
    {
      "@type": "WebApplication",
      name: siteConfig.name,
      url: siteConfig.appUrl,
      description: seoConfig.description,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web browser",
      image: socialImage.url,
    },
  ],
};

export default function MarketingHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SmoothScroll />
      <main className="landing-page">
      <LandingNav />

      <section className="landing-hero" aria-label="Hero">
        <HeroScene>
          <div className="landing-hero-artboard">
            <HeroFloatingFrames />

            <div className="landing-hero-copy">
              <h1 className="landing-hero-title">
                Drawsy <span className="landing-hero-title-ai">AI</span>
              </h1>

              <p className="landing-hero-subtitle">
                {brand.name} turns prompts and connected information into editable
                diagrams, flowcharts and mind maps you can share with your team.
              </p>
            </div>

            <div className="landing-hero-actions">
              <Link
                href={authConfig.routes.signup}
                className="landing-btn-primary"
              >
                <span className="landing-btn-label">
                  Visualise with {brand.shortName}
                </span>
              </Link>
              <a href="#how-it-works" className="landing-btn-secondary">
                See How it Works
              </a>
            </div>
          </div>
        </HeroScene>
      </section>

      <HeroRibbon />
      <AudienceIntroSection />
      <AudienceSection />
      <CanDoSection />
      <ClaritySection />
      <ContextSection />
      <HarnessSection />
      <ConnectedSection />
      <AloneSection />
      <PlansSection />
      <CtaSection />
      <FooterSection />
    </main>
    </>
  );
}
