import DeckNotice from "./components/ui/DeckNotice";
import { BREACH_SECONDS } from "./config/coastBreach";
import { enterSceneWeather, useDrivingEnvironment } from "./config/drivingEnvironment";
import { Group } from "three";
import type { RapierRigidBody } from "@react-three/rapier";
import { Suspense, lazy, useRef, useState, useEffect, useLayoutEffect, useCallback, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import Car from "./components/Car"; //展示版汽车控制
import { Camera } from "./components/Camera";
import type { DrivingCameraMode } from "./components/GameCamera";
import type { MirrorViewports } from "./components/CockpitMirrorViews";
import { Lights } from "./components/Lights";

// 导入拆分的UI组件
import Logo from "./components/ui/Logo";
import ControlButtons from "./components/ui/ControlButtons"; // 展示版控制按钮
import ControlButtonsGame from "./components/ui/ControlButtonsGame"; // 新增：游戏版控制按钮
import ModelSelector from "./components/ui/ModelSelector";
import LoadingScreen from "./components/ui/LoadingScreen";
import SpeedMeter from "./components/ui/SpeedMeter";
import GameSpeedMeter from "./components/ui/GameSpeedMeter";
import { ZhuanchangVideo } from "./components/ui/zhuanchangVideo";
import { UI } from "./components/ui";
import { BloomEffect } from "./components/BloomEffect";
import {
  runtimeVehicleState,
  useApp,
  useGameTimerStore,
  useInputStore,
} from "./components/state";
import Huangjing from "./components/huangjing";
import { GameStartIntro } from "./components/ui/GameStartIntro";
import { GAME_LEVELS } from "./config/gameLevels";
import { useMusicController } from "./audio/useMusicController";
import {
  customMapToGameLevel,
  type CustomMap,
} from "./config/customLevels";
import type { GameLevel } from "./config/gameLevels";
import GameToolbar from "./components/ui/GameToolbar";
import CockpitMirrorOverlay from "./components/ui/CockpitMirrorOverlay";
import { getVehicleConfig } from "./config/vehicles";

// 按需懒加载：展厅首屏不下载物理引擎（Rapier）、游戏关卡和 2400+ 行编辑器
const loadLevelEditor = () => import("./components/LevelEditor");
const loadGamePhysicsScene = () => import("./components/GamePhysicsScene");
const loadGameHUD = () =>
  import("./components/ui/GameHUD").then((m) => ({ default: m.GameHUD }));

const LevelEditor = lazy(loadLevelEditor);
const GamePhysicsScene = lazy(loadGamePhysicsScene);
const GameHUD = lazy(loadGameHUD);

const preloadGameChunks = () => {
  void loadGamePhysicsScene();
  void loadGameHUD();
};

/**
 * 开发测试开关：设为 true 时，所有关卡从一开始就视为已解锁，
 * 可在结算弹窗里直接选择后续关卡（例如快速测试第 6 关）。
 * 正式流程请保持 false（仍按通关进度逐关解锁）。
 */
const UNLOCK_ALL_LEVELS_FOR_TEST = true;

function App() {
  // 1. 全局状态管理（对应原JS的全局变量）
  const [currentModel, setCurrentModel] = useState("xiaomi su7-action3"); // 当前模型

  const [isGameMode, setIsGameMode] = useState(false); // 是否游戏模式（控制 Car 组件 vs GameCar 组件）
  const [drivingCameraMode, setDrivingCameraMode] = useState<DrivingCameraMode>("orbit");
  const [sceneReady, setSceneReady] = useState(false);
  const [gameIntroActive, setGameIntroActive] = useState(false);
  const [isLevelEditorOpen, setIsLevelEditorOpen] = useState(false);
  const [editorBackDestination, setEditorBackDestination] = useState<
    "showroom" | "official-game"
  >("showroom");
  const [customLevelConfig, setCustomLevelConfig] = useState<GameLevel | null>(
    null,
  );

  const gameCarRBRef = useRef<RapierRigidBody | null>(null); // 游戏版车辆的刚体引用（传递给 ParkingLevel 组件）
  const gameCarVisualRef = useRef<Group>(null);
  const leftMirrorViewport = useRef<HTMLDivElement>(null);
  const rightMirrorViewport = useRef<HTMLDivElement>(null);
  const mirrorViewports = useMemo<MirrorViewports>(() => [leftMirrorViewport, rightMirrorViewport], []);

  const [isLoading, setIsLoading] = useState(true); // 是否加载中
  const [loadingProgress, setLoadingProgress] = useState(0); // 加载进度

  const wheelSpeedRef = useRef(0); // 车轮转速（同步给物理碰撞、码表、相机与音效，不触发 App 重渲染）

  const syncWheelSpeed = useCallback((speed: number) => {
    wheelSpeedRef.current = speed;
    runtimeVehicleState.wheelSpeed = speed;
  }, []);

  const [health, setHealth] = useState(100); // 车辆健康度

  // --- 游戏逻辑相关状态 ---
  const [levelIndex, setLevelIndex] = useState(0);
  const [maxUnlockedLevelIndex, setMaxUnlockedLevelIndex] = useState(
    UNLOCK_ALL_LEVELS_FOR_TEST ? GAME_LEVELS.length - 1 : 0,
  );
  const [wallet, setWallet] = useState(GAME_LEVELS[0].wallet);
  const [collisionCount, setCollisionCount] = useState(0);
  const [gameResult, setGameResult] = useState<"win" | "lose" | null>(null);
  const [flightHit, setFlightHit] = useState(false);
  const [notice, setNotice] = useState("");
  const [celebrating, setCelebrating] = useState(false);
  useEffect(() => {
    if (!celebrating) return;
    const finish = () => setCelebrating(false);
    const skip = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter") finish(); };
    const timer = window.setTimeout(finish, BREACH_SECONDS * 1000);
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, [celebrating]);
  const [targetSpotId, setTargetSpotId] = useState("");
  const [resetKey, setResetKey] = useState(0); // 用于强制重置组件
  const gameEndedRef = useRef(false);

  const currentLevelConfig = customLevelConfig ?? GAME_LEVELS[levelIndex];
  const theme = isGameMode ? currentLevelConfig.theme : undefined;
  useLayoutEffect(() => {
    if (theme === "coast") return enterSceneWeather("day");
    if (theme === "desert") {
      // 荒漠没有降雨选项：暂存原天气并强制无雨，离开时恢复。
      return enterSceneWeather(useDrivingEnvironment.getState().period);
    }
    if (theme === "roof" || theme === "carrier" || theme === "iceland" || theme === "garage") {
      return enterSceneWeather(theme === "carrier" ? "dusk" : "night");
    }
  }, [theme]);
  const isCustomGame = customLevelConfig !== null;
  const showCockpitFeeds = isGameMode && drivingCameraMode === "cockpit" && !gameIntroActive && !isLoading && !gameResult;
  const currentVehicle = getVehicleConfig(currentModel);

  // 切换关卡或重置时
  const resetGame = useCallback(
    (idx = levelIndex) => {
      const config = customLevelConfig ?? GAME_LEVELS[idx];
      setWallet(config.wallet);
      setCollisionCount(0);
      setGameResult(null);
      setNotice("");
      setFlightHit(false);
      setCelebrating(false);
      useGameTimerStore.getState().setRemainingTime(config.timeLimitSec);
      useInputStore.getState().resetKeys();
      wheelSpeedRef.current = 0;
      runtimeVehicleState.wheelSpeed = 0;
      gameEndedRef.current = false;
      setHealth(100);
      setResetKey((prev) => prev + 1); // 增加 key 触发重新挂载
    },
    [customLevelConfig, levelIndex],
  );

  useEffect(() => {
    if (!isGameMode || gameIntroActive || gameResult || gameEndedRef.current) return;

    const timer = window.setInterval(() => {
      useGameTimerStore.getState().setRemainingTime((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          if (!gameEndedRef.current) {
            gameEndedRef.current = true;
            setGameResult("lose");
          }
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isGameMode, gameIntroActive, gameResult, resetKey]);

  // 处理下一关
  const handleNextLevel = () => {
    if (customLevelConfig) {
      resetGame(levelIndex);
      return;
    }
    if (levelIndex < GAME_LEVELS.length - 1) {
      const nextIdx = levelIndex + 1;
      setMaxUnlockedLevelIndex((prev) => Math.max(prev, nextIdx));
      setLevelIndex(nextIdx);
      resetGame(nextIdx);
    } else {
      // 最后一关成功后，回到第一关
      setLevelIndex(0);
      resetGame(0);
    }
  };

  const pendingGameEnterRef = useRef(false);

  const handleIntroCovered = useCallback(() => {
    if (!pendingGameEnterRef.current) return;
    pendingGameEnterRef.current = false;
    setIsGameMode(true);
  }, []);

  const handleEnterOfficialGame = useCallback(() => {
    if (gameIntroActive) return;
    preloadGameChunks();
    setCustomLevelConfig(null);
    pendingGameEnterRef.current = true;
    setSceneReady(false);
    setGameIntroActive(true);
  }, [gameIntroActive]);

  useEffect(() => {
    if (isGameMode) {
      resetGame();
    } else {
      // 切回展厅模式时：
      // 1. 重置相机索引到 0
      useApp.getState().setCurrentCamera(0);
      useInputStore.getState().resetKeys();
      // 2. 关键：重置车头方向和速度到初始值，确保展厅相机计算位置正确
      runtimeVehicleState.chetoufangxiang.set(1, 0, 0);
      runtimeVehicleState.wheelSpeed = 0;
      wheelSpeedRef.current = 0;
      // 3. 强制触发相机重置
      setResetKey((prev) => prev + 1);
    }
  }, [isGameMode, resetGame]);

  // 创建父级 Group 的 Ref（用于后续手动控制父级位置）
  const parentGroupRef = useRef<Group>(null);

  const handleCollision = (damage: number, fatal = false) => {
    if (gameEndedRef.current || gameResult) return;

    setHealth((prev) => Math.max(0, prev - damage));

    if (isGameMode) {
      setCollisionCount((c) => c + 1);
      if (fatal) {
        setFlightHit(true);
        gameEndedRef.current = true;
        setGameResult("lose");
        return;
      }
      const penalty = currentLevelConfig.penaltyPerHit;
      setWallet((w) => {
        const next = Math.max(0, w - penalty);
        if (next <= 0 && !gameEndedRef.current) {
          gameEndedRef.current = true;
          setGameResult("lose");
        }
        return next;
      });
    }
  };

  const handleParked = useCallback(
    (parkedLevelIdx: number) => {
      // 关键修复：确保只有当前活跃关卡的成功回调才有效
      // 避免旧关卡组件在卸载前的最后一帧触发成功回调
      if (parkedLevelIdx !== levelIndex || gameEndedRef.current || gameResult)
        return;

      gameEndedRef.current = true;
      if (!customLevelConfig) {
        const unlocked = Math.min(parkedLevelIdx + 1, GAME_LEVELS.length - 1);
        setMaxUnlockedLevelIndex((prev) => Math.max(prev, unlocked));
      }
      if (theme === "coast") setCelebrating(true);
      setGameResult("win");
    },
    [customLevelConfig, levelIndex, gameResult, theme],
  );

  const handleSelectLevel = useCallback(
    (nextLevelIndex: number) => {
      const safeIndex = Math.max(
        0,
        Math.min(nextLevelIndex, maxUnlockedLevelIndex, GAME_LEVELS.length - 1),
      );
      setCustomLevelConfig(null);
      setLevelIndex(safeIndex);
      resetGame(safeIndex);
    },
    [maxUnlockedLevelIndex, resetGame],
  );

  const isSpaceJumpEnabled = Boolean(currentLevelConfig.enableSpaceJump);

  const handleStartCustomMap = useCallback((map: CustomMap) => {
    preloadGameChunks();
    setCustomLevelConfig(customMapToGameLevel(map));
    setEditorBackDestination("showroom");
    setIsLevelEditorOpen(false);
    pendingGameEnterRef.current = false;
    setIsGameMode(true);
    setSceneReady(false);
    setGameIntroActive(true);
  }, []);

  const handleExitGame = useCallback(() => {
    pendingGameEnterRef.current = false;
    setGameIntroActive(false);
    setIsGameMode(false);
    if (customLevelConfig) {
      setEditorBackDestination("showroom");
      setIsLevelEditorOpen(true);
    }
  }, [customLevelConfig]);

  const handleExitEditor = useCallback(() => {
    setIsLevelEditorOpen(false);
    if (editorBackDestination === "official-game") {
      setCustomLevelConfig(null);
      setIsGameMode(true);
    }
  }, [editorBackDestination]);

  const toggleDrivingCamera = useCallback(() => {
    setDrivingCameraMode((mode) => mode === "orbit" ? "cockpit" : "orbit");
  }, []);

  useEffect(() => {
    if (!isGameMode || isLevelEditorOpen || gameResult || gameIntroActive || isLoading) return;
    const switchView = (event: KeyboardEvent) => {
      const target = event.target;
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        (target instanceof HTMLElement && (target.isContentEditable || target.closest("input:not([type=radio]), textarea, select")))) return;
      if (event.code === "KeyV") {
        event.preventDefault();
        toggleDrivingCamera();
      }
    };
    window.addEventListener("keydown", switchView);
    return () => window.removeEventListener("keydown", switchView);
  }, [isGameMode, isLevelEditorOpen, gameResult, gameIntroActive, isLoading, toggleDrivingCamera, drivingCameraMode]);

  useMusicController({
    isGameMode,
    wheelSpeedRef,
    gameResult: celebrating ? null : gameResult,
    isLoading,
    gameSessionKey: resetKey,
    model: currentModel,
    carRef: gameCarVisualRef,
    editor: isLevelEditorOpen,
    cockpit: drivingCameraMode === "cockpit",
    gameIntroActive,
    gameBgmSrc: currentLevelConfig.bgm,
    theme: currentLevelConfig.theme,
  });

  if (isLevelEditorOpen) {
    return (
      <Suspense
        fallback={
          <div
            style={{
              width: "100vw",
              height: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#16191d",
              color: "#d8dee6",
              fontSize: 15,
            }}
          >
            正在加载关卡编辑器…
          </div>
        }
      >
        <LevelEditor
          onBack={handleExitEditor}
          onPlay={handleStartCustomMap}
          backLabel={
            editorBackDestination === "official-game" ? "返回游戏" : "返回展厅"
          }
        />
      </Suspense>
    );
  }

  return (
    <div
      data-cockpit={showCockpitFeeds || undefined}
      className={isGameMode ? "game-mode" : "showroom-mode"}
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Canvas
        dpr={[1, 1.5]} // 限制高分屏渲染倍率上限，显著降低后处理像素填充压力
        shadows
        performance={{ min: 0.5 }} // 设置性能阈值
      >
        <color
          attach="background"
          args={[isGameMode ? "#1D1919" : "#323438"]}
        />

        {isGameMode ? (
          <Suspense fallback={null}>
            <GamePhysicsScene
              key={resetKey}
              running={!gameResult && !gameIntroActive && !isLoading}
              celebrating={celebrating}
              onNotice={setNotice}
              currentModel={currentModel}
              currentVehicle={currentVehicle}
              drivingCameraMode={drivingCameraMode}
              isSpaceJumpEnabled={isSpaceJumpEnabled}
              health={health}
              resetKey={resetKey}
              levelIndex={levelIndex}
              currentLevelConfig={currentLevelConfig}
              customLevelConfig={customLevelConfig}
              isCustomGame={isCustomGame}
              showCockpitFeeds={showCockpitFeeds}
              targetSpotId={targetSpotId}
              gameCarRBRef={gameCarRBRef}
              gameCarVisualRef={gameCarVisualRef}
              wheelSpeedRef={wheelSpeedRef}
              mirrorViewports={mirrorViewports}
              onSceneReady={() => setSceneReady(true)}
              onCollision={handleCollision}
              onSyncWheelSpeed={syncWheelSpeed}
              onExitGame={handleExitGame}
              onParked={handleParked}
              onInitTarget={(id) => setTargetSpotId(id)}
            />
          </Suspense>
        ) : (
          <>
            <Car
              key={currentModel}
              currentModel={currentModel}
              setIsLoading={setIsLoading}
              setLoadingProgress={setLoadingProgress}
              setWheelSpeed={syncWheelSpeed}
            />
            <Camera
              wheelSpeedRef={wheelSpeedRef}
              currentModel={currentModel}
            />
          </>
        )}

        <group ref={parentGroupRef} />
        <Lights isGameMode={isGameMode} theme={isGameMode ? currentLevelConfig.theme : undefined} />
        <BloomEffect isGameMode={isGameMode} />
        {theme !== "carrier" && theme !== "iceland" && theme !== "garage" && <Huangjing isGameMode={isGameMode} />}
      </Canvas>
      {showCockpitFeeds && <CockpitMirrorOverlay viewports={mirrorViewports} />}

      {/* 游戏 UI - 移到 Canvas 外部，不受相机影响 */}
      {isGameMode && !gameResult && notice && (
        theme === "carrier" ? <DeckNotice notice={notice} />
          : <div role="status" className="challenge-notice">{notice}</div>
      )}
      {celebrating && <button className="coast-skip" onClick={() => setCelebrating(false)}>跳过演出 · Esc</button>}
      {isGameMode && !celebrating && (
        <Suspense fallback={null}>
          <GameHUD
            wallet={wallet}
            collisionCount={collisionCount}
            difficultyStars={currentLevelConfig.difficultyStars}
            winText={currentLevelConfig.winText}
            loseText={currentLevelConfig.loseText}
            loseCause={flightHit ? "未避开战机" : undefined}
            winSubText={currentLevelConfig.winSubText}
            loseSubText={currentLevelConfig.loseSubText}
            timeLimitSec={currentLevelConfig.timeLimitSec}
            targetSpotId={targetSpotId}
            currentLevelIndex={levelIndex}
            maxUnlockedLevelIndex={maxUnlockedLevelIndex}
            currentLevel={isCustomGame ? 1 : levelIndex + 1}
            totalLevels={isCustomGame ? 1 : GAME_LEVELS.length}
            gameResult={gameResult}
            onRetry={() => resetGame()}
            onNextLevel={handleNextLevel}
            onExit={handleExitGame}
            onSelectLevel={handleSelectLevel}
            isLastLevel={isCustomGame || levelIndex === GAME_LEVELS.length - 1}
            isCustomLevel={isCustomGame}
          />
        </Suspense>
      )}

      {!celebrating && <>
      <Logo style={{ zIndex: 999 }} isGameMode={isGameMode} />

      {isGameMode ? (
        <ControlButtonsGame
          enableSpaceJump={isSpaceJumpEnabled}
          style={{ zIndex: 1000 }}
        />
      ) : (
        <ControlButtons
          style={{ zIndex: 1000 }}
        />
      )}
      {!isGameMode && (
        <ModelSelector currentModel={currentModel} setCurrentModel={setCurrentModel} />
      )}
      {isGameMode && !gameResult && (
        <GameToolbar
          key={resetKey}
          currentModel={currentModel}
          onSelectModel={setCurrentModel}
          levelPicker={isCustomGame ? undefined : { levelIndex, maxUnlockedLevelIndex, onSelect: handleSelectLevel }}
          cameraMode={drivingCameraMode}
          onToggleCamera={toggleDrivingCamera}
          onExit={handleExitGame}
          exitLabel={isCustomGame ? "返回编辑器" : "返回展厅"}
          onOpenEditor={isCustomGame ? undefined : () => {
            setEditorBackDestination("official-game");
            setIsGameMode(false);
            setIsLevelEditorOpen(true);
          }}
        />
      )}
      <ZhuanchangVideo currentModel={currentModel} />
      {isGameMode ? (
        <GameSpeedMeter
          wheelSpeedRef={wheelSpeedRef}
          maxWheelSpeed={0.79}
          maxDisplaySpeed={120}
          style={{ zIndex: 1003 }}
        />
      ) : (
        <SpeedMeter
          wheelSpeedRef={wheelSpeedRef}
          maxWheelSpeed={0.79} // 对应Car组件中的MAX_WHEEL_SPEED
          maxDisplaySpeed={120}
          style={{ zIndex: 1003 }}
        />
      )}
      <UI
        currentModel={currentModel}
        showCameraControls={!isGameMode}
        isGameMode={isGameMode}
      />
      </>}
      {/* 入口 UI */}
      {!isGameMode && (
        <div
          className="parking-button-wrapper"
          onMouseEnter={preloadGameChunks}
          onClick={handleEnterOfficialGame}
        >
          <div className="parking-button-bg">
            <button className="parking-button-inner">炼狱停车场</button>
          </div>
        </div>
      )}

      {/* 3. 加载动画（z-index最高，加载时显示） */}
      {isLoading && (
        <LoadingScreen progress={loadingProgress} style={{ zIndex: 9999 }} />
      )}

      <GameStartIntro
        active={gameIntroActive}
        ready={sceneReady}
        onCovered={handleIntroCovered}
        onComplete={() => setGameIntroActive(false)}
      />
    </div>
  );
}

export default App;
