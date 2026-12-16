import { GAME_LEVELS } from "../../config/gameLevels";
import { countLevelStars, type LevelProgressMap } from "../../config/levelProgress";
import { useId } from "react";
import { RiArrowDownSLine, RiHazeLine, RiMoonClearLine, RiRainyLine, RiSunFoggyLine, RiSunLine, RiTimeLine } from "react-icons/ri";
import { getLighting, useDrivingEnvironment } from "../../config/drivingEnvironment";
import { AudioSettingsPanel } from "./AudioMixer";

const PERIODS = ([
  { id: "dawn", label: "清晨", icon: RiSunFoggyLine },
  { id: "day", label: "正午", icon: RiSunLine },
  { id: "dusk", label: "黄昏", icon: RiHazeLine },
  { id: "night", label: "夜晚", icon: RiMoonClearLine },
] as const).map((option) => {
  const { sky, horizon } = getLighting({ period: option.id, rain: false });
  return { ...option, background: `linear-gradient(${sky}, ${horizon} 70%)` };
});

export function DrivingEnvironmentIcon() {
  const { rain, period } = useDrivingEnvironment();
  const Icon = rain ? RiRainyLine : PERIODS.find(({ id }) => id === period)?.icon ?? RiSunLine;
  return <Icon size={17} aria-hidden="true" />;
}

export interface LevelPicker {
  levelIndex: number;
  maxUnlockedLevelIndex: number;
  levelProgress?: LevelProgressMap;
  onSelect: (index: number) => void;
}

export function DrivingEnvironmentPanel({ id, levelPicker }: { id: string; levelPicker?: LevelPicker }) {
  const group = useId();
  const theme = levelPicker ? GAME_LEVELS[levelPicker.levelIndex]?.theme : undefined;
  const fixedWeather = theme === "garage" || theme === "iceland";
  const noRain = theme === "desert";
  const { period, rain, setPeriod, setRain } = useDrivingEnvironment();

  return (
    <section id={id} className="game-settings-panel game-environment-panel" aria-label="驾驶环境">
      {levelPicker && <label className="game-level-choice">
        切换关卡
        <select value={levelPicker.levelIndex} onChange={event => levelPicker.onSelect(Number(event.target.value))}>
          {GAME_LEVELS.map((level, index) => {
            const rec = levelPicker.levelProgress?.[level.id];
            const stars = countLevelStars(rec);
            const starBadge = rec?.passed
              ? ` ✓ ${"★".repeat(stars)}${"☆".repeat(3 - stars)}`
              : "";
            return (
              <option key={level.id} value={index} disabled={index > levelPicker.maxUnlockedLevelIndex}>
                {String(index + 1).padStart(2, "0")} · {level.districtLot ? "旧城区" : level.label}{starBadge}
              </option>
            );
          })}
        </select>
        <RiArrowDownSLine size={18} aria-hidden="true" />
      </label>}
      {!fixedWeather && <>
      <div className="game-settings-section">
        <h2 id={group}><RiTimeLine size={17} aria-hidden="true" />时段</h2>
        <div className="game-periods" role="radiogroup" aria-labelledby={group}>
          {PERIODS.map((option) => (
            <label key={option.id} className="game-period">
              <input
                type="radio"
                name={group}
                value={option.id}
                checked={period === option.id}
                onChange={() => setPeriod(option.id)}
              />
              <svg className={`game-period-sky game-period-sky--${option.id}`} style={{ background: option.background }}
                viewBox="0 0 60 46" aria-hidden="true">
                {option.id === "night" ? (
                  <>
                    <path d="M40 7a7 7 0 1 0 7 9A8 8 0 0 1 40 7" fill="#fff6cf" />
                    <path d="M10 13h2m11-7h1m-5 14h1m11-6h1m20-5h1m-4 15h2" stroke="#fff" />
                  </>
                ) : (
                  <circle cx={option.id === "dawn" ? 19 : 39} cy={option.id === "day" ? 13 : 26} r="6.5" fill="#fffbd9" />
                )}
                <path d="M0 29 9 24 25 32 38 30 52 24 60 28V46H0Z" fill="currentColor" opacity=".48" />
                <path d="M0 31 15 35 24 34 35 37 60 28V46H0Z" fill="currentColor" />
                <path d="M37 36 22 46H39Z" fill="white" opacity=".33" />
              </svg>
              {option.label}
            </label>
          ))}
        </div>
      </div>
      {!noRain && <button type="button" className="game-rain" role="switch" aria-checked={rain} onClick={() => setRain(!rain)}>
        <RiRainyLine size={17} aria-hidden="true" />降雨
        <span aria-hidden="true" />
      </button>}
      </>}
      <AudioSettingsPanel embedded />
    </section>
  );
}
