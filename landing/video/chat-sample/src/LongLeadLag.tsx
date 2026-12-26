import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import TJ from "../../videos/leading-lagging-indicator/timings.json";
import BJ from "../../videos/leading-lagging-indicator/beats.json";
import EST04b from "./est/leading-lagging-indicator-04b.json";

/* BẢN DÀI "Chỉ số báo trước vs chỉ số đã rồi" (slug leading-lagging-indicator), dựng theo voice thật.
   Chuyện chuỗi cà phê là tình huống minh hoạ (gắn nhãn trên màn). Số trong biểu đồ là minh hoạ.
   Sản phẩm ở beat 04b (lời mới, chưa thu voice). Claim: vi/notifications/README.md (Threshold Alert; Telegram, Zalo, Teams),
   vi/notifications/scheduled-reports.md (lịch gửi). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "leading-lagging-indicator", [{ est: EST04b as Est, after: "04" }]);

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Note: React.FC<{ at: number; left: number; top: number; children: React.ReactNode }> = ({ at, left, top, children }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

/** đường khách ghé theo tuần (12 tuần quý 1), tụt từ tuần 3; vẽ dần */
const VISITS = [100, 101, 99, 95, 92, 88, 86, 83, 80, 78, 76, 74];
const Visits: React.FC<{ at: number; W?: number; H?: number; shade?: number; quarterAt?: number }> = ({ at, W = 1300, H = 340, shade, quarterAt }) => {
  const f = useCurrentFrame();
  const n = lerp(f, at, at + 40, 1, VISITS.length);
  const x = (i: number) => (i / (VISITS.length - 1)) * W;
  const y = (v: number) => H - ((v - 60) / 50) * H;
  const pts = VISITS.slice(0, Math.max(2, Math.ceil(n))).map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <svg width={W} height={H + 60} style={{ overflow: "visible" }}>
      {shade !== undefined && f >= shade && <rect x={x(2)} y={0} width={x(11) - x(2)} height={H} fill="#FEF3C7" opacity={lerp(f, shade, shade + 12, 0, 0.9)} />}
      <line x1={0} y1={H} x2={W} y2={H} stroke={C.line} strokeWidth={2} />
      {["T1", "T2", "T3"].map((m, i) => <text key={m} x={x(i * 4 + 1.5)} y={H + 40} textAnchor="middle" style={{ font: `600 24px ${FONT}`, fill: C.ink3 }}>Tháng {i + 1}</text>)}
      <polyline points={pts} fill="none" stroke={SKY} strokeWidth={6} strokeLinejoin="round" />
      {quarterAt !== undefined && f >= quarterAt && (
        <g opacity={lerp(f, quarterAt, quarterAt + 10, 0, 1)}>
          <line x1={W} y1={-20} x2={W} y2={H} stroke={C.bad} strokeWidth={4} strokeDasharray="10 8" />
          <text x={W - 12} y={-30} textAnchor="end" style={{ font: `700 26px ${FONT}`, fill: C.bad }}>Chốt sổ quý: −18%</text>
        </g>
      )}
    </svg>
  );
};

