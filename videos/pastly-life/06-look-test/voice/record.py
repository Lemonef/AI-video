"""Record each speaker in one Gemini take, cut it into lines on word times, join the lines in script order.
usage: record.py take <speaker> <voice>   |   record.py cut <speaker> <voice> (same recording, new cuts)   |   record.py mix <out> N=<voice> A=<voice> S=<voice> C=<voice>"""
import base64, difflib, io, json, os, pathlib, re, subprocess, sys, time, urllib.error, urllib.request, uuid, wave
import numpy as np
D = pathlib.Path(__file__).resolve().parent; SET = os.environ.get('SCRIPT', '')   # '' = script.json, '_v2' = script_v2.json
RAW = D/f'raw{SET}'; RAW.mkdir(exist_ok=True)
S = json.loads((D/f'script{SET}.json').read_text(encoding='utf8'))
SEC = pathlib.Path.home()/'.secrets'; RATE = 24000
SAY = {'Coenus': 'Seenus'}                       # spoken the usual English way
HEARD = {'sinus': 'coenus', 'seenus': 'coenus'}  # how the listener spells it
BASE = {'N': 'energetic young storyteller talking to a friend, ', 'A': 'theatrical overconfident young king, comedy cartoon acting, ',
        'S': 'deadpan worn-out soldier, comedy, ', 'C': 'older gravelly veteran, '}
TAIL = 2.3 if SET else .8                        # silence after the last word
GAP = {'s1': .35, 's3': .4, 'n3': .7, 'c1': .7, 'a6': .9, 's4': .55, 'n6': .5,
       't1': .7, 'q1': .6, 'h1': .9, 'w1': .35, 'b1': .7, 'a5': 1.3, 'd1': .7, 'd2': .6, 'a8': 1.0, 's5': .5, 'd3': .8, 'a9': 1.6, 's6': .7, 'a10': 1.6, 'n8': 1.0, 's7': .7, 'a11': .5}   # comic beats; other lines follow at .2 s
norm = lambda t: [HEARD.get(w, w) for w in re.sub(r"[^a-z' ]", ' ', t.lower().replace('’', "'")).split()]

def post(url, body, head, tries=4):
    for k in range(tries):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(url, body, {**head, 'User-Agent': 'Mozilla/5.0'}), timeout=200).read())
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf8', 'replace')[:300]
            if e.code < 500 or k == tries-1: raise SystemExit(f'HTTP {e.code} {msg}')
            time.sleep(4*(k+1))

def find(o):
    if isinstance(o, dict):
        if isinstance(o.get('data'), str) and len(o['data']) > 1000: return o['data']
        o = list(o.values())
    if isinstance(o, list):
        for v in o:
            r = find(v)
            if r: return r

def load(p):
    with wave.open(str(p)) as w: assert w.getframerate() == RATE and w.getnchannels() == 1; return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)/32768
def save(p, a):
    with wave.open(str(p), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes((np.clip(a, -1, 1)*32767).astype(np.int16).tobytes())

def words(p):
    b = uuid.uuid4().hex; f = lambda n, v: f'--{b}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode()
    body = f('model', 'whisper-large-v3')+f('response_format', 'verbose_json')+f('timestamp_granularities[]', 'word')+f('language', 'en') + \
        f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode()+p.read_bytes()+f'\r\n--{b}--\r\n'.encode()
    return post('https://api.groq.com/openai/v1/audio/transcriptions', body, {'Authorization': 'Bearer '+(SEC/'groq_api_key').read_text().strip(), 'Content-Type': f'multipart/form-data; boundary={b}'})['words']

def take(who, voice):
    lines = [l for l in S if l[1] == who]; content = []
    for _, _, t, style in lines:
        for k, v in SAY.items(): t = t.replace(k, v)
        content.append({'type': 'text', 'text': t+'\n', 'annotations': [{'type': 'speech_metadata', 'style': BASE[who]+style}]})
    d = post('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps({'model': 'gemini-3.8-flash-tts', 'input': [{'type': 'user_input', 'content': content}],
        'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': voice}]}}).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': (SEC/'gemini_api_key').read_text().strip()})
    a = find(d)
    if not a: raise SystemExit('no audio '+str(d)[:300])
    raw = base64.b64decode(a); p = RAW/f'{who}_{voice}.wav'
    p.write_bytes(raw) if raw[:4] == b'RIFF' else save(p, np.frombuffer(raw, np.int16).astype(np.float32)/32768)
    (RAW/f'{who}_{voice}.json').write_text(json.dumps(words(p))); cut(who, voice)

