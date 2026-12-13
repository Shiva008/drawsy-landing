import Image from "next/image";
import { TogetherLines } from "@/components/marketing/TogetherLines";
import { TogetherChooseAi } from "@/components/marketing/TogetherChooseAi";

const STEPS = [
  {
    id: "idea",
    number: "1",
    align: "left",
    title: "Start with an idea",
    body: "Describe what you want to create in your own words. It can be a diagram, workflow, chart or anything you have in mind.",
    media: (
      <Image
        src="/assets/walkthrough-duck.webp"
        sizes="(max-width: 520px) 80vw, 418px"
        alt=""
        width={418}
        height={300}
        className="landing-together-duck"
      />
    ),
  },
  {
    id: "ai",
    number: "2",
    align: "right",
    title: "Choose your AI",
    body: "Choose a supported AI harness or use hosted Sparx on your canvas.",
    media: <TogetherChooseAi />,
  },
  {
    id: "together",
    number: "3",
    align: "left",
    title: "Watch it come together",
    body: "Drawsy AI turns your instructions into a visual output, bringing your idea to life.",
    media: (
      <Image
        src="/watchit_all_together.png"
        alt="A mind map generated from a prompt, with branches for technology, culture and sustainability"
        width={2829}
        height={1923}
        sizes="(max-width: 900px) calc(100vw - 64px), 480px"
      />
    ),
  },
  {
    id: "yours",
    number: "4",
    align: "right",
    title: "Make it yours",
    body: "Refine, edit and rearrange the result. You’re always in control of the final output",
    media: (
      <Image
        src="/assets/walkthrough-refine.png"
        alt="Drawsy AI’s search panel open over a diagram"
        width={2940}
        height={1912}
        sizes="(max-width: 480px) 130vw, 596px"
      />
    ),
  },
] as const;

/** Frame 170 / Desktop-28 — Okay, But How Does It All Come Together? */
export function ContextSection() {
  return (
    <section
      className="landing-together"
      id="how-it-works"
      aria-labelledby="landing-together-title"
    >
      <div className="landing-together-viewport">
        <div className="landing-together-artboard">
          <header className="landing-together-header" data-reveal>
            <h2 id="landing-together-title" className="landing-together-heading">
              Okay, But How Does It All Come{" "}
              <span className="landing-together-heading-word">Together</span>?
            </h2>
            <p className="landing-together-lead">
              A few simple steps are all it takes to turn your thoughts into
              something tangible.
            </p>
          </header>

          <ol className="landing-together-list">
            {STEPS.map((step) => (
              <li
                key={step.id}
                className={`landing-together-step is-align-${step.align}`}
                data-reveal="soft"
              >
                <span className="landing-together-num" aria-hidden>
                  {step.number}
                </span>

                <article className="landing-together-card">
                  <TogetherLines id={step.id} />
                  <div className="landing-together-copy">
                    <span className="landing-together-step-badge" aria-hidden>
                      0{step.number}
                    </span>
                    <h3 className="landing-together-card-title">{step.title}</h3>
                    <p className="landing-together-card-body">{step.body}</p>
                  </div>

                  <div className={`landing-together-media is-${step.id}`}>
                    {step.media}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
