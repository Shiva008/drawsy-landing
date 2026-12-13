"use client";

import Image from "next/image";
import {
  getCompanionInstallLabel,
  getCompanionPlatform,
  getCompanionPrimaryHref,
} from "@/lib/companion/downloads";
import { useCompanionOs } from "@/lib/companion/useCompanionOs";

function DownloadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4v11m0 0 4-4m-4 4-4-4"
        stroke="#141B34"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 18h14"
        stroke="#141B34"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Frame 136 — OS-aware download row. */
export function DesktopDownloadCard() {
  const os = useCompanionOs();
  const platform = getCompanionPlatform(os);
  const href = platform
    ? getCompanionPrimaryHref(os)
    : "/companion#download";
  const title =
    platform != null
      ? `Drawsy AI for ${platform.name}`
      : "Drawsy AI for your desktop";
  const external = href.startsWith("http");

  return (
    <div className="landing-desktop-card">
      <div className="landing-desktop-card-row">
        <div className="landing-desktop-card-leading">
          <span className="landing-desktop-card-icon" aria-hidden>
            <Image
              src="/monitor.png"
              alt=""
              width={24}
              height={24}
              className="landing-desktop-card-icon-img"
            />
          </span>
          <div className="landing-desktop-card-copy">
            <p className="landing-desktop-card-title">{title}</p>
            <p className="landing-desktop-card-sub">
              Download the desktop app
            </p>
          </div>
        </div>
        <a
          href={href}
          className="landing-desktop-card-download"
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          aria-label={getCompanionInstallLabel(os, "Download Drawsy AI")}
        >
          <span>Download</span>
          <DownloadIcon />
        </a>
      </div>
    </div>
  );
}