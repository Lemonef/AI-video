"""Self-test for tools/ink/card_lint.py: synthetic cards must pass/fail on each rule. Run: python -I tests/ink/card_lint_test.py"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/ink'))
import card_lint as cl  # noqa: E402

PUB = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets'
GOOD_FMTS = ['hugenum', 'slam', 'question', 'strike', 'split', 'compare', 'kit', 'chain', 'equation', 'timeline',
             'grid', 'map', 'metaphor', 'fused', 'proof', 'object', 'meter', 'thennow', 'progression', 'linked']
CX, CY = cl.STAGE_W / 2, cl.STAGE_H / 2


def card(fmt, els=(), thread=None, tone=None):
    s = {'f0': 0, 'f1': 90, 'bg': {'card': True, **({'tone': tone} if tone else {})}, 'els': list(els), 'fmt': fmt}
    if thread:
        s['thread'] = thread
    return s


def word(text, x=CX, y=CY, size=70, **k):
    return {'t': 'words', 'text': text, 'x': x, 'y': y, 'size': size, **k}


def good():
    shots = [card(f, [word('OK')]) for f in GOOD_FMTS]
    shots[0]['thread'] = shots[1]['thread'] = 'a'   # neighbours, different fmt, same thread
    shots[2]['thread'] = shots[5]['thread'] = 'b'
    return shots


def expect(name, shots, needle):
    errs = cl.lint(shots, PUB)
    ok = (not errs) if needle is None else any(needle in e for e in errs)
    print(('ok  ' if ok else 'BAD ') + name + ('' if ok else f'  -> {errs[:4]}'))
    return ok


def main():
    r = [expect('good set passes', good(), None)]
    s = good(); s[3]['fmt'] = 'sticker'; r.append(expect('unknown fmt', s, 'not in the catalog'))
    s = good(); [x.update(fmt='object') for x in s[::2][:4]]; r.append(expect('fmt share > 15%', s, '> 15%'))
    s = good()[:8]; r.append(expect('< 10 formats', s, 'want 10+'))
    s = good(); s[7]['fmt'] = s[8]['fmt']; s[6]['fmt'] = 'graph'; r.append(expect('neighbour repeat', s, 'in a row'))
    s = good(); s[10]['thread'] = s[11]['thread'] = 'c'; s[11]['fmt'] = s[10]['fmt']; s[12]['fmt'] = 'xsection'
    r.append(expect('same thread may repeat fmt', s, None))
    s = good(); del s[5]['thread']; r.append(expect('< 2 threads', s, 'running threads'))
    s = good(); s[4]['els'].append({'t': 'tag', 'text': 'X', 'x': CX, 'y': CY}); r.append(expect('boxed tag', s, 'boxed tag'))
    s = good(); s[4]['els'] = [word('GOLDFINGER GOLDFINGER', x=cl.STAGE_W * .9)]; r.append(expect('text off safe', s, 'safe area'))
    s = good(); s[4]['els'] = [{'t': 'sprite', 'src': 'ink/stickers/gold_bar.png', 'x': 20, 'y': 500, 'h': 200}]
    r.append(expect('sprite off safe', s, 'sprite gold_bar.png leaves'))
    s = good(); s[4]['els'] = [{'t': 'sprite', 'src': 'ink/stickers/gold_bar.png', 'x': CX, 'y': CY + 200, 'h': 400}, word('BAR')]
    r.append(expect('text on sprite', s, 'runs into'))
    s = good(); s[4]['bg']['tone'] = 'night'; r.append(expect('dark tone needs paper', s, 'paper colour'))
    s = good(); s[4]['els'] = [word('ยฃ')]; r.append(expect('mojibake', s, 'bad characters'))
    big = lambda x: {'t': 'sprite', 'src': 'ink/stickers/gold_bar.png', 'x': x, 'y': 900, 'h': 300}
    tiny = lambda: {'t': 'sprite', 'src': 'ink/stickers/gold_bar.png', 'x': 1700, 'y': 200, 'h': 100}
    s = good(); [s[i]['els'].__setitem__(0, big(400)) for i in (8, 10, 12)]; r.append(expect('sticker 3 lone cards', s, 'used 3x'))
    s = good(); [s[i]['els'].__setitem__(0, big(400)) for i in (0, 1, 12)]; r.append(expect('thread counts once', s, None))
    s = good(); [s[i]['els'].append(tiny()) for i in (8, 10, 12, 14)]; r.append(expect('tiny accents free', s, None))
    s = good(); s[4]['els'] = [{'t': 'flow', 'x': 300, 'y': CY, 'w': 300, 'gap': 60, 'items': ['A', 'B', 'C'], 'at': 0, 'step': 5}]
    r.append(expect('flow off safe', s, 'flow leaves'))
    s = good(); s[4]['els'] = [{'t': 'arrow', 'x1': 900, 'x2': 917, 'y': CY}]; r.append(expect('stub arrow', s, 'arrow only'))
    s = good(); s[4]['els'] = [{'t': 'arrow', 'x1': 600, 'x2': 1300, 'y': CY}, word('MID')]; r.append(expect('arrow through words', s, 'runs into "MID"'))
    s = good(); s[4]['els'] = [{'t': 'timeline', 'x1': 100, 'x2': 1800, 'y': CY, 'left': 'LONG LEFT LABEL', 'right': 'R', 'at': 0, 'bracket': 'X', 'bracketAt': 0}]
    r.append(expect('timeline label off safe', s, 'timeline "LONG LEFT LABEL" leaves'))
    s = good(); s[4]['els'] = [word('???', color='paper')]; r.append(expect('paper words on light card', s, 'invisible'))
    if not all(r):
        sys.exit('FAIL card_lint self-test')
    print(f'OK card_lint self-test: {len(r)} cases')


if __name__ == '__main__':
    main()
