import Image from "next/image";
import { LandingNav } from "@/components/marketing/LandingNav";
import { CtaSection } from "@/components/marketing/CtaSection";
import { FooterSection } from "@/components/marketing/FooterSection";
import { CompanionSmartDownloadButton } from "@/components/companion/CompanionSmartDownloadButton";
import { CompanionPlatformLogos } from "@/components/companion/CompanionPlatformLogos";
import { CompanionInstallFlow } from "@/components/companion/CompanionInstallFlow";
import { companionHero } from "@/lib/companion/content";
import { SakuraScene } from "@/components/companion/sakura/SakuraScene";
import { CompanionHelpSection } from "@/components/companion/CompanionHelpSection";

export function CompanionPage() {
  return (
    <main className="landing-page landing-companion-page">
      <LandingNav />

      <section
        className="landing-companion-hero"
        aria-labelledby="companion-hero-title"
      >
        {/* Desktop-43 clouds: image 75 / image 76 use public/companion_coud_2.png (left) and public/companion_coud.png (right). */}
        <div className="landing-companion-hero-bg" aria-hidden>
          <div className="landing-companion-hero-sky">
            {/* Frame 261 > Group 3 */}
            <div className="landing-companion-cloud-group">
            <Image
              src="/companion_coud_2.png"
              alt=""
              width={3564}
              height={1868}
              loading="eager"
              fetchPriority="low"
              sizes="(max-width: 1440px) 65vw, 933px"
              className="landing-companion-cloud landing-companion-cloud-left"
            />
            <Image
              src="/companion_coud.png"
              alt=""
              width={1384}
              height={1708}
              loading="eager"
              fetchPriority="low"
              sizes="(max-width: 1440px) 65vw, 933px"
              className="landing-companion-cloud landing-companion-cloud-right"
            />
            </div>
          </div>
        </div>

        {/* Hero budget: brand eyebrow + headline + one sub + CTAs + platforms + one image */}
        <div className="landing-companion-hero-inner">
          <div className="landing-companion-hero-copy" data-reveal>
            <p className="landing-companion-eyebrow">{companionHero.eyebrow}</p>
            <h1
              id="companion-hero-title"
              className="landing-companion-hero-title"
            >
              {companionHero.titleLead}{" "}
              <span className="landing-companion-accent">
                {companionHero.titleAccent}
              </span>
            </h1>
            <p className="landing-companion-hero-sub">{companionHero.subtitle}</p>

            <div className="landing-companion-hero-actions">
              <CompanionSmartDownloadButton
                fallbackHref="#download"
                unknownLabel={companionHero.primaryCtaUnknown}
              />
              <a href="#after-install" className="landing-btn-secondary">
                {companionHero.secondaryCta}
              </a>
            </div>

            <CompanionPlatformLogos />
          </div>

          <div
            className="landing-companion-hero-media"
            data-reveal="soft"
          >
            <SakuraScene className="landing-companion-sakura" />
          </div>
        </div>
      </section>

      <CompanionInstallFlow />

      <CompanionHelpSection />

      <CtaSection />
      <FooterSection />
    </main>
  );
}
