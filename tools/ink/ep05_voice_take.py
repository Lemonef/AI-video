"""Move ep05 onto the one-take voice: cut it into the 88 beats and carry every picture, card and sound to the new word times.

Run: python tools/ink/ep05_voice_take.py A|B
In:  assets/vo/one-take/<A|B>_paused.wav, its word times before the pauses, pauses_<A|B>.json, old/ (timing of cut v3).
Out: assets/vo/b*.wav + words.json, engine/ink/ep05/voice.json, minute1.tsx, warp.ts (card clock), one-take/carry.json (old second -> new second, for ep05_mix).
Then run ep05_shots_v3.py. Safe to run again: it reads only one-take/."""
import difflib
import json
import re
import shutil
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
VO = ROOT / "videos/pastly-life/05-alexander-ink/assets/vo"
TAKE, OLD, CODE = VO / "one-take", VO / "one-take/old", ROOT / "engine/ink/ep05"
PUBLIC = ROOT / ".build/ep05/public/vo"
SR, FPS, QUIET, PRE, END_HOLD, OUTRO, MAX_RUSH = 24000, 30, 300, .08, 1.7, 7, 2
NAME = sys.argv[1]
HEARD = {"A": "g_dF1.json", "B": "g_dE1.json"}[NAME]
SHOT = re.compile(r"\[([\d.]+), '([^']+)',")


