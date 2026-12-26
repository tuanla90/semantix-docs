// Đổi các chỗ bật/tắt trong một khung thành chuyển mềm (dùng src/mem.tsx).
// node tools/lam_mem.mjs [--xem] src/LongA.tsx ...
import ts from "typescript"; import fs from "fs";
const xem = process.argv.includes("--xem");
for (const file of process.argv.slice(2).filter((a) => a !== "--xem")) {
  const src = fs.readFileSync(file, "utf8"), sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const sua = [], dung = new Set(), dem = { khi: 0, mau: 0, mo: 0, moc: 0, bo: [] };
  const T = (n) => src.slice(n.getStart(sf), n.end);
  const tron = (n) => { while (ts.isParenthesizedExpression(n)) n = n.expression; return n; };
  // f < X → {den:X}; f >= X → {tu:X}; ghép bằng &&
  const dk = (n) => {
    n = tron(n); if (!ts.isBinaryExpression(n)) return null;
    const k = n.operatorToken.kind;
    if (k === ts.SyntaxKind.AmpersandAmpersandToken) { const a = dk(n.left), b = dk(n.right); return a && b && !(a.tu && b.tu) && !(a.den && b.den) ? { ...a, ...b } : null; }
    if (!ts.isIdentifier(n.left) || n.left.text !== "f") return null;
    if (k === ts.SyntaxKind.LessThanToken) return { den: T(n.right) };
    if (k === ts.SyntaxKind.GreaterThanEqualsToken || k === ts.SyntaxKind.GreaterThanToken) return { tu: T(n.right) };
    return null;
  };
  const NEO = new Set(["Mid", "Big", "Title", "Nguoi", "Bong", "Note"]);
  // phần tử tự đặt vị trí tuyệt đối thì bọc Khi không làm xô bố cục
  const neo = (n) => {
    n = tron(n);
    if (ts.isJsxFragment(n)) { const c = n.children.filter((x) => !(ts.isJsxText(x) && !x.text.trim())); return c.length > 0 && c.every((x) => !ts.isJsxText(x) && neo(ts.isJsxExpression(x) && x.expression ? (() => { let e = tron(x.expression); if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) e = tron(e.right); return e; })() : x)); }
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === "map" && n.arguments[0] && ts.isArrowFunction(n.arguments[0]) && !ts.isBlock(n.arguments[0].body)) return neo(n.arguments[0].body);
    const o = ts.isJsxElement(n) ? n.openingElement : ts.isJsxSelfClosingElement(n) ? n : null; if (!o) return false;
    const ten = T(o.tagName);
    if (/^[a-z]/.test(ten) && ten !== "div" && ten !== "svg") return false;
    const st = o.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "style"), s = st ? T(st) : "";
    if (/position:\s*"relative"/.test(s)) return false;
    if (NEO.has(ten)) return true;
    if (ten === "Pop" || ten === "Roi") return /\b(left|right|top)\b/.test(s) || ten === "Roi";
    return /position:\s*"absolute"/.test(s);
  };
  const trongSvg = (n) => { for (let p = n.parent; p; p = p.parent) if (ts.isJsxElement(p)) { const t = T(p.openingElement.tagName); if (/^(svg|g|defs|mask)$/.test(t)) return true; if (t === "div") return false; } return false; };
  const boc = (n) => (ts.isJsxFragment(tron(n)) ? src.slice(tron(n).openingFragment.end, tron(n).closingFragment.getStart(sf)) : ts.isCallExpression(tron(n)) ? `{${T(tron(n))}}` : T(tron(n)));
  const khi = (d, n) => `<Khi${d.tu ? ` tu={${d.tu}}` : ""}${d.den ? ` den={${d.den}}` : ""}>${boc(n)}</Khi>`;
  const mau = (n) => { n = tron(n); return ts.isStringLiteral(n) ? /^#[0-9a-fA-F]{3,8}$|^rgba?\(/.test(n.text) : /^(C\.(?!line$)\w+|[A-Z][A-Z0-9]{1,8}|c|col)$/.test(T(n)); };
  const so = (n) => ts.isNumericLiteral(tron(n)) || (ts.isConditionalExpression(tron(n)) && so(tron(n).whenTrue) && so(tron(n).whenFalse));
  const di = (n) => {
    if (ts.isJsxExpression(n) && n.expression && !ts.isJsxAttribute(n.parent)) {
      const e = tron(n.expression);
      if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) {
        const d = dk(e.left);
        // chỉ có `tu`: bên trong thường đã có Pop tự hiện dần
        if (d && d.den && neo(e.right) && !trongSvg(n)) { sua.push([n.getStart(sf), n.end, khi(d, e.right)]); dung.add("Khi"); dem.khi++; return; }
        // chỉ có `tu`, ngay sau là thẻ trần chưa tự hiện dần: hiện mềm bằng Moc (dùng được cả trong SVG)
        const trai = tron(e.left), L = ts.isBinaryExpression(trai) && trai.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken && !d ? trai : null, dt = d ?? (L && dk(L.right)), E = tron(e.right);
        if (dt && dt.tu && !dt.den) {
          const o = ts.isJsxElement(E) ? E.openingElement : ts.isJsxSelfClosingElement(E) ? E : null, ten = o ? T(o.tagName) : "";
          const nguyen = `<Moc tu={${dt.tu}}>${T(E)}</Moc>`;
          if (o && (/^[a-z]/.test(ten) || ten === "Note") && !/opacity(=\{|: ?)(lerp|muot|Math|ti|pha)|pathLength/.test(T(o)) && !(ts.isJsxElement(E) && /^\s*\{?<Pop/.test(src.slice(o.end, o.end + 12)))) {
            sua.push([n.getStart(sf), n.end, ten === "Note" ? `${L ? `{${T(L.left)} && ` : ""}<Khi tu={${dt.tu}}>${T(E)}</Khi>${L ? "}" : ""}` : L ? `{${T(L.left)} && ${nguyen}}` : nguyen]); dung.add(ten === "Note" ? "Khi" : "Moc"); dem.moc++; return;
          }
        }
        if (d && d.den) dem.bo.push(T(n).slice(0, 110));
      }
      if (ts.isConditionalExpression(e)) {
        const d = dk(e.condition), A = tron(e.whenTrue), B = tron(e.whenFalse), rong = (x) => x.kind === ts.SyntaxKind.NullKeyword;
        if (d && !(d.tu && d.den) && !trongSvg(n) && (neo(A) || rong(A)) && (neo(B) || rong(B))) {
          const X = d.tu ?? d.den, dA = d.tu ? { tu: X } : { den: X }, dB = d.tu ? { den: X } : { tu: X };
          sua.push([n.getStart(sf), n.end, (rong(A) ? "" : khi(dA, A)) + (rong(B) ? "" : khi(dB, B))]); dung.add("Khi"); dem.khi++; return;
        }
        if (d && (ts.isJsxElement(A) || ts.isJsxFragment(A))) dem.bo.push(T(n).slice(0, 110));
      }
    }
    if (ts.isConditionalExpression(n)) {
      const p = n.parent, ten = ts.isPropertyAssignment(p) ? p.name.getText(sf) : ts.isJsxExpression(p) && ts.isJsxAttribute(p.parent) ? p.parent.name.getText(sf) : "", d = dk(n.condition);
      if (d && !(d.tu && d.den)) {
        const X = d.tu ?? d.den, truoc = d.tu ? n.whenFalse : n.whenTrue, sau = d.tu ? n.whenTrue : n.whenFalse;
        if (/^(color|background|backgroundColor|fill|stroke)$/.test(ten) && mau(truoc) && mau(sau)) { sua.push([n.getStart(sf), n.end, `pha(f, ${X}, ${T(truoc)}, ${T(sau)})`]); dung.add("pha"); dem.mau++; return; }
        if (/^(opacity)$/.test(ten) && so(truoc) && so(sau)) { sua.push([n.getStart(sf), n.end, `${T(truoc)} + (${T(sau)} - ${T(truoc)}) * ti(f, ${X})`]); dung.add("ti"); dem.mo++; return; }
      }
    }
    ts.forEachChild(n, di);
  };
  di(sf);
  console.log(`${file}: khi ${dem.khi}, màu ${dem.mau}, mờ ${dem.mo}, mốc ${dem.moc}`); if (xem) dem.bo.forEach((b) => console.log("   bỏ qua:", b.replace(/\s+/g, " ")));
  if (xem || !sua.length) continue;
  let out = src; for (const [a, b, s] of sua.sort((x, y) => y[0] - x[0])) out = out.slice(0, a) + s + out.slice(b);
  if (!/from "\.\/mem"/.test(out)) { const i = [...out.matchAll(/^(import[^;]*?|\} )from "[^"]+";$/gm)].pop(); const k = i.index + i[0].length; out = out.slice(0, k) + `\nimport { ${[...dung].join(", ")} } from "./mem";` + out.slice(k); }
  else out = out.replace(/import \{([^}]*)\} from "\.\/mem";/, (_, m) => `import { ${[...new Set([...m.split(",").map((x) => x.trim()).filter(Boolean), ...dung])].join(", ")} } from "./mem";`);
  fs.writeFileSync(file, out);
}
