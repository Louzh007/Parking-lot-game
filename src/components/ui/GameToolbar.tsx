import { useEffect, useId, useRef, useState } from "react";
import { VEHICLES } from "../../config/vehicles";
import { VehiclePaintPicker } from "./VehiclePaintPicker";
import { VEHICLE_PREVIEWS } from "./vehiclePreviews";
import "./game-settings.css";

interface GameToolbarProps {
  currentModel: string;
  onSelectModel: (model: string) => void;
  onExit: () => void;
  exitLabel: string;
  onOpenEditor?: () => void;
  cameraMode?: "orbit" | "cockpit";
  onToggleCamera?: () => void;
}

export default function GameToolbar({ currentModel, onSelectModel, onExit, exitLabel, onOpenEditor, cameraMode = "orbit", onToggleCamera }: GameToolbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const dismissOutside = (event: PointerEvent) => {
      if (!settingsRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const dismissEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissEscape);
    };
  }, [isOpen]);

  return (
    <nav className="game-toolbar" aria-label="游戏操作" onKeyDown={(event) => {
      // Space can activate a focused button without also triggering a jump.
      if ([" ", "w", "a", "s", "d"].includes(event.key.toLowerCase())) event.stopPropagation();
    }}>
      <button type="button" className="game-toolbar-button" onClick={onExit} aria-label={exitLabel} title={exitLabel}>
        <img src="/image/arrow-left-s-line.svg" alt="" /><span>返回</span>
      </button>
      <span className="game-toolbar-divider" aria-hidden="true" />
      {onOpenEditor && (
        <>
          <button type="button" className="game-toolbar-button game-toolbar-button--custom" onClick={onOpenEditor} aria-label="自定义地图">
            <img src="/image/parking-box-line.svg" alt="" /><span>自定义</span>
          </button>
          <span className="game-toolbar-divider" aria-hidden="true" />
        </>
      )}
      {onToggleCamera && (
        <>
          <button
            type="button"
            className="game-toolbar-button game-toolbar-button--camera"
            onClick={(event) => {
              onToggleCamera();
              // Return WASD to driving after a pointer click; preserve keyboard navigation.
              if (event.detail > 0) event.currentTarget.blur();
            }}
            aria-label={cameraMode === "cockpit" ? "切换到车外视角（V）" : "切换到车内视角（V）"}
            title={cameraMode === "cockpit" ? "切换到车外视角（V）" : "切换到车内视角（V）"}
            aria-pressed={cameraMode === "cockpit"}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="2.5" />
              <path d="m3.5 9.5 6.1 1.7m10.9-1.7-6.1 1.7M12 14.5V21" />
            </svg>
            <span>{cameraMode === "cockpit" ? "车内视角" : "车外视角"}</span>
            <kbd aria-hidden="true">V</kbd>
          </button>
          <span className="game-toolbar-divider" aria-hidden="true" />
        </>
      )}
      <div className="game-toolbar-settings" ref={settingsRef} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOpen(false);
      }}>
        <button ref={triggerRef} type="button" className="game-toolbar-button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-controls={panelId}>
          <img src="/image/settings-line.svg" alt="" /><span>设置</span>
        </button>
        {isOpen && (
          <section id={panelId} className="game-settings-panel" aria-label="车辆设置">
            <div className="game-settings-section">
              <h2><img src="/image/paint-brush-fill.svg" alt="" />车漆选择</h2>
              <VehiclePaintPicker currentModel={currentModel} compact />
            </div>
            <div className="game-settings-section">
              <h2><img src="/image/MI.svg" alt="" />车型选择</h2>
              <ul className="game-settings-models">
                {VEHICLES.filter((vehicle) => vehicle.id !== currentModel).reverse().map((vehicle) => (
                  <li key={vehicle.id}>
                    <button type="button" aria-label={`选择${vehicle.label}`} onClick={() => {
                      // Keep the panel open so the newly selected car's paint is immediately available.
                      triggerRef.current?.focus();
                      onSelectModel(vehicle.id);
                    }}>
                      <img src={VEHICLE_PREVIEWS[vehicle.id].image} alt={vehicle.label} />
                      {VEHICLE_PREVIEWS[vehicle.id].hoverImage ? (
                        <img className="game-settings-model-hover" src={VEHICLE_PREVIEWS[vehicle.id].hoverImage} alt="" aria-hidden="true" />
                      ) : (
                        <span className="game-settings-model-hover game-settings-model-hover--text" aria-hidden="true">
                          <strong>xiaomi {vehicle.label.replace("小米 ", "")}</strong>
                          <span>立即体验</span>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </nav>
  );
}
