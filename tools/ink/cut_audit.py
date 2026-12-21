"""Pre-send audit of an ink episode, from its shot files and voice wavs (read-only, seconds).

Prints: pictures back within --gap s after another picture, photos used twice, photo gaps, spoken words
missing against the script, beats that start or end inside a sound, pitch step at every act join.
Run: python tools/ink/cut_audit.py 05 --script script/ep05-vo-v2.txt      (from D:/AI-video)"""
import argparse
import json
import pathlib
import re
import wave
from collections import Counter

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[2]
EDGE_DB, EDGE_S = -25, .01          # first/last 10 ms louder than this = clipped word
JOIN_SEMITONES, JOIN_LINES = 3, 3   # stage 05 limit; lines compared on each side
SHOT = re.compile(r"\[([\d.]+), '([^']+)',")


def samples(path):
    with wave.open(str(path)) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32768
        return a.reshape(-1, w.getnchannels()).mean(1), w.getframerate()


def pitch(paths):
    out = []
    for path in paths:
        a, sr = samples(path)
        n = int(.04 * sr)
        for i in range(0, len(a) - n, n // 2):
            x = a[i:i + n] - a[i:i + n].mean()
            if np.sqrt((x ** 2).mean()) < .03:
                continue
            c = np.correlate(x, x, "full")[n - 1:]
            lo, hi = sr // 260, sr // 65
            k = lo + int(np.argmax(c[lo:hi]))
            if c[k] / c[0] > .5:
                out.append(sr / k)
    return float(np.median(out))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("episode")
    p.add_argument("--script", required=True, help="one spoken line per beat, relative to the episode folder")
    p.add_argument("--gap", type=float, default=50)
    a = p.parse_args()
    folder = next((ROOT / "videos/pastly-life").glob(f"{a.episode}-*-ink/assets/vo")).parents[1]
    vo = folder / "assets/vo"
    code = ROOT / f"engine/ink/ep{a.episode}"

    shots = sorted((float(t), n) for f in code.glob("minute*.tsx") for t, n in SHOT.findall(f.read_text(encoding="utf-8")))
    last = {}
    for i, (t, n) in enumerate(shots):
        if re.match(r"s\d", n):
            if n in last and t - last[n] < a.gap and shots[i - 1][1] != n:
                print(f"REPEAT {n} {last[n]:.1f} -> {t:.1f}")
            last[n] = t
    photos = [(t, n) for t, n in shots if (folder / f"assets/ink/photos/{n}.jpg").exists()]
    print(f"{len(shots)} pictures, {len(photos)} photos")
    print(*[f"PHOTO TWICE {n}" for n, k in Counter(n for _, n in photos).items() if k > 1], sep="\n")
    times = [0, *(t for t, _ in photos), shots[-1][0]]
    print("longest photo gap", max(round(y - x) for x, y in zip(times, times[1:])), "s")

    words = json.loads((vo / "words.json").read_text(encoding="utf-8"))
    lines = [x for x in (folder / a.script).read_text(encoding="utf-8").splitlines() if x.strip()]
    clean = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ")).split()
    for i, line in enumerate(lines, 1):
        raw = words[f"b{i}"]
        said = clean(" ".join(w[0] for w in (raw["words"] if isinstance(raw, dict) else raw)))
        want = clean(re.sub(r"\[[^\]]*\]", "", line))
        if len(said) != len(want):
            print(f"WORDS b{i}: script {len(want)}, spoken {len(said)}: {' '.join(want[:6])} | {' '.join(said[:6])}")
        x, sr = samples(vo / f"b{i}.wav")
        n = int(EDGE_S * sr)
        for name, part in (("start", x[:n]), ("end", x[-n:])):
            db = 20 * np.log10(np.abs(part).max() + 1e-6)
            if db > EDGE_DB:
                print(f"CLIPPED b{i} {name} {db:.0f} dB")

    acts = re.findall(r"^## ACT.*\n+b(\d+) ", (vo / "script_vo.md").read_text(encoding="utf-8"), re.M)
    for j in map(int, acts[1:]):
        before = pitch(vo / f"b{k}.wav" for k in range(max(1, j - JOIN_LINES), j))
        after = pitch(vo / f"b{k}.wav" for k in range(j, min(len(lines), j + JOIN_LINES - 1) + 1))
        step = 12 * np.log2(after / before)
        print(f"join b{j}: {step:+.1f} semitones" + ("  LISTEN" if abs(step) > JOIN_SEMITONES else ""))


if __name__ == "__main__":
    main()
