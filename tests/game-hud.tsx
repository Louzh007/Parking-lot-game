import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { GameHUD } from "../src/components/ui/GameHUD";
import GameToolbar from "../src/components/ui/GameToolbar";
import Logo from "../src/components/ui/Logo";
import "../src/style.css";

// Manual visual fixture: exercise the production UI without waiting for a game to end.
export function HUDPreview() {
  const [remainingTime, setRemainingTime] = useState(54);
  const [model, setModel] = useState("xiaomi su7-action3");
  const [lastAction, setLastAction] = useState("未点击导航");
  const [result, setResult] = useState<"win" | "lose" | null>(null);
  return (
    <div
      className="game-mode"
      style={{
        width: "100vw",
        height: "100dvh",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 58% 42%, #484d54 0%, #24282e 55%, #15181c 100%)",
      }}
    >
      {/* 模拟停车场地面车位线与车身反光块，方便直观验收毛玻璃透光折射感 */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-10%",
          transform: "perspective(760px) rotateX(48deg) rotateZ(-24deg)",
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0 148px, rgba(255,204,72,0.42) 148px 154px), linear-gradient(180deg, transparent 46%, rgba(255,255,255,0.28) 46% 47.2%, transparent 47.2%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "53%",
          top: "46%",
          width: 260,
          height: 130,
          transform: "rotate(-24deg)",
          borderRadius: 28,
          background:
            "linear-gradient(135deg, rgba(215,225,235,0.42) 0%, rgba(110,124,138,0.34) 55%, rgba(45,52,60,0.45) 100%)",
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
          pointerEvents: "none",
        }}
      />
      <Logo isGameMode />
      <GameHUD wallet={3000} maxWallet={3000} collisionCount={0} difficultyStars={2}
        winText="就这样吧，算你过了" loseText="不是，这都倒不进去吗"
        winSubText="TM 第一次出险就给了个侧方停车" loseSubText="小胡，明年保费给他涨个5000"
        timeLimitSec={100} remainingTime={remainingTime} targetSpotId="B-3"
        currentLevelIndex={1} maxUnlockedLevelIndex={3} currentLevel={2} totalLevels={6}
        gameResult={result} onRetry={() => { setResult(null); setRemainingTime(59); }}
        onExit={() => { setResult(null); setLastAction("返回展厅"); }}
        onNextLevel={() => { setResult(null); setLastAction("进入下一关"); }}
        onSelectLevel={(idx) => { setResult(null); setLastAction(`选择关卡 ${idx + 1}`); }}
        isLastLevel={false} />
      {!result && <GameToolbar currentModel={model} onSelectModel={setModel}
        onExit={() => setLastAction("返回展厅")} exitLabel="返回展厅"
        onOpenEditor={() => setLastAction("打开自定义地图")} />}
      {!result && (
        <div style={{ position: "fixed", top: "45%", left: "50%", transform: "translate(-50%, -50%)", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, maxWidth: "90vw", font: "14px sans-serif", color: "white" }}>
          {[59, 21, 20, 11, 10, 0].map((seconds) => <button key={seconds} onClick={() => setRemainingTime(seconds)} style={{ background: "#222", border: "1px solid #aaa", padding: "8px 12px", borderRadius: 4, color: "white" }}>{seconds} 秒</button>)}
          <button style={{ background: "#145c42", border: "1px solid #35eba2", padding: "8px 14px", borderRadius: 4, color: "white", cursor: "pointer" }} onClick={() => { setRemainingTime(59); setResult("win"); }}>成功结算</button>
          <button style={{ background: "#682218", border: "1px solid #ff5c2b", padding: "8px 14px", borderRadius: 4, color: "white", cursor: "pointer" }} onClick={() => { setRemainingTime(0); setResult("lose"); }}>失败结算</button>
          <output style={{ flexBasis: "100%", textAlign: "center" }}>{lastAction} · 当前车型 {model}</output>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><HUDPreview /></React.StrictMode>);
