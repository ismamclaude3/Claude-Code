"""Synthesized stems for "Narayanganj": music.wav + sfx.wav (mono 48 kHz). Levels are set by mix.py."""
import numpy as np, wave
SR = 48000
TOTAL_F = 3407
DUR = TOTAL_F / 30
N = int(DUR * SR)
rng = np.random.default_rng(7)
F = lambda f: f / 30
def env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def lp(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / cutoff) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hp(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / cutoff) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def place(buf, sig, t0, gain=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * gain
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)

midi = lambda m: 440 * 2 ** ((m - 69) / 12)
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def piano(f, dur=0.45, bright=0.55):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum((bright ** k) * np.sin(2 * np.pi * f * (k + 1) * t * (1 + 0.0008 * k)) / (k + 1) for k in range(7))
    return (s * env(n, 0.002, dur * 0.32)).astype(np.float32)
def brass(fs, dur):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in fs:
        ph = 2 * np.pi * f * t + 0.004 * np.sin(2 * np.pi * 5.5 * t)
        s += sum(np.sin((k + 1) * ph) / (k + 1) ** 1.25 for k in range(8))
    a = np.minimum(1, t / 0.06) * np.clip(np.minimum(1, (dur - t) / 0.12), 0, 1)
    return lp((s * a).astype(np.float32), 2200) / len(fs)
def drum(kind):
    if kind == "kick":
        n = int(0.3 * SR); t = np.arange(n) / SR; f = 50 + 90 * np.exp(-t * 32)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)).astype(np.float32)
    if kind == "hat":
        n = int(0.06 * SR); t = np.arange(n) / SR; return hp(noise(0.06) * np.exp(-t * 70), 6000) * 0.5
    n = int(0.16 * SR); t = np.arange(n) / SR
    return hp((rng.standard_normal(n) * np.exp(-t * 30) * 0.6 + np.sin(2 * np.pi * 200 * t) * np.exp(-t * 22) * 0.5).astype(np.float32), 300)
def tone(f, d, dec=8, h=3):
    n = int(d * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * f * (k + 1) * t) / (k + 1) ** 1.5 for k in range(h)) * env(n, 0.002, 1 / dec)).astype(np.float32)
def pop(f=900):
    n = int(0.12 * SR); t = np.arange(n) / SR; fr = f * (1 + 1.5 * np.exp(-t * 60))
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 35)).astype(np.float32)
def whoosh(d=0.5):
    n = int(d * SR); t = np.arange(n) / SR
    return (lp(noise(d), 1400) * np.sin(np.pi * t / d) ** 2 * 0.7).astype(np.float32)
def thunk(f0=90, d=0.3):
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f0 * t * (1 + 0.6 * np.exp(-t * 40))) * np.exp(-t * 14) + lp(noise(d), 1200) * np.exp(-t * 30) * 0.5).astype(np.float32)
def horn():  # "ah-oo-gah"
    d = 0.75; n = int(d * SR); t = np.arange(n) / SR
    f = np.where(t < 0.25, 260 + 300 * t, np.where(t < 0.5, 340 - 120 * (t - 0.25), 300))
    ph = 2 * np.pi * np.cumsum(f) / SR; s = np.sign(np.sin(ph)) * 0.5 + np.sin(2 * ph) * 0.3
    return lp((s * np.minimum(1, t / 0.02) * np.clip((d - t) / 0.05, 0, 1)).astype(np.float32), 2500) * 0.6
def screech(d=0.7, f0=2300):
    n = int(d * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f0 + 200 * np.sin(2 * np.pi * 9 * t)) * t) * 0.4 + hp(lp(noise(d), 6000), 1800) * 0.5
    return (s * np.sin(np.pi * t / d) ** 0.5 * np.exp(-t * 1.2)).astype(np.float32)
def chalk(d=0.35):
    n = int(d * SR); t = np.arange(n) / SR
    return (hp(lp(noise(d), 7000), 2500) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / d) + np.sin(2 * np.pi * 3100 * t) * 0.08 * np.sin(np.pi * t / d)).astype(np.float32)
def ding():
    n = int(1.4 * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(1568, 3), (2349, 4), (3136, 6)]) * 0.35).astype(np.float32)
def engine(d):
    n = int(d * SR); t = np.arange(n) / SR
    pulses = (np.mod(t * 14, 1) < 0.25).astype(np.float32)
    return lp(pulses * (0.6 + 0.4 * rng.random(n).astype(np.float32)), 500) * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.3)