def cut(who, voice):
    lines = [l for l in S if l[1] == who]; p = RAW/f'{who}_{voice}.wav'; W = json.loads((RAW/f'{who}_{voice}.json').read_text())
    for a, b in zip(W, W[1:]): b['start'] = max(b['start'], a['end'])   # the listener sometimes starts a word inside the one before
    (RAW/f'{who}_{voice}.json').write_text(json.dumps(W))
    want = [(w, i) for i, l in enumerate(lines) for w in norm(l[2])]; got = [(norm(w['word']) or [''])[0] for w in W]
    m = {}
    for blk in difflib.SequenceMatcher(None, [w for w, _ in want], got, autojunk=False).get_matching_blocks():
        for k in range(blk.size): m[blk.a+k] = blk.b+k
    miss = [w for k, (w, _) in enumerate(want) if k not in m]
    au = load(p); cuts = {}; first = []
    for i, l in enumerate(lines):
        ks = [m[k] for k, (_, j) in enumerate(want) if j == i and k in m]
        if not ks: raise SystemExit(f'{who}_{voice}: line {l[0]} not heard; got {got}')
        first.append((W[ks[0]]['start'], W[ks[-1]]['end']))
    db = lambda t: 20*np.log10(np.sqrt(np.mean(au[int(t*RATE):int((t+.02)*RATE)]**2)+1e-12))
    edge = [0.]
    for (_, e), (s, _) in zip(first, first[1:]):     # boundary = quietest 20 ms between the two lines
        ts = np.arange(max(e-.1, 0), max(s+.05, e+.02), .01); edge.append(float(min(ts, key=db)))
    edge.append(len(au)/RATE-.02)
    for i, l in enumerate(lines):
        loud = [t for t in np.arange(edge[i], edge[i+1], .01) if db(t) > -45]
        cuts[l[0]] = [max(edge[i], loud[0]-.05), min(edge[i+1], loud[-1]+.12)]
    (RAW/f'{who}_{voice}.cuts.json').write_text(json.dumps(cuts))
    print(f'{who}_{voice}: {len(au)/RATE:.1f}s, not matched: {miss}, heard: {" ".join(got)}', flush=True)

def mix(out, cast):
    parts = []; tl = []; t = .15; parts.append(np.zeros(int(t*RATE)))
    level = lambda a: np.sqrt(np.mean(a[np.abs(a) > .02]**2))
    for k, (i, who, text, _) in enumerate(S):
        n = f'{who}_{cast[who]}'; s, e = json.loads((RAW/f'{n}.cuts.json').read_text())[i]; a = load(RAW/f'{n}.wav')[int(s*RATE):int(e*RATE)].copy()
        a *= .13/level(a); f = int(.008*RATE); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
        gap = 0 if k == 0 else GAP.get(i, .2); parts.append(np.zeros(int(gap*RATE))); t += gap
        ws = [{'w': 'Coenus' if norm(w['word']) == ['coenus'] else w['word'].strip(), 't': round(t+w['start']-s, 3), 'e': round(t+w['end']-s, 3)} for w in json.loads((RAW/f'{n}.json').read_text()) if w["start"] < e-.02 and w["end"] > s+.1]
        tl.append({'id': i, 'who': who, 'text': text, 'start': round(t, 3), 'end': round(t+len(a)/RATE, 3), 'words': ws}); parts.append(a); t += len(a)/RATE
    parts.append(np.zeros(int(TAIL*RATE))); save(D/f'{out}.wav', np.concatenate(parts)*.9)
    (D/f'{out}.json').write_text(json.dumps({'cast': cast, 'seconds': round(t+TAIL, 3), 'lines': tl}, indent=1), encoding='utf8')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(D/f'{out}.wav'), '-af', 'alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5', '-b:a', '160k', str(D/f'{out}.mp3')], check=True)
    print(out, f'{t+TAIL:.1f}s')

if sys.argv[1] in ('take', 'cut'): globals()[sys.argv[1]](*sys.argv[2:])
else: mix(sys.argv[2], dict(a.split('=') for a in sys.argv[3:]))
