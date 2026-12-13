import Image from "next/image";
import { HarnessIcon } from "./HarnessSection";
import { ScrollCurve } from "./ScrollCurve";
import styles from "./ScrollCurve.module.css";

const aiLogos = [
  "OpenCode", "Claude Code", "Cursor", "Grok Build",
  "Codex", "Sparx", "Oh My Pi", "Pi",
] as const;

export function ClaritySection() {
  return (
    <section
      className={`landing-clarity ${styles.section}`}
      id="clarity"
      aria-labelledby="landing-clarity-title"
    >
      <ScrollCurve>
        <div className={`landing-clarity-copy ${styles.copy} ${styles.firstCopy}`}>
          <h2 id="landing-clarity-title">
            Create Diagrams <span className={styles.accent}>Fast</span>
          </h2>
          <p>
            Whether it&apos;s something simple or complex, just describe your
            idea to Drawsy AI and watch it come to life!
          </p>
        </div>
        <div className={`${styles.card} ${styles.firstCard}`}>
          <Image
            src="/create_digrams.png"
            alt="Drawsy AI canvas showing a generated diagram"
            fill
            quality={90}
            sizes="(max-width: 680px) 36vw, (max-width: 1440px) 22vw, 320px"
            className={styles.diagram}
          />
        </div>

        <div className={`${styles.copy} ${styles.secondCopy}`}>
          <h2>
            Work With the <span className={styles.hand}><span className={styles.accent}>AI</span> You Love.</span>
          </h2>
          <p>
            Choose a supported AI harness, work locally with Companion, or use
            Cloud Workspace to run your agent in the cloud.
          </p>
        </div>
        <div className={`${styles.card} ${styles.secondCard}`} aria-hidden="true">
          <div className={styles.logos}>
            {aiLogos.map((name) => (
              <span key={name}><HarnessIcon name={name} /></span>
            ))}
          </div>
        </div>

        <div className={`${styles.copy} ${styles.thirdCopy}`}>
          <h2>
            And That&apos;s Just the <span className={styles.accent}>Beginning.</span>
          </h2>
          <p>
            Got something else in mind? Describe it, explore possibilities,
            and let Drawsy AI bring your next big idea to life.
          </p>
        </div>
        <div className={`${styles.card} ${styles.thirdCard}`}>
          <Image
            src="/assets/curve-orion.webp"
            sizes="(max-width: 767px) min(40vw, 208px), min(23vw, 288px)"
            alt="Diagram of the Orion constellation"
            width={289}
            height={340}
            className={styles.orion}
          />
        </div>
      </ScrollCurve>
    </section>
  );
}
