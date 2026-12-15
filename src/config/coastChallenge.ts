import type { GameLevel, ParkingLayoutSpot } from "./gameLevels";

const width = 1.68;
const angle = Math.PI / 4;
// Preserve a straight seafront and measure spacing perpendicular to the bay stripes.
const seaRow = Array.from({ length: 6 }, (_, i): ParkingLayoutSpot => ({
  kind: "yige",
  id: `S-${i + 1}`,
  position: [(i - 2.5) * width / Math.cos(angle), 0, -9.2],
  rotation: [0, angle, 0],
  spotWidth: width,
}));

export const SEA_TARGET = seaRow[3];

export const COAST_CHALLENGE: GameLevel = {
  id: 2,
  theme: "coast",
  label: "樱花海岸",
  difficultyStars: 2,
  challengeHint: "沿箭头斜停，车头朝海",
  goalHeading: Math.PI / 2 + angle,
  winText: "海风吹过，樱花正好",
  winSubText: "在海边停一会儿吧。",
  loseText: "离海边还差一点",
  loseSubText: "靠近车位前先向右打方向，顺着箭头开进绿框。",
  timeLimitSec: 120,
  wallet: 5000,
  penaltyPerHit: 1000,
  initialPos: [5.95, 0, -6.1],
  initialRotY: Math.PI,
  spotWidth: 1.78,
  spotDepth: 3.28,
  boundary: { size: 22.8, height: .5, thickness: .16 },
  walls: [],
  targetSpots: [SEA_TARGET.id],
  emptySpotsCount: 1,
  silentEmptySpots: ["S-2", "S-6", "W-2", "W-5", "N-2", "N-5", "E-1", "E-4", "P-2", "P-4", "P-5"],
  parkingLayout: [
    ...seaRow,
    { kind: "yipai", idPrefix: "W", anchor: [-9.4, 0, -3.9], count: 5, rotationY: Math.PI / 2 },
    { kind: "yipai", idPrefix: "N", anchor: [-1.9, 0, 1.65], count: 6, rotationY: Math.PI },
    { kind: "yipai", idPrefix: "E", anchor: [9.4, 0, -.6], count: 6, rotationY: -Math.PI / 2 },
    { kind: "yipai", idPrefix: "P", anchor: [1, 0, 9.4], count: 7, rotationY: Math.PI },
  ],
};
