#!/bin/bash
# sequential ep04 scene-plate jobs; one per pipeline run (copy of ep04_run_plates.sh 2026-12-12)
cd /d/AI-video
# args = scene keys to run (default: all)
for f in $(for k in "${@:-}"; do ls videos/pastly-life/04-pompeii-ink/script/briefs/ep04-scene-$k*.md; done | grep -v plan_check); do
  echo '{}' > D:/second-brain/tools/.jobs/cooldown.json
  echo "=== $f $(date +%T)"
  python D:/second-brain/tools/pipeline.py --full-auto "$f" < /dev/null 2>&1 | tail -4
done
echo "=== ALL DONE $(date +%T)"
