"""In frame tuyệt đối cho các mốc (beat, câu, +giây) của một bản dài.
Dùng: python3 tools/frames_at.py src/LongX.tsx 01:3:1.5 05b:0:2 ...
Đọc slug và các beat ước lượng (est, after) ngay trong file tsx."""
import json, re, sys, os
src = open(sys.argv[1]).read()
slug = re.search(r'loadSlug\(TJ, BJ, "([^"]+)"', src).group(1)
V = os.path.join(os.path.dirname(__file__), "..", "..", "videos", slug)
B = json.load(open(os.path.join(V, "beats.json"))); T = json.load(open(os.path.join(V, "timings.json")))
imports = dict(re.findall(r'import (\w+) from "\./(est/[^"]+)";', src))
for var, after in re.findall(r'\{ est: (\w+) as Est, after: "([^"]+)" \}', src):
    E = json.load(open(os.path.join(os.path.dirname(sys.argv[1]), imports[var])))
    bid = os.path.basename(imports[var]).rsplit("-", 1)[1].replace(".json", "")
    T[bid] = E["sentences"]
    idx = [b["id"] for b in B].index(after) + 1
    B.insert(idx, {"id": bid, "durationInFrames": E["durationInFrames"]})
start = {}; at = 0
for b in B: start[b["id"]] = at; at += b["durationInFrames"]
for spec in sys.argv[2:]:
    bid, i, off = spec.split(":")
    print(start[bid] + round((T[bid][int(i)]["start"] + float(off)) * 30))
