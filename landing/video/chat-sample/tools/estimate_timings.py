#!/usr/bin/env python3
"""Ước lượng timings cho beat CHƯA thu voice, để dựng hình trước.

Dùng: python estimate_timings.py <thư mục slug> <beat_id> <file ra.json>
Tốc độ lấy từ chính các beat đã có voice của slug (từ/giây + nghỉ giữa câu), nên khớp giọng hiện tại.
Khi đã thu voice thật và chạy align, timings.json có beat này và code tự dùng số thật thay cho file ước lượng.
"""
import json, re, sys, importlib.util

slug_dir, bid, out = sys.argv[1], sys.argv[2], sys.argv[3]
spec = importlib.util.spec_from_file_location("content", f"{slug_dir}/content.py")
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
T = json.load(open(f"{slug_dir}/timings.json"))
sents = [x for k, v in T.items() if k != "short-outro" for x in v]
wps = sum(len(x["words"]) for x in sents) / sum(x["end"] - x["start"] for x in sents)
gaps = [v[i + 1]["start"] - v[i]["end"] for k, v in T.items() for i in range(len(v) - 1)]
gap = sum(gaps) / len(gaps)

text = re.sub(r"\[[^\]]*\]\s*", "", m.BEATS[bid])
t, res = 0.05, []
for line in text.split("\n"):
    for sent in re.findall(r"[^.?!]+[.?!]?", line):
        ws = sent.split()
        if not ws:
            continue
        words = []
        for w in ws:
            d = 1 / wps * (1.6 if w[-1] in ",:" else 1)  # dấu phẩy, hai chấm: chậm lại chút
            words.append({"w": w, "s": round(t, 3), "e": round(t + d * 0.85, 3)}); t += d
        res.append({"text": " ".join(ws), "start": words[0]["s"], "end": words[-1]["e"], "words": words}); t += gap
    t += 0.35  # xuống dòng = nhịp nghỉ
end = res[-1]["end"]
json.dump({"id": bid, "estimated": True, "wps": round(wps, 2), "durationInFrames": round(end * 30) + 22, "sentences": res}, open(out, "w"), ensure_ascii=False, indent=1)
print(f"{bid}: {len(res)} câu, {end:.1f}s (ước lượng, {wps:.2f} từ/giây)")
