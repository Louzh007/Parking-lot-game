/**
 * ParkingLevel.tsx —— 停车场关卡 3D 部分
 *
 * - 从 gameLevels 读当前关配置，用 expandParkingLayoutToSpots 得到每个车位位置
 * - 画地面、车位线、停放车辆、墙体；用 useFrame 做「停进空位」判定
 * - 停车成功条件（见下方 useFrame）：车速足够低 + 玩家车碰撞盒底面四角全部落在
 *   目标空位的矩形框内（spotWidth × spotDepth，与画白线一致）；不再用「离中心距离」判定
 * - 具体数值、注释以 src/config/gameLevels.ts 为准；改关卡优先改那边
 */
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody, CuboidCollider, type RapierRigidBody } from "@react-three/rapier";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import {
  GAME_LEVELS,
  expandParkingLayoutToSpots,
  PARKING_SPOT_DEPTH,
  type PropObstacleConfig,
  type PropObstacleKind,
  type GameLevel,
} from "../config/gameLevels";
import { getVehicleConfig } from "../config/vehicles";
import ParkingFence from "./parking/ParkingFence";
import ParkingFacility from "./parking/ParkingFacility";
import ParkingCarport from "./parking/ParkingCarport";
import BezierRoad from "./parking/BezierRoad";
import TrafficCone from "./parking/TrafficCone";
import {
  applyParkingAsphaltUVs,
  getParkingAsphaltMaterial,
  getParkingPaintMaterial,
} from "./parking/parkingAsphalt";

/** 浮点容差：角点在边界上也算在内 */
const EPS = 1e-3;
/** 车位旋转转四元数时复用，避免每帧 new Euler */
const _spotEulerForParking = new THREE.Euler();

/** 共享几何体与材质，减少大量车位/障碍车/墙体的重复显存分配与状态切换 */
const UNIT_BOX_GEOMETRY = new THREE.BoxGeometry(1, 1, 1);
const SPOT_TARGET_DASH_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#a8ff6b",
  emissive: "#6ee844",
  // 让绿线跨过泛光的亮度阈值，保留每段虚线的轮廓。
  emissiveIntensity: 13,
  roughness: 0.4,
  toneMapped: false,
});
const SPOT_WHEEL_STOP_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#938e83",
  roughness: 0.92,
  metalness: 0.02,
});
const WALL_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#a0a0a0",
  roughness: 0.5,
  metalness: 0.2,
});
const PROP_HIT_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#ff2200",
  emissive: "#ff0000",
  emissiveIntensity: 1.2,
  roughness: 0.6,
});

/** 世界坐标下四角是否全部落在车位局部 XZ 矩形内（含边界；Y 不参与，只看平面停车） */
function carCornersFullyInsideSpot(
  cornersWorld: THREE.Vector3[],
  spotPos: [number, number, number],
  spotRot: [number, number, number],
  spotWidth: number,
  spotDepth: number,
  invSpotQuat: THREE.Quaternion,
  delta: THREE.Vector3,
): boolean {
  const hw = spotWidth / 2 + EPS;
  const hd = spotDepth / 2 + EPS;
  const cx = spotPos[0];
  const cz = spotPos[2];
  // 世界偏移变到车位局部：local = inverse(q_spot) * (world - center)
  _spotEulerForParking.set(spotRot[0], spotRot[1], spotRot[2], "XYZ");
  invSpotQuat.setFromEuler(_spotEulerForParking).invert();

  for (let i = 0; i < 4; i++) {
    const c = cornersWorld[i];
    delta.set(c.x - cx, 0, c.z - cz);
    delta.applyQuaternion(invSpotQuat);
    // 与 ParkingSpotLines 里局部 X=宽、Z=深 一致
    if (Math.abs(delta.x) > hw || Math.abs(delta.z) > hd) {
      return false;
    }
  }
  return true;
}

