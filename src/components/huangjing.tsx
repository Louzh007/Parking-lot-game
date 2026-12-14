import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 展厅 / 炼狱停车场 两套粒子参数 */
export type ParticleSceneMode = "showroom" | "game";

const SHOWROOM_BOX_XZ = 32;
const GAME_BOX_XZ = 64;
const FOG_NEAR = 10;
const FOG_FAR = 40;

// =================================================================
// --- 展厅模式（参考 C）：钛银暗灰翻面星屑（Linear 暗钛灰 + HDR 银光一闪触发 Bloom） ---
// =================================================================
const showroomVertexShader = /* glsl */ `
  attribute vec4 aSeed; // x: speedScale, y: sizeScale, z: phase, w: shade

  uniform float uTime;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;

  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;
  varying float vGlint;

  void main() {
    // 展厅棚拍级极缓微风 + 失重漂浮
    vec2 gentleWind = normalize(vec2(1.0, 0.22));
    float speed = mix(0.20, 0.48, aSeed.x);
    float phase = aSeed.z * 6.2831853;

    vec3 drift;
    drift.x = gentleWind.x * speed * uTime + sin(uTime * 0.42 + phase) * 0.48;
    drift.z = gentleWind.y * speed * uTime + cos(uTime * 0.38 + phase * 1.2) * 0.42;
    drift.y = mix(-0.03, 0.07, aSeed.w) * uTime + sin(uTime * 0.52 + phase * 0.8) * 0.26;

    vec3 pos = position + drift;

    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;

    float tumble = phase * 2.1 + uTime * mix(0.75, 1.55, aSeed.y);
    // 窄峰值高光曲线（用连乘避免 pow(0.0, n) 在 Metal/WebGL 产生 NaN）
    float g1 = max(0.0, sin(tumble));
    float g2 = g1 * g1;
    float g4 = g2 * g2;
    float g8 = g4 * g4;
    float glint = g8 * g8 * g2;

    float worldSize = mix(0.075, 0.20, aSeed.y * aSeed.y) * (1.0 + glint * 0.38);
    gl_PointSize = clamp(worldSize * (uScale / max(dist, 0.2)), 2.0, 26.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = length(mvPosition.xyz);
    float farFade = 1.0 - smoothstep(10.0, 22.0, depth);
    float nearFade = smoothstep(0.9, 2.2, depth);
    float topFade = 1.0 - smoothstep(uYMax - 0.7, uYMax, pos.y);
    float bottomFade = smoothstep(uYMin, uYMin + 0.35, pos.y);

    vAlpha = farFade * nearFade * topFade * bottomFade * mix(0.38, 0.72, aSeed.w);
    vRot = phase + uTime * mix(-0.75, 0.75, aSeed.x);
    vTumble = tumble;
    vShade = aSeed.w;
    vShapeSeed = phase;
    vGlint = glint;
  }
`;

const showroomFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;
  varying float vGlint;

  void main() {
    if (vAlpha <= 0.01) discard;

    vec2 uv = gl_PointCoord - 0.5;
    float c = cos(vRot);
    float s = sin(vRot);
    vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    // 3D 翻滚压扁模拟金属薄片在空中自转翻面
    float flip = mix(0.28, 1.0, abs(sin(vTumble)));
    vec2 pFlake = vec2(p.x, p.y / flip);

    // 不规则多边形薄片轮廓
    float angle = dot(pFlake, pFlake) > 0.000001 ? atan(pFlake.y, pFlake.x) : 0.0;
    float edgeRadius = 0.26
      + 0.06 * cos(angle * 3.0 + vShapeSeed)
      + 0.042 * sin(angle * 5.0 - vShapeSeed * 1.6)
      + 0.022 * cos(angle * 2.0 + vShapeSeed * 0.4);

    float dFlake = length(pFlake);
    float flakeMask = 1.0 - smoothstep(edgeRadius - 0.06, edgeRadius + 0.03, dFlake);

    // 迎光一闪的柔和外光晕 + 细微菱形星芒
    float dRaw = length(uv);
    float halo = exp(-dRaw * dRaw * 26.0) * vGlint;
    float star = exp(-abs(p.x) * 28.0 - abs(p.y) * 6.0) * 0.45
               + exp(-abs(p.y) * 28.0 - abs(p.x) * 6.0) * 0.45;
    float glintGlow = (halo + star * vGlint * 0.65) * vGlint;

    float alpha = clamp(flakeMask * (vAlpha + vGlint * 0.55) + glintGlow * vAlpha * 0.9, 0.0, 1.0);
    if (alpha < 0.03) discard;

    // 关键：在 Three.js Linear + ToneMapping 管线下，暗钛灰必须在 0.05~0.16 才能真正沉稳暗哑，
    // 而迎光峰值推到 HDR 8.0~10.5 才能冲破 Bloom 阈值(7.0)，呈现真正的“银光一闪而过”！
    vec3 darkTitanium = vec3(0.055, 0.062, 0.072);
    vec3 coolSilver = vec3(0.14, 0.155, 0.18);
    vec3 hdrSilverFlash = vec3(8.2, 9.4, 11.2);
    vec3 haloSilver = vec3(1.8, 2.1, 2.6);

    vec3 baseCol = mix(darkTitanium, coolSilver, vShade);
    vec3 flakeCol = mix(baseCol, hdrSilverFlash, vGlint);
    vec3 col = mix(haloSilver, flakeCol, clamp(flakeMask * 1.15, 0.0, 1.0));

    gl_FragColor = vec4(col, alpha);
  }
