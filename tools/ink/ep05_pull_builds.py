"""Copy finished pipeline builds of ep05 v3 (scenes and cards) from their git branches into the working tree.

Reads the queue logs (.tmp/scenes_*.log, .tmp/cards_*.log), where a finished job is one line "pipeline/<job>-<time>/<try>";
a later line for the same job wins. Files that were already pulled from the same branch are skipped, so hand polish survives.
v3/index.ts is rewritten from the cards that exist. Run: python tools/ink/ep05_pull_builds.py"""
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
TMP, V3 = ROOT / ".tmp", ROOT / "engine/ink/ep05/v3"
SCENES = ROOT / "videos/pastly-life/05-alexander-ink/assets/ink/scenes"
PULLED = TMP / "ep05_pulled.json"
OTHER = {"people", "samples"}   # v3 files that are not single cards


def git(*args):
    return subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, check=True).stdout


def main():
    done = json.loads(PULLED.read_text()) if PULLED.exists() else {}
    jobs = {}
    for log in sorted([*TMP.glob("scenes_*.log"), *TMP.glob("cards_*.log")], key=lambda p: p.stat().st_mtime):
        for branch, job in re.findall(r"^(pipeline/(?:ink-)?ep05-(\S+)-\d{14}/\d+)$", log.read_text(encoding="utf-8"), re.M):
            if "-v3b-" not in branch:
                jobs[job] = max(jobs.get(job, ""), branch, key=lambda b: b.rsplit("-", 1)[-1])
    for job, branch in jobs.items():
        if done.get(job) == branch:
            continue
        files = git("show", "--name-only", "--format=", branch).decode().split()
        wanted = [f for f in files if f.startswith("engine/ink/ep05/v3/") or "/assets/ink/scenes/" in f]
        for name in wanted:
            data = git("show", f"{branch}:{name}")
            (ROOT / name).write_bytes(data)
            if "/scenes/" in name:   # the render reads its own copy
                (ROOT / ".build/ep05/public/ink/scenes" / pathlib.PurePath(name).name).write_bytes(data)
        done[job] = branch
        print("pulled", job, *[pathlib.PurePath(f).name for f in wanted])
    PULLED.write_text(json.dumps(done, indent=1))
    cards = sorted(p.stem for p in V3.glob("*.tsx") if p.stem not in OTHER)
    lines = ["import type React from 'react';", *[f"import {{{c}}} from './{c}';" for c in cards],
             "import {ManyFew, TwoBrains, WhoCarries} from './samples';", "",
             "// Cut v3 cards by shot name; they win over the old cards of cut v2. Written by tools/ink/ep05_pull_builds.py.",
             "export const v3cards: Record<string, React.FC> = {" + ", ".join([*cards, "ManyFew", "TwoBrains", "WhoCarries"]) + "};", ""]
    (V3 / "index.ts").write_text("\n".join(lines), encoding="utf-8", newline="\n")
    wrong = [f"{p.stem}: {m}" for p in V3.glob("*.tsx") for m in re.findall(r"ink/stickers/(?:you|alex|arrian|officer|queen|cyrus|nearchus)_?\w*", p.read_text(encoding="utf-8"))]
    print(len(cards), "cards;", "WRONG FOLDER " + ", ".join(wrong) if wrong else "image folders OK")


if __name__ == "__main__":
    main()
