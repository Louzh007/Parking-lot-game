export const VEHICLE_INTERACTIONS = [
  { node: "zuoqianmen", key: "left" },
  { node: "youqianmen", key: "right" },
  { node: "zuohoumen", key: "rearLeft" },
  { node: "youhoumen", key: "rearRight" },
  { node: "cheweiyi", key: "cheweiyi" },
];

// glTF may split a door into material meshes below its named hinge/group.
export function getVehicleInteraction(object) {
  for (let node = object; node; node = node.parent) {
    const part = VEHICLE_INTERACTIONS.find((entry) => node.name.startsWith(entry.node));
    if (part) return part;
  }
  return null;
}

export function playVehicleInteraction(action, open) {
  if (!action) return;
  if (open && action.time === 0) action.reset();
  action.enabled = true;
  action.paused = false;
  action.setEffectiveTimeScale(open ? 1 : -2);
  action.play();
}
