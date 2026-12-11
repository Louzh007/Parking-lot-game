import { useRef, type RefObject } from "react";
import { Cloud, Clouds } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CloudMaterial } from "./CloudMaterial";

interface ShowroomCloudProps {
  speedRef: RefObject<number>;
}

const TARGET_OPACITY = 0.1;
const FADE_IN_RATE = 0.8;
const FADE_OUT_RATE = 2.4;
const STOP_SPEED_THRESHOLD = 0.01;
const OPACITY_EPSILON = 0.0005;

export function ShowroomCloud({ speedRef }: ShowroomCloudProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const materialRef = useRef<CloudMaterial | null>(null);
  const opacityRef = useRef(0);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // 首次绑定并缓存 CloudMaterial 实例，避免每帧 traverse 遍历子树
    if (!materialRef.current) {
      group.traverse((node) => {
        if (
          !materialRef.current &&
          node instanceof THREE.Mesh &&
          node.material instanceof CloudMaterial
        ) {
          materialRef.current = node.material;
        }
      });
      if (!materialRef.current) return;
    }

    const isStopped = Math.abs(speedRef.current ?? 0) < STOP_SPEED_THRESHOLD;
    const target = isStopped ? TARGET_OPACITY : 0;
    const current = opacityRef.current;

    // 稳定在目标值时跳过所有计算与写入
    if (Math.abs(current - target) <= OPACITY_EPSILON) {
      if (current !== target) {
        opacityRef.current = target;
        materialRef.current.cloudOpacity = target;
        group.visible = target > 0.005;
      }
      return;
    }

    // 钳制 delta 并使用帧率无关指数平滑，防止切标签页回来时过冲闪烁
    const dt = Math.min(delta, 0.1);
    const rate = isStopped ? FADE_IN_RATE : FADE_OUT_RATE;
    const nextOpacity =
      current + (target - current) * (1 - Math.exp(-rate * dt));

    opacityRef.current = nextOpacity;
    materialRef.current.cloudOpacity = nextOpacity;
    group.visible = nextOpacity > 0.005;
  });

  return (
    <group ref={groupRef} visible={false}>
      <Clouds material={CloudMaterial} texture="./image/cloud.png">
        <Cloud
          seed={42}
          position={[0, 0, -7]}
          speed={0.1}
          segments={20}
          volume={6}
          bounds={[20, 0.5, 1]}
        />
      </Clouds>
    </group>
  );
}