/* ---------- 00. Lái xe bằng gương chiếu hậu ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `400 150px ${FONT}` }}>🚗🪞</Pop>
        <Big at={0} top={380} size={76}>Lái xe bằng <Acc>gương chiếu hậu</Acc>.</Big>
        <Mid at={s(b, 1)} top={500} size={40} color={C.ink2}>Nghe vô lý đúng không?</Mid>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 600, textAlign: "center" }}><Tag size={32}>Vậy mà nhiều công ty đang lái y hệt: xem doanh thu quý rồi mới quyết</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 200, top: 190, width: 700 }}>
          <Card style={{ padding: 34 }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>☕ Chuỗi cà phê · Hà Nội · cuối tháng Ba</div>
            <div style={{ font: `500 28px ${FONT}`, marginTop: 18 }}>Doanh thu quý</div>
            <div style={{ font: `800 110px ${DISPLAY}`, color: C.bad, lineHeight: 1 }}>−18%</div>
          </Card>
        </Pop>
        <Note at={s(b, 4)} left={200} top={500}>tình huống minh hoạ</Note>
        <div style={{ position: "absolute", left: 1000, top: 210, display: "flex", flexDirection: "column", gap: 18 }}>
          {[["họp", "📣 Họp gấp"], ["cắt", "✂ Cắt khuyến mãi"], ["đổi", "📋 Đổi menu"]].map(([k, t]) => <Pop key={k} at={w(b, 5, k)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={34}>{t}</Tag></Pop>)}
        </div>
        <Pop at={s(b, 6)} style={{ left: 200, right: 200, top: 600, textAlign: "center", font: `700 44px ${FONT}` }}>Nhưng con số đó là <span style={{ color: C.bad }}>tin của ba tháng trước</span>.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Tín hiệu nằm đó mười tuần ---------- */
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 300, top: 220 }}><Visits at={0} shade={s(b, 2)} quarterAt={s(b, 4)} /></Pop>
        <Pop at={0} style={{ left: 300, top: 160, font: `600 28px ${FONT}`, color: SKY }}>Lượt khách ghé / tuần</Pop>
        <div style={{ position: "absolute", left: 300, top: 700, display: "flex", gap: 18 }}>
          {[["Ghé", "Ghé ít hơn"], ["ngồi", "Ngồi ngắn hơn"], ["đơn", "Đơn nhỏ lại"]].map(([k, t]) => <Pop key={k} at={w(b, 1, k)} style={{ position: "relative" }}><Tag color={C.ink} bg="#E0F2FE" size={30}>{t}</Tag></Pop>)}
        </div>
        <Pop at={s(b, 2)} style={{ left: 1100, top: 700 }}><Tag color={C.ink} bg="#FEF3C7" size={30}>Tín hiệu nằm đó 10 tuần</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 1100, top: 780, font: `700 34px ${FONT}`, color: C.bad }}>…không ai đo nó.</Pop>
        <Note at={0} left={300} top={640}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <Mid at={s(b, 5)} top={180} size={40} color={C.ink2}>Cái bẫy nằm ở chỗ này</Mid>
        <Pop at={s(b, 6)} style={{ left: 560, top: 280, width: 800 }}>
          <Card style={{ padding: 34, textAlign: "center" }}>
            <div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Doanh thu quý</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 16 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>rõ nhất</Tag><Tag color={C.ok} bg="#ECFDF5" size={30}>chắc nhất</Tag></div>
            <Pop at={s(b, 7)} style={{ position: "relative", font: `500 28px ${FONT}`, color: C.ink2, marginTop: 16 }}>👀 ai cũng dán mắt vào</Pop>
          </Card>
        </Pop>
        <Big at={s(b, 8)} top={590} size={60}>Lúc nó rõ, thì đã <Acc c={C.bad}>muộn để làm gì</Acc>.</Big>
      </Phase>
    </>
  );
};

