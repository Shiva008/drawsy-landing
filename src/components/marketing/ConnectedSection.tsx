import type { CSSProperties } from "react";
import Image from "next/image";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Band origin on Desktop-6 artboard (min tile top). */
const BAND_TOP = 10200;

const TILES = [
  {
    id: "notion",
    title: "Notion",
    src: "/bxl_notion.png",
    left: 176,
    top: 10346,
    iconW: 64,
    iconH: 64,
    iconX: 41,
    iconY: 41,
  },
  {
    id: "github",
    title: "GitHub",
    src: "/fluent-mdl2_git-hub-logo.png",
    left: 444,
    top: 10200,
    iconW: 64,
    iconH: 64,
    iconX: 41,
    iconY: 41,
  },
  {
    id: "gmail",
    title: "Gmail",
    src: "/logos_google-gmail.png",
    left: 725,
    top: 10251,
    iconW: 64,
    iconH: 51,
    iconX: 41,
    iconY: 47,
  },
  {
    id: "calendar",
    title: "Google Calendar",
    src: "/selfhst_google-calendar.png",
    left: 999,
    top: 10214,
    iconW: 64,
    iconH: 64,
    iconX: 41,
    iconY: 41,
  },
  {
    id: "drive",
    title: "Google Drive",
    src: "/logos_google-drive.png",
    left: 1215,
    top: 10419,
    iconW: 64,
    iconH: 60,
    iconX: 41,
    iconY: 43,
  },
  {
    id: "slack",
    title: "Slack",
    src: "/devicon_slack.png",
    left: 1110,
    top: 10770,
    iconW: 64,
    iconH: 64,
    iconX: 41,
    iconY: 41,
  },
  {
    id: "more",
    title: "More connectors",
    src: "/ci_add-plus.png",
    left: 840,
    top: 10903,
    iconW: 64,
    iconH: 64,
    iconX: 41,
    iconY: 41,
  },
  {
    id: "aws",
    title: "AWS",
    src: "/logos_aws.png",
    left: 568,
    top: 10830,
    iconW: 64,
    iconH: 38,
    iconX: 41,
    iconY: 54,
  },
  {
    id: "fireflies",
    title: "Fireflies",
    src: "/fireflies.png",
    left: 321,
    top: 10910,
    iconW: 64,
    iconH: 64,
    iconX: 41,
    iconY: 41,
  },
  {
    id: "read-ai",
    title: "Read AI",
    src: "/readai.png",
    left: 78,
    top: 10710,
    iconW: 92,
    iconH: 48,
    iconX: 27,
    iconY: 49,
  },
] as const;

// These ten small logos total ~19 KB. Embed once at build time so a restored
// scroll position doesn't show empty tiles while separate requests complete.
const connectorTiles = TILES.map((tile) => ({
  ...tile,
  src: `data:image/png;base64,${readFileSync(join(process.cwd(), "public", tile.src), "base64")}`,
}));

const FRAME_W = 1440;
const FRAME_H = 11056 - BAND_TOP;

function tileStyle(left: number, top: number): CSSProperties {
  return {
    left: `calc(${left} / ${FRAME_W} * 100cqi)`,
    top: `calc(${(top - BAND_TOP) / FRAME_H} * 100%)`,
  };
}

/** “Everything connected. Everything in context.” — orbital connector tiles. */
export function ConnectedSection() {
  return (
    <section
      className="landing-connected"
      id="connectors"
      aria-labelledby="landing-connected-title"
    >
      <div className="landing-connected-inner">
        <div className="landing-connected-frame">
          <h2 id="landing-connected-title" className="landing-connected-title">
            Everything{" "}
            <span className="landing-cando-accent">connected.</span>{" "}
            <br />
            Everything in{" "}
            <span className="landing-cando-accent">context.</span>
          </h2>
          <p className="landing-connected-lead">
            Bring the tools and information you already use into Drawsy AI.
          </p>

          <ul className="landing-connected-tiles" aria-label="Supported connectors">
            {connectorTiles.map((tile) => (
              <li
                key={tile.id}
                className="landing-connected-tile"
                style={tileStyle(tile.left, tile.top)}
              >
                <Image
                  src={tile.src}
                  alt=""
                  width={tile.iconW}
                  height={tile.iconH}
                  className="landing-connected-icon"
                  style={{
                    left: `calc(${tile.iconX} / 146 * 100%)`,
                    top: `calc(${tile.iconY} / 146 * 100%)`,
                    width: `calc(${tile.iconW} / 146 * 100%)`,
                    height: `calc(${tile.iconH} / 146 * 100%)`,
                  }}
                  loading="eager"
                  unoptimized
                />
                <span className="sr-only">{tile.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
