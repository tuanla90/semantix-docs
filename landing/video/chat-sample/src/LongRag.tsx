import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
  muot,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/rag-la-gi/timings.json";
import BJ from "../../videos/rag-la-gi/beats.json";

/* BẢN DÀI "RAG là gì" (slug rag-la-gi). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Mọi con số là minh hoạ. Beat 04b: vi/studio/metrics.md, vi/studio/knowledge-bases.md (KB + Database trong một
   AI Assistant), vi/ai-chat/transparency-and-debug.md (ngăn Debug: Intent · SQL · Plan, Copy SQL). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "rag-la-gi");
joinPhrase(TM, ["chín", "mươi", "ngày"], "90 ngày");

const MONO = "'DejaVu Sans Mono', monospace";
const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Note: React.FC<{ at: number; left: number; top: number; children: React.ReactNode }> = ({ at, left, top, children }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);
/** chữ hiện dần như AI đang gõ */
const Typed: React.FC<{ text: string; at: number; cps?: number }> = ({ text, at, cps = 40 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor(((f - at) / 30) * cps));
  return <>{text.slice(0, n)}{n < text.length && n > 0 ? "▍" : ""}</>;
};
const AiBubble: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "20px 26px", font: `500 30px/1.5 ${FONT}`, ...style }}>{children}</div>
);

/* ---------- 00. AI trả lời trơn tru… và sai ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 310, top: 160, width: 1300 }}>
          <div style={{ position: "relative", background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)" }}>
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}<span style={{ marginLeft: 14 }}>một chatbot AI chung chung · chưa nối dữ liệu</span></div>
            <div style={{ padding: 30, minHeight: 300 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu kênh TikTok Shop quý trước là bao nhiêu?</UserBubble></div>
              <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 22, maxWidth: 1020 }}>
                <AiBubble><Typed at={s(b, 1)} text="Doanh thu TikTok Shop quý trước đạt 1.284.560.000đ, tăng 12,4% so với quý liền kề, nhờ các phiên livestream cuối tuần hoạt động hiệu quả." /></AiBubble>
              </Pop>
            </div>
          </div>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1420, top: 420 }}>
          <div style={{ transform: "rotate(-12deg)", border: `6px solid ${C.bad}`, color: C.bad, borderRadius: 14, padding: "6px 30px", font: `900 80px ${DISPLAY}`, background: "rgba(255,255,255,.85)" }}>SAI</div>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 420, top: 640, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ position: "relative" }}><Icon name="db" size={110} color="#A8A29E" /><span style={{ position: "absolute", right: -10, bottom: -6 }}><Icon name="lock" size={56} color={C.bad} /></span></div>
          <span style={{ font: `700 32px ${FONT}`, color: C.ink2 }}>Dữ liệu của bạn: chưa hề mở</span>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1060, top: 640, display: "flex", alignItems: "center", gap: 24 }}>
          <Icon name="brain" size={110} color={C.acc} /><span style={{ font: `700 32px ${FONT}`, color: C.ink2 }}>Trả lời bằng trí nhớ</span>
        </Pop>
        <Note at={s(b, 1)} left={310} top={590}>con số bịa · minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 260, top: 230, display: "flex", alignItems: "center", gap: 26 }}>
          <Person size={150} mood="worried" shirt={SKY} />
          <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "18px 26px", font: `600 32px ${FONT}` }}>“Đợi model thông minh hơn là hết?”</div>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 1260, top: 250, font: `900 70px ${DISPLAY}`, color: C.bad }}>Không.</Pop>
        <Pop at={s(b, 7)} style={{ left: 260, top: 470, display: "flex", alignItems: "center", gap: 20 }}>
          <Icon name="brain" size={90} color={C.acc} /><span style={{ font: `800 40px ${FONT}` }}>×10 thông minh</span><span style={{ font: `700 36px ${FONT}`, color: C.bad }}>→ vẫn bịa</span>
        </Pop>
        <Big at={s(b, 8)} top={640} size={56}>Thiếu <Strike at={w(b, 8, "trí") + 10}>trí thông minh</Strike> · thiếu <Acc>quyền tra cứu</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Thi học thuộc vs thi mở sách ---------- */
