// The shaft, rails and stacked materials move as one strip behind the U-shaped lot.
// Reuse the offset for the slab cutout, the rendered props and the radar.
export const siteStripZ = -5.52;
export const roofBarriers = [
  [-5.95, 5.95, siteStripZ-.13, siteStripZ+.13],
  [-5.7, -1.7, siteStripZ-1.65, siteStripZ-.13],
  [1.8, 5.8, siteStripZ-1.65, siteStripZ-.13],
  [-1.7, 1.8, siteStripZ-2.28, siteStripZ-.13],
  [-7.6, -3, -11.15, -8.45],
  [8.5, 11.1, -11.1, -7.8],
] as const;

export const hoistX = -6.45;
export const loadHalfWidth = .58;
export const loadHalfDepth = .95;

function ease(t: number) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2*u);
}

// Keep the load, warning lights and collision check on the same simulation clock.
// Lower, cross the entrance, lift clear, then return overhead.
export function craneEvent(seconds: number) {
  const t = seconds % 14;
  const lift = 1 - ease((t-.2)/2.55) + ease((t-5.25)/2.55);
  const bottom = .27 + 2.78 * lift;
  const z = -2.85 + 5.7 * (ease((t-1.2)/5.6) - ease((t-8)/5.75));
  const zone: [number, number, number, number] | null = bottom <= .83
    ? [hoistX-loadHalfWidth, hoistX+loadHalfWidth, z-loadHalfDepth, z+loadHalfDepth] : null;
  const warning = zone ? "吊物横穿入口，请停车等候" : t < 3 ? "吊物即将下降，留意黄线" : "";
  return { warning, zone, z, bottom };
}
