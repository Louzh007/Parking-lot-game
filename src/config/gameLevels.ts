import { bayWidth, bayX, parkingZ } from "./carrierLayout";
import { northernPerimeter } from "./northernLots";
import { COAST_CHALLENGE } from "./coastChallenge";
import type { BezierRoadConfig } from "./roads";

// src/config/gameLevels.ts
//
// 【这个文件是干什么的】
// 集中配置每一关：倒计时、罚款、玩家出生点、结算文案、墙体、车位怎么摆等。
// 改关卡难度、换停车场形状，主要都在这里改。
//
// 【车位怎么配】
// 用 parkingLayout 数组，里面每一项要么是：
//   - kind: "yipai" → 一整排自动生成（写 anchor、count、rotationY 即可）
//   - kind: "yige"  → 单独一个车位，自己写 position / rotation（适合怪位置）
// 游戏运行时会在 ParkingLevel 里调用 expandParkingLayoutToSpots() 展开成「扁平车位列表」。
// 车位「宽度」= spotWidth（关卡默认 + 每排/单个可覆盖）；「进深/长度」= spotDepth（同上，默认 PARKING_SPOT_DEPTH）。
//
// 【注意】以后改代码请尽量保留这些中文注释，方便新手对照。

export interface WallConfig {
  /** 墙体中心在世界坐标里的位置 [x, y, z] */
  position: [number, number, number];
  /** 墙体盒子尺寸 [长, 高, 厚]，和 Three 里 box 一致 */
  args: [number, number, number];
  /** 墙体欧拉角 [rx, ry, rz]；自定义地图用它支持斜向墙体 */
  rotation?: [number, number, number];
}

export interface LevelBoundaryConfig {
  /** 可活动区域尺寸，单位和关卡坐标一致；15 表示 15x15 的正方形停车场 */
  size: number;
  /** 外围网围栏高度；不写默认 1.65（关卡内部墙体单独在 walls 配置） */
  height?: number;
  /** 外围碰撞厚度；不写默认 0.12 */
  thickness?: number;
  /** 围墙中心的 Y 坐标；不写则按 height/2 自动放到地面上方 */
  centerY?: number;
  /** 围栏最大柱距；按边长等分，不会在末尾留下不完整网片 */
  panelWidth?: number;
}

/** 可重复摆放的停车场设施；外围边界围栏始终闭合，入口作为独立设施放置。 */
export type ParkingFacilityKind = "entrance" | "fence" | "carport" | "barrier";

/** 水泥墩按约 0.5 游戏单位 / 米摆放；长度沿局部 X，底宽沿局部 Z。 */
export const CONCRETE_BARRIER_DIMENSIONS = {
  width: 1.5, depth: 0.4, height: 0.45,
  minWidth: 0.35, minDepth: 0.15, minHeight: 0.15,
} as const;

/** 模型、俯视图与地图校验统一使用同一组尺寸下限。 */
export function getConcreteBarrierDimensions({ width, depth, height }: {
  width?: number; depth?: number; height?: number;
} = {}) {
  const defaults = CONCRETE_BARRIER_DIMENSIONS;
  return {
    width: Math.max(defaults.minWidth, width ?? defaults.width),
    depth: Math.max(defaults.minDepth, depth ?? defaults.depth),
    height: Math.max(defaults.minHeight, height ?? defaults.height),
  };
}

export interface ParkingFacilityConfig {
  kind: ParkingFacilityKind;
  position: [number, number, number];
  /** Three 世界坐标中的 Y 轴旋转角，弧度。 */
  rotationY?: number;
  /** 入口沿自身 Z 轴镜像；岗亭保留在局部左侧，进出方向上下互换。 */
  flipZ?: boolean;
  /** 入口为净通行宽度，围栏/水泥墩为长度，车棚为覆盖宽度。 */
  width: number;
  depth?: number;
  height?: number;
}

export interface ParkingCarportConfig {
  /** 车棚中心；width/depth 对应要覆盖的车位占地，立柱自动放在左右外侧。 */
  position: [number, number, number];
  rotationY?: number;
  width: number;
  depth: number;
  height?: number;
}

