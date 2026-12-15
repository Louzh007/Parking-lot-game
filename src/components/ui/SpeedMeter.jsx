import { useEffect, useRef } from "react";
import { runtimeVehicleState } from "../state";

const SpeedMeter = ({
  wheelSpeed: propWheelSpeed = undefined,
  wheelSpeedRef,
  maxWheelSpeed = 0.79,
  maxDisplaySpeed = 120,
  style,
}) => {
  // 雪碧图帧数据用 ref 存储，避免加载/切帧触发 React 重渲染
  const frameData1Ref = useRef([]);
  const frameData2Ref = useRef([]);
  const isDataLoadedRef = useRef(false);

  const isMaxSpeedReachedRef = useRef(false);
  const speedAnimation2FrameRef = useRef(0);
  const lastFrame1IndexRef = useRef(-1);
  const lastFrame2StepAtRef = useRef(0);

  const propWheelSpeedRef = useRef(propWheelSpeed);
  propWheelSpeedRef.current = propWheelSpeed;

  const element1Ref = useRef(null);
  const element2Ref = useRef(null);

  // 1. 加载雪碧图 JSON 配置数据
  useEffect(() => {
    let cancelled = false;

    const loadFrameData = async () => {
      try {
        const [data1Response, data2Response] = await Promise.all([
          fetch("textures/speedanimation1.json"),
          fetch("textures/speedanimation2.json"),
        ]);

        const data1 = await data1Response.json();
        const data2 = await data2Response.json();
        if (cancelled) return;

        frameData1Ref.current = Object.values(data1.frames);
        frameData2Ref.current = Object.values(data2.frames);
        isDataLoadedRef.current = true;
      } catch (error) {
        console.error("加载雪碧图数据失败:", error);
      }
    };

    loadFrameData();
    return () => {
      cancelled = true;
    };
  }, []);

  // 2. 用单个 RAF 循环直接驱动 DOM，消除频繁 setInterval 重建与 React 重渲染
  useEffect(() => {
    const applyFrameStyle = (element, frameData) => {
      if (!element || !frameData) return;
      const { frame, spriteSourceSize } = frameData;
      element.style.backgroundPosition = `-${frame.x}px -${frame.y}px`;
      element.style.width = `${frame.w}px`;
      element.style.height = `${frame.h}px`;
      element.style.left = `${spriteSourceSize.x}px`;
      element.style.top = `${spriteSourceSize.y}px`;
    };

    let rafId = 0;

    const tick = (now) => {
      if (isDataLoadedRef.current) {
        const frameData1 = frameData1Ref.current;
        const frameData2 = frameData2Ref.current;

        if (frameData1.length > 0 && frameData2.length > 0) {
          const currentWheelSpeed =
            propWheelSpeedRef.current ??
            wheelSpeedRef?.current ??
            runtimeVehicleState.wheelSpeed;

          const speedKmh = Math.min(
            (Math.abs(currentWheelSpeed) / maxWheelSpeed) * maxDisplaySpeed,
            maxDisplaySpeed,
          );

          if (speedKmh >= maxDisplaySpeed && !isMaxSpeedReachedRef.current) {
            isMaxSpeedReachedRef.current = true;
            if (element1Ref.current) element1Ref.current.style.display = "none";
            if (element2Ref.current) element2Ref.current.style.display = "block";
            lastFrame1IndexRef.current = -1;
          } else if (speedKmh < maxDisplaySpeed && isMaxSpeedReachedRef.current) {
            isMaxSpeedReachedRef.current = false;
            if (element1Ref.current) element1Ref.current.style.display = "block";
            if (element2Ref.current) element2Ref.current.style.display = "none";
          }

          if (!isMaxSpeedReachedRef.current) {
            const frameIndex = Math.min(
              Math.floor((speedKmh / maxDisplaySpeed) * frameData1.length),
              frameData1.length - 1,
            );
            if (frameIndex !== lastFrame1IndexRef.current) {
              lastFrame1IndexRef.current = frameIndex;
              applyFrameStyle(element1Ref.current, frameData1[frameIndex]);
            }
          } else if (now - lastFrame2StepAtRef.current >= 16.7) {
            lastFrame2StepAtRef.current = now;
            const nextIndex = (speedAnimation2FrameRef.current + 1) % frameData2.length;
            speedAnimation2FrameRef.current = nextIndex;
            applyFrameStyle(element2Ref.current, frameData2[nextIndex]);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [maxDisplaySpeed, maxWheelSpeed, wheelSpeedRef]);

  return (
    <div
      id="speedanimation"
      style={{
        position: "fixed",
        right: "8%",
        bottom: "-10px",
        width: "200px",
        height: "200px",
        zIndex: 1003,
        ...style,
      }}
    >
      {/* 第一个雪碧图：正常速度0-120km/h */}
      <div
        ref={element1Ref}
        id="speedanimation1"
        style={{
          position: "absolute",
          background: "url(./image/speedanimation1.png) no-repeat",
          backgroundSize: "auto",
          display: "block",
        }}
      />

      {/* 第二个雪碧图：极速状态循环动画 */}
      <div
        ref={element2Ref}
        id="speedanimation2"
        style={{
          position: "absolute",
          background: "url(./image/speedanimation2.png) no-repeat",
          backgroundSize: "auto",
          display: "none",
        }}
      />
    </div>
  );
};

export default SpeedMeter;
