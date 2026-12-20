"""Stage the episode's cached Openverse and Commons downloads, with licence records."""
import json
import shutil
import time
from urllib.parse import urlencode
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EP = ROOT / "videos/pastly-life/05-alexander-ink"
ASSETS = EP / "assets"
CACHE = ASSETS / "sfx"
ALLOWED = {"cc0", "public domain", "pdm"}
GROUPS = {
    "music": ("music", ["mystery.mp3", "tension.ogg", "susp-strings.mp3",
                        "sad-war.mp3", "dark1.mp3", "cine-h.mp3", "hope.mp3"]),
    "openverse": ("sfx", ["water-pour-0.ogg", "donkey-0.mp3", "crowd-cheer-0.ogg",
                           "ash-wind-1.mp3", "sand-steps-1.mp3", "rumble-0.mp3",
                           "sea-waves-1.mp3"]),
    "drums": ("sfx", ["tense-mutiny-1.mp3"]),
}


MANIFEST = ASSETS / "music/ep05-sources.json"
COMMONS_INTERVAL = 8
MUSIC_IDS = {
    "mystery.mp3": "c27604ab-9d2d-4235-8179-cd09f4ce3434",
    "tension.ogg": "50814799-e955-41a0-a723-7aaeddb83616",
    "susp-strings.mp3": "b22c3e69-5781-4abd-b2de-4a529b2e6aa2",
    "sad-war.mp3": "d3342f8f-4454-4a60-bf57-bdabc7d2e4b2",
    "dark1.mp3": "f3130afc-4aaf-42a1-9c85-a482df9de35b",
    "cine-h.mp3": "4f19eb05-a7bd-4ada-973a-d865a91158df",
    "hope.mp3": "63c25a24-4aec-4746-b37d-42cc34b85ff0",
}


def fetch(origin, record, page):
    api = "https://api.openverse.org/v1/audio/"
    curl = ["curl.exe", "-fsSL", "-A", "Pastly episode audio/1.0"]
    if "/wiki/File:" in page:
        url = page.replace("/wiki/File:", "/wiki/Special:Redirect/file/")
    else:
        if origin.name in MUSIC_IDS:
            rows = [json.loads(subprocess.check_output(curl+[api+MUSIC_IDS[origin.name]+"/"]))]
        else:
            query = urlencode(dict(source="freesound", license="cc0", page_size=20,
                                    q=record.get("query") or record["title"]))
            rows = json.loads(subprocess.check_output(curl+[api+"?"+query]))["results"]
        url = next((r["url"] for r in rows if r["license"] in ALLOWED
                    and r["foreign_landing_url"].rstrip("/") == page.rstrip("/")), None)
        if not url:
            raise ValueError(f"No matching licensed download for {page}")
    origin.parent.mkdir(exist_ok=True, parents=True)
    part = origin.with_suffix(".part")
    subprocess.run(curl+[url, "-o", str(part)], check=True)
    part.replace(origin)
    if "commons.wikimedia.org" in page:
        time.sleep(COMMONS_INTERVAL)


def main():
    selected = json.loads(MANIFEST.read_text(encoding="utf8")) if MANIFEST.exists() else {}
    credits = ["# ep05 audio sources (all CC0 / public domain)", ""]
    for group, (folder, names) in GROUPS.items():
        source = CACHE / ("music" if group == "drums" else group)
        index = source / "SOURCES.json"
        records = json.loads(index.read_text(encoding="utf8")) if index.exists() else selected
        target = ASSETS / folder
        target.mkdir(exist_ok=True)
        credits.append("## " + group)
        for name in names:
            record = records[name]
            licence = record["license"].lower()
            page = record.get("foreign_landing_url") or record.get("page")
            if licence not in ALLOWED or not page:
                raise ValueError(f"Unverified source: {name}")
            origin = source / name
            selected[name] = record
            if not origin.exists() and not (target / name).exists():
                fetch(origin, record, page)
            if origin.exists():
                shutil.copy2(origin, target / name)
            credits.append(f'- {name}: "{record["title"]}" by {record["creator"]}, {licence}, {page}')
    MANIFEST.write_text(json.dumps(selected, indent=2, ensure_ascii=False)+"\n", encoding="utf8")
    credits.extend(["", "## In-house card hits", "pop.wav, swish.wav, slam_thud.wav from the shared BuildCard kit.",
                    "", "Flood combines Quake1 and Waves. The tent gust uses Strong Wind. The mule uses a donkey bray."])
    (ASSETS / "CREDITS-audio.md").write_text("\n".join(credits)+"\n", encoding="utf8")


if __name__ == "__main__":
    main()