def crowd(d):
    n = int(d * SR); t = np.arange(n) / SR
    return (lp(hp(noise(d), 250), 1800) * (0.5 + 0.2 * np.sin(2 * np.pi * 0.3 * t)) * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.8)).astype(np.float32)
def crickets(d):
    n = int(d * SR); t = np.arange(n) / SR
    chirp = (np.mod(t * 2.3, 1) < 0.18).astype(np.float32) * (np.mod(t * 60, 1) < 0.5)
    return (np.sin(2 * np.pi * 4300 * t) * chirp * 0.25 * np.minimum(1, t / 1) * np.minimum(1, (d - t) / 0.5)).astype(np.float32)
def rumble(d, rise=True):
    n = int(d * SR); t = np.arange(n) / SR
    e = (t / d) ** 1.6 if rise else np.exp(-t / (d * 0.4))
    return (lp(noise(d), 140) * 3 * e).astype(np.float32)
def chug(d, rate0=2.5, rate1=5):
    n = int(d * SR); t = np.arange(n) / SR; rate = rate0 + (rate1 - rate0) * t / d
    ph = np.cumsum(rate) / SR; pulses = np.exp(-np.mod(ph, 1) * 18)
    return (lp(noise(d), 900) * pulses * (t / d) ** 1.2 * 1.4).astype(np.float32)
def whistle(d=1.3):
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in (466, 554, 698):
        s += np.sin(2 * np.pi * f * t + 0.004 * np.sin(2 * np.pi * 6 * t))
    s += lp(noise(d), 3000) * 0.4
    return (s / 3 * np.minimum(1, t / 0.08) * np.clip((d - t) / 0.2, 0, 1)).astype(np.float32)
def sting():
    n = int(2.2 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * 41 * t) * np.exp(-t * 1.4) * 1.2 + lp(noise(2.2), 900) * np.exp(-t * 6) * 0.8
    st = brass([midi(45), midi(48), midi(51)], 1.4); s[: len(st)] += st * 2.0 * np.exp(-np.arange(len(st)) / SR * 2)
    return s.astype(np.float32)
def crash(d=1.0):
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n, np.float32)
    for k in range(10):
        i = int(rng.uniform(0, d * 0.5) * SR); g = thunk(rng.uniform(70, 180), 0.3) * rng.uniform(0.3, 0.9); s[i:i + len(g)] += g[: n - i]
    return s + lp(noise(d), 3000) * np.exp(-t * 4) * 0.3
def paper(d=0.4):
    n = int(d * SR); t = np.arange(n) / SR
    return (hp(noise(d), 1500) * (rng.random(n) < 0.08).astype(np.float32) * 2 + hp(noise(d), 3000) * 0.2 * np.sin(np.pi * t / d)).astype(np.float32)


music = np.zeros(N, np.float32); sfx = np.zeros(N, np.float32)
def pluck(f, dur=0.5, br=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum((br ** k) * np.sin(2 * np.pi * f * (k + 1) * t) / (k + 1) for k in range(6))
    return (s * env(n, 0.002, dur * 0.25)).astype(np.float32)
def bell(f, dur=1.6):
    n = int(dur * SR); t = np.arange(n) / SR
    return (sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for a, r, k in [(1, 1, 2.2), (0.5, 2.76, 4), (0.3, 5.4, 7), (0.2, 8.9, 10)]) * 0.4).astype(np.float32)
def pad(fs, dur, cut=900, a=0.6):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in fs:
        for d in (-0.004, 0, 0.005): s += np.sign(np.sin(2 * np.pi * f * (1 + d) * t)) * 0.3 + np.sin(2 * np.pi * f * (1 + d) * t)
    e = np.minimum(1, t / a) * np.minimum(1, np.maximum(0, (dur - t)) / a)
    return lp((s * e / (3 * len(fs))).astype(np.float32), cut)
def accord(fs, dur):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in fs:
        ph = 2 * np.pi * f * t; s += np.sign(np.sin(ph)) * 0.25 + np.sin(ph + 0.4 * np.sin(2 * np.pi * 5 * t)) * 0.5
    return lp((s * np.minimum(1, t / 0.03) * np.clip((dur - t) / 0.08, 0, 1) / len(fs)).astype(np.float32), 1800)
