import { AudienceLead } from "@/components/marketing/AudienceLead";

/** Figma Desktop-22 — “Who is Drawsy AI for?” band (y=1116), before use-case cards */
export function AudienceIntroSection() {
  return (
    <section
      id="use-cases"
      className="landing-audience-intro-section"
      aria-labelledby="landing-audience-title"
    >
      <div className="landing-audience-intro-scene">
        <div className="landing-audience-intro-copy">
          <h2 id="landing-audience-title" className="landing-audience-kicker">
            Who is{" "}
            <br />
            <span className="landing-audience-kicker-brand">Drawsy AI</span>{" "}
            for?
          </h2>
          <AudienceLead />
        </div>
      </div>
    </section>
  );
}
