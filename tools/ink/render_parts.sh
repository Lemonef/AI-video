#!/bin/bash
# Full-size silent picture of a talking-puppet episode, rendered in short pieces one after the other.
# A crash loses one piece only: run the same command again and finished pieces are kept. Delete <out dir> after code changes.
# usage: render_parts.sh <entry index.ts> <comp> <voice dir> <take> <out dir> [frames per piece, default 1500] [browser tabs, default 3]
set -e
OUT=$5; STEP=${6:-1500}; TABS=${7:-3}; mkdir -p "$OUT"
N=$(python -X utf8 -c "import json,math,sys;print(math.ceil(json.load(open(sys.argv[1],encoding='utf8'))['seconds']*30-1e-7))" "$3/$4.json")
[ -d "$OUT/bundle" ] || npx remotion bundle "$1" --out-dir "$OUT/bundle" --public-dir "$3" --log=error
: > "$OUT/list.txt"
for ((a=0; a<N; a+=STEP)); do
  b=$((a+STEP-1)); [ $b -ge $N ] && b=$((N-1)); p=$(printf 'p%05d.mp4' $a); echo "file '$p'" >> "$OUT/list.txt"
  [ -f "$OUT/$p" ] && continue
  npx remotion render "$OUT/bundle" "$2" "$OUT/tmp.mp4" --frames=$a-$b --props="{\"take\":\"$4\"}" --muted --crf=16 --concurrency=$TABS --timeout=120000 --log=error
  mv "$OUT/tmp.mp4" "$OUT/$p"; echo "$(date +%T) $a-$b of $N"
done
ffmpeg -v error -y -f concat -safe 0 -i "$OUT/list.txt" -c copy "$OUT/picture.mp4"
ffprobe -v error -count_packets -show_entries stream=width,height,nb_read_packets -of csv=p=0 "$OUT/picture.mp4"; echo "want $N frames"
