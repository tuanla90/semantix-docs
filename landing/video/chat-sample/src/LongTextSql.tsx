import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/text-to-sql/timings.json";
import BJ from "../../videos/text-to-sql/beats.json";

/* BẢN DÀI "Text-to-SQL" (slug text-to-sql). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   95–99% đúng cú pháp: theo blog (nghiên cứu 2025). Các con số khác là minh hoạ.
   Beat 04b: vi/studio/metrics.md, vi/studio/ai-hub/golden-sql.md, vi/admin/security.md (RLS),
   vi/ai-chat/transparency-and-debug.md. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "text-to-sql");
joinPhrase(TM, ["chín", "mươi", "lăm", "tới", "chín", "mươi", "chín", "phần", "trăm"], "95–99%");
joinPhrase(TM, ["mười", "lăm,", "hai", "mươi", "phần", "trăm."], "15–20%.");

const MONO = "'DejaVu Sans Mono', monospace";
const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Code: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 24, style }) => (
  <div style={{ padding: "18px 22px", borderRadius: 14, background: "#1C1917", color: "#E7E5E4", font: `500 ${size}px/1.6 ${MONO}`, whiteSpace: "pre", ...style }}>{children}</div>
);
const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#86EFAC" }}>{children}</span>;

/* ---------- 00. 95–99% đúng cú pháp… vẫn sai số ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const pct = Math.round(lerp(f, s(b, 0, 1), s(b, 0, 3), 0, 99));
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={s(b, 0, 1)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `800 200px ${DISPLAY}`, letterSpacing: "-.01em", color: C.ok }}>{pct < 95 ? pct : "95–99"}%</Pop>
        <Mid at={s(b, 0, 2)} top={480} size={44}>câu SQL do AI viết <Acc c={C.ok}>đúng cú pháp</Acc></Mid>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
          <Person size={140} mood="happy" shirt={SKY} />
          <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "16px 24px", font: `600 32px ${FONT}` }}>“Vậy yên tâm rồi.”</div>
        </Pop>
        <Note2 at={s(b, 0, 2)}>số theo nghiên cứu 2025 dẫn trong bài blog</Note2>
      </Phase>
      <Phase from={s(b, 3)}>
        <Big at={s(b, 4)} top={170} size={64}>Đúng cú pháp <span style={{ color: C.bad }}>≠</span> đúng số</Big>
        <Pop at={s(b, 5)} style={{ left: 330, top: 330, width: 760 }}>
          <Code size={24}><K>SELECT</K> SUM(gross_amount){"\n"}<K>FROM</K> orders{"\n"}<K>WHERE</K> created_at {">="} <G>'2026-06-01'</G></Code>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 18 }}>
            <Tag color={C.ok} bg="#ECFDF5" size={26}>✓ chạy xong · 0,4 giây</Tag>
            <span style={{ font: `800 64px ${DISPLAY}` }}>2,31 tỷ</span>
          </div>
        </Pop>
        <Pop at={s(b, 5, 1.2)} style={{ left: 1150, top: 380 }}>
          <div style={{ transform: "rotate(-10deg)", border: `6px solid ${C.bad}`, color: C.bad, borderRadius: 14, padding: "6px 26px", font: `900 70px ${DISPLAY}`, background: "rgba(255,255,255,.85)" }}>SAI</div>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 1150, top: 540, font: `600 30px ${FONT}`, color: C.ink3 }}>không một dòng báo lỗi</Pop>
        <Pop at={s(b, 7)} style={{ left: 640, top: 680, display: "flex", alignItems: "flex-end", gap: 26 }}>
          <Person size={150} shirt={C.acc} tie mood="neutral" /><Icon name="monitor" size={130} color={C.ink2} /><Person size={150} shirt={AMBER} mood="neutral" />
          <Tag color={C.ink} bg={C.bg2} size={26}>→ phòng họp · ra quyết định</Tag>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 330, top: 600, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
    </>
  );
};
const Note2: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop at={at} style={{ left: 0, right: 0, top: 860, textAlign: "center", font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

/* ---------- 01. Lỗi cú pháp vs lỗi ngữ nghĩa: hai phiên bản doanh thu ---------- */
const COLS = ["gross_amount", "discount_amount", "refund_amount", "status", "created_at"];
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={s(b, 0)} style={{ left: 200, top: 230, width: 700 }}>
          <Card style={{ padding: 30, minHeight: 380 }}>
            <div style={{ font: `800 36px ${DISPLAY}` }}>Lỗi cú pháp</div>
            <Code size={22} style={{ marginTop: 16 }}><K>SELEC</K> SUM(gross_amount <K>FORM</K> orders</Code>
            <div style={{ marginTop: 18 }}><Tag color={C.bad} bg="#FEF2F2" size={26}>✕ ERROR: syntax error</Tag></div>
            <div style={{ font: `600 28px ${FONT}`, color: C.ok, marginTop: 18 }}>dễ bắt · database tự từ chối</div>
          </Card>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 1020, top: 230, width: 700 }}>
          <Card style={{ padding: 30, minHeight: 380, borderColor: C.bad, borderWidth: 3, borderStyle: "solid" }}>
            <div style={{ font: `800 36px ${DISPLAY}`, color: C.bad }}>Lỗi ngữ nghĩa</div>
            <Code size={22} style={{ marginTop: 16 }}><K>SELECT</K> SUM(gross_amount) <K>FROM</K> orders</Code>
            <div style={{ marginTop: 18 }}><Tag color={C.ok} bg="#ECFDF5" size={26}>✓ chạy ra kết quả</Tag></div>
            <div style={{ font: `600 28px ${FONT}`, color: C.bad, marginTop: 18 }}>trả lời sai câu hỏi · không ai biết</div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 7) - 2}>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}><UserBubble>Doanh thu tháng này?</UserBubble></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", gap: 10 }}>
          <span style={{ font: `700 24px ${MONO}`, color: C.acc, alignSelf: "center" }}>orders:</span>
          {COLS.map((c) => <span key={c} style={{ font: `500 22px ${MONO}`, padding: "6px 12px", borderRadius: 8, background: C.bg2 }}>{c}</span>)}
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 170, top: 320, width: 760 }}>
          <Tag color={C.ink} bg={C.bg2} size={26}>Phiên bản A</Tag>
          <Code size={22} style={{ marginTop: 12, minHeight: 170 }}><K>SELECT</K> SUM(gross_amount){"\n"}<K>FROM</K> orders{"\n"}<K>WHERE</K> created_at {">="} <G>'2026-06-01'</G></Code>
          <Pop at={s(b, 6)} style={{ position: "relative", font: `800 76px ${DISPLAY}`, marginTop: 14 }}>2,31 tỷ</Pop>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 990, top: 320, width: 760 }}>
          <Tag color={C.ink} bg={C.bg2} size={26}>Phiên bản B</Tag>
          <Code size={22} style={{ marginTop: 12, minHeight: 170 }}><K>SELECT</K> SUM(gross_amount - discount_amount){"\n"}<K>FROM</K> orders <K>WHERE</K> created_at {">="} <G>'2026-06-01'</G>{"\n"}  <K>AND</K> status = <G>'completed'</G> <K>AND</K> refund_amount = 0</Code>
          <Pop at={s(b, 6)} style={{ position: "relative", font: `800 76px ${DISPLAY}`, marginTop: 14 }}>1,92 tỷ</Pop>
        </Pop>
        <Pop at={s(b, 6, 1)} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>cả hai đều chạy · chênh ~17%</Tag></Pop>
        <Pop at={s(b, 6)} style={{ left: 170, top: 860, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", justifyContent: "center", gap: 60 }}>
          <Pop at={s(b, 7)} style={{ position: "relative", width: 640 }}>
            <Card style={{ padding: 34, textAlign: "center" }}><div style={{ font: `800 40px ${DISPLAY}` }}>Viết <i>được</i> SQL</div><div style={{ marginTop: 14 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>✓ coi như đã giải xong</Tag></div></Card>
          </Pop>
          <Pop at={s(b, 8)} style={{ position: "relative", width: 640 }}>
            <Card style={{ padding: 34, textAlign: "center", borderColor: AMBER, borderWidth: 3, borderStyle: "solid" }}><div style={{ font: `800 40px ${DISPLAY}` }}>Viết <i>đúng nghĩa</i> của bạn</div><div style={{ marginTop: 14 }}><Tag color="#92400E" bg="#FFFBEB" size={30}>? chưa giải</Tag></div></Card>
          </Pop>
        </div>
        <Big at={s(b, 9)} top={620} size={52}><Strike at={w(b, 9, "không")}>bài toán ngôn ngữ</Strike> → <Acc>bài toán kiến trúc</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 02. Bốn lớp ---------- */
const LAYERS: [string, string, string][] = [
  ["1", "Hiểu ý định", SKY],
  ["2", "Tìm đúng ngữ cảnh", AMBER],
  ["3", "Viết trên định nghĩa đã chốt", C.acc],
  ["4", "Chạy an toàn", EMERALD],
];
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const starts = [s(b, 2), s(b, 4), s(b, 7), s(b, 9)];
  const cur = starts.filter((x) => f >= x).length - 1;
  const panel = { position: "absolute" as const, left: 820, top: 200, width: 960 };
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
          <UserBubble>Câu hỏi</UserBubble><span style={{ font: `800 44px ${FONT}`, color: C.bad }}>✕→</span><Icon name="brain" size={110} color={C.acc} />
        </Pop>
        <Big at={s(b, 1)} top={520} size={64}>Đi qua <Acc>bốn lớp</Acc></Big>
      </Phase>
      <Phase from={s(b, 2)}>
        <div style={{ position: "absolute", left: 150, top: 200, display: "flex", flexDirection: "column", gap: 22, width: 580 }}>
          {LAYERS.map(([n, t, c], i) => (
            <Pop key={n} at={starts[i]} style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 24px", borderRadius: 18, background: i === cur ? c : "#fff", border: `2px solid ${i <= cur ? c : C.line}`, color: i === cur ? "#fff" : C.ink, font: `700 32px ${FONT}` }}>
                <span style={{ font: `800 40px ${DISPLAY}`, opacity: 0.8 }}>{n}</span>{t}
              </div>
            </Pop>
          ))}
        </div>
        {cur === 0 && <div style={panel}>
          <Card style={{ padding: 30 }}>
            <UserBubble>Doanh thu theo sản phẩm, đơn đã giao, tháng này</UserBubble>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 22 }}>
              {[["đo gì", "doanh thu", "đo"], ["chia theo", "sản phẩm", "chia"], ["lọc", "đơn đã giao", "lọc"], ["khoảng", "tháng này", "khoảng"]].map(([k, v, wd]) => (
                <Pop key={k} at={w(b, 2, wd)} style={{ position: "relative", padding: "14px 18px", borderRadius: 12, background: "#F0F9FF" }}>
                  <div style={{ font: `600 22px ${FONT}`, color: C.ink3 }}>{k}</div><div style={{ font: `700 30px ${FONT}` }}>{v}</div>
                </Pop>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
              {[["tháng này", "01/06 – 30/06"], ["quý vừa rồi", "01/04 – 30/06"], ["đầu năm tới giờ", "01/01 – hôm nay"]].map(([a, d], i) => (
                <Pop key={a} at={s(b, 3, i * 0.9)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={24}>“{a}” → {d}</Tag></Pop>
              ))}
            </div>
          </Card>
        </div>}
        {cur === 1 && <div style={panel}>
          <Card style={{ padding: 30 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(16, 1fr)", gap: 8 }}>
              {Array.from({ length: 96 }, (_, i) => {
                const hit = [21, 22, 38].includes(i) && f >= w(b, 5, "rút");
                return <div key={i} style={{ height: 30, borderRadius: 5, background: hit ? AMBER : "#E7E5E4", opacity: hit || f < w(b, 5, "rút") ? 1 : 0.4 }} />;
              })}
            </div>
            <div style={{ font: `600 24px ${FONT}`, color: C.ink3, marginTop: 14 }}>cả trăm bảng → chỉ rút đúng 3 bảng liên quan</div>
            <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 20 }}>
              <div style={{ font: `700 26px ${FONT}`, marginBottom: 10 }}>Câu mẫu đã duyệt</div>
              {["“Top 5 sản phẩm quý trước” → SQL ✓", "“Doanh thu theo kênh tháng 5” → SQL ✓"].map((t) => <div key={t} style={{ font: `500 24px ${FONT}`, padding: "10px 14px", borderRadius: 10, background: "#FFFBEB", marginTop: 8 }}>{t}</div>)}
            </Pop>
          </Card>
        </div>}
        {cur === 2 && <div style={panel}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `600 24px ${FONT}`, color: C.ink3 }}>Định nghĩa đã chốt · Doanh thu</div>
            <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
              <div style={{ flex: 1, padding: 20, borderRadius: 14, background: C.bg2, opacity: f >= s(b, 8) ? 0.45 : 1 }}>
                <div style={{ font: `700 26px ${FONT}` }}>Cách A</div><div style={{ font: `500 22px ${FONT}` }}>{f >= s(b, 8) ? <Strike at={s(b, 8)}>cộng thẳng tổng tiền</Strike> : "cộng thẳng tổng tiền"}</div>
              </div>
              <div style={{ flex: 1, padding: 20, borderRadius: 14, background: "#F5F3FF", border: `3px solid ${C.acc}` }}>
                <div style={{ font: `700 26px ${FONT}`, color: C.acc }}>Cách B ✓</div><div style={{ font: `500 22px ${FONT}` }}>trừ chiết khấu · bỏ đơn hoàn · đơn đã xong</div>
              </div>
            </div>
            <Pop at={s(b, 8)} style={{ position: "relative", marginTop: 20 }}><Tag color={C.acc} bg="#F5F3FF" size={28}>AI không còn cơ hội đoán cách A</Tag></Pop>
          </Card>
        </div>}
        {cur === 3 && <div style={panel}>
          <Card style={{ padding: 30, display: "flex", flexDirection: "column", gap: 18 }}>
            <Pop at={w(b, 9, "phân")} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}><Icon name="lock" size={60} color={EMERALD} /><Code size={22}>… <K>AND</K> region = <G>'Bắc'</G>   <span style={{ color: "#A8A29E" }}>-- tự chèn</span></Code></Pop>
            <Pop at={w(b, 9, "giới")} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}><Icon name="stopwatch" size={60} color={EMERALD} /><span style={{ font: `600 28px ${FONT}` }}>giới hạn thời gian chạy, số dòng</span></Pop>
            <Pop at={w(b, 9, "soát")} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}><span style={{ font: `800 50px ${DISPLAY}`, color: C.bad }}>−120 tr</span><Tag color={C.bad} bg="#FEF2F2" size={26}>⚠ doanh thu âm? cảnh báo</Tag></Pop>
          </Card>
        </div>}
      </Phase>
    </>
  );
};

