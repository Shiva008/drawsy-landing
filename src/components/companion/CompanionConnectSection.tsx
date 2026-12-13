import { CompanionAfterInstallSteps } from "@/components/companion/CompanionAfterInstallSteps";
import { companionAfterInstallSteps } from "@/lib/companion/content";

/** Post-install walkthrough — hero links here via `#after-install`. */
export function CompanionConnectSection() {
  return (
    <section
      className="cs-section"
      id="after-install"
      aria-labelledby="companion-connect-title"
      style={{ ["--cs-steps" as string]: companionAfterInstallSteps.length }}
    >
      <div className="cs-pin">
        <CompanionAfterInstallSteps />
      </div>
    </section>
  );
}
