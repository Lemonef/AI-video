"""ep04: move voice cuts out of the words, without moving any picture.

vo_align cut up to 0.4 s late wherever the narrator runs on: the first syllable of a line stayed glued to the end of the
line before, then came the 0.3 s gap, then the rest of the word (Zen 2026-12-13: "yk it a cut").
This finds the real pause next to each cut in the act recording and gives the syllable back to its own line as a LEAD:
the wav then starts `lead` seconds before the beat, so beat starts, word times and pictures stay where they are.

Run: python tools/ink/ep04_voice_joints.py [--write]     (dry run prints the table)
Writes assets/vo/<beat>.wav and assets/vo/leads.json; the wavs before the fix stay in assets/vo/before-joints/.
"""
import json
import shutil
import sys
import wave
from pathlib import Path

import numpy as np

VO = Path(__file__).resolve().parents[2] / 'videos/pastly-life/04-pompeii-ink/assets/vo'
OLD = VO / 'before-joints'
FPS, HOP = 30, 0.01           # a lead is a whole number of frames, so picture code can place it exactly
BACK, AHEAD = 1.2, 0.5        # how far around the old cut to look for the pause
QUIET_DB, MIN_PAUSE = -36, 0.08
FADE = 0.008
# beats whose wav is not the act recording any more -> the original slice, only used to find the position
REPLACED = {'b17': VO / 'new-jar/b17-old.wav', 'b60': VO / 'acts-v5-flow/replaced/b60-v5.wav',
            **{f'b{i}': VO / f'new-seam/before/b{i}.wav' for i in range(49, 55)}}   # ep04_voice_seam.py

# checked by eye on the loudness curve: b22 = the closed T of "To" right after "dangerous"; b66 = already cut at the quietest point
BY_HAND = {'b22': 3 / FPS, 'b66': 0.0}


def read(path):
    with wave.open(str(path)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64), w.getframerate()


def write(path, x, sr):
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(x.astype(np.int16).tobytes())


def faded(x, sr):
    n = int(FADE * sr)
    y = x.copy()
    y[:n] *= np.linspace(0, 1, n)
    y[-n:] *= np.linspace(1, 0, n)
    return y


def locate(x, act):
    """Where the slice x sits in the act recording, and how well it matches (1 = the same samples)."""
    n = min(len(x), 12000)
    off = len(x) // 2 - n // 2
    key, size = x[off:off + n], 1 << int(np.ceil(np.log2(len(act) + n)))
    hits = np.fft.irfft(np.fft.rfft(act, size) * np.conj(np.fft.rfft(key, size)), size)[:len(act) - n]
    energy = np.cumsum(np.r_[0, act ** 2])
    score = hits / (np.sqrt(np.maximum(energy[n:n + len(hits)] - energy[:len(hits)], 1)) * np.linalg.norm(key))
    best = int(score.argmax())
    return best - off, float(score[best])


def pauses(x, sr, centre):
    """Quiet runs around `centre` (s) as (start, end) relative to it."""
    hop, peak = int(HOP * sr), np.percentile(np.abs(x), 99.5)
    lo, hi = max(0, int((centre - BACK) * sr)), min(len(x), int((centre + AHEAD) * sr))
    db = [20 * np.log10((np.sqrt((x[i:i + hop] ** 2).mean()) + 1) / peak) for i in range(lo, hi - hop, hop)]
    out, start = [], None
    for k, quiet in enumerate([d < QUIET_DB for d in db] + [False]):
        if quiet and start is None:
            start = k
        if not quiet and start is not None:
            if (k - start) * HOP >= MIN_PAUSE:
                out.append(((lo + start * hop) / sr - centre, (lo + k * hop) / sr - centre))
            start = None
    return out


def main():
    ids = [b['id'] for b in json.loads((VO / 'beats.json').read_text(encoding='utf8'))['beats']]
    ids = [b for b in ids if b == 'b60' or not b.startswith('b60')]   # b60a-e come from another take
    src = OLD if OLD.exists() else VO
    acts = [read(VO / f'acts/act{i}.wav') for i in range(5)]
    cuts = {}
    for b in ids:
        x = read(REPLACED.get(b, src / f'{b}.wav'))[0]
        k, start = max(((i, *locate(x, a)) for i, (a, _) in enumerate(acts)), key=lambda r: r[2])[:2]
        cuts[b] = (k, start, start + len(x))
    move = {}
    for a, b in zip(ids, ids[1:]):
        (ka, _, end), (kb, start, _) = cuts[a], cuts[b]
        if ka != kb:
            continue
        if b in BY_HAND:
            move[b] = BY_HAND[b]
            print(f'{a}|{b}: by hand {move[b]:+.3f}')
            continue
        x, sr = acts[ka]
        runs = pauses(x, sr, end / sr)
        if any(s - 0.02 <= 0 <= e + 0.04 for s, e in runs):
            continue                                                   # already cut inside a pause
        if not runs:
            print(f'{a}|{b}: NO PAUSE near the cut')
            continue
        s, e = max(runs, key=lambda r: (r[1] - r[0]) - 0.5 * min(abs(r[0]), abs(r[1])))
        frames = round(-(max(s, e - 0.10) + e) / 2 * FPS)              # cut 0.05 s before the line starts
        move[b] = frames / FPS
        print(f'{a}|{b}: pause {s:+.2f}..{e:+.2f} -> {b} starts {frames / FPS:+.3f} s earlier   all {[(round(p, 2), round(q, 2)) for p, q in runs]}')
    if '--write' not in sys.argv:
        return
    if not OLD.exists():
        OLD.mkdir()
        for b in json.loads((VO / 'beats.json').read_text(encoding='utf8'))['beats']:
            shutil.copy2(VO / f"{b['id']}.wav", OLD)
    for i, b in enumerate(ids):
        k, start, end = cuts[b]
        x, sr = acts[k]
        lead = move.get(b, 0)
        after = ids[i + 1] if i + 1 < len(ids) else None
        trim = move.get(after, 0)
        if b in REPLACED:
            write(VO / f'{b}.wav', faded(read(OLD / f'{b}.wav')[0], sr), sr)
        else:
            write(VO / f'{b}.wav', faded(x[int(start - lead * sr):int(end - trim * sr)], sr), sr)
    for path in OLD.glob('b60?.wav'):                                   # the night lines come from another take: only soften the edges
        x, sr = read(path)
        write(VO / path.name, faded(x, sr), sr)
    (VO / 'leads.json').write_text(json.dumps(move, indent=1) + '\n', encoding='utf8', newline='\n')
    print(len(move), 'cuts moved')


if __name__ == '__main__':
    main()
