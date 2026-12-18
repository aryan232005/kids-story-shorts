# python3 scripts/make-intro-audio.py  ->  public/intro/intro-music.wav
# The channel intro's sound: a voice ("Watermelon Kids! Stories for kids! Let's have fun and learn!") over a short, happy 120 bpm jingle (marimba melody, bass, claps) with sound effects
# synced to the picture in src/brand/Intro.tsx (roll-in whoosh, boing landing, sign thud, letter pops, sparkle).
# Pure synthesis (numpy), so it is 100% original and the same every time. Keep the times in sync with Intro.tsx.
import numpy as np, soundfile as sf, os

SR = 48000
DUR = 7.0
N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)

def add(t0, sig, gain=1.0, pan=0.0):
    a = int(t0 * SR)
    if a >= N: return
    sig = sig[: N - a]
    L[a:a + len(sig)] += sig * gain * (1 - pan)
    R[a:a + len(sig)] += sig * gain * (1 + pan)

def tt(d): return np.arange(int(d * SR)) / SR

def marimba(m, d=0.45):
    t = tt(d); f = hz(m)
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 30)) * np.exp(-t * 9) * np.minimum(1, t / 0.003)

def bell(m, d=1.2):
    t = tt(d); f = hz(m)
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 4)) * np.exp(-t * 3.5) * np.minimum(1, t / 0.002)

def bass(m, d):
    t = tt(d); f = hz(m)
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 3) * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.02)

def pad(ms, d):
    t = tt(d); s = np.zeros_like(t)
    for m in ms:
        f = hz(m)
        for h in (1, 2, 3): s += np.sin(2 * np.pi * f * h * t * (1 + 0.0015 * h)) / (h * h)
    return s * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.5)

def clap(d=0.18):
    t = tt(d); n = rng.uniform(-1, 1, len(t))
    env = np.exp(-t * 35) + 0.6 * np.exp(-np.maximum(0, t - 0.012) * 35) * (t > 0.012)
    return np.convolve(n, np.ones(6) / 6, "same") * env

def kick(d=0.3):
    t = tt(d)
    return np.sin(2 * np.pi * (50 * t + 110 * (1 - np.exp(-t * 28)) / 28)) * np.exp(-t * 10)

def whoosh(d, up=True):
    t = tt(d); n = rng.uniform(-1, 1, len(t)); out = np.zeros_like(t); y = 0.0
    for i in range(len(t)):  # sweeping one-pole lowpass
        k = (t[i] / d) if up else 1 - t[i] / d
        a = 0.02 + 0.5 * k
        y += a * (n[i] - y); out[i] = y
    return out * np.sin(np.pi * t / d) ** 2

def boing(d=0.5, f0=320, f1=140):
    t = tt(d); f = f1 + (f0 - f1) * np.exp(-t * 7)
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.06 * np.sin(2 * np.pi * 18 * t))) / SR
    return np.sin(ph) * np.exp(-t * 5) * np.minimum(1, t / 0.004)

def pop(m, d=0.12):
    t = tt(d); f = hz(m) * (1 + 0.6 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28) * np.minimum(1, t / 0.002)

def thud(d=0.35):
    t = tt(d); n = rng.uniform(-1, 1, len(t))
    return (np.sin(2 * np.pi * (70 * t + 60 * (1 - np.exp(-t * 20)) / 20)) * 0.9 + 0.25 * np.convolve(n, np.ones(30) / 30, "same")) * np.exp(-t * 12)

# ---- the jingle: 120 bpm, C major. C (0-2 s) F (2-3) G (3-4) C (4-6) ----
B = 0.5
chords = [(0.0, 2.0, [48, 52, 55]), (2.0, 1.0, [53, 57, 60]), (3.0, 1.0, [55, 59, 62]), (4.0, 1.0, [48, 52, 55, 60]), (5.0, 1.0, [53, 57, 60]), (6.0, 1.0, [48, 52, 55, 60])]
for t0, d, ms in chords:
    add(t0, pad([m + 12 for m in ms], d + 0.4), 0.05)
    add(t0, bass(ms[0] - 12, min(d, 1.0) * 0.95), 0.32)
    if d > 1: add(t0 + 1.0, bass(ms[0] - 12 + (7 if t0 < 4 else 0), 0.95), 0.3)
# melody (beats, midi): bouncy, ends on a bright high C
mel = [(0, 76), (0.5, 79), (1, 84), (1.5, 79), (2, 81), (2.5, 79), (3, 76), (3.5, 79),
       (4, 77), (4.5, 81), (5, 84), (5.5, 81), (6, 79), (6.5, 83), (7, 86), (7.5, 83), (8, 84),
       (9, 79), (9.5, 81), (10, 84), (10.5, 88), (11, 86), (12, 91)]   # little tag under the tagline
