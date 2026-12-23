"""Voices for a talking-puppet episode: one take per actor (or part), cut on word times, joined in script order.
usage: talk_voice.py <voice dir> scratch | take <part> | cut <part> | mix <out>
The voice dir holds cast.json (parts, styles, gaps); the script is ../script/script.json = [[id, who, text, style], ...].
Word times always carry the script's own spelling, so picture cues never depend on what the listener heard."""
import base64, difflib, json, pathlib, re, subprocess, sys, time, urllib.error, urllib.request, uuid, wave
import numpy as np
D = pathlib.Path(sys.argv[1]).resolve(); RAW = D/'raw'; RAW.mkdir(exist_ok=True)
S = json.loads((D.parent/'script/script.json').read_text(encoding='utf8')); C = json.loads((D/'cast.json').read_text(encoding='utf8'))
SEC = pathlib.Path.home()/'.secrets'; RATE = 24000; MODEL = 'gemini-3.8-flash-tts'
GAP, TAIL, SAY = C['gap'], C['tail'], C.get('say', {})
norm = lambda t: re.sub(r"[^a-z0-9' ]", ' ', t.lower().replace('’', "'").replace('-', ' ')).split()
# a part takes a range of lines, or exactly its "ids" (a later part replaces the same line of an earlier one in mix)
part = lambda p: [l for l in S if l[0] in C['parts'][p]['ids']] if 'ids' in C['parts'][p] else [l for l in S if l[1] in C['parts'][p]['who'] and C['parts'][p].get('from', '') <= l[0] <= C['parts'][p].get('to', '~')]

def post(url, body, head, tries=4):
    for k in range(tries):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(url, body, {**head, 'User-Agent': 'Mozilla/5.0'}), timeout=300).read())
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
def listen(p):
    b = uuid.uuid4().hex; f = lambda n, v: f'--{b}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode()
    body = f('model', 'whisper-large-v3')+f('response_format', 'verbose_json')+f('timestamp_granularities[]', 'word')+f('language', 'en') + \
        f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode()+p.read_bytes()+f'\r\n--{b}--\r\n'.encode()
    W = post('https://api.groq.com/openai/v1/audio/transcriptions', body, {'Authorization': 'Bearer '+(SEC/'groq_api_key').read_text().strip(), 'Content-Type': f'multipart/form-data; boundary={b}'})['words']
    for a, c in zip(W, W[1:]): c['start'] = max(c['start'], a['end'])   # sometimes a word starts inside the one before
    return W

def take(p):
    c = C['parts'][p]; content = []
    for _, who, t, style in part(p):
        for k, v in SAY.items(): t = t.replace(k, v)
        content.append({'type': 'text', 'text': t+'\n', 'annotations': [{'type': 'speech_metadata', 'style': C['style'][who]+', '+style}]})
    a = find(post('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps({'model': MODEL, 'input': [{'type': 'user_input', 'content': content}],
        'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': c['voice']}]}}).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': (SEC/'gemini_api_key').read_text().strip()}))
    if not a: raise SystemExit('no audio')
    raw = base64.b64decode(a); w = RAW/f'{p}.wav'
    w.write_bytes(raw) if raw[:4] == b'RIFF' else save(w, np.frombuffer(raw, np.int16).astype(np.float32)/32768)
    (RAW/f'{p}.heard.json').write_text(json.dumps(listen(w))); cut(p)

