"""Voice + music + sound effects for the ep06 look test; every cue comes from the take's word times.
usage: mix.py <take> <picture.mp4> <out.mp4>"""
import json, pathlib, re, subprocess, sys
import numpy as np
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[4]; TEST = ROOT/'videos/pastly-life/06-look-test'
E4 = ROOT/'videos/pastly-life/04-pompeii-ink/assets/sfx'; E5 = ROOT/'videos/pastly-life/05-alexander-ink/assets/sfx/openverse'; SH = ROOT/'engine/shared/sfx'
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

S = {n: load(SH/f'{n}.wav') for n in ('pop', 'swish', 'whoosh', 'click', 'tick', 'impact', 'boom', 'crickets', 'wind', 'riser', 'stinger')}
S |= {'steps': load(E5/'sand-steps-1.mp3'), 'waves': load(E5/'sea-waves-1.mp3'), 'water': load(E5/'water-pour-0.ogg'), 'cheer': load(E5/'crowd-cheer-1.ogg'), 'fire': load(E4/'openverse/lamp-fire-0.mp3')}
M = {n: load(E4/f'music/{n}.mp3') for n in ('pizzicato', 'curious', 'cute-happy', 'sad-piano')}
rng = np.random.default_rng(6); n = int(.09*SR)
clap = np.repeat((rng.normal(size=n)*np.exp(-np.arange(n)/SR*70))[:, None], 2, 1).astype(np.float32)

# music: one comic bed, silence for the silence, a straight piano for the speech, joy at the end
VOICE = -20.; MUSIC = VOICE-17
lose, quiet, piano, clapT, wild, still = cue('n1', 'lose'), start('n3'), start('c1'), start('n4'), start('n7'), cue('n7', "don't", 1)
put(bed, M['pizzicato'], 0, MUSIC, lose, fout=.06)
put(bed, M['pizzicato'], start('a1'), MUSIC, quiet-start('a1')-.1, fout=.08)
put(bed, M['sad-piano'], piano-.2, MUSIC-1, clapT-piano+1.2, fin=.6, fout=1.4)
put(bed, M['curious'], start('n5'), MUSIC, start('n6')-start('n5')-.2, fin=.2, fout=.5)
put(bed, M['curious'], start('n6'), MUSIC-1, wild-start('n6'), skip=12, fin=.2, fout=.2)
put(bed, M['cute-happy'], wild, MUSIC+2, cue('n7', 'you', 1)-wild+.1, fout=.12)

X = VOICE-9                                                       # normal effect level, below the voice
put(fx, S['steps'], 0, X-3, cue('n1', 'great'), fout=.2); put(fx, S['pop'], cue('n1', 'alexander'), X); put(fx, S['whoosh'], cue('n1', 'conquered'), X-3); put(fx, S['impact'], lose, X+3)
put(fx, S['swish'], cue('a1', 'news')-.12, X); put(fx, S['swish'], cue('a1', 'going'), X-2); put(fx, S['whoosh'], cue('a1', 'further'), X)
put(fx, S['waves'], cue('a2', 'little'), X-1, start('n2')-cue('a2', 'little'), fin=.05, fout=.15); put(fx, S['whoosh'], cue('a2', 'little'), X-1)
a, b = cue('n2', 'marching'), cue('n2', 'india')
for k in range(8): put(fx, S['swish'], a+(b-a)*(k+.5)/8.6, X-7, speed=1+.05*k)
put(fx, S['impact'], b+.35, X+1)
for w in ('rich', 'brave', 'more'): put(fx, S['swish'], cue('a3', w)-.08, X)
for k, w in enumerate(('elephants', 'than', 'anyone')): put(fx, S['pop'], cue('a3', w), X-2, speed=1+.15*k)
put(fx, S['click'], cue('s3', 'elephants')+.35, X+2); put(fx, S['whoosh'], cue('a4', 'anybody'), X-3)
put(fx, S['crickets'], quiet, X-5, cue('n3', 'and')-quiet, fin=.3, fout=.3); put(fx, S['wind'], quiet, X-7, cue('n3', 'and')-quiet, fin=.3, fout=.3)
put(fx, S['steps'], cue('n3', 'one'), X-3, .9, fout=.2); put(fx, S['pop'], cue('n3', 'officer')+.6, X)
for period, off in ((11, .0), (13, .1), (15, .05)):
    for t in np.arange(clapT+off, L['n4']['end'], period/30): put(fx, clap*rng.uniform(.7, 1), t, X-5)
put(fx, S['water'], cue('n4', 'crying'), X-2, start('a5')-cue('n4', 'crying'), fout=.1)
put(fx, S['boom'], cue('a5', 'fine'), X+3); put(fx, S['whoosh'], cue('a5', 'then'), X-2)
for t in (0., .38): put(fx, S['impact'], cue('a5', 'go')+t, X-5)
tent = cue('n5', 'tent')
for t in np.arange(start('n5')+.2, tent-.5, .45): put(fx, S['impact'], t, X-6)
put(fx, S['swish'], tent, X+1); put(fx, S['click'], tent+.25, X+1)
a, b = cue('n5', 'about'), start('a6')
for k in range(6): put(fx, S['whoosh'], a+(b-a)*k/6, X-7, speed=1.25)
put(fx, S['pop'], start('a6')-.03, X); put(fx, S['fire'], start('s4')-.3, X-8, start('n6')-start('s4')+.2, fin=.1, fout=.2)
put(fx, S['riser'], cue('n6', 'signs')-.1, X-4, cue('n6', 'bad')-cue('n6', 'signs')+.1); put(fx, S['stinger'], cue('n6', 'bad'), X)
put(fx, S['pop'], cue('a7', 'not'), X-2); put(fx, S['whoosh'], [x['t'] for x in L['a7']['words']][-1], X-2)
put(fx, S['cheer'], wild, X+2, cue('n7', 'you', 1)-wild+.4, fin=.05, fout=.4); put(fx, S['steps'], cue('n7', 'you', 1), X-3, still-cue('n7', 'you', 1), fout=.2, speed=1.3)
put(fx, S['wind'], still, X-6, D['seconds']-still, fin=.2, fout=.4)
for k, g in enumerate(np.cumsum([0, .1, .12, .15, .2])): put(fx, S['tick'], still+.1+g, X-3-k)

v = load(TEST/f'voice/{take}.wav'); v = np.pad(v, ((0, max(0, N-len(v))), (0, 0)))[:N]; v *= db(VOICE)/rms(v)
tmp = pathlib.Path(out).with_suffix('.wav'); import wave
mixd = np.clip(v+bed+fx, -1, 1)
with wave.open(str(tmp), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mixd*32767).astype(np.int16).tobytes())
probe = lambda f: json.loads(re.findall(r'\{[^{}]*\}', subprocess.run(['ffmpeg', '-hide_banner', '-i', str(f), '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
gain = -14-float(probe(tmp)['input_i'])
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', picture, '-i', str(tmp), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'volume={gain:.2f}dB,alimiter=limit={db(-2.5):.3f}:level=false', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-shortest', out], check=True)
tmp.unlink(); r = probe(out); lu = lambda x: 20*np.log10(rms(x))
print(f"loudness {r['input_i']} LUFS, peak {r['input_tp']} dBTP, voice over music {lu(v)-lu(bed):.1f} dB, voice over effects {lu(v)-lu(fx):.1f} dB")
