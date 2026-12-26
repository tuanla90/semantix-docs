"""Bỏ phần phóng cố định của những beat vừa dựng lại (cảnh mới vẽ đủ khung sẵn): python3 tools/bo_fit.py LongX 00 01 02 …"""
import json, os, sys
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "fit.json"); t = json.load(open(p))
for b in sys.argv[2:]: t.get(sys.argv[1], {}).pop(b, None)
json.dump(t, open(p, "w"), ensure_ascii=False)
