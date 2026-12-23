"""Shared mixer for talking-puppet episodes: music and effects hang on the take's word times. Real recordings only (skills/sound).
An episode's sound/mix.py makes a Mix, places clips with music()/fx() and calls finish(). Levels are dBFS rms of the sounding part."""
import json, pathlib, re, subprocess, wave
import numpy as np
SR = 48000
db = lambda x: 10**(x/20)
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def rms(a):   # the threshold follows the clip's own peak, some sources are very quiet
    if not len(a): return 1e-9
    e = np.abs(a).max(1); m = e > .05*max(e.max(), 1e-9); return float(np.sqrt(np.mean(a[m]**2))) if m.any() else 1e-9
def big(a):   # a dozen people -> a crowd: shifted copies and a short outdoor echo
    o = a.copy()
    for d, g in ((.047, .8), (.113, .7), (.19, .55), (.31, .35)): k = int(d*SR); o[k:] += g*a[:-k, ::-1]
    return o
def probe(f): return json.loads(re.findall(r'\{[^{}]*\}', subprocess.run(['ffmpeg', '-hide_banner', '-i', str(f), '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])

def lufs(a):   # loudness as the ear hears it; an rms average over the whole video hides one loud song
    p = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=a.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', p)[-1])

class Mix:
    VOICE = -20.
    MUSIC_GAP = 19.   # every song sits at least this many LU under the voices spoken over it (Zen 12-21 and 12-23: "music too loud")
    def __init__(s, take):
        s.take = pathlib.Path(take); d = json.loads(s.take.with_suffix('.json').read_text(encoding='utf8')); s.L = {l['id']: l for l in d['lines']}; s.sec = d['seconds']
        s.N = int(s.sec*SR); s.bed = np.zeros((s.N, 2), np.float32); s.eff = np.zeros((s.N, 2), np.float32); s.log = []
        v = load(s.take.with_suffix('.wav')); v = np.pad(v, ((0, max(0, s.N-len(v))), (0, 0)))[:s.N]; s.voice = v*(db(s.VOICE)/rms(v))
    def start(s, i): return s.L[i]['start']
    def end(s, i): return s.L[i]['end']
    def cue(s, i, w, k=0):
        t = [x['t'] for x in s.L[i]['words'] if norm(x['w']) == norm(w)]
        if k >= len(t): raise SystemExit(f'no cue {i}/{w}/{k}')
        return t[k]
    def put(s, track, a, t, level, dur=None, fin=.004, fout=.05, skip=0., speed=1.):
        a = a[int(skip*SR):]
        if speed != 1: x = np.arange(0, len(a)-1, speed); a = np.stack([np.interp(x, np.arange(len(a)), a[:, c]) for c in (0, 1)], 1).astype(np.float32)
        if dur is not None:
            if dur <= .02: return
            a = np.tile(a, (int(np.ceil(dur*SR/len(a))), 1))[:int(dur*SR)]
        a = a*(db(level)/rms(a)); i, o = min(int(fin*SR), len(a)//2), min(int(fout*SR), len(a)//2)
        a[:i] *= np.linspace(0, 1, i)[:, None]; a[len(a)-o:] *= np.linspace(1, 0, o)[:, None]
        p = int(max(t, 0)*SR); a = a[:max(0, s.N-p)]; track[p:p+len(a)] += a
    def music(s, a, t0, t1, level=-16, fin=.3, fout=.3, skip=0.):
        one = np.zeros_like(s.bed); s.put(one, a, t0, s.VOICE+level, t1-t0, fin, fout, skip); i, j = int(max(t0, 0)*SR), int(t1*SR)
        gap = lufs(s.voice[i:j])-lufs(one[i:j]) if t1-t0 > 1 else s.MUSIC_GAP
        s.bed += one*db(min(0., gap-s.MUSIC_GAP))   # only ever turns a song down
    def fx(s, name, a, t, level=-8, dur=None, **k): s.log.append((round(t, 2), name)); s.put(s.eff, a, t, s.VOICE+level, dur, **k)
    def finish(s, picture, out):
        v = s.voice
        x = v+s.bed+s.eff; x *= .9/max(.9, np.abs(x).max()); tmp = pathlib.Path(out).with_suffix('.mix.wav')
        with wave.open(str(tmp), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
        gain = -14-float(probe(tmp)['input_i']); pic = ['-i', str(picture)] if picture else []; m = ['-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-shortest'] if picture else []
        subprocess.run(['ffmpeg', '-y', '-v', 'error', *pic, '-i', str(tmp), *m, '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit={db(-3):.3f}:attack=2:release=60:level=false,aresample=48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', str(out)], check=True)
        tmp.unlink(); r = probe(out); lu = lambda a: 20*np.log10(rms(a))
        print(f"{len(s.log)} effects, loudness {r['input_i']} LUFS, peak {r['input_tp']} dBTP, voice over music {lu(v)-lu(s.bed):.1f} dB, voice over effects {lu(v)-lu(s.eff):.1f} dB")
