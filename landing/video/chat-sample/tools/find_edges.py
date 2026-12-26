#!/usr/bin/env python3
"""Tìm nền/đường bị hở mép: sân khấu thu .96 nên vật rộng đúng 1920 sẽ cụt ở x≈38 và x≈1882, y≈1037.
Dùng: python3 tools/find_edges.py video.mp4"""
import subprocess, sys
import numpy as np
W, H = 960, 540
p = sys.argv[1]
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-vf", f"fps=1,scale={W}:{H}", "-pix_fmt", "gray", "-f", "rawvideo", "-"], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
out = []
for t, g in enumerate(a):
    L = (np.abs(g[:, 15] - g[:, 25]) > 12) & (np.abs(g[:, 3] - g[:, 14]) < 4)
    R = (np.abs(g[:, 944] - g[:, 934]) > 12) & (np.abs(g[:, 956] - g[:, 945]) < 4)
    B = (np.abs(g[523, :] - g[513, :]) > 12) & (np.abs(g[536, :] - g[524, :]) < 4)
    n = (int((L & R).sum()), int(B.sum()))
    if n[0] >= 4 or n[1] > 200: out.append((t, *n))
print(p.split("/")[-1], "hở mép:", " ".join(f"{t}s(ngang {x}, đáy {y})" for t, x, y in out[:12]) or "không")
