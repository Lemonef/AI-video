"""make_short.py on a finished episode video (ep04 on): word spelling, partial lines and clean cuts."""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SHORTS = ROOT / 'videos/pastly-life/04-pompeii-ink/shorts'
_spec = importlib.util.spec_from_file_location('make_short', ROOT / 'tools/ink/make_short.py')
tool = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(tool)


def test_captions_use_the_script_spelling():
    heard = [['in', 0, .2], ['18', .2, .6], ['hours', .6, 1]]
    assert tool.spoken_words('In eighteen hours,', heard) == [('In', 0, .2), ('eighteen', .2, .6), ('hours,', .6, 1)]


def test_a_number_spread_over_words_shares_its_time():
    out = tool.spoken_words('about a hundred degrees', [['about', 0, .4], ['100', .4, 1.0], ['degrees', 1.0, 1.5]])
    assert [w for w, *_ in out] == ['about', 'a', 'hundred', 'degrees']
    assert out[1][1] == .4 and abs(out[2][2] - 1.0) < 1e-9


def test_neighbours_join_into_one_clip():
    clips = [dict(beat='a', src0=0, len=10, dst0=0), dict(beat='b', src0=10, len=5, dst0=10), dict(beat='c', src0=40, len=5, dst0=15)]
    assert [(c['src0'], c['len'], c['dst0']) for c in tool.joined(clips)] == [(0, 15, 0), (40, 5, 15)]


def test_ep04_shorts_are_whole():
    for path in sorted(SHORTS.glob('*/spec.json')):
        data = tool.build(path.relative_to(ROOT))
        assert data == json.loads((ROOT / f"engine/ink/parts/shorts/{data['id']}.json").read_text(encoding='utf-8'))
        assert sum(c['len'] for c in data['clips']) == data['endCard']['f0'] < data['totalFrames'] <= 180 * data['fps']
        words = [w for g in data['captions'] for w in g['words']]
        assert all(0 <= w['f0'] < w['f1'] <= data['endCard']['f0'] for w in words)
        assert words[0]['w'] not in ('And', 'But', 'So')  # the hook must stand alone


def test_part_of_a_line():
    data = tool.build('videos/pastly-life/04-pompeii-ink/shorts/s02-indoors/spec.json')
    said = ' '.join(w['w'] for g in data['captions'] for w in g['words'])
    assert 'You make the choice that sounds smartest. stay indoors until it stops.' in said and 'Reason number' not in said
