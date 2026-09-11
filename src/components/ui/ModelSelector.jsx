import { useEffect, useId, useRef, useState } from "react";
import { VEHICLES } from "../../config/vehicles";
import "./ModelSelector.css";

const PREVIEWS = {
  "xiaomi su7-action3": { image: "/image/su7_select_normal.png", subtitle: "优雅与驾趣" },
  su7U2: { image: "/image/su7U_select_normal.png", subtitle: "极致性能" },
  "xiaomi-yu7": { image: "/image/yu7_select.png", subtitle: "从容探索" },
};

function ModelSelector({ currentModel, setCurrentModel, isGameMode = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelId = useId();
  const currentVehicle = VEHICLES.find((vehicle) => vehicle.id === currentModel);

  useEffect(() => {
    if (!isOpen) return;
    const dismissOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    const dismissEscape = (event) => {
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

  const stopGameKeys = (event) => {
    if ([" ", "w", "a", "s", "d"].includes(event.key.toLowerCase())) event.stopPropagation();
  };

  return (
    <div
      ref={rootRef}
      className={`model-selector${isOpen ? " is-open" : ""}${isGameMode ? " model-selector--game" : ""}`}
      onKeyDown={stopGameKeys}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="model-selector__trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="m5 10 2-5h10l2 5M4 10h16v8H4zM7 18v2m10-2v2M7 13h2m6 0h2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>其他车型</span>
        <svg className="model-selector__chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <section id={panelId} className="model-selector__panel" aria-label="选择其他车型">
          <header className="model-selector__heading">
            <div><span className="model-selector__eyebrow">XIAOMI GARAGE</span><h2>探索其他车型</h2></div>
            <span className="model-selector__count">{String(VEHICLES.length - 1).padStart(2, "0")} 款可选</span>
          </header>
          <ul className="model-selector__grid">
            {VEHICLES.filter((vehicle) => vehicle.id !== currentModel).map((vehicle) => (
              <li key={vehicle.id}>
                <button
                  type="button"
                  className="model-selector__card"
                  data-model={vehicle.id}
                  aria-label={`选择${vehicle.label}`}
                  onClick={() => {
                    setIsOpen(false);
                    triggerRef.current?.focus();
                    setCurrentModel?.(vehicle.id);
                  }}
                >
                  <div className="model-selector__image"><img src={PREVIEWS[vehicle.id].image} alt={vehicle.label} /></div>
                  <div className="model-selector__details">
                    <div><strong>{vehicle.label.replace("小米 ", "")}</strong><span>{PREVIEWS[vehicle.id].subtitle}</span></div>
                    <span className="model-selector__arrow" aria-hidden="true">↗</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
          <p className="model-selector__current"><i aria-hidden="true" />当前座驾<span>{currentVehicle?.label}</span></p>
        </section>
      )}
    </div>
  );
}

export default ModelSelector;
