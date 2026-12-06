# YouTube hunt

`yt_hunt.py` uses `python -m yt_dlp`, so install it in the Python environment first.

```powershell
python tools/research/yt_hunt.py search --queries queries.txt --since 2026-09-01 --until 2026-12-06 --min-views 250000 --out research/hunt
```

This writes `research/hunt.json` and `research/hunt.md`. The Markdown columns are: **Channel (normal)** (channel name and median views for its newest long videos), **Title**, **Views**, **Ratio** (views divided by that median), **Date** (upload date), and **URL**.

```powershell
python tools/research/yt_hunt.py probe --queries queries.txt --out research/crowdedness
```

This writes `research/crowdedness.md`: **Query** is the input phrase, **Videos 1M+** counts returned long-form search results at or above one million views, and **Top video** gives the highest-view result with its view count and URL.
