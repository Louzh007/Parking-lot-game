interface ScoreState {
  enabled: boolean;
  classic: boolean;
  game: boolean;
  track?: string;
  speed: number;
  duck: boolean;
}

const drivingTracks = ["/BGM/beauty%20and%20a%20beat.mp3", "/BGM/F1.mp3", "/BGM/AE86.mp3"];

// Keep the two original stems on one sample clock. Stream only the selected legacy track.
export function createScore(ctx: AudioContext, output: AudioNode) {
  function bus() {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(output);
    let target = 0;
    function fade(value: number, seconds: number) {
      if (target === value) return;
      target = value;
      gain.gain.setTargetAtTime(value, ctx.currentTime, seconds);
    }
    return { gain, fade };
  }
  const horizon = bus();
  const motion = bus();
  const archive = bus();
  const abort = new AbortController();
  const sources: AudioBufferSourceNode[] = [];
  let loading = false;
  let retryAt = 0;
  async function startStems() {
    loading = true;
    try {
      const stems = await Promise.all(["horizon", "motion"].map(async name => {
        const response = await fetch(`/audio/${name}.mp3`, { signal: abort.signal });
        if (!response.ok) throw new Error(response.statusText);
        return ctx.decodeAudioData(await response.arrayBuffer());
      }));
      if (abort.signal.aborted) return;
      const when = ctx.currentTime + .06;
      const end = Math.min(...stems.map(s => s.duration), 60);
      stems.forEach((buffer, index) => {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopEnd = end;
        source.connect(index ? motion.gain : horizon.gain);
        source.start(when);
        sources.push(source);
      });
    } catch {
      // Missing optional music must not interrupt the vehicle or UI buses.
      retryAt = ctx.currentTime + 30;
    } finally { loading = false; }
  }

  const song = new Audio();
  song.preload = "none";
  song.loop = true;
  const player = ctx.createMediaElementSource(song);
  player.connect(archive.gain);
  let pending = "";
  let playing = "";
  let swapAt = 0;
  let lastMove = -100;
  let index = Math.floor(Math.random() * drivingTracks.length);

  function update(state: ScoreState) {
    const now = ctx.currentTime;
    const original = state.enabled && !state.classic;
    if (original && !sources.length && !loading && now >= retryAt) void startStems();
    const level = state.duck ? .3 : 1;
    const tau = state.duck ? .052 : .32;
    horizon.fade(original ? level * (state.game ? .62 : .83) : 0, tau);
    const drive = Math.min(1, Math.abs(state.speed) / (state.game ? .17 : .45));
    motion.fade(original ? level * (state.game ? .14 + drive*.65 : drive*.8) : 0, tau);
    if (!state.game && drive > .045) {
      if (now - lastMove > 15) index = (index+1) % drivingTracks.length;
      lastMove = now;
    }
    const showroom = now - lastMove < 3 ? drivingTracks[index] : "/BGM/dipingxian6.mp3";
    const requested = state.enabled && state.classic
      ? (state.game ? state.track || "/BGM/TokyoDrift.mp3" : showroom) : "";
    if (pending !== requested) {
      pending = requested;
      swapAt = now + (playing ? .25 : 0);
    }
    if (playing !== pending && now >= swapAt) {
      song.pause();
      playing = pending;
      if (playing) {
        song.src = playing;
        void song.play().catch(() => {
          if (song.paused) { playing = ""; swapAt = ctx.currentTime + 5; }
        });
      }
    }
    const audible = playing && playing === pending;
    archive.fade(audible ? .36 * level : 0, audible ? tau : .04);
  }

  // Suspending Web Audio alone does not pause an HTML media element.
  const visibility = () => {
    if (document.hidden) song.pause();
    else if (playing && playing === pending) void song.play().catch(() => { playing = ""; });
  };
  document.addEventListener("visibilitychange", visibility);
  function dispose() {
    document.removeEventListener("visibilitychange", visibility);
    abort.abort();
    sources.forEach(source => source.stop());
    song.pause();
    song.removeAttribute("src");
    song.load();
    player.disconnect();
  }
  return { update, dispose };
}
