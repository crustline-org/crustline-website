/**
 * The ring of OpenTrack as a sign that something is on its way. It opens, its halves are wiped away
 * and drawn again, and it closes when everything is there. The launcher and the module move it alike.
 */

const INK = '#b88c48';
/** The halves of the logo, in a square of 96. */
const HALVES = [
  'M1.68 55.50A44.31 46.5 0 0 1 73.69 13.13L73.69 35.30L70.15 35.30A27.19 28.75 0 0 0 19.69 55.50Z',
  'M94.42 40.19A44.56 46.25 0 0 1 21.69 82.64L21.69 60.83L26.94 60.83A25.5 28.0 0 0 0 74.13 40.19Z',
];
const MIDDLE = [48.05, 47.85];
/** Where each half starts and ends, in degrees clockwise from the right. The end is next to the middle of the open ring. */
const ARCS = [
  [163, 336],
  [342, 517],
];
/** How far each half moves aside, the upper one to the left. */
const ASIDE = 15;
/** From the middle to the edge of the picture. The open ring is this wide while it turns. */
const REACH = 62;

/** When the ring starts to open, when the first lap starts, and how long a lap is, in seconds. */
const OPENS = 0.25;
const START = 1.05;
const LAP = 2.4;
/** The part of a lap in which the halves go, and then the one in which they come. */
const STROKE = 0.42;
/** The ring starts to turn this part of a lap before the halves go. */
const LEAD = 0.08;
export const CLOSING = 0.9;

export interface Pose {
  /** Half turns. */
  turns: number;
  /** From 0, the logo, to 1. */
  open: number;
  /** How much of each half is there. */
  share: number;
  /** What is there of a half is at the middle, and not at its far end. */
  isNear: boolean;
}

function ease(part: number): number {
  const x = Math.min(1, Math.max(0, part));
  return x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
}

/** While something is loading. It can go on forever. */
export function waiting(seconds: number): Pose {
  const laps = (seconds - START) / LAP;
  const open = ease((seconds - OPENS) / (START - OPENS - 0.2));
  const half = Math.max(0, Math.floor(laps + LEAD));
  const turns = half + ease((laps + LEAD - half) / 0.5);
  if (laps < 0) return { turns, open, share: 1, isNear: true };
  const lap = Math.floor(laps);
  const part = laps - lap;
  const share = part < STROKE ? 1 - ease(part / STROKE) : ease((part - STROKE) / STROKE);
  // Into the middle and out of it, and in the next lap to the far ends and back.
  return { turns, open, share, isNear: lap % 2 === 0 };
}

/** From any moment to the logo, in `CLOSING` seconds. */
export function closing(from: Pose, seconds: number): Pose {
  const end = Math.ceil(from.turns - 1e-6);
  return {
    turns: from.turns + (end - from.turns) * ease(seconds / 0.55),
    open: from.open * (1 - ease((seconds - 0.4) / 0.4)),
    share: from.share + (1 - from.share) * ease(seconds / 0.45),
    isNear: from.isNear,
  };
}

export function paint(canvas: HTMLCanvasElement, { turns, open, share, isNear }: Pose): void {
  const pixels = Math.round(canvas.clientWidth * devicePixelRatio);
  if (pixels === 0) return;
  if (canvas.width !== pixels || canvas.height !== pixels) canvas.width = canvas.height = pixels;
  const pen = canvas.getContext('2d')!;
  const scale = pixels / 2 / REACH;
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  pen.setTransform(1, 0, 0, 1, 0, 0);
  pen.clearRect(0, 0, pixels, pixels);
  if (share <= 0) return;
  pen.setTransform(scale, 0, 0, scale, pixels / 2, pixels / 2);
  pen.rotate(Math.PI * turns);
  pen.fillStyle = INK;
  HALVES.forEach((shape, index) => {
    const [start, end] = ARCS[index];
    const hidden = (end - start) * (1 - share);
    pen.save();
    pen.translate((index === 0 ? -ASIDE : ASIDE) * open, 0);
    pen.beginPath();
    pen.moveTo(0, 0);
    pen.arc(0, 0, 2 * REACH, radians(isNear ? start + hidden : start), radians(isNear ? end : end - hidden));
    pen.closePath();
    pen.clip();
    pen.translate(-MIDDLE[0], -MIDDLE[1]);
    pen.fill(new Path2D(shape));
    pen.restore();
  });
}
