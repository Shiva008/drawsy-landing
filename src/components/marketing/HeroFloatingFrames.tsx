/** Figma hero viewfinders. Photo fills stay the placeholder gray. */
const SHOTS = [
  "is-g9",
  "is-g8",
  "is-g7",
  "is-g12",
  "is-g11",
  "is-g13",
] as const;

const EDGES = ["left", "right", "top", "bottom"] as const;

export function HeroFloatingFrames() {
  return (
    <div className="landing-hero-frames" aria-hidden>
      {SHOTS.map((shot) => (
        <div key={shot} className={`landing-hero-shot ${shot}`}>
          <div className="landing-hero-shot-photo" />
          {EDGES.map((edge) => (
            <span
              key={edge}
              className={`landing-hero-shot-line is-${edge}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
