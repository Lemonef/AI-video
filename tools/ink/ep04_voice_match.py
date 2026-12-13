"""ep04: give the later recording sessions the tone of the session before, so the narrator keeps sounding near.

From 5:40 on the narrator of episode 4 sounded like "same guy but he far away or smt" (owner). Measured cause: in the
sessions after that point the bands that make a voice sound near (640-5000 Hz) are 3-4 dB weaker than in the session
right before it, and single lines are softer. This measures each session against the reference session (act2) and
applies ONE fixed, smooth EQ curve per session -- no compression, no reverb, no pitch shifting.

No pitch shifting on purpose: lowering ten high lines by 2-4 semitones (rubberband, formants kept) made the opening
sound metallic and robotic (Zen 2026-12-13: "what happened to the voice at the start").

Run after ep04_voice_joints.py --write, which rewrites every wav from the clean takes:
    python tools/ink/ep04_voice_match.py
numpy only, no ffmpeg.
"""
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from ep04_voice_joints import VO, faded, read, write  # noqa: E402

EDGES = [80, 160, 320, 640, 1250, 2500, 5000, 8000, 11500]   # 8 bands
CENTRES = np.sqrt(np.array(EDGES[:-1]) * np.array(EDGES[1:]))
MAX_EQ_DB = 4.5
TAPS = 1025
LEAVE = {'b17', 'b33'}          # a whisper and a sigh that are meant to sound different
REFERENCE = 'act2'
TO_MATCH = ('seam', 'act3a', 'night', 'act3b')
SESSIONS = {
    'act0': ('b1', 'b12'), 'act1': ('b13', 'b28'), 'act2': ('b29', 'b48'),
    'seam': ('b49', 'b54'), 'act3a': ('b55', 'b59'), 'night': ('b60', 'b60e'),
    'act3b': ('b61', 'b72'), 'act4': ('b73', 'b84'),
}
SHELF_TARGET_DB, SHELF_MAX_DB, SHELF_HZ = 3.1, 3.0, 250.0


def spectrum(x, sr):
    """Share of each band in dB over the spoken parts (8 values)."""
    n, hop = int(sr * 0.04), int(sr * 0.01)
    nfft = 2048
    freq = np.fft.rfftfreq(nfft, 1 / sr)
    win = np.hanning(n)
    frames = [x[i:i + n] for i in range(0, len(x) - n, hop)]
    if not frames:
        return np.zeros(len(EDGES) - 1)
    rms = np.array([np.sqrt((f ** 2).mean()) for f in frames])
    keep = rms > np.percentile(rms, 95) * 0.20
    acc, count = np.zeros(len(freq)), 0
    for f, q, ok in zip(frames, rms, keep):
        if not ok:
            continue
        power = np.abs(np.fft.rfft(f * win, nfft)) ** 2
        mean = power.mean()
        if mean <= 0:
            continue
        acc += power / mean
        count += 1
    if not count:
        return np.zeros(len(EDGES) - 1)
    acc /= count
    total = acc[freq >= EDGES[0]].sum()
    if total <= 0:
        return np.zeros(len(EDGES) - 1)
    out = []
    for a, b in zip(EDGES[:-1], EDGES[1:]):
        band = acc[(freq >= a) & (freq < b)].sum()
        out.append(10 * np.log10(band / total) if band > 0 else -100.0)
    return np.array(out)


def match_gains(target, have):
    """How much each band must move to reach the target, limited to MAX_EQ_DB."""
    return np.clip(np.asarray(target) - np.asarray(have), -MAX_EQ_DB, MAX_EQ_DB)


def equalise(x, sr, gains):
    """Linear-phase FIR with TAPS taps; centred, same length and RMS; a line that would peak above 32000 is turned down."""
    gains = np.asarray(gains, dtype=np.float64)
    freq = np.fft.rfftfreq(TAPS, 1 / sr)
    db = np.interp(np.log2(np.maximum(freq, 1e-6)), np.log2(CENTRES), gains,
                   left=gains[0], right=gains[-1])          # flat outside the first and last centre
    h = np.fft.fftshift(np.fft.irfft(10 ** (db / 20), TAPS))  # symmetric, centred on (TAPS - 1) / 2
    h *= np.hanning(TAPS)
    h /= h.sum()
    full = np.convolve(x, h)
    delay = (TAPS - 1) // 2
    y = full[delay:delay + len(x)]
    rms_in = np.sqrt((x ** 2).mean())
    rms_out = np.sqrt((y ** 2).mean())
    if rms_out > 0:
        y *= rms_in / rms_out
    return y * min(1.0, 32000 / max(np.abs(y).max(), 1e-9))     # turn the line down, never cut peaks off (that crackles)


def bass_of(x, sr):
    """Bass of the spoken parts in dB: 80-300 Hz against 300-1000 Hz (as before)."""
    n, hop = int(sr * 0.04), int(sr * 0.01)
    frames = [x[i:i + n] for i in range(0, len(x) - n, hop)]
    level = np.array([np.sqrt((f ** 2).mean()) for f in frames])
    power = 0
    for f, q in zip(frames, level):
        if q < np.percentile(level, 95) * 0.15:
            continue
        g = (f - f.mean()) * np.hanning(n)
        power = power + np.abs(np.fft.rfft(g, 4096)) ** 2 / (q * q)
    freq = np.fft.rfftfreq(4096, 1 / sr)
    band = lambda a, b: 10 * np.log10(power[(freq >= a) & (freq < b)].sum())
    return float(band(80, 300) - band(300, 1000))


def main():
    ids = [b['id'] for b in json.loads((VO / 'beats.json').read_text(encoding='utf8'))['beats']]
    groups = {s: [b for b in ids[ids.index(a):ids.index(z) + 1] if b not in LEAVE]
              for s, (a, z) in SESSIONS.items()}
    cache = {}

    def load(b):
        if b not in cache:
            cache[b] = read(VO / f'{b}.wav')
        return cache[b]

    spec = {b: spectrum(*load(b)) for b in ids if b not in LEAVE}
    target = np.median([spec[b] for b in groups[REFERENCE]], axis=0)

    for session, group in groups.items():
        if session in TO_MATCH:
            have = np.median([spec[b] for b in group], axis=0)
            gains = match_gains(target, have)
        else:                                     # gentle bass shelf, as before
            bass = float(np.median([bass_of(*load(b)) for b in group]))
            shelf = float(np.clip(SHELF_TARGET_DB - bass, -SHELF_MAX_DB, SHELF_MAX_DB))
            gains = np.array([shelf / (1 + (c / SHELF_HZ) ** 2) for c in CENTRES])
        after = []
        for b in group:
            x, sr = load(b)
            y = equalise(x, sr, gains)
            after.append(spectrum(y, sr))
            write(VO / f'{b}.wav', faded(y, sr), sr)
        left = np.median(after, axis=0) - target
        print(f'{session}: gains {np.round(gains, 2).tolist()} left {np.round(left, 2).tolist()}')


if __name__ == '__main__':
    main()
