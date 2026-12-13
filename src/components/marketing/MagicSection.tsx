import Image from "next/image";
import { MagicVector } from "@/components/marketing/MagicVector";

/**
 * Harness workflows headline + Frame 63 demo
 * Figma Desktop-6 band ~7000–8140
 */
export function MagicSection() {
  return (
    <section
      className="landing-magic"
      id="magic"
      aria-labelledby="landing-magic-headline"
    >
      {/* Vector 28 — full-bleed edge→edge (outside pad) */}
      <div className="landing-magic-vector" aria-hidden>
        <MagicVector />
      </div>

      <div className="landing-magic-inner">
        <div className="landing-magic-frame">
          <div data-reveal>
            <p className="landing-magic-label">
              Power Up Your AI With the{" "}
              <span className="landing-cando-accent">Right Harness</span>.
            </p>

            <h2 id="landing-magic-headline" className="landing-magic-headline">
              <span className="landing-magic-line landing-magic-line-1">
                Faster Workflows
              </span>
              <span className="landing-magic-line landing-magic-line-2">
                Purpose-Built Workflows
              </span>
              <span className="landing-magic-line landing-magic-line-3">
                See it come alive.
              </span>
            </h2>

            <p className="landing-magic-body">
              Get more out of your AI with powerful harnesses built for
              different workflows. Connect them to Drawsy AI and create, execute,
              and manage complex tasks with greater efficiency.
            </p>
          </div>

          {/* Frame 170 */}
          <div className="landing-magic-demo" data-reveal="soft">
            <p className="landing-magic-demo-eyebrow">What is harness?</p>
            <p className="landing-magic-demo-prompt">
              “A harness is the environment or framework that surrounds an AI
              model and gives it the tools, instructions and capabilities it
              needs to perform tasks effectively.”
            </p>

            <div className="landing-magic-demo-panel">
              <Image
                src="/preview_drawsy.png"
                alt=""
                width={2828}
                height={1684}
                className="landing-magic-demo-shot"
                sizes="(max-width: 1100px) 100vw, 1019px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
