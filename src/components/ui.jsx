import { AudioMixer } from "./ui/AudioMixer";
import { CAMERAS, useApp } from "./state";

import { VehiclePaintPicker } from "./ui/VehiclePaintPicker";

export function UI({
  currentModel = "xiaomi su7-action3",
  compact = false,
  showCameraControls = true,
  isGameMode = false,
}) {
  const currentCamera = useApp((state) => state.currentCamera);

  // 从全局状态获取提示框信息
  const { tip } = useApp();

  // 根据提示类型返回对应的文本
  const getTipText = (type) => {
    switch (type) {
      case "doorOpen":
        return "打开车门";
      case "doorClose":
        return "关闭车门";
      case "weiyiOpen":
        return "打开尾翼";
      case "weiyiClose":
        return "关闭尾翼";
      default:
        return "";
    }
  };

  return (
    <>
      {showCameraControls && (
        <div
          className="showroom-cameras"
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            zIndex: 1000,
            padding: "1rem 2rem",
            boxSizing: "border-box",
            maxWidth: "700px",
            pointerEvents: "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "0.6rem",
              marginTop: "1rem",
            }}
          >
            {CAMERAS.map((text, i) => {
              const isActive = currentCamera === i;
              return (
                <button
                  key={i}
                  aria-pressed={isActive}
                  style={{
                    padding: "0.5rem 0.5rem",
                    minWidth: "4.5rem",
                    cursor: "pointer",
                    pointerEvents: "all",
                    borderRadius: "10px",
                    border: isActive
                      ? "3px solid #FFF"
                      : "3px solid transparent",
                    background: isActive
                      ? "linear-gradient(180deg, #E8E8E8 0%, #FEFEFE 100%)"
                      : "#555",
                    color: isActive ? "#000" : "#fff",
                    boxShadow: isActive
                      ? "0 2.698px 2.923px -1.349px rgba(0, 0, 0, 0.25)"
                      : "none",
                    transition:
                      "background 0.3s, color 0.3s, box-shadow 0.3s, border-color 0.3s",
                  }}
                  onClick={() =>
                    useApp.setState({
                      currentCamera: i,
                    })
                  }
                >
                  {compact ? ["侧面", "特写", "左侧", "正面", "俯视"][i] : text}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 鼠标悬停车门车尾翼提示框 */}
      <div>
        {/* 提示框：根据全局状态动态渲染 */}
        <div
          className="door-tip"
          style={{
            display: tip.visible ? "block" : "none",
            left: `${tip.position.x}px`,
            top: `${tip.position.y}px`,
          }}
        >
          {getTipText(tip.type)}
        </div>
      </div>

      {!isGameMode && (
        <footer className="showroom-finish-controls">
          <VehiclePaintPicker currentModel={currentModel} />
          <AudioMixer />
        </footer>
      )}
    </>
  );
}
