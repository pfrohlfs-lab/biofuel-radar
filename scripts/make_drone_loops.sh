#!/usr/bin/env bash
# Turn the Pexels 1080p drone clips into short, muted 720p web loops + JPEG posters.
# Usage: scripts/make_drone_loops.sh <dir with downloaded originals>
# Originals (1080p MP4 from videos.pexels.com) are not kept in the repo; ids and pages are in src/data/drone.ts.
set -euo pipefail
SRC="${1:?directory with original clips}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/video"
mkdir -p "$OUT"

# original file            output name             start(s) length(s)
CLIPS="
palm-perak-day             palm-plantation-day     10 12
palm-perak-sunset          palm-plantation-sunset  30 12
palm-sarawak-road          palm-plantation-road     4 12
palm-perak-clearing        palm-clearing            2 12
soy-paragominas-combines   soy-harvest-combines    14 12
soy-paragominas-harvest    soy-harvest-brazil       6 12
soy-saoborja-harvest       soy-harvest-tractors     4 12
harvest-argentina          harvest-argentina       30 12
corn-usa-harvest           corn-harvest             5 12
rapeseed-drenthe           rapeseed-bloom           5 12
"

echo "$CLIPS" | while read -r src name start len; do
  [ -z "$src" ] && continue
  ffmpeg -v error -y -ss "$start" -t "$len" -i "$SRC/$src.mp4" -an \
    -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 27 -profile:v high -pix_fmt yuv420p \
    -movflags +faststart "$OUT/$name.mp4" </dev/null
  ffmpeg -v error -y -ss "$start" -i "$SRC/$src.mp4" -frames:v 1 -vf "scale=960:-2" -q:v 5 "$OUT/$name.jpg" </dev/null
  echo "$name  $(du -k "$OUT/$name.mp4" | cut -f1) KB"
done
