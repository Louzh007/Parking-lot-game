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
  const [result, setResult] = useState<"lose" | null>(null);
  return (
    <div className="game-mode" style={{ width: "100vw", height: "100dvh", background: "#626260" }}>
      <Logo isGameMode />
      <GameHUD wallet={6000} maxWallet={6000} collisionCount={0} difficultyStars={2}
        winText="完成" loseText="时间用尽" winSubText="" loseSubText=""
        timeLimitSec={60} remainingTime={remainingTime} targetSpotId="B-3"
        currentLevelIndex={0} maxUnlockedLevelIndex={0} currentLevel={1} totalLevels={6}
        gameResult={result} onRetry={() => { setResult(null); setRemainingTime(54); }}
        onExit={() => setLastAction("返回展厅")} onNextLevel={() => {}} onSelectLevel={() => {}} isLastLevel={false} />
      {!result && <GameToolbar currentModel={model} onSelectModel={setModel}
        onExit={() => setLastAction("返回展厅")} exitLabel="返回展厅"
        onOpenEditor={() => setLastAction("打开自定义地图")} />}
      <div style={{ position: "fixed", top: "45%", left: "50%", transform: "translate(-50%, -50%)", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, maxWidth: "90vw", font: "14px sans-serif", color: "white" }}>
        {[54, 21, 20, 11, 10, 0].map((seconds) => <button key={seconds} onClick={() => setRemainingTime(seconds)} style={{ background: "#222", border: "1px solid #aaa", padding: "8px 12px", borderRadius: 4, color: "white" }}>{seconds} 秒</button>)}
        <button style={{ color: "white" }} onClick={() => setResult("lose")}>结算</button>
        <output style={{ flexBasis: "100%", textAlign: "center" }}>{lastAction} · 当前车型 {model}</output>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><HUDPreview /></React.StrictMode>);