/** 游戏模式额外道具障碍。lixiangbaimo 保留旧存档标识，现使用乘用车素材包。 */
export type PropObstacleKind = "xuegaotong" | "dianpingche" | "lixiangbaimo";

export interface PropObstacleConfig {
  kind: PropObstacleKind;
  /** 刚体原点在世界坐标中的位置（一般 y=0 贴地） */
  position: [number, number, number];
  /** 欧拉角 [rx, ry, rz]，弧度；不写为 [0,0,0] */
  rotation?: [number, number, number];
  /** 模型统一缩放；不写为 1 */
  scale?: number;
  /** Rapier 长方体碰撞半尺寸 [hx, hy, hz]；不写用 ParkingLevel 里各 kind 的默认值，可在关卡里单独覆盖以贴合模型 */
  colliderHalfExtents?: [number, number, number];
  /** 碰撞盒中心相对刚体原点的偏移；不写则按「盒底贴 y=0」自动算 */
  colliderPosition?: [number, number, number];
  /** 质量，越大越难顶开；不写用各 kind 默认 */
  mass?: number;
}

/** 展开后每个车位的最终数据（ParkingLevel 里画线、放占位车用） */
export interface ParkingSpotDef {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  spotWidth?: number;
  /** 车位进深（画线框深度）；展开时由关卡/行配置写入 */
  spotDepth?: number;
}

/** 单个车位：完全手写，适合不规则位置 */
export type ParkingLayoutSpot = {
  kind: "yige";
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  spotWidth?: number;
  /** 单个车位进深；不写用关卡 spotDepth / 全局默认 */
  spotDepth?: number;
};

/** 一整排自动生成：给一个锚点 + rotationY，按 count 排开（类似以前单侧 rows=N） */
export type ParkingLayoutRow = {
  kind: "yipai";
  /** 车位 ID 前缀：会生成 idPrefix-1、idPrefix-2 … 直到 idPrefix-count */
  idPrefix: string;
  /** 这一排的几何中心（世界坐标）；多个车位沿中心左右/前后对称铺开 */
  anchor: [number, number, number];
  /** 这一排连续几个车位（你要 6 个就写 6） */
  count: number;
  /** 整排绕 Y 轴转多少弧度；每个车位的线框 + 白模车都用这个朝向 */
  rotationY: number;
  /**
   * 车位的排布方向（在旋转 rotationY 之前的「局部坐标」里）：
   * - 默认不写 = "x"：沿局部 X 方向并排，间距 = spotWidth
   * - "z"：沿局部 Z 方向排成一列，间距 = 本排或关卡的 spotDepth
   */
  along?: "x" | "z";
  /** 这一排每个车位多宽；不写就用关卡里的 spotWidth */
  spotWidth?: number;
  /** 这一排车位进深（画线 + along:"z" 时间距）；不写用关卡 spotDepth / 全局默认 */
  spotDepth?: number;
};

export type ParkingLayoutItem = ParkingLayoutSpot | ParkingLayoutRow;

/** 车位进深默认值；关卡里可写 `spotDepth` 覆盖，与 ParkingLevel 画线一致 */
export const PARKING_SPOT_DEPTH = 3.4;

/**
 * 把一关的 parkingLayout 展开成 ParkingSpotDef[]（纯数组，方便后面遍历）。
 * 顺序 = parkingLayout 里写的顺序：先处理完第一个 yipai/yige，再处理下一个。
 */
