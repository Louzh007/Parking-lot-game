import { jetRows, runwayHalfWidth } from "./carrierLayout";
import type { GameLevel } from "./gameLevels";

export type Zone = readonly [number, number, number, number];

export function headingMatches(yaw: number, goal?: number) {
  // The corner test handles precision. This check only distinguishes the two ends.
  return goal === undefined || Math.cos(yaw - goal) > 0;
}

// Track the car origin passing into the bay, not the gear selected at rest.
// Pulling forward to centre the car is OK until the car leaves the bay.
export function reverseInBay(
  entered: boolean, x: number, z: number, yaw: number, speed: number,
  goal: number, spot: import("./gameLevels").ParkingSpotDef, width: number, depth: number,
) {
  const dx = x - spot.position[0], dz = z - spot.position[2];
  const lateral = dx * Math.sin(goal) + dz * Math.cos(goal);
  const longitudinal = dx * Math.cos(goal) - dz * Math.sin(goal);
  if (Math.abs(lateral) > width / 2 || Math.abs(longitudinal) > depth / 2) return false;
  return entered || (speed <= -.01 && headingMatches(yaw, goal));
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

// The whole lot is icy. The packed snow near the bays only helps a little;
// getting down to a crawl is what gives the player precise control again.
export function iceSlip(z: number, speed: number) {
  return (.82 + .18 * ramp((z - 2) / 2.4)) * ramp((Math.abs(speed) - .03) / .11);
}

// Wheel speeds are in radians per 60 Hz tick. Zero slip keeps dry-road drag.
export function rollingSpeed(speed: number, braking: boolean, slip: number, step: number) {
  const retention = braking ? .9 + .084 * slip : .95 + .045 * slip;
  const next = speed * Math.pow(retention, step);
  return Math.abs(next) < .01 ? 0 : next;
}

// Tyres respond gradually even after the driver unwinds the wheel.
export function iceSteering(previous: number, steer: number, slip: number, dt: number) {
  if (!slip) return steer;
  return steer + (previous-steer) * Math.exp(-dt / (.24*slip*slip));
}

// Resolve the old momentum in the new body frame. Integrating the damping
// over the tick keeps the sideways carry consistent at different frame rates.
export function lateralVelocity(previous: number, speed: number, turn: number, slip: number, dt: number) {
  if (!slip || !speed || dt <= 0) return 0;
  const decay = dt / (.08 + 1.12 * slip * slip);
  const drag = Math.exp(-decay);
  const next = previous * drag + speed * Math.sin(turn) * slip * (1 - drag) / decay;
  const limit = Math.abs(speed) * .84 * slip;
  return Math.min(limit, Math.max(-limit, next));
}

export function deckRoll(t: number) {
  return .028 * Math.sin(t * .84) + .008 * Math.sin(t * 1.72);
}

export function deckDrift(t: number, speed: number) {
  return -deckRoll(t) * .069 * ramp((Math.abs(speed) - .04) / .16);
}

export const SAND_PERIOD = 22;
export function sandGust(seconds: number) {
  const t = seconds % SAND_PERIOD;
  return ramp((t - 3) / 2.5) * ramp((11 - t) / 3);
}

// Only crossing the first pair of parked aircraft starts the launch cycle.
export const launchTriggerZ = jetRows[0] - 1.5;
export const flightPeriod = 22;
export const warningSeconds = 6;
export const runwayX = 0;
export const runwayStrip: Zone = [-runwayHalfWidth, runwayHalfWidth, -74, 54];

export function flightEvent(elapsed: number | null) {
  const t = elapsed === null ? 0 : elapsed % flightPeriod;
  const travel = Math.max(0, t - warningSeconds);
  const z = 42 - 10*travel*travel;
  const rise = Math.max(0, -z - 47);
  const y = .004*rise*rise;
  const phase = elapsed === null ? "idle" : t < warningSeconds ? "warning"
    : y < .9 ? "passing" : "clear";
  const zone: Zone | null = phase === "passing"
    ? [-runwayHalfWidth, runwayHalfWidth, z-4.24, z+4.24] : null;
  const seconds = elapsed === null ? 0 : Math.ceil((travel > 0 ? flightPeriod : 0) + warningSeconds - t);
  return { x: runwayX, y, z, travel, pitch: Math.min(.33, rise*.013), zone, phase,
    seconds, warning: phase === "warning", closed: phase === "warning" || phase === "passing" };
}

export type DeckFlight = ReturnType<typeof flightEvent>;

export function deckNotice(flight: DeckFlight, safe: boolean, z: number) {
  if (flight.phase === "idle") return z > 14 ? "向左驶入跑道，右转沿箭头前进" : "前方两侧蓝色区域可避险";
  if (flight.phase === "clear" || (flight.zone && flight.zone[3] < z - 1.5)) {
    const hint = z > -20 ? "沿跑道前进 · 左侧 B-3" : "开过 B-3，向左侧方倒入";
    return `clear|${flight.seconds}|${hint}`;
  }
  if (flight.phase === "passing") return safe ? "passing||战机通过中 · 保持停车" : "passing||战机接近 · 立即避让";
  return safe ? `safe|${flight.seconds}|整车已离开跑道`
    : `warning|${flight.seconds}|${z > -18 ? "驶入两侧避险区" : "整车驶出黄线"}`;
}
