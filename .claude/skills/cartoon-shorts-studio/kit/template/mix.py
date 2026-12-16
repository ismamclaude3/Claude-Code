#!/usr/bin/env python3
"""Level-locked mix: python3 mix.py voice.mp3 music.wav sfx.wav  -> mix_raw.wav
Music bed = exactly 50 % of the voice's gated RMS (-6.0 dB). SFX = at most 50 % of the voice gated RMS (-6 dB) with
peaks capped at 0.7 x the voice peak. The voice is untouched. No ducking, no compression."""
import sys, subprocess, wave, numpy as np
SR = 48000
def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
def gated_rms(x, win=0.4, gate_db=-40):
    n = int(win * SR); k = len(x) // n
    if k == 0: return float(np.sqrt(np.mean(x ** 2)) + 1e-12)
    blocks = x[: k * n].reshape(k, n); r = np.sqrt(np.mean(blocks ** 2, axis=1)) + 1e-12
    db = 20 * np.log10(r); top = db.max()
    keep = r[(db > gate_db) & (db > top - 30)]
    return float(np.sqrt(np.mean(keep ** 2)))
db = lambda x: 20 * np.log10(max(x, 1e-12))
v, m, s = (load(p) for p in sys.argv[1:4])
N = max(len(v), len(m), len(s))
pad = lambda x: np.pad(x, (0, N - len(x)))
v, m, s = pad(v), pad(m), pad(s)
rv, vpk = gated_rms(v), float(np.abs(v).max())
gm = 0.5 * rv / gated_rms(m); m *= gm
gs = 0.5 * rv / gated_rms(s); gs = min(gs, 0.7 * vpk / max(float(np.abs(s).max()), 1e-9)); s *= gs
mix = v + m + s
print(f"voice gated RMS {db(rv):6.2f} dBFS  peak {db(vpk):6.2f}")
print(f"music gated RMS {db(gated_rms(m)):6.2f} dBFS  -> {db(gated_rms(m)) - db(rv):+.2f} dB vs voice")
print(f"sfx   gated RMS {db(gated_rms(s)):6.2f} dBFS  -> {db(gated_rms(s)) - db(rv):+.2f} dB vs voice, sfx peak {db(float(np.abs(s).max())) - db(vpk):+.2f} dB vs voice peak")
pk = float(np.abs(mix).max())
if pk > 0.999: mix *= 0.999 / pk; print(f"linear trim {db(0.999 / pk):+.2f} dB (whole mix, ratios unchanged)")
fade = int(0.04 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
with wave.open("mix_raw.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("mix_raw.wav", N / SR)
