import React from "react";
import "./GameHUD.css";
import { useGameTimerStore } from "../state";

const POPUP_IMG = "./image/result_popup/";

function formatMmSs(totalSec: number) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

interface GameHUDProps {
  wallet: number;
  maxWallet: number;
  collisionCount: number;
  difficultyStars: 1 | 2 | 3 | 4;
  winText: string;
  loseText: string;
  winSubText: string;
  loseSubText: string;
  /** 本关倒计时上限（秒），用于胜利结算「消耗时间」 */
  timeLimitSec: number;
  targetSpotId: string;
  remainingTime?: number;
  currentLevelIndex: number;
  maxUnlockedLevelIndex: number;
  currentLevel: number;
  totalLevels: number;
  gameResult: "win" | "lose" | null;
  onRetry: () => void;
  onNextLevel: () => void;
  onExit: () => void;
  /** 选择指定关卡（0-based） */
  onSelectLevel: (levelIndex: number) => void;
  isLastLevel: boolean;
  isCustomLevel?: boolean;
}

// =================================================================
// --- 结算弹窗：切图 + 布局 ---
// =================================================================

const ImageChromeButton = ({
  idleUrl,
  hoverUrl,
  onClick,
  children,
  textColor = "#f2f2f2",
  style,
}: {
  idleUrl: string;
  hoverUrl: string;
  onClick: () => void;
  children: React.ReactNode;
  textColor?: string;
  style?: React.CSSProperties;
}) => {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        flex: 1,
        minHeight: 48,
        border: "none",
        cursor: "pointer",
        padding: "9px 40px",
        color: textColor,
        fontSize: 15,
        fontWeight: 700,
        letterSpacing: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        backgroundImage: `url(${hover ? hoverUrl : idleUrl})`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        transition: "filter 0.15s ease",
        filter: hover ? "brightness(1.06)" : "none",
        ...style,
      }}
    >
      {children}
    </button>
  );
};