/* ---------- 03. Hai trường phái ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const x = lerp(f, s(b, 5), s(b, 5, 1.5), 0, 0.5);
  return (
    <>
      <Mid at={0} top={140} size={44}>Hai trường phái</Mid>
      <Pop at={s(b, 1)} style={{ left: 160, top: 240, width: 740 }}>
        <Card style={{ padding: 30, minHeight: 330 }}>
          <div style={{ font: `800 36px ${DISPLAY}`, color: C.acc }}>Định nghĩa trước</div>
          <div style={{ font: `600 26px ${FONT}`, color: C.ink2 }}>rồi AI chỉ việc lắp ghép</div>
          <Pop at={s(b, 2)} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
            <Tag color={C.ok} bg="#ECFDF5" size={26}>✓ AI làm ít · bịa ít</Tag><Tag color="#92400E" bg="#FFFBEB" size={26}>− tốn công thiết lập ban đầu</Tag>
          </Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 3)} style={{ left: 1020, top: 240, width: 740 }}>
        <Card style={{ padding: 30, minHeight: 330 }}>
          <div style={{ font: `800 36px ${DISPLAY}`, color: AMBER }}>AI tự suy, rồi sửa</div>
          <div style={{ font: `600 26px ${FONT}`, color: C.ink2 }}>dựa vào suy luận + vòng tự sửa</div>
          <Pop at={s(b, 4)} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
            <Tag color={C.ok} bg="#ECFDF5" size={26}>✓ nhanh · linh hoạt</Tag><Tag color={C.bad} bg="#FEF2F2" size={26}>− trần chính xác thấp · tốn tiền AI</Tag>
          </Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 5)} style={{ left: 260, top: 680, width: 1400 }}>
        <div style={{ position: "relative", height: 16, borderRadius: 99, background: `linear-gradient(90deg, ${C.acc}, ${AMBER})` }}>
          <div style={{ position: "absolute", top: -22, left: `calc(${(1 - x) * 100}% - 30px)`, width: 60, height: 60, borderRadius: 99, background: "#fff", border: `5px solid ${C.ink}` }} />
        </div>
        <div style={{ textAlign: "center", marginTop: 50 }}><Tag color={C.ink} bg={C.bg2} size={30}>hội tụ về giữa: AI linh hoạt · neo vào tầng định nghĩa</Tag></div>
      </Pop>
    </>
  );
};

/* ---------- 04. Bốn câu hỏi khi chọn công cụ ---------- */
const QS = ["Hiểu định nghĩa nghiệp vụ của tôi không?", "Không chắc thì đoán, hay hỏi lại?", "Ai hỏi cũng ra cùng một kết quả?", "Phân quyền theo dòng áp tự động?"];
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Pop at={0} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `600 40px ${FONT}` }}><Strike at={w(b, 0, "đừng")}>“AI nào xịn nhất?”</Strike></Pop>
      <Mid at={s(b, 1)} top={210} size={44}>Hỏi <Acc>bốn câu</Acc> sắc hơn</Mid>
      <div style={{ position: "absolute", left: 420, top: 320, display: "flex", flexDirection: "column", gap: 22 }}>
        {QS.map((q, i) => (
          <Pop key={q} at={s(b, 2 + i)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, border: `3px solid ${C.acc}`, display: "grid", placeItems: "center", font: `800 30px ${FONT}`, color: C.acc }}>{i + 1}</div>
            <span style={{ font: `700 38px ${FONT}` }}>{q}</span>
          </Pop>
        ))}
      </div>
      <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>một lần lộ bảng lương là đủ mất khách</Tag></Pop>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "bốn")} style={{ position: "relative" }}><Tag size={34}>Bốn lớp: có sẵn</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, top: 220, width: 620 }}>
          <AppWindow title="Metrics" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ font: `700 30px ${FONT}` }}>Doanh thu thuần</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>đã giao · trừ chiết khấu · bỏ đơn hoàn</div>
              <div style={{ marginTop: 14 }}><Tag color={C.acc} bg="#F5F3FF" size={22}>định nghĩa một lần</Tag></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 860, top: 220, width: 900 }}>
          <AppWindow title="AI Hub · Golden SQL" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              {["Doanh thu thuần theo miền, tháng này", "Top 5 sản phẩm quý trước", "Khách mới theo kênh"].map((q, i) => (
                <Pop key={q} at={s(b, 2, 0.6 + i * 0.5)} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${C.line}` }}>
                  <span style={{ font: `600 26px ${FONT}` }}>{q}</span><Tag color={C.ok} bg="#ECFDF5" size={20}>✓ đã duyệt</Tag>
                </Pop>
              ))}
              <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
                <Pop at={w(b, 2, "làm")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={24}>ví dụ mẫu cho AI</Tag></Pop>
                <Pop at={w(b, 2, "bộ")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={24}>bộ đề chấm độ chính xác</Tag></Pop>
              </div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Mid at={s(b, 3)} top={160} size={42}>Phân quyền theo dòng · ép trên mọi kênh</Mid>
        {[["Quản lý miền Bắc", [["Hà Nội", "820 tr"], ["Hải Phòng", "310 tr"]], SKY], ["Quản lý miền Nam", [["TP.HCM", "1,1 tỷ"], ["Cần Thơ", "240 tr"]], AMBER]].map(([who, rows, c], i) => (
          <Pop key={who as string} at={s(b, 3, 1 + i * 0.8)} style={{ left: 260 + i * 740, top: 280, width: 660 }}>
            <Card style={{ padding: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Person size={90} shirt={c as string} mood="neutral" /><span style={{ font: `700 30px ${FONT}` }}>{who as string}</span></div>
              {(rows as string[][]).map(([r, v]) => <div key={r} style={{ display: "flex", justifyContent: "space-between", font: `600 28px ${FONT}`, padding: "12px 0", borderBottom: `1px solid ${C.line}` }}><span>{r}</span><span>{v}</span></div>)}
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 3, 1)} style={{ left: 260, top: 700, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 310, top: 200, width: 1300 }}>
          <AppWindow title="Chat · Debug" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", gap: 12 }}>{["Ý định (Intent)", "Câu lệnh SQL", "Kế hoạch (Plan)"].map((t, i) => <Tag key={t} color={i < 2 ? "#fff" : C.ink} bg={i < 2 ? C.acc : C.bg2} size={24}>{t}</Tag>)}</div>
              <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
                <Code size={22} style={{ flex: 1 }}>{"{"} metric: <G>"net_revenue"</G>,{"\n"}  dimensions: [<G>"region"</G>],{"\n"}  period: <G>"this_month"</G> {"}"}</Code>
                <Code size={22} style={{ flex: 1.3 }}><K>SELECT</K> region, SUM(net_revenue){"\n"}<K>FROM</K> fct_orders{"\n"}<K>WHERE</K> order_month = <G>'2026-06'</G>{"\n"}<K>GROUP BY</K> region</Code>
              </div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Chốt ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink3 }}><Strike at={w(b, 1, "nó")}>Dạy AI viết SQL</Strike> <span style={{ color: C.ok }}>· nó viết tốt rồi</span></Pop>
        <Big at={s(b, 2)} top={340} size={60}>Viết đúng <Acc>nghĩa của bạn</Acc></Big>
        <Big at={w(b, 2, "biết")} top={460} size={60}>và biết <Acc c={ROSE}>dừng lại</Acc> khi không chắc</Big>
      </Phase>
      <Phase from={s(b, 3)}>
        <OutroCard at={s(b, 3)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Lỗi ngữ nghĩa" },
  "02": { S: B02, tag: "Bốn lớp" },
  "03": { S: B03, tag: "Hai trường phái" },
  "04": { S: B04, tag: "Chọn công cụ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TEXTSQL = LV.total;
export const LongTextSql = LV.Video;
