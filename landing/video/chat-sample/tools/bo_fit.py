"""Bỏ phần phóng cố định (fit.json) và mốc hoà cảnh cũ (tan.json) của những beat vừa dựng lại: python3 tools/bo_fit.py LongX 00 01 02 …"""
import json, os, sys
for ten in ("fit.json", "tan.json"):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", ten); t = json.load(open(p))
    for b in sys.argv[2:]: t.get(sys.argv[1], {}).pop(b, None)
    json.dump(t, open(p, "w"), ensure_ascii=False)
