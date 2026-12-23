"""Rough climax take for a draft: recorded lines cut out of v1, re-used lines from earlier scenes, silence for lines not recorded yet.
usage (from the voice folder): python -X utf8 draft/chase_take.py  ->  chase.json, chase.wav, chase.mp3"""
import json, subprocess, wave
import numpy as np

v = json.load(open('v1.json', encoding='utf8')); L = {l['id']: l for l in v['lines']}
with wave.open('v1.wav') as w:
    sr = w.getframerate(); wav = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype('float32')
# id in the draft, line in v1 (None = not recorded yet), how many words of it, seconds of silence after it, new text + seconds
plan = [
    ('i05', 'i05', None, .6), ('i06', 'i06', None, .7), ('i07', 'i07', None, .9), ('i08', 'i08', None, 1.3),
    ('m01', None, ('P', 'Boss?', .7), 6.0),
    ('m02', None, ('B', 'The ship! Get to the ship!', 1.8), 5.0),
    ('m03', None, ('N', "You run. Don't look back. You looked back.", 3.6), 5.0),
    ('m04', None, ('B', 'The rope! Cut the rope!', 1.6), 4.5),
    ('m05', None, ('B', 'Ha! We made it! He will never find us!', 3.0), 4.8),
    ('m06', 'i09', None, 3.2), ('m07', 'i10', None, 1.2), ('m08', 'i11', None, 2.4),
]
t, parts, lines = .3, [np.zeros((int(.3*sr),)+wav.shape[1:], 'float32')], []
for new, old, spec, gap in plan:
    if old:
        src = L[old]; words = src['words'][:spec] if spec else src['words']
        a, b = src['start'], words[-1]['e'] if spec else src['end']
        clip = wav[int((a-.04)*sr):int((b+.06)*sr)].copy()
        n = int(.02*sr); ramp = np.linspace(0, 1, n, dtype='float32').reshape((-1,)+(1,)*(wav.ndim-1))
        clip[:n] *= ramp; clip[-n:] *= ramp[::-1]
        words = [{'w': w['w'], 't': round(t+.04+w['t']-a, 3), 'e': round(t+.04+w['e']-a, 3)} for w in words]
        who, text = src['who'], ' '.join(w['w'] for w in words)
    else:
        who, text, sec = spec
        clip = np.zeros((int(sec*sr),)+wav.shape[1:], 'float32')
        ws = text.split(); size = [len(w)+(5 if w[-1] in '.?!' else 2 if w[-1] == ',' else 1) for w in ws]
        k, at, words = sec/sum(size), t, []
        for w, s in zip(ws, size): words.append({'w': w, 't': round(at, 3), 'e': round(at+k*(len(w)+1), 3)}); at += k*s
    sec = len(clip)/sr
    lines.append({'id': new, 'who': who, 'text': text, 'start': round(t+(.04 if old else 0), 3), 'end': words[-1]['e'], 'words': words, 'recorded': bool(old)})
    hush = np.zeros((int(gap*sr),)+wav.shape[1:], 'float32'); parts += [clip, hush]
    t += (len(clip)+len(hush))/sr
audio = np.concatenate(parts)
with wave.open('chase.wav', 'wb') as w:
    w.setnchannels(wav.shape[1]); w.setsampwidth(2); w.setframerate(sr); w.writeframes(audio.astype(np.int16).tobytes())
json.dump({'cast': v['cast'], 'seconds': round(len(audio)/sr, 2), 'lines': lines}, open('chase.json', 'w', encoding='utf8'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'chase.wav', '-b:a', '160k', 'chase.mp3'], check=True)
for l in lines: print(l['id'], l['who'], round(l['start'], 2), round(l['end'], 2), l['text'])
print(round(len(audio)/sr, 2), 's')