`;

// =================================================================
// --- 游戏模式（参考 C）：焦土掠风不规则灰烬薄片（NormalBlending） ---
// =================================================================
const ashVertexShader = /* glsl */ `
  attribute vec4 aSeed; // x: speedScale, y: sizeScale, z: phase, w: shade

  uniform float uTime;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;

  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;

  void main() {
    // 统一宏观斜向强侧风（+X 主风 + +Z 侧风），彻底告别无序乱撞
    vec2 windDir = normalize(vec2(1.0, 0.36));
    float speed = mix(2.2, 4.1, aSeed.x);
    float phase = aSeed.z * 6.2831853;

    // 顺风横掠 + 轻微沉降 + 柔和风中摇曳
    vec3 drift;
    drift.x = windDir.x * speed * uTime + sin(uTime * 0.9 + phase) * 0.42;
    drift.z = windDir.y * speed * uTime + cos(uTime * 0.8 + phase * 1.3) * 0.36;
    drift.y = -mix(0.16, 0.38, aSeed.x) * uTime + sin(uTime * 1.25 + phase * 0.7) * 0.24;

    vec3 pos = position + drift;

    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;

    // 拉开大小层次：少量较大灰片营造景深
    float worldSize = mix(0.085, 0.24, aSeed.y * aSeed.y);
    gl_PointSize = clamp(worldSize * (uScale / max(dist, 0.2)), 1.5, 22.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = length(mvPosition.xyz);
    float farFade = 1.0 - smoothstep(${FOG_NEAR.toFixed(1)}, ${(FOG_FAR - 4).toFixed(1)}, depth);
    float nearFade = smoothstep(1.4, 3.6, depth);
    float topFade = 1.0 - smoothstep(uYMax - 1.2, uYMax, pos.y);
    float bottomFade = smoothstep(uYMin, uYMin + 0.6, pos.y);

    vAlpha = farFade * nearFade * topFade * bottomFade * mix(0.28, 0.62, aSeed.w);
    vRot = phase + uTime * mix(-1.8, 1.8, aSeed.x);
    vTumble = phase * 1.7 + uTime * mix(1.6, 3.6, aSeed.y);
    vShade = aSeed.w;
    vShapeSeed = phase;
  }
`;

const ashFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;

  void main() {
    if (vAlpha <= 0.01) discard;

    vec2 uv = gl_PointCoord - 0.5;
    float c = cos(vRot);
    float s = sin(vRot);
    vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    // 模拟灰烬薄片在风中的 3D 翻面压扁效果
    float flip = mix(0.36, 1.0, abs(cos(vTumble)));
    p.y /= flip;

    // 程序化生成不规则焦炭薄片多边形轮廓（每颗形状各不相同）
    float angle = dot(p, p) > 0.000001 ? atan(p.y, p.x) : 0.0;
    float edgeRadius = 0.34
      + 0.08 * cos(angle * 3.0 + vShapeSeed)
      + 0.055 * sin(angle * 5.0 - vShapeSeed * 1.7)
      + 0.03 * cos(angle * 2.0 + vShapeSeed * 0.5);

    float d = length(p);
    float mask = 1.0 - smoothstep(edgeRadius - 0.09, edgeRadius + 0.04, d);
    if (mask < 0.05) discard;

    // 焦灰与炭黑之间过渡，翻面角度微调受光感，彻底杜绝发白刺眼
    float lightBoost = 0.85 + 0.25 * abs(cos(vTumble));
    vec3 darkChar = vec3(0.26, 0.23, 0.22);
    vec3 warmAsh = vec3(0.56, 0.52, 0.49);
    vec3 col = mix(darkChar, warmAsh, vShade) * lightBoost;

    gl_FragColor = vec4(col, mask * vAlpha);
  }
`;

// =================================================================
// --- 游戏模式（参考 C）：掠风拉长余烬火丝（AdditiveBlending） ---
// =================================================================
const emberVertexShader = /* glsl */ `
  attribute vec4 aSeed; // x: speedScale, y: sizeScale, z: phase, w: heat

  uniform float uTime;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;

  varying float vAlpha;
  varying float vHeat;
  varying float vPulse;
  varying vec2 vScreenDir;

  void main() {
    // 与灰烬共享同一宏观风向，但火丝更轻更快、略带热气流斜升
    vec2 windDir = normalize(vec2(1.0, 0.36));
    float speed = mix(4.0, 6.8, aSeed.x);
    float phase = aSeed.z * 6.2831853;
    float rise = mix(0.14, 0.46, aSeed.w);

    vec3 drift;
    drift.x = windDir.x * speed * uTime + sin(uTime * 1.4 + phase) * 0.28;
    drift.z = windDir.y * speed * uTime + cos(uTime * 1.2 + phase * 1.1) * 0.24;
    drift.y = rise * uTime + sin(uTime * 1.7 + phase) * 0.22;

    vec3 pos = position + drift;

    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    // 把世界速度方向投影到屏幕空间，确保任意镜头角度下火丝都精准沿运动方向拉长
    vec3 worldVel = vec3(windDir.x * speed, rise, windDir.y * speed);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;
    vec4 clipNext = projectionMatrix * (modelViewMatrix * vec4(pos + worldVel * 0.16, 1.0));

    vec2 ndcPos = clipPos.xy / max(abs(clipPos.w), 0.001);
    vec2 ndcNext = clipNext.xy / max(abs(clipNext.w), 0.001);
    vec2 dir = ndcNext - ndcPos;
    float dirLen = length(dir);
    vScreenDir = dirLen > 0.0005 ? (dir / dirLen) : vec2(1.0, 0.0);

    float dist = -mvPos.z;
    float worldSize = mix(0.24, 0.48, aSeed.y);
    gl_PointSize = clamp(worldSize * (uScale / max(dist, 0.25)), 3.0, 28.0);
    gl_Position = clipPos;

    float depth = length(mvPos.xyz);
    float farFade = 1.0 - smoothstep(${FOG_NEAR.toFixed(1)}, ${(FOG_FAR - 2).toFixed(1)}, depth);
    float nearFade = smoothstep(1.5, 3.8, depth);
    float topFade = 1.0 - smoothstep(uYMax - 1.5, uYMax, pos.y);
    float bottomFade = smoothstep(uYMin, uYMin + 0.5, pos.y);

    vPulse = 0.45 + 0.55 * sin(uTime * mix(3.2, 6.2, aSeed.x) + phase);
    vHeat = aSeed.w;
    vAlpha = farFade * nearFade * topFade * bottomFade * (0.45 + 0.55 * vPulse);
  }
`;

const emberFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vHeat;
  varying float vPulse;
  varying vec2 vScreenDir;

  void main() {
    if (vAlpha <= 0.01) discard;

    // 注意 gl_PointCoord 的 Y 轴朝下，而 NDC Y 轴朝上，翻转 Y 对齐屏幕运动方向
    vec2 uv = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y);
    vec2 fwd = vScreenDir;
    vec2 side = vec2(-fwd.y, fwd.x);

    float along = dot(uv, fwd);
    float across = dot(uv, side);

    // 拉长成流线型火星丝（头亮圆、尾细长）
    float stretchX = along * 2.15;
    float stretchY = across * 9.5;
    float r = length(vec2(stretchX, stretchY));
    float core = exp(-r * r * 3.4);

    // 前端偏炽亮、后端柔和拖尾衰减
    float tailBias = smoothstep(-0.48, 0.22, along);
    float intensity = core * mix(0.55, 1.0, tailBias);
    if (intensity < 0.03) discard;

    vec3 deepEmber = vec3(0.95, 0.22, 0.05);
    vec3 brightSpark = vec3(1.55, 0.85, 0.26);
    vec3 col = mix(deepEmber, brightSpark, clamp(core * 0.85 + vHeat * 0.35 * vPulse, 0.0, 1.0));

    gl_FragColor = vec4(col * intensity, intensity * vAlpha);
  }
