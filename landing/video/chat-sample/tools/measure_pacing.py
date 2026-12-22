#!/usr/bin/env python3
"""Đo nhịp một video: số lần cắt, độ dài shot, mật độ chuyển động.

Dùng:  python measure_pacing.py video.mp4 [video2.mp4 ...] [--csv out.csv] [--sheet] [--sheet-dir DIR] [--ffmpeg PATH]
Cần:   python có numpy + ffmpeg (trong PATH, hoặc --ffmpeg, hoặc biến môi trường FFMPEG). Không cần ffprobe.
       --sheet: xuất ảnh 1 frame/shot (cạnh file video, hoặc vào --sheet-dir).

NGƯỠNG CỐ ĐỊNH (không sửa, để mọi số đo cùng hệ quy chiếu với mốc Semanio v1):
  khung phân tích 192x108 xám, tối đa 30 fps · điểm ảnh "đổi" khi lệch > 6/255
  frame "đứng yên" khi < 0,2% điểm ảnh đổi · cắt cứng khi ffmpeg scene score > 0,3

Chỉ số:
- cuts           số lần cắt cứng (ffmpeg scene score > 0.3)
- asl_s          độ dài shot trung bình (giây) = thời lượng / (cuts+1)
- cuts_per_min   số lần cắt mỗi phút
- static_pct     % frame gần như đứng yên (<0,2% điểm ảnh đổi) -> càng thấp càng "luôn chuyển động"
- motion_avg     % điểm ảnh đổi trung bình mỗi frame (độ "mạnh" của chuyển động)
- longest_still_s  đoạn đứng yên liên tục dài nhất (giây)
"""
import subprocess, sys, csv, os, re
import numpy as np

W, H = 192, 108
SCENE_T = 0.3
STILL_T = 0.002


def _arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


FF = _arg("--ffmpeg") or os.environ.get("FFMPEG") or "ffmpeg"


def probe(path):
    """thời lượng + fps, đọc từ ffmpeg -i (không cần ffprobe)"""
    err = subprocess.run([FF, "-hide_banner", "-i", path], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    d = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err)
    fps = re.search(r"Video:.*?([\d.]+) fps", err)
    dur = int(d.group(1)) * 3600 + int(d.group(2)) * 60 + float(d.group(3))
    return dur, float(fps.group(1)) if fps else 30.0


def cuts(path):
    p = subprocess.run([FF, "-hide_banner", "-i", path, "-vf", f"select='gt(scene,{SCENE_T})',showinfo", "-an", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    return [float(x.split("pts_time:")[1].split()[0]) for x in p.stderr.splitlines() if "pts_time:" in x]


def motion(path, fps):
    p = subprocess.run([FF, "-v", "error", "-i", path, "-vf", f"fps={min(fps, 30)},scale={W}:{H},format=gray",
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


def sheet(path, cut_times, out_dir=None):
    base = os.path.splitext(path)[0]
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
        base = os.path.join(out_dir, os.path.splitext(os.path.basename(path))[0])
    times = [0.5] + [t + 0.4 for t in cut_times]
    sel = "+".join(f"between(t,{t:.2f},{t+0.04:.2f})" for t in times[:60])
    subprocess.run([FF, "-v", "error", "-y", "-i", path, "-vf", f"select='{sel}',scale=384:-1,tile=6x10",
                    "-frames:v", "1", f"{base}.sheet.png"])


def main():
    vals = {_arg(k) for k in ("--csv", "--sheet-dir", "--ffmpeg")}
    args = [a for a in sys.argv[1:] if not a.startswith("--") and a not in vals]
    out_csv = _arg("--csv")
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
            sheet(v, c, _arg("--sheet-dir"))
    if out_csv and rows:
        with open(out_csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)


if __name__ == "__main__":
    main()