export function expandParkingLayoutToSpots(level: GameLevel): ParkingSpotDef[] {
  const defaultW = level.spotWidth;
  const defaultD = level.spotDepth ?? PARKING_SPOT_DEPTH;
  const out: ParkingSpotDef[] = [];

  for (const item of level.parkingLayout) {
    // ---------- 单个手写车位 ----------
    if (item.kind === "yige") {
      out.push({
        id: item.id,
        position: item.position,
        rotation: item.rotation,
        spotWidth: item.spotWidth,
        spotDepth: item.spotDepth ?? defaultD,
      });
      continue;
    }

    // ---------- 一整排自动生成 ----------
    const w = item.spotWidth ?? defaultW;
    const d = item.spotDepth ?? defaultD;
    const n = item.count;
    const ry = item.rotationY;
    const cos = Math.cos(ry);
    const sin = Math.sin(ry);
    const along = item.along ?? "x";

    for (let i = 0; i < n; i++) {
      // 先在局部平面里算偏移（along=x 横向排开；along=z 纵向一列）
      let lx = 0;
      let lz = 0;
      if (along === "x") {
        lx = (i - (n - 1) / 2) * w;
      } else {
        lz = (i - (n - 1) / 2) * d;
      }
      const ax = item.anchor[0];
      const ay = item.anchor[1];
      const az = item.anchor[2];
      // 再绕 Y 轴旋转到世界坐标（和以前的 groupRotation 算法一致）
      const wx = ax + lx * cos - lz * sin;
      const wz = az + lx * sin + lz * cos;
      out.push({
        id: `${item.idPrefix}-${i + 1}`,
        position: [wx, ay, wz],
        rotation: [0, ry, 0],
        spotWidth: item.spotWidth,
        spotDepth: d,
      });
    }
  }

  return out;
}

export type LevelTheme = "city" | "desert" | "coast" | "roof" | "carrier" | "iceland" | "garage";

export function isScenicLot(level: GameLevel) {
  return Boolean(level.districtLot || level.theme === "desert" || level.theme === "coast" || level.theme === "roof" || level.theme === "carrier" || level.theme === "iceland" || level.theme === "garage");
}

export interface GameLevel {
  /** 入场操作提示，以及指定车头方向的车位（玩家绕 Y 轴的角度）。 */
  challengeHint?: string;
  goalHeading?: number;
  /** 需倒车越过车位入口，允许入位后前移微调。 */
  reverseEntry?: boolean;
  /** 未指定主题的内置关卡和编辑器地图沿用城市环境。 */
  theme?: LevelTheme;
  /** 旧城区场景同时启用安全岛、分区标线和斜俯视镜头。 */
  districtLot?: boolean;
  /** 贝塞尔道路及两侧固定路沿；道路首尾开放，局部控制点随道路旋转。 */
  roads?: BezierRoadConfig[];
  id: number;
  label: string;
  difficultyStars: 1 | 2 | 3 | 4; // 难度星级（1～4），HUD 里画星星用
  winText: string; // 胜利结算弹窗主文案
  loseText: string; // 失败结算弹窗主文案
  /** 胜利结算弹窗副文案（提示框内） */
  winSubText: string;
  /** 失败结算弹窗副文案（提示框内） */
  loseSubText: string;
  timeLimitSec: number; // 本关倒计时（秒）
  /** 本关车辆启动后播放的 BGM；不写则使用默认游戏 BGM */
  bgm?: string;
  wallet: number; // 开局「罚款额度」有多少钱
  penaltyPerHit: number; // 撞一次扣多少钱
  initialPos: [number, number, number]; // 玩家车出生位置
  initialRotY: number; // 玩家车出生朝向（弧度）
  /** 画车位线默认宽度；yipai / yige 里都可以单独覆盖 */
  spotWidth: number;
  /**
   * 车位进深（白线框「长度」方向、along:"z" 的排间距）；
   * 不写则使用 PARKING_SPOT_DEPTH（默认 3.4）
   */
  spotDepth?: number;
  /** 优先从这些车位 ID 里抽「空位」当目标；可写多个再随机 */
  targetSpots: string[];
  /**
   * 额外空车位（不显示绿色目标引导）：
   * - 这些车位会留空（不放占位白模车）
   * - 但不会显示绿色半透明提示
   */
  silentEmptySpots?: string[];
  /** 本关要随机几个空位（会先尽量满足 targetSpots） */
  emptySpotsCount: number;
  /** 停车场外边界：自动生成四面无尖刺金属网围栏 */
  boundary?: LevelBoundaryConfig;
  /** 可选钢结构车棚；建议先覆盖一整排，避免把立柱放在相邻车位之间。 */
  carports?: ParkingCarportConfig[];
  /** 自定义编辑器中摆放的入口、独立围栏、车棚。 */
  facilities?: ParkingFacilityConfig[];
  /** 墙体列表：每堵墙 position + args，和车位一样手写 */
  walls: WallConfig[];
  /**
   * 车位布局：数组里可混用
   *   kind: "yipai" → 一排自动生成
   *   kind: "yige"  → 一个一个手写
   * 例：先写两排 yipai，再插一个 yige 当特殊车位，完全可以。
   */
  parkingLayout: ParkingLayoutItem[];
  /**
   * 道具障碍（雪糕筒 / 电瓶车等）：每关单独写位置、旋转、缩放；
   * 不写或写 [] 则本关不放。模型路径见 ParkingLevel 内 PROP_MODEL_PATH。
   */
  propObstacles?: PropObstacleConfig[];
  /** 是否开启空格跳跃（开启后游戏控制区会显示空格按钮） */
  enableSpaceJump?: boolean;
}

