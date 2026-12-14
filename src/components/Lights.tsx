import { memo } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import type * as THREE from "three";

interface LightsProps {
  isGameMode?: boolean;
}

const lookAtOrigin = (self: THREE.Object3D) => {
  self.lookAt(0, 0, 0);
};

export const Lights = memo(function Lights({ isGameMode = false }: LightsProps) {
  return (
    <>
      {/* 单一持久化 Environment（不切换 key 或 resolution），避免切换模式时 unmount EnvironmentCube 销毁共享 HDR 纹理或重建 HalfFloat FBO */}
      <Environment
        files="./image/zwartkops_straight_afternoon_1k.hdr"
        background={false}
        backgroundIntensity={0}
        environmentIntensity={isGameMode ? 0.22 : 0.25}
        resolution={512}
        frames={2}
      >
        <group>
          {/* 展厅棚拍环境光带 */}
          <group visible={!isGameMode}>
            {/* Top */}
            <Lightformer
              form="rect"
              color="white"
              intensity={20}
              onUpdate={lookAtOrigin}
              position={[0, 10, 0]}
              scale={[20, 5, 1]}
            />
            {/* Back */}
            <Lightformer
              form="rect"
              color="white"
              intensity={40}
              onUpdate={lookAtOrigin}
              position={[0, 0, -2]}
              scale={[4, 2, 1]}
            />
            {/* Bottom */}
            <Lightformer
              form="rect"
              color="white"
              intensity={20}
              onUpdate={lookAtOrigin}
              position={[0, -10, 0]}
              scale={[20, 7, 1]}
            />
            {/* // front left */}
            <Lightformer
              form="ring"
              color="white"
              intensity={20}
              onUpdate={lookAtOrigin}
              position={[-10, 2, 5]}
              scale={[10, 10, 1]}
            />
            {/* // front right */}
            <Lightformer
              form="ring"
              color="white"
              intensity={20}
              onUpdate={lookAtOrigin}
              position={[10, 2, 5]}
              scale={[-5, 5, 1]}
            />
          </group>

          {/* 炼狱停车场：黄昏暖琥珀天际光带 + 冷青灰暮色补光 */}
          <group visible={isGameMode}>
            <Lightformer
              form="rect"
              color="#ffbe78"
              intensity={4.5}
              onUpdate={lookAtOrigin}
              position={[14, 7, 10]}
              scale={[16, 4, 1]}
            />
            <Lightformer
              form="rect"
              color="#6f8eb8"
              intensity={2.4}
              onUpdate={lookAtOrigin}
              position={[-14, 8, -10]}
              scale={[18, 6, 1]}
            />
            <Lightformer
              form="rect"
              color="#9ba8bc"
              intensity={1.6}
              onUpdate={lookAtOrigin}
              position={[0, 12, 0]}
              scale={[22, 14, 1]}
            />
          </group>
        </group>
      </Environment>

      {/* 冷蓝天光 + 暖褐地面反射，仅游戏模式生效 */}
      <hemisphereLight
        args={["#7d98bc", "#3b2f24", 0.72]}
        intensity={isGameMode ? 0.72 : 0}
        visible={isGameMode}
      />
      <ambientLight
        intensity={isGameMode ? 0.14 : 0.1}
        color={isGameMode ? "#c9d4e3" : "#ffffff"}
      />

      {/* 单一持久化主方向光：展厅顶光 vs 游戏黄昏暖琥珀斜侧光 */}
      <directionalLight
        castShadow
        position={isGameMode ? [14, 15, 11] : [0, 10, 0]}
        color={isGameMode ? "#ffce94" : "#ffffff"}
        intensity={isGameMode ? 3.4 : 4}
        shadow-radius={isGameMode ? 2.2 : 1}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0002}
        shadow-normalBias={isGameMode ? 0.02 : 0}
      />
    </>
  );
});