def section(t0, t1, bpm, prog, style):
    beat = 60 / bpm; bar = 0; tt = t0
    while tt < t1 - 0.05:
        root, ch = prog[bar % len(prog)]
        if style == 'mystery':
            for b in range(4):
                tb = tt + b * beat
                if tb >= t1: break
                place(music, pluck(midi(root - 12), 0.5, 0.35), tb, 0.55 if b % 2 == 0 else 0.3)
                place(music, pluck(midi(ch[(b + bar) % 3] + 12), 0.35, 0.6), tb + beat / 2, 0.28)
                place(music, drum('hat'), tb + beat / 2, 0.18)
                if b == 0: place(music, drum('kick'), tb, 0.35)
            place(music, pad([midi(m) for m in ch], beat * 4), tt, 0.25)
        elif style == 'pulse':
            for b in range(8):
                tb = tt + b * beat / 2
                if tb >= t1: break
                place(music, pluck(midi(root - 12), 0.25, 0.3), tb, 0.45)
                if b % 2 == 0: place(music, drum('kick'), tb, 0.4)
                if b % 4 == 2: place(music, drum('snare'), tb, 0.22)
            place(music, pad([midi(m) for m in ch], beat * 4, 1400), tt, 0.32)
            place(music, bell(midi(ch[bar % 3] + 12), 1.2), tt, 0.12)
        elif style == 'shanty':  # 6/8
            for b in range(6):
                tb = tt + b * beat / 2
                if tb >= t1: break
                if b in (0, 3): place(music, pluck(midi(root - 12), 0.4, 0.4), tb, 0.6); place(music, drum('kick'), tb, 0.3)
                else: place(music, accord([midi(m) for m in ch], beat * 0.4), tb, 0.22)
            mel = [62, 65, 69, 67, 65, 64, 62, 60, 62, 65, 67, 69]
            for k in range(2): place(music, accord([midi(mel[(bar * 2 + k) % 12] + 12)], beat * 1.4), tt + k * beat * 1.5, 0.18)
        elif style == 'elegy':
            place(music, pad([midi(m) for m in ch], beat * 4, 700, 0.9), tt, 0.35)
            for b in range(4): place(music, bell(midi(ch[(b + bar) % 3] + 24), 1.6), tt + b * beat, 0.16)
        bar += 1; tt += beat * 4
# ---------------- sfx ----------------
def waves(d, k=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    sw = 0.55 + 0.45 * np.sin(2 * np.pi * t / 5.5) ** 2
    return (lp(noise(d), 700) * sw * 0.7 + hp(lp(noise(d), 4000), 1500) * sw ** 3 * 0.25) * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4) * k
def gull():
    d = 0.5; n = int(d * SR); t = np.arange(n) / SR; f = 1500 + 900 * np.sin(np.pi * t / d) - 600 * t
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2 * 0.3 + hp(noise(d), 2000) * 0.05).astype(np.float32)
def ping():
    n = int(1.8 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1250 * t) * np.exp(-t * 2.2) * 0.5 + np.sin(2 * np.pi * 1250 * (t - 0.35)) * np.exp(-np.maximum(t - 0.35, 0) * 3) * (t > 0.35) * 0.18).astype(np.float32)
