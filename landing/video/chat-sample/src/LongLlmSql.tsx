import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip, UserBubble, useTyped } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Acc, Tag, Center, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/llm-bia-sql/timings.json";
import BJ from "../../videos/llm-bia-sql/beats.json";
import EST05b from "./est/llm-bia-sql-05b.json";

/* BẢN DÀI "LLM bịa SQL" (slug llm-bia-sql), dựng theo voice thật.
   Kiến thức 00–05 mang dấu kênh; cửa sổ chat ở phần kiến thức là "AI chung chung", không mang tên sản phẩm.
   Sản phẩm ở beat 05b (lời mới, chưa thu voice) + outro. Ngân hàng giấu tên (NDA). Số 2,0/1,7 tỷ (lệch 15%) minh hoạ.
   Claim 05b: vi/ai-chat/README.md (SQL dựa trên Data Model, nút Xem SQL), vi/studio/relations.md, vi/studio/metrics.md. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "llm-bia-sql", [{ est: EST05b as Est, after: "05" }]);
const MONO = "'DejaVu Sans Mono', monospace";

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
/** cửa sổ "một AI bất kỳ": không tên sản phẩm */
const GenericWin: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 48px -16px rgba(12,10,9,.2)" }}>
    <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "12px 18px", borderBottom: `1px solid ${C.line}`, background: C.bg2 }}>
      {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 99, background: C.line }} />)}
      <span style={{ font: `500 20px ${FONT}`, color: C.ink3, marginLeft: 10 }}>{title}</span>
    </div>
    {children}
  </div>
);
const Code: React.FC<{ lines: React.ReactNode[]; size?: number }> = ({ lines, size = 28 }) => (
  <div style={{ background: "#1C1917", color: "#E7E5E4", borderRadius: 12, padding: "20px 26px", font: `500 ${size}px/1.6 ${MONO}` }}>
    {lines.map((l, i) => <div key={i}>{l}</div>)}
  </div>
);
const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;
const Typed: React.FC<{ text: string; start: number; cps?: number }> = ({ text, start, cps = 40 }) => {
  const t = useTyped(text, start, cps);
  return <>{t.shown}</>;
};
const Item: React.FC<{ at: number; ok?: boolean; children: React.ReactNode; size?: number }> = ({ at, ok = true, children, size = 36 }) => (
  <Pop at={at} style={{ position: "relative", font: `600 ${size}px/1.8 ${FONT}` }}>
    <span style={{ color: ok ? C.ok : C.bad, marginRight: 14 }}>{ok ? "✓" : "✕"}</span>{children}
  </Pop>
);

/* ---------- 00. AI bịa một cái cột ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const bad = f >= s(b, 4);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 200, top: 150, width: 1000 }}>
          <GenericWin title="Một trợ lý AI bất kỳ">
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble><Typed text="Giá trị vòng đời trung bình của khách VIP là bao nhiêu?" start={s(b, 1)} /></UserBubble></div>
              <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 20 }}>
                <Code lines={[
                  <><K>SELECT</K> AVG(<span style={{ background: bad ? "#7F1D1D" : "transparent", color: bad ? "#FCA5A5" : undefined, padding: "0 4px", borderRadius: 4 }}>customer_lifetime_value</span>)</>,
                  <><K>FROM</K> customers</>,
                  <><K>WHERE</K> tier = <span style={{ color: "#86EFAC" }}>'VIP'</span>;</>,
                ]} />
              </Pop>
            </div>
          </GenericWin>
        </Pop>
        <Pop at={w(b, 2, "thụt")} style={{ left: 1260, top: 330 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>✓ Gọn · thụt lề chuẩn · đúng cú pháp</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 1260, top: 430, width: 480 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `600 24px ${FONT}`, color: C.ink3, marginBottom: 8 }}>Bảng customers thật</div>
            {["id", "name", "tier", "created_at"].map((c) => <div key={c} style={{ font: `500 26px/1.6 ${MONO}` }}>{c}</div>)}
            <div style={{ font: `600 26px/1.6 ${MONO}`, color: C.bad }}>✕ customer_lifetime_value</div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={290} size={84}>AI vừa <Acc c={C.bad}>bịa ra một cái cột</Acc>.</Big>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 450, textAlign: "center", font: `700 48px ${FONT}` }}>Rất tự tin.</Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 550, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Không một dòng <Strike at={s(b, 7, 1)}>“tôi không chắc”</Strike></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Bản chất: máy đoán chữ ---------- */
