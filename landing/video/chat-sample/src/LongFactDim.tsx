import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, joinPhrase,
} from "./longkit";
import TJ from "../../videos/data-modeling-fact-dimension/timings.json";
import BJ from "../../videos/data-modeling-fact-dimension/beats.json";
import EST04b from "./est/data-modeling-fact-dimension-04b.json";

/* BẢN DÀI "Fact và Dimension" (slug data-modeling-fact-dimension), dựng theo voice thật.
   Sản phẩm ở beat 04b (lời mới, chưa thu voice), đặt trước phần chốt 05. Khách "Lan" là ví dụ trong lời thoại.
   Claim 04b: vi/studio/data-models.md, vi/studio/relations.md. Số liệu trong bảng là minh hoạ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "data-modeling-fact-dimension", [{ est: EST04b as Est, after: "04" }]);
joinPhrase(TM, ["Tíc", "Tóc", "Sóp"], "TikTok Shop");
joinPhrase(TM, ["sờ-ta", "xkê-ma"], "star schema");
joinPhrase(TM, ["data", "que-hao"], "data warehouse");
const MONO = "'DejaVu Sans Mono', monospace";
const DIMS = [["Sản phẩm", AMBER, ["sp_id", "ten_sp", "loai", "mau", "size"]], ["Khách hàng", SKY, ["khach_id", "ten", "tinh", "hang", "ngay_tham_gia"]], ["Thời gian", EMERALD, ["ngay_id", "ngay", "thang", "quy", "nam"]], ["Kênh bán", ROSE, ["kenh_id", "ten_kenh", "loai_kenh", "phi_san"]]] as const;

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Grid: React.FC<{ cols: string[]; rows: string[][]; hl?: (r: number, c: number) => string | undefined; size?: number; head?: string }> = ({ cols, rows, hl, size = 20, head = C.bg2 }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, overflow: "hidden" }}>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols.length}, 1fr)`, background: head }}>
      {cols.map((c) => <div key={c} style={{ padding: "8px 10px", font: `700 ${size}px ${MONO}`, color: C.ink2, whiteSpace: "nowrap", overflow: "hidden" }}>{c}</div>)}
    </div>
    {rows.map((r, i) => (
      <div key={i} style={{ display: "grid", gridTemplateColumns: `repeat(${cols.length}, 1fr)`, borderTop: `1px solid ${C.line}` }}>
        {r.map((v, j) => <div key={j} style={{ padding: "7px 10px", font: `500 ${size}px ${FONT}`, background: hl?.(i, j), whiteSpace: "nowrap", overflow: "hidden" }}>{v}</div>)}
      </div>
    ))}
  </div>
);
/** sơ đồ ngôi sao: fact ở giữa, 4 dimension quanh, đường nối mọc dần */
const Star: React.FC<{ at: number; cx?: number; cy?: number; on?: number[]; compact?: boolean }> = ({ at, cx = 960, cy = 500, on = [], compact }) => {
  const f = useCurrentFrame();
  const R = compact ? [330, 210] : [420, 250];
  const pos = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => [cx + x * R[0], cy + y * R[1]]);
  const k = lerp(f, at + 10, at + 30, 0, 1);
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
        {pos.map(([x, y], i) => <line key={i} x1={cx} y1={cy} x2={cx + (x - cx) * k} y2={cy + (y - cy) * k} stroke={on.includes(i) ? DIMS[i][1] : C.line} strokeWidth={on.includes(i) ? 6 : 4} />)}
      </svg>
      <Pop at={at} style={{ left: cx - 160, top: cy - 70, width: 320 }}>
        <div style={{ background: C.acc, color: "#fff", borderRadius: 18, padding: "20px 24px", textAlign: "center" }}>
          <div style={{ font: `800 34px ${FONT}` }}>Đơn hàng</div><div style={{ font: `500 22px ${FONT}`, opacity: 0.85 }}>FACT · số đo</div>
        </div>
      </Pop>
      {pos.map(([x, y], i) => (
        <Pop key={i} at={at + 12 + i * 5} style={{ left: x - 140, top: y - 50, width: 280 }}>
          <div style={{ background: "#fff", border: `3px solid ${on.includes(i) ? DIMS[i][1] : C.line}`, borderRadius: 16, padding: "16px 20px", textAlign: "center" }}>
            <div style={{ font: `700 30px ${FONT}`, color: DIMS[i][1] }}>{DIMS[i][0]}</div><div style={{ font: `500 20px ${FONT}`, color: C.ink3 }}>DIMENSION · mô tả</div>
          </div>
        </Pop>
      ))}
    </>
  );
};

