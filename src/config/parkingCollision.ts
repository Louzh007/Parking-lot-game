// The kinematic car is advanced by the input loop. Test the proposed pose
// before committing it, even if the player holds the accelerator against a wall.
// Project onto both the world axes and the two car axes (separating axes test).
// A non-negative depth is contact. A stopped load may already touch the
// car, so allow sliding along it or reducing the overlap while escaping.
export function barrierDepth(
  x: number, z: number, yaw: number,
  { centerX, halfLength, halfWidth }: import("./vehicles").VehicleConfig["footprint"],
  edge: number,
  barriers: readonly (readonly [number, number, number, number])[],
) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const a = Math.abs(c), b = Math.abs(s);
  const cx = x + centerX * c, cz = z - centerX * s;
  const ex = halfLength * a + halfWidth * b, ez = halfLength * b + halfWidth * a;
  let depth = Math.max(Math.abs(cx) + ex, Math.abs(cz) + ez) - edge;
  for (const [left, right, back, front] of barriers) {
    if (cx + ex < left || cx - ex > right || cz + ez < back || cz - ez > front) continue;
    const dx = cx - (left + right) / 2, dz = cz - (back + front) / 2;
    const w = (right - left) / 2, d = (front - back) / 2;
    const overlap = Math.min(
      ex + w - Math.abs(dx), ez + d - Math.abs(dz),
      halfLength + w*a + d*b - Math.abs(dx*c - dz*s),
      halfWidth + w*b + d*a - Math.abs(dx*s + dz*c),
    );
    depth = Math.max(depth, overlap);
  }
  return depth;
}

export function hitsBarrier(...args: Parameters<typeof barrierDepth>) {
  return barrierDepth(...args) >= 0;
}
