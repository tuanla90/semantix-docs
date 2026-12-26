#!/bin/bash
# Dùng: tools/stills_grid.sh <Comp> <outdir> <frame...>  -> outdir/grid0.png (12 ô / ảnh)
# Bundle một lần rồi chụp song song (JOBS, mặc định 2) cho nhanh.
comp=$1; out=$2; shift 2; mkdir -p "$out"; rm -f "$out"/f*.png "$out"/grid*.png
npx remotion bundle src/index.ts --out-dir "$out/bundle" --log=error >/dev/null || exit 1
export comp out
printf '%s\n' "$@" | xargs -P "${JOBS:-2}" -I{} bash -c 'npx remotion still "$out/bundle" "$comp" "$out/f$(printf %05d {}).png" --frame={} --scale=0.5 --log=error >/dev/null 2>&1 || echo "fail {}"'
python3 - "$out" <<'PY'
import sys,glob
from PIL import Image
D=sys.argv[1]; fs=sorted(glob.glob(D+'/f*.png'))
for g in range(0,len(fs),12):
  W=Image.new('RGB',(1920,1620),'white')
  for i,f in enumerate(fs[g:g+12]): W.paste(Image.open(f).resize((640,360)),((i%3)*640,(i//3)*405))
  W.save(f'{D}/grid{g//12}.png')
print(len(fs))
PY
