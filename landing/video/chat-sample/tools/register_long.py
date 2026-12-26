"""Đăng ký một bản dài mới: python3 tools/register_long.py LongGoodhart GOODHART goodhart goodhart-guardrail-metrics"""
import re, sys
comp, total, key, slug = sys.argv[1:5]
p = "src/Root.tsx"; t = open(p).read()
if f"import {{ {comp}," not in t:
    m = re.search(r"^import \{ Long", t, re.M)
    t = t[:m.start()] + f'import {{ {comp}, TOTAL_{total} }} from "./{comp}";\n' + t[m.start():]
    i = t.index('      <Composition id="Long')
    t = t[:i] + f'      <Composition id="{comp}" component={{{comp}}} durationInFrames={{TOTAL_{total}}} fps={{30}} width={{1920}} height={{1080}} defaultProps={{{{ audio: false, fps60: false }}}} calculateMetadata={{khung60(TOTAL_{total})}} />\n' + t[i:]
    open(p, "w").write(t)
p = "package.json"; t = open(p).read()
if f'"render:{key}"' not in t:
    last = list(re.finditer(r'^    "render:[^\n]*"(,?)$', t, re.M))[-1]
    line = last.group(0).rstrip(",")
    t = t[:last.start()] + line + f',\n    "render:{key}": "remotion render src/index.ts {comp} out/{slug}.mp4"' + (last.group(1) or "") + t[last.end():]
    open(p, "w").write(t)
