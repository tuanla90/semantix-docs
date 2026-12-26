#!/usr/bin/env python3
"""Tìm khung hình bị giật: lượng điểm ảnh đổi vọt lên so với các khung kề bên.
Dùng: python3 tools/find_jumps.py video.mp4 [số dòng]"""
import subprocess, sys, re
import numpy as np
W, H = 384, 216
p = sys.argv[1]; top = int(sys.argv[2]) if len(sys.argv) > 2 else 25
fps = float(re.search(r"([\d.]+) fps", subprocess.run(["ffmpeg", "-hide_banner", "-i", p], capture_output=True, text=True).stderr).group(1))
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-vf", f"scale={W}:{H}", "-pix_fmt", "gray", "-f", "rawvideo", "-"], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
d = np.array([np.abs(a[i] - a[i - 1]).mean() for i in range(1, len(a))])
# so với khung kề hai bên: chuyển động mượt thì khung kề cũng đổi gần bằng
hon = np.array([d[i] - max(d[i - 1] if i else 0, d[i + 1] if i + 1 < len(d) else 0) for i in range(len(d))])
print(f"{len(a)} khung, {fps:g} fps; tổng giật {hon[hon > 0.25].sum():.1f}, số chỗ {int((hon > 0.25).sum())}")
for i in np.argsort(-hon)[:top]:
    if hon[i] > 0.25: print(f"t={(i + 1) / fps:7.2f}s khung {i + 1:5d}  đổi {d[i]:5.2f}  hơn kề {hon[i]:5.2f}")
