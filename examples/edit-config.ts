// Sample edit plan. All times are in SOURCE seconds; coordinates are normalized (0..1).
// Replace the values with ones measured from your own video.

export const SOURCE = { fps: 30, width: 1920, height: 1080, durationSec: 62.4 };

// Pages that are blank/loading or change mid-caption. No zoom may cross these.
export const SCENE_CUTS: number[] = [12.4, 27.9, 44.1];

export type Zoom = {
  start: number; end: number;          // seconds
  center: { x: number; y: number };    // normalized target
  scale: number;                        // keep <= 1.8
  note?: string;
};

export type Click = {
  at: number;                           // 1-3 frames before the visible UI change
  pos: { x: number; y: number };
  sound?: "click" | "confirm";
};

export type Highlight = {
  start: number; end: number;
  box: { x: number; y: number; w: number; h: number };
  label: string;                        // must name something visible in the video
};

export type Graphic = {
  start: number;                        // start on the spoken word it explains
  end: number;
  kind: "scan" | "dataFlow" | "pinDrop" | "steps" | "counter" | "logicCard";
  data?: Record<string, unknown>;       // only values shown in the footage
};

export type Transition = {
  at: number;                           // must be a real section change
  kind: "blurZoom" | "push" | "tilt3d";
};

export const zooms: Zoom[] = [
  { start: 3.2, end: 6.0, center: { x: 0.62, y: 0.38 }, scale: 1.6, note: "Upload button" },
];

export const clicks: Click[] = [
  { at: 3.9, pos: { x: 0.62, y: 0.38 }, sound: "click" },
];

export const highlights: Highlight[] = [
  { start: 8.1, end: 10.5, box: { x: 0.1, y: 0.2, w: 0.3, h: 0.15 }, label: "Status" },
];

export const graphics: Graphic[] = [
  { start: 14.0, end: 17.5, kind: "steps", data: { items: ["Received", "Reviewed", "Resolved"] } },
];

export const transitions: Transition[] = [
  { at: 27.9, kind: "blurZoom" },
];

export const INTRO_SEC = 4.5;
export const OUTRO_SEC = 5;
