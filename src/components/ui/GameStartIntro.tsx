import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

const MASK_IN_MS = 160;
const SLIDE_IN_MS = 380;
const STAGGER_MS = 40;
const COVERED_MS = SLIDE_IN_MS + STAGGER_MS;
const HOLD_MS = 920;
const SLIDE_OUT_MS = 280;
const MASK_FADE_START_OFFSET = 180;
const MASK_FADE_MS = 320;

const EASE_IN_SMOOTH = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_OUT_SNAP = "cubic-bezier(0.55, 0, 1, 0.45)";

const IMG_LEFT = encodeURI("./image/Start animation - Left.png");
const IMG_RIGHT = encodeURI("./image/Start animation - Right.png");

type IntroPhase = "idle" | "entering" | "shown" | "exiting" | "fading";

const root: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 8000,
  pointerEvents: "auto",
  contain: "strict",
};

const maskBase: CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "rgba(20, 11, 5, 0.88)",
  willChange: "opacity",
};

const stage: CSSProperties = {
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  pointerEvents: "none",
};

const artBase: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center center",
  pointerEvents: "none",
  userSelect: "none",
  willChange: "transform, opacity",
  backfaceVisibility: "hidden",
};

let imagesPreloaded = false;

function preloadIntroImages() {
  if (imagesPreloaded || typeof window === "undefined") return;
  imagesPreloaded = true;
  for (const src of [IMG_LEFT, IMG_RIGHT]) {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    if (typeof img.decode === "function") {
      void img.decode().catch(() => undefined);
    }
  }
}

type Props = {
  active: boolean;
  ready?: boolean;
  /** 左右过场图完全合拢并遮住画面后回调，用于错峰挂载重型 3D 游戏场景 */
  onCovered?: () => void;
  onComplete: () => void;
};

export function GameStartIntro({ active, ready = true, onCovered, onComplete }: Props) {
  const [held, setHeld] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const onCoveredRef = useRef(onCovered);
  const onCompleteRef = useRef(onComplete);
  onCoveredRef.current = onCovered;
  onCompleteRef.current = onComplete;

  // 展厅空闲期静默预加载并解码两张 1080P PNG，避免点击瞬间边解码边滑入掉帧
  useEffect(() => {
    const timer = window.setTimeout(preloadIntroImages, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!active) {
      setPhase("idle");
      setHeld(false);
      return;
    }

    preloadIntroImages();
    setPhase("entering");

    let raf0 = 0;
    let raf1 = 0;
    const timers: number[] = [];

    raf0 = window.requestAnimationFrame(() => {
      raf1 = window.requestAnimationFrame(() => {
        setPhase("shown");

        // 1. 画面合拢停稳后通知外部挂载 3D 物理场景，避开滑入动画抢占主线程
        timers.push(
          window.setTimeout(() => {
            onCoveredRef.current?.();
          }, COVERED_MS),
        );

        timers.push(window.setTimeout(() => setHeld(true), COVERED_MS + HOLD_MS));
      });
    });

    return () => {
      window.cancelAnimationFrame(raf0);
      window.cancelAnimationFrame(raf1);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [active]);

  // 在第一帧完成后再露出关卡，避免慢设备加载期间倒计时已经开始。
  useEffect(() => {
    if (!active || !held || !ready) return;
    setPhase("exiting");
    const fade = window.setTimeout(() => setPhase("fading"), MASK_FADE_START_OFFSET);
    const done = window.setTimeout(() => onCompleteRef.current(),
      MASK_FADE_START_OFFSET + MASK_FADE_MS + 30);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(done);
    };
  }, [active, held, ready]);

  if (!active || phase === "idle") return null;

  const isAtCenter = phase === "shown";
  const isExiting = phase === "exiting" || phase === "fading";
  const maskVisible = phase === "shown" || phase === "exiting";

  const artDuration = isExiting ? SLIDE_OUT_MS : SLIDE_IN_MS;
  const artEasing = isExiting ? EASE_OUT_SNAP : EASE_IN_SMOOTH;
  const artTransition = (delay = 0) =>
    phase === "entering"
      ? "none"
      : `transform ${artDuration}ms ${artEasing} ${delay}ms, opacity ${Math.round(artDuration * 0.85)}ms ease ${delay}ms`;

  const maskStyle: CSSProperties = {
    ...maskBase,
    opacity: maskVisible ? 1 : 0,
    transition:
      phase === "entering"
        ? "none"
        : `opacity ${phase === "fading" ? MASK_FADE_MS : MASK_IN_MS}ms ease-out`,
  };

  const leftArt: CSSProperties = {
    ...artBase,
    transform: isAtCenter
      ? "translate3d(0, 0, 0) scale(1)"
      : "translate3d(-105vw, 24vh, 0) scale(0.92)",
    opacity: isAtCenter ? 1 : 0,
    transition: artTransition(),
  };

  const rightArt: CSSProperties = {
    ...artBase,
    transform: isAtCenter
      ? "translate3d(0, 0, 0) scale(1)"
      : "translate3d(105vw, -24vh, 0) scale(0.92)",
    opacity: isAtCenter ? 1 : 0,
    transition: artTransition(STAGGER_MS),
  };

  return (
    <div style={root} aria-hidden>
      <div style={maskStyle} />
      {held && !ready && (
        <span role="status" style={{ position: "absolute", bottom: "8%", width: "100%",
          textAlign: "center", zIndex: 1, fontSize: 14, color: "#ffe1ba", letterSpacing: 3 }}>
          正在加载停车场…
        </span>
      )}
      <div style={stage}>
        <img
          src={IMG_LEFT}
          alt=""
          draggable={false}
          decoding="async"
          style={leftArt}
        />
        <img
          src={IMG_RIGHT}
          alt=""
          draggable={false}
          decoding="async"
          style={rightArt}
        />
      </div>
    </div>
  );
}