const CANDS = [["customer_lifetime_value", 62], ["ltv", 21], ["clv", 9], ["lifetime_spend", 5]] as const;
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Phản xạ đầu tiên:</Pop>
        <Big at={s(b, 1)} top={310} size={60}><Strike at={s(b, 2)}>“Đổi model xịn hơn là xong”</Strike></Big>
        <Big at={s(b, 2, 1)} top={460} size={58}>Không phải lỗi vặt. Là <Acc>bản chất của mọi LLM</Acc>.</Big>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 160, textAlign: "center", font: `700 50px ${FONT}` }}>LLM <span style={{ color: C.bad }}>không tra</span> database của bạn</Pop>
        <Pop at={s(b, 4)} style={{ left: 420, top: 290, width: 1080 }}>
          <Card style={{ padding: 32 }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginBottom: 14 }}>Nó đoán chữ tiếp theo nghe hợp lý nhất</div>
            <div style={{ font: `600 34px ${MONO}`, marginBottom: 18 }}>SELECT AVG( <span style={{ color: C.acc }}>▍</span></div>
            {CANDS.map(([c, p], i) => {
              const k = lerp(f, w(b, 4, "hợp") + i * 6, w(b, 4, "hợp") + i * 6 + 18, 0, 1);
              return (
                <div key={c} style={{ display: "grid", gridTemplateColumns: "420px 1fr 90px", alignItems: "center", gap: 16, marginBottom: 10 }}>
                  <span style={{ font: `500 26px ${MONO}`, color: i === 0 ? C.ink : C.ink2 }}>{c}</span>
                  <div style={{ height: 24, background: C.bg2, borderRadius: 6 }}><div style={{ height: 24, width: `${p * k}%`, background: i === 0 ? C.acc : C.accSoft, borderRadius: 6 }} /></div>
                  <span style={{ font: `700 26px ${FONT}`, textAlign: "right" }}>{Math.round(p * k)}%</span>
                </div>
              );
            })}
            <div style={{ font: `500 22px ${FONT}`, color: C.ink3, marginTop: 8 }}>xác suất minh hoạ</div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <div style={{ position: "absolute", left: 360, top: 170, width: 1200, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 14 }}>
          {Array.from({ length: 40 }, (_, i) => (
            <Pop key={i} at={s(b, 5, (i % 13) * 0.08)} style={{ position: "relative" }}>
              <div style={{ height: 70, borderRadius: 12, background: "#fff", border: `1px solid ${C.line}`, display: "grid", placeItems: "center" }}><Icon name="db" size={44} color={["#A8A29E", SKY, "#A8A29E", EMERALD][i % 4]} /></div>
            </Pop>
          ))}
        </div>
        <Pop at={s(b, 5, 1.2)} style={{ left: 0, right: 0, top: 560, textAlign: "center", font: `600 40px ${FONT}` }}>Cả nghìn database trên mạng có cột tên như thế</Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag size={34}>Viết ra là “hợp lý nhất”, kho bạn có hay không mặc kệ</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Nhân viên mới không có sơ đồ kho ---------- */
const Shelf: React.FC<{ at: number; x: number; label: string; ghost?: boolean }> = ({ at, x, label, ghost }) => (
  <Pop at={at} style={{ left: x, top: 420, width: 150 }}>
    <div style={{ height: 260, borderRadius: 12, border: ghost ? `3px dashed ${C.bad}` : `2px solid ${C.line}`, background: ghost ? "transparent" : "#fff", display: "flex", flexDirection: "column", justifyContent: "space-evenly", padding: 12 }}>
      {!ghost && [0, 1, 2].map((i) => <div key={i} style={{ height: 40, background: "#FDE68A", borderRadius: 6 }} />)}
      {ghost && <div style={{ textAlign: "center", font: `700 30px ${FONT}`, color: C.bad }}>?</div>}
    </div>
    <div style={{ textAlign: "center", font: `700 30px ${FONT}`, marginTop: 10, color: ghost ? C.bad : C.ink }}>{label}</div>
  </Pop>
);
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const walk = lerp(f, w(b, 4, "đi"), w(b, 4, "đi") + 40, 0, 1);
  const showGhost = f >= s(b, 6);
  return (
    <>
      <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `700 46px ${FONT}` }}>AI = <Acc>nhân viên mới cực tự tin</Acc>, ngày đầu, không ai đưa sơ đồ kho</Pop>
      {["B1", "B2", "B3", "B4", "B5"].map((l, i) => <Shelf key={l} at={s(b, 0, 2 + i * 0.2)} x={180 + i * 190} label={l} />)}
      {showGhost && <Shelf at={s(b, 6)} x={1130} label="B6" ghost />}
      {showGhost && <Shelf at={s(b, 6, 0.2)} x={1320} label="B7" ghost />}
      <div style={{ position: "absolute", left: 1500 - walk * 120, top: 540 }}><Person size={160} tie mood="happy" shirt="#334155" walk={walk > 0 && walk < 1 ? f : undefined} /></div>
      <Pop at={s(b, 1)} style={{ left: 1260, top: 330 }}>
        <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 22px", font: `600 30px ${FONT}` }}>“Lấy giúp anh số ở kệ B7”</div>
      </Pop>
      <Pop at={s(b, 4)} style={{ left: 1200, top: 760 }}><Tag color={C.ink2} bg={C.bg2} size={28}>Gật đầu chắc nịch · bê về một thùng</Tag></Pop>
      <Pop at={s(b, 5)} style={{ left: 180, top: 760 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>Trông rất chuyên nghiệp</Tag></Pop>
      <Pop at={s(b, 6)} style={{ left: 180, top: 300 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Kho của bạn chỉ tới B5</Tag></Pop>
      <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `600 34px ${FONT}`, color: C.accInk }}>Lấp khoảng trống bằng thứ nghe hợp lý, không phải thứ có thật</Pop>
    </>
  );
};

