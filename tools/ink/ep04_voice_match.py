"""ep04: even out the bass between the recording sessions. Run after ep04_voice_joints.py --write (that step rewrites every
wav from the clean takes).

Only a gentle low shelf per session. NO pitch shifting: lowering ten high lines by 2-4 semitones (rubberband, formants kept)
made the opening sound metallic and robotic (Zen 2026-12-13: "what happened to the voice at the start"). A line that sounds
like somebody else needs a new take, not an effect.
Run: python tools/ink/ep04_voice_match.py
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from ep04_voice_joints import VO, read  # noqa: E402

SHELF_HZ, MAX_SHELF_DB = 250, 3.0
LEAVE = {'b17', *(f'b{i}' for i in range(49, 55))}   # the whisper is meant to sound different; b49-b54 already fit their neighbours
SESSIONS = {'act0': ('b1', 'b12'), 'act1': ('b13', 'b28'), 'act2': ('b29', 'b48'), 'act3a': ('b49', 'b59'),
            'night': ('b60', 'b60e'), 'act3b': ('b61', 'b72'), 'act4': ('b73', 'b84')}


def bass_of(path):
    """Bass of the spoken parts in dB: 80-300 Hz against 300-1000 Hz."""
    x, sr = read(path)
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
    seen = {b: bass_of(VO / f'{b}.wav') for b in ids}
    members = {s: [b for b in ids[ids.index(a):ids.index(z) + 1] if b not in LEAVE] for s, (a, z) in SESSIONS.items()}
    bass = {s: float(np.median([seen[b] for b in m])) for s, m in members.items()}
    middle = float(np.median(list(bass.values())))
    print('bass per session', {s: round(v, 1) for s, v in bass.items()}, 'middle', round(middle, 1))
    for session, group in members.items():
        shelf = float(np.clip(middle - bass[session], -MAX_SHELF_DB, MAX_SHELF_DB))
        for b in group:
            path, tmp = VO / f'{b}.wav', VO / f'{b}.tmp.wav'
            length = len(read(path)[0])
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(path), '-af', f'bass=g={shelf:.2f}:f={SHELF_HZ},apad,atrim=end_sample={length}',
                            '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', str(tmp)], check=True)
            tmp.replace(path)


if __name__ == '__main__':
    main()