const GameResultUI = ({
  result,
  collisionCount,
  wallet,
  winText,
  loseText,
  winSubText,
  loseSubText,
  timeLimitSec,
  remainingTime,
  totalLevels,
  currentLevelIndex,
  maxUnlockedLevelIndex,
  onRetry,
  onNextLevel,
  onExit,
  onSelectLevel,
  isLastLevel,
  isCustomLevel = false,
}: {
  result: "win" | "lose";
  collisionCount: number;
  wallet: number;
  winText: string;
  loseText: string;
  winSubText: string;
  loseSubText: string;
  timeLimitSec: number;
  remainingTime: number;
  totalLevels: number;
  currentLevelIndex: number;
  maxUnlockedLevelIndex: number;
  onRetry: () => void;
  onNextLevel: () => void;
  onExit: () => void;
  onSelectLevel: (levelIndex: number) => void;
  isLastLevel: boolean;
  isCustomLevel?: boolean;
}) => {
  const isWin = result === "win";
  const [showLevelPicker, setShowLevelPicker] = React.useState(false);
  const accent = isWin ? "#39ff9c" : "#ff7a21";
  const titlecolor = isWin ? "#F1F1F1" : "#FFECEC";
  const titleGlow = isWin
    ? "0 0 22px rgba(57,255,156,0.75)"
    : "0 0 22px rgba(255,120,80,0.85)";
  const subBorder = isWin
    ? "rgba(57,255,156,0.3)"
    : "rgba(255, 110, 132, 0.30)";
  const subBackground = isWin
    ? "rgba(15, 58, 36, 0.2)"
    : "rgba(15, 20, 17, 0.2)";
  const subTextColor = isWin ? "#51FF33" : "#FF6E84";

  const elapsedSec = Math.max(0, timeLimitSec - remainingTime);
  const perfectionFilled = Math.max(0, Math.min(5, 5 - collisionCount));

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        background: "rgba(0,0,0,0.72)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        zIndex: 2000,
        fontFamily: "'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      }}
    >
      <div
        style={{
          width: "min(600px, 94vw)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            position: "relative" /* 相对定位 */,
            width: "min(560px, 94vw)",
            maxHeight: "min(90vh, 720px)",
            overflow: "auto",
            // borderRadius: 8,
            // boxShadow: "0 12px 48px rgba(0,0,0,0.2)",
            // backgroundImage: `url(${POPUP_IMG}${isWin ? "win_popup_bg.png" : "lose_popup_bg.png"})`,
            // backgroundSize: "100% 100%",
            // backgroundPosition: "center",
            // background: isWin
            //   ? "rgba(15, 20, 17, 0.0);"
            //   : "rgba(22, 16, 16, 0.0)",
            // border: isWin
            //   ? "1px solid rgba(57, 255, 156, 0.05)"
            //   : "1px solid rgba(255, 120, 80, 0.05)",
          }}
        >
          {/* <button
            type="button"
            onClick={onExit}
            style={{
              position: "absolute",
              top: 0,
              left: 58,
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 8px",
              border: "none",
              background: "transparent",
              color: isWin ? "#39FF9C" : "#FF8F73",
              fontSize: 14,
              fontWeight: 400,
              cursor: "pointer",
            }}
          >
            <img
              src={`${POPUP_IMG}${isWin ? "win_icon_back.png" : "lose_icon_back.png"}`}
              alt=""
              style={{ width: 16, height: 18, objectFit: "contain" }}
            />
            返回展厅
          </button> */}

          <div style={{ padding: "8px 72px 32px" }}>
            <h1
              style={{
                marginTop: 12,
                textAlign: "center",
                fontSize: "36px",
                fontWeight: 900,
                color: titlecolor,
                letterSpacing: 2,
                lineHeight: 1.35,
                textShadow: titleGlow,
              }}
            >
              {isWin ? winText : loseText}
            </h1>

            <div
              style={{
                margin: "8px auto 20px",
                padding: "8px 16px",
                width: "100%",
                boxSizing: "border-box",
                maxWidth: "100%",
                borderRadius: 3,
                border: `1px solid ${subBorder}`,
                background: subBackground,
                justifyContent: "center",
                display: "flex",
                alignItems: "flex-end",
                gap: 8,
              }}
            >
              <img
                src={`${POPUP_IMG}${isWin ? "win_icon_subtitle.png" : "lose_icon_subtitle.png"}`}
                alt=""
                style={{
                  width: 16,
                  height: 16,
                  objectFit: "contain",
                  flexShrink: 0,
                  marginTop: 2,
                  marginLeft: 4,
                  marginBottom: 2,
                }}
              />
              <span
                style={{ fontSize: 13, color: subTextColor, lineHeight: 1.5 }}
              >
                {isWin ? winSubText : loseSubText}
              </span>
            </div>

            {isWin ? (
              <>
                <ResultStatRow
                  labelCn="消耗时间"
                  labelEn="TIME"
                  value={formatMmSs(elapsedSec)}
                  iconSrc={`${POPUP_IMG}win_icon_timer.png`}
                  accent={accent}
                />
                <div
                  style={{
                    display: "flex",
                    alignItems: "stretch",
                    gap: 0,
                    marginBottom: 10,
                    background: "rgba(0,0,0,0.35)",
                    borderLeft: `3px solid ${accent}`,
                    borderRadius: 0,
                    padding: "12px 24px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#aaaaaa",
                        marginBottom: 4,
                      }}
                    >
                      钱包余额 / WALLET
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: accent,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {wallet}
                    </div>
                  </div>
                  <div
                    style={{
                      width: 1,
                      alignSelf: "stretch",
                      background: "rgba(255,255,255,0.12)",
                      margin: "0 12px",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#aaaaaa",
                        marginBottom: 4,
                      }}
                    >
                      碰撞次数 / COLLISION
                    </div>
                    <div
                      style={{ fontSize: 20, fontWeight: 800, color: accent }}
                    >
                      {collisionCount} 次
                    </div>
                  </div>
                  <img
                    src={`${POPUP_IMG}win_icon_wallet.png`}
                    alt=""
                    style={{
                      width: 30,
                      height: 30,
                      objectFit: "contain",
                      alignSelf: "center",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 10,
                    background: "rgba(0,0,0,0.35)",
                    borderLeft: `3px solid ${accent}`,
                    borderRadius: 0,
                    padding: "12px 24px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#aaaaaa",
                        marginBottom: 6,
                      }}
                    >
                      评分 / SCORE
                    </div>
                    <div style={{ display: "flex", gap: 5 }}>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <img
                          key={i}
                          src={
                            i < perfectionFilled
                              ? "./image/star-s-fill_light.png"
                              : "./image/star-s-fill_normal.png"
                          }
                          alt=""
                          style={{
                            width: 22,
                            height: 22,
                            objectFit: "contain",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <img
                    src={`${POPUP_IMG}win_icon_perfection.png`}
                    alt=""
                    style={{ width: 30, height: 30, objectFit: "contain" }}
                  />
                </div>
              </>
            ) : (
              <>
                <ResultStatRow
                  labelCn="剩余时间"
                  labelEn="TIME"
                  value={formatMmSs(remainingTime)}
                  iconSrc={`${POPUP_IMG}lose_icon_timer.png`}
                  accent={accent}
                />
                <ResultStatRow
                  labelCn="碰撞次数"
                  labelEn="COLLISION"
                  value={`${collisionCount} 次`}
                  iconSrc={`${POPUP_IMG}lose_icon_collision.png`}
                  accent={accent}
                />
                <ResultStatRow
                  labelCn="钱包余额"
                  labelEn="WALLET"
                  value={`${wallet}`}
                  iconSrc={`${POPUP_IMG}lose_icon_wallet.png`}
                  accent={accent}
                />
              </>
            )}

            <div
              style={{
                display: "flex",
                gap: 10,
                marginTop: 32,
                alignItems: "stretch",
              }}
            >
              <ImageChromeButton
                idleUrl={`${POPUP_IMG}btn_select_level_idle.png`}
                hoverUrl={`${POPUP_IMG}btn_select_level_hover.png`}
                onClick={
                  isCustomLevel
                    ? onExit
                    : () => setShowLevelPicker((prev) => !prev)
                }
                textColor="#e8e8e8"
              >
                <img
                  src={`${POPUP_IMG}icon_select_level.png`}
                  alt=""
                  style={{ width: 18, height: 18, objectFit: "contain" }}
                />
                {isCustomLevel ? "返回编辑" : "选择关卡"}
              </ImageChromeButton>
              <ImageChromeButton
                idleUrl={`${POPUP_IMG}${isWin ? "win_btn_primary_idle.png" : "lose_btn_primary_idle.png"}`}
                hoverUrl={`${POPUP_IMG}${isWin ? "win_btn_primary_hover.png" : "lose_btn_primary_hover.png"}`}
                onClick={isWin ? onNextLevel : onRetry}
                textColor={isWin ? "#ffffff" : "#111111"}
              >
                {isWin ? (
                  isLastLevel ? (
                    "重新开始"
                  ) : (
                    "下一关"
                  )
                ) : (
                  <>
                    <img
                      src={`${POPUP_IMG}icon_retry.png`}
                      alt=""
                      style={{ width: 18, height: 18, objectFit: "contain" }}
                    />
                    再来一次
                  </>
                )}
              </ImageChromeButton>
            </div>
          </div>
        </div>
        {showLevelPicker && !isCustomLevel && (
          <LevelPickerRow
            totalLevels={totalLevels}
            currentLevelIndex={currentLevelIndex}
            maxUnlockedLevelIndex={maxUnlockedLevelIndex}
            onPickLevel={(levelIndex) => {
              setShowLevelPicker(false);
              onSelectLevel(levelIndex);
            }}
          />
        )}
      </div>
    </div>
  );
};

function LevelPickerRow({
  totalLevels,
  currentLevelIndex,
  maxUnlockedLevelIndex,
  onPickLevel,
}: {
  totalLevels: number;
  currentLevelIndex: number;
  maxUnlockedLevelIndex: number;
  onPickLevel: (levelIndex: number) => void;
}) {
  return (
    <div
      style={{
        width: "min(530px)",
        padding: "16px 14px",
        background: "rgba(0,0,0,0.6)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        flexWrap: "wrap",
      }}
    >
      {Array.from({ length: totalLevels }, (_, idx) => {
        const unlocked = idx <= maxUnlockedLevelIndex;
        return (
          <LevelPickButton
            key={idx}
            label={`关卡-${idx + 1}`}
            isCurrent={idx === currentLevelIndex}
            disabled={!unlocked}
            onClick={() => {
              if (!unlocked) return;
              onPickLevel(idx);
            }}
          />
        );
      })}
    </div>
  );
}

function LevelPickButton({
  label,
  isCurrent,
  disabled,
  onClick,
}: {
  label: string;
  isCurrent: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  const [hover, setHover] = React.useState(false);

  const borderColor = disabled
    ? "rgba(255,255,255,0.22)"
    : isCurrent || hover
      ? "#4cf35b"
      : "rgba(255,255,255,0.7)";
  const textColor = disabled
    ? "rgba(255,255,255,0.35)"
    : isCurrent || hover
      ? "#4cf35b"
      : "#ffffff";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        minWidth: 56,
        padding: "8px 12px",
        border: `1px solid ${borderColor}`,
        borderRadius: 5,
        background: disabled
          ? "rgba(255,255,255,0.04)"
          : isCurrent || hover
            ? "rgba(76,243,91,0.12)"
            : "rgba(255,255,255,0.02)",
        color: textColor,
        fontSize: 14,
        fontWeight: 500,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.15s ease",
      }}
    >
      {label}
    </button>
  );
}

