import type { GameLevel, PropObstacleKind } from "./gameLevels";

export const CUSTOM_MAP_STORAGE_KEY = "parking-game.custom-maps.v1";
export const CUSTOM_MAP_VERSION = 1 as const;
export const CUSTOM_MAP_WALLET = 5000;
export const CUSTOM_MAP_BOUNDS = { width: 24, depth: 16 } as const;
export const DEFAULT_CUSTOM_SPOT_WIDTH = 1.8;
export const DEFAULT_CUSTOM_SPOT_DEPTH = 3.4;

export type ParkingSpotState = "occupied" | "empty" | "target";

export interface CustomParkingSpot {
  id: string;
  x: number;
  z: number;
  rotationY: number;
  state: ParkingSpotState;
  spotWidth?: number;
  spotDepth?: number;
}

export interface CustomParkingRowSpot {
  id: string;
  /** 相对车位排中心的局部坐标，整排旋转时会一起变换 */
  offsetX: number;
  offsetZ: number;
  /** 相对车位排方向的独立旋转，用于组内多选旋转 */
  rotationOffset?: number;
  state: ParkingSpotState;
}

export interface CustomParkingRow {
  id: string;
  x: number;
  z: number;
  rotationY: number;
  spotWidth?: number;
  spotDepth?: number;
  spots: CustomParkingRowSpot[];
}

export interface FlattenedCustomParkingSpot extends CustomParkingSpot {
  rowId?: string;
}

export interface CustomWall {
  id: string;
  x: number;
  z: number;
  length: number;
  rotationY: number;
}

export interface CustomObstacle {
  id: string;
  kind: PropObstacleKind;
  x: number;
  z: number;
  rotationY: number;
}

export interface CustomMap {
  version: typeof CUSTOM_MAP_VERSION;
  id: string;
  name: string;
  updatedAt: number;
  settings: {
    timeLimitSec: number;
    penaltyPerHit: number;
  };
  spawn: {
    x: number;
    z: number;
    rotationY: number;
  };
  parkingSpots: CustomParkingSpot[];
  parkingRows: CustomParkingRow[];
  walls: CustomWall[];
  obstacles: CustomObstacle[];
}

export type CustomSelection =
  | { kind: "spawn" }
  | { kind: "spot"; id: string }
  | { kind: "row"; id: string }
  | { kind: "rowSpot"; rowId: string; id: string }
  | { kind: "wall"; id: string }
  | { kind: "obstacle"; id: string };