def beep(f=1800, d=0.09): n = int(d * SR); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * f * t)) * 0.25 * np.minimum(1, (d - t) / 0.01)).astype(np.float32)
def glitch(d=0.6):
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * (200 + 1800 * rng.random(n // 800 + 1).repeat(800)[:n]) * t)) * 0.3
    return (s * (rng.random(n // 1200 + 1).repeat(1200)[:n] > 0.35) * np.exp(-t * 3)).astype(np.float32)
def typing(d):
    s = np.zeros(int(d * SR), np.float32); tt = 0
    while tt < d - 0.05: k = thunk(rng.uniform(900, 1600), 0.04) * 0.4; i = int(tt * SR); s[i:i + len(k)] += k[: len(s) - i]; tt += rng.uniform(0.06, 0.14)
    return hp(s, 400)
def rewind(d=1.1):
    n = int(d * SR); t = np.arange(n) / SR; f = 300 + 2600 * (t / d) ** 2
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 + hp(noise(d), 2000) * 0.2 * (t / d)).astype(np.float32) * np.sin(np.pi * t / d)
def splash(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR
    return (hp(lp(noise(d), 5000), 300) * np.exp(-t * 5) * 0.9 + lp(noise(d), 300) * np.exp(-t * 8) * 0.8).astype(np.float32)
def creak(d=0.8):
    n = int(d * SR); t = np.arange(n) / SR; f = 90 + 40 * np.sin(2 * np.pi * 1.3 * t)
    return lp((np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 * np.sin(np.pi * t / d)).astype(np.float32), 1500)
def heart():
    s = np.zeros(int(0.7 * SR), np.float32); a = thunk(48, 0.25); s[:len(a)] += a; s[int(0.22 * SR):int(0.22 * SR) + len(a)] += a * 0.7; return lp(s, 300)
def scratch(d): n = int(d * SR); t = np.arange(n) / SR; return (hp(noise(d), 3000) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) ** 2 * 0.4).astype(np.float32)
def boom(): n = int(2.4 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (38 + 30 * np.exp(-t * 6)) * t) * np.exp(-t * 1.3) + lp(noise(2.4), 400) * np.exp(-t * 3) * 0.7).astype(np.float32)


def wind(d, k=1.0):
    n = int(d * SR); t = np.arange(n) / SR; g = 0.6 + 0.4 * np.sin(2 * np.pi * t / 2.3) * np.sin(2 * np.pi * t / 3.7)
    return (lp(hp(noise(d), 200), 1400) * g * k * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.3)).astype(np.float32)
def honk(d=0.5): n = int(d * SR); t = np.arange(n) / SR; return lp((np.sign(np.sin(2 * np.pi * 420 * t)) + np.sign(np.sin(2 * np.pi * 530 * t))) * 0.2 * np.minimum(1, (d - t) / 0.03), 2500).astype(np.float32)
def hum(d, f0=118, k=1.0):
    n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f0 * t) * 0.5 + np.sign(np.sin(2 * np.pi * f0 * 2 * t)) * 0.12 + lp(noise(d), 300) * 0.2
    return (s * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t)) * k * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.2)).astype(np.float32)
def squelch(d=0.5):
    n = int(d * SR); t = np.arange(n) / SR; f = 180 + 260 * np.exp(-t * 9)
    return (lp(noise(d), 900) * 0.5 * np.exp(-t * 7) + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 * np.exp(-t * 10)).astype(np.float32)
def hiss(d=0.8): n = int(d * SR); t = np.arange(n) / SR; return (hp(noise(d), 4000) * 0.4 * np.minimum(1, t / 0.05) * np.exp(-t * 2.5)).astype(np.float32)
def trainhorn(d=1.2):
    n = int(d * SR); t = np.arange(n) / SR; e = np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.25)
    s = sum(np.sign(np.sin(2 * np.pi * f * t)) * 0.18 + np.sin(2 * np.pi * f * t) * 0.3 for f in (311, 370, 466))
    return (lp(s.astype(np.float32), 2500) * e * 0.6).astype(np.float32)

def click(): n = int(0.03 * SR); return (hp(noise(0.03), 2000) * np.exp(-np.arange(n) / SR * 200) * 0.6).astype(np.float32)
# ---------------- music ----------------
def prop(d, f0=88, k=1.0, rise=0.0, fall=0.0):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + rise * np.minimum(1, t / max(d, 1e-3))) * (1 - fall * np.minimum(1, t / max(d, 1e-3)))
    ph = 2 * np.pi * np.cumsum(f) / SR; s = np.sin(ph) * 0.5 + np.sign(np.sin(ph * 2)) * 0.12 + np.sin(ph * 3) * 0.2
    s = s * (0.75 + 0.25 * np.sin(ph * 0.5)) + lp(noise(d), 600) * 0.35
    return lp((s * k * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.25)).astype(np.float32), 1800)
def crunch(d=0.5):
    n = int(d * SR); t = np.arange(n) / SR
    return (hp(lp(noise(d), 3000), 300) * (rng.random(n) < 0.3).astype(np.float32) * np.exp(-t * 5) * 0.9 + lp(noise(d), 250) * np.exp(-t * 7)).astype(np.float32)
def tick(): n = int(0.05 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 120) * 0.5).astype(np.float32)
def schoolbell(d=1.2):
    n = int(d * SR); t = np.arange(n) / SR; tr = (np.sin(2 * np.pi * 18 * t) > 0).astype(np.float32)
    return (sum(np.sin(2 * np.pi * f * t) for f in (2100, 2900)) * tr * 0.2 * np.minimum(1, (d - t) / 0.1)).astype(np.float32)
