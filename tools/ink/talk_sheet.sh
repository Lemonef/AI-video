#!/bin/bash
# Look at one scene of a talking-puppet episode: low-res render of its frames, one tile per STEP frames.
# usage: talk_sheet.sh <entry index.ts> <comp> <voice dir> <take> <scene letter> <out dir> [step frames, default 24]
set -e
read A B < <(python -X utf8 -c "
import json,math,sys;L=json.load(open(sys.argv[1]+'/'+sys.argv[2]+'.json',encoding='utf8'));l=L['lines'];g=[i for i,x in enumerate(l) if x['id'][0]==sys.argv[3]]
f=lambda t:math.ceil(t*30-1e-7);print(0 if g[0]==0 else f(l[g[0]]['start']),(f(l[g[-1]+1]['start']) if g[-1]+1<len(l) else f(L['seconds']))-1)" "$3" "$4" "$5")
mkdir -p "$6"; rm -f "$6"/$5_*.jpg
npx remotion render "$1" "$2" "$6/$5.mp4" --frames=$A-$B --scale=0.5 --public-dir "$3" --props="{\"take\":\"$4\"}" --log=error
S=${7:-24}; ffmpeg -v error -y -i "$6/$5.mp4" -vf "select='not(mod(n+6,$S))',scale=480:-1,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='%{eif\:(n*$S+$S-6+$A)\:d}':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black,tile=5x6" -fps_mode vfr "$6/$5_%d.jpg"
echo "frames $A-$B"; ls "$6"/$5_*.jpg