// =================================================================
// --- 车辆配置---
// =================================================================
const PASSENGER_CAR_PACK = "./models/parked-cars/passenger-pack.glb";
const PASSENGER_CAR_MODELS = [
  "sedan", "suv", "hatchback", "wagon", "compact",
  "minivan", "sport", "offroad", "coupe", "pickup",
];
const PASSENGER_CAR_SCALE = 0.5; // 素材以米计，项目使用约半比例的车辆。
const PARKED_CAR_NEUTRAL_PAINTS = ["#d1d0cc", "#232426", "#919294", "#e6e5e0", "#55565a"];
const PARKED_CAR_DARK_RED_PAINT = "#632e2a";
// 从车身贴图的底色取参考亮度，保留烘焙的明暗变化。SUV 已经是黑色贴图。
const PARKED_CAR_PAINT_PEAKS: Partial<Record<string, number>> = {
  passenger_compact_paint: 1,
  passenger_coupe_paint: 0.83,
  passenger_hatchback_paint: 1,
  passenger_minivan_paint: 0.112,
  passenger_offroad_paint: 0.03,
  passenger_pickup_paint: 0.139,
  passenger_sedan_paint: 0.347,
  passenger_sport_paint: 0.99,
  passenger_wagon_paint: 0.35,
};
// 车模使用封闭的车窗表面，以深灰底色和柔和反光表现贴膜玻璃。
const PARKED_CAR_GLASS_MATERIAL = new THREE.MeshPhysicalMaterial({
  name: "passenger_glass",
  color: "#303639",
  metalness: 0,
  roughness: 0.25,
  specularIntensity: 0.38,
  side: THREE.DoubleSide,
});
const parkedCarPaintMaterials = new WeakMap<THREE.MeshStandardMaterial, Map<string, THREE.MeshStandardMaterial>>();