/* ---------- 00. Câu hỏi bốn lát cắt ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={200} size={40} color={C.ink2}>Sếp hỏi: doanh thu…</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", gap: 24 }}>
          {[["áo", "Áo khoác", AMBER], ["tik", "TikTok Shop", ROSE], ["Hà", "Khách Hà Nội", SKY], ["tháng", "Tháng Ba", EMERALD]].map(([k, t, c]) => (
            <Pop key={k} at={w(b, 1, k)} style={{ position: "relative" }}><Tag color="#fff" bg={c} size={40}>{t}</Tag></Pop>
          ))}
        </div>
        <Big at={s(b, 1, 4)} top={460} size={70}>= ? đồng</Big>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Pop at={s(b, 2)} style={{ left: 260, top: 180, width: 800 }}>
          <Grid cols={["Đơn", "Ngày", "SP", "Khách", "Tỉnh", "Kênh", "Tiền"]} rows={Array.from({ length: 9 }, (_, i) => [`#${1201 + i}`, `0${(i % 3) + 1}/03`, ["Áo khoác", "Quần", "Áo thun"][i % 3], ["Lan", "Minh", "Hà", "Tú"][i % 4], ["Hà Nội", "HCM", "Đà Nẵng"][i % 3], ["TikTok Shop", "Shopee", "Web"][i % 3], `${(i * 37) % 900 + 120}k`])} size={18} />
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 1120, top: 220 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>✓ Từng đơn, từng đồng</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 1120, top: 320, width: 560 }}><Card style={{ padding: 28 }}><div style={{ font: `700 32px ${FONT}` }}>🕐 Lọc tay cả buổi</div><div style={{ font: `600 28px ${FONT}`, color: C.bad, marginTop: 8 }}>…vẫn không chắc đúng</div></Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 260, top: 640, font: `500 22px ${FONT}`, color: C.ink3 }}>dữ liệu minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Mid at={s(b, 5)} top={250} size={40} color={C.ink2}>Đủ số, đủ công cụ rồi. Hỏi được câu nào nằm ở…</Mid>
        <Big at={w(b, 5, "cách")} top={360} size={86} color={C.acc}>cách bạn sắp mấy cái bảng.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Bảng phẳng giấu bom ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const lan = f >= s(b, 4) && f < s(b, 5);
  const ch = f >= s(b, 5);
  const rows = Array.from({ length: 10 }, (_, i) => [`#${1201 + i}`, i % 3 === 0 ? "Lan" : ["Minh", "Hà"][i % 2], i % 3 === 0 ? "Cầu Giấy" : "Q.1", ch && i % 4 === 1 ? "Tik Tok" : ["TikTok Shop", "Shopee"][i % 2], `${(i * 37) % 900 + 120}k`]);
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} style={{ left: 160, top: 170, width: 900 }}>
          <Grid cols={["Đơn", "Khách", "Địa chỉ", "Kênh", "Tiền"]} rows={rows} size={22} hl={(r, c) => (lan && r % 3 === 0 && (c === 1 || c === 2) ? "#FEE2E2" : ch && c === 3 && rows[r][3] === "Tik Tok" ? "#FEF9C3" : undefined)} />
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1140, top: 180 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>Trông thì gọn</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 1140, top: 260, font: `700 40px ${FONT}` }}>Bảng phẳng = <span style={{ color: C.bad }}>giấu sẵn bom 💣</span></Pop>
        <Pop at={s(b, 4)} style={{ left: 1140, top: 360, width: 620 }}><Card style={{ padding: 26 }}><div style={{ font: `700 30px ${FONT}` }}>Khách Lan đổi địa chỉ</div><div style={{ font: `500 26px ${FONT}`, color: C.bad, marginTop: 6 }}>Sửa hàng trăm dòng · sót một dòng là số sai</div></Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1140, top: 530, width: 620 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 30px ${FONT}` }}>“Tik Tok” ≠ “TikTok Shop”</div>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-end", marginTop: 14, height: 120 }}>
              <div style={{ width: 120, height: 70, background: ROSE, borderRadius: 6 }} /><div style={{ width: 120, height: 50, background: ROSE + "88", borderRadius: 6 }} />
            </div>
            <div style={{ font: `500 24px ${FONT}`, color: C.bad, marginTop: 6 }}>Máy coi là hai kênh, doanh thu bị chia đôi</div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={280} size={46} color={C.ink2}>Bảng phẳng không sai khi dữ liệu còn bé.</Mid>
        <Big at={s(b, 7)} top={390} size={66}>Nó bế tắc đúng lúc <Acc c={C.bad}>câu hỏi bắt đầu khó</Acc>.</Big>
      </Phase>
    </>
  );
};

/* ---------- 02. Bảng fact ---------- */
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Pop at={0} style={{ left: 0, right: 0, top: 140, textAlign: "center", font: `600 38px ${FONT}`, color: C.ink2 }}>Lối ra: tách làm hai loại bảng</Pop>
      <Pop at={s(b, 1)} style={{ left: 200, top: 220, width: 620 }}>
        <Grid head={C.accSoft} cols={["ma_don", "ngay_id", "sp_id", "khach_id", "doanh_thu"]} rows={Array.from({ length: 12 }, (_, i) => [`${1201 + i}`, `${305 + (i % 3)}`, `${10 + (i % 5)}`, `${70 + (i % 7)}`, `${(i * 37) % 900 + 120}k`])} size={18} />
        <div style={{ textAlign: "center", font: `700 30px ${FONT}`, color: C.ink3, marginTop: 6 }}>⋮</div>
      </Pop>
      <Pop at={s(b, 1)} style={{ left: 900, top: 220, width: 820 }}>
        <div style={{ font: `800 72px ${DISPLAY}`, color: C.acc }}>Bảng FACT</div>
        <div style={{ font: `500 34px ${FONT}`, color: C.ink2, marginTop: 8 }}>Ghi lại chuyện đã xảy ra</div>
      </Pop>
      <Pop at={s(b, 2)} style={{ left: 900, top: 400 }}><Tag color={C.ink} bg={C.bg2} size={30}>Mỗi dòng = một sự kiện: một đơn, một giao dịch</Tag></Pop>
      <Pop at={s(b, 4)} style={{ left: 900, top: 470 }}><Tag color={C.ink} bg={C.bg2} size={30}>Cột = số cộng được: doanh thu, số lượng</Tag></Pop>
      <Pop at={s(b, 6)} style={{ left: 900, top: 570, font: `800 56px ${DISPLAY}` }}>Fact = <Acc>động từ</Acc></Pop>
      <Pop at={s(b, 7)} style={{ left: 900, top: 650, font: `500 32px ${FONT}`, color: C.ink2 }}>Đã bán cái gì, bao nhiêu</Pop>
      <Pop at={s(b, 8)} style={{ left: 900, top: 730 }}><Tag size={32}>Gầy mà dài: ít cột, cực nhiều dòng</Tag></Pop>
    </>
  );
};

