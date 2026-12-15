interface DriveState {
  speed: number;
  game: boolean;
  active: boolean;
  cockpit: boolean;
  rain: boolean;
  model: string;
  w: boolean;
  a: boolean;
  s: boolean;
  d: boolean;
}

// A shared mid component keeps the contact patch centred. The independent sides
// carry tiny changes in surface texture as the left and right tyres roll over it.
function contactTexture(ctx: AudioContext) {
  const rate = ctx.sampleRate;
  const buffer = ctx.createBuffer(2, rate * 6, rate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);
  const decay = Math.exp(-1 / (rate * 0.025));
  let grain = 0;
  for (let i = 0; i < left.length; i++) {
    grain *= decay;
    if (Math.random() < 14 / rate) grain += Math.random() * 0.75;
    const level = 0.84 + Math.min(grain, 0.85);
    const mid = (Math.random() - 0.5) * 1.5;
    left[i] = level * (mid + (Math.random() - 0.5) * 1.3);
    right[i] = level * (mid + (Math.random() - 0.5) * 1.3);
  }
  return buffer;
}

/** All sources stay phase-continuous across shifts, changes of camera and weather. */
export function createPowertrain(ctx: AudioContext, output: AudioNode) {
  const buffer = contactTexture(ctx);
  const sources: AudioScheduledSourceNode[] = [];
  const bus = ctx.createGain();
  bus.gain.value = 0;
  bus.connect(output);

  function texture(offset: number) {
    const node = ctx.createBufferSource();
    node.buffer = buffer;
    node.loop = true;
    node.start(0, offset);
    sources.push(node);
    return node;
  }

  // Don't enqueue identical targets at display refresh rate while cruising.
  function target(param: AudioParam, tau: number) {
    let previous = NaN;
    return (value: number) => {
      if (value === previous) return;
      previous = value;
      param.setTargetAtTime(value, ctx.currentTime, tau);
    };
  }

  function fader(input: AudioNode, tau: number) {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    input.connect(gain).connect(bus);
    return target(gain.gain, tau);
  }

  function band(input: AudioNode, centre: number, q: number, tau = 0.06) {
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = centre;
    filter.Q.value = q;
    input.connect(filter);
    const pitch = target(filter.frequency, 0.045);
    const volume = fader(filter, tau);
    return (hz: number, rms: number) => {
      pitch(hz);
      // Approximate equivalent noise bandwidth. Keeps a sweeping resonance
      // from gaining 3 dB per octave and compensates for the device sample rate.
      volume(rms * Math.sqrt((3 * q * ctx.sampleRate) / (Math.PI * hz)));
    };
  }

  const surface = texture(0);
  const air = texture(1.91);
  const contactRate = target(surface.playbackRate, 0.065);
  const chassis = band(surface, 90, 1.3);
  const tread = band(surface, 360, 0.85);
  const spray = band(surface, 2400, 0.85, 0.095);
  const wind = band(air, 380, 0.63, 0.17);
  const pads = band(air, 1050, 2.5, 0.035);
  const scrub = band(surface, 670, 5.5, 0.085);

  // A low rotor order is felt under the broad gear mesh. Keep the highest
  // orders noisy so there is no sustained whistle at the speed limiter.
  const rotor = ctx.createOscillator();
  rotor.frequency.value = 48;
  rotor.setPeriodicWave(ctx.createPeriodicWave(
    new Float32Array(6), new Float32Array([0, 1, 0.28, 0.07, 0.13, 0.035]),
  ));
  const rpm = target(rotor.frequency, 0.04);
  const torque = fader(rotor, 0.045);
  const mesh = band(air, 175, 4.4);
  const regen = band(air, 220, 6.8, 0.04);
  rotor.start();
  sources.push(rotor);

  const master = target(bus.gain, 0.028);
  let disposed = false;
  function update(state: DriveState) {
    if (disposed) return;
    const { active, speed, game, w, s, a, d, model, cockpit } = state;
    const moving = active && Math.abs(speed) >= 0.006;
    master(moving ? 1 : 0);
    if (!moving) {
      // Reset load while muted. A restart after a high-speed collision should
      // not replay the previous pitch or a burst of wind at walking pace.
      rpm(48);
      torque(0);
      wind(275, 0);
      return;
    }

    const wet = game && state.rain;
    const ultra = model === "su7U2";
    const suv = model === "xiaomi-yu7";
    const v = Math.min(1, Math.abs(speed) / (game ? 0.3 : 0.79));
    const roll = Math.sqrt(v);
    const braking = speed > 0 ? s : w;
    const powered = !braking && (w || s);
    const corner = game && a !== d ? Math.max(0, (v - 0.34) / 0.66) : 0;
    const rate = 0.58 + 0.56 * v;
    const road = Math.sqrt(rate) * roll;

    contactRate(rate);
    chassis((suv ? 68 : 79) + 34 * v, road * (suv ? 0.051 : 0.045));
    tread(260 + 360 * v, road * (wet ? 0.018 : 0.024));
    wind(275 + 200 * v, v * v * (game ? 0.012 : 0.024));
    spray(1450 + 1550 * roll, wet ? road * 0.024 : 0);
    pads(800 + 470 * roll, braking ? 0.012 * roll : 0);
    scrub(530 + 340 * v, corner * road * (wet ? 0.009 : 0.017));

    const hz = (48 + Math.abs(speed) * 315) * (ultra ? 1.09 : suv ? 0.92 : 1);
    const load = powered ? 1 - 0.48 * v : 0.23;
    const drive = roll * (ultra ? 1.18 : suv ? 0.87 : 1);
    rpm(hz);
    torque(drive * load * (cockpit ? 0.025 : 0.021));
    mesh(2.8 * hz, drive * (0.009 + load * 0.013));
    regen(3.6 * hz, powered ? 0 : roll * (braking ? 0.016 : 0.011));
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const node of sources) {
      node.stop();
      node.disconnect();
    }
    bus.disconnect();
  }
  return { update, dispose };
}
