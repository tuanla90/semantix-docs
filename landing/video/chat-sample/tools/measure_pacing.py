#!/usr/bin/env python3
"""Đo nhịp một video: số lần cắt, độ dài shot, mật độ chuyển động.

Dùng:  python measure_pacing.py video.mp4 [video2.mp4 ...] [--csv out.csv] [--sheet]
Cần:   ffmpeg trong PATH, python có numpy.  --sheet: xuất ảnh 1 frame/shot cạnh file video.

Chỉ số:
- cuts           số lần cắt cứng (ffmpeg scene score > 0.3)
- asl_s          độ dài shot trung bình (giây) = thời lượng / (cuts+1)
- cuts_per_min   số lần cắt mỗi phút
- static_pct     % frame gần như đứng yên (<0,2% điểm ảnh đổi) -> càng thấp càng "luôn chuyển động"
- motion_avg     % điểm ảnh đổi trung bình mỗi frame (độ "mạnh" của chuyển động)
- longest_still_s  đoạn đứng yên liên tục dài nhất (giây)
"""
import subprocess, sys, json, csv, os
import numpy as np

W, H = 192, 108
SCENE_T = 0.3
STILL_T = 0.002


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                          "stream=r_frame_rate:format=duration", "-of", "json", path], capture_output=True, text=True).stdout
    j = json.loads(out)
    num, den = j["streams"][0]["r_frame_rate"].split("/")
    return float(j["format"]["duration"]), float(num) / float(den)


def cuts(path):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-vf", f"select='gt(scene,{SCENE_T})',showinfo", "-an", "-f", "null", "-"],
                       capture_output=True, text=True)
    return [float(x.split("pts_time:")[1].split()[0]) for x in p.stderr.splitlines() if "pts_time:" in x]


def motion(path, fps):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", f"fps={min(fps, 30)},scale={W}:{H},format=gray",
                        "-f", "rawvideo", "-"], capture_output=True)
    a = np.frombuffer(p.stdout, np.uint8).reshape(-1, H, W).astype(np.int16)
    d = (np.abs(np.diff(a, axis=0)) > 6).mean(axis=(1, 2))
    still = d < STILL_T
    run = best = 0
    for s in still:
        run = run + 1 if s else 0
        best = max(best, run)
    f = min(fps, 30)
    return float(still.mean() * 100), float(d.mean() * 100), best / f


def sheet(path, cut_times):
    base = os.path.splitext(path)[0]
    times = [0.5] + [t + 0.4 for t in cut_times]
    sel = "+".join(f"between(t,{t:.2f},{t+0.04:.2f})" for t in times[:60])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-vf", f"select='{sel}',scale=384:-1,tile=6x10",
                    "-frames:v", "1", f"{base}.sheet.png"])


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    out_csv = sys.argv[sys.argv.index("--csv") + 1] if "--csv" in sys.argv else None
    if out_csv in args:
        args.remove(out_csv)
    rows = []
    for v in args:
        dur, fps = probe(v)
        c = cuts(v)
        st, mo, longest = motion(v, fps)
        row = {"video": os.path.basename(v), "dur_s": round(dur, 1), "cuts": len(c), "asl_s": round(dur / (len(c) + 1), 2),
               "cuts_per_min": round(len(c) / dur * 60, 1), "static_pct": round(st, 1), "motion_avg": round(mo, 2),
               "longest_still_s": round(longest, 1)}
        rows.append(row)
        print(" | ".join(f"{k}={v}" for k, v in row.items()))
        if "--sheet" in sys.argv:
            sheet(v, c)
    if out_csv and rows:
        with open(out_csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)


if __name__ == "__main__":
    main()
