"use client";

import { CompanionOsProvider } from "@/lib/companion/CompanionOsProvider";
import { CompanionInstallTabs } from "@/components/companion/CompanionInstallTabs";
import { CompanionConnectSection } from "@/components/companion/CompanionConnectSection";

/**
 * Full companion install + connect flow:
 * 1. Install: "3 ways to Install" tabs (direct download, terminal, AI agent)
 * 2. Connect (5-step walkthrough + Open Drawsy AI)
 */
export function CompanionInstallFlow() {
  return (
    <CompanionOsProvider>
      <CompanionInstallTabs />

      <CompanionConnectSection />
    </CompanionOsProvider>
  );
}