function createId(prefix: string): string {
  const suffix =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${suffix}`;
}

export function makeEntityId(prefix: string): string {
  return createId(prefix);
}

function rowOffsets(count: number, spotWidth: number): number[] {
  return Array.from(
    { length: count },
    (_, index) => (index - (count - 1) / 2) * spotWidth,
  );
}

export function createParkingRow(
  count = 3,
  x = 0,
  z = 0,
): CustomParkingRow {
  return {
    id: createId("row"),
    x,
    z,
    rotationY: 0,
    spotWidth: DEFAULT_CUSTOM_SPOT_WIDTH,
    spotDepth: DEFAULT_CUSTOM_SPOT_DEPTH,
    spots: rowOffsets(count, DEFAULT_CUSTOM_SPOT_WIDTH).map((offsetX) => ({
      id: createId("row-spot"),
      offsetX,
      offsetZ: 0,
      state: "occupied",
    })),
  };
}

export function resizeParkingRow(
  row: CustomParkingRow,
  requestedCount: number,
): CustomParkingRow {
  const count = Math.max(1, Math.min(12, Math.round(requestedCount)));
  const existing = row.spots.slice(0, count);
  while (existing.length < count) {
    existing.push({
      id: createId("row-spot"),
      offsetX: 0,
      offsetZ: 0,
      state: "occupied",
    });
  }
  const offsets = rowOffsets(
    count,
    row.spotWidth ?? DEFAULT_CUSTOM_SPOT_WIDTH,
  );
  return {
    ...row,
    spots: existing.map((spot, index) => ({
      ...spot,
      offsetX: offsets[index],
      offsetZ: 0,
    })),
  };
}

export function flattenCustomParkingSpots(
  map: CustomMap,
): FlattenedCustomParkingSpot[] {
  const standalone: FlattenedCustomParkingSpot[] = map.parkingSpots.map(
    (spot) => ({ ...spot }),
  );
  const grouped = map.parkingRows.flatMap((row) => {
    const cos = Math.cos(row.rotationY);
    const sin = Math.sin(row.rotationY);
    return row.spots.map((spot) => ({
      id: spot.id,
      rowId: row.id,
      x: row.x + spot.offsetX * cos - spot.offsetZ * sin,
      z: row.z + spot.offsetX * sin + spot.offsetZ * cos,
      rotationY: row.rotationY + (spot.rotationOffset ?? 0),
      state: spot.state,
      spotWidth: row.spotWidth ?? DEFAULT_CUSTOM_SPOT_WIDTH,
      spotDepth: row.spotDepth ?? DEFAULT_CUSTOM_SPOT_DEPTH,
    }));
  });
  return [...standalone, ...grouped];
}

export function createCustomMap(name = "我的停车场"): CustomMap {
  const now = Date.now();
  return {
    version: CUSTOM_MAP_VERSION,
    id: createId("map"),
    name,
    updatedAt: now,
    settings: {
      timeLimitSec: 90,
      penaltyPerHit: 1000,
    },
    spawn: {
      x: -8,
      z: 0,
      rotationY: 0,
    },
    parkingSpots: [
      { id: createId("spot"), x: 2.2, z: -3, rotationY: 0, state: "occupied" },
      { id: createId("spot"), x: 4, z: -3, rotationY: 0, state: "target" },
      { id: createId("spot"), x: 5.8, z: -3, rotationY: 0, state: "occupied" },
      { id: createId("spot"), x: 2.2, z: 3, rotationY: Math.PI, state: "occupied" },
      { id: createId("spot"), x: 4, z: 3, rotationY: Math.PI, state: "occupied" },
      { id: createId("spot"), x: 5.8, z: 3, rotationY: Math.PI, state: "occupied" },
    ],
    parkingRows: [],
    walls: [
      { id: createId("wall"), x: 4, z: -5.2, length: 8, rotationY: 0 },
      { id: createId("wall"), x: 8.2, z: 0, length: 10.8, rotationY: Math.PI / 2 },
      { id: createId("wall"), x: 4, z: 5.2, length: 8, rotationY: 0 },
    ],
    obstacles: [],
  };
}

export function cloneCustomMap(source: CustomMap, name?: string): CustomMap {
  return {
    ...structuredClone(source),
    id: createId("map"),
    name: name ?? `${source.name} 副本`,
    updatedAt: Date.now(),
    parkingSpots: source.parkingSpots.map((spot) => ({
      ...spot,
      id: createId("spot"),
    })),
    parkingRows: source.parkingRows.map((row) => ({
      ...row,
      id: createId("row"),
      spots: row.spots.map((spot) => ({
        ...spot,
        id: createId("row-spot"),
      })),
    })),
    walls: source.walls.map((wall) => ({ ...wall, id: createId("wall") })),
    obstacles: source.obstacles.map((obstacle) => ({
      ...obstacle,
      id: createId("obstacle"),
    })),
  };
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

type StoredCustomMap = Omit<CustomMap, "parkingRows"> & {
  parkingRows?: CustomParkingRow[];
};

function isValidMap(value: unknown): value is StoredCustomMap {
  if (!value || typeof value !== "object") return false;
  const map = value as Partial<StoredCustomMap>;
  return (
    map.version === CUSTOM_MAP_VERSION &&
    typeof map.id === "string" &&
    typeof map.name === "string" &&
    Boolean(map.settings) &&
    isFiniteNumber(map.settings?.timeLimitSec) &&
    isFiniteNumber(map.settings?.penaltyPerHit) &&
    Boolean(map.spawn) &&
    isFiniteNumber(map.spawn?.x) &&
    isFiniteNumber(map.spawn?.z) &&
    isFiniteNumber(map.spawn?.rotationY) &&
    Array.isArray(map.parkingSpots) &&
    Array.isArray(map.walls) &&
    Array.isArray(map.obstacles)
  );
}

export function loadCustomMaps(): CustomMap[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_MAP_STORAGE_KEY);
    if (!raw) return [createCustomMap()];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [createCustomMap()];
    const maps = parsed.filter(isValidMap).map((map) => ({
      ...map,
      parkingRows: Array.isArray(map.parkingRows) ? map.parkingRows : [],
    }));
    return maps.length > 0 ? maps : [createCustomMap()];
  } catch {
    return [createCustomMap()];
  }
}

export function saveCustomMaps(maps: CustomMap[]): void {
  window.localStorage.setItem(CUSTOM_MAP_STORAGE_KEY, JSON.stringify(maps));
}

export function customMapToGameLevel(map: CustomMap): GameLevel {
  const allSpots = flattenCustomParkingSpots(map);
  const target = allSpots.find((spot) => spot.state === "target");
  const gameSpotIds = new Map(
    allSpots.map((spot, index) => [spot.id, `P-${index + 1}`]),
  );
  const silentEmptySpots = allSpots
    .filter((spot) => spot.state === "empty")
    .map((spot) => gameSpotIds.get(spot.id)!)
    .filter(Boolean);

  return {
    id: -1,
    label: map.name,
    difficultyStars: 2,
    winText: "停车完成",
    loseText: "本次挑战失败",
    winSubText: "这张停车场是你亲手设计的",
    loseSubText: "调整地图或再试一次",
    timeLimitSec: map.settings.timeLimitSec,
    wallet: CUSTOM_MAP_WALLET,
    penaltyPerHit: map.settings.penaltyPerHit,
    initialPos: [map.spawn.x, 0, map.spawn.z],
    initialRotY: map.spawn.rotationY,
    spotWidth: 1.8,
    spotDepth: 3.4,
    targetSpots: target ? [gameSpotIds.get(target.id)!] : [],
    emptySpotsCount: target ? 1 : 0,
    silentEmptySpots,
    boundary: { size: 40 },
    walls: map.walls.map((wall) => ({
      position: [wall.x, 0.5, wall.z],
      args: [wall.length, 1, 0.35],
      rotation: [0, wall.rotationY, 0],
    })),
    parkingLayout: allSpots.map((spot) => ({
      kind: "yige" as const,
      id: gameSpotIds.get(spot.id)!,
      position: [spot.x, 0, spot.z],
      rotation: [0, spot.rotationY, 0],
      spotWidth: spot.spotWidth ?? DEFAULT_CUSTOM_SPOT_WIDTH,
      spotDepth: spot.spotDepth ?? DEFAULT_CUSTOM_SPOT_DEPTH,
    })),
    propObstacles: map.obstacles.map((obstacle) => ({
      kind: obstacle.kind,
      position: [obstacle.x, 0, obstacle.z],
      rotation: [0, obstacle.rotationY, 0],
    })),
  };
}

function localPoint(
  x: number,
  z: number,
  centerX: number,
  centerZ: number,
  rotationY: number,
): { x: number; z: number } {
  const dx = x - centerX;
  const dz = z - centerZ;
  const cos = Math.cos(-rotationY);
  const sin = Math.sin(-rotationY);
  return {
    x: dx * cos - dz * sin,
    z: dx * sin + dz * cos,
  };
}

export function validateCustomMap(map: CustomMap): string[] {
  const errors: string[] = [];
  const allSpots = flattenCustomParkingSpots(map);
  const targets = allSpots.filter((spot) => spot.state === "target");
  if (allSpots.length === 0) errors.push("至少放置一个停车位");
  if (targets.length !== 1) errors.push("必须设置且只能设置一个目标车位");

  const halfWidth = CUSTOM_MAP_BOUNDS.width / 2;
  const halfDepth = CUSTOM_MAP_BOUNDS.depth / 2;
  const outside = (x: number, z: number, margin = 0) =>
    Math.abs(x) + margin > halfWidth || Math.abs(z) + margin > halfDepth;

  if (outside(map.spawn.x, map.spawn.z, 0.8)) {
    errors.push("起始车超出了可编辑区域");
  }
  if (
    allSpots.some((spot) =>
      outside(
        spot.x,
        spot.z,
        Math.max(
          spot.spotWidth ?? DEFAULT_CUSTOM_SPOT_WIDTH,
          spot.spotDepth ?? DEFAULT_CUSTOM_SPOT_DEPTH,
        ) / 2,
      ),
    )
  ) {
    errors.push("有停车位超出了可编辑区域");
  }
  if (map.walls.some((wall) => outside(wall.x, wall.z, 0.25))) {
    errors.push("有墙体中心超出了可编辑区域");
  }
  if (map.obstacles.some((item) => outside(item.x, item.z, 0.4))) {
    errors.push("有障碍物超出了可编辑区域");
  }

  const spawnTouchesWall = map.walls.some((wall) => {
    const local = localPoint(
      map.spawn.x,
      map.spawn.z,
      wall.x,
      wall.z,
      wall.rotationY,
    );
    return Math.abs(local.x) < wall.length / 2 + 1.2 && Math.abs(local.z) < 1;
  });
  if (spawnTouchesWall) errors.push("起始车与墙体距离过近");

  return errors;
}
