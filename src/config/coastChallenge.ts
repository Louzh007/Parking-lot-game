import type { GameLevel, ParkingLayoutSpot } from "./gameLevels";

const width = 1.3;
const angle = -Math.PI / 4;
// 中后排只作阻挡和视觉，进深可以比目标车位短一些，用来收紧通道。
const rowDepth = 2.6;
// Preserve a straight seafront and measure spacing perpendicular to the bay stripes.
const seaRow = Array.from({ length: 6 }, (_, i): ParkingLayoutSpot => ({
  kind: "yige",
  id: `S-${i + 1}`,
  position: [(i - 2.5) * width / Math.cos(angle), 0, -9.35],
  rotation: [0, angle, 0],
  spotWidth: width,
}));

// 绿色目标位是画面从左数第三个斜车位。
export const SEA_TARGET = seaRow[2];

export const COAST_CHALLENGE: GameLevel = {
  id: 2,
  theme: "coast",
  label: "樱花海岸",
  difficultyStars: 2,
  challengeHint: "绕中央车阵，从海边通道左侧顺斜位停进 S-3",
  goalHeading: Math.PI / 2 + angle,
  winText: "海风吹过，樱花正好",
  winSubText: "在海边停一会儿吧。",
  loseText: "离海边还差一点",
  loseSubText: "先从左侧绕到下方，再沿右侧通道上来，到左侧掉头后停进绿色虚框。",
  timeLimitSec: 120,
  wallet: 5000,
  penaltyPerHit: 1000,
  // 出生点位于上下两排车位之间的通道，车头朝左，需要绕行中央车位才能到达海边。
  initialPos: [0, 0, 1.57],
  initialRotY: Math.PI,
  spotWidth: width,
  spotDepth: 3.28,
  boundary: { size: 22.8, height: .5, thickness: .16 },
  walls: [],
  targetSpots: [SEA_TARGET.id],
  emptySpotsCount: 1,
  // 除绿色目标位外全部停满，只留出一条绕行的行车通道。
  parkingLayout: [
    ...seaRow,
    // 上下两排背靠背停放，取代原来的一排，同时把海边通道压窄到约 2.8。
    // 上排再向海边移动 0.5，把海边通道从 2.8 收窄到约 2.3。
    { kind: "yipai", idPrefix: "U", anchor: [-1.3, 0, -4.13], count: 10, rotationY: 0, spotDepth: rowDepth },
    { kind: "yipai", idPrefix: "N", anchor: [-1.3, 0, -1.03], count: 10, rotationY: Math.PI, spotDepth: rowDepth },
    // 左右两排各 4 个，收窄左右两条绕行通道。
    { kind: "yipai", idPrefix: "W", anchor: [-9.9, 0, 2.87], count: 4, rotationY: Math.PI / 2, spotDepth: rowDepth },
    { kind: "yipai", idPrefix: "E", anchor: [9.9, 0, 2.87], count: 4, rotationY: -Math.PI / 2, spotDepth: rowDepth },
    // 出生点下方的中央排，把车道绕成 U 形。
    { kind: "yipai", idPrefix: "M", anchor: [0, 0, 4.17], count: 9, rotationY: 0, spotDepth: rowDepth },
    // 最南侧一整排，封住绕行路线的下边界。
    { kind: "yipai", idPrefix: "P", anchor: [0, 0, 9.57], count: 12, rotationY: 0, spotDepth: rowDepth },
  ],
};