def kids(d): n = int(d * SR); t = np.arange(n) / SR; return (lp(hp(noise(d), 700), 3500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 2.1 * t))) * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.4)).astype(np.float32)
def doorcreak(d=0.7): return creak(d) * 0.8
def knock(): s = np.zeros(int(0.5 * SR), np.float32); a = thunk(160, 0.12); [s.__setitem__(slice(int(k * 0.13 * SR), int(k * 0.13 * SR) + len(a)), s[int(k * 0.13 * SR):int(k * 0.13 * SR) + len(a)] + a) for k in range(3)]; return s
def sizzle(d): n = int(d * SR); t = np.arange(n) / SR; return (hp(noise(d), 3000) * (0.6 + 0.4 * rng.random(n)) * 0.3 * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.3)).astype(np.float32)
def bikebell(): n = int(0.8 * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * 2600 * t) + 0.5 * np.sin(2 * np.pi * 3900 * t)) * np.exp(-t * 5) * 0.3).astype(np.float32)
def giggle(d, f0=900, rate=6.5, seed=0):
    n = int(d * SR); t = np.arange(n) / SR; rr = np.random.default_rng(seed); env_ = np.maximum(0, np.sin(2 * np.pi * rate * t + rr.random() * 6)) ** 3 * np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.2)
    car = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.15 * np.sin(2 * np.pi * 1.3 * t))) / SR); s_ = (hp(lp(noise(d), 2400), 500) * 0.5 + car * 0.35) * env_; return lp(s_.astype(np.float32), 3000)
MAJ = [(48, [60, 64, 67]), (53, [65, 69, 72]), (55, [62, 67, 71]), (48, [60, 64, 67])]
WON = [(50, [62, 66, 69]), (47, [59, 62, 66]), (43, [59, 62, 67]), (45, [57, 61, 64])]
MIN = [(45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (40, [55, 59, 64])]
SPC = [(48, [60, 64, 71]), (45, [57, 64, 69]), (41, [57, 60, 64]), (43, [55, 62, 67])]
def bubbles(d, n=10, f0=500, f1=1400):
    s = np.zeros(int(d * SR), np.float32)
    for k in range(n): b = pop(f0 + (f1 - f0) * k / max(1, n - 1)) * 0.5; i = int(k / n * d * SR); s[i:i + len(b)] += b[: len(s) - i]
    return s
def slide(d, f0, f1):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.35 * np.sin(np.pi * t / d)).astype(np.float32)
def roar(d): n = int(d * SR); t = np.arange(n) / SR; return (lp(noise(d), 500) * 1.4 * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.4) + hp(lp(noise(d), 3000), 800) * 0.3 * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.4)).astype(np.float32)
def snore(d):
    n = int(d * SR); t = np.arange(n) / SR; ph = np.mod(t / 2.6, 1); e = np.where(ph < 0.45, np.sin(np.pi * ph / 0.45), 0) ** 2
    return (lp(noise(d), 380) * e * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 34 * t))) * 0.8).astype(np.float32)
def alarm(d):
    s = np.zeros(int(d * SR), np.float32); tt = 0
    while tt < d - 0.1:
        for q in range(4): b = beep(2200, 0.07); i = int((tt + q * 0.11) * SR); s[i:i + len(b)] += b[: len(s) - i]
        tt += 0.8
    return s
def birds(d):
    s = np.zeros(int(d * SR), np.float32); tt = 0.2
    while tt < d - 0.4: n = int(0.18 * SR); t = np.arange(n) / SR; f = 3000 + 1500 * np.sin(np.pi * t / 0.18) + rng.uniform(-400, 400); b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.18) ** 2 * 0.25; i = int(tt * SR); s[i:i + n] += b[: len(s) - i]; tt += rng.uniform(0.3, 1.1)
    return s
def boing(): n = int(0.6 * SR); t = np.arange(n) / SR; f = 220 * (1 + 0.5 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) * 0.6).astype(np.float32)
def rustle(d=0.5, seed=0):
    r = np.random.default_rng(seed); n = int(d * SR); t = np.arange(n) / SR; e = np.zeros(n)
    for k in range(9): c = r.random() * d * 0.85; e += np.exp(-((t - c) / (0.02 + 0.03 * r.random())) ** 2) * (0.4 + 0.6 * r.random())
    return (hp(lp(noise(d), 7000), 1500) * e * 0.9).astype(np.float32)
