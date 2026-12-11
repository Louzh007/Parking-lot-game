import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const GROUND_SIZE = 140;
const GROUND_Y = -0.02;
const REPOSITION_STEP = 10;

// 地面基础尺寸：改这里会影响整体网格密度。
const GRID_UNIT = 0.15;
// 细网格线粗细：越大越粗。
const FINE_GRID_LINE_WIDTH = 0.0001;
// 主网格线粗细：越大越粗。
const MAJOR_GRID_LINE_WIDTH = 0.0001;
// 蓝白随机闪点参数（极小圆润微点、低概率随机出现，亮完彻底消失并换位重生）
const DOT_CORE_RADIUS = 0.006;
const DOT_CHANCE = 0.05;

// 地面斑驳遮罩：用轻量 3 层噪声打散网格，大幅降低片元着色器 ALU 负载。
const DISTRESS_MASK_SCALE = 0.5;
const DISTRESS_MASK_DETAIL_SCALE = 1.35;
const DISTRESS_MASK_LOW = 0.2;
const DISTRESS_MASK_HIGH = 0.6;
const DISTRESS_MASK_STRENGTH = 0.9;
const DISTRESS_MASK_MIN_ALPHA = 0.04;

// 动态呼吸高亮主网格颜色与强度（稀疏分段随机缓慢呼吸轮换）
const BRIGHT_MAJOR_GRID_COLOR = [0.64, 0.82, 0.9] as const;
const BRIGHT_MAJOR_GRID_INTENSITY = 0.22;
const BRIGHT_MAJOR_GRID_CHANCE = 0.07;

// 整体颜色和光感：数值越高越亮、越有存在感。
const BASE_COLOR = [0.01, 0.01, 0.01] as const;
const FINE_GRID_COLOR = [0.03, 0.03, 0.04] as const;
const MAJOR_GRID_COLOR = [0.008, 0.008, 0.008] as const;
const DOT_BASE_COLOR = [0.45, 0.72, 1.0] as const;
const DOT_FLASH_COLOR = [2.4, 3.6, 5.4] as const;

function glslVec3(values: readonly [number, number, number]) {
  return `vec3(${values.join(", ")})`;
}

