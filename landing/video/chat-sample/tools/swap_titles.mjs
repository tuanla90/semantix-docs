// Đổi chữ tiêu đề kiểu {f >= A ? <>..</> : <>..</>} trong Mid/Title/Big thành <Swap>, để chữ mới cũng hiện theo từng từ.
// Dùng: node tools/swap_titles.mjs src/LongX.tsx ...
import ts from "typescript"; import fs from "fs";
let tot = 0;
for (const file of process.argv.slice(2)) {
  let src = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX), edits = [];
  const strip = (e) => { while (ts.isParenthesizedExpression(e)) e = e.expression; return e; };
  const mark = (c) => { c = strip(c); return ts.isBinaryExpression(c) && c.operatorToken.kind === ts.SyntaxKind.GreaterThanEqualsToken && c.left.getText() === "f" ? c.right.getText() : null; };
  const conv = (e) => {
    e = strip(e); const steps = []; let base = "null";
    if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) { const a = mark(e.left); if (!a) return null; steps.push([a, e.right.getText()]); }
    else if (ts.isConditionalExpression(e)) { let x = e; while (ts.isConditionalExpression(x)) { const a = mark(x.condition); if (!a) return null; steps.push([a, x.whenTrue.getText()]); x = strip(x.whenFalse); } base = x.getText(); }
    else return null;
    return { steps, base };
  };
  const inTitle = (n, at) => { if (ts.isJsxExpression(n) && n.expression && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent))) { const r = conv(n.expression); if (r) { edits.push([n.getStart(), n.getEnd(), `<Swap at={${at}} base={${r.base}} steps={[${r.steps.map(([a, b]) => `[${a}, ${b}]`).join(", ")}]} />`]); return; } } ts.forEachChild(n, (c) => inTitle(c, at)); };
  const visit = (n) => {
    if (ts.isJsxElement(n) && ["Mid", "Title", "Big"].includes(n.openingElement.tagName.getText())) { const p = n.openingElement.attributes.properties.find((a) => a.name?.getText() === "at"); const at = p?.initializer?.expression?.getText() ?? "0"; n.children.forEach((c) => inTitle(c, at)); return; }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  if (!edits.length) continue;
  edits.sort((a, b) => b[0] - a[0]).forEach(([a, b, s]) => { src = src.slice(0, a) + s + src.slice(b); });
  if (!/\bSwap,/.test(src)) src = src.replace(/(import \{)([^}]*\} from "\.\/longkit";)/, "$1 Swap,$2");
  fs.writeFileSync(file, src); tot += edits.length;
}
console.log("đổi", tot, "chỗ");
