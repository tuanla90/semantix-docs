"""Đổi raise={f > a && f < b} (tay bật/tắt đột ngột) thành raise={nhac(f, a, b)} (nhấc, hạ mượt). Dùng: python3 tools/tay.py src/LongX.tsx …"""
import re, sys
for p in sys.argv[1:]:
    t = open(p).read()
    def doi(m):
        a, b, con = None, None, []
        for x in m.group(1).split(" && "):
            x = x.strip(); g = re.fullmatch(r"f (>=?|<=?) (.+)", x)
            if g and g[1][0] == ">" and a is None: a = g[2]
            elif g and g[1][0] == "<" and b is None: b = g[2]
            else: con.append(x)
        if a is None and b is None: return m.group(0)
        k = f"nhac(f, {a or -99}{', ' + b if b else ''})"
        return "raise={" + (f"{' && '.join(con)} ? {k} : 0" if con else k) + "}"
    n = re.sub(r"raise=\{([^{}]*)\}", doi, t)
    if n != t:
        if not re.search(r"import \{[^}]*\bnhac\b", n):
            i = n.index("import "); i = n.index("\n", i) + 1; n = n[:i] + 'import { nhac } from "./illus";\n' + n[i:]
        open(p, "w").write(n); print("đổi", p)
