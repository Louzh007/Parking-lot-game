import { useMemo, useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FlowLinesProps {
  modelPath: string;
  speedRef: MutableRefObject<number>;
  color: THREE.Color | [number, number, number];
  scale?: number;
  position?: [number, number, number];
  intensity?: number;
  glowWidth?: number;
  doubleSided?: boolean;
}

export default function FlowLines({
  modelPath, speedRef, color, scale = 0.5,
  position = [0.1, -0.68, 0], intensity = 0.4,
  glowWidth = 0.2, doubleSided = true,
}: FlowLinesProps) {
  const { scene } = useGLTF(modelPath);
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.visible = false;
    return clone;
  }, [scene]);
  const materialsRef = useRef<THREE.ShaderMaterial[]>([]);
  const travelRef = useRef(0);
  const visibilityRef = useRef(0);
  const colorRef = useRef(new THREE.Color());
  if (Array.isArray(color)) colorRef.current.setRGB(...color);
  else colorRef.current.copy(color);

  useEffect(() => {
    const materials: THREE.ShaderMaterial[] = [];
    travelRef.current = 0;
    visibilityRef.current = 0;
    clonedScene.visible = false;
    clonedScene.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uTravel: { value: 0 },
          uVisibility: { value: 0 },
          // Stable spacing prevents streams restarting in unison on rerenders.
          uOffset: { value: (materials.length * 0.61803398875) % 1 },
          uIntensity: { value: intensity },
          uGlowWidth: { value: glowWidth },
          uColor: { value: colorRef.current.clone() },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uTravel;
          uniform float uVisibility;
          uniform float uOffset;
          uniform float uIntensity;
          uniform float uGlowWidth;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float progress = fract(uOffset - uTravel);
            float alpha = 1.0 - smoothstep(0.0, uGlowWidth, abs(vUv.x - progress));
            alpha *= sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);
            float sparkle = 1.0 + sin(uTime * 0.2 + uOffset * 10.0) * 0.5;
            gl_FragColor = vec4(uColor * alpha * uIntensity * sparkle, alpha * uVisibility);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: doubleSided ? THREE.DoubleSide : THREE.FrontSide,
        depthWrite: false,
      });
      node.material = material;
      materials.push(material);
    });
    materialsRef.current = materials;
    return () => {
      // Geometry and original materials belong to the shared GLTF cache.
      materials.forEach((material) => material.dispose());
      materialsRef.current = [];
    };
  }, [clonedScene, intensity, glowWidth, doubleSided]);

  useFrame((state, delta) => {
    const speed = speedRef.current;
    const targetVisibility = THREE.MathUtils.smoothstep(Math.abs(speed), 0.04, 0.16);
    visibilityRef.current = THREE.MathUtils.damp(visibilityRef.current, targetVisibility, 8, delta);
    clonedScene.visible = visibilityRef.current > 0.001;
    // Integrate signed travel: reversing changes direction without jumping phase.
    if (Math.abs(speed) > 0.04) travelRef.current += delta * 0.9 * Math.sign(speed);
    if (!clonedScene.visible) return;
    for (const material of materialsRef.current) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
      material.uniforms.uTravel.value = travelRef.current;
      material.uniforms.uVisibility.value = visibilityRef.current;
      material.uniforms.uColor.value.copy(colorRef.current);
    }
  });

  return <primitive object={clonedScene} scale={scale} position={position} />;
}