/* ---------- 02. Hai loại chỉ số: gương chiếu hậu và kính chắn gió ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const col = (at: number, left: number, title: string, sub: string, c: string, items: [string, number][], tags: string[], tagAt: number) => (
    <Pop at={at} style={{ left, top: 200, width: 760 }}>
      <Card style={{ padding: 34, borderColor: c, borderWidth: 2, borderStyle: "solid" }}>
        <div style={{ font: `800 46px ${DISPLAY}`, color: c }}>{title}</div>
        <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 4 }}>{sub}</div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
          {items.map(([t, a]) => <div key={t} style={{ font: `600 30px ${FONT}`, opacity: f >= a ? 1 : 0 }}>• {t}</div>)}
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 22, opacity: f >= tagAt ? 1 : 0 }}>{tags.map((t) => <Tag key={t} color={C.ink} bg={C.bg2} size={24}>{t}</Tag>)}</div>
      </Card>
    </Pop>
  );
  return (
    <>
      <Phase from={0} to={s(b, 8) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 120, textAlign: "center", font: `600 36px ${FONT}`, color: C.ink2 }}>Mọi chỉ số rơi vào một trong hai loại</Pop>
        {col(s(b, 1), 160, "Cái đã rồi", "kết quả", ROSE, [["Doanh thu quý", w(b, 2, "doanh")], ["Lợi nhuận năm", w(b, 2, "lợi")], ["Khách mất trong tháng", w(b, 2, "số")]], ["chính xác", "không cãi được", "hết lái được"], s(b, 3))}
        {col(s(b, 5), 1000, "Cái đến trước", "báo trước", EMERALD, [["Khách dùng thử tuần này", w(b, 6, "số")], ["Tỷ lệ quay lại trong 7 ngày", w(b, 6, "tỷ")], ["Số đơn mua lần hai", w(b, 6, "đơn")]], ["ồn hơn", "kém chắc hơn", "đi trước vài tuần"], s(b, 7))}
      </Phase>
      <Phase from={s(b, 8)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", gap: 80 }}>
          <Pop at={s(b, 8)} style={{ position: "relative", textAlign: "center" }}>
            <div style={{ width: 600, height: 300, borderRadius: 150, border: `10px solid ${C.ink}`, background: "linear-gradient(#BAE6FD, #E7E5E4)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 250, top: 120, width: 100, height: 150, background: "#57534E", clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)" }} />
            </div>
            <div style={{ font: `700 36px ${FONT}`, marginTop: 20 }}>🪞 Gương chiếu hậu</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink2 }}>sắc nét · đoạn đường đã qua</div>
          </Pop>
          <Pop at={s(b, 9)} style={{ position: "relative", textAlign: "center" }}>
            <div style={{ width: 600, height: 300, borderRadius: 24, border: `10px solid ${C.ink}`, background: "linear-gradient(#BAE6FD, #E7E5E4)", position: "relative", overflow: "hidden", filter: "blur(1.5px)" }}>
              <div style={{ position: "absolute", left: 180, top: 110, width: 260, height: 200, borderTop: "36px solid #57534E", borderRadius: "100% 0 0 0", borderLeft: "36px solid #57534E" }} />
            </div>
            <div style={{ font: `700 36px ${FONT}`, marginTop: 20, color: C.ok }}>🪟 Kính chắn gió</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink2 }}>mờ, rung · nhưng thấy khúc cua đang tới</div>
          </Pop>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 03. Ba cửa của chỉ số báo trước ---------- */
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 360, top: 160, width: 1200 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10 }}>
            {Array.from({ length: 40 }, (_, i) => <div key={i} style={{ height: 80, borderRadius: 8, background: "#fff", border: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", font: `600 20px ${FONT}`, color: C.ink3 }}>{(i * 37) % 97}</div>)}
          </div>
        </Pop>
        <Pop at={0} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}><Tag color={C.ink} bg={C.bg2} size={30}>Dashboard 40 ô = “làm việc theo dữ liệu”?</Tag></Pop>
        <Big at={s(b, 1)} top={660} size={52}>Cách chắc nhất để <Acc c={C.bad}>không ai nhìn cái nào</Acc>.</Big>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 9) - 2}>
        <Mid at={s(b, 2)} top={160} size={42}>Chỉ số báo trước tử tế phải qua <Acc>ba cửa</Acc></Mid>
        <div style={{ position: "absolute", left: 260, right: 260, top: 280, display: "flex", flexDirection: "column", gap: 24 }}>
          {[[3, "1", "Đổi trước khi doanh thu đổi"], [5, "2", "Có một việc cụ thể tác động vào nó ngay tuần này"], [7, "3", "Đo đều: hằng ngày hoặc hằng tuần, không phải mỗi quý"]].map(([i, n, t]) => (
            <Pop key={n as string} at={s(b, i as number)} style={{ position: "relative" }}>
              <Card style={{ padding: "24px 30px", display: "flex", alignItems: "center", gap: 26 }}>
                <div style={{ width: 64, height: 64, borderRadius: 99, background: C.acc, color: "#fff", font: `800 34px ${FONT}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
                <div style={{ font: `600 34px ${FONT}` }}>{t}</div>
              </Card>
            </Pop>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 9)}>
        <Mid at={s(b, 9)} top={200} size={38} color={C.ink2}>Với quán cà phê, có khi chỉ là</Mid>
        <Pop at={s(b, 9, 1)} style={{ left: 560, top: 290, width: 800 }}><Card style={{ padding: 34, textAlign: "center", borderColor: EMERALD, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `800 46px ${DISPLAY}` }}>☕ Số khách quay lại trong 14 ngày</div></Card></Pop>
        <Big at={s(b, 10)} top={490} size={64}>Một, <Acc>nhiều nhất là hai</Acc>.</Big>
        <Mid at={s(b, 11)} top={600} size={40} color={C.ink3}>Phần còn lại là tiếng ồn.</Mid>
      </Phase>
    </>
  );
};

/* ---------- 04. Buộc chỉ số vào hành động ---------- */
const B04: React.FC = () => {
  const b = "04";
  const names = ["Chị H.", "Anh T.", "Chị M.", "Anh K.", "Chị L.", "Anh D.", "Chị P.", "Anh N."];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={170} size={40} color={C.ink2}>Không gắn với hành động = <Strike at={s(b, 0, 3)}>chỉ số đẹp mã</Strike></Mid>
        <Mid at={s(b, 1)} top={260} size={38}>Cách buộc nó vào việc: viết một quy tắc <Acc>nếu… thì…</Acc></Mid>
        <Pop at={s(b, 3)} style={{ left: 300, right: 300, top: 380 }}>
          <Card style={{ padding: 36 }}>
            <div style={{ font: `700 36px/1.5 ${FONT}` }}><span style={{ color: C.acc }}>NẾU</span> tỷ lệ khách quay lại &lt; 30% hai tuần liền</div>
            <Pop at={w(b, 3, "thì")} style={{ position: "relative", font: `700 36px/1.5 ${FONT}`, marginTop: 10 }}><span style={{ color: C.ok }}>THÌ</span> tuần sau gọi lại 20 khách cũ vừa im lặng 📞</Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={160} size={38} color={C.ink2}>Con số khiến người ta nhấc máy khi nó thành câu chuyện</Mid>
        <Pop at={s(b, 5)} style={{ left: 260, top: 280, width: 560, opacity: 0.55 }}>
          <Card style={{ padding: 26 }}><div style={{ font: `600 24px ${FONT}`, color: C.ink3 }}>Bảng số khô</div><div style={{ font: `500 26px/1.6 'DejaVu Sans Mono', monospace`, marginTop: 8 }}>W09 34,1%<br />W10 29,6%<br />W11 28,2%</div></Card>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 900, top: 280, width: 760 }}>
          <Card style={{ padding: 30, borderColor: C.acc, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `700 34px ${FONT}` }}>Khách đang rơi <span style={{ color: C.bad }}>tuần thứ ba</span></div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink2, marginTop: 6 }}>Đây là 20 cái tên vừa biến mất:</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 16 }}>
              {names.map((n, i) => <Pop key={n} at={w(b, 6, "hai") + i * 3} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={24}>{n}</Tag></Pop>)}
            </div>
            <div style={{ font: `500 24px ${FONT}`, color: C.ink3, marginTop: 10 }}>+12 khách nữa · tên minh hoạ</div>
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: ngưỡng cảnh báo + báo cáo hẹn lịch (lời mới, chưa thu voice) ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const vals = [36, 35, 34, 33, 31, 29, 28];
  const W = 640, H = 260;
  const x = (i: number) => (i / (vals.length - 1)) * W;
  const y = (v: number) => H - ((v - 20) / 20) * H;
  const n = lerp(f, s(b, 1), s(b, 1) + 40, 2, vals.length);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Quy tắc nếu… thì… tự chạy</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, top: 170, width: 820 }}>
          <AppWindow title="Cảnh báo · Threshold Alert" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 30px ${FONT}` }}>Tỷ lệ khách quay lại (14 ngày)</div>
              <svg width={W} height={H + 20} style={{ marginTop: 16, overflow: "visible" }}>
                <line x1={0} y1={y(30)} x2={W} y2={y(30)} stroke={C.bad} strokeWidth={3} strokeDasharray="10 8" />
                <text x={0} y={y(30) + 30} textAnchor="start" style={{ font: `700 22px ${FONT}`, fill: C.bad }}>ngưỡng 30%</text>
                <polyline points={vals.slice(0, Math.ceil(n)).map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={EMERALD} strokeWidth={6} />
              </svg>
              <div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1080, top: 230, width: 640 }}>
          <Card style={{ padding: 28 }}>
            <div style={{ font: `600 22px ${FONT}`, color: C.ink3 }}>🔔 Tin nhắn cảnh báo</div>
            <div style={{ font: `600 30px/1.4 ${FONT}`, marginTop: 10 }}>Tỷ lệ khách quay lại 28% · dưới ngưỡng 30%</div>
          </Card>
        </Pop>
        <Pop at={w(b, 2, "zalo")} style={{ left: 1080, top: 450, display: "flex", gap: 14 }}>
          {[["Zalo", SKY], ["Telegram", SKY], ["Teams", C.acc]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={28}>{t}</Tag>)}
        </Pop>
        <Pop at={w(b, 2, "người")} style={{ left: 1080, top: 530, font: `600 30px ${FONT}` }}>→ về đúng người cần làm</Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 510, top: 220, width: 900 }}>
          <AppWindow title="Báo cáo định kỳ" style={{ position: "relative" }}>
            <div style={{ padding: 30, display: "flex", flexDirection: "column", gap: 16 }}>
              {[["Lịch gửi", "Thứ Hai · 8:00"], ["Dashboard", "Chỉ số báo trước · tuần"], ["Người nhận", "Quản lý cửa hàng"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", font: `500 30px ${FONT}`, borderBottom: `1px solid ${C.line}`, paddingBottom: 12 }}><span style={{ color: C.ink3 }}>{k}</span><b>{v}</b></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "khúc")} style={{ left: 0, right: 0, top: 620, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Không ai phải nhớ mở dashboard mới biết khúc cua đang tới</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Câu hỏi mang về + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={180} size={38} color={C.ink2}>Lần tới, trước khi mở báo cáo doanh thu quý, hỏi lại mình:</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <Pop at={s(b, 1)} style={{ position: "relative" }}><Card style={{ padding: "30px 40px", textAlign: "center", borderColor: EMERALD, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `400 60px ${FONT}` }}>🪟</div><div style={{ font: `700 32px ${FONT}` }}>Đường phía trước?</div></Card></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", font: `700 40px ${FONT}`, color: C.ink3 }}>hay</Pop>
          <Pop at={w(b, 1, "chỉ")} style={{ position: "relative" }}><Card style={{ padding: "30px 40px", textAlign: "center", borderColor: ROSE, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `400 60px ${FONT}` }}>🪞</div><div style={{ font: `700 32px ${FONT}` }}>Đoạn vừa đi qua?</div></Card></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Big at={s(b, 2)} top={200} size={54}>Đừng quản lý công ty bằng những con số <Acc c={C.bad}>bạn không còn lái được</Acc>.</Big>
        <Mid at={s(b, 3)} top={420} size={38} color={C.ink2}>Mỗi chỉ số đáng theo dõi phải trả lời được:</Mid>
        <Big at={s(b, 4)} top={500} size={76} color={C.acc}>“Hôm nay tôi làm gì khác đi?”</Big>
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tình huống minh hoạ" },
  "02": { S: B02, tag: "Báo trước · đã rồi" },
  "03": { S: B03, tag: "Ba cửa" },
  "04": { S: B04, tag: "Nếu… thì…" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LEADLAG = LV.total;
export const LongLeadLag = LV.Video;
void AMBER;
