"""Voice + music + sound effects for the ep06 look test; every cue comes from the take's word times. Real recordings only.
usage: mix.py <take> <picture.mp4> <out.mp4>"""
import json, pathlib, re, subprocess, sys
import numpy as np
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[4]; TEST = ROOT/'videos/pastly-life/06-look-test'
E4 = ROOT/'videos/pastly-life/04-pompeii-ink/assets/sfx'; E5 = ROOT/'videos/pastly-life/05-alexander-ink/assets/sfx/openverse'
take, picture, out = sys.argv[1:4]
D = json.loads((TEST/f'voice/{take}.json').read_text(encoding='utf8')); L = {l['id']: l for l in D['lines']}
N = int(D['seconds']*SR); bed = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32)
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
db = lambda x: 10**(x/20)

def cue(i, w, k=0): return [x['t'] for x in L[i]['words'] if norm(x['w']) == norm(w)][k]
def start(i): return L[i]['start']
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def rms(a):   # level of the sounding part; the threshold follows the clip's own peak, some sources are very quiet
    e = np.abs(a).max(1); m = e > .05*e.max(); return float(np.sqrt(np.mean(a[m]**2)))
def put(track, a, t, level, dur=None, fin=.004, fout=.05, skip=0., speed=1.):
    """level = dBFS rms of the sounding part"""
    a = a[int(skip*SR):]
    if speed != 1: x = np.arange(0, len(a)-1, speed); a = np.stack([np.interp(x, np.arange(len(a)), a[:, c]) for c in (0, 1)], 1).astype(np.float32)
    if dur: a = np.tile(a, (int(np.ceil(dur*SR/len(a))), 1))[:int(dur*SR)] if len(a) < dur*SR else a[:int(dur*SR)]
    a = a*(db(level)/rms(a)); i, o = min(int(fin*SR), len(a)//2), min(int(fout*SR), len(a)//2)
    a[:i] *= np.linspace(0, 1, i)[:, None]; a[len(a)-o:] *= np.linspace(1, 0, o)[:, None]
    s = int(max(t, 0)*SR); a = a[:max(0, N-s)]; track[s:s+len(a)] += a

Y = TEST/'sound/yt'                                             # YouTube Audio Library, see yt/SOURCES.json
S = {n: load(Y/f'{f}.mp3') for n, f in dict(cheer='battle-crowd-celebration', crowd='team-cheer', whoosh='rake-swing-whoosh-close', boing='cartoon-boing',
     thunk='cartoon-metal-thunk', roll='drum-roll', wind='wind-quiet-creaks', stab='metal-strike-on-wood', stomp='footsteps-dirt').items()}
S['army'] = load(E5/'crowd-cheer-1.ogg')
def big(a):   # a dozen people -> an army: three shifted copies and a short outdoor echo
    o = a.copy()
    for d, g in ((.047, .8), (.113, .7), (.19, .55), (.31, .35)): k = int(d*SR); o[k:] += g*a[:-k, ::-1]
    return o
for n in ('cheer', 'crowd', 'army'): S[n] = big(S[n])
M = {'comic': load(Y/'quirk-n-twerk.mp3'), 'wait': load(Y/'tiptoe.mp3'), 'party': load(Y/'oaxacan-tradition.mp3'), 'piano': load(E4/'music/sad-piano.mp3'), 'dark': load(E5.parent/'music/tension.ogg')}

# Direction: one lead sound per moment. Funny = plucked strings; fear = everything stops; joy = brass band; every joke lands in silence.
VOICE = -20.; MUSIC = VOICE-16
lose, spear, desert, stand = cue('n1', 'lose'), cue('t1', 'spear'), cue('a11', 'desert'), cue('n8', 'standing')
burst, again = L['a10']['end']+10/30, L['n8']['end']+.1
put(bed, M['comic'], 0, MUSIC, lose, fout=.06)
put(bed, M['comic'], start('a1'), MUSIC, L['a4']['end']-start('a1')+.1, skip=lose, fout=.1)
put(bed, M['dark'], start('t1')-.2, MUSIC-2, spear-start('t1')+.2, fin=.8, fout=.05)
put(bed, M['piano'], start('c1')-.2, MUSIC-1, start('b1')-start('c1')+.4, fin=.6, fout=.9)
put(bed, M['wait'], start('d1')-.1, MUSIC, L['s5']['end']-start('d1')+.2, fout=.12)
put(bed, M['party'], burst, MUSIC+5, stand-burst, fout=.03)
put(bed, M['party'], again, MUSIC+5, desert-again, skip=stand-burst, fout=.03)

X = VOICE-8                                                       # effect level, below the voice
put(fx, S['thunk'], cue('n2', 'india')+.35, X-2, 1.2, skip=1.85, fout=.4)
for w in ('brave', 'more'): put(fx, S['whoosh'], cue('a3', w)-.1, X-7, skip=.15)
put(fx, S['stab'], spear+.05, X+3, .9, skip=1.45, fout=.3); put(fx, S['thunk'], spear+.05, X+7, 1.3, skip=1.85, fout=.5, speed=.6)
put(fx, S['wind'], spear+.6, X-7, start('w1')-spear-.6, fin=.8, fout=.4)
put(fx, S['boing'], cue('w1', 'down'), X-4)
put(fx, S['wind'], start('b1')-.1, X-7, start('a5')-start('b1'), skip=20, fin=.4, fout=.05)
put(fx, S['stomp'], L['a5']['end']-.1, X-2, start('d1')-L['a5']['end'], skip=2.55, fout=.2)
put(fx, S['roll'], start('d3'), X-7, start('a9')-start('d3')-.1, skip=1.9, fin=1.2, fout=.05)
put(fx, S['army'], burst, X+2, stand-burst, fin=.02, fout=.03); put(fx, S['cheer'], burst, X+2, stand-burst, skip=.35, fin=.02, fout=.03)
put(fx, S['crowd'], burst, X-1, stand-burst, skip=2, fin=.02, fout=.03)
put(fx, S['cheer'], again, X+1, desert-again, skip=8, fin=.02, fout=.03); put(fx, S['army'], again, X-2, desert-again, skip=4, fin=.02, fout=.03); put(fx, S['crowd'], again, X-4, desert-again, skip=10, fin=.02, fout=.03)
put(fx, S['wind'], desert+.1, X-5, D['seconds']-desert-.4, skip=40, fin=.3, fout=.2)
put(fx, S['thunk'], L['a11']['end']+12/30, X, 1.1, skip=5.2, fout=.4)

v = load(TEST/f'voice/{take}.wav'); v = np.pad(v, ((0, max(0, N-len(v))), (0, 0)))[:N]; v *= db(VOICE)/rms(v)
tmp = pathlib.Path(out).with_suffix('.wav'); import wave
mixd = v+bed+fx; mixd *= .9/max(.9, np.abs(mixd).max())
with wave.open(str(tmp), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mixd*32767).astype(np.int16).tobytes())
probe = lambda f: json.loads(re.findall(r'\{[^{}]*\}', subprocess.run(['ffmpeg', '-hide_banner', '-i', str(f), '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
gain = -14-float(probe(tmp)['input_i'])
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', picture, '-i', str(tmp), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit={db(-3):.3f}:attack=2:release=60:level=false,aresample=48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-shortest', out], check=True)
tmp.unlink(); r = probe(out); lu = lambda x: 20*np.log10(rms(x))
print(f"loudness {r['input_i']} LUFS, peak {r['input_tp']} dBTP, voice over music {lu(v)-lu(bed):.1f} dB, voice over effects {lu(v)-lu(fx):.1f} dB")