const Student: React.FC<{ at: number; x: number; title: string; sub: string; c: string; icon: "brain" | "doc"; hl?: boolean }> = ({ at, x, title, sub, c, icon, hl }) => (
  <Pop at={at} style={{ left: x, top: 190, width: 620 }}>
    <Card style={{ padding: 30, textAlign: "center", borderColor: hl ? c : C.line, borderWidth: hl ? 3 : 1, borderStyle: "solid" }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10 }}><Person size={150} shirt={c} mood="neutral" /><Icon name={icon} size={90} color={c} /></div>
      <div style={{ font: `800 40px ${DISPLAY}`, color: c, marginTop: 8 }}>{title}</div>
      <div style={{ font: `600 26px ${FONT}`, color: C.ink2 }}>{sub}</div>
    </Card>
  </Pop>
);
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const q2 = f >= s(b, 4);
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <Student at={s(b, 1)} x={240} title="Thi học thuộc" sub="xuất chúng · không mang gì vào" c={ROSE} icon="brain" />
        <Student at={s(b, 2)} x={1060} title="Thi mở sách" sub="vừa phải · được lật tài liệu" c={EMERALD} icon="doc" hl={q2} />
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 590, textAlign: "center" }}>
          <Tag color={C.ink} bg={C.bg2} size={34}>{q2 ? "“Tài liệu nội bộ định nghĩa doanh thu thế nào?”" : "“Thủ đô nước Pháp?”"}</Tag>
        </Pop>
        <Pop at={s(b, 3, 1)} style={{ left: 240, top: 690, width: 620, textAlign: "center" }}>
          {q2 ? <Tag color={C.bad} bg="#FEF2F2" size={30}>✕ “Chắc là…” · đoán, giọng tự tin</Tag> : <Tag color={C.ok} bg="#ECFDF5" size={30}>✓ Paris</Tag>}
        </Pop>
        <Pop at={s(b, 3, 1)} style={{ left: 1060, top: 690, width: 620, textAlign: "center" }}>
          {q2 ? <Tag color={C.ok} bg="#ECFDF5" size={30}>✓ lật đúng trang rồi trả lời</Tag> : <Tag color={C.ok} bg="#ECFDF5" size={30}>✓ Paris</Tag>}
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 240, top: 780, width: 620, textAlign: "center", font: `600 28px ${FONT}`, color: C.ink3 }}>không bao giờ nói “em không biết”</Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Big at={s(b, 7)} top={300} size={66}>Mô hình ngôn ngữ lớn = <Acc c={ROSE}>người thi học thuộc</Acc></Big>
        <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 40 }}>
          <Pop at={s(b, 8)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={36}>✓ nói nghe hợp lý</Tag></Pop>
          <Pop at={w(b, 8, "không")} style={{ position: "relative" }}><Tag color={C.bad} bg="#FEF2F2" size={36}>✕ không phải để nói thật</Tag></Pop>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 02. RAG = một quy trình ---------- */
const Step: React.FC<{ at: number; x: number; n: number; title: string; children: React.ReactNode; c: string }> = ({ at, x, n, title, children, c }) => (
  <Pop at={at} style={{ left: x, top: 330, width: 330 }}>
    <Card style={{ padding: 24, textAlign: "center", minHeight: 300 }}>
      <div style={{ font: `800 24px ${FONT}`, color: c }}>BƯỚC {n}</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, margin: "14px 0", minHeight: 100, alignItems: "center" }}>{children}</div>
      <div style={{ font: `700 28px/1.3 ${FONT}` }}>{title}</div>
    </Card>
  </Pop>
);
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 140, textAlign: "center", font: `800 60px ${DISPLAY}` }}>RAG <span style={{ font: `500 30px ${FONT}`, color: C.ink3 }}>Retrieval-Augmented Generation</span></Pop>
        <Pop at={s(b, 0, 2)} style={{ left: 0, right: 0, top: 230, textAlign: "center" }}><Tag size={30}><Strike at={s(b, 0, 2)}>model mới</Strike> → một quy trình</Tag></Pop>
        <Step at={s(b, 2)} x={150} n={1} title="Bạn hỏi" c={SKY}><Icon name="ear" size={90} color={SKY} /></Step>
        <Arrow at={s(b, 3)} x={490} y={480} w={60} color={C.ink3} />
        <Step at={s(b, 3)} x={560} n={2} title="Tra kho của bạn, lấy đoạn liên quan" c={AMBER}><Icon name="db" size={80} color={AMBER} /><Icon name="doc" size={80} color={AMBER} /></Step>
        <Arrow at={s(b, 4)} x={900} y={480} w={60} color={C.ink3} />
        <Step at={s(b, 4)} x={970} n={3} title="Nhét vào cùng câu hỏi" c={C.acc}><Icon name="box" size={90} color={C.acc} /></Step>
        <Arrow at={s(b, 5)} x={1310} y={480} w={60} color={C.ink3} />
        <Step at={s(b, 5)} x={1380} n={4} title="Mô hình trả lời dựa trên tài liệu" c={EMERALD}><Icon name="brain" size={80} color={EMERALD} /><Icon name="doc" size={60} color={EMERALD} /></Step>
        {f >= s(b, 3) && f < s(b, 6) && <div style={{ position: "absolute", top: 300, left: 0, transform: `translateX(${muot(f, s(b, 3), s(b, 5, 2), 300, 1500)}px)`, width: 26, height: 26, borderRadius: 99, background: AMBER, boxShadow: `0 0 0 8px ${AMBER}33` }} />}
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={150} size={44}>Giống một <Acc>thủ thư giỏi</Acc></Mid>
        <Pop at={s(b, 6, 0.5)} style={{ left: 330, top: 250 }}>
          <svg width={700} height={460}>
            {[0, 1, 2].map((r) => <g key={r}>
              <rect x={0} y={r * 150 + 130} width={700} height={14} rx={4} fill="#A8A29E" />
              {Array.from({ length: 16 }, (_, i) => {
                const hl = r === 1 && i === 9 && f >= w(b, 7, "rút");
                return <rect key={i} x={14 + i * 42} y={r * 150 + 30 + (i % 3) * 8 - (hl ? 40 : 0)} width={34} height={100 - (i % 3) * 8} rx={4} fill={hl ? C.acc : ["#FDE68A", "#BAE6FD", "#FECDD3", "#BBF7D0"][(i + r) % 4]} />;
              })}
            </g>)}
          </svg>
        </Pop>
        <Pop at={w(b, 7, "đi")} style={{ left: 1100, top: 300 }}><Person size={170} shirt={C.acc} mood="happy" /></Pop>
        <div style={{ position: "absolute", left: 1100, top: 520, display: "flex", flexDirection: "column", gap: 12 }}>
          {[["kệ", "đúng kệ"], ["rút", "đúng cuốn"], ["mở", "đúng trang"]].map(([k, t]) => <Pop key={k} at={w(b, 7, k)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={28}>✓ {t}</Tag></Pop>)}
        </div>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 800, textAlign: "center", font: `800 44px ${DISPLAY}` }}>Tra trước · nói sau · <Acc>kèm nguồn</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Huấn luyện lại vs RAG ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const newDef = f >= w(b, 6, "định");
  return (
    <>
      <Mid at={0} top={140} size={42}>Thấy AI sai số liệu → <Acc c={AMBER}>huấn luyện lại</Acc> model?</Mid>
      <Pop at={s(b, 2)} style={{ left: 220, top: 240, width: 700 }}>
        <Card style={{ padding: 30, minHeight: 420 }}>
          <div style={{ font: `800 38px ${DISPLAY}`, color: AMBER }}>Huấn luyện lại</div>
          <div style={{ font: `600 26px ${FONT}`, color: C.ink2 }}>nhồi thêm vào trí nhớ</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20 }}>
            <Icon name="sheet" size={90} color={AMBER} /><span style={{ font: `800 40px ${FONT}`, color: C.ink3 }}>→</span><Icon name="brain" size={110} color={C.acc} />
          </div>
          <Pop at={s(b, 3)} style={{ position: "relative", display: "flex", gap: 14, marginTop: 24 }}>
            <Tag color={C.ink} bg={C.bg2} size={26}>Hôm nay: học xong</Tag>
            <Pop at={s(b, 4)} style={{ position: "relative" }}><Tag color={C.bad} bg="#FEF2F2" size={26}>Sáng mai: đã cũ</Tag></Pop>
          </Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 5)} style={{ left: 1000, top: 240, width: 700 }}>
        <Card style={{ padding: 30, minHeight: 420, borderColor: EMERALD, borderWidth: 3, borderStyle: "solid" }}>
          <div style={{ font: `800 38px ${DISPLAY}`, color: EMERALD }}>RAG</div>
          <div style={{ font: `600 26px ${FONT}`, color: C.ink2 }}>sổ tra cứu luôn cập nhật</div>
          <div style={{ marginTop: 20, padding: 20, borderRadius: 14, background: C.bg2, font: `600 28px/1.6 ${FONT}` }}>
            <div style={{ color: C.ink3, fontSize: 22 }}>Định nghĩa · Doanh thu</div>
            <div>{newDef ? <>đơn đã giao <Acc c={C.ok}>− đơn hoàn</Acc></> : "đơn đã giao"}</div>
          </div>
          <Pop at={w(b, 6, "lần")} style={{ position: "relative", marginTop: 20 }}><Tag color={C.ok} bg="#ECFDF5" size={22}>lần hỏi tới: dùng định nghĩa mới · không huấn luyện lại</Tag></Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 7)} style={{ left: 220, top: 700, width: 700, textAlign: "center" }}><Tag color="#92400E" bg="#FFFBEB" size={28}>dạy văn phong, kỹ năng</Tag></Pop>
      <Pop at={s(b, 8)} style={{ left: 1000, top: 700, width: 700, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>cấp sự thật cập nhật</Tag></Pop>
      <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 800, textAlign: "center", font: `700 38px ${FONT}` }}>Sai <Acc>số liệu</Acc> → gần như luôn là bài toán của <Acc c={C.ok}>RAG</Acc></Pop>
    </>
  );
};

