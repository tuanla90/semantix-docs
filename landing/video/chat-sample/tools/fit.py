#!/usr/bin/env python3
"""Tính src/fit.json: phép phóng cố định để hình mỗi cảnh lấp khung thay vì lép ở nửa trên.
Dùng: python3 tools/fit.py <thư mục tạm> <Comp> [<Comp>...]   (chạy lại khi đổi cảnh hoặc đổi voice)
REUSE=1: dùng lại ảnh đo cũ. Cảnh tràn mép (đường, đồng cỏ), cảnh đã đầy, cảnh cần phóng dưới 8% thì giữ nguyên."""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z = 0.25                      # ảnh đo nhỏ bằng 1/4 khung
X0, X1, Y0, Y1 = 80, 1840, 104, 800   # vùng được dùng: dưới logo, trên dòng ghi chú và phụ đề
SMAX, SMIN = 1.5, 1.08

def frames(d, step):
    out = {}
    for n in sorted(os.listdir(d)):
        g = np.asarray(Image.open(f"{d}/{n}").convert("RGB")).astype(np.int16)
        out[int(re.search(r"(\d+)", n).group(1)) * step] = np.abs(g - (0, 255, 0)).sum(2) > 150
    return out

def fit(masks):
    """masks: các khung của một cảnh → [s, tx, ty] hoặc None"""
    if len(masks) < 2: return None, "ngắn"
    m = np.stack(masks); solid = (m[1:] & m[:-1]).any(0)   # có mặt ở ít nhất hai khung liền nhau, bỏ vật đang bay
    solid &= np.roll(solid, 1, 0) | np.roll(solid, 1, 1)
    if not solid.any(): return None, "trống"
    ys, xs = np.where(solid); H, W = solid.shape
    x0, x1, y0, y1 = xs.min() / Z, (xs.max() + 1) / Z, ys.min() / Z, (ys.max() + 1) / Z
    if x0 <= 6 or x1 >= 1914 or y1 >= 1040: return None, "tràn mép"
    s = min((X1 - X0) / (x1 - x0), (Y1 - Y0) / (y1 - y0), SMAX)
    if y1 > 868:                  # hình lấn xuống phụ đề: thu lại cho vừa
        s = min(1, (X1 - X0) / (x1 - x0), (850 - 96) / (y1 - y0))
        nx, ny = x0 + (x1 - x0) * (1 - s) / 2, 850 - (y1 - y0) * s
        ny = min(ny, max(y0, 96))
        st = lambda x: (x - 960) / 0.96 + 960
        return [round(s, 3), round(st(nx) - s * st(x0), 1), round(ny / 0.96 - s * y0 / 0.96, 1)], f"lấn phụ đề (đáy {y1:.0f}), thu {s:.2f}"
    if s < SMIN: return None, f"đã đầy ({s:.2f})"
    w, h = (x1 - x0) * s, (y1 - y0) * s
    nx, ny = (1920 - w) / 2, Y0 + (Y1 - Y0 - h) * 0.42      # góc trái trên mới, tính trên màn hình
    # màn hình → toạ độ sân khấu (Drift thu .96 quanh giữa mép trên)
    st = lambda x: (x - 960) / 0.96 + 960
    return [round(s, 3), round(st(nx) - s * st(x0), 1), round(ny / 0.96 - s * y0 / 0.96, 1)], f"{s:.2f}"

def giong(a, b):
    """hai cảnh liền nhau có chung hình đứng yên không"""
    if not a.any() or not b.any(): return False
    return (a & b).sum() > 0.6 * min(a.sum(), b.sum())

def one(comp, tmp):
    d = f"{tmp}/{comp}"
    if not (os.environ.get("REUSE") and os.path.exists(f"{d}/phases.txt")): subprocess.run(["rm", "-rf", d]); subprocess.run(["node", "tools/fit.mjs", f"{tmp}/bundle", comp, d], cwd=R, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    src = open(f"{R}/src/{comp}.tsx").read()
    slug = re.search(r"videos/([\w-]+)/beats\.json", src).group(1)
    beats = json.load(open(f"{R}/../videos/{slug}/beats.json"))
    # beat sản phẩm thêm sau nằm trong src/est, chèn như loadSlug làm (thiếu bước này thì mọi beat phía sau bị lệch khung)
    est = dict(re.findall(r'import (\w+) from "\./est/([\w.-]+\.json)"', src))
    for ten, sau in re.findall(r'\{ est: (\w+) as Est, after: "(\w+)" \}', src):
        e = json.load(open(f"{R}/src/est/{est[ten]}"))
        if not any(x["id"] == e["id"] for x in beats): beats.insert([x["id"] for x in beats].index(sau) + 1, e)
    trong, ngoai = frames(f"{d}/trong", 10), frames(f"{d}/ngoai", 30)
    ph = [l.split("|")[1:] for l in open(f"{d}/phases.txt").read().split("\n") if l]
    res, log, at = {}, [], 0
    for x in beats:
        i, L = x["id"], x["durationInFrames"]; lo, hi = at, at + L; at = hi
        inb = lambda D, a, b: [D[k] for k in sorted(D) if lo + a <= k <= lo + b]
        P = sorted([(int(a), int(b) if b else L) for j, a, b in ph if j == i])
        P = [(a, b) for a, b in P if a < L]
        if not P or any(m.sum() > 6 for m in inb(ngoai, 4, L - 4)):
            v, n = fit(inb(trong, 6, L - 4)); log.append(f"{i} cả beat {n}")
            if v: res[i] = {"b": v}
            continue
        G = [inb(trong, a + 6, b - 6) for a, b in P]
        nhom = [[0]]
        for k in range(1, len(P)):
            if G[k - 1] and G[k] and giong(G[k - 1][-1], G[k][0]): nhom[-1].append(k)
            else: nhom.append([k])
        for n in nhom:
            v, why = fit([m for k in n for m in G[k]]); log.append(f"{i}:{'+'.join(str(P[k][0]) for k in n)} {why}")
            if v:
                for k in n: res.setdefault(i, {})[str(P[k][0])] = v
    return comp, res, log

if __name__ == "__main__":
    tmp, comps = sys.argv[1], sys.argv[2:]
    if not os.path.isdir(f"{tmp}/bundle"):
        subprocess.run(["npx", "remotion", "bundle", "src/index.ts", "--out-dir", f"{tmp}/bundle", "--log=error"], cwd=R, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    p = f"{R}/src/fit.json"
    with ThreadPoolExecutor(4) as ex:
        for comp, res, log in ex.map(lambda c: one(c, tmp), comps):
            F = json.load(open(p)); F[comp] = res; F = dict(sorted(F.items()))
            open(p, "w").write("{\n" + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in F.items()) + "\n}\n")
            print(comp, " · ".join(log), flush=True)
