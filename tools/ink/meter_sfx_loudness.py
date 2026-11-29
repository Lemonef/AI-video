"""Check every punched cue's mixed peak against the nearby voice peak (6 dB margin)."""
import argparse
from array import array
import json
import math
from pathlib import Path
import re
import sys
import wave

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / 'videos/pastly-life/02-blackbeard-ink/assets'


def read_pcm(path):
    with wave.open(str(path)) as wav:
        if wav.getsampwidth() != 2 or wav.getnchannels() not in (1, 2) or wav.getcomptype() != 'NONE':
            raise ValueError(f'{path}: expected mono or stereo 16-bit PCM')
        samples = array('h', wav.readframes(wav.getnframes()))
        if sys.byteorder != 'little':
            samples.byteswap()
        return samples, wav.getframerate(), wav.getnchannels()


def mixed_peak(clips):
    # Compare channels separately; mono clips feed both stereo channels.
    rate = clips[0][1]
    if any(c[1] != rate for c in clips):
        raise ValueError('SFX sample rates must match')
    channels = max(c[2] for c in clips)
    frames = max(len(c[0]) // c[2] for c in clips)
    return max((abs(sum(samples[i * count + (ch if count > 1 else 0)]
                        if i * count < len(samples) else 0
                        for samples, _, count in clips))
                for i in range(frames) for ch in range(channels)), default=0)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--master', type=Path, default=ASSETS / 'full-hybrid/master.wav')
    parser.add_argument('--sfx', type=Path, default=ASSETS / 'sfx')
    parser.add_argument('--full', type=Path, default=ROOT / 'engine/ink/parts/shots_ep02full/full.json')
    args = parser.parse_args()
    source = (ROOT / 'engine/ink/compositions/InkParts.tsx').read_text(encoding='utf-8')
    volume = float(re.search(r'const METER_SFX_VOLUME = ([\d.]+)', source)[1])
    fps = int(re.search(r'export const FPS = (\d+)', (ROOT / 'engine/ink/compositions/InkProof.tsx').read_text(encoding='utf-8'))[1])
    master, rate, channels = read_pcm(args.master)
    clips = {name: read_pcm(args.sfx / f'meter_{name}.wav') for name in ('up', 'down', 'punch')}
    limits = []
    for shot in json.loads(args.full.read_text(encoding='utf-8'))['shots']:
        meter = shot.get('meter', {})
        if 'punch' not in meter:
            continue
        centre = shot['f0'] / fps
        start = max(0, int((centre - 2) * rate)) * channels
        end = min(len(master), int((centre + 2) * rate) * channels)
        voice = max(map(abs, master[start:end]), default=0)
        direction = 'up' if meter['value'] > meter['from'] else 'down'
        peak = mixed_peak([clips[direction], clips['punch']])
        limit = voice * 10 ** (-6 / 20) / peak if peak else math.inf
        limits.append(limit)
        print(f"f0 {shot['f0']}: voice peak {voice}, scaled mixed SFX peak {peak * volume:.2f}, max volume {limit:.8f}")
    if not limits:
        parser.error('no punched cues in full.json')
    maximum = min(limits)
    print(f'Max volume passing every cue: {maximum:.8f}; METER_SFX_VOLUME = {volume}')
    return int(volume > maximum)


if __name__ == '__main__':
    sys.exit(main())