def clink(f0=2600): n = int(0.25 * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * f0 * t) + 0.6 * np.sin(2 * np.pi * f0 * 1.51 * t) + 0.3 * np.sin(2 * np.pi * f0 * 2.4 * t)) * np.exp(-t * 18) * 0.35).astype(np.float32)
def tramding(): n = int(1.2 * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * 1320 * t) + 0.5 * np.sin(2 * np.pi * 1980 * t)) * np.exp(-t * 4) * 0.35 + np.concatenate([np.zeros(int(0.25 * SR)), ((np.sin(2 * np.pi * 1320 * t) + 0.5 * np.sin(2 * np.pi * 1980 * t)) * np.exp(-t * 4) * 0.3)[: n - int(0.25 * SR)]])).astype(np.float32)
# ---------------- music ----------------
section(0, F(358), 118, MAJ, 'pulse')
section(F(359), F(1180), 108, MIN, 'mystery')
section(F(1180), F(1345), 84, MIN, 'elegy')
section(F(1346), F(2040), 118, WON, 'pulse')
section(F(2040), F(2258), 78, MIN, 'elegy')
section(F(2258), F(2408), 112, MAJ, 'pulse')
section(F(2409), F(3230), 116, MAJ, 'pulse')
section(F(3231), DUR, 96, SPC, 'mystery')
# intro: desk, postcards, pins
place(sfx, paper(0.5), F(2), 0.3); place(sfx, whoosh(1.0), F(40), 0.26); place(sfx, whoosh(1.0), F(86), 0.26); place(sfx, ding(), F(96), 0.2)
for f0 in (136, 192, 274): place(sfx, pop(880), F(f0), 0.3)
place(sfx, thunk(70, 0.4), F(142), 0.35); place(sfx, slide(F(30), 700, 300), F(200), 0.2); place(sfx, rustle(0.5, 2), F(280), 0.3); place(sfx, bell(midi(84), 1.2), F(284), 0.18); place(sfx, whoosh(1.4), F(336), 0.34); place(sfx, paper(0.5), F(352), 0.3)
# Iran exterior
place(sfx, wind(F(400), 0.5), F(360), 0.1); place(sfx, birds(F(400)), F(370), 0.1); place(sfx, ding(), F(380), 0.22); place(sfx, whoosh(1.6), F(430), 0.3)
for k in range(9): place(sfx, pop(500 + k * 90), F(440 + k * 10), 0.18)
place(sfx, whoosh(1.2), F(556), 0.3); place(sfx, ding(), F(634), 0.2); [place(sfx, tick(), F(664 + k * 4), 0.16) for k in range(10)]; place(sfx, honk(0.4), F(722), 0.12); [place(sfx, tick(), F(716 + k * 4), 0.14) for k in range(10)]; place(sfx, whoosh(1.3), F(770), 0.3)
# bazaar, mirror hall, garden
place(sfx, crowd(F(110)) * 0.6, F(790), 0.16); place(sfx, bell(midi(79), 1.0), F(820), 0.14); place(sfx, chalk(0.3) * 0.5, F(850), 0.1)
for k in range(8): place(sfx, ping(), F(900 + k * 6), 0.12)
place(sfx, bell(midi(91), 1.6), F(902), 0.16); place(sfx, waves(F(100), 0.4), F(965), 0.12); place(sfx, birds(F(100)), F(965), 0.12); place(sfx, splash(0.5) * 0.4, F(980), 0.12)
# library, showroom, hotel, hospital
place(sfx, paper(0.4), F(1074), 0.24); place(sfx, whoosh(0.8), F(1094), 0.22); place(sfx, engine(F(25)) * 0.5, F(1100), 0.14); place(sfx, ding(), F(1104), 0.18); place(sfx, whoosh(1.2), F(1118), 0.26); place(sfx, ding(), F(1130), 0.18)
place(sfx, whoosh(1.0), F(1172), 0.26); place(sfx, sting(), F(1182), 0.32); place(sfx, heart(), F(1212), 0.3); place(sfx, heart(), F(1236), 0.3); [place(sfx, beep(1800, 0.08), F(1250 + k * 10), 0.12) for k in range(7)]; place(sfx, whoosh(1.4), F(1318), 0.3)
# map flight to China
place(sfx, paper(0.5), F(1340), 0.3); place(sfx, slide(F(34), 400, 1100) * 0.7, F(1358), 0.22); place(sfx, paper(0.5), F(1397), 0.3)
# China
place(sfx, coin := (lambda: bell(midi(96), 0.4)) () , F(1430), 0.2) if False else None
for k in range(5): place(sfx, bell(midi(88 + k), 0.4), F(1430 + k * 6), 0.14)
place(sfx, squelch(0.4), F(1470), 0.2); [place(sfx, tick(), F(1588 + k * 4), 0.14) for k in range(14)]; place(sfx, whoosh(1.4), F(1600), 0.3)
for k, f0 in enumerate([1674, 1702, 1730, 1758]): place(sfx, pop(700 + k * 100), F(f0), 0.22)
place(sfx, ding(), F(1782), 0.2); place(sfx, rumble(F(30), True) * 0.6, F(1836), 0.2); place(sfx, waves(F(50), 0.5), F(1866), 0.16); place(sfx, chug(F(24), 6, 9) * 0.5, F(1921), 0.2); place(sfx, ding(), F(1950), 0.2)
place(sfx, crowd(F(60)), F(1990), 0.22); place(sfx, ping(), F(1996), 0.2); place(sfx, slide(F(50), 600, 200), F(2046), 0.24); place(sfx, wind(F(200), 0.9), F(2060), 0.16); place(sfx, creak(1.0), F(2120), 0.2)
place(sfx, thunk(55, 0.5), F(2112), 0.36); place(sfx, sting(), F(2210), 0.32); place(sfx, hum(F(40), 70, 0.5), F(2212), 0.1); place(sfx, ding(), F(2264), 0.24); place(sfx, crowd(F(80)) * 0.7, F(2268), 0.16); place(sfx, whoosh(1.4), F(2372), 0.3)
# map flight to Dhaka
place(sfx, paper(0.5), F(2402), 0.3); place(sfx, slide(F(36), 1100, 500) * 0.7, F(2420), 0.22); place(sfx, rustle(0.5, 5), F(2440), 0.3); place(sfx, bell(midi(84), 1.2), F(2446), 0.18); place(sfx, paper(0.5), F(2472), 0.3)
# Dhaka
place(sfx, wind(F(90), 0.6), F(2480), 0.14); place(sfx, honk(0.4), F(2500), 0.12); place(sfx, honk(0.3), F(2530), 0.1); place(sfx, ding(), F(2546), 0.2); [place(sfx, tick(), F(2574 + k * 4), 0.14) for k in range(14)]
for k in range(8): place(sfx, thunk(120, 0.18), F(2654 + k * 10), 0.2)
place(sfx, ding(), F(2738), 0.24); place(sfx, whoosh(1.2), F(2750), 0.28); place(sfx, crowd(F(100)) * 0.6, F(2770), 0.14); place(sfx, whoosh(1.0), F(2820), 0.24); place(sfx, whoosh(1.2), F(2864), 0.26)
place(sfx, ding(), F(2906), 0.2); place(sfx, roar(F(14)) * 0.5, F(2950), 0.2); place(sfx, crash(0.8) * 0.5, F(2962), 0.22); place(sfx, giggle(1.2, 900, 7, 4), F(3006), 0.16); place(sfx, splash(0.7), F(3036), 0.24)
place(sfx, crowd(F(40)) * 0.6, F(3075), 0.16); [place(sfx, beep(1500, 0.08), F(3120 + k * 14), 0.12) for k in range(4)]; place(sfx, hum(F(50), 120, 0.6), F(3172), 0.14); place(sfx, ding(), F(3180), 0.2)
# outro
place(sfx, paper(0.5), F(3224), 0.3); place(sfx, pop(700), F(3238), 0.3); place(sfx, pop(860), F(3280), 0.3); place(sfx, pop(1020), F(3323), 0.3); place(sfx, bell(midi(84), 1.6), F(3376), 0.2)
def save(name, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(name, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
pk = max(np.abs(music).max(), np.abs(sfx).max(), 1e-6)
save("music.wav", music / pk * 0.9); save("sfx.wav", sfx / pk * 0.9)
print("stems ok", DUR)
