---json
{"id": "yt-hunt-tool", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": [], "gates": ["python -I tests/research/yt_hunt_test.py"], "protected": ["videos/**", "engine/**", "tests/**", "docs/**", "tools/ink/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["tests/research/yt_hunt_test.py"]}
---
# Goal
A kept topic-hunt tool for Pastly Life episodes. Each episode starts with a hunt for recent long-form YouTube outliers (a video far above its channel's normal views) and a crowdedness probe (how many 1M+ videos a story already has). The ep02/ep03 hunts ran on throwaway scripts that are lost; this tool keeps the method.

# Files
- `tools/research/yt_hunt.py` (new, stdlib only + yt-dlp called as `python -m yt_dlp` through subprocess; the yt-dlp .exe is blocked by Windows Application Control).
- `tools/research/README.md` (new): one example command per subcommand and what each output column means.
- Nothing else.

# Behaviour (the gate pins the exact interface; read tests/research/yt_hunt_test.py first)
- `run_ytdlp(args) -> list[dict]`: runs `python -m yt_dlp <args>` with JSON-lines output, returns the parsed video dicts (fields used: id, title, view_count, duration, upload_date YYYYMMDD, channel, channel_id, channel_follower_count, webpage_url). Skips entries that fail to parse; never raises on one bad video.
- `filter_videos(videos, since, until, min_views, min_dur=420, max_dur=1800)`: keep upload_date inside [since, until] (ISO dates), views >= min_views, duration in [min_dur, max_dur] seconds.
- `channel_median(views)`: plain median.
- `add_ratios(videos, normals)`: adds `normal` (the channel's median, by channel_id) and `ratio` = views / normal; `ratio` None when the channel has no normal.
- `crowdedness(videos, threshold=1_000_000) -> (count >= threshold, top video dict)`.
- `to_markdown(rows)`: table `| Channel (normal) | Title | Views | Ratio | Date | URL |`; normal as `Lume (median 84.5K)`; counts short form (845K, 84.5K, 2.6M: one decimal, trailing .0 dropped); ratio `10.0x` (or `?` when None); date ISO.
- CLI `main(argv)` with subcommands:
  - `search --queries <file> --since --until --min-views [--min-dur --max-dur --per-query N --channel-n 40] --out <path-without-suffix>`: one search per non-blank, non-# line of the queries file, results SORTED BY VIEW COUNT and limited to recent uploads (use YouTube's search URL with the sort/upload-date filter param, or the yt-dlp equivalent: research the current yt-dlp docs, do not guess); merge duplicates by id; filter; for each kept channel the normal = median views of its newest `--channel-n` long videos (its /videos tab); rank by ratio (None last); write `<out>.json` (rows) and `<out>.md` (table + a header line with the query list, window and run date).
  - `probe --queries <file> --out <path>`: top 25 long videos per query, write `<out>.md` table `| Query | Videos 1M+ | Top video |` (top video = title, views, URL).
- Polite: small delay between yt-dlp calls; progress to stderr.

# Rules
- No magic numbers: defaults as named constants at the top.
- No network in the gate (it injects a fake run_ytdlp); still make the real calls correct.

# Done when
`python -I tests/research/yt_hunt_test.py` prints OK. Then run ONE live smoke: `python tools/research/yt_hunt.py probe --queries <a temp file with the line "baker street robbery 1971"> --out <temp>` and report the table it wrote (or the exact error).
