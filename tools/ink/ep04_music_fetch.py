"""Download CC0 music candidates for ep04 from Openverse ids; keeps SOURCES.json (title, author, page, licence)."""
import json, subprocess, sys
from pathlib import Path
OUT = Path(__file__).resolve().parents[2] / "videos/pastly-life/04-pompeii-ink/assets/sfx/music"
IDS = {
 "town-bridges": "b54d27b1-63aa-40a6-b3ee-3e5751861060", "boat-lake": "f27334a2-7c0b-47c4-b31a-a657d7d84a06",
 "friends": "8384805f-78bf-4fa7-b8ca-f1f987e5c5ec", "village": "dda366f9-9e5c-4063-b804-398561032bcf",
 "tension": "50814799-e955-41a0-a723-7aaeddb83616", "old-saga": "b14074c7-60b9-4e66-95ed-a87e950ff20b",
 "candle": "59c13f0e-6356-4b69-aff8-d25a3043c150", "susp-strings": "b22c3e69-5781-4abd-b2de-4a529b2e6aa2",
 "mystery": "c27604ab-9d2d-4235-8179-cd09f4ce3434", "sad-war": "d3342f8f-4454-4a60-bf57-bdabc7d2e4b2",
 "cine-h": "4f19eb05-a7bd-4ada-973a-d865a91158df", "dark1": "f3130afc-4aaf-42a1-9c85-a482df9de35b",
 "sad-piano": "3e5e957b-dc9c-44aa-80b7-d18f4b2a0ccd", "hope": "63c25a24-4aec-4746-b37d-42cc34b85ff0",
 "curious": "240ba5e2-82b8-4a1f-8482-4a758f858815", "slightly-mysterious": "5ba4d9a2-67c0-4762-b687-f94bb5a0c1f8",
 "cute-happy": "77a5eb70-ffd3-4456-9f5e-d11045a5ccb8", "pizzicato": "b99aea66-781a-40fd-933a-428a6b5287e6",
}
src = {}
for name, i in IDS.items():
    r = json.loads(subprocess.run(["curl", "-s", f"https://api.openverse.org/v1/audio/{i}/"], capture_output=True).stdout)
    if r.get("license") not in ("cc0", "pdm"):
        print("SKIP", name, r.get("license"), r.get("detail")); continue
    ext = {"wikimedia_audio": "ogg"}.get(r["source"], "mp3")
    f = OUT / f"{name}.{ext}"
    if not f.exists():
        subprocess.run(["curl", "-sL", "-A", "Pastly/1.0 (video maker)", "-o", str(f), r["url"]], check=True)
    src[f.name] = {k: r.get(k) for k in ("title", "creator", "license", "license_url", "foreign_landing_url")}
    print(f.name, f.stat().st_size)
(OUT / "SOURCES.json").write_text(json.dumps(src, indent=1, ensure_ascii=False), encoding="utf8")