for b, m in mel:
    add(b * B, marimba(m, 1.2 if b >= 12 else 0.9 if b == 8 else 0.45), 0.22 if b not in (8, 12) else 0.3, 0.15)
    add(b * B, marimba(m - 12, 0.4), 0.06, -0.2)
for b in range(1, 12):
    add(b * B * 2 - B, clap(), 0.16, 0.1)      # claps on 2 and 4
for b in (0, 2, 4, 6, 8, 10, 12):
    add(b * B, kick(), 0.35)

# ---- sound effects (times match src/brand/Intro.tsx) ----
add(0.02, whoosh(0.6), 0.35)                    # watermelon rolls in
add(0.62, boing(), 0.28)                        # lands with a bounce
add(1.40, whoosh(0.45, up=False), 0.25)         # sign drops
add(1.80, thud(), 0.45)                         # sign lands
for i in range(10):                             # "Watermelon" letters pop
    add(2.0 + i * 0.07, pop(84 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][i]), 0.12, -0.3 + i * 0.06)
for i in range(4):                              # "Kids" letters pop, bigger
    add(2.85 + i * 0.12, pop(88 + [0, 4, 7, 12][i], 0.16), 0.16, -0.2 + i * 0.13)
for i, m in enumerate([96, 100, 103, 108, 103, 108]):   # sparkle when the watermelon peeks up / heart
    add(3.55 + i * 0.06, bell(m, 1.0), 0.05, 0.4 - i * 0.15)

add(3.9, pop(91, 0.16), 0.16, -0.2)             # tagline: "Stories for kids"
add(4.3, pop(96, 0.18), 0.18, 0.2)              # "Let's have fun and learn!"
for i, m in enumerate([100, 103, 108]): add(4.32 + i * 0.05, bell(m, 0.9), 0.04, 0.2)

# master: gentle lowpass, normalize, fade out
mix = np.stack([L, R], 1)
for c in range(2):
    y = 0.0; a = 0.55; col = mix[:, c]
    for i in range(N): y += a * (col[i] - y); col[i] = y
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89

# ---- voice (Kokoro TTS, same engine as the episodes; models/ from DAILY-RUN step 0) ----
# "Watermelon Kids!" as the sign's letters finish, then the tagline as it pops in. Music ducks under the voice.
VOICE, SPEED, PITCH = "af_sky", 1.05, 1.18  # young, bright voice (like Pip): pitched up by resampling, same pace
LINES = [(2.75, "Watermelon Kids!"), (3.95, "Stories for kids! Let's have fun and learn!")]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
mdir = os.environ.get("KOKORO_MODELS", os.path.join(here, "models"))
from kokoro_onnx import Kokoro
k = Kokoro(os.path.join(mdir, "kokoro-v1.0.int8.onnx"), os.path.join(mdir, "voices-v1.0.bin"))
voice = np.zeros(N); duck = np.ones(N)
for t0, text in LINES:
    v, vsr = k.create(text, voice=VOICE, speed=SPEED / PITCH, lang="en-us")
    v = np.asarray(v, dtype=np.float64)
    nz = np.nonzero(np.abs(v) > 0.01)[0]; v = v[nz[0]: nz[-1] + 1] if len(nz) else v   # trim silence
    step = vsr * PITCH / SR                                                        # 24 kHz -> 48 kHz, played PITCH x faster
    v = np.interp(np.arange(int(len(v) / step)) * step, np.arange(len(v)), v)
    a = int(t0 * SR); v = v[: N - a]
    voice[a:a + len(v)] += v / (np.max(np.abs(v)) + 1e-9)
    d0, d1 = max(0, a - int(0.08 * SR)), min(N, a + len(v) + int(0.15 * SR))
    duck[d0:d1] = np.minimum(duck[d0:d1], 0.45)
    print(f"  voice {t0:.2f}-{t0 + len(v) / SR:.2f} s: {text}")
duck = np.convolve(duck, np.ones(int(0.06 * SR)) / int(0.06 * SR), "same")      # smooth the ducking
mix = mix * duck[:, None] + voice[:, None] * 0.8
mix /= max(1.0, np.max(np.abs(mix)) / 0.95)
fade = int(0.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
os.makedirs(os.path.join(os.path.dirname(__file__), "..", "public", "intro"), exist_ok=True)
out = os.path.join(os.path.dirname(__file__), "..", "public", "intro", "intro-music.wav")
sf.write(out, mix.astype(np.float32), SR, subtype="PCM_16")
print("intro music:", os.path.normpath(out), f"{DUR:.1f} s")
