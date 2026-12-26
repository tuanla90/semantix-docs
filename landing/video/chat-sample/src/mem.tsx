import React from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { muot } from "./longkit";

/** Đổi cảnh mềm: thay cho `f < x && …` và `f < x ? A : B`, vốn làm hình bật/tắt trong đúng một khung.
    `tu`: hiện dần từ khung này. `den`: mờ hết đúng ở khung này. */
export const Khi: React.FC<{ tu?: number; den?: number; d?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ tu, den, d = 7, style, children }) => {
  const f = useCurrentFrame();
  if ((tu !== undefined && f < tu) || (den !== undefined && f > den + 1)) return null;
  const o = (tu === undefined ? 1 : muot(f, tu - 1, tu + d, 0, 1)) * (den === undefined ? 1 : muot(f, den - d, den + 1, 1, 0));
  return <div style={{ position: "absolute", inset: 0, ...style, opacity: o }}>{children}</div>;
};
/** pha màu qua d khung, thay cho `f >= at ? b : a`. Mốc là khung bắt đầu đổi. */
export const pha = (f: number, at: number, a: string, b: string, d = 9) => interpolateColors(muot(f, at, at + d, 0, 1), [0, 1], [a, b]);
/** tỷ lệ 0→1 mềm quanh mốc, dùng cho opacity/viền/bóng */
export const ti = (f: number, at: number, d = 9) => muot(f, at, at + d, 0, 1);
/** hai (hoặc nhiều) nội dung chồng cùng chỗ, tan vào nhau; ô giữ cỡ của nội dung lớn nhất nên không xô chữ */
export const Tan: React.FC<{ moc: number[]; d?: number; style?: React.CSSProperties; children: React.ReactNode[] }> = ({ moc, d = 8, style, children }) => {
  const f = useCurrentFrame();
  return <div style={{ display: "grid", ...style }}>{React.Children.map(children, (c, i) => <div style={{ gridArea: "1 / 1", opacity: (i ? muot(f, moc[i - 1], moc[i - 1] + d, 0, 1) : 1) * (i < moc.length ? muot(f, moc[i], moc[i] + d, 1, 0) : 1) }}>{c}</div>)}</div>;
};
/** cho một phần tử (thẻ div hoặc nét SVG) hiện dần từ mốc, không thêm lớp bọc nên giữ nguyên bố cục */
export const Moc: React.FC<{ tu: number; d?: number; children: React.ReactElement<{ style?: React.CSSProperties; opacity?: number | string }> }> = ({ tu, d = 7, children }) => {
  const f = useCurrentFrame(), k = muot(f, tu - 1, tu + d, 0, 1), { style, opacity } = children.props;
  if (f < tu) return null;
  return k >= 1 ? children : React.cloneElement(children, { style: { ...style, opacity: k * Number(style?.opacity ?? opacity ?? 1) } });
};
