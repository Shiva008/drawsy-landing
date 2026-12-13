import Image from "next/image";
import Link from "next/link";
import { DesktopDownloadCard } from "@/components/marketing/DesktopDownloadCard";

/** Frame 174 — desktop download band. */
export function DesktopDownloadSection() {
  return (
    <section
      className="landing-desktop"
      id="download"
      aria-labelledby="landing-desktop-title"
    >
      <div className="landing-desktop-inner">
        <div className="landing-desktop-frame">
          <div className="landing-desktop-vector" aria-hidden />
          <div className="landing-desktop-copy">
            <h2 id="landing-desktop-title" className="landing-desktop-title">
              Bring your ideas to life on your{" "}
              <span className="landing-cando-accent">desktop.</span>
            </h2>
            <p className="landing-desktop-lead">
              Download Drawsy AI for your operating system and turn scattered
              information into visual understanding.
            </p>

            <DesktopDownloadCard />

            <div className="landing-desktop-rule" aria-hidden />

            <h3 className="landing-desktop-more">Looking for more?</h3>
            <p className="landing-desktop-more-lead">
              Explore Drawsy AI&apos;s resource, extensions, and supported tools in
              one place.
            </p>
            <Link href="/resources" className="landing-desktop-explore">
              <span>Explore all resources</span>
              <Image
                src="/link-square-01.svg"
                alt=""
                width={20}
                height={20}
                className="landing-desktop-explore-icon"
                aria-hidden
              />
            </Link>
          </div>

          <div className="landing-desktop-mascot" aria-hidden>
            <Image
              src="/assets/companion/cute_companion_1.png"
              alt=""
              width={888}
              height={770}
              className="landing-desktop-mascot-img"
              sizes="(max-width: 900px) 60vw, 888px"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}