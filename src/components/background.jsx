import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

const waveVertexShader = /* glsl */ `
  uniform float uRadius;
  uniform float uWaveWidth;
  uniform float uSize;
  uniform float uPointSize;

  varying float vStrength;

  void main() {
    float dist = length(position.xz);
    float distFromWave = abs(dist - uRadius);
    float alpha = 0.0;
    if (distFromWave < uWaveWidth) {
      alpha = clamp(1.0 - distFromWave / uWaveWidth, 0.0, 1.0);
    }
    float radialFade = max(0.0, 1.0 - dist / uSize);
    vStrength = alpha * radialFade;

    gl_PointSize = uPointSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const waveFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform sampler2D uMap;

  varying float vStrength;

  void main() {
    if (vStrength <= 0.005) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vStrength;
    if (alpha < 0.1) discard;
    gl_FragColor = vec4(uColor * vStrength * tex.rgb, alpha);
  }
`;

function toThreeColor(color, target) {
  if (Array.isArray(color)) {
    target.setRGB(color[0] ?? 1, color[1] ?? 1, color[2] ?? 1);
  } else {
    target.set(color);
  }
}

function ParticleWaveGround({
  size = 5, // 地面大小,一半的尺寸
  particleSpacing = 0.3, // 粒子间距
  waveSpeed = 0.25, // 波纹扩散速度
  waveKuandu = 0.5, // 波纹宽度半径
  color = [0.3, 0.8, 1.0],
}) {
  const waveTimeRef = useRef(0);

  // 创建简单的白色圆形纹理
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "rgba(255, 255, 255, 1)";
    ctx.beginPath();
    ctx.arc(32, 32, 30, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // 生成均匀排列的粒子（静态位置，不再每帧在 CPU 重写顶点颜色）
  const { positions, particleCount } = useMemo(() => {
    const countX = Math.floor((size * 2) / particleSpacing) + 1;
    const countZ = Math.floor((size * 2) / particleSpacing) + 1;
    const totalCount = countX * countZ;
    const positions = new Float32Array(totalCount * 3);

    let index = 0;
    for (let z = 0; z < countZ; z++) {
      for (let x = 0; x < countX; x++) {
        positions[index * 3] = -size + x * particleSpacing;
        positions[index * 3 + 1] = 0;
        positions[index * 3 + 2] = -size + z * particleSpacing;
        index++;
      }
    }

    return { positions, particleCount: totalCount };
  }, [size, particleSpacing]);

  const material = useMemo(() => {
    const initialColor = new THREE.Color();
    toThreeColor(color, initialColor);
    return new THREE.ShaderMaterial({
      uniforms: {
        uRadius: { value: 0 },
        uWaveWidth: { value: waveKuandu },
        uSize: { value: size },
        uPointSize: { value: 3.0 },
        uColor: { value: initialColor },
        uMap: { value: texture },
      },
      vertexShader: waveVertexShader,
      fragmentShader: waveFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    // color 与波纹参数在下方 useEffect 中同步，避免重建 shader
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texture]);

  useEffect(() => {
    toThreeColor(color, material.uniforms.uColor.value);
  }, [color, material]);

  useEffect(() => {
    material.uniforms.uWaveWidth.value = waveKuandu;
    material.uniforms.uSize.value = size;
  }, [material, waveKuandu, size]);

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

  const maxRadius = size * Math.SQRT2;
  const loopLength = maxRadius * 2 + waveKuandu * 2;

  useFrame((_, delta) => {
    waveTimeRef.current += delta;
    material.uniforms.uRadius.value =
      (waveTimeRef.current * waveSpeed * 10) % loopLength;
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
          args={[positions, 3, false]}
        />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
  );
}

export default ParticleWaveGround;
