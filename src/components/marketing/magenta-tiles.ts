export const MAGENTA_FRAME_W = 1440;
export const MAGENTA_FRAME_H = 1104;
export const MAGENTA_TILE = 146;

/** Frame 173 — image 84 */
export const MAGENTA_BOX_SIZE = 320;
export const MAGENTA_BOX_LEFT = (MAGENTA_FRAME_W - MAGENTA_BOX_SIZE) / 2;
export const MAGENTA_BOX_TOP = (MAGENTA_FRAME_H - MAGENTA_BOX_SIZE) / 2;
export const MAGENTA_BOX_CENTER_X = MAGENTA_FRAME_W / 2;
export const MAGENTA_BOX_CENTER_Y = MAGENTA_FRAME_H / 2;

export type MagentaOrbitTile = {
  id: string;
  title: string;
  src: string;
  left: number;
  top: number;
  iconW: number;
  iconH: number;
  iconLeft: number;
  iconTop: number;
};

/**
 * Frame 173 — Frames 120–129 (Figma positions).
 * Frame 122 — image 89 at (725, 175), icon track.png.
 */
export const MAGENTA_TILES: MagentaOrbitTile[] = [
  {
    id: "db",
    title: "Database",
    src: "/icons/db.png",
    left: 176,
    top: 270,
    iconW: 76,
    iconH: 76,
    iconLeft: 35,
    iconTop: 35,
  },
  {
    id: "arrow",
    title: "Arrow",
    src: "/icons/red_arrow.png",
    left: 444,
    top: 124,
    iconW: 76,
    iconH: 76,
    iconLeft: 35,
    iconTop: 35,
  },
  {
    id: "track",
    title: "Orchestration",
    src: "/icons/track.png",
    left: 725,
    top: 175,
    iconW: 76,
    iconH: 72,
    iconLeft: 35,
    iconTop: 37,
  },
  {
    id: "stick",
    title: "Guide",
    src: "/icons/stickmap.png",
    left: 999,
    top: 138,
    iconW: 76,
    iconH: 114,
    iconLeft: 35,
    iconTop: 16,
  },
  {
    id: "cloud",
    title: "Cloud",
    src: "/icons/cloud.png",
    left: 1215,
    top: 343,
    iconW: 76,
    iconH: 51,
    iconLeft: 35,
    iconTop: 47,
  },
  {
    id: "server",
    title: "Server",
    src: "/icons/server.png",
    left: 1110,
    top: 694,
    iconW: 76,
    iconH: 76,
    iconLeft: 35,
    iconTop: 35,
  },
  {
    id: "notes",
    title: "Notes",
    src: "/icons/notes.png",
    left: 840,
    top: 827,
    iconW: 76,
    iconH: 76,
    iconLeft: 35,
    iconTop: 35,
  },
  {
    id: "storage",
    title: "Storage",
    src: "/icons/stoarage.png",
    left: 568,
    top: 754,
    iconW: 76,
    iconH: 76,
    iconLeft: 35,
    iconTop: 35,
  },
  {
    id: "firewall",
    title: "Firewall",
    src: "/icons/firewall.png",
    left: 321,
    top: 834,
    iconW: 76,
    iconH: 76,
    iconLeft: 35,
    iconTop: 35,
  },
  {
    id: "ui",
    title: "Interface",
    src: "/icons/ui.png",
    left: 78,
    top: 634,
    iconW: 76,
    iconH: 51,
    iconLeft: 35,
    iconTop: 47,
  },
];