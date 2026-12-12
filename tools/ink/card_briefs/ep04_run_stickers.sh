#!/bin/bash
# sequential ep04 sticker sheet jobs (pattern: ep04_run_scenes.sh); args = sheet keys, default all
cd /d/AI-video
for k in ${@:-s1 s2 s3 s4 s5 s6}; do
  echo '{}' > D:/second-brain/tools/.jobs/cooldown.json
  echo "=== $k $(date +%T)"
  python D:/second-brain/tools/pipeline.py --full-auto "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-stickers-$k.md" < /dev/null 2>&1 | tail -3
done
echo "=== ALL DONE $(date +%T)"
