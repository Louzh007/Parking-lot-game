// The kinematic car is advanced by the input loop. Test the proposed pose
// before committing it, even if the player holds the accelerator against a wall.
// Project onto both the world axes and the two car axes (separating axes test).
export function hitsBarrier(
  x: number, z: number, yaw: number,
  { centerX, halfLength, halfWidth }: import("./vehicles").VehicleConfig["footprint"],
  edge: number,
  barriers: readonly (readonly [number, number, number, number])[],
) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const a = Math.abs(c), b = Math.abs(s);
  const cx = x + centerX * c, cz = z - centerX * s;
  const ex = halfLength * a + halfWidth * b, ez = halfLength * b + halfWidth * a;
  if (Math.abs(cx) + ex >= edge || Math.abs(cz) + ez >= edge) return true;
  for (const [left, right, back, front] of barriers) {
    if (cx + ex < left || cx - ex > right || cz + ez < back || cz - ez > front) continue;
    const dx = cx - (left + right) / 2, dz = cz - (back + front) / 2;
    const w = (right - left) / 2, d = (front - back) / 2;
    if (Math.abs(dx*c - dz*s) <= halfLength + w*a + d*b &&
        Math.abs(dx*s + dz*c) <= halfWidth + w*b + d*a) return true;
  }
  return false;
}