def clean(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def words_of(raw):
    return raw["words"] if isinstance(raw, dict) else raw


def take():
    with wave.open(str(TAKE / f"{NAME}_paused.wav")) as w:
        assert (w.getframerate(), w.getnchannels()) == (SR, 1)
        return np.frombuffer(w.readframes(w.getnframes()), "<i2")


def new_times(old_words):
    """[(beat, old word, new start, new end)] on the clock of the approved take."""
    shift = json.loads((TAKE / f"pauses_{NAME}.json").read_text())          # [[second in the raw take, seconds added], ...]
    moved = lambda t: t + sum(add for at, add in shift if at <= t)
    said = [(clean(w["word"]), moved(w["start"]), moved(w["end"])) for w in json.loads((TAKE / HEARD).read_text(encoding="utf-8"))["words"]]
    flat = [(b, i, clean(w[0])) for b, ws in old_words.items() for i, w in enumerate(ws) if clean(w[0])]
    hit = {}
    for op, a, b, c, d in difflib.SequenceMatcher(None, [w for *_, w in flat], [w for w, *_ in said], autojunk=False).get_opcodes():
        for k in range(a, b):
            if op == "equal" or b - a == d - c:
                hit[k] = said[c + k - a][1:]
            elif d > c:                                              # "seen us" for "conus": spread evenly
                n = (k - a) / (b - a)
                hit[k] = (said[c][1] + n * (said[d - 1][2] - said[c][1]),) * 2
    missing = [flat[k] for k in range(len(flat)) if k not in hit]
    assert not missing, missing
    return [(b, i, *hit[k]) for k, (b, i, _) in enumerate(flat)]


def main():
    x = take()
    old_voice = json.loads((OLD / "voice.json").read_text())
    old_words = {b: words_of(w) for b, w in json.loads((OLD / "words.json").read_text(encoding="utf-8")).items()}
    old_words = {b: [w for w in old_words[b] if clean(w[0])] for b in sorted(old_words, key=lambda b: int(b[1:]))}
    new = {}
    for b, i, s, e in new_times(old_words):
        new.setdefault(b, []).append((s, e))
    beats = list(new)

    loud = np.abs(x[:len(x) // 240 * 240].reshape(-1, 240)).max(1)    # 10 ms steps
    def quiet(lo, hi):                                                # quietest 30 ms between two times
        lo, hi = max(0, round(lo * 100)), max(round(lo * 100) + 4, round(hi * 100))
        return (lo + min(range(hi - lo - 3), key=lambda k: loud[lo + k:lo + k + 3].max()) + 1.5) / 100
    voice, words, noisy = {}, {}, []
    starts = {}
    for n, b in enumerate(beats):
        first = new[b][0][0]
        before = new[beats[n - 1]][-1][1] if n else 0
        # last quiet moment before the first word, never more than PRE early
        k = round((first + .06) * 100)
        while k > max(3, round((before - .1) * 100)) and loud[k - 3:k].max() > QUIET:
            k -= 1
        starts[b] = max(0, k / 100 - PRE / 2) if n else 0
        if n and loud[max(0, k - 3):k].max() > QUIET:
            starts[b] = quiet(before - .1, first + .1)
            noisy.append((b, int(loud[round(starts[b] * 100)])))
    starts = {b: round(s * FPS) / FPS for b, s in starts.items()}      # whole frames: lines cut inside a sound join again without a click
    for n, b in enumerate(beats):
        stop = starts[beats[n + 1]] if n + 1 < len(beats) else len(x) / SR
        k = round(new[b][-1][1] * 100)
        while k < stop * 100 and loud[k:k + 12].max(initial=0) > QUIET:
            k += 1
        end = min(stop, k / 100 + .06)
        clip = x[round(starts[b] * SR):round(end * SR)]
        with wave.open(str(VO / f"{b}.wav"), "wb") as w:
            w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR), w.writeframes(clip.tobytes())
        shutil.copy2(VO / f"{b}.wav", PUBLIC)
        voice[b] = dict(start=round(starts[b], 3), sec=round(len(clip) / SR, 3), lead=0)
        words[b] = [[w[0], round(max(0, s - starts[b]), 3), round(max(0, e - starts[b]), 3)] for w, (s, e) in zip(old_words[b], new[b])]
    last = voice[beats[-1]]["start"] + voice[beats[-1]]["sec"]
    for key, extra in (("end", END_HOLD), ("fin", END_HOLD + OUTRO)):
        voice[key] = dict(start=round(last + extra, 3), sec=0, lead=0)
    (CODE / "voice.json").write_text(json.dumps(voice, indent=1) + "\n", encoding="utf-8", newline="\n")
    (VO / "words.json").write_text(json.dumps(words), encoding="utf-8")

    # old time -> new time: tied at every word; after the last word of a beat time runs on normally
    ties = []
    for b in beats:
        ties.append((old_voice[b]["start"], voice[b]["start"]))
        ties += [(old_voice[b]["start"] + w[1], voice[b]["start"] + v[1]) for w, v in zip(old_words[b], words[b])]
    ties += [(old_voice[k]["start"], voice[k]["start"]) for k in ("end", "fin")]
    ties = [t for i, t in enumerate(ties) if not i or (t[0] > ties[i - 1][0] + .001 and t[1] > ties[i - 1][1] + .001)]
    beat_old = {round(old_voice[b]["start"], 3) for b in (*beats, "end")}

    def carry(t, cut=True):
        i = max(k for k, (o, _) in enumerate(ties) if o <= t + 1e-6)
        (o, n) = ties[i]
        if i + 1 == len(ties):
            return n + t - o
        o2, n2 = ties[i + 1]
        if cut and o2 - t < .2 and t > o:                                     # a cut just before a word stays just before it
            return max(n, n2 - (o2 - t))
        if round(o2, 3) in beat_old:                                  # the pause between two lines
            return min(n + t - o, n2 - .05)
        return n + (t - o) / (o2 - o) * (n2 - n)

    rows = SHOT.findall((OLD / "minute1.tsx").read_text(encoding="utf-8"))
    text = (OLD / "minute1.tsx").read_text(encoding="utf-8")
    text = SHOT.sub(lambda m: f"[{carry(float(m[1])):.2f}, '{m[2]}',", text)
    (CODE / "minute1.tsx").write_text(text, encoding="utf-8", newline="\n")

    # card clock: [new frame, old frame] pairs inside each card, so its own moments land on the same words
    shots = []
    for n in range(1, 10):
        shots += [(float(t), name) for t, name in SHOT.findall((OLD / f"minute{n}.tsx").read_text(encoding="utf-8"))]
    warp = {}
    for (t, name), (t2, _) in zip(shots, shots[1:]):
        if re.match(r"s\d|[a-z]", name):
            continue
        at = carry(t)
        pairs = [(0, 0)] + [(round((n - at) * FPS, 1), round((o - t) * FPS, 1)) for o, n in ties if t + .1 < o < t2 - .05]
        kept = [pairs[0]]
        for p in pairs[1:]:                                           # a rushed word is skipped: the card catches up smoothly
            if p[0] > kept[-1][0] and kept[-1][1] < p[1] <= kept[-1][1] + (p[0] - kept[-1][0]) * MAX_RUSH:
                kept.append(p)
        warp[name] = kept
    (CODE / "warp.ts").write_text(
        "// Written by tools/ink/ep05_voice_take.py. Cards were drawn on the first voice; [frame now, frame then] at every spoken word.\n"
        "const WARP: Record<string, [number, number][]> = " + json.dumps(warp).replace('"', "'") + ";\n\n"
        "export const cardFrame = (name: string, f: number) => {\n"
        "  const ties = WARP[name] ?? [[0, 0]];\n"
        "  const i = Math.max(0, ties.filter(tie => tie[0] <= f).length - 1);\n"
        "  const [now, then] = ties[i], next = ties[i + 1];\n"
        "  return next ? then + (f - now) / (next[0] - now) * (next[1] - then) : then + f - now;\n};\n", encoding="utf-8", newline="\n")
    grid = np.arange(0, 526.7, .1)
    json.dump([[round(float(g), 1), round(carry(float(g), cut=False), 3)] for g in grid], open(TAKE / "carry.json", "w"))
    print(len(beats), "beats;", "voice ends", round(last, 1), "video", voice["fin"]["start"], "s; cuts in sound:", noisy, "; minute-1 shots", len(rows), "; cards", len(warp))
    return carry


if __name__ == "__main__":
    main()
