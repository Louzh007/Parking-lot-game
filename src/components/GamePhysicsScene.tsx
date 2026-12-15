import { wallZones, deckNotice, flightEvent, launchTriggerZ, runwayStrip, sandGust, type Zone } from "../config/drivingChallenges";
import { hitsBarrier } from "../config/parkingCollision";
import { advanceHoist, createHoists, roofBarriers } from "../config/roofLayout";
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
  onCollision: (damage: number, fatal?: boolean) => void;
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
  const flight = useRef(flightEvent(null));
  const launchStart = useRef<number | null>(null);
  const hoists = useRef(useMemo(createHoists, []));
  // Stable slots let the car latch each individual load until it lifts clear.
  const hazards = useRef<(Zone | null)[]>([null, null]);
  const warningSource = useRef("");
  const notice = useRef("");
  const garageHorn = useRef(false);
  useFrame((_, delta) => {
    if (!running) return;
    const dt = Math.min(delta, .1);
    clock.current += dt;
    const t = clock.current;
    if (!theme) return;
    const pos = theme === "garage" || theme === "carrier" || theme === "roof"
      ? gameCarRBRef.current?.translation() : undefined;
    const x = pos?.x ?? currentLevelConfig.initialPos[0];
    let deckMessage = "";
    if (theme === "carrier" && pos) {
      if (launchStart.current === null && pos.z <= launchTriggerZ) launchStart.current = t;
      const previous = flight.current;
      const next = flightEvent(launchStart.current === null ? null : t - launchStart.current);
      flight.current = next;
      hazards.current[0] = next.zone;
      const q = gameCarRBRef.current!.rotation();
      const safe = !hitsBarrier(x,pos.z,2*Math.atan2(q.y,q.w),currentVehicle.footprint,Infinity,[runwayStrip]);
      deckMessage = deckNotice(next,safe,pos.z);
      if (next.warning && (!previous.warning || next.seconds !== previous.seconds && next.seconds <= 3)) {
        soundEvent({ type:"scene", cue:"warning" });
        if (next.seconds === 3) soundEvent({ type:"scene", cue:"spool" });
      }
      if (next.phase === "passing" && previous.warning) soundEvent({ type:"scene", cue:"flyby" });
    }
    let crane;
    if (theme === "roof" && pos) {
      const q = gameCarRBRef.current!.rotation();
      const yaw = 2 * Math.atan2(q.y,q.w);
      const overlaps = (zone: Zone) => hitsBarrier(pos.x,pos.z,yaw,currentVehicle.footprint,Infinity,[zone]);
      hoists.current.forEach((hoist, i) => {
        advanceHoist(hoist,dt,overlaps);
        hazards.current[i] = hoist.pose.zone;
      });
      crane = hoists.current.find(h => h.stopped)
        ?? (x < -4 ? hoists.current[0] : x < 1.7 ? hoists.current[1] : undefined);
    }
    const gust = theme === "desert" && sandGust(t) > .02;
    const alert = crane?.stopped ? "吊物已停，请移开车辆" : crane?.pose.warning || deckMessage;
    const laneHint = theme === "roof" && x > -4 && x < 1.7
      ? "向左借位，倒车进入 R-1"
      : "";
    const source = gust ? "wind" : crane?.pose.warning ? (crane === hoists.current[0] ? "entry" : "inner")
      : "";
    if (source !== warningSource.current) {
      warningSource.current = source;
      if (source) soundEvent({ type: "scene", cue: gust ? "wind" : "warning" });
    }
    const message = alert || laneHint || (gust ? "沙尘暴来袭，注意停车避让" : t < 6 ? challengeHint ?? "" : "");
    if (message !== notice.current) {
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
      <DrivingAtmosphere flight={flight} hoists={hoists} clock={clock} celebrating={celebrating} level={currentLevelConfig} carRef={gameCarVisualRef} />
      <Physics timeStep="vary" updatePriority={-0.2}>
        <GameCar
          key={`car-${currentModel}-${resetKey}`}
          currentModel={currentModel}
          cameraMode={drivingCameraMode}
          enableSpaceJump={isSpaceJumpEnabled}
          challenge={{theme: theme ?? "city", clock, hazards}}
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
