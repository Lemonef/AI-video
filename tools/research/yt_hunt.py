"""Find recent YouTube outliers and estimate how crowded a story is."""

from __future__ import annotations

import argparse
import json
import statistics
import subprocess
import sys
import time
from datetime import date, datetime
from pathlib import Path
from typing import Any
from urllib.parse import quote_plus

DEFAULT_MIN_DURATION = 420
DEFAULT_MAX_DURATION = 1800
DEFAULT_PER_QUERY = 50
DEFAULT_CHANNEL_N = 40
PROBE_PER_QUERY = 25
CALL_DELAY_SECONDS = 0.4
MILLION_VIEWS = 1_000_000
ROW_FIELDS = ("id", "title", "view_count", "duration", "upload_date", "channel", "channel_id",
              "channel_follower_count", "webpage_url", "normal", "ratio")


def run_ytdlp(args: list[str]) -> list[dict[str, Any]]:
    """Run yt-dlp as a module and return each valid JSON output line."""
    command = [sys.executable, "-m", "yt_dlp", "--dump-json", "--no-warnings", *args]
    completed = subprocess.run(command, capture_output=True, text=True, encoding="utf-8", errors="replace")
    videos: list[dict[str, Any]] = []
    for line in completed.stdout.splitlines():
        try:
            item = json.loads(line)
        except json.JSONDecodeError:
            continue
        if isinstance(item, dict):
            videos.append(item)
    return videos


def _iso(value: str | None) -> str:
    if not value:
        return ""
    try:
        return datetime.strptime(value, "%Y%m%d").date().isoformat()
    except ValueError:
        return value


def filter_videos(videos, since, until, min_views, min_dur=DEFAULT_MIN_DURATION, max_dur=DEFAULT_MAX_DURATION):
    return [video for video in videos if (
        since <= _iso(video.get("upload_date")) <= until
        and (video.get("view_count") or 0) >= min_views
        and min_dur <= (video.get("duration") or 0) <= max_dur
    )]


def channel_median(views):
    return statistics.median(views) if views else None


def add_ratios(videos, normals):
    rows = []
    for video in videos:
        row = dict(video)
        normal = normals.get(row.get("channel_id"))
        row["normal"] = normal
        row["ratio"] = ((row.get("view_count") or 0) / normal) if normal else None
        rows.append(row)
    return rows


def crowdedness(videos, threshold=MILLION_VIEWS):
    qualifying = [v for v in videos if (v.get("view_count") or 0) >= threshold]
    top = max(videos, key=lambda v: v.get("view_count") or 0, default={})
    return len(qualifying), top


def _count(value):
    value = value or 0
    for divisor, suffix in ((1_000_000, "M"), (1_000, "K")):
        if value >= divisor:
            number = round(value / divisor, 1)
            return f"{number:g}{suffix}"
    return str(value)


def _cell(value):
    return str(value or "").replace("|", "\\|").replace("\n", " ")


def to_markdown(rows):
    lines = ["| Channel (normal) | Title | Views | Ratio | Date | URL |",
             "| --- | --- | ---: | ---: | --- | --- |"]
    for row in rows:
        normal = row.get("normal")
        channel = _cell(row.get("channel"))
        label = f"{channel} (median {_count(normal)})" if normal is not None else channel
        ratio = "?" if row.get("ratio") is None else f"{row['ratio']:.1f}x"
        lines.append("| {} | {} | {} | {} | {} | {} |".format(
            label, _cell(row.get("title")), _count(row.get("view_count")), ratio,
            _iso(row.get("upload_date")), row.get("webpage_url") or ""))
    return "\n".join(lines) + "\n"


def _queries(path: str) -> list[str]:
    return [line.strip() for line in Path(path).read_text(encoding="utf-8").splitlines()
            if line.strip() and not line.lstrip().startswith("#")]


def _call(args):
    print("yt-dlp: " + " ".join(args), file=sys.stderr)
    result = run_ytdlp(args)
    time.sleep(CALL_DELAY_SECONDS)
    return result