`;

// =================================================================
// --- 展厅粒子组件（参考 C：钛银暗灰翻面星屑） ---
// =================================================================
function ShowroomParticles() {
  const count = 550;
  const yMin = 0.05;
  const yMax = 4.2;

  const drawingBufferSize = useMemo(() => new THREE.Vector2(), []);

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      positions[i3] = (Math.random() - 0.5) * SHOWROOM_BOX_XZ;
      positions[i3 + 1] = yMin + Math.random() * (yMax - yMin);
      positions[i3 + 2] = (Math.random() - 0.5) * SHOWROOM_BOX_XZ;

      seeds[i4] = Math.random();
      seeds[i4 + 1] = Math.random();
      seeds[i4 + 2] = Math.random();
      seeds[i4 + 3] = Math.random();
    }

    return { positions, seeds };
  }, []);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScale: { value: 400 },
        uCameraXZ: { value: new THREE.Vector2() },
        uBoxXZ: { value: SHOWROOM_BOX_XZ },
        uYMin: { value: yMin },
        uYMax: { value: yMax },
      },
      vertexShader: showroomVertexShader,
      fragmentShader: showroomFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
  }, []);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state) => {
    state.gl.getDrawingBufferSize(drawingBufferSize);
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uScale.value = drawingBufferSize.y * 0.5;
    material.uniforms.uCameraXZ.value.set(
      state.camera.position.x,
      state.camera.position.z,
    );
  });

  return (
    <points name="ambient-particles" frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3, false]}
        />
        <bufferAttribute
          attach="attributes-aSeed"
          count={count}
          array={seeds}
          itemSize={4}
          args={[seeds, 4, false]}
        />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
  );
}

// =================================================================
// --- 游戏模式粒子组件（参考 C：焦土掠风灰烬 + 拉长余烬火丝） ---
// =================================================================
function ApocalypticWindParticles() {
  const ashCount = 500;
  const emberCount = 200;
  const yMin = 0.15;
  const yMax = 10.5;

  const drawingBufferSize = useMemo(() => new THREE.Vector2(), []);

  const ashData = useMemo(() => {
    const positions = new Float32Array(ashCount * 3);
    const seeds = new Float32Array(ashCount * 4);
    for (let i = 0; i < ashCount; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      positions[i3] = (Math.random() - 0.5) * GAME_BOX_XZ;
      positions[i3 + 1] = yMin + Math.random() * (yMax - yMin);
      positions[i3 + 2] = (Math.random() - 0.5) * GAME_BOX_XZ;

      seeds[i4] = Math.random();
      seeds[i4 + 1] = Math.random();
      seeds[i4 + 2] = Math.random();
      seeds[i4 + 3] = Math.random();
    }
    return { positions, seeds };
  }, []);

  const emberData = useMemo(() => {
    const positions = new Float32Array(emberCount * 3);
    const seeds = new Float32Array(emberCount * 4);
    for (let i = 0; i < emberCount; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      positions[i3] = (Math.random() - 0.5) * GAME_BOX_XZ;
      positions[i3 + 1] = yMin + Math.random() * (yMax - yMin);
      positions[i3 + 2] = (Math.random() - 0.5) * GAME_BOX_XZ;

      seeds[i4] = Math.random();
      seeds[i4 + 1] = Math.random();
      seeds[i4 + 2] = Math.random();
      seeds[i4 + 3] = Math.random();
    }
    return { positions, seeds };
  }, []);

  const ashMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uScale: { value: 400 },
          uCameraXZ: { value: new THREE.Vector2() },
          uBoxXZ: { value: GAME_BOX_XZ },
          uYMin: { value: yMin },
          uYMax: { value: yMax },
        },
        vertexShader: ashVertexShader,
        fragmentShader: ashFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    [],
  );

  const emberMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uScale: { value: 400 },
          uCameraXZ: { value: new THREE.Vector2() },
          uBoxXZ: { value: GAME_BOX_XZ },
          uYMin: { value: yMin },
          uYMax: { value: yMax },
        },
        vertexShader: emberVertexShader,
        fragmentShader: emberFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      ashMaterial.dispose();
      emberMaterial.dispose();
    };
  }, [ashMaterial, emberMaterial]);

  useFrame((state) => {
    state.gl.getDrawingBufferSize(drawingBufferSize);
    const t = state.clock.elapsedTime;
    const scale = drawingBufferSize.y * 0.5;
    const camX = state.camera.position.x;
    const camZ = state.camera.position.z;

    ashMaterial.uniforms.uTime.value = t;
    ashMaterial.uniforms.uScale.value = scale;
    ashMaterial.uniforms.uCameraXZ.value.set(camX, camZ);

    emberMaterial.uniforms.uTime.value = t;
    emberMaterial.uniforms.uScale.value = scale;
    emberMaterial.uniforms.uCameraXZ.value.set(camX, camZ);
  });

  return (
    <group name="ambient-particles">
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={ashCount}
            array={ashData.positions}
            itemSize={3}
            args={[ashData.positions, 3, false]}
          />
          <bufferAttribute
            attach="attributes-aSeed"
            count={ashCount}
            array={ashData.seeds}
            itemSize={4}
            args={[ashData.seeds, 4, false]}
          />
        </bufferGeometry>
        <primitive object={ashMaterial} attach="material" />
      </points>

      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={emberCount}
            array={emberData.positions}
            itemSize={3}
            args={[emberData.positions, 3, false]}
          />
          <bufferAttribute
            attach="attributes-aSeed"
            count={emberCount}
            array={emberData.seeds}
            itemSize={4}
            args={[emberData.seeds, 4, false]}
          />
        </bufferGeometry>
        <primitive object={emberMaterial} attach="material" />
      </points>
    </group>
  );
}

// 雾效组件
function FogEffect({ mode }: { mode: ParticleSceneMode }) {
  const fogColor = mode === "game" ? "#201e1c" : "#323438";
  return (
    <fog
      attach="fog"
      args={[fogColor, FOG_NEAR, FOG_FAR]} // 颜色，近距离，远距离
    />
  );
}

type HuangjingProps = {
  /** 游戏停车场：焦土掠风灰烬与拉长余烬火丝 */
  isGameMode?: boolean;
};

export default function Huangjing({ isGameMode = false }: HuangjingProps) {
  const mode: ParticleSceneMode = isGameMode ? "game" : "showroom";

  return (
    <>
      <FogEffect mode={mode} />

      {isGameMode ? <ApocalypticWindParticles /> : <ShowroomParticles />}
    </>
  );
}
