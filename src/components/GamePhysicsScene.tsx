import { wallZones, flightEvent, sandGust, type Zone } from "../config/drivingChallenges";
import { craneEvent, roofBarriers } from "../config/roofLayout";
import { soundEvent } from "../audio/events";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Physics, type RapierRigidBody } from "@react-three/rapier";
import { createParkingRadar } from "./parking/parkingRadar";
import { ReverseSensor } from "./parking/ReverseSensor";
import { VehicleContact } from "./parking/VehicleContact";
import DrivingAtmosphere from "./parking/DrivingAtmosphere";
import GameCar from "./GameCar";
import ParkingLevel from "./ParkingLevel";
import { GameCamera, type DrivingCameraMode } from "./GameCamera";
import { CockpitReverseDisplay } from "./CockpitReverseDisplay";
import { CockpitMirrorViews, type MirrorViewports } from "./CockpitMirrorViews";
import { snowRails, garageBarriers } from "../config/northernLots";
import { carrierBarriers } from "../config/carrierLayout";
import { isScenicLot, type GameLevel } from "../config/gameLevels";
import type { VehicleConfig } from "../config/vehicles";

interface GamePhysicsSceneProps {
  running: boolean;
  celebrating: boolean;
  onNotice: (text: string) => void;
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
  targetSpotId: string;
  gameCarRBRef: RefObject<RapierRigidBody | null>;
  gameCarVisualRef: RefObject<Group | null>;
  wheelSpeedRef: RefObject<number>;
  mirrorViewports: MirrorViewports;
  onSceneReady: () => void;
  onCollision: (damage: number) => void;
  onSyncWheelSpeed: (speed: number) => void;
  onExitGame: () => void;
  onParked: (parkedLevelIdx: number) => void;
  onInitTarget: (id: string) => void;
}

export default function GamePhysicsScene({
  running, celebrating, onNotice,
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
  targetSpotId,
  gameCarRBRef,
  gameCarVisualRef,
  wheelSpeedRef,
  mirrorViewports,
  onSceneReady,
  onCollision,
  onSyncWheelSpeed,
  onExitGame,
  onParked,
  onInitTarget,
}: GamePhysicsSceneProps) {
  const { theme, challengeHint } = currentLevelConfig;
  const clock = useRef(0);
  const hazard = useRef<Zone | null>(null);
  const notice = useRef("");
  const garageHorn = useRef(false);
  useFrame((_, delta) => {
    if (!running) return;
    clock.current += Math.min(delta, .1);
    const t = clock.current;
    if (!theme) return;
    const pos = theme === "garage" || theme === "carrier" || theme === "roof"
      ? gameCarRBRef.current?.translation() : undefined;
    const event = theme === "roof" ? craneEvent(t) : theme === "carrier" ? flightEvent(t) : null;
    hazard.current = event?.zone ?? null;
    const nearCrossing = theme === "roof" ? (pos?.x ?? -9) < -4 : (pos?.x ?? 8) > -.5;
    const gust = theme === "desert" && sandGust(t) > .18;
    const alert = nearCrossing && event?.warning;
    const laneHint = theme === "carrier" && pos && pos.x < -.5 && pos.z > -20
      ? "沿窄道直行，左前方是 B-4" : "";
    const message = alert || laneHint || (gust ? "沙尘来袭，减速慢行" : t < 6 ? challengeHint ?? "" : "");
    if (message !== notice.current) {
      if (alert && !notice.current && event && (!("closed" in event) || event.closed)) soundEvent({ type: "scene", cue: "warning" });
      if (gust) soundEvent({ type: "scene", cue: "wind" });
      notice.current = message;
      onNotice(message);
    }
    if (theme === "garage" && !garageHorn.current && t > 16 && pos && pos.z > 3) {
      garageHorn.current = true;
      soundEvent({ type: "scene", cue: "horn" });
    }
  }, -.6);
  const fixedZones = currentLevelConfig.theme === "iceland" ? snowRails
    : currentLevelConfig.theme === "garage" ? garageBarriers
    : currentLevelConfig.theme === "carrier" ? carrierBarriers
    : currentLevelConfig.theme === "roof" ? roofBarriers : undefined;
  const barriers = useMemo(() => {
    const walls = wallZones(currentLevelConfig);
    return walls.length ? [...(fixedZones ?? []), ...walls] : fixedZones;
  }, [currentLevelConfig, fixedZones]);
  const rendered = useRef(false);
  const radar = useRef(createParkingRadar());
  // After postprocessing (1) and mirror overlays (2), once per entry.
  useFrame(() => {
    if (rendered.current || !gameCarVisualRef.current) return;
    rendered.current = true;
    onSceneReady();
  }, 3);
  return (
    <>
      <VehicleContact carRef={gameCarVisualRef} vehicle={currentVehicle} />
      <DrivingAtmosphere clock={clock} celebrating={celebrating} level={currentLevelConfig} carRef={gameCarVisualRef} />
      <Physics timeStep="vary" updatePriority={-0.2}>
        <GameCar
          key={`car-${currentModel}-${resetKey}`}
          currentModel={currentModel}
          cameraMode={drivingCameraMode}
          enableSpaceJump={isSpaceJumpEnabled}
          challenge={{theme: theme ?? "city", clock, hazard}}
          frozen={!running}
          fixedZones={barriers}
          fixedEdge={currentLevelConfig.theme === "roof" && currentLevelConfig.boundary
            ? (currentLevelConfig.boundary.size - (currentLevelConfig.boundary.thickness ?? 0)) / 2 : Infinity}
          health={health}
          onCollision={onCollision}
          setWheelSpeed={onSyncWheelSpeed}
          carRBRef={gameCarRBRef}
          carVisualRef={gameCarVisualRef}
          initialPos={currentLevelConfig.initialPos}
          initialRotY={currentLevelConfig.initialRotY}
        />
        <ReverseSensor body={gameCarRBRef} speed={wheelSpeedRef} footprint={currentVehicle.footprint}
          enabled={showCockpitFeeds} radar={radar} />
        <ParkingLevel
          key={`level-${resetKey}`}
          currentModel={currentModel}
          carRigidBodyRef={gameCarRBRef}
          wheelSpeedRef={wheelSpeedRef}
          levelIndex={levelIndex}
          levelConfigOverride={customLevelConfig ?? undefined}
          fixedZones={fixedZones}
          targetOnly={isCustomGame || isScenicLot(currentLevelConfig)}
          onExitGame={onExitGame}
          onObstacleCollision={() => onCollision(0)}
          onParked={onParked}
          onInitTarget={onInitTarget}
        />
      </Physics>

      <GameCamera
        key={`game-camera-${resetKey}`}
        clock={clock}
        celebrating={celebrating}
        districtLot={currentLevelConfig.districtLot}
        theme={currentLevelConfig.theme}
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
            level={currentLevelConfig}
            targets={targetSpotId}
            radar={radar}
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
