import Link from "next/link";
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
import { SiteIntro } from "@/components/marketing/SiteIntro";

export default function MarketingHomePage() {
  return (
    <>
      <SmoothScroll />
      <SiteIntro />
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
                {brand.shortName} is an intelligent visualiser that turns
                prompts, information and connected sources into clear, editable
                diagrams.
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