function ResultStatRow({
  labelCn,
  labelEn,
  value,
  iconSrc,
  accent,
}: {
  labelCn: string;
  labelEn: string;
  value: string;
  iconSrc: string;
  accent: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 12,
        background: "rgba(0,0,0,0.35)",
        borderLeft: `3px solid ${accent}`,
        borderRadius: 0,
        padding: "12px 24px",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: "#aaaaaa", marginBottom: 4 }}>
          {labelCn} / {labelEn}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: accent,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: 1,
          }}
        >
          {value}
        </div>
      </div>
      <img
        src={iconSrc}
        alt=""
        style={{ width: 30, height: 30, objectFit: "contain", flexShrink: 0 }}
      />
    </div>
  );
}

function GameCountdown({
  currentLevel,
  remainingTimeProp,
}: {
  currentLevel: number;
  remainingTimeProp?: number;
}) {
  const storeRemainingTime = useGameTimerStore((state) => state.remainingTime);
  const remainingTime = remainingTimeProp ?? storeRemainingTime;
  const timerState =
    remainingTime <= 10 ? "critical" : remainingTime <= 20 ? "warning" : "normal";

  return (
    <div className={`game-hud-heading game-hud-timer--${timerState}`}>
      <div className="game-hud-level">
        <span>Level</span>
        <strong>{currentLevel}</strong>
      </div>
      <span className="game-hud-divider" aria-hidden="true" />
      <div
        className="game-hud-timer"
        role="timer"
        aria-label={`剩余时间 ${formatMmSs(remainingTime)}`}
      >
        {formatMmSs(remainingTime)}
      </div>
    </div>
  );
}

