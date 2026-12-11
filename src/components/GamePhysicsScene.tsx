import type { RefObject } from "react";
import type { Group } from "three";
import { Physics, type RapierRigidBody } from "@react-three/rapier";
import GameCar from "./GameCar";
import ParkingLevel from "./ParkingLevel";
import { GameCamera, type DrivingCameraMode } from "./GameCamera";
import { CockpitReverseDisplay } from "./CockpitReverseDisplay";
import { CockpitMirrorViews, type MirrorViewports } from "./CockpitMirrorViews";
import type { GameLevel } from "../config/gameLevels";
import type { VehicleConfig } from "../config/vehicles";

interface GamePhysicsSceneProps {
  currentModel: string;
  currentVehicle: VehicleConfig;
  drivingCameraMode: DrivingCameraMode;
  isSpaceJumpEnabled: boolean;
  health: number;
  resetKey: number;
  levelIndex: number;
  currentLevelConfig: GameLevel;
  customLevelConfig: GameLevel | null;
  isCustomGame: boolean;
  showCockpitFeeds: boolean;
  gameCarRBRef: RefObject<RapierRigidBody | null>;
  gameCarVisualRef: RefObject<Group | null>;
  wheelSpeedRef: RefObject<number>;
  mirrorViewports: MirrorViewports;
  onCollision: (damage: number) => void;
  onSyncWheelSpeed: (speed: number) => void;
  onExitGame: () => void;
  onParked: (parkedLevelIdx: number) => void;
  onInitTarget: (id: string) => void;
}

export default function GamePhysicsScene({
  currentModel,
  currentVehicle,
  drivingCameraMode,
  isSpaceJumpEnabled,
  health,
  resetKey,
  levelIndex,
  currentLevelConfig,
  customLevelConfig,
  isCustomGame,
  showCockpitFeeds,
  gameCarRBRef,
  gameCarVisualRef,
  wheelSpeedRef,
  mirrorViewports,
  onCollision,
  onSyncWheelSpeed,
  onExitGame,
  onParked,
  onInitTarget,
}: GamePhysicsSceneProps) {
  return (
    <>
      <Physics timeStep="vary" updatePriority={-0.2}>
        <GameCar
          key={`car-${currentModel}-${resetKey}`}
          currentModel={currentModel}
          cameraMode={drivingCameraMode}
          enableSpaceJump={isSpaceJumpEnabled}
          health={health}
          onCollision={onCollision}
          setWheelSpeed={onSyncWheelSpeed}
          carRBRef={gameCarRBRef}
          carVisualRef={gameCarVisualRef}
          initialPos={currentLevelConfig.initialPos}
          initialRotY={currentLevelConfig.initialRotY}
        />
        <ParkingLevel
          key={`level-${resetKey}`}
          currentModel={currentModel}
          carRigidBodyRef={gameCarRBRef}
          wheelSpeedRef={wheelSpeedRef}
          levelIndex={levelIndex}
          levelConfigOverride={customLevelConfig ?? undefined}
          targetOnly={isCustomGame}
          onExitGame={onExitGame}
          onObstacleCollision={() => onCollision(0)}
          onParked={onParked}
          onInitTarget={onInitTarget}
        />
      </Physics>

      <GameCamera
        key={`game-camera-${resetKey}`}
        carRBRef={gameCarRBRef}
        carVisualRef={gameCarVisualRef}
        initialPos={currentLevelConfig.initialPos}
        initialRotY={currentLevelConfig.initialRotY}
        currentModel={currentModel}
        cameraMode={drivingCameraMode}
      />

      {showCockpitFeeds && (
        <>
          <CockpitReverseDisplay
            key={`reverse-display-${currentModel}-${resetKey}`}
            vehicle={currentVehicle}
            carVisualRef={gameCarVisualRef}
            wheelSpeedRef={wheelSpeedRef}
          />
          <CockpitMirrorViews
            carVisualRef={gameCarVisualRef}
            halfWidth={currentVehicle.footprint.halfWidth}
            viewports={mirrorViewports}
          />
        </>
      )}
    </>
  );
}
