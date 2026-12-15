import type { GameLevel } from "./gameLevels";

export type Zone = readonly [number, number, number, number];

export function headingMatches(yaw: number, goal?: number) {
  // The corner test handles precision. This check only distinguishes the two ends.
  return goal === undefined || Math.cos(yaw - goal) > 0;
}

export function wallZones(level: GameLevel): Zone[] {
  // The editor still supports rotated, movable walls. Campaign walls are axis-aligned.
  if (!level.theme || level.theme === "city") return [];
  return level.walls.map(({ position: [x,,z], args: [w,,d] }) =>
    [x - w/2, x + w/2, z - d/2, z + d/2]);
}

function ramp(t: number) {
  const v = Math.max(0, Math.min(1, t));
  return v * v * (3 - 2*v);
}

// Ice is polished on the open approach. Packed snow and slow parking recover grip.
export function iceSlip(z: number, speed: number) {
  return (.32 + .68 * ramp((z - 2) / 2.4)) * ramp((Math.abs(speed) - .045) / .155);
}

// Store lateral velocity in the vehicle frame. A change of heading leaves some of
// the previous forward momentum pointing sideways until the tyres bite again.
export function lateralVelocity(previous: number, speed: number, turn: number, slip: number, dt: number) {
  if (!slip || !speed || dt <= 0) return 0;
  const decay = (12 - 9.8 * slip) * dt;
  const drag = Math.exp(-decay);
  const next = previous * drag + speed * Math.sin(turn) * slip * (1 - drag) / decay;
  const limit = Math.abs(speed) * .56 * slip;
  return Math.min(limit, Math.max(-limit, next));
}

export function deckRoll(t: number) {
  return .028 * Math.sin(t * .84) + .008 * Math.sin(t * 1.72);
}

export function deckDrift(t: number, speed: number) {
  return -deckRoll(t) * .069 * ramp((Math.abs(speed) - .04) / .16);
}

export function sandGust(seconds: number) {
  const t = seconds % 19;
  return ramp((t - 3) / 2.2) * ramp((9 - t) / 2.4);
}

// The bow is at -Z. The aircraft, painted centreline, signal and collision
// envelope share one approach. The parking lane lies entirely to port.
export const runwayX = 3.15;
export function flightEvent(seconds: number) {
  const t = seconds % 19;
  const z = 49 - 4.25*t*t;
  const rise = Math.max(0, -z - 33);
  const y = .006*rise*rise;
  const zone: Zone | null = y < .85
    ? [runwayX-2.7, runwayX+2.7, z-3.52, z+3.12] : null;
  const closed = z > -15.8;
  const warning = closed ? "红灯 · 飞机从左侧驶来，线后等候"
    : t < 9 ? "绿灯 · 直行穿过跑道，再右转" : "";
  return { x: runwayX, y, z, pitch: Math.min(.34, rise*.012), warning, zone, closed };
}