// =================================================================
// --- 主组件：GameHUD ---
// =================================================================
export const GameHUD: React.FC<GameHUDProps> = ({
  wallet,
  collisionCount,
  difficultyStars,
  winText,
  loseText,
  winSubText,
  loseSubText,
  timeLimitSec,
  targetSpotId,
  remainingTime: remainingTimeProp,
  currentLevelIndex,
  maxUnlockedLevelIndex,
  currentLevel,
  totalLevels,
  gameResult,
  onRetry,
  onNextLevel,
  onExit,
  onSelectLevel,
  isLastLevel,
  isCustomLevel = false,
}) => {
  const resolvedResultRemainingTime =
    remainingTimeProp ?? useGameTimerStore.getState().remainingTime;

  return (
    <>
      {!gameResult && (
        <>
          <GameCountdown
            currentLevel={currentLevel}
            remainingTimeProp={remainingTimeProp}
          />
          <div className="game-hud-stats" aria-label="当前关卡信息">
            <div className="game-hud-stat"><span>目标</span><strong>{targetSpotId}</strong></div>
            <div className="game-hud-stat">
              <span>难度</span>
              <span className="game-hud-stars" aria-label={`${difficultyStars} 星难度`}>
                {[1, 2, 3, 4].map((star) => (
                  <img key={star} src={star <= difficultyStars ? "./image/star-s-fill_light.png" : "./image/star-s-fill_normal.png"} alt="" />
                ))}
              </span>
            </div>
            <div className="game-hud-stat">
              <span className="game-hud-stat-label"><img src="./image/wallet_icon.png" alt="" />钱包</span>
              <strong>¥ {wallet}</strong>
            </div>
            <div className="game-hud-stat">
              <span className="game-hud-stat-label"><img src="./image/Collision_icon.png" alt="" />碰撞</span>
              <strong className={collisionCount > 0 ? "game-hud-collision-warning" : undefined}>{collisionCount}</strong>
            </div>
          </div>
        </>
      )}

      {gameResult && (
        <GameResultUI
          result={gameResult}
          collisionCount={collisionCount}
          wallet={wallet}
          winText={winText}
          loseText={loseText}
          winSubText={winSubText}
          loseSubText={loseSubText}
          timeLimitSec={timeLimitSec}
          remainingTime={resolvedResultRemainingTime}
          totalLevels={totalLevels}
          currentLevelIndex={currentLevelIndex}
          maxUnlockedLevelIndex={maxUnlockedLevelIndex}
          onRetry={onRetry}
          onNextLevel={onNextLevel}
          onExit={onExit}
          onSelectLevel={onSelectLevel}
          isLastLevel={isLastLevel}
          isCustomLevel={isCustomLevel}
        />
      )}
    </>
  );
};
