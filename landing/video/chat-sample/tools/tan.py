#!/usr/bin/env python3
"""Ghi src/tan.json: những khung hình đổi phụt để lõi video tự hoà cảnh cũ sang cảnh mới (xem TanCanh trong longkit.tsx).
Dùng: python3 tools/tan.py <Comp> <số đo của find_jumps.py, video CHƯA hoà> [ngưỡng=1.4] [--bo khung,khung]
Chỉ lấy khung đổi vọt trong đúng một khung và không nằm ở đoạn chuyển beat. Vật bay, vật rơi thì liệt vào --bo."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = [x for x in sys.argv[1:] if not x.startswith("--")]; bo = set()
if "--bo" in sys.argv: v = sys.argv[sys.argv.index("--bo") + 1]; bo = {int(x) for x in v.split(",")}; a.remove(v)
comp, do, ng = a[0], a[1], float(a[2]) if len(a) > 2 else 1.4
src = open(f"{R}/src/{comp}.tsx").read()
slug = re.search(r"videos/([\w-]+)/beats\.json", src).group(1); beats = json.load(open(f"{R}/../videos/{slug}/beats.json"))
est = dict(re.findall(r'import (\w+) from "\./est/([\w.-]+\.json)"', src))
for ten, sau in re.findall(r'\{ est: (\w+) as Est, after: "(\w+)" \}', src):
    e = json.load(open(f"{R}/src/est/{est[ten]}"))
    if not any(x["id"] == e["id"] for x in beats): beats.insert([x["id"] for x in beats].index(sau) + 1, e)
so = open(do).read(); k60 = round(float(re.search(r"khung, ([\d.]+) fps", so)[1]) / 30)   # số đo 60 fps cũng dùng được, đổi về nhịp 30
kh = sorted({-(-int(m[1]) // k60) for m in re.finditer(r"khung +(\d+) +đổi +[\d.]+ +hơn kề +([\d.]+)", so) if float(m[2]) >= ng})
ra, at, tc = {}, 0, []
for x in beats:
    d = x["durationInFrames"]
    n = sorted(k - at for k in kh if at + 18 <= k < at + d - 15 and k not in bo)
    if n: ra[x["id"]] = n; tc += [k + at for k in n]
    at += d
p = f"{R}/src/tan.json"; T = json.load(open(p)); T[comp] = ra
if not ra: del T[comp]
open(p, "w").write("{\n" + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in sorted(T.items())) + "\n}\n" if T else "{}\n")
print(comp, len(tc), "chỗ:", *tc)
