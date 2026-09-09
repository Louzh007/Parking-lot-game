import { VEHICLES } from "../../config/vehicles";

function ModelSelector({ currentModel, setCurrentModel, style }) {
  return (
    <ul className="modelselect_f" style={style} aria-label="选择车型">
      {VEHICLES.map((vehicle) => (
        <li
          key={vehicle.id}
          className={`modelselect_s${currentModel === vehicle.id ? " active" : ""}`}
        >
          <button
            type="button"
            data-model={vehicle.id}
            aria-label={`选择${vehicle.label}`}
            title={vehicle.label}
            onClick={() => setCurrentModel?.(vehicle.id)}
          >
            <div className={vehicle.selectorClass} aria-hidden="true">
              {vehicle.id === "xiaomi-yu7" && (
                <><span>XIAOMI</span><strong>YU7</strong></>
              )}
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ModelSelector;
