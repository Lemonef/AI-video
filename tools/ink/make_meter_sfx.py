"""Synthesize the full cut's procedural meter and cold-open cues with ffmpeg."""
import argparse
from pathlib import Path
import re
import shutil
import subprocess
import wave

from make_ep02_min1_shots import ROOT, PUNCH_IN, METER_TWEEN

DEFAULT_OUT = ROOT / 'videos/pastly-life/02-blackbeard-ink/assets/sfx'
FPS = int(re.search(r'export const FPS = (\d+)', (ROOT / 'engine/ink/compositions/InkProof.tsx').read_text(encoding='utf-8'))[1])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', type=Path, default=DEFAULT_OUT)
    args = parser.parse_args()
    encoder = shutil.which('ffmpeg')
    if not encoder:
        parser.exit(1, 'ffmpeg encoder binary not found on PATH\n')
    args.out.mkdir(parents=True, exist_ok=True)
    swell, duration = PUNCH_IN / FPS, METER_TWEEN / FPS
    # A fifth above 660 Hz; each note has its own fast exponential decay.
    graphs = {
        'meter_up.wav': "aevalsrc=0.24*sin(2*PI*660*t)*exp(-35*t)+0.24*sin(2*PI*(660*3/2)*(t-0.12))*exp(-35*(t-0.12))*gte(t\\,0.12):d=0.32",
        'meter_down.wav': 'aevalsrc=0.3*sin(2*PI*(820*t-700*t*t))*exp(-12*t):d=0.36',
        # Cold open (Zen 2026-11-30): a low falling-sine thud under each slammed word, and one lub-dub heartbeat
        # on the black before the first word. Both sit below the voice band (<100 Hz) so they never mask it.
        'slam_thud.wav': 'aevalsrc=0.8*sin(2*PI*(95*t-45*t*t))*exp(-9*t):d=0.45',
        'heartbeat.wav': "aevalsrc=0.7*sin(2*PI*55*t)*exp(-18*t)+0.55*sin(2*PI*50*(t-0.22))*exp(-18*(t-0.22))*gte(t\\,0.22):d=0.6",
        'meter_punch.wav': f'anoisesrc=d={duration}:c=pink:a=0.4:seed=42,highpass=f=450,lowpass=f=3200,afade=t=in:d={swell},afade=t=out:st={swell}:d={duration-swell}',
    }
    # End one sample before the tween boundary so the whoosh is strictly under 0.6 s.
    for name, graph in graphs.items():
        target = args.out / name
        command = [encoder, '-y', '-v', 'error', '-f', 'lavfi', '-i', graph,
                   '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le']
        if name == 'meter_punch.wav':
            command += ['-t', str(duration - 1 / 48000)]
        subprocess.run(command + [str(target)], stdin=subprocess.DEVNULL, check=True)
        with wave.open(str(target)) as clip:
            print(f'{name}: {clip.getnframes() / clip.getframerate():.6f} s')


if __name__ == '__main__':
    main()