# YouTube search "sp" filters (protobuf, checked live 2026-12-06): CAM= = sort by view count (all time);
# CAMSBAgEEAE / CAMSBAgFEAE = sort by views + videos only + uploaded this month / this year.
SP_VIEWS_ALL_TIME = "CAM%3D"
SP_VIEWS_THIS_MONTH = "CAMSBAgEEAE"
SP_VIEWS_THIS_YEAR = "CAMSBAgFEAE"


def _results_url(query, sp):
    return f"https://www.youtube.com/results?search_query={quote_plus(query)}&sp={sp}"


def _search_args(query, amount, sp=SP_VIEWS_THIS_YEAR):
    # Outliers = the most-viewed RECENT videos (ep03 method), not the newest uploads.
    return ["--playlist-end", str(amount), _results_url(query, sp)]


def _channel_args(channel_id, amount):
    return ["--playlist-end", str(amount), f"https://www.youtube.com/channel/{channel_id}/videos"]


def search(args):
    queries = _queries(args.queries)
    found = {}
    for query in queries:
        for sp in (SP_VIEWS_THIS_MONTH, SP_VIEWS_THIS_YEAR):
            for video in _call(_search_args(query, args.per_query, sp)):
                if video.get("id"):
                    found[video["id"]] = video
    kept = filter_videos(found.values(), args.since, args.until, args.min_views, args.min_dur, args.max_dur)
    normals = {}
    for channel_id in {v.get("channel_id") for v in kept if v.get("channel_id")}:
        channel_videos = _call(_channel_args(channel_id, args.channel_n))
        long_views = [v.get("view_count") or 0 for v in channel_videos
                      if args.min_dur <= (v.get("duration") or 0) <= args.max_dur]
        median = channel_median(long_views)
        if median is not None:
            normals[channel_id] = median
    rows = [{k: v.get(k) for k in ROW_FIELDS} for v in add_ratios(kept, normals)]   # raw yt-dlp dicts are ~6 MB each
    rows.sort(key=lambda r: (r["ratio"] is None, -(r["ratio"] or 0)))
    out = Path(args.out)
    out.with_suffix(".json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    header = f"Queries: {', '.join(queries)}. Window: {args.since} to {args.until}. Run: {date.today().isoformat()}.\n\n"
    out.with_suffix(".md").write_text(header + to_markdown(rows), encoding="utf-8")
    return 0


def probe(args):
    lines = ["| Query | Videos 1M+ | Top video |", "| --- | ---: | --- |"]
    for query in _queries(args.queries):
        videos = _call(_search_args(query, PROBE_PER_QUERY, SP_VIEWS_ALL_TIME))
        videos = [v for v in videos if (v.get("duration") or 0) >= DEFAULT_MIN_DURATION]   # long-form only, like search
        count, top = crowdedness(videos)
        title, views, url = _cell(top.get("title")), _count(top.get("view_count")), top.get("webpage_url") or ""
        lines.append(f"| {_cell(query)} | {count} | {title} ({views}) {url} |")
    Path(args.out).with_suffix(".md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--queries", required=True)
    common.add_argument("--out", required=True)
    hunt = sub.add_parser("search", parents=[common])
    hunt.add_argument("--since", required=True)
    hunt.add_argument("--until", required=True)
    hunt.add_argument("--min-views", type=int, required=True)
    hunt.add_argument("--min-dur", type=int, default=DEFAULT_MIN_DURATION)
    hunt.add_argument("--max-dur", type=int, default=DEFAULT_MAX_DURATION)
    hunt.add_argument("--per-query", type=int, default=DEFAULT_PER_QUERY)
    hunt.add_argument("--channel-n", type=int, default=DEFAULT_CHANNEL_N)
    hunt.set_defaults(func=search)
    check = sub.add_parser("probe", parents=[common])
    check.set_defaults(func=probe)
    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
