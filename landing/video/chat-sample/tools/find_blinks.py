"""Dò khung NHÁY: vật biến mất (hoặc hiện ra) đúng một khung rồi trở lại, thường do trình duyệt chụp hụt lúc xuất.
find_jumps.py khó thấy lỗi này vì hai khung liền nhau cùng đổi mạnh.   Dùng: python3 tools/find_blinks.py video.mp4 [...]
Với mỗi khung n, so từng ô 16×16: khác cả khung trước lẫn khung sau, mà khung trước và khung sau lại giống nhau."""
import subprocess, sys
import numpy as np
W, H, O = 320, 176, 16

def do(v):
    fps = eval(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", v], capture_output=True, text=True).stdout.strip().strip(","))
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-threads", "1", "-i", v, "-vf", f"scale={W}:{H}", "-pix_fmt", "gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    a = b = None; n = -1; ra = []
    o = lambda x, y: np.abs(x - y).reshape(H // O, O, W // O, O).mean((1, 3))
    while len(raw := p.stdout.read(W * H)) == W * H:
        c = np.frombuffer(raw, np.uint8).astype(np.int16).reshape(H, W); n += 1
        if a is not None:
            d = np.minimum(o(a, b), o(b, c)) - 1.5 * o(a, c)
            m = float(d.max())
            if m > 20: ra.append((n - 1, m, int((d > 6).sum())))
        a, b = b, c
    print(f"{v}: {n + 1} khung, {len(ra)} khung nháy", flush=True)
    for k, m, s in sorted(ra, key=lambda x: -x[1] * x[2])[:10]: print(f"   t={k / fps:7.2f}s khung {k} mạnh {m:.0f} rộng {s} ô", flush=True)

for v in sys.argv[1:]: do(v)