def cut(p):
    """Match the script's words to what was heard; words the listener missed get times between their neighbours."""
    lines = part(p); au = load(RAW/f'{p}.wav'); W = json.loads((RAW/f'{p}.heard.json').read_text())
    want = [(w, li, wi) for li, l in enumerate(lines) for wi, w in enumerate(l[2].split()) if norm(w)]
    a = [(n, k) for k, (w, _, _) in enumerate(want) for n in norm(w)]; b = [(n, j) for j, w in enumerate(W) for n in norm(w['word'])]
    m = {}
    for blk in difflib.SequenceMatcher(None, [x for x, _ in a], [x for x, _ in b], autojunk=False).get_matching_blocks():
        for k in range(blk.size): m.setdefault(a[blk.a+k][1], b[blk.b+k][1])
    T = [None]*len(want)
    for k, j in m.items(): T[k] = [W[j]['start'], W[j]['end']]
    k = 0
    while k < len(T):
        if T[k] is None:
            e = k
            while e < len(T) and T[e] is None: e += 1
            lo = T[k-1][1] if k else 0; hi = T[e][0] if e < len(T) else len(au)/RATE
            for q in range(k, e): T[q] = [lo+(hi-lo)*(q-k)/(e-k), lo+(hi-lo)*(q-k+1)/(e-k)]
            k = e
        else: k += 1
    db = lambda t: 20*np.log10(np.sqrt(np.mean(au[int(t*RATE):int((t+.02)*RATE)]**2)+1e-12))
    first = [[t for t, (_, li, _) in zip(T, want) if li == i] for i in range(len(lines))]; edge = [0.]
    for x, y in zip(first, first[1:]):                # boundary = quietest 20 ms between two lines
        ts = np.arange(max(x[-1][1]-.1, x[-1][0]+.05), max(y[0][0]+.05, x[-1][1]+.02), .01); edge.append(float(min(ts, key=db)))
    edge.append(len(au)/RATE-.03); out = {}
    for i, l in enumerate(lines):
        loud = [t for t in np.arange(edge[i], edge[i+1], .01) if db(t) > -45]; s, e = max(edge[i], loud[0]-.05), min(edge[i+1], loud[-1]+.12)
        ws = [{'w': l[2].split()[wi], 't': min(max(t[0], s), e), 'e': min(max(t[1], s), e)} for t, (_, li, wi) in zip(T, want) if li == i]
        out[l[0]] = {'s': s, 'e': e, 'words': ws}
    (RAW/f'{p}.cuts.json').write_text(json.dumps(out)); miss = [want[k][0] for k in range(len(want)) if k not in m]
    print(f'{p}: {len(au)/RATE:.1f}s, {len(want)} words, not heard as written: {miss}', flush=True)

def write(name, tl, seconds, cast): (D/f'{name}.json').write_text(json.dumps({'cast': cast, 'seconds': round(seconds, 3), 'lines': tl}, indent=1, ensure_ascii=False), encoding='utf8')
def joined(clip):
    """clip(id) -> (audio or None, seconds, words from 0)"""
    parts, tl, t = [np.zeros(int(.15*RATE))], [], .15
    for k, (i, who, text, _) in enumerate(S):
        a, d, ws = clip(i, who, text); gap = 0 if k == 0 else GAP.get(i, .2); t += gap; parts += [np.zeros(int(gap*RATE)), a]
        tl.append({'id': i, 'who': who, 'text': text, 'start': round(t, 3), 'end': round(t+d, 3), 'words': [{'w': w['w'], 't': round(t+w['t'], 3), 'e': round(t+w['e'], 3)} for w in ws]}); t += d
    return np.concatenate(parts+[np.zeros(int(TAIL*RATE))]), tl, t+TAIL
def mp3(name, a):
    save(D/f'{name}.wav', a); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(D/f'{name}.wav'), '-af', 'alimiter=limit=0.9' if name == 'scratch' else 'alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5', '-b:a', '32k' if name == 'scratch' else '160k', str(D/f'{name}.mp3')], check=True)

def scratch():
    """Silent take with guessed word times (about 150 words a minute), so drawing can start before the real voices exist."""
    def clip(i, who, text):
        t, ws = .03, []
        for w in text.split(): d = .13+.045*len(w); ws.append({'w': w, 't': t, 'e': t+d}); t += d+(.32 if w[-1] in '.!?' else .14 if w[-1] in ',:' else 0)
        t = ws[-1]['e']+.1; return np.zeros(int(t*RATE)), t, ws
    a, tl, sec = joined(clip); write('scratch', tl, sec, 'silent'); mp3('scratch', a); print(f'scratch {sec:.1f}s')
def mix(name):
    cuts = {i: (p, c) for p in C['parts'] for i, c in json.loads((RAW/f'{p}.cuts.json').read_text()).items()}; au = {p: load(RAW/f'{p}.wav') for p in C['parts']}
    def clip(i, who, text):
        p, c = cuts[i]; a = au[p][int(c['s']*RATE):int(c['e']*RATE)].copy(); a *= .13/np.sqrt(np.mean(a[np.abs(a) > .02]**2)); f = int(.008*RATE); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
        return a, len(a)/RATE, [{'w': w['w'], 't': w['t']-c['s'], 'e': w['e']-c['s']} for w in c['words']]
    a, tl, sec = joined(clip); write(name, tl, sec, {p: c['voice'] for p, c in C['parts'].items()}); mp3(name, a*.9); print(f'{name} {sec:.1f}s')

{'take': take, 'cut': cut, 'mix': mix, 'scratch': scratch}[sys.argv[2]](*sys.argv[3:])
