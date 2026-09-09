export interface VehicleConfig {
  id: string;
  label: string;
  selectorClass: string;
  modelPath: string;
  hullPath: string;
  wheelRadius: number;
  wheelbase: number;
  footprint: { centerX: number; halfLength: number; halfWidth: number };
  flow: {
    path: string;
    color: [number, number, number];
    scale: number;
    position: [number, number, number];
  };
  transitionVideo: string;
}

export const VEHICLES: VehicleConfig[] = [
  {
    id: "xiaomi su7-action3",
    label: "小米 SU7",
    selectorClass: "modelselect_su7",
    modelPath: "./models/xiaomi su7-action3.glb",
    hullPath: "./models/su7 pengzhuangtibaobian.glb",
    wheelRadius: 0.175,
    wheelbase: 1.5,
    footprint: { centerX: 0.15, halfLength: 1.17, halfWidth: 0.5 },
    flow: {
      path: "./models/xiaomi su7_xiantiao.glb",
      color: [0.2, 0.5, 1],
      scale: 0.5,
      position: [0.1, -0.68, 0],
    },
    transitionVideo: "./image/流光彩虹.mp4",
  },
  {
    id: "su7U2",
    label: "小米 SU7 Ultra",
    selectorClass: "modelselect_su7U",
    modelPath: "./models/su7U2.glb",
    hullPath: "./models/su7U pengzhuangtibaobian.glb",
    wheelRadius: 0.175,
    wheelbase: 1.5,
    footprint: { centerX: 0.15, halfLength: 1.17, halfWidth: 0.5 },
    flow: {
      path: "./models/xiaomi su7utrl_xiantiao.glb",
      color: [1, 0.83, 0.34],
      scale: 0.5,
      position: [0.1, -0.68, 0],
    },
    transitionVideo: "./image/su7 转场动画 4k.mp4",
  },
  {
    id: "xiaomi-yu7",
    label: "小米 YU7",
    selectorClass: "modelselect_yu7",
    modelPath: "./models/xiaomi-yu7.glb",
    hullPath: "./models/xiaomi-yu7-collision.glb",
    wheelRadius: 0.1835873529,
    wheelbase: 1.4371087316,
    footprint: { centerX: 0.15, halfLength: 1.2, halfWidth: 0.48 },
    flow: {
      path: "./models/xiaomi-yu7-flow.glb",
      color: [0.34, 0.66, 0.48],
      scale: 1,
      position: [0, 0, 0],
    },
    transitionVideo: "./image/流光彩虹.mp4",
  },
];

export function getVehicleConfig(id: string): VehicleConfig {
  return VEHICLES.find((vehicle) => vehicle.id === id) ?? VEHICLES[0];
}
