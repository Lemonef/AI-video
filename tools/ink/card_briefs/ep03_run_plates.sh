#!/bin/bash
# sequential plate jobs; one per pipeline run; log per job
cd /d/AI-video
for k in inside-man bluescreen password boxes housemove nochill groupchat silhouette familytree mumsnumber walls newname ring payment gold-crew; do
  echo '{}' > D:/second-brain/tools/.jobs/cooldown.json
  echo "=== $k $(date +%T)"
  python D:/second-brain/tools/pipeline.py videos/pastly-life/03-brinksmat-ink/script/briefs/ep03v3-plate-$k.md 2>&1 | tail -4
done
echo "=== ALL DONE $(date +%T)"
