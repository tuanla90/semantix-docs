#!/usr/bin/env python3
"""Ước lượng timings cho CẢ một slug chưa thu voice, để dựng hình trước.

Dùng (từ landing/video): python3 chat-sample/tools/estimate_slug.py videos/<slug>
Ghi beats.json + timings.json đánh dấu "estimated". Tốc độ đọc (từ/giây, nghỉ giữa câu) lấy trung bình
từ mọi slug đã có voice thật, nên gần với giọng clone hiện tại. Khi gen voice thật (gen_audio + align),
hai file này bị ghi đè bằng số thật; code dựng theo chỉ số câu/từ nên tự khớp lại, chỉ cần soát lại ảnh tĩnh.
"""
import json, re, sys, os, glob, importlib.util

slug_dir = sys.argv[1].rstrip("/"); slug = os.path.basename(slug_dir)
spec = importlib.util.spec_from_file_location("content", f"{slug_dir}/content.py")
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)

W = D = 0; gaps = []
for f in glob.glob(os.path.join(os.path.dirname(slug_dir), "*", "timings.json")):
    T = json.load(open(f))
    if any(isinstance(v, dict) for v in T.values()) or T.get("_estimated"): continue
    for k, v in T.items():
        if k == "short-outro": continue
        for x in v: W += len(x["words"]); D += x["end"] - x["start"]
        gaps += [v[i + 1]["start"] - v[i]["end"] for i in range(len(v) - 1)]
wps, gap = W / D, sum(gaps) / len(gaps)

timings, beats = {"_estimated": True}, []
for bid in m.ORDER:
    text = re.sub(r"\[[^\]]*\]\s*", "", m.BEATS[bid]); t, res = 0.05, []
    for line in text.split("\n"):
        for sent in re.findall(r"[^.?!]+[.?!]?", line):
            ws = sent.split()
            if not ws: continue
            words = []
            for w in ws:
                d = 1 / wps * (1.6 if w[-1] in ",:" else 1)
                words.append({"w": w, "s": round(t, 3), "e": round(t + d * 0.85, 3)}); t += d
            res.append({"text": " ".join(ws), "start": words[0]["s"], "end": words[-1]["e"], "words": words}); t += gap
        t += 0.35
    timings[bid] = res
    dur = round(res[-1]["end"] * 30) + 22
    beats.append({"id": bid, "audio": f"audio/{slug}/beat-{bid}.mp3", "durationSec": round(dur / 30, 2), "durationInFrames": dur, "estimated": True})
json.dump(timings, open(f"{slug_dir}/timings.json", "w"), ensure_ascii=False, indent=1)
json.dump(beats, open(f"{slug_dir}/beats.json", "w"), ensure_ascii=False, indent=2)
print(f"{slug}: {len(beats)} beat, {sum(b['durationInFrames'] for b in beats)/30:.1f}s ước lượng ({wps:.2f} từ/giây, nghỉ {gap:.2f}s)")