/* ---------- 03. Chạy ngon mà số vẫn sai ---------- */
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 200, top: 190, width: 700 }}>
          <Card style={{ padding: 34 }}>
            <div style={{ font: `700 34px ${FONT}` }}>Bịa cột</div>
            <div style={{ font: `500 26px ${MONO}`, color: C.bad, margin: "14px 0" }}>ERROR: column does not exist</div>
            <Tag color={C.ok} bg="#ECFDF5" size={26}>Còn dễ: văng lỗi ngay</Tag>
          </Card>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 1000, top: 190, width: 720 }}>
          <Card style={{ padding: 34, borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `700 34px ${FONT}` }}>Chạy ngon, số vẫn sai</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.bad, marginTop: 14 }}>Đáng sợ hơn nhiều</div>
          </Card>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 200, top: 470, width: 1520 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Card style={{ padding: 24, font: `600 28px ${FONT}` }}>1 đơn · 500k</Card>
            <span style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>JOIN nhầm →</span>
            {[0, 1, 2].map((i) => <Pop key={i} at={w(b, 2, "đếm") + i * 6} style={{ position: "relative" }}><Card style={{ padding: 24, font: `600 28px ${FONT}`, borderColor: C.bad }}>500k</Card></Pop>)}
            <Pop at={w(b, 2, "thổi")} style={{ position: "relative" }}><div style={{ font: `800 50px ${FONT}`, color: C.bad }}>= 1,5tr</div></Pop>
          </div>
          <Pop at={w(b, 2, "không")} style={{ position: "relative", marginTop: 20, font: `500 28px ${FONT}`, color: C.ink3 }}>Mỗi đơn bị đếm lặp, doanh thu thổi phồng mà không ai hay · số minh hoạ</Pop>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 9) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Đắt nhất: đoán định nghĩa nghiệp vụ</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 280, textAlign: "center", font: `800 60px ${DISPLAY}` }}>“Doanh thu tháng này?”</Pop>
        <Pop at={s(b, 6)} style={{ left: 480, top: 420 }}><Tag color={C.ink} bg="#FEF9C3" size={38}>Trừ chiết khấu chưa?</Tag></Pop>
        <Pop at={s(b, 7)} style={{ left: 1060, top: 420 }}><Tag color={C.ink} bg="#FEF9C3" size={38}>Tính đơn hoàn không?</Tag></Pop>
        <Big at={s(b, 8)} top={560} size={56}>AI không biết. <Acc c={C.bad}>Nó đoán.</Acc></Big>
      </Phase>
      <Phase from={s(b, 9)}>
        {[["Lần 1 · số gộp", "2,0 tỷ"], ["Lần 2 · trừ chiết khấu", "1,7 tỷ"]].map(([l, v], i) => (
          <Pop key={l} at={s(b, 9, i * 1.4)} style={{ left: 380 + i * 620, top: 220, width: 540 }}>
            <Card style={{ padding: 34 }}>
              <div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>{l}</div>
              <div style={{ font: `800 80px ${DISPLAY}` }}>{v}</div>
              <Tag color={C.ok} bg="#ECFDF5" size={24}>✓ đúng cú pháp</Tag>
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 540, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={36}>Lệch 15% · số minh hoạ</Tag></Pop>
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `600 40px ${FONT}` }}>Lần nào theo <Acc>định nghĩa thật</Acc> của bạn? Không cách nào biết.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Ngân hàng: chữ "doanh thu" không có một nghĩa ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const pick = f >= s(b, 3, 3);
  const BR = ["Theo sản phẩm", "Theo thời điểm ghi nhận", "Đã tất toán hay chưa"];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={30}>Một ngân hàng mình đang làm · giấu tên</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 760, top: 240, width: 400 }}><Card style={{ padding: 26, textAlign: "center", font: `800 44px ${FONT}` }}>“Doanh thu”</Card></Pop>
        {BR.map((t, i) => (
          <Pop key={t} at={s(b, 2, i * 0.8)} style={{ left: 260 + i * 500, top: 450, width: 420 }}>
            <Card style={{ padding: 24, textAlign: "center", font: `600 30px ${FONT}`, borderColor: pick && i === 1 ? C.bad : C.line, borderWidth: 2, borderStyle: "solid", opacity: pick && i !== 1 ? 0.4 : 1 }}>{t}</Card>
          </Pop>
        ))}
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 620, textAlign: "center", font: `500 32px ${FONT}`, color: C.ink2 }}>LLM gắn thẳng vào kho, không có lớp neo định nghĩa…</Pop>
        <Pop at={s(b, 3, 3)} style={{ left: 0, right: 0, top: 700, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Đoán bừa một nhánh → con số trông rất dứt khoát</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `600 50px ${FONT}`, color: C.ink2 }}>Cách chặn không phải <Strike at={s(b, 4, 1.5)}>một AI thông minh hơn</Strike></Pop>
        <Big at={s(b, 5)} top={400} size={64}>Model to hơn vẫn đoán, chỉ <Acc c={C.bad}>bịa mượt hơn</Acc></Big>
        <Pop at={w(b, 5, "khó")} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>→ khó phát hiện hơn</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Thu hẹp chỗ bịa ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const shrink = lerp(f, s(b, 2), s(b, 6), 0, 1);
  const sz = 560 - shrink * 380;
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} style={{ left: 140, top: 160, width: 700 }}>
          <div style={{ font: `500 34px ${FONT}`, color: C.ink2 }}>Đừng làm AI giỏi hơn.</div>
          <div style={{ font: `800 52px/1.25 ${DISPLAY}`, marginTop: 10 }}>Thu hẹp không gian<br /><Acc>nó được phép xoay xở</Acc></div>
        </Pop>
        <div style={{ position: "absolute", left: 140 + 280 - sz / 2, top: 480 + 160 - sz / 4, width: sz, height: sz / 2, border: `3px dashed ${C.acc}`, borderRadius: 20, display: "grid", placeItems: "center", font: `600 26px ${FONT}`, color: C.accInk }}>chỗ để bịa</div>
        <Pop at={s(b, 2)} style={{ left: 960, top: 230, width: 820 }}>
          <Item at={s(b, 2)}>Danh sách bảng, cột có thật</Item>
          <Item at={s(b, 3)}>Quan hệ giữa các bảng khai sẵn</Item>
          <Item at={s(b, 4)}>Doanh thu định nghĩa một lần, buộc dùng</Item>
          <Item at={s(b, 5)}>Không chắc thì dừng lại hỏi</Item>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 8) - 2}>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Cậu nhân viên mới đáng tin hơn không vì <Strike at={s(b, 6, 2)}>thông minh hơn</Strike></Pop>
        <Pop at={s(b, 7)} style={{ left: 660, top: 340, width: 600 }}>
          <Card style={{ padding: 30, display: "flex", gap: 24, alignItems: "center" }}>
            <Person size={110} tie mood="happy" shirt="#334155" />
            <div><div style={{ font: `700 38px ${FONT}` }}>🗺 Sơ đồ kho thật</div><div style={{ font: `500 26px ${FONT}`, color: C.ok, marginTop: 8 }}>✓ B1 → B5, hết</div></div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `500 36px ${FONT}`, color: C.ink2 }}>Ai hứa “gắn AI thẳng vào database, hỏi gì cũng trả lời được”?</Pop>
        <Pop at={s(b, 8, 3)} style={{ left: 0, right: 0, top: 290, textAlign: "center" }}><Tag size={30}>Hỏi lại một câu thôi</Tag></Pop>
        <Big at={s(b, 9)} top={400} size={66}>Khi không chắc, nó <Acc c={C.bad}>đoán</Acc> hay nó <Acc c={C.ok}>dừng lại</Acc>?</Big>
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const Tbl: React.FC<{ at: number; name: string; cols: string[]; x: number; hl?: string }> = ({ at, name, cols, x, hl }) => (
  <Pop at={at} style={{ left: x, top: 300, width: 420 }}>
    <Card style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ background: C.accSoft, padding: "14px 20px", font: `700 28px ${MONO}`, color: C.accInk }}>{name}</div>
      {cols.map((c) => <div key={c} style={{ padding: "10px 20px", borderTop: `1px solid ${C.line}`, font: `500 24px ${MONO}`, background: c === hl ? "#FEF9C3" : undefined }}>{c}</div>)}
    </Card>
  </Pop>
);
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Đưa cho AI sơ đồ kho thật</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `600 38px ${FONT}` }}>AI chỉ viết SQL dựa trên <Acc>Data Model</Acc>: bảng, cột có thật</Pop>
        <Tbl at={s(b, 1, 0.8)} name="don_hang" cols={["id", "customer_id", "doanh_thu", "trang_thai"]} x={420} hl="customer_id" />
        <Tbl at={s(b, 1, 1.4)} name="khach_hang" cols={["id", "ten", "hang", "tinh"]} x={1080} hl="id" />
        <Arrow at={s(b, 2)} x={850} y={440} w={220} color={C.acc} />
        <Pop at={s(b, 2, 0.4)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={30}>Quan hệ khai sẵn: don_hang.customer_id = khach_hang.id</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 200, top: 200, width: 640 }}>
          <Card style={{ padding: 32, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `700 38px ${FONT}`, color: C.accInk }}>◆ Doanh thu</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 14 }}>Công thức</div>
            <div style={{ font: `600 28px ${MONO}` }}>SUM(doanh_thu)</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 12 }}>Điều kiện lọc</div>
            <div style={{ font: `600 28px ${MONO}` }}>trang_thai = 'da_thanh_toan'</div>
          </Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 920, top: 200, width: 820 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này?</UserBubble></div>
              <div style={{ font: `500 28px ${FONT}`, margin: "14px 0" }}>Doanh thu tháng này là <b>1,7 tỷ</b>. <Tag size={22}>◆ Doanh thu</Tag></div>
              <Pop at={w(b, 4, "xem")} style={{ position: "relative" }}>
                <div style={{ font: `600 22px ${FONT}`, color: C.accInk, marginBottom: 10 }}>▾ Xem SQL</div>
                <Code size={22} lines={[<><K>SELECT</K> SUM(doanh_thu)</>, <><K>FROM</K> don_hang</>, <><K>WHERE</K> trang_thai = <span style={{ color: "#86EFAC" }}>'da_thanh_toan'</span></>, <>  <K>AND</K> thang = <span style={{ color: "#86EFAC" }}>'2026-12'</span></>]} />
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Vì sao AI bịa" },
  "02": { S: B02 },
  "03": { S: B03, tag: "Số minh hoạ" },
  "04": { S: B04 },
  "05": { S: B05, tag: "Cách chặn" },
  "05b": { S: B05b, brand: (f) => (f < s("05b", 5) ? "semanio" : "lab"), tag: "Dữ liệu minh hoạ" },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LLMSQL = LV.total;
export const LongLlmSql = LV.Video;
void Chip; void Center; void Title; void SKY; void EMERALD; void AMBER; void ROSE;