const vertexShader = `
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const fragmentShader = `
  varying vec3 vWorldPosition;

  uniform vec2 uCameraXZ;
  uniform float uTime;

  float gridAxisLine(float coord, float aaCoord, float cellSize, float lineWidth) {
    float distanceToLine = abs(fract(coord / cellSize - 0.5) - 0.5) * cellSize;
    float aa = max(aaCoord * 1.4, 0.0005);
    return 1.0 - smoothstep(lineWidth, lineWidth + aa, distanceToLine);
  }

  float hash11(float p) {
    return fract(sin(p * 127.1) * 43758.5453123);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 cell = floor(p);
    vec2 local = fract(p);
    local = local * local * (3.0 - 2.0 * local);

    float bottom = mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), local.x);
    float top = mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + vec2(1.0, 1.0)), local.x);
    return mix(bottom, top, local.y);
  }

  // 精简为 3 层噪声，视觉斑驳过渡自然且片元算力极低
  float distressedGroundMask(vec2 worldXZ) {
    float n1 = valueNoise(worldXZ * ${DISTRESS_MASK_SCALE} + vec2(12.4, 5.7));
    float n2 = valueNoise(worldXZ * ${(DISTRESS_MASK_SCALE * 2.15).toFixed(3)} + vec2(41.2, 19.6));
    float n3 = valueNoise(worldXZ * ${DISTRESS_MASK_DETAIL_SCALE} + vec2(3.3, 71.8));
    float wear = n1 * 0.56 + n2 * 0.28 + n3 * 0.16;
    float mask = smoothstep(${DISTRESS_MASK_LOW}, ${DISTRESS_MASK_HIGH}, wear);
    return mix(${DISTRESS_MASK_MIN_ALPHA}, 1.0, mix(1.0, mask, ${DISTRESS_MASK_STRENGTH}));
  }

  // 分段随机缓慢呼吸高亮主线（仅在压到主网格线的 ~3% 像素中执行）
  float breathingSegmentPulse(
    float lineId,
    float segId,
    float seed,
    float chance,
    float period,
    float phaseOffset,
    float time
  ) {
    float randPhase = hash21(vec2(lineId + seed, segId * 1.37 + seed)) + phaseOffset;
    float cycleTime = time / period + randPhase;
    float cycleId = floor(cycleTime);
    float localT = fract(cycleTime);

    float pick = hash21(vec2(lineId * 1.13 + cycleId * 7.19 + seed, segId * 2.31 + cycleId * 3.73));
    float isActive = step(1.0 - chance, pick);

    float wave = sin(localT * 3.14159265);
    return isActive * (wave * wave);
  }

  float breathingHighlightLine(
    float lineId,
    float alongCoord,
    float segLen,
    float seed,
    float chance,
    float period,
    float time
  ) {
    float lineShift = hash11(lineId * 1.73 + seed) * segLen;
    float s = (alongCoord + lineShift) / segLen;
    float segId = floor(s);
    float segU = fract(s);

    float segFade = smoothstep(0.0, 0.22, segU) * (1.0 - smoothstep(0.78, 1.0, segU));
    float p1 = breathingSegmentPulse(lineId, segId, seed, chance, period, 0.0, time);
    float p2 = breathingSegmentPulse(lineId, segId, seed + 41.3, chance * 0.85, period * 1.27, 0.5, time);
    return max(p1, p2) * segFade;
  }

  void main() {
    vec2 worldXZ = vWorldPosition.xz;
    vec2 pixelSize = fwidth(worldXZ);
    float distanceToCamera = distance(worldXZ, uCameraXZ);
    if (distanceToCamera >= 16.0) discard;

    float majorGridSize = ${GRID_UNIT * 6.0};

    float fineLineX = gridAxisLine(worldXZ.x, pixelSize.x, ${GRID_UNIT}, ${FINE_GRID_LINE_WIDTH});
    float fineLineZ = gridAxisLine(worldXZ.y, pixelSize.y, ${GRID_UNIT}, ${FINE_GRID_LINE_WIDTH});
    float fineGrid = max(fineLineX, fineLineZ);

    float majorLineX = gridAxisLine(worldXZ.x, pixelSize.x, majorGridSize, ${MAJOR_GRID_LINE_WIDTH});
    float majorLineZ = gridAxisLine(worldXZ.y, pixelSize.y, majorGridSize, ${MAJOR_GRID_LINE_WIDTH});
    float majorGrid = max(majorLineX, majorLineZ);

    // 97% 不在主网格线上的像素直接跳过呼吸线计算
    float brightMajorGrid = 0.0;
    if (majorLineX > 0.001) {
      float majorLineIdX = floor(worldXZ.x / majorGridSize + 0.5);
      brightMajorGrid = majorLineX * breathingHighlightLine(
        majorLineIdX, worldXZ.y, majorGridSize * 3.6, 17.0, ${BRIGHT_MAJOR_GRID_CHANCE}, 7.2, uTime
      );
    }
    if (majorLineZ > 0.001) {
      float majorLineIdZ = floor(worldXZ.y / majorGridSize + 0.5);
      float brightZ = majorLineZ * breathingHighlightLine(
        majorLineIdZ, worldXZ.x, majorGridSize * 3.6, 53.0, ${BRIGHT_MAJOR_GRID_CHANCE}, 8.0, uTime
      );
      brightMajorGrid = max(brightMajorGrid, brightZ);
    }

    // 99% 远离主网格交点的像素直接跳过闪点计算
    vec2 nodeId = floor(worldXZ / majorGridSize + 0.5);
    vec2 nodeLocal = worldXZ - nodeId * majorGridSize;

    float dotEnergy = 0.0;
    float randomFlash = 0.0;
    float dotCore = 0.0;

    if (abs(nodeLocal.x) < 0.045 && abs(nodeLocal.y) < 0.045) {
      float nodeRandA = hash21(nodeId + vec2(83.1, 11.9));
      float nodeRandB = hash21(nodeId + vec2(5.7, 97.3));

      // 随机偶发微闪点（纯粹小圆点 + 柔光晕，平时严格为 0，快速闪现一次后消失并下周期换位）
      float dotPeriod = mix(5.2, 9.4, nodeRandB);
      float dotCycleTime = uTime / dotPeriod + nodeRandA;
      float dotCycleId = floor(dotCycleTime);
      float dotLocalT = fract(dotCycleTime);

      if (dotLocalT > 0.375 && dotLocalT < 0.625) {
        float dotPick = hash21(vec2(nodeId.x * 1.37 + dotCycleId * 13.71 + 29.3, nodeId.y * 1.91 + dotCycleId * 7.43 + 61.7));
        if (dotPick >= 1.0 - ${DOT_CHANCE}) {
          float pulseWave = sin((dotLocalT - 0.375) * 4.0 * 3.14159265);
          float p2 = pulseWave * pulseWave;
          randomFlash = p2 * p2;

          float pixelScale = max(max(pixelSize.x, pixelSize.y), 0.0012);
          float dotDist = length(nodeLocal);
          float coreRadius = ${DOT_CORE_RADIUS} * (0.8 + 0.35 * nodeRandA) * (0.55 + 0.45 * randomFlash);
          dotCore = 1.0 - smoothstep(coreRadius * 0.4, coreRadius + pixelScale * 0.95, dotDist);
          float haloRadius = coreRadius * (1.7 + randomFlash * 1.8);
          float haloRatio = dotDist / max(haloRadius, 0.0015);
          float dotHalo = exp(-(haloRatio * haloRatio) * 3.2) * 0.9;

          dotEnergy = randomFlash * (dotCore * 1.9 + dotHalo * 0.9);
        }
      }
    }

    vec3 baseColor = ${glslVec3(BASE_COLOR)};
    vec3 fineColor = ${glslVec3(FINE_GRID_COLOR)} * fineGrid;
    vec3 majorColor = ${glslVec3(MAJOR_GRID_COLOR)} * majorGrid * 1.6;
    vec3 brightMajorColor =
      ${glslVec3(BRIGHT_MAJOR_GRID_COLOR)} *
      brightMajorGrid *
      ${BRIGHT_MAJOR_GRID_INTENSITY};
    vec3 dotTint = mix(${glslVec3(DOT_BASE_COLOR)}, ${glslVec3(DOT_FLASH_COLOR)}, clamp(randomFlash * 1.25 + dotCore * 0.35, 0.0, 1.0));
    vec3 dotColor = dotTint * dotEnergy;

    float centerGlow = (1.0 - smoothstep(0.0, 4.0, distanceToCamera)) * 0.14;
    vec3 color = baseColor + fineColor + majorColor + brightMajorColor + dotColor + vec3(centerGlow * 0.12, centerGlow * 0.22, centerGlow * 0.3);

    float fade = 1.0 - smoothstep(4.0, 16.0, distanceToCamera);
    float alpha = clamp(
      (fineGrid * 0.22) +
      (majorGrid * 0.45) +
      (brightMajorGrid * 0.62) +
      (dotEnergy * 0.85) +
      0.08,
      0.0,
      1.0
    );
    float distressMask = distressedGroundMask(worldXZ);
    float finalMask = mix(distressMask, 1.0, clamp(randomFlash * 0.95, 0.0, 1.0));
    alpha *= finalMask;
    alpha *= fade;
    color *= 0.45 + finalMask * 0.55;

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function ShowroomGround() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uCameraXZ: { value: new THREE.Vector2() },
          uTime: { value: 0 },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const snappedX =
      Math.round(state.camera.position.x / REPOSITION_STEP) * REPOSITION_STEP;
    const snappedZ =
      Math.round(state.camera.position.z / REPOSITION_STEP) * REPOSITION_STEP;

    meshRef.current.position.set(snappedX, GROUND_Y, snappedZ);

    material.uniforms.uCameraXZ.value.set(camera.position.x, camera.position.z);
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-2}>
      <planeGeometry args={[GROUND_SIZE, GROUND_SIZE, 1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
