#!/bin/bash
# Dùng: tools/stills_grid.sh <Comp> <outdir> <frame...>  -> outdir/grid0.png (12 ô / ảnh)
comp=$1; out=$2; shift 2; mkdir -p "$out"; rm -f "$out"/f*.png
for fr in "$@"; do npx remotion still src/index.ts "$comp" "$out/f$(printf %05d $fr).png" --frame=$fr --scale=0.5 --log=error >/dev/null 2>&1 || echo "fail $fr"; done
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
