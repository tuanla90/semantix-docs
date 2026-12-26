"""In gọn lời thoại từng beat của một bản dài: python3 tools/cau.py src/LongX.tsx → beat:câu [giây bắt đầu–hết] lời."""
import json, re, sys, os
src = open(sys.argv[1]).read(); H = os.path.dirname(os.path.abspath(sys.argv[1]))
slug = re.search(r'loadSlug\(TJ, BJ, "([^"]+)"', src).group(1); V = os.path.join(H, "..", "..", "videos", slug)
T = json.load(open(os.path.join(V, "timings.json")))
D = {b["id"]: b["durationInFrames"] for b in json.load(open(os.path.join(V, "beats.json")))}
for p in re.findall(r'from "\./(est/[^"]+)"', src):
    E = json.load(open(os.path.join(H, p))); k = os.path.basename(p).rsplit("-", 1)[1][:-5]; T[k] = E["sentences"]; D[k] = E["durationInFrames"]
for k, v in T.items():
    if k not in D or not isinstance(v, list): continue
    print(f"== {k} ({D[k]}f)")
    for i, x in enumerate(v): print(f" {i} [{x['start']:.1f}–{x['end']:.1f}] {x['text']}")
