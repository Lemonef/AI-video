"""ep04: one performance across the session join at 5:40 (b48|b49).

Zen 2026-12-13: "voice got suddenly changed into like another person ... a bit before 5:42". There one TTS request ended
(97 Hz) and the next began (123 Hz, other room sound). assets/vo/new-seam/take2.wav was read in one go from b45 to b56:
b49-b54 come from it, the hand-back is right before b55, an inner thought where another tone is natural.
Every phrase is moved as a whole to its old place by changing only the silence between phrases, so pictures keep their times.

Run once, then: ep04_voice_joints.py --write, ep04_voice_match.py, ep04_build.py
"""
import shutil
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from ep04_voice_joints import OLD, VO, faded, read, write  # noqa: E402

TAKE, KEPT = VO / 'new-seam/take2', VO / 'new-seam/before'
# beat -> [(a point inside the pause before the phrase, seconds the phrase moves), ...]; first phrase starts at 0
PHRASES = {
    'b49': [(0.0, -0.15), (1.2, 0.35), (3.3, 0.65), (4.5, 0.85)],
    'b50': [(0.0, 0.15)],
    'b51': [(0.0, 0.0), (1.95, 0.14), (3.9, 0.0), (4.95, 0.55), (7.0, 0.50)],
    'b52': [(0.0, 0.0)],
    'b53': [(0.0, 0.15), (1.75, -0.20)],
    'b54': [(0.0, 0.70)],
}


def quietest(x, sr, near, reach=0.22):
    """The quietest 30 ms around `near` seconds: the safe place to split."""
    n = int(0.03 * sr)
    lo, hi = max(0, int((near - reach) * sr)), min(len(x) - n, int((near + reach) * sr))
    power = [float((x[i:i + n] ** 2).mean()) for i in range(lo, hi, n // 3)]
    k = int(np.argmin(power))
    return (lo + k * (n // 3) + n // 2), 10 * np.log10(power[k] / np.percentile(np.abs(x), 99.5) ** 2 + 1e-12)


def main():
    KEPT.mkdir(exist_ok=True)
    for beat, phrases in PHRASES.items():
        if not (KEPT / f'{beat}.wav').exists():
            shutil.copy2(OLD / f'{beat}.wav', KEPT)
        length = len(read(KEPT / f'{beat}.wav')[0])
        x, sr = read(TAKE / f'{beat}.wav')
        splits = [(0, -99.0)] + [quietest(x, sr, near) for near, _ in phrases[1:]]
        out, end_before = np.zeros(length), 0
        for i, ((start, db), (_, move)) in enumerate(zip(splits, phrases)):
            stop = splits[i + 1][0] if i + 1 < len(splits) else len(x)
            piece, at = faded(x[start:stop], sr), start + int(move * sr)
            if at < 0:
                piece, at = piece[-at:], 0
            piece = piece[:length - at]
            out[at:at + len(piece)] += piece
            voiced = np.flatnonzero(np.abs(piece) > np.abs(x).max() * 0.03)
            first, last = (at + voiced[0]) / sr, (at + voiced[-1]) / sr
            print(f'{beat} phrase {i + 1}: split {db:.0f} dB, speech {first:.2f}-{last:.2f} s, pause before it {first - end_before:.2f} s')
            assert first >= end_before, 'phrases overlap'
            end_before = last
        assert end_before < length / sr - 0.05, f'{beat} is cut off at the end'
        write(OLD / f'{beat}.wav', out, sr)


if __name__ == '__main__':
    main()
