"""ep04 final sound: music beds + real ambience under the rendered voice and hits, then -14 LUFS.

Every cue starts and ends on a voice beat (engine/ink/ep04/voice.json), so it follows a re-cut.
Run: python tools/ink/ep04_mix.py <raw.mp4> <out.mp4> [--wav out.wav]
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
SFX = ROOT / "videos/pastly-life/04-pompeii-ink/assets/sfx"
VOICE = json.loads((ROOT / "engine/ink/ep04/voice.json").read_text(encoding="utf8"))
RATE = 48000
TARGET_LUFS, PEAK_DB = -14, -1.5
BED_LUFS = -33          # music under speech, before ducking; the voice sits near -18
VOICE_LUFS, EVEN, EVEN_MAX = -16, 0.95, 7   # the takes differ by up to 8 dB: pull each beat 95 % of the way; at 70 % the softer sessions still sounded further away
DUCK_DB = 5             # beds drop this much more while somebody speaks
# file, first beat, (last beat, seconds into it), track start, fade in, fade out, level against BED_LUFS
MUSIC = [
    ("mystery.mp3", "b1", ("b5", 3.1), 0, 0.3, 0.6, 2),
    ("town-bridges.ogg", "b6", ("b28", 3.6), 0, 1.5, 0.5, 0),
    ("susp-strings.mp3", "b31", ("b49", 6.6), 0, 1.5, 1.2, 2),
    ("dark1.mp3", "b51", ("b63", 3.4), 0, 2, 3, 2),
    ("cine-h.mp3", "b69", ("b71", 5.2), 0, 3, 2, 0),
    ("hope.mp3", "b72", ("fin", 0), 0, 1.5, 4, 1),
]
# file, first beat + offset, (last beat, seconds), fade in, fade out, loudness (LUFS)
AMBIENCE = [
    ("crowd-street-0.mp3", ("b11", 0), ("b12", 6.5), 1, 1.5, -36), ("donkey-0.mp3", ("b9", 0.3), ("b9", 4.5), 0.3, 1, -34),
    ("dough-1.mp3", ("b8", 0), ("b8", 6), 0.5, 1, -40), ("lamp-fire-1.mp3", ("b29", 0), ("b30", 4.3), 0.5, 0.1, -38),
    ("eruption-0.mp3", ("b30", 4.36), ("b31", 1.5), 0, 1.5, -22), ("rumble-0.mp3", ("b31", 0.2), ("b31", 8), 0.5, 3, -30),
    ("crowd-panic-0.mp3", ("b31", 0), ("b31", 2.6), 0.2, 0.6, -34), ("crowd-panic-0.mp3", ("b37", 0), ("b37", 7), 0.8, 1.5, -38),
    ("pebbles-0.mp3", ("b40", 4.9), ("b41", 1), 0.3, 0.5, -38), ("ash-wind-1.mp3", ("b44", 0), ("b44", 6.7), 0.8, 1, -34),
    ("sea-waves-1.mp3", ("b47", 3.7), ("b48", 8), 1, 2, -36),
    ("pebbles-0.mp3", ("b50", 0), ("b51", 4.6), 0.1, 1, -36), ("pebbles-0.mp3", ("b53", 0), ("b53", 3.8), 0.5, 0.5, -39),
    ("beam-creak-0.mp3", ("b54", 1.3), ("b55", 3), 0.2, 0.4, -30), ("rumble-0.mp3", ("b56", 3.3), ("b56", 5.7), 0.2, 0.6, -28),
    ("lamp-fire-1.mp3", ("b59", 0), ("b59", 4.4), 0.5, 1, -38), ("ash-wind-0.mp3", ("b60", 0), ("b60a", 2.5), 0.8, 2, -34),
    ("sea-waves-0.mp3", ("b60a", 2), ("b60d", 4.4), 2.5, 1.5, -35), ("beam-creak-0.mp3", ("b60e", 4.6), ("b60e", 7.6), 0.3, 0.8, -35),
    ("rumble-0.mp3", ("b61", 1.7), ("b63", 1.1), 0.3, 0.3, -30), ("rumble-0.mp3", ("b65", 0), ("b67", 2.4), 1.5, 0.15, -25),
    ("ash-wind-0.mp3", ("b71", 0), ("b71", 5.2), 1.5, 1.5, -38),
]


def load(path, mono=False):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1" if mono else "2", "-ar", str(RATE), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 1 if mono else 2).astype(np.float64)


def lufs(x):
    run = subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", "-", "-af", "ebur128=peak=true", "-f", "null", "-"], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode(errors="replace")
    tail = run[run.rindex("Integrated loudness"):]
    return float(re.search(r"I:\s+(-?[\d.]+|-inf)", tail)[1]), float(re.search(r"Peak:\s+(-?[\d.]+|-inf)", tail)[1])


def at(beat, sec=0.0):
    return int((VOICE[beat]["start"] + sec) * RATE)


def place(out, clip, start, stop, fade_in, fade_out, level):
    """Loop the clip if it is too short, fade it, set its loudness, add it."""
    n = min(stop, len(out)) - start
    if len(clip) < n:
        clip = np.tile(clip, (n // len(clip) + 1, 1))
    clip = clip[:n].copy()
    clip *= 10 ** ((level - lufs(clip if n > RATE else np.tile(clip, (3, 1)))[0]) / 20)
    for fade, edge in ((fade_in, slice(None)), (fade_out, slice(None, None, -1))):
        k = min(n, int(fade * RATE))
        if k:
            clip[edge][:k] *= (np.sin(np.linspace(0, np.pi / 2, k)) ** 2)[:, None]
    out[start:start + n] += clip


def even_voice(n):
    """Gain curve that brings the beats to one voice level; it glides in the pauses between beats."""
    times, gains = [], []
    for beat, v in VOICE.items():
        if not v["sec"]:
            continue
        x = load(ROOT / f"videos/pastly-life/04-pompeii-ink/assets/vo/{beat}.wav")
        db = float(np.clip(EVEN * (VOICE_LUFS - lufs(np.tile(x, (4, 1)))[0]), -EVEN_MAX, EVEN_MAX))
        times += [at(beat), at(beat, v["sec"])]
        gains += [db, db]
    return 10 ** (np.interp(np.arange(n), times, gains) / 20)


def speech_gate(n):
    """1 while a beat is spoken, 0 between beats, with soft edges."""
    gate = np.zeros(n)
    for beat, v in VOICE.items():
        gate[at(beat, -v["lead"]):at(beat, v["sec"])] = 1
    k = int(0.25 * RATE)
    c = np.cumsum(np.concatenate([np.zeros(k), gate, np.zeros(k)]))
    return ((c[2 * k:] - c[:-2 * k]) / (2 * k))[:n]


ap = argparse.ArgumentParser()
ap.add_argument("raw"); ap.add_argument("out"); ap.add_argument("--wav"); ap.add_argument("--audio", help="voice+hits from this file instead of raw.mp4")
a = ap.parse_args()
main = load(a.audio or a.raw)
main *= even_voice(len(main))[:, None]
beds, real = np.zeros_like(main), np.zeros_like(main)
for name, first, (last, sec), skip, fi, fo, up in MUSIC:
    place(beds, load(SFX / "music" / name)[skip * RATE:], at(first), at(last, sec), fi, fo, BED_LUFS + up + DUCK_DB)
beds *= (10 ** (-DUCK_DB * speech_gate(len(main)) / 20))[:, None]
for name, (first, off), (last, sec), fi, fo, level in AMBIENCE:
    place(real, load(SFX / "openverse" / name), at(first, off), at(last, sec), fi, fo, level)
print("voice+hits", lufs(main), "music", lufs(beds), "ambience", lufs(real))
mix = main + beds + real
mix *= 10 ** ((TARGET_LUFS - lufs(mix)[0]) / 20)
wav = Path(a.wav or Path(a.out).with_suffix(".wav"))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", "-", "-af", f"aresample={4 * RATE},alimiter=limit={10 ** (PEAK_DB / 20):.4f}:attack=3:release=60:level=disabled,aresample={RATE}", "-ar", str(RATE), "-c:a", "pcm_s24le", str(wav)], input=mix.astype(np.float32).tobytes(), check=True)
print("master", lufs(load(wav)))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.raw, "-i", str(wav), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", a.out], check=True)