/* ---------- 03. Bảng dimension ---------- */
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 120, top: 210, width: 1680, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {DIMS.map(([n, c, cols], i) => (
            <Pop key={n} at={s(b, 1, i * 0.6)} style={{ position: "relative" }}>
              <div style={{ font: `700 28px ${FONT}`, color: c, marginBottom: 8 }}>{n}</div>
              <Grid cols={[...cols]} rows={[cols.map((_, j) => ["…", "…"][j % 2]), cols.map(() => "…")]} size={18} />
            </Pop>
          ))}
        </div>
        <Pop at={s(b, 0)} style={{ left: 0, right: 0, top: 120, textAlign: "center", font: `800 40px ${DISPLAY}`, color: SKY }}>Bảng DIMENSION · phần mô tả để cắt lát</Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 600, textAlign: "center", font: `800 52px ${DISPLAY}` }}>Dimension = <Acc c={SKY}>tính từ</Acc></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", gap: 18 }}>
          {["Của ai?", "Loại nào?", "Ở đâu?", "Khi nào?"].map((t) => <Tag key={t} color={C.ink} bg="#E0F2FE" size={30}>{t}</Tag>)}
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 770, textAlign: "center" }}><Tag size={30}>Béo mà ngắn: nhiều cột mô tả, ít dòng · mỗi khách đúng một dòng gốc</Tag></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={180} size={40} color={C.ink2}>Mẹo phân biệt cho nhanh</Mid>
        <Pop at={s(b, 8)} style={{ left: 260, top: 290, width: 660 }}><Card style={{ padding: 34, borderColor: C.acc, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>Muốn cộng, đếm, tính trung bình</div><div style={{ font: `800 54px ${DISPLAY}`, color: C.acc, marginTop: 10 }}>→ FACT</div></Card></Pop>
        <Pop at={s(b, 9)} style={{ left: 1000, top: 290, width: 660 }}><Card style={{ padding: 34, borderColor: SKY, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>Muốn lọc theo, nhóm theo</div><div style={{ font: `800 54px ${DISPLAY}`, color: SKY, marginTop: 10 }}>→ DIMENSION</div></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Star schema + trả lời câu hỏi của sếp ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const on = f >= s(b, 3) ? [0, 1, 2, 3].filter((i) => f >= s(b, 3, i * 0.7)) : [];
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Star at={0} cy={540} on={on} />
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `800 52px ${DISPLAY}` }}>Hình ngôi sao · <Acc>star schema</Acc></Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 850, textAlign: "center" }}><Tag size={32}>Lọc qua 4 dimension → cộng cột doanh thu</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 1130, top: 515 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>Vài giây · số minh hoạ 38,4tr</Tag></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={250} size={42} color={C.ink2}>Đổi câu hỏi? Vẫn bộ bảng đó, xoay sang chiều khác</Mid>
        <Big at={s(b, 7)} top={380} size={72}>Sắp bảng đúng <Acc>một lần</Acc>, hỏi được <Acc>vô số câu</Acc>.</Big>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio (lời mới, chưa thu voice) ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Bộ bảng ngôi sao: khai báo một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 150, width: 1520 }}>
          <AppWindow title="Data Models · Quan hệ" style={{ position: "relative" }}><div style={{ height: 640 }} /></AppWindow>
        </Pop>
        <Star at={s(b, 1, 0.5)} cy={560} compact on={[0, 1, 2, 3]} />
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 870, textAlign: "center" }}><Tag size={28}>Quan hệ: don_hang.khach_id = khach_hang.khach_id · …</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 410, top: 200, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu áo khoác, TikTok Shop, khách Hà Nội, tháng 3?</UserBubble></div>
              <Pop at={s(b, 3, 3.5)} style={{ position: "relative", font: `500 30px ${FONT}`, marginTop: 20 }}>Doanh thu là <b>38,4 triệu</b>.</Pop>
              <Pop at={s(b, 3, 4.5)} style={{ position: "relative", display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
                <Tag size={22}>◆ Doanh thu</Tag>
                {DIMS.map(([n, c]) => <Tag key={n} color="#fff" bg={c} size={22}>đã nối: {n}</Tag>)}
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "không")} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>AI đi qua các bảng, không phải đoán cách nối</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Bắt đầu từ nghiệp vụ + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={200} size={44}>Đừng vội biến mình thành <Strike at={s(b, 0, 1)}>công ty dữ liệu</Strike></Mid>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 320, textAlign: "center" }}><Tag color={C.ink} bg={C.bg2} size={32}>Vài nghìn đơn ≠ data warehouse mười tầng</Tag></Pop>
        <Big at={s(b, 2)} top={430} size={56}>Chỉ cần phân biệt <Acc>số đo</Acc> với <Acc c={SKY}>mô tả</Acc></Big>
        <Mid at={w(b, 2, "để")} top={560} size={34} color={C.ink2}>để dữ liệu lớn lên, bạn không tự nhốt mình trong một sheet khổng lồ</Mid>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 7) - 2}>
        <Mid at={s(b, 3)} top={200} size={42} color={C.ink2}>Không bắt đầu từ <Strike at={s(b, 3, 1.5)}>sơ đồ</Strike>, mà từ <b style={{ color: C.ink }}>nghiệp vụ</b></Mid>
        <Big at={s(b, 5)} top={320} size={72}>“Việc gì ở đây <Acc>đáng đếm nhất</Acc>?”</Big>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", gap: 24 }}>
          <Tag color="#fff" bg={C.acc} size={34}>→ đó là bảng fact</Tag><Tag color="#fff" bg={SKY} size={34}>phần còn lại → dimension</Tag>
        </Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Bảng phẳng" },
  "02": { S: B02, tag: "Fact" },
  "03": { S: B03, tag: "Dimension" },
  "04": { S: B04, tag: "Star schema" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_FACTDIM = LV.total;
export const LongFactDim = LV.Video;
