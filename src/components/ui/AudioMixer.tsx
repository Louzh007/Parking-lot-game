import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import {
  RiCarLine, RiEqualizerLine, RiLandscapeLine, RiMusic2Line, RiNotification3Line,
  RiResetLeftLine, RiVolumeMuteLine, RiVolumeUpLine,
} from "react-icons/ri";
import { DEFAULT_AUDIO_SETTINGS, useAudioSettings } from "../../audio/settings";
import "./AudioMixer.css";

const channels = [
  { key: "music", label: "音乐", icon: RiMusic2Line },
  { key: "vehicle", label: "车辆", icon: RiCarLine },
  { key: "environment", label: "环境", icon: RiLandscapeLine },
  { key: "effects", label: "音效", icon: RiNotification3Line },
] as const;

function AudioMuteButton({ blurOnClick = false }: { blurOnClick?: boolean }) {
  const muted = useAudioSettings((settings) => settings.muted);
  return (
    <button type="button" className="audio-mute-button" aria-label="全部静音"
      title={muted ? "取消静音" : "全部静音"} aria-pressed={muted} onClick={(event) => {
        useAudioSettings.setState({ muted: !muted });
        if (blurOnClick && event.detail) event.currentTarget.blur();
      }}>
      {muted ? <RiVolumeMuteLine aria-hidden="true" /> : <RiVolumeUpLine aria-hidden="true" />}
    </button>
  );
}

export function AudioSettingsPanel({ id, embedded = false, scorePicker = true }: { id?: string; embedded?: boolean; scorePicker?: boolean }) {
  const settings = useAudioSettings();
  const { muted, classic } = settings;

  return (
    <section id={id} data-audio-control="" aria-label="声音设置"
      className={`audio-panel audio-controls ${embedded ? "audio-panel--embedded" : "audio-panel--popover"}`}>
      <div className="audio-heading">
        <h2>声音设置</h2>
        {muted && <span>已静音</span>}
        <div className="audio-heading-actions">
          {embedded && <AudioMuteButton />}
          <button type="button" className="audio-reset" onClick={() => useAudioSettings.setState({ ...DEFAULT_AUDIO_SETTINGS, muted })}>
            <RiResetLeftLine aria-hidden="true" />恢复默认
          </button>
        </div>
      </div>
      {channels.map(({ key, label, icon: Icon }) => {
        const value = Math.round(settings[key] * 100);
        return (
          <label className="audio-channel" key={key}>
            <Icon aria-hidden="true" />{label}
            <input type="range" min={0} max={100} value={value} aria-valuetext={`${value}%`}
              style={{ "--volume": `${value}%` } as CSSProperties}
              onChange={(event) => useAudioSettings.setState({ [key]: event.target.valueAsNumber / 100 })} />
            <span aria-hidden="true">{value}%</span>
          </label>
        );
      })}
      {scorePicker && (
        <div className="audio-score" role="group" aria-label="配乐选择">
          <button type="button" aria-pressed={!classic} onClick={() => useAudioSettings.setState({ classic: false })}>原创配乐</button>
          <button type="button" aria-pressed={classic} onClick={() => useAudioSettings.setState({ classic: true })}>经典曲库</button>
        </div>
      )}
    </section>
  );
}

export function AudioMixer() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      } else if (["w", "a", "s", "d"].includes(event.key.toLowerCase())) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={root} data-audio-control="" className="audio-mixer audio-controls" onKeyDown={(event) => {
      if (event.key === " ") event.stopPropagation();
    }}>
      <AudioMuteButton blurOnClick />
      <button type="button" ref={trigger} title="声音设置" aria-label="声音设置"
        aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        <RiEqualizerLine />
      </button>
      {open && <AudioSettingsPanel id={panelId} />}
    </div>
  );
}
