#!/bin/bash
# sequential ep04 plate jobs; one per pipeline run (copied from ep03_run_plates.sh 2026-12-12)
cd /d/AI-video
for k in copy-mistake donkey-mill laundry-jars vineyard-hill sky-crack cinema-scream pillow-walkers empty-beach storm-window; do
  echo '{}' > D:/second-brain/tools/.jobs/cooldown.json
  echo "=== $k $(date +%T)"
  python D:/second-brain/tools/pipeline.py --full-auto videos/pastly-life/04-pompeii-ink/script/briefs/ep04-plate-$k.md < /dev/null 2>&1 | tail -4
done
echo "=== ALL DONE $(date +%T)"