// =============================================================================
// 下面 GAME_LEVELS 里是各关的具体数据；改坐标前建议先备份一行。
// =============================================================================

export const GAME_LEVELS: GameLevel[] = [
  // ---------------------------------------------------------------------------
  // 第 1 关：旧城区地面停车场，绿色 B-1 为唯一目标
  // ---------------------------------------------------------------------------
  {
    id: 1,
    label: "旧城区",
    difficultyStars: 1,
    winText: "AUV 我就知道你可以的",
    loseText: "你会玩个刁",
    winSubText: "这还是国内吗，哪还有这么宽的车位啊",
    loseSubText: "这种不是闭着眼睛停吗",
    timeLimitSec: 60,
    bgm: "/BGM/TokyoDrift.mp3",
    wallet: 5000,
    penaltyPerHit: 1000,
    districtLot: true,
    initialPos: [-2.3, 0, 2.66],
    initialRotY: Math.PI / 2,
    spotWidth: 1.8,
    targetSpots: ["B-1"],
    emptySpotsCount: 1,
    silentEmptySpots: ["A-2", "A-4", "A-5", "A-7", "B-2", "B-4", "C-3", "D-2", "E-1", "E-3", "F-1", "F-4"],
    boundary: { size: 22.8, height: 1.12 },
    walls: [],
    parkingLayout: [
      { kind: "yipai", idPrefix: "A", anchor: [0, 0, -9.45], count: 8, rotationY: 0 },
      { kind: "yipai", idPrefix: "B", anchor: [2, 0, 2.24], count: 4, rotationY: 0 },
      { kind: "yipai", idPrefix: "C", anchor: [0, 0, -2.24], count: 6, rotationY: Math.PI },
      { kind: "yipai", idPrefix: "D", anchor: [-9.45, 0, 3.9], count: 4, rotationY: Math.PI/2 },
      { kind: "yipai", idPrefix: "E", anchor: [9.45, 0, -1], count: 5, rotationY: -Math.PI/2 },
      { kind: "yipai", idPrefix: "F", anchor: [0, 0, 9.45], count: 6, rotationY: Math.PI },
    ],
    facilities: [
      { kind: "fence", position: [-3.5, .1, 0], width: 4.3, height: 1.15 },
      { kind: "fence", position: [.64, .1, 0], width: 2.65, height: 1.15 },
      { kind: "fence", position: [4.55, .1, 0], width: 2.95, height: 1.15 },
    ],
  },
  COAST_CHALLENGE,
  {
    id: 3,
    theme: "desert",
    label: "荒漠公路",
    difficultyStars: 2,
    challengeHint: "留意沙尘暴，侧方停入 A-3",
    winText: "抵达公路餐厅",
    winSubText: "刚好赶上最后一壶咖啡。",
    loseText: "再试一次",
    loseSubText: "绕过锥桶，等沙尘散去再修正车尾。",
    timeLimitSec: 100,
    bgm: "/BGM/huantaipingyang.mp3",
    wallet: 3000,
    penaltyPerHit: 1000,
    initialPos: [0, 0, 8],
    initialRotY: 0,
    spotWidth: 1.3,
    spotDepth: 3.2,
    targetSpots: ["A-3"],
    emptySpotsCount: 1,
    boundary: { size: 22.8, height: .56, thickness: .16 },
    walls: [{ position: [0, 0, -1], args: [13, 1, 0.4] }],
    parkingLayout: [
      {
        kind: "yipai",
        idPrefix: "A",
        anchor: [0, 0, 0],
        count: 4,
        rotationY: -Math.PI / 2,
        along: "z",
      },
      { kind: "yipai", idPrefix: "W", anchor: [-9.45, 0, -1.125], count: 4, rotationY: Math.PI / 2, spotWidth: 2.25 },
      { kind: "yipai", idPrefix: "E", anchor: [9.45, 0, -1.125], count: 4, rotationY: -Math.PI / 2, spotWidth: 2.25 },
    ],
    propObstacles: [
      { kind: "xuegaotong", position: [3, 0, 2] },
      { kind: "xuegaotong", position: [-4, 0, 2] },
    ],
  },
  {
    id: 4,
    theme: "garage",
    label: "地下车库 B2",
    difficultyStars: 3,
    challengeHint: "从左侧绕过立柱，沿窄通道倒车入库 A-6",
    goalHeading: -Math.PI / 2,
    reverseEntry: true,
    winText: "负二层到达",
    winSubText: "记住 A 区的车位，电梯就在前面。",
    loseText: "再试一次",
    loseSubText: "绕过左侧立柱，车头开过路口，再沿窄通道倒向 A-6。",
    timeLimitSec: 90,
    bgm: "/BGM/lixiang.mp3",
    wallet: 3000,
    penaltyPerHit: 1000,
    initialPos: [0, 0, 8],
    initialRotY: Math.PI,
    spotWidth: 1.3,
    spotDepth: 3,
    targetSpots: ["A-6"],
    emptySpotsCount: 1,
    walls: [
      { position: [.08, 0.5, -4.63], args: [8.16, 0.8, 0.8] },
      // 墙面在 x=4.2，与加宽后边线在 x=4.0 的 A-6 保持约 0.2 的间隙。
      { position: [4.5, 0.5, 0], args: [.6, 0.8, 9.16] },
    ],
    parkingLayout: [
      {
        kind: "yipai",
        idPrefix: "A",
        anchor: [-0.65, 0, -2.45],
        count: 5,
        rotationY: 0,
      },
      // 目标位单独加宽一点，右侧墙贴着停车位；A-5 仍是占位车。
      {
        kind: "yige",
        id: "A-6",
        position: [3.3, 0, -2.45],
        rotation: [0, 0, 0],
        spotWidth: 1.4,
        spotDepth: 3,
      },
      {
        kind: "yipai",
        idPrefix: "B",
        // B-1 正对目标位，封住右侧捷径；两排标线间的倒车通道再收窄到约 1.6。
        anchor: [0, 0, 2.15],
        count: 6,
        rotationY: Math.PI,
      },
      // 两侧车位向中央收拢，缩窄左右绕行通道；冰岛关卡继续使用共享的 northernPerimeter。
      { kind: "yipai", idPrefix: "W", anchor: [-9, 0, 0], count: 6, rotationY: Math.PI / 2, spotWidth: 1.8, spotDepth: 3.2 },
      { kind: "yipai", idPrefix: "E", anchor: [9, 0, 0], count: 6, rotationY: -Math.PI / 2, spotWidth: 1.8, spotDepth: 3.2 },
    ],
  },
  {
    id: 5,
    theme: "roof",
    label: "云端工地",
    difficultyStars: 4,
    challengeHint: "穿过入口，向左借位后倒入 R-1",
    goalHeading: Math.PI,
    reverseEntry: true,
    winText: "夜班收工",
    winSubText: "吊臂停了，城里的灯还亮着。",
    loseText: "再试一次",
    loseSubText: "等内场吊物通过，再向左打满，倒车回正进入 R-1。",
    timeLimitSec: 100,
    bgm: "/BGM/AE86.mp3",
    wallet: 3000,
    penaltyPerHit: 2000,
    initialPos: [-9, 0, 0],
    initialRotY: 0,
    spotWidth: 1.3,
    spotDepth: 3,
    targetSpots: ["R-1"],
    emptySpotsCount: 1,
    boundary: { size: 22.8, height: 1.22, thickness: .18, panelWidth: 2.35 },
    walls: [
      { position: [-.65, 0.5, -4.48], args: [10.3, 1, 0.5] },
      { position: [-.65, 0.5, 4.48], args: [10.3, 1, 0.5] },
      { position: [4.45, 0.5, 0], args: [0.5, 1, 8.46] },
    ],
    parkingLayout: [
      {
        kind: "yipai",
        idPrefix: "TL",
        anchor: [-3.75, 0, -2.48],
        count: 3,
        rotationY: 0,
      },
      {
        kind: "yipai",
        idPrefix: "BL",
        anchor: [-3.75, 0, 2.48],
        count: 3,
        rotationY: Math.PI,
      },
      {
        kind: "yipai",
        idPrefix: "R",
        anchor: [2.38, 0, 0],
        count: 6,
        rotationY: -Math.PI / 2,
        along: "x",
      },
    ],
    propObstacles: [
      { kind: "xuegaotong", position: [4.01, 0, 3.95] },
    ],
  },
  {
    id: 6,
    theme: "iceland",
    label: "冰岛极光",
    difficultyStars: 4,
    challengeHint: "冰面提前收油，两个绿框任选一个",
    winText: "极光之夜",
    winSubText: "车停好了，去木屋里暖暖手吧。",
    loseText: "再试一次",
    loseSubText: "在入口前减速，低速打方向，停进任一绿框。",
    timeLimitSec: 90,
    bgm: "/BGM/F1.mp3",
    wallet: 3000,
    penaltyPerHit: 3000,
    initialPos: [0, 0, 8],
    initialRotY: 0,
    spotWidth: 1.3,
    spotDepth: 3,
    enableSpaceJump: true,
    targetSpots: ["A-4", "A-5"],
    silentEmptySpots: ["B-1", "B-2", "W-2", "W-4", "W-5", "E-2", "E-3", "E-5"],
    emptySpotsCount: 2,
    walls: [
      { position: [0, 0.5, -4.1], args: [7.5, 0.3, 0.3] },
      { position: [4.2, 0.5, 0], args: [0.3, 0.3, 8.5] },
      { position: [-4.2, 0.5, 0], args: [0.3, 0.3, 8.5] },
    ],
    parkingLayout: [
      {
        kind: "yipai",
        idPrefix: "A",
        anchor: [0, 0, -2.2],
        count: 6,
        rotationY: 0,
      },
      {
        kind: "yipai",
        idPrefix: "B",
        anchor: [-0.6, 0, 2.2],
        count: 5,
        rotationY: Math.PI,
      },
      ...northernPerimeter,
    ],
    propObstacles: [
      {
        kind: "lixiangbaimo",
        position: [1.45, 0, 2.5],
        scale: .92,
        rotation: [0, 0.3, 0],
      },
    ],
  },
  {
    id: 7,
    theme: "carrier",
    label: "远洋甲板",
    difficultyStars: 4,
    challengeHint: "驶入跑道，右转向前方行驶",
    goalHeading: Math.PI/2,
    reverseEntry: true,
    winText: "七关通关",
    winSubText: "从旧城区一路开到海上，最后一个车位也拿下了。",
    loseText: "再试一次",
    loseSubText: "预警时把整车移出黄线，战机通过后倒入左侧 B-3。",
    timeLimitSec: 100,
    bgm: "/BGM/TokyoDrift.mp3",
    wallet: 3000,
    penaltyPerHit: 2000,
    initialPos: [6.1, 0, 18],
    initialRotY: Math.PI,
    spotWidth: bayWidth,
    spotDepth: 2.98,
    targetSpots: ["B-3"],
    emptySpotsCount: 1,
    walls: [],
    parkingLayout: [
      { kind: "yipai", idPrefix: "A", anchor: [bayX, 0, parkingZ], count: 5, rotationY: Math.PI, along: "z" },
      { kind: "yipai", idPrefix: "B", anchor: [-bayX, 0, parkingZ], count: 5, rotationY: Math.PI, along: "z" },
    ],
  },
];