/* ---------- 04. Trong phân tích dữ liệu: tra schema + định nghĩa ---------- */
const COLS = ["order_id", "created_at", "paid_at", "gross_amt", "platform_fee", "status", "customer_id"];
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const hl = (c: string) => (c === "gross_amt" && f >= s(b, 2)) || (c === "status" && f >= s(b, 3)) || ((c === "created_at" || c === "paid_at") && f >= s(b, 4));
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Mid at={0} top={140} size={42}>Thứ cần tra: <Acc>cấu trúc bảng</Acc> + <Acc>định nghĩa nghiệp vụ</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 260, top: 250, width: 560 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 30px ${MONO}`, color: C.acc }}>fct_orders</div>
            {COLS.map((c) => <div key={c} style={{ font: `500 26px ${MONO}`, padding: "8px 12px", marginTop: 6, borderRadius: 8, background: hl(c) ? "#FEF3C7" : "transparent" }}>{c}</div>)}
          </Card>
        </Pop>
        <div style={{ position: "absolute", left: 900, top: 290, display: "flex", flexDirection: "column", gap: 26 }}>
          <Pop at={s(b, 2)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}>Cột nào là doanh thu?</Tag></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}>Doanh thu có trừ đơn hoàn không?</Tag></Pop>
          <Pop at={s(b, 4)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}>“Tháng này” theo ngày đặt hay ngày trả tiền?</Tag></Pop>
          <Pop at={s(b, 4, 2)} style={{ position: "relative" }}><Tag color={C.bad} bg="#FEF2F2" size={28}>không có trong trí nhớ huấn luyện</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 5)}>
        <Mid at={s(b, 5)} top={150} size={44}>“Doanh thu khách quay lại quý trước?”</Mid>
        <Pop at={s(b, 6)} style={{ left: 220, top: 260, width: 700 }}>
          <Card style={{ padding: 30 }}>
            <Tag color={C.bad} bg="#FEF2F2" size={26}>Không tra · đoán theo internet</Tag>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink2, marginTop: 16 }}>khách quay lại = mua ≥ 2 lần, bất kỳ lúc nào</div>
            <div style={{ font: `800 80px ${DISPLAY}`, color: C.bad, marginTop: 10 }}>2,4 tỷ</div>
          </Card>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 1000, top: 260, width: 700 }}>
          <Card style={{ padding: 30, borderColor: EMERALD, borderWidth: 3, borderStyle: "solid" }}>
            <Tag color={C.ok} bg="#ECFDF5" size={26}>Có tra · định nghĩa của bạn</Tag>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink2, marginTop: 16 }}>mua ≥ 2 lần, lần gần nhất trong 90 ngày</div>
            <div style={{ font: `800 80px ${DISPLAY}`, color: C.ok, marginTop: 10 }}>1,1 tỷ</div>
          </Card>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `700 38px ${FONT}` }}>Cùng câu hỏi · cùng dữ liệu · <Acc c={C.bad}>hai con số</Acc></Pop>
        <Mid at={s(b, 9)} top={720} size={36} color={C.ink2}>Chỉ vì một bên có tra, một bên đoán.</Mid>
        <Note at={s(b, 6)} left={1500} top={200}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: sổ tra cứu dựng sẵn ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "sổ")} style={{ position: "relative" }}><Tag size={34}>Cuốn sổ tra cứu: dựng sẵn</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 220, width: 620 }}>
          <AppWindow title="Metrics" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              {[["Doanh thu", "đơn đã giao − đơn hoàn"], ["Khách quay lại", "≥ 2 đơn · gần nhất ≤ 90 ngày"]].map(([k, v], i) => (
                <Pop key={k} at={s(b, 1, i * 0.8)} style={{ position: "relative", padding: "14px 0", borderBottom: `1px solid ${C.line}` }}>
                  <div style={{ font: `700 30px ${FONT}` }}>{k}</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{v}</div>
                </Pop>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <div style={{ position: "absolute", left: 900, top: 300, display: "flex", alignItems: "center", gap: 20 }}>
          {[["Câu hỏi", SKY], ["Tra định nghĩa", C.acc], ["Viết truy vấn", EMERALD]].map(([t, c], i) => (
            <React.Fragment key={t}>
              <Pop at={s(b, 2, i * 0.8)} style={{ position: "relative" }}><Tag color="#fff" bg={c} size={30}>{t}</Tag></Pop>
              {i < 2 && <Pop at={s(b, 2, i * 0.8 + 0.4)} style={{ position: "relative", font: `800 36px ${FONT}`, color: C.ink3 }}>→</Pop>}
            </React.Fragment>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 240, top: 230, width: 520 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 30px ${FONT}` }}>Kho tri thức</div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>{["Chính sách VIP", "Quy trình đổi trả"].map((t) => <div key={t} style={{ textAlign: "center" }}><Icon name="doc" size={80} color={SKY} /><div style={{ font: `500 22px ${FONT}`, color: C.ink2 }}>{t}</div></div>)}</div>
          </Card>
        </Pop>
        <Pop at={s(b, 3, 0.8)} style={{ left: 240, top: 520, width: 520 }}>
          <Card style={{ padding: 26, display: "flex", alignItems: "center", gap: 20 }}><Icon name="db" size={80} color={AMBER} /><div style={{ font: `700 30px ${FONT}` }}>Cơ sở dữ liệu</div></Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 860, top: 260, width: 820 }}>
          <AppWindow title="Trợ lý AI" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Theo chính sách hiện tại, bao nhiêu khách đủ điều kiện VIP?</UserBubble></div>
              <Pop at={s(b, 4, 2)} style={{ position: "relative", marginTop: 18 }}>
                <AiBubble style={{ fontSize: 26 }}>Chính sách VIP: doanh thu 12 tháng ≥ 50 triệu <Tag color={SKY} bg="#F0F9FF" size={20}>tài liệu</Tag><br />Khách đạt mức đó: <b>214</b> <Tag color="#92400E" bg="#FFFBEB" size={20}>dữ liệu</Tag></AiBubble>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 4, 2)} style={{ left: 860, top: 700 }}><Tag color={C.ink3} bg={C.bg2} size={22}>số minh hoạ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 310, top: 200, width: 1300 }}>
          <AppWindow title="Chat · Debug" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", gap: 12 }}>{["Ý định (Intent)", "Câu lệnh SQL", "Kế hoạch (Plan)"].map((t, i) => <Tag key={t} color={i === 1 ? "#fff" : C.ink} bg={i === 1 ? C.acc : C.bg2} size={24}>{t}</Tag>)}</div>
              <div style={{ marginTop: 18, padding: 24, borderRadius: 14, background: "#1C1917", color: "#E7E5E4", font: `500 24px/1.6 ${MONO}` }}>
                SELECT SUM(gross_amt) - SUM(refund_amt)<br />FROM fct_orders<br />WHERE status = 'delivered'<br />  AND customer_id IN (<span style={{ color: "#86EFAC" }}>returning_customers_90d</span>)
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}><Tag color={C.ink} bg={C.bg2} size={22}>Copy SQL</Tag></div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Câu hỏi đúng + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink3 }}><Strike at={w(b, 1, "đừng")}>“Model có đủ thông minh không?”</Strike></Pop>
        <Big at={s(b, 2)} top={330} size={60}>“Nó có được <Acc>tra đúng tài liệu</Acc> của mình chưa?”</Big>
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 60, alignItems: "center" }}>
          <Pop at={s(b, 3)} style={{ position: "relative", textAlign: "center" }}><Icon name="doc" size={110} color={C.ok} /><div style={{ font: `700 30px ${FONT}`, color: C.ok }}>biết tra cứu</div></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", font: `800 50px ${FONT}` }}>&gt;</Pop>
          <Pop at={w(b, 3, "thiên")} style={{ position: "relative", textAlign: "center" }}><Icon name="brain" size={110} color={ROSE} /><div style={{ font: `700 30px ${FONT}`, color: ROSE }}>thiên tài thi học thuộc</div></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 4)}>
        <OutroCard at={s(b, 4)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Thi học thuộc · mở sách" },
  "02": { S: B02, tag: "Quy trình RAG" },
  "03": { S: B03, tag: "Huấn luyện lại vs RAG" },
  "04": { S: B04, tag: "Tra schema · định nghĩa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_RAG = LV.total;
export const LongRag = LV.Video;
