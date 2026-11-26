import { AudienceLead } from "@/components/marketing/AudienceLead";

/** Figma Desktop-22 — “Who is DrawsyAI for?” band (y=1116), before use-case cards */
export function AudienceIntroSection() {
  return (
    <section
      id="use-cases"
      className="landing-audience-intro-section"
      aria-labelledby="landing-audience-title"
    >
      <div className="landing-audience-intro-scene">
        <div className="landing-audience-intro-artboard">
          <div className="landing-audience-intro-copy" data-reveal="soft">
            <h2 id="landing-audience-title" className="landing-audience-kicker">
              Who is
              <br />
              <span className="landing-audience-kicker-brand">DrawsyAI</span>{" "}
              for?
            </h2>
            <AudienceLead />
          </div>
        </div>
      </div>
    </section>
  );
}