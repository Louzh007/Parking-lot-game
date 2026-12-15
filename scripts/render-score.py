"""After Rain • 96 BPM. Rebuild the synchronized stems with numpy, scipy and imageio-ffmpeg."""
from pathlib import Path
from subprocess import run
import imageio_ffmpeg
import numpy as np
from scipy import signal

RATE = 44100
BEAT = 60 / 96
SIZE = 60 * RATE
OUT = Path(__file__).resolve().parents[1] / "public" / "audio"
OUT.mkdir(exist_ok=True)
rng = np.random.default_rng(712)
keys, pulse = [np.zeros((2, SIZE)) for _ in range(2)]
tau = 2 * np.pi


def time(seconds):
    return np.arange(round(seconds * RATE)) / RATE


def play(track, beat, wave, pan=0):
    # Fold release tails back into the head of each loop.
    i = round(beat * BEAT * RATE) % SIZE
    count = min(len(wave), SIZE - i)
    for lane, amount in zip(track, (1 - pan, 1 + pan)):
        lane[i:i+count] += wave[:count] * np.sqrt(amount)
        lane[:len(wave)-count] += wave[count:] * np.sqrt(amount)


def note(track, beat, midi, level, length, voice, pan=0):
    t = time(length)
    phase = tau * 440 * 2 ** ((midi - 69) / 12) * t
    if voice == "pad":
        attack = .38
        w = sum(np.sin(phase * k * (1 + pan * .003)) / k**1.9 for k in range(1, 6))
        w = (w + .6 * np.sin(phase * .997)) * (.88 + .12 * np.sin(t * 4.8))
    elif voice == "bass":
        attack = .018
        w = np.tanh(1.3 * np.sin(phase) + .28 * np.sin(phase * 2) + .13 * np.sin(phase * 3))
    else:
        attack = .009
        w = np.sin(phase + .78 * np.sin(phase * 2.003) * np.exp(-t * 8))
        w += .23 * np.sin(phase * 2.001) * np.exp(-t * 1.8)
        w += .12 * np.sin(phase * 5.014) * np.exp(-t * 15)
    env = (1 - np.exp(-t / attack)) * np.exp(-t / length * (1.25 if voice != "keys" else 4))
    play(track, beat, level * w * env * np.minimum(1, (length-t)/min(.18, length/4)), pan)


def noise(duration, lo, hi):
    t = time(duration)
    filt = signal.butter(2, (lo, hi), fs=RATE, btype="bandpass", output="sos")
    w = signal.sosfilt(filt, rng.normal(size=len(t)))
    return w / np.std(w) * np.exp(-t * 6 / duration)


# D major, four-bar phrases with a contrasting middle eight.
chords = [
    (31, 50, 54, 57, 59), (35, 50, 54, 57, 61), (38, 49, 52, 54, 57),
    (33, 49, 52, 59, 62), (28, 50, 54, 55, 59), (30, 49, 52, 57, 61),
    (31, 50, 54, 59, 62), (33, 52, 55, 59, 61),
]
sequence = [0, 1, 2, 3, 0, 5, 4, 3, 1, 5, 6, 2, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 3]
# Short picked motifs with breathing space between answers.
motifs = [
    [(0.5, 69), (1.5, 71), (2.25, 66)], [(2, 64), (2.75, 66)],
    [(0, 69), (1.5, 64), (3, 61)], [], [(1, 62), (1.75, 66), (2.5, 71)],
    [(1, 69), (2.5, 64)], [(0.5, 66), (1.5, 62)], [(3.5, 64)],
]
for bar, idx in enumerate(sequence):
    b = bar * 4
    root, *upper = chords[idx]
    for j, pitch in enumerate(upper):
        pan = [-.44, .32, .5, -.25][j]
        note(keys, b + j*.028, pitch, .064, 2.95, "keys", pan)
        note(keys, b - .23, pitch, .044, 3.22, "pad", pan)
    note(keys, b, root+12, .09, 2.55, "keys")
    for onset, pitch in motifs[(bar + (4 if 8 <= bar < 16 else 0)) % 8]:
        note(keys, b + onset, pitch + (12 if 8 <= bar < 16 else 0), .077, 1.9, "keys", .12)
    for beat, pitch, length in [(0, root, 1.18), (2.5, root, .56), (3.5, root+12, .29)]:
        note(pulse, b + beat, pitch, .128, length, "bass")
    for beat in ([0, 1.75, 2.5] if bar % 2 else [0, 2.5]):
        t = time(.53)
        w = np.sin(tau * (50*t + 2.25*(1-np.exp(-t*46)))) * np.exp(-t*11)
        play(pulse, b+beat, .37*w)
        play(pulse, b+beat, .03*noise(.07, 400, 3200))
    for beat in [1.02, 3.02]:
        t = time(.32)
        rim = np.sin(189*tau*t) * np.exp(-t*22)
        play(pulse, b+beat, .085*rim + .044*noise(.32, 650, 4100))
        play(pulse, b+beat+.017, .026*noise(.15, 1300, 5100), .38)
    for j in range(8):
        play(pulse, b+j/2 + (j%2)*.022, (.009 + .014*(j%2))*noise(.133, 6100, 10500), .36*(-1)**j)
        if bar%4 != 3 and j in [1, 3, 4, 7]:
            note(pulse, b+j/2, upper[(j+bar)%4]+12, .04, .49, "keys", (-1)**j*.54)


def space(track, wet):
    dry = track.copy()
    for i in [0, 1]:
        t = time(2.8)
        ir = noise(2.8, 220, 5400)
        ir[:970] = 0
        ir /= np.linalg.norm(ir)
        tail = signal.fftconvolve(dry[i], ir)
        track[i] += wet * tail[:SIZE]
        track[i, :len(ir)-1] += wet * tail[SIZE:]
        track[i] += wet * np.roll(dry[1-i], round(RATE*BEAT*(.75 + i*.5)))


for name, part, wet, rms in [("horizon", keys, .19, .108), ("motion", pulse, .085, .092)]:
    space(part, wet)
    part *= rms / np.sqrt(np.mean(part**2))
    part = .88 * np.tanh(part / .88)
    run([imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-y", "-f", "f32le",
         "-ar", str(RATE), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "128k",
         str(OUT / (name + ".mp3"))], input=part.T.astype("<f4").tobytes(), check=True)
