"""Acceptance gate for docs/briefs/yt-hunt-tool.md (written before the build, never edited by it).

Episode topic hunts (ep02, ep03) ran on scratchpad scripts that are now lost. tools/research/yt_hunt.py keeps the
method: recent long-form outliers (views / channel normal), every row with URL + date, plus a crowdedness probe.
No network here: yt-dlp is replaced by a fake runner.
Run: python -I tests/research/yt_hunt_test.py
"""
import importlib.util
import json
import pathlib
import subprocess
import sys
import tempfile
from urllib.parse import unquote_plus

ROOT = pathlib.Path(__file__).resolve().parents[2]
TOOL = ROOT / 'tools/research/yt_hunt.py'


def vid(i, views, date, dur=900, ch='Lume', subs=500000, title=None):
    return {'id': f'v{i}', 'title': title or f'Video {i}', 'view_count': views, 'duration': dur, 'upload_date': date,
            'channel': ch, 'channel_id': f'UC{ch}', 'channel_follower_count': subs,
            'webpage_url': f'https://www.youtube.com/watch?v=v{i}'}


def load():
    spec = importlib.util.spec_from_file_location('yt_hunt', TOOL)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def main():
    errors = []
    if not TOOL.exists():
        sys.exit(f'FAIL\n  {TOOL.relative_to(ROOT)} missing')
    m = load()
    for name in ('filter_videos', 'channel_median', 'add_ratios', 'crowdedness', 'to_markdown', 'run_ytdlp', 'main'):
        if not callable(getattr(m, name, None)):
            errors.append(f'missing function {name}')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))

    vids = [vid(1, 700000, '20261024'), vid(2, 900000, '20260801'),           # 2 = before window
            vid(3, 400000, '20261101', dur=120), vid(4, 100000, '20261102'),   # 3 = short, 4 = too few views
            vid(5, 300000, '20261110', dur=4000)]                              # 5 = too long
    kept = m.filter_videos(vids, since='2026-09-01', until='2026-12-06', min_views=250000, min_dur=420, max_dur=1800)
    if [v['id'] for v in kept] != ['v1']:
        errors.append(f'filter_videos kept {[v["id"] for v in kept]}, want [v1]')

    if m.channel_median([10, 30, 20]) != 20 or m.channel_median([10, 20, 30, 40]) != 25:
        errors.append('channel_median wrong (want plain median)')

    rows = m.add_ratios([vid(1, 845000, '20261024')], {'UCLume': 84500})
    if abs(rows[0].get('ratio', 0) - 10.0) > 1e-6 or rows[0].get('normal') != 84500:
        errors.append(f'add_ratios: want ratio 10.0 + normal 84500, got {rows[0]}')
    rows = m.add_ratios([vid(1, 845000, '20261024', ch='New')], {})
    if rows[0].get('ratio') is not None:
        errors.append('add_ratios: channel without a normal must get ratio None, not a guess')

    n, top = m.crowdedness([vid(i, v, '20250101') for i, v in enumerate([3e6, 1.2e6, 999999, 5e5])])
    if n != 2 or top.get('view_count') != 3e6:
        errors.append(f'crowdedness: want (2, top 3M), got ({n}, {top.get("view_count")})')

    md = m.to_markdown(m.add_ratios([vid(1, 845000, '20261024')], {'UCLume': 84500}))
    for need in ('| Channel (normal) | Title | Views | Ratio | Date | URL |', 'Lume (median 84.5K)', '845K', '10.0x',
                 '2026-10-24', 'https://www.youtube.com/watch?v=v1'):
        if need not in md:
            errors.append(f'to_markdown lacks {need!r}')

    # CLI end to end with a fake yt-dlp: search -> filter -> per-channel normal -> ranked markdown + json
    calls = []
    search = [vid(1, 845000, '20261024'), vid(2, 300000, '20261020', ch='Gloam'), vid(3, 50000, '20261020')]
    chans = {'UCLume': [vid(10 + i, 84500, '20260101') for i in range(5)],
             'UCGloam': [vid(20 + i, 150000, '20260101', ch='Gloam') for i in range(5)]}

    def fake(args):
        calls.append(args)
        joined = ' '.join(args)
        for cid, lst in chans.items():
            if cid in joined:
                return lst
        return search
    m.run_ytdlp = fake
    with tempfile.TemporaryDirectory() as d:
        q = pathlib.Path(d) / 'q.txt'
        q.write_text('heist\n# comment line\n\nbank robbery\n', encoding='utf-8')
        out = pathlib.Path(d) / 'hunt'
        rc = m.main(['search', '--queries', str(q), '--since', '2026-09-01', '--until', '2026-12-06',
                     '--min-views', '250000', '--out', str(out)])
        if rc not in (0, None):
            errors.append(f'main search returned {rc}')
        js, mdf = out.with_suffix('.json'), out.with_suffix('.md')
        if not js.exists() or not mdf.exists():
            errors.append('main search must write <out>.json and <out>.md')
        else:
            data = json.loads(js.read_text(encoding='utf-8'))
            ids = [r['id'] for r in data]
            if ids != ['v1', 'v2']:
                errors.append(f'search rows {ids}, want [v1, v2] ranked by ratio (v1 10x, v2 2x), v3 filtered, dupes merged')
            text = mdf.read_text(encoding='utf-8')
            if text.index('v1') > text.index('v2'):
                errors.append('markdown not ranked by ratio')
        said = [unquote_plus(' '.join(a)) for a in calls]   # queries may be URL-encoded in a search URL
        if not any('heist' in x for x in said) or not any('bank robbery' in x for x in said):
            errors.append('each query line must be searched (comments/blank lines skipped)')
        if any('# comment' in x for x in said):
            errors.append('comment lines must not be searched')

        calls.clear()
        m.run_ytdlp = lambda a: (calls.append(a), [vid(i, v, '20250101') for i, v in enumerate([2e6, 1.5e6, 4e5])])[1]
        out2 = pathlib.Path(d) / 'probe'
        rc = m.main(['probe', '--queries', str(q), '--out', str(out2)])
        if not out2.with_suffix('.md').exists():
            errors.append('main probe must write <out>.md')
        else:
            t = out2.with_suffix('.md').read_text(encoding='utf-8')
            if '| heist | 2 |' not in t.replace('  ', ' '):
                errors.append(f'probe table wants "| heist | 2 | ..." row, got:\n{t[:400]}')

    src = TOOL.read_text(encoding='utf-8')
    if 'yt_dlp' not in src or 'subprocess' not in src:
        errors.append('run_ytdlp must call python -m yt_dlp via subprocess (the .exe is blocked by Application Control)')
    h = subprocess.run([sys.executable, '-I', str(TOOL), '--help'], capture_output=True, text=True, cwd=ROOT)
    if h.returncode != 0 or 'search' not in h.stdout or 'probe' not in h.stdout:
        errors.append('--help must list the search and probe commands')

    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print('OK yt_hunt: filter window/views/duration, median normal, ratio (None when unknown), crowdedness, '
          'markdown rows with URL + date, CLI search + probe with fake yt-dlp')


if __name__ == '__main__':
    main()
