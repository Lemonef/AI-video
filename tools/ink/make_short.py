"""Build a Short's cut and caption data from episode timing assets.

Two sources: the episode's timeline + words files (ep01-ep03), or, when the spec has "video", a finished
episode video with its voice clock (ep04 on): picture and sound are then cut from that file as it is."""
import difflib
import json
import re
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]


def _plain(word):
    return re.sub(r"[^a-z0-9]", '', word.lower())


def spoken_words(text, heard):
    """Script words (spelling, punctuation) on the measured times [[word, start_s, end_s], ...].
    Words the transcript spelled differently share the time between their matched neighbours."""
    said = text.replace('\u2026', '...').split()
    blocks = difflib.SequenceMatcher(None, [_plain(w) for w in said], [_plain(h[0]) for h in heard], False)
    out = []
    for op, a0, a1, b0, b1 in blocks.get_opcodes():
        if a0 == a1:
            continue
        if op == 'equal':
            out += [(said[a0 + i], *heard[b0 + i][1:3]) for i in range(a1 - a0)]
            continue
        t0 = heard[b0][1] if b1 > b0 else (out[-1][2] if out else 0.0)
        t1 = heard[b1 - 1][2] if b1 > b0 else (heard[b0][1] if b0 < len(heard) else t0 + 0.2 * (a1 - a0))
        step = max(t1 - t0, 0.05) / (a1 - a0)
        out += [(said[a0 + i], t0 + i * step, t0 + (i + 1) * step) for i in range(a1 - a0)]
    return out


def video_sources(spec, fps):
    """(beats, words) in episode frames from the voice clock: a beat lasts until the next one starts.
    "b49:2-8" takes only words 2 to 8 of that beat (counted from 0), cut halfway into the pauses around them."""
    read = lambda key: json.loads((ROOT / spec[key]).read_text(encoding='utf-8'))
    voice, heard = read('voice'), read('words')
    text = {b['id']: b['text'] for b in read('script')['beats']}
    order = list(voice)
    beats, words = {}, []
    for pick in spec['beats']:
        beat_id, _, part = pick.partition(':')
        row = voice[beat_id]
        start = round(row['start'] * fps)
        stop = round(voice[order[order.index(beat_id) + 1]]['start'] * fps)
        wav0 = row['start'] - row['lead']
        said = []
        for word, a, b in spoken_words(text[beat_id], heard[beat_id]):
            f0, f1 = (min(max(round((wav0 + x) * fps), start), stop) for x in (a, b))
            said.append(dict(beat=pick, w=word, f0=f0, f1=max(f1, f0 + 1)))
        if part:
            first, last = map(int, part.split('-'))
            if first:
                start = (said[first - 1]['f1'] + said[first]['f0']) // 2
            if last + 1 < len(said):
                stop = (said[last]['f1'] + said[last + 1]['f0']) // 2
            said = said[first:last + 1]
        beats[pick] = dict(id=pick, start=start, dur=stop - start)
        words += said
    return beats, words


def joined(clips):
    """Neighbouring beats that follow each other in the episode become one clip: no cut in picture or sound."""
    out = []
    for clip in clips:
        if out and out[-1]['src0'] + out[-1]['len'] == clip['src0']:
            out[-1]['len'] += clip['len']
        else:
            out.append(dict(clip))
    return out


def build(spec_path):
    spec = json.loads((ROOT / spec_path).read_text(encoding='utf-8'))
    if 'video' in spec:
        fps = spec['fps']
        return assemble(spec, fps, *video_sources(spec, fps))
    assets = ROOT / spec['episode_assets']
    timeline = json.loads((assets / spec.get('timeline', 'timeline_full.json')).read_text(encoding='utf-8'))
    beats = {b['id']: b for b in timeline['beats']}
    words = [w for p in sorted((assets / 'words').glob('*.json'))
             for w in json.loads(p.read_text(encoding='utf-8'))['words']
             if w['beat'] in spec['beats']]
    return assemble(spec, timeline['fps'], beats, words)


def assemble(spec, fps, beats, words):
    clips = []
    dst = 0
    for beat_id in spec['beats']:
        beat = beats[beat_id]
        last = max((w['f1'] for w in words if w['beat'] == beat_id), default=beat['start'])
        length = max(beat['dur'], last - beat['start'])
        clips.append(dict(beat=beat_id, src0=beat['start'], len=length, dst0=dst))
        dst += length
    by_beat = {c['beat']: c for c in clips}
    groups = []
    for word in words:
        clip = by_beat[word['beat']]
        shift = clip['dst0'] - clip['src0']
        if (not groups or groups[-1]['beat'] != word['beat']
                or len(groups[-1]['words']) >= spec['captions']['max_words']
                or groups[-1]['words'][-1]['w'].endswith(('.', '?', '!'))):
            groups.append(dict(beat=word['beat'], words=[]))
        groups[-1]['words'].append(dict(w=word['w'], f0=word['f0'] + shift, f1=word['f1'] + shift))
    for i, group in enumerate(groups):
        group['f0'] = group['words'][0]['f0']
        group['f1'] = group['words'][-1]['f1']
        nxt = groups[i + 1] if i + 1 < len(groups) else None
        if (nxt and nxt['beat'] == group['beat']
                and nxt['words'][0]['f0'] - group['f1'] < spec['captions']['hold_gap_frames']):
            group['f1'] = nxt['words'][0]['f0']
    end = dst + round(spec['end_card']['seconds'] * fps)
    data = dict(id=spec['id'], fps=fps, hook=spec['hook'], vo=spec.get('vo', ''),
                music=spec.get('music'), clips=clips, captions=groups,
                endCard=dict(f0=dst, f1=end, lines=spec['end_card']['lines']), totalFrames=end)
    if 'video' in spec:
        voice = json.loads((ROOT / spec['voice']).read_text(encoding='utf-8'))
        data.update(clips=joined(clips), video=dict(src=Path(spec['video']).name,
                                                    outro=round(voice[spec['end_card']['sound_from']]['start'] * fps)))
    return data


if __name__ == '__main__':
    data = build(Path(sys.argv[1]))
    output = ROOT / 'engine/ink/parts/shorts' / (data['id'] + '.json')
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
