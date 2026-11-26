import Image from "next/image";

/** Create Diagrams — preview + copy (replaces “Turning complexity to clarity”) */
export function ClaritySection() {
  return (
    <section
      className="landing-clarity"
      id="clarity"
      aria-labelledby="landing-clarity-title"
    >
      <div className="landing-clarity-viewport">
        <div className="landing-clarity-artboard">
          <div className="landing-clarity-visual">
            <Image
              src="/create_digrams.png"
              alt="How an LLM thinks: a visual guide to the Transformer"
              width={1600}
              height={1204}
              className="landing-clarity-shot"
              sizes="(max-width: 1100px) 100vw, 900px"
            />
          </div>
          <div className="landing-clarity-copy">
            <h2 id="landing-clarity-title" className="landing-clarity-heading">
              Create Diagrams
            </h2>
            <p className="landing-clarity-lead">
              Whether it&apos;s something simple or complex, just describe your
              idea to Drawsy and watch it come to life!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}