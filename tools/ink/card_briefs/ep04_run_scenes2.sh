#!/bin/bash
# ep04 scenes v2, one lane, one job after another. args = exact scene keys. Start 2 lanes at most (Codex 5 h cap).
cd /d/AI-video
for k in "$@"; do
  echo '{}' > D:/second-brain/tools/.jobs/cooldown.json
  echo "=== $k $(date +%T)"
  python D:/second-brain/tools/pipeline.py --full-auto "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-scene2-$k.md" < /dev/null 2>&1 | tail -3
done
echo "=== LANE DONE $(date +%T)"
