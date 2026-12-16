import { useEffect, useRef, type PointerEvent } from "react";
import { useInputStore, type KeyPressedState } from "../state";

type Key = keyof KeyPressedState;
type Action = Key | "brake";
const labels = { a: "左转", d: "右转", w: "前进", s: "倒车", space: "跳跃", brake: "刹车" };

interface ControlProps {
  compact: boolean;
  game: boolean;
  enableSpaceJump: boolean;
}

// Keyboard and fingers can hold the same input. Release only the source that ended.
function useDrivingInput(enableSpaceJump: boolean) {
  const held = useRef(new Map<number | string, Action>());

  function change(source: number | string, action?: Action) {
    if (action) held.current.set(source, action);
    else if (!held.current.delete(source)) return;

    const next = { w: false, a: false, s: false, d: false, space: false };
    for (const input of held.current.values()) {
      // The existing driving model brakes when both pedals are pressed.
      if (input === "brake") next.w = next.s = true;
      else next[input] = true;
    }
    useInputStore.setState({ keys: next });
  }

  useEffect(() => {
    const inputs = held.current;
    const reset = () => {
      inputs.clear();
      useInputStore.getState().resetKeys();
    };
    const keyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target instanceof HTMLElement && event.target.closest("input:not([type=radio]), textarea, [contenteditable=true]")) return;
      const key = event.key.toLowerCase();
      if (key === "w" || key === "a" || key === "s" || key === "d") change(key, key);
      if (enableSpaceJump && key === " " && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        change(key, "space");
      }
    };
    const keyUp = (event: KeyboardEvent) => change(event.key.toLowerCase());
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    window.addEventListener("blur", reset);
    window.addEventListener("pagehide", reset);
    document.addEventListener("visibilitychange", reset);
    const orientation = window.matchMedia("(orientation: portrait)");
    orientation.addEventListener("change", reset);
    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", reset);
      window.removeEventListener("pagehide", reset);
      document.removeEventListener("visibilitychange", reset);
      orientation.removeEventListener("change", reset);
      reset();
    };
  }, [enableSpaceJump]);

  const release = (event: PointerEvent) => change(event.pointerId);
  return (action: Action) => ({
    "aria-label": labels[action],
    onPointerDown(event: PointerEvent<HTMLButtonElement>) {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      change(event.pointerId, action);
    },
    onPointerUp: release,
    onPointerCancel: release,
    onLostPointerCapture: release,
    onContextMenu: (event: React.MouseEvent) => event.preventDefault(),
  });
}

export default function ControlButtons({ compact, game, enableSpaceJump }: ControlProps) {
  const bind = useDrivingInput(enableSpaceJump);
  const keys = useInputStore(state => state.keys);

  if (compact) {
    const brake = keys.w && keys.s;
    const touchKey = (action: Action) => (
      <button type="button" {...bind(action)} data-action={action}
        aria-pressed={action === "brake" ? brake : keys[action] && !(brake && (action === "w" || action === "s"))}>
        {action !== "space" && action !== "brake" && (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 15.5 12 8l7 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {action !== "a" && action !== "d" && labels[action]}
      </button>
    );
    return (
      <div className="touch-drive" role="group" aria-label="驾驶操作">
        <div>{enableSpaceJump && touchKey("space")}{touchKey("a")}{touchKey("d")}</div>
        <div>{game && touchKey("brake")}{touchKey("s")}{touchKey("w")}</div>
      </div>
    );
  }

  const key = (letter: Key) => game ? (
    <button type="button" {...bind(letter)}
      className={`game-key-wrapper ${letter === "space" ? "game-key-wrapper--space" : ""} ${keys[letter] ? "active" : ""}`}>
      <span className="layer-glow" />
      <span className="layer-border" />
      <span className="layer-inner-shadow" />
      <span className="layer-body"><span className="key-text">{letter.toUpperCase()}</span></span>
    </button>
  ) : (
    <button type="button" {...bind(letter)} id={`${letter.toUpperCase()}_Control`}
      className={`Direction_Control ${keys[letter] ? "button-active" : ""}`}>
      {letter.toUpperCase()}
    </button>
  );
  return game ? (
    <div id="Control_f_game">
      <div className="Control_s_game controls-row">
        <div className="wasd-stack">
          <div className="wasd-row w-row">{key("w")}</div>
          <div className="wasd-row asd-row">{key("a")}{key("s")}{key("d")}</div>
        </div>
        {enableSpaceJump && key("space")}
      </div>
    </div>
  ) : (
    <div id="Control_f">
      <div className="Control_s">{key("w")}</div>
      <div className="Control_s">{key("a")}{key("s")}{key("d")}</div>
    </div>
  );
}
