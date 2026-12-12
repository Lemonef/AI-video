#!/bin/bash
# last ep04 card art, one lane; stops at the first job that fails (Codex image cap) so the rest is not burned
cd /d/AI-video || exit 1
for j in ${@:-ep04-card-people-b ep04-stickers-s5 ep04-stickers-s6 ep04-plate-beach-sheet}; do
  echo '{}' > D:/second-brain/tools/.jobs/cooldown.json
  echo "=== $j $(date +%T)"
  python D:/second-brain/tools/pipeline.py --full-auto "videos/pastly-life/04-pompeii-ink/script/briefs/$j.md" < /dev/null 2>&1 | tail -3
  rc=${PIPESTATUS[0]}
  [ "$rc" = 0 ] || { echo "=== STOP $j rc=$rc $(date +%T)"; exit "$rc"; }
done
echo "=== ALL DONE $(date +%T)"