function getParkedCarMaterial(material: THREE.Material, paintColor: string): THREE.Material {
  if (material.name === PARKED_CAR_GLASS_MATERIAL.name) return PARKED_CAR_GLASS_MATERIAL;

  if (!(material instanceof THREE.MeshStandardMaterial) || !/^passenger_.*_paint$/.test(material.name)) {
    return material;
  }

  let paints = parkedCarPaintMaterials.get(material);
  if (!paints) {
    paints = new Map();
    parkedCarPaintMaterials.set(material, paints);
  }
  const paintPeak = PARKED_CAR_PAINT_PEAKS[material.name];
  const cacheKey = paintPeak ? paintColor : "original";
  const cached = paints.get(cacheKey);
  if (cached) return cached;

  const paint = material.clone();
  const tint = new THREE.Color(paintColor);
  paint.metalness *= 0.55;
  paint.onBeforeCompile = (shader) => {
    if (paintPeak) {
      shader.uniforms.uParkedCarTint = { value: tint };
      shader.uniforms.uParkedCarPaintPeak = { value: paintPeak };
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>
          uniform vec3 uParkedCarTint;
          uniform float uParkedCarPaintPeak;`)
        .replace("#include <map_fragment>", `#include <map_fragment>
          vec3 bodyTexel = diffuseColor.rgb;
          float peak = max(bodyTexel.r, max(bodyTexel.g, bodyTexel.b));
          float low = min(bodyTexel.r, min(bodyTexel.g, bodyTexel.b));
          float saturation = (peak - low) / max(peak, 0.001);
          float paintMask = smoothstep(0.2, 0.55, saturation);
          float paintShade = clamp(peak / uParkedCarPaintPeak, 0.0, 1.18);
          diffuseColor.rgb = mix(vec3(luminance(bodyTexel)), uParkedCarTint * paintShade, paintMask);`);
    }
    // 在贴图采样后提高粗糙度，柔化高光并保留贴图的局部变化。
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <roughnessmap_fragment>",
      "#include <roughnessmap_fragment>\nroughnessFactor = mix(0.36, 0.9, roughnessFactor);",
    );
  };
  paint.customProgramCacheKey = () => paintPeak ? "parked-car-tinted-paint" : "parked-car-paint";
  paints.set(cacheKey, paint);
  return paint;
}

// =================================================================
// --- Props ---
// =================================================================
interface ParkingLevelProps {
  currentModel?: string;
  carRigidBodyRef: React.RefObject<RapierRigidBody | null>;
  wheelSpeedRef: React.RefObject<number>;
  levelIndex: number; // 改为必填，用于回调
  onExitGame: () => void;
  onObstacleCollision: () => void; // ← 新增：告知 App 撞到障碍车了
  onParked: (levelIdx: number) => void; // ← 改为接收关卡索引
  onInitTarget: (id: string) => void; // ← 新增：告知 App 目标车位 ID
  /** 自定义试玩时直接传入关卡；不写仍按 levelIndex 读取官方关卡 */
  levelConfigOverride?: GameLevel;
  /** 开启后只有停进绿色目标车位才算成功 */
  targetOnly?: boolean;
}

// =================================================================
// --- 车位线 ---
// =================================================================
const ParkingSpotLines = ({
  spotNumber,
  position,
  rotation,
  isTarget,
  spotWidth, // 从关卡 / 车位定义传入（与停车判定矩形宽一致）
  spotDepth, // 车位进深（与停车判定矩形深一致）
}: {
  spotNumber: string;
  position: [number, number, number];
  rotation: [number, number, number];
  isTarget: boolean;
  spotWidth: number;
  spotDepth: number;
}) => {
  const lineWidth = 0.06;
  const lineHeight = 0.001;
  const spotLineMaterial = useMemo(() => getParkingPaintMaterial("spot"), []);

  return (
    <group position={position} rotation={rotation}>
      {/* 前边线（局部 +Z 方向一端） */}
      <mesh
        position={[0, lineHeight / 2, spotDepth / 2]}
        scale={[spotWidth + 0.1, lineHeight, lineWidth]}
        geometry={UNIT_BOX_GEOMETRY}
        material={spotLineMaterial}
        receiveShadow
        dispose={null}
      />
      {/* 左右侧边线 */}
      <mesh
        position={[-spotWidth / 2, lineHeight / 2, 0]}
        scale={[lineWidth, lineHeight, spotDepth]}
        geometry={UNIT_BOX_GEOMETRY}
        material={spotLineMaterial}
        receiveShadow
        dispose={null}
      />
      <mesh
        position={[spotWidth / 2, lineHeight / 2, 0]}
        scale={[lineWidth, lineHeight, spotDepth]}
        geometry={UNIT_BOX_GEOMETRY}
        material={spotLineMaterial}
        receiveShadow
        dispose={null}
      />

      {/* 目标空位：贴地发光黄绿虚线拐角框，透出内部磨损沥青 */}
      {isTarget && (() => {
        const dashW = 0.055;
        const dashH = 0.006;
        const inset = 0.07;
        const hw = Math.max(0.2, spotWidth / 2 - inset);
        const hd = Math.max(0.4, spotDepth / 2 - inset);
        const cornerLen = Math.min(0.28, hw * 0.45);
        const zDashCount = Math.max(2, Math.round((hd * 2 - cornerLen * 2.4) / 0.44));
        const zSpan = hd * 2 - cornerLen * 2.2;
        const zDashLen = Math.max(0.14, (zSpan / zDashCount) * 0.56);
        const xDashCount = Math.max(1, Math.round((hw * 2 - cornerLen * 2.4) / 0.4));
        const xSpan = hw * 2 - cornerLen * 2.2;
        const xDashLen = Math.max(0.14, (xSpan / xDashCount) * 0.56);

        return (
          <group position={[0, dashH / 2 + 0.002, 0]}>
            {/* 四角 L 形拐角段 */}
            {([-1, 1] as const).map((sx) =>
              ([-1, 1] as const).map((sz) => (
                <React.Fragment key={`c-${sx}-${sz}`}>
                  <mesh
                    position={[sx * (hw - cornerLen / 2), 0, sz * hd]}
                    scale={[cornerLen, dashH, dashW]}
                    geometry={UNIT_BOX_GEOMETRY}
                    material={SPOT_TARGET_DASH_MATERIAL}
                  />
                  <mesh
                    position={[sx * hw, 0, sz * (hd - cornerLen / 2)]}
                    scale={[dashW, dashH, cornerLen]}
                    geometry={UNIT_BOX_GEOMETRY}
                    material={SPOT_TARGET_DASH_MATERIAL}
                  />
                </React.Fragment>
              )),
            )}
            {/* 左右长边虚线段 */}
            {([-1, 1] as const).map((sx) =>
              Array.from({ length: zDashCount }, (_, idx) => {
                const z = -zSpan / 2 + ((idx + 0.5) / zDashCount) * zSpan;
                return (
                  <mesh
                    key={`z-${sx}-${idx}`}
                    position={[sx * hw, 0, z]}
                    scale={[dashW, dashH, zDashLen]}
                    geometry={UNIT_BOX_GEOMETRY}
                    material={SPOT_TARGET_DASH_MATERIAL}
                  />
                );
              }),
            )}
            {/* 前后短边虚线段 */}
            {([-1, 1] as const).map((sz) =>
              Array.from({ length: xDashCount }, (_, idx) => {
                const x = -xSpan / 2 + ((idx + 0.5) / xDashCount) * xSpan;
                return (
                  <mesh
                    key={`x-${sz}-${idx}`}
                    position={[x, 0, sz * hd]}
                    scale={[xDashLen, dashH, dashW]}
                    geometry={UNIT_BOX_GEOMETRY}
                    material={SPOT_TARGET_DASH_MATERIAL}
                  />
                );
              }),
            )}
          </group>
        );
      })()}

      <Text
        position={[0, 0.015, spotDepth / 2 - 0.42]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.45}
        color={isTarget ? "#a6ff6a" : "#dedbd2"}
      >
        {spotNumber}
      </Text>

      {/* 后边挡轮条（旧水泥灰，带投影） */}
      <mesh
        position={[0, 0.03, -spotDepth / 2 + 0.2]}
        scale={[spotWidth - 0.4, 0.06, 0.08]}
        geometry={UNIT_BOX_GEOMETRY}
        material={SPOT_WHEEL_STOP_MATERIAL}
        castShadow
        receiveShadow
      />
    </group>
  );
};

// =================================================================
// --- 墙体障碍物（保留动态物理碰撞推挤反馈）---
// =================================================================
const Wall = ({
  position,
  args,
  rotation = [0, 0, 0],
  onCollision,
}: {
  position: [number, number, number];
  args: [number, number, number];
  rotation?: [number, number, number];
  onCollision: () => void;
}) => {
  return (
    <RigidBody
      type="dynamic" // 保留 dynamic，让墙体具备真实的物理碰撞反馈
      position={position}
      rotation={rotation}
      onCollisionEnter={onCollision}
      friction={1}
      restitution={0.2}
      mass={5000} // 极大质量，撞击时有轻微阻力反馈
      linearDamping={0.9}
      angularDamping={0.9}
    >
      <mesh
        scale={args}
        geometry={UNIT_BOX_GEOMETRY}
        material={WALL_MATERIAL}
        castShadow
        receiveShadow
      />
      <CuboidCollider args={[args[0] / 2, args[1] / 2, args[2] / 2]} />
    </RigidBody>
  );
};

// =================================================================
// --- 关卡配置的道具障碍（程序化雪糕筒 / 电瓶车等）---
// =================================================================
const SCOOTER_MODEL_PATH = "./models/dianpingche.glb";

/** Rapier CuboidCollider 半尺寸默认值；可在 gameLevels 里按项覆盖 colliderHalfExtents */
const PROP_DEFAULT_COLLIDER: Record<
  Exclude<PropObstacleKind, "lixiangbaimo">,
  [number, number, number]
> = {
  xuegaotong: [0.14, 0.16, 0.14],
  dianpingche: [0.12, 0.28, 0.4],
};

const PROP_DEFAULT_MASS: Record<PropObstacleKind, number> = {
  xuegaotong: 12,
  dianpingche: 75,
  lixiangbaimo: 900,
};

/** 与 CuboidCollider 同尺寸同位置的线框，调完 gameLevels 里 collider 后改为 false */
const DEBUG_PROP_COLLIDERS = false;

function propDebugWireframeColor(kind: PropObstacleKind): string {
  if (kind === "xuegaotong") return "#00e5ff";
  if (kind === "dianpingche") return "#e040fb";
  if (kind === "lixiangbaimo") return "#ffea00";
  return "#ffea00";
}

function ScooterVisual() {
  const { scene } = useGLTF(SCOOTER_MODEL_PATH);
  const visual = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return root;
  }, [scene]);
  return <primitive object={visual} />;
}

function PropObstacleBody({ config, half, onCollision, children, parkingSpot = false }: {
  config: PropObstacleConfig;
  half: [number, number, number];
  onCollision: () => void;
  children: React.ReactNode;
  parkingSpot?: boolean;
}) {
  const visualRef = useRef<THREE.Group>(null);
  const meshMaterialsRef = useRef<
    Array<{ mesh: THREE.Mesh; original: THREE.Material | THREE.Material[] }>
  >([]);
  const resetTimerRef = useRef<number | null>(null);
  const scale = config.scale ?? 1;
  const rotation = config.rotation ?? [0, 0, 0];
  const mass = config.mass ?? PROP_DEFAULT_MASS[config.kind];
  const colliderPos: [number, number, number] = config.colliderPosition ?? [
    0,
    half[1],
    0,
  ];

  useEffect(() => {
    const entries: Array<{
      mesh: THREE.Mesh;
      original: THREE.Material | THREE.Material[];
    }> = [];
    visualRef.current?.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        entries.push({ mesh, original: mesh.material });
      }
    });
    meshMaterialsRef.current = entries;

    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      entries.forEach(({ mesh, original }) => {
        mesh.material = original;
      });
    };
  }, [children]);

  const handleCollision = useCallback(() => {
    onCollision();

    // 仅临时切换当前道具实例的材质，避免污染同款共享材质导致全场同款一起变红
    meshMaterialsRef.current.forEach(({ mesh }) => {
      mesh.material = PROP_HIT_MATERIAL;
    });

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      meshMaterialsRef.current.forEach(({ mesh, original }) => {
        mesh.material = original;
      });
      resetTimerRef.current = null;
    }, 400);
  }, [onCollision]);

  return (
    <RigidBody
      type="dynamic"
      position={config.position}
      rotation={rotation}
      colliders={false}
      mass={mass}
      linearDamping={parkingSpot ? 0.8 : 0.82}
      angularDamping={parkingSpot ? 0.8 : 0.82}
      friction={parkingSpot ? 0.5 : 0.9}
      restitution={parkingSpot ? 0 : 0.08}
      onCollisionEnter={handleCollision}
    >
      <CuboidCollider args={half} position={colliderPos} />
      {DEBUG_PROP_COLLIDERS && (
        <mesh position={colliderPos} raycast={() => null}>
          <boxGeometry args={[half[0] * 2, half[1] * 2, half[2] * 2]} />
          <meshBasicMaterial
            color={propDebugWireframeColor(config.kind)}
            wireframe
            transparent
            opacity={0.9}
            depthTest
          />
        </mesh>
      )}
      <group ref={visualRef} scale={scale} dispose={null}>
        {children}
      </group>
    </RigidBody>
  );
}

function PassengerCarObstacle({
  config, onCollision, model = "sedan", paintColor = PARKED_CAR_NEUTRAL_PAINTS[2], spotSize,
}: {
  config: PropObstacleConfig;
  onCollision: () => void;
  model?: string;
  paintColor?: string;
  spotSize?: { width: number; depth: number };
}) {
  const { scene } = useGLTF(PASSENGER_CAR_PACK, "./draco/");
  // 车位的车头默认朝 -Z。旧存档中手动放置的车沿 X 轴摆放。
  const heading = spotSize ? Math.PI : Math.PI / 2;
  const car = useMemo(() => {
    const source = scene.getObjectByName(model);
    if (!source) throw new Error(`Passenger car node missing: ${model}`);
    const clone = source.clone(true);
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = Array.isArray(child.material)
          ? child.material.map((material) => getParkedCarMaterial(material, paintColor))
          : getParkedCarMaterial(child.material, paintColor);
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    const visual = new THREE.Group();
    visual.rotation.y = heading;
    visual.add(clone);
    const size = new THREE.Box3().setFromObject(visual).getSize(new THREE.Vector3());
    return { visual, size };
  }, [scene, model, paintColor, heading]);

  // 特别窄的自定义车位也能放下车辆，模型和碰撞盒始终使用同一比例。
  const scale = spotSize
    ? Math.min(PASSENGER_CAR_SCALE, spotSize.width * 0.94 / car.size.x, spotSize.depth * 0.94 / car.size.z)
    : PASSENGER_CAR_SCALE * (config.scale ?? 1);
  const half: [number, number, number] = [car.size.x * scale / 2, car.size.y * scale / 2, car.size.z * scale / 2];
  const visual = useMemo(() => <primitive object={car.visual} />, [car]);
  return (
    <PropObstacleBody config={{ ...config, scale }} half={config.colliderHalfExtents ?? half}
      onCollision={onCollision} parkingSpot={Boolean(spotSize)}>
      {visual}
    </PropObstacleBody>
  );
}

const CONE_VISUAL = <TrafficCone />;
const SCOOTER_VISUAL = <ScooterVisual />;

function PropObstacleItem({ config, onCollision }: {
  config: PropObstacleConfig;
  onCollision: () => void;
}) {
  if (config.kind === "lixiangbaimo") {
    return <PassengerCarObstacle config={config} onCollision={onCollision} />;
  }
  return <PropObstacleBody config={config}
    half={config.colliderHalfExtents ?? PROP_DEFAULT_COLLIDER[config.kind]} onCollision={onCollision}>
    {config.kind === "xuegaotong" ? CONE_VISUAL : SCOOTER_VISUAL}
  </PropObstacleBody>;
}

// =================================================================
// --- 游戏模式地面：原生程序化风化沥青，与曲线路面共享材质和世界纹理尺度 ---
// =================================================================
const PARKING_GROUND_Y = 0;
const PARKING_GROUND_HALF_THICKNESS = 0.05;

function ParkingGroundTexturedMesh() {
  const geometry = useMemo(() => applyParkingAsphaltUVs(
    new THREE.PlaneGeometry(100, 100).rotateX(-Math.PI / 2),
  ), []);
  const material = useMemo(getParkingAsphaltMaterial, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh
      receiveShadow
      position={[0, PARKING_GROUND_Y, 0]}
      geometry={geometry}
      material={material}
      dispose={null}
    />
  );
}

function ParkingGround() {
  return (
    <RigidBody
      type="fixed"
      friction={2}
      restitution={0.1}
      userData={{ type: "ground" }}
    >
      <ParkingGroundTexturedMesh />
      {/* 沥青表面与碰撞盒顶面齐平，让道具底部贴紧可见地面。 */}
      <CuboidCollider args={[50, PARKING_GROUND_HALF_THICKNESS, 50]}
        position={[0, PARKING_GROUND_Y - PARKING_GROUND_HALF_THICKNESS, 0]} />
    </RigidBody>
  );
}

// =================================================================
// --- 主关卡组件 ---
// =================================================================
const ParkingLevel: React.FC<ParkingLevelProps> = ({
  currentModel = "xiaomi su7-action3",
  carRigidBodyRef,
  wheelSpeedRef,
  levelIndex,
  onObstacleCollision,
  onParked,
  onInitTarget,
  levelConfigOverride,
  targetOnly = false,
}) => {
  // 与当前车型的碰撞代理使用同一套底面尺寸。
  const carFootprintLocal = useMemo(() => {
    const { centerX: cx, halfLength: hx, halfWidth: hz } =
      getVehicleConfig(currentModel).footprint;
    return [
      new THREE.Vector3(cx - hx, 0, -hz),
      new THREE.Vector3(cx + hx, 0, -hz),
      new THREE.Vector3(cx + hx, 0, hz),
      new THREE.Vector3(cx - hx, 0, hz),
    ];
  }, [currentModel]);
  const levelConfig =
    levelConfigOverride ??
    GAME_LEVELS[Math.min(levelIndex, GAME_LEVELS.length - 1)];
  const lastParkingCheckAt = useRef(0);
  // 矩形停车判定：复用四元数/向量，避免 useFrame 里每帧分配
  const carQuatRef = useRef(new THREE.Quaternion());
  const carTransRef = useRef(new THREE.Vector3());
  const carCornersWorldRef = useRef([
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
  ]);
  const invSpotQuatRef = useRef(new THREE.Quaternion());
  const parkingDeltaRef = useRef(new THREE.Vector3());

  // 关键：锁定组件实例对应的关卡索引，防止在切换关卡时的最后一帧触发错误的回调
  const currentInstanceLevel = useRef(levelIndex);
  useEffect(() => {
    currentInstanceLevel.current = levelIndex;
  }, [levelIndex]);

  // parkingLayout 展开成扁平车位列表；
  // 1) targetSpots/emptySpotsCount -> 带绿色提示的空位
  // 2) silentEmptySpots -> 额外空位（无绿色提示）
  const { parkingSpots, targetEmptySpotIndices, parkedPaintBySpotIndex } =
    useMemo(() => {
      const spots = expandParkingLayoutToSpots(levelConfig);

      // 绿色目标空位：根据 targetSpots 和 emptySpotsCount 选择
      const targetChosenIndices = new Set<number>();
      const count = Math.min(levelConfig.emptySpotsCount, spots.length);

      // 1. 先尝试从指定的 targetSpots 中选
      if (levelConfig.targetSpots && levelConfig.targetSpots.length > 0) {
        const availableTargetIds = [...levelConfig.targetSpots];
        // 洗牌算法随机挑选指定数量
        for (let i = availableTargetIds.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [availableTargetIds[i], availableTargetIds[j]] = [
            availableTargetIds[j],
            availableTargetIds[i],
          ];
        }

        for (const id of availableTargetIds) {
          if (targetChosenIndices.size >= count) break;
          const idx = spots.findIndex((s) => s.id === id);
          if (idx !== -1) targetChosenIndices.add(idx);
        }
      }

      // 2. 如果数量还不够，从所有车位中随机补齐
      while (targetChosenIndices.size < count) {
        const randomIdx = Math.floor(Math.random() * spots.length);
        targetChosenIndices.add(randomIdx);
      }

      // 无提示额外空位：按 ID 精确指定，不显示绿色
      const silentChosenIndices = new Set<number>();
      for (const id of levelConfig.silentEmptySpots ?? []) {
        const idx = spots.findIndex((s) => s.id === id);
        if (idx !== -1) {
          silentChosenIndices.add(idx);
        }
      }

      const emptyIndices = new Set([...targetChosenIndices, ...silentChosenIndices]);
      const occupiedIndices = spots.flatMap((_, index) => emptyIndices.has(index) ? [] : [index]);
      // 车少时都用中性色。车多时只给一个实际会停车的车位分配暗红。
      const darkRedSpotIndex = occupiedIndices.length >= 5
        ? occupiedIndices.slice(3).find((index) => PASSENGER_CAR_MODELS[index % PASSENGER_CAR_MODELS.length] !== "suv")
        : undefined;
      const parkedPaintBySpotIndex = new Map(occupiedIndices.map((index, occupiedIndex) => [
        index,
        index === darkRedSpotIndex
          ? PARKED_CAR_DARK_RED_PAINT
          : PARKED_CAR_NEUTRAL_PAINTS[occupiedIndex % PARKED_CAR_NEUTRAL_PAINTS.length],
      ]));

      return {
        parkingSpots: spots,
        targetEmptySpotIndices: targetChosenIndices,
        parkedPaintBySpotIndex,
      };
    }, [levelConfig]);

  // 初始化时通知 App 目标车位 (支持多个 ID)
  useEffect(() => {
    const ids = Array.from(targetEmptySpotIndices)
      .map((idx) => parkingSpots[idx]?.id)
      .filter(Boolean)
      .join(", ");
    if (ids) {
      onInitTarget(ids);
    }
  }, [parkingSpots, targetEmptySpotIndices, onInitTarget]);

  // 碰撞处理：告知 App
  const handleObstacleCollision = useCallback(() => {
    const speed = Math.abs(wheelSpeedRef?.current ?? 0);
    if (speed < 0.01) return;
    onObstacleCollision();
  }, [onObstacleCollision, wheelSpeedRef]);

  // 停车判定：车身碰撞盒底面四角全部落在任意车位矩形内即可
  // 该车位的局部 XZ 矩形内（宽=spotWidth，深=spotDepth，与上面 ParkingSpotLines 一致）。
  // 旧逻辑「离车位中心距离 < 0.8」已废弃。
  useFrame((state) => {
    if (!carRigidBodyRef.current) return;

    const speed = Math.abs(wheelSpeedRef?.current ?? 0);
    // 车还在动：不算停稳，不触发成功
    if (speed >= 0.001) return;

    const elapsed = state.clock.elapsedTime;
    // 降低检测频率，避免同一时间段内重复触发 onParked
    if (elapsed - lastParkingCheckAt.current < 0.1) return;
    lastParkingCheckAt.current = elapsed;

    const rb = carRigidBodyRef.current;
    const t = rb.translation();
    const rq = rb.rotation();
    carQuatRef.current.set(rq.x, rq.y, rq.z, rq.w);
    carTransRef.current.set(t.x, t.y, t.z);

    // 把刚体局部下的四角变换到世界坐标：world = R * local + T
    const corners = carCornersWorldRef.current;
    for (let i = 0; i < 4; i++) {
      corners[i]
        .copy(carFootprintLocal[i])
        .applyQuaternion(carQuatRef.current)
        .add(carTransRef.current);
    }

    // 官方关卡保留原有隐藏通关；自定义关卡只检查唯一的绿色目标车位。
    const candidateSpots = targetOnly
      ? parkingSpots.filter((_, index) => targetEmptySpotIndices.has(index))
      : parkingSpots;
    for (const spot of candidateSpots) {
      if (!spot) continue;
      const sw = spot.spotWidth ?? levelConfig.spotWidth;
      const sd = spot.spotDepth ?? levelConfig.spotDepth ?? PARKING_SPOT_DEPTH;
      if (
        carCornersFullyInsideSpot(
          corners,
          spot.position,
          spot.rotation,
          sw,
          sd,
          invSpotQuatRef.current,
          parkingDeltaRef.current,
        )
      ) {
        // 四角均落入矩形框 → 本关停车成功
        onParked(currentInstanceLevel.current);
        break;
      }
    }
  });

  return (
    <group>
      {/* 地面：游戏模式 PBR 贴图大平面 */}
      <ParkingGround />

      {/* 贝塞尔道路首尾开放，两侧抬高路沿通过固定碰撞体限制横向驶入。 */}
      {(levelConfig.roads ?? []).map((road, index) => (
        <BezierRoad key={`road-${index}`} road={road} />
      ))}

      {/* 车位 + 障碍车 */}
      {parkingSpots.map((spot, index) => {
        const isTarget = targetEmptySpotIndices.has(index);
        const paintColor = parkedPaintBySpotIndex.get(index);
        const width = spot.spotWidth ?? levelConfig.spotWidth;
        const depth = spot.spotDepth ?? levelConfig.spotDepth ?? PARKING_SPOT_DEPTH;
        return (
          <group key={spot.id}>
            <ParkingSpotLines
              spotNumber={spot.id}
              position={spot.position}
              rotation={spot.rotation}
              isTarget={isTarget}
              spotWidth={width}
              spotDepth={depth}
            />
            {paintColor && (
              <PassengerCarObstacle
                config={{ kind: "lixiangbaimo", position: spot.position, rotation: spot.rotation, mass: 1200 }}
                model={PASSENGER_CAR_MODELS[index % PASSENGER_CAR_MODELS.length]}
                paintColor={paintColor}
                spotSize={{ width, depth }}
                onCollision={handleObstacleCollision}
              />
            )}
          </group>
        );
      })}

      {/* 外围始终闭合；可编辑设施只由关卡配置决定，不给外围自动开口。 */}
      {levelConfig.boundary && <ParkingFence boundary={levelConfig.boundary} />}
      {(levelConfig.facilities ?? []).map((facility, index) => (
        <ParkingFacility key={`facility-${index}`} config={facility} carRigidBodyRef={carRigidBodyRef} />
      ))}
      {(levelConfig.carports ?? []).map((carport, index) => (
        <ParkingCarport key={`carport-${index}`} {...carport} />
      ))}
      {levelConfig.walls.map((wall, idx) => (
        <Wall
          key={`wall-${idx}`}
          position={wall.position}
          args={wall.args}
          rotation={wall.rotation}
          onCollision={handleObstacleCollision}
        />
      ))}

      {(levelConfig.propObstacles ?? []).map((prop, idx) => (
        <PropObstacleItem
          key={`prop-${levelConfig.id}-${idx}-${prop.kind}`}
          config={prop}
          onCollision={handleObstacleCollision}
        />
      ))}
    </group>
  );
};

useGLTF.preload(SCOOTER_MODEL_PATH);

export default ParkingLevel;
