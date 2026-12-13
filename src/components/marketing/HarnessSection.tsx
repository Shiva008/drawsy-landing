import Image from "next/image";
import styles from "./HarnessSection.module.css";

export const harnesses = [
  {
    name: "Cursor",
    icon: (
      <svg viewBox="0 0 24 24" fill="#262620">
        <path d="M12 1.4 21.4 7v10.9L12 23l-9.4-5.1V7L12 1.4Zm0 11.1 8.2-4.8H3.8l8.2 4.8Zm0 8.8 7.7-13.1-7.7 4.5v8.6Z" />
      </svg>
    ),
  },
  {
    name: "Claude Code",
    icon: <span className={styles.claudeIcon} />,
  },
  {
    name: "Oh My Pi",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#100c18" />
        <path d="M5 6h14v3H5z" fill="#cc4ff6" />
        <path d="M7 9h3v8H7z" fill="#ae3df0" />
        <path d="M12 9h3v12h-3z" fill="#6a55ee" />
      </svg>
    ),
  },
  {
    name: "Codex",
    icon: <Image src="/assets/harness-codex.svg" alt="" width={24} height={24} />,
  },
  {
    name: "OpenCode",
    icon: <Image src="/icons/localai/opencode.png" alt="" width={20} height={24} />,
  },
  {
    name: "Pi",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M2 2h16v5h-5v6H8v-6H2z" fill="#ee8f81" />
        <path d="M2 7h5v5h6v5H7v5H2z" fill="#4d98b6" />
        <path d="M18 12h5v10h-5z" fill="#f2ba52" />
      </svg>
    ),
  },
  {
    name: "Grok Build",
    icon: (
      <svg viewBox="0 0 24 24" fill="#111">
        <path d="M1 8h5l5.5 7.1L21 3h2l-9.1 14.6 3.7 5.4h-5L1 8Zm0 15 6.1-7.5 2.2 3L5.5 23H1ZM19 12l4-6v17h-4V12Z" />
      </svg>
    ),
  },
  {
    name: "Sparx",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#ff6600" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2.5 8.8 13h5l-.8 8.5 8.5-12h-5l1.2-7a.9.9 0 0 0-1.5-.8z" fill="#ff6600" fillOpacity=".14" />
        <path d="M2 6.5h6M2 12h3M2 17.5h6" />
      </svg>
    ),
  },
] as const;

export function HarnessIcon({ name }: { name: (typeof harnesses)[number]["name"] }) {
  return harnesses.find((harness) => harness.name === name)?.icon ?? null;
}

const cable = "M -3 -3 L 168 178 Q 178 191 190 191 H 192";

export function HarnessSection() {
  return (
    <section id="host-your-harness" className={styles.section} aria-labelledby="harness-title">
      <div className={styles.frame}>
        {["left", "right"].map((side) => (
          <svg
            key={side}
            className={side === "left" ? styles.leftCable : styles.rightCable}
            viewBox="0 0 190 191"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id={`harness-cable-${side}`} x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="white" stopOpacity=".9" />
                <stop offset=".45" stopColor="white" stopOpacity=".06" />
                <stop offset="1" stopColor="white" stopOpacity=".94" />
              </linearGradient>
            </defs>
            <path d={cable} fill="none" stroke={`url(#harness-cable-${side})`} vectorEffect="non-scaling-stroke" />
          </svg>
        ))}

        <div className={styles.panel}>
          <div className={styles.intro}>
            <h2 id="harness-title" className={styles.title}>Host your agent harness.</h2>
            <p className={styles.description}>
              Choose a cloud harness for your workspace or use hosted Sparx.
              Companion connects supported local tools on your computer.
            </p>
          </div>

          <ul className={styles.grid} role="list" aria-label="Agent harnesses">
            {harnesses.map(({ name, icon }) => (
              <li key={name} className={styles.tile}>
                <span className={styles.icon} aria-hidden="true">{icon}</span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.applause} aria-hidden="true" />
      </div>
    </section>
  );
}
