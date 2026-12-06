"""Gate: each episode's final/ holds ONLY the cut Zen confirmed (Zen 2026-12-06: "final only be the one i confirm").

Allowed in videos/<channel>/<ep>/final/: exactly one .mp4 (the confirmed cut), post.md, thumbnails (.jpg/.png).
Older cuts go to draft/versions/, share copies and previews to draft/previews/.
Run: python -I tests/layout/final_folder_test.py
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
VIDEO_EXT = {'.mp4', '.mov', '.mkv', '.webm'}
ALLOWED_EXT = VIDEO_EXT | {'.md', '.jpg', '.jpeg', '.png'}
MAX_CUTS = 1


def main():
    errors = []
    for final in sorted(ROOT.glob('videos/*/*/final')):
        files = [f for f in final.iterdir() if f.is_file()]
        cuts = [f.name for f in files if f.suffix.lower() in VIDEO_EXT]
        if len(cuts) > MAX_CUTS:
            errors.append(f'{final.relative_to(ROOT)}: {len(cuts)} cuts {cuts}; keep only the confirmed one, move the rest to draft/versions or draft/previews')
        for f in files:
            if f.suffix.lower() not in ALLOWED_EXT:
                errors.append(f'{f.relative_to(ROOT)}: not a cut, post.md or thumbnail')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print('OK final/ folders: one confirmed cut each, plus post.md and thumbnails')


if __name__ == '__main__':
    main()
