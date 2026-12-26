#!/bin/bash
# chup.sh <thư mục tạm> <Comp> <beat:câu:+giây ...> → <thư mục tạm>/<Comp>.png (lưới 3 cột), gói lại code mỗi lần chạy
D=$1; C=$2; shift 2; cd "$(dirname "$0")/.."; mkdir -p "$D"
F=$(python3 tools/frames_at.py src/$C.tsx "$@"); n=$#
npx remotion bundle src/index.ts --out-dir "$D/b" --log=error >/dev/null 2>&1; rm -rf "$D/s"; mkdir -p "$D/s"
JOBS=${JOBS:-2} node tools/stills.mjs "$D/b" $C "$D/s" $F
ffmpeg -v error -y -pattern_type glob -i "$D/s/*.png" -vf "scale=640:360,tile=3x$(( (n+2)/3 )):padding=3:color=red" -frames:v 1 "$D/$C.png"; echo "$D/$C.png"
