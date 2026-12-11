import { useEffect, useId, useRef, useState } from "react";
import { getVehicleConfig, VEHICLES } from "../../config/vehicles";
import "./ModelSelector.css";
import { VEHICLE_PREVIEWS as PREVIEWS } from "./vehiclePreviews";

const MI_ICON = "./image/MI.svg";

function ModelSelector({ currentModel, setCurrentModel }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelId = useId();

  const currentVehicle = getVehicleConfig(currentModel);
  const currentShortName = currentVehicle.label.replace(/^小米\s*/, "");
  const otherVehicles = VEHICLES.filter((vehicle) => vehicle.id !== currentModel);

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
    if ([" ", "w", "a", "s", "d"].includes(event.key.toLowerCase())) {
      event.stopPropagation();
    }
  };

  return (
    <div
      ref={rootRef}
      className={`model-selector${isOpen ? " is-open" : ""}`}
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
        <img
          className="model-selector__mi"
          src={MI_ICON}
          width="15"
          height="15"
          alt=""
          aria-hidden="true"
        />
        <span>其他车型</span>
        <svg
          className="model-selector__chevron"
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <section
          id={panelId}
          className="model-selector__panel"
          aria-label="选择其他车型"
        >
          <header className="model-selector__heading">
            <h2>选择其他车型</h2>
            <span className="model-selector__current">当前 · {currentShortName}</span>
          </header>

          <ul className="model-selector__list">
            {otherVehicles.map((vehicle) => {
              const preview = PREVIEWS[vehicle.id];
              const shortName = vehicle.label.replace(/^小米\s*/, "");
              return (
                <li key={vehicle.id}>
                  <button
                    type="button"
                    className="model-selector__card"
                    data-model={vehicle.id}
                    aria-label={`切换到${vehicle.label}`}
                    onClick={() => {
                      setIsOpen(false);
                      triggerRef.current?.focus();
                      setCurrentModel?.(vehicle.id);
                    }}
                  >
                    <img
                      className="model-selector__image"
                      src={preview.image}
                      alt={vehicle.label}
                    />
                    {preview.hoverImage ? (
                      <img
                        className="model-selector__hover"
                        src={preview.hoverImage}
                        alt=""
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="model-selector__hover model-selector__hover--text"
                        aria-hidden="true"
                      >
                        <strong>XIAOMI {shortName}</strong>
                        <span>立即体验</span>
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

export default ModelSelector;
