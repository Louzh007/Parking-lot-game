import { useEffect } from "react";
import { useInputStore } from "../state";

export default function ControlButtons({ keyPressed: propKeyPressed = undefined, onKeyChange = undefined, style }) {
  const storeKeys = useInputStore((state) => state.keys);
  const setStoreKey = useInputStore((state) => state.setKey);
  const resetStoreKeys = useInputStore((state) => state.resetKeys);

  const keyPressed = propKeyPressed ?? storeKeys;
  const updateKey = onKeyChange ?? setStoreKey;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (key === "w" || key === "a" || key === "s" || key === "d") {
        updateKey(key, true);
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (key === "w" || key === "a" || key === "s" || key === "d") {
        updateKey(key, false);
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
  }, [updateKey, onKeyChange, resetStoreKeys]);

  const handlePress = (key) => updateKey(key, true);
  const handleRelease = (key) => updateKey(key, false);

  return (
    <ul id="Control_f" style={style}>
      <li className="Control_s">
        <button
          className={`Direction_Control ${keyPressed.w ? "button-active" : ""}`}
          id="W_Control"
          onMouseDown={() => handlePress("w")}
          onMouseUp={() => handleRelease("w")}
          onMouseLeave={() => handleRelease("w")}
        >
          W
        </button>
      </li>
      <li className="Control_s">
        <button
          className={`Direction_Control ${keyPressed.a ? "button-active" : ""}`}
          id="A_Control"
          onMouseDown={() => handlePress("a")}
          onMouseUp={() => handleRelease("a")}
          onMouseLeave={() => handleRelease("a")}
        >
          A
        </button>
        <button
          className={`Direction_Control ${keyPressed.s ? "button-active" : ""}`}
          id="S_Control"
          onMouseDown={() => handlePress("s")}
          onMouseUp={() => handleRelease("s")}
          onMouseLeave={() => handleRelease("s")}
        >
          S
        </button>
        <button
          className={`Direction_Control ${keyPressed.d ? "button-active" : ""}`}
          id="D_Control"
          onMouseDown={() => handlePress("d")}
          onMouseUp={() => handleRelease("d")}
          onMouseLeave={() => handleRelease("d")}
        >
          D
        </button>
      </li>
    </ul>
  );
}
