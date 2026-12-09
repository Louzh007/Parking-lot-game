// 游戏模式专用的 WASD 按钮（带四个图层 + 文字）

import { useEffect } from "react";
import { useInputStore, type KeyPressedState } from "../state";

interface ControlButtonsGameProps {
  keyPressed?: KeyPressedState;
  onKeyChange?: (key: keyof KeyPressedState, pressed: boolean) => void;
  enableSpaceJump?: boolean;
  style?: React.CSSProperties;
}

export default function ControlButtonsGame({
  keyPressed: propKeyPressed,
  onKeyChange,
  enableSpaceJump = false,
  style,
}: ControlButtonsGameProps) {
  const storeKeys = useInputStore((state) => state.keys);
  const setStoreKey = useInputStore((state) => state.setKey);
  const resetStoreKeys = useInputStore((state) => state.resetKeys);

  const keyPressed = propKeyPressed ?? storeKeys;
  const updateKey = onKeyChange ?? setStoreKey;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      const targetKey = key === " " ? "space" : key;
      if (targetKey === "w" || targetKey === "a" || targetKey === "s" || targetKey === "d") {
        updateKey(targetKey, true);
      }
      if (enableSpaceJump && targetKey === "space") {
        updateKey("space", true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const targetKey = key === " " ? "space" : key;
      if (targetKey === "w" || targetKey === "a" || targetKey === "s" || targetKey === "d") {
        updateKey(targetKey, false);
      }
      if (enableSpaceJump && targetKey === "space") {
        updateKey("space", false);
      }
    };

    const handleBlur = () => {
      if (!onKeyChange) resetStoreKeys();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [updateKey, onKeyChange, resetStoreKeys, enableSpaceJump]);

  const handlePress = (key: keyof KeyPressedState) => updateKey(key, true);
  const handleRelease = (key: keyof KeyPressedState) => updateKey(key, false);

  // ==================== 单键渲染函数（四个图层） ====================
  const renderKey = (
    letter: "w" | "a" | "s" | "d",
    extraStyle: React.CSSProperties = {},
  ) => {
    const isActive = keyPressed[letter];

    return (
      <div
        className={`game-key-wrapper ${isActive ? "active" : ""}`}
        onMouseDown={() => handlePress(letter)}
        onMouseUp={() => handleRelease(letter)}
        onMouseLeave={() => handleRelease(letter)}
        style={extraStyle}
      >
        {/* 图层1：最外层发光（neon glow） */}
        <div className="layer-glow" />

        {/* 图层2：边框层（深色 + 绿色 neon 描边） */}
        <div className="layer-border" />

        {/* 图层3：内阴影 / 凹陷效果 */}
        <div className="layer-inner-shadow" />

        {/* 图层4：主按键主体（最亮的高光面） */}
        <div className="layer-body">
          <span className="key-text">{letter.toUpperCase()}</span>
        </div>
      </div>
    );
  };

  return (
    <ul id="Control_f_game" style={style}>
      <li className="Control_s_game controls-row">
        {/* WASD 区域：保证 W 永远在 S 正上方 */}
        <div className="wasd-stack">
          <div className="wasd-row w-row">{renderKey("w")}</div>
          <div className="wasd-row asd-row">
            {renderKey("a")}
            {renderKey("s")}
            {renderKey("d")}
          </div>
        </div>

        {/* SPACE 区域：与 WASD 分组，避免把 W 中心拉偏 */}
        {enableSpaceJump && (
          <div
            className={`game-key-wrapper ${keyPressed.space ? "active" : ""}`}
            onMouseDown={() => handlePress("space")}
            onMouseUp={() => handleRelease("space")}
            onMouseLeave={() => handleRelease("space")}
            style={{ marginLeft: "12px", minWidth: 120, width: 120 }}
          >
            <div className="layer-glow" />
            <div className="layer-border" />
            <div className="layer-inner-shadow" />
            <div className="layer-body">
              <span className="key-text">SPACE</span>
            </div>
          </div>
        )}
      </li>
    </ul>
  );
}
