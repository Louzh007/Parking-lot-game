import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 展厅 / 炼狱停车场 两套粒子参数（数量、范围、漂移、大小） */
export type ParticleSceneMode = "showroom" | "game";

const GAME_PARTICLE_COLORS = ["#FFD466", "#FFFFFF", "#AC1C1C"] as const;

// 雾效在 40m 处完全遮蔽，将包裹盒设在相机周围 90x90m，
// 既能覆盖全部可视范围，又能把粒子总数压缩 80% 且在视野内保持更高密度。
const BOX_SIZE_XZ = 90;
const FOG_NEAR = 10;
const FOG_FAR = 40;

function hexToRgb01(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** 红黄白之间随机插值，得到每颗粒子颜色 */
function buildGameParticleColors(count: number): Float32Array {
  const palette = GAME_PARTICLE_COLORS.map((h) => {
    const [r, g, b] = hexToRgb01(h);
    return { r, g, b };
  });
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const a = palette[Math.floor(Math.random() * palette.length)];
    const b = palette[Math.floor(Math.random() * palette.length)];
    const t = Math.random();
    colors[i3] = a.r + (b.r - a.r) * t;
    colors[i3 + 1] = a.g + (b.g - a.g) * t;
    colors[i3 + 2] = a.b + (b.b - a.b) * t;
  }
  return colors;
}

const particleVertexShader = /* glsl */ `
  attribute vec3 aRandomFactor;
  #ifdef USE_VERTEX_COLORS
    attribute vec3 color;
    varying vec3 vColor;
  #endif

  uniform float uTime;
  uniform float uPointSize;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;
  uniform float uIsGame;

  varying float vFogFactor;

  void main() {
    #ifdef USE_VERTEX_COLORS
      vColor = color;
    #endif

    // 基于时间与随机因子的平滑周期漂移（在 GPU 内完成，避免 CPU 每帧遍历）
    vec3 drift;
    if (uIsGame > 0.5) {
      drift.x = sin(uTime * 0.24 + aRandomFactor.x * 2.1) * 2.2
              + cos(uTime * 0.11 + aRandomFactor.z * 1.4) * 1.4
              + uTime * 0.35 * sign(aRandomFactor.x);
      drift.y = uTime * (0.28 + abs(aRandomFactor.y) * 0.14)
              + sin(uTime * 0.55 + aRandomFactor.y * 2.0) * 0.55;
      drift.z = cos(uTime * 0.21 + aRandomFactor.z * 2.1) * 2.2
              + sin(uTime * 0.13 + aRandomFactor.y * 1.5) * 1.4
              + uTime * 0.30 * sign(aRandomFactor.z);
    } else {
      drift.x = sin(uTime * 0.18 + aRandomFactor.x * 2.0) * 1.8
              + uTime * 0.18 * sign(aRandomFactor.x);
      drift.y = sin(uTime * 0.32 + aRandomFactor.y * 2.0) * 0.45
              + uTime * 0.08 * aRandomFactor.y;
      drift.z = cos(uTime * 0.18 + aRandomFactor.z * 2.0) * 1.8
              + uTime * 0.18 * sign(aRandomFactor.z);
    }

    vec3 pos = position + drift;

    // 水平方向以相机为中心的无缝周期包裹，保证视野内粒子始终连续
    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    // 竖直方向高度回卷
    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;
    gl_PointSize = max(1.0, uPointSize * (uScale / max(dist, 0.1)));
    gl_Position = projectionMatrix * mvPosition;

    // 结合线性雾距衰减，避免远景突然裁剪
    float fogDepth = length(mvPosition.xyz);
    vFogFactor = 1.0 - smoothstep(${FOG_NEAR.toFixed(1)}, ${FOG_FAR.toFixed(1)}, fogDepth);
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  #ifdef USE_VERTEX_COLORS
    varying vec3 vColor;
  #endif
  varying float vFogFactor;

  void main() {
    if (vFogFactor <= 0.01) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vFogFactor;
    if (alpha < 0.05) discard;

    #ifdef USE_VERTEX_COLORS
      vec3 baseColor = vColor * tex.rgb;
    #else
      vec3 baseColor = tex.rgb;
    #endif

    gl_FragColor = vec4(baseColor, alpha);
  }
`;

// 自定义光晕粒子系统（GPU Shader 驱动，展厅柔和白光 / 游戏模式红黄白火星）
function CustomParticles({ mode = "showroom" }: { mode?: ParticleSceneMode }) {
  const isGame = mode === "game";
  const count = isGame ? 1600 : 800;
  const pointSize = isGame ? 0.26 : 0.2;
  const yMin = isGame ? 0.2 : 0.0;
  const yMax = isGame ? 11.0 : 5.0;

  const drawingBufferSize = useMemo(() => new THREE.Vector2(), []);

  // 圆形渐变贴图（与顶点色相乘；展厅相当于白粒子）
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(1, "rgba(158, 158, 158, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const { positions, randomFactors, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const randomFactors = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * BOX_SIZE_XZ;
      positions[i + 1] = yMin + Math.random() * (yMax - yMin);
      positions[i + 2] = (Math.random() - 0.5) * BOX_SIZE_XZ;

      randomFactors[i] = (Math.random() - 0.5) * 3.0;
      randomFactors[i + 1] = (Math.random() - 0.5) * 3.0;
      randomFactors[i + 2] = (Math.random() - 0.5) * 3.0;
    }

    const colors = isGame ? buildGameParticleColors(count) : null;
    return { positions, randomFactors, colors };
  }, [count, isGame, yMax, yMin]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPointSize: { value: pointSize },
        uScale: { value: 400 },
        uCameraXZ: { value: new THREE.Vector2() },
        uBoxXZ: { value: BOX_SIZE_XZ },
        uYMin: { value: yMin },
        uYMax: { value: yMax },
        uIsGame: { value: isGame ? 1.0 : 0.0 },
        uMap: { value: texture },
      },
      defines: colors ? { USE_VERTEX_COLORS: "" } : {},
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [colors, isGame, pointSize, texture, yMax, yMin]);

  const materialRef = useRef(material);
  useEffect(() => {
    materialRef.current = material;
  }, [material]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    const mat = materialRef.current;
    state.gl.getDrawingBufferSize(drawingBufferSize);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uScale.value = drawingBufferSize.y * 0.5;
    mat.uniforms.uCameraXZ.value.set(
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
          attach="attributes-aRandomFactor"
          count={count}
          array={randomFactors}
          itemSize={3}
          args={[randomFactors, 3, false]}
        />
        {colors && (
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={colors}
            itemSize={3}
            args={[colors, 3, false]}
          />
        )}
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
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
  /** 游戏停车场：粒子更密、红黄白、漂移与边界单独一套 */
  isGameMode?: boolean;
};

export default function Huangjing({ isGameMode = false }: HuangjingProps) {
  const mode: ParticleSceneMode = isGameMode ? "game" : "showroom";

  return (
    <>
      <FogEffect mode={mode} />

      {/* key 保证展厅/游戏切换时粒子缓冲与颜色重新生成 */}
      <CustomParticles key={mode} mode={mode} />
    </>
  );
}
