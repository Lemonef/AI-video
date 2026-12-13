"""ep04: one narrator all the way. Run after ep04_voice_joints.py --write (that step rewrites every wav from the clean takes).

Zen 2026-12-13: "some part voice changes like another different person". Measured per line: most sit at 95-140 Hz, but some
excited lines and inner thoughts jump to 150-250 Hz, and the recording sessions differ in bass by up to 4 dB.
- lines above HIGH_HZ come down half of the way to HOME_HZ, at most MAX_ST semitones (formants kept, so it stays his voice)
- every session gets a low shelf that brings its bass to the middle of all sessions
Run: python tools/ink/ep04_voice_match.py     (prints before -> after)
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from ep04_voice_joints import VO, read  # noqa: E402

HIGH_HZ, HOME_HZ, HALF, MAX_ST = 150, 120, 0.5, 4.0
SHELF_HZ, MAX_SHELF_DB = 250, 3.0
LEAVE = {'b17'}                       # the whisper is meant to sound different
SESSIONS = {'act0': ('b1', 'b12'), 'act1': ('b13', 'b28'), 'act2': ('b29', 'b48'), 'act3a': ('b49', 'b59'),
            'night': ('b60', 'b60e'), 'act3b': ('b61', 'b72'), 'act4': ('b73', 'b84')}


def voice(path):
    """Median pitch (Hz) and bass (dB, 80-300 Hz against 300-1000 Hz) over the voiced parts."""
    x, sr = read(path)
    n, hop = int(sr * 0.04), int(sr * 0.01)
    frames = [x[i:i + n] for i in range(0, len(x) - n, hop)]
    level = np.array([np.sqrt((f ** 2).mean()) for f in frames])
    pitch, power = [], 0
    for f, q in zip(frames, level):
        if q < np.percentile(level, 95) * 0.15:
            continue
        g = (f - f.mean()) * np.hanning(n)
        power = power + np.abs(np.fft.rfft(g, 4096)) ** 2 / (q * q)
        corr = np.fft.irfft(np.abs(np.fft.rfft(g, 4 * n)) ** 2)[:n]
        lo, hi = int(sr / 300), int(sr / 65)
        k = lo + int(corr[lo:hi].argmax())
        if corr[k] / corr[0] > 0.5:
            pitch.append(sr / k)
    freq = np.fft.rfftfreq(4096, 1 / sr)
    band = lambda a, b: 10 * np.log10(power[(freq >= a) & (freq < b)].sum())
    return float(np.median(pitch)), float(band(80, 300) - band(300, 1000))


def main():
    ids = [b['id'] for b in json.loads((VO / 'beats.json').read_text(encoding='utf8'))['beats']]
    seen = {b: voice(VO / f'{b}.wav') for b in ids}
    members = {s: [b for b in ids[ids.index(a):ids.index(z) + 1] if b not in LEAVE] for s, (a, z) in SESSIONS.items()}
    bass = {s: float(np.median([seen[b][1] for b in m])) for s, m in members.items()}
    middle = float(np.median(list(bass.values())))
    print('bass per session', {s: round(v, 1) for s, v in bass.items()}, 'middle', round(middle, 1))
    for session, group in members.items():
        shelf = float(np.clip(middle - bass[session], -MAX_SHELF_DB, MAX_SHELF_DB))
        for b in group:
            hz = seen[b][0]
            st = -min(MAX_ST, HALF * 12 * np.log2(hz / HOME_HZ)) if hz > HIGH_HZ else 0.0
            chain = [f'bass=g={shelf:.2f}:f={SHELF_HZ}']
            if st:
                chain.insert(0, f'rubberband=pitch={2 ** (st / 12):.5f}:formant=preserved:pitchq=quality:transients=smooth')
            path, tmp = VO / f'{b}.wav', VO / f'{b}.tmp.wav'
            length = len(read(path)[0])
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(path), '-af', ','.join(chain) + f',apad,atrim=end_sample={length}',
                            '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', str(tmp)], check=True)
            tmp.replace(path)
            if st:
                print(f'{b}: {hz:.0f} Hz {st:+.1f} st -> {voice(path)[0]:.0f} Hz')


if __name__ == '__main__':
    main()
