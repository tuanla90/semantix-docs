import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Person, Gauge } from "./illus";
import TJ from "../../videos/vanity-metrics/timings.json";
import BJ from "../../videos/vanity-metrics/beats.json";

/* BẢN DÀI "Vanity metrics" (slug vanity-metrics). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng
   (tools/estimate_slug.py). Mọi con số là minh hoạ. Beat 04b: vi/studio/metrics.md (Metric định nghĩa một lần,
   mẫu công thức hai vế Ratio A ÷ B, mẫu số bọc NULLIF, xem trước SQL; AI Chat dùng đúng công thức đã chốt). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "vanity-metrics");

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
/** số đếm lên */
const Count: React.FC<{ from: number; to: number; at: number; dur?: number }> = ({ from, to, at, dur = 30 }) => {
  const f = useCurrentFrame();
  return <>{Math.round(lerp(f, at, at + dur, from, to)).toLocaleString("vi-VN")}</>;
};

/* ---------- 00. Livestream kỷ lục, doanh thu đứng im ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={26}>Shop bán online · tình huống minh hoạ</Tag></Pop>
        <Pop at={s(b, 0, 0.6)} style={{ left: 250, top: 260 }}>
          <div style={{ transform: `rotate(${Math.sin(f / 9) * 3}deg)` }}><Icon name="phoneLive" size={300} color={ROSE} /></div>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 640, top: 270, width: 560 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Lượt xem livestream</div>
            <div style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em" }}><Count from={9000} to={18000} at={s(b, 1)} /></div>
            <Pop at={w(b, 1, "gấp")} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={26}>▲ gấp đôi tháng trước</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1240, top: 270, width: 440 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Người theo dõi</div>
            <div style={{ font: `800 84px ${DISPLAY}`, color: C.ok, letterSpacing: "-.03em" }}>+<Count from={0} to={4000} at={s(b, 2)} /></div>
          </Card>
        </Pop>
        <div style={{ position: "absolute", left: 640, top: 600, display: "flex", gap: 30, alignItems: "flex-end" }}>
          {[SKY, AMBER, EMERALD, ROSE].map((c, i) => (
            <Pop key={i} at={s(b, 3, i * 0.2)} style={{ position: "relative" }}><Person size={130} mood="happy" shirt={c} raise={i % 2 === 0} /></Pop>
          ))}
          <Pop at={w(b, 3, "ai")} style={{ position: "relative", marginBottom: 40 }}><Tag size={30}>🎉 Cả đội vui</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Pop at={s(b, 4)} style={{ left: 560, top: 200, width: 800 }}>
          <Card style={{ padding: 40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Icon name="receipt" size={70} color={EMERALD} /><div style={{ font: `700 34px ${FONT}` }}>Báo cáo cuối tháng · Kế toán</div></div>
            <div style={{ display: "flex", gap: 60, alignItems: "flex-end", justifyContent: "center", marginTop: 30, height: 300 }}>
              {["Tháng trước", "Tháng này"].map((t, i) => {
                const k = lerp(f, s(b, 5, i * 0.4), s(b, 5, i * 0.4) + 14, 0, 1);
                return (
                  <div key={t} style={{ textAlign: "center" }}>
                    <div style={{ font: `700 30px ${FONT}`, opacity: k }}>320 tr</div>
                    <div style={{ width: 150, height: 210 * k, background: i ? C.acc : "#D6D3D1", borderRadius: 10, marginTop: 8 }} />
                    <div style={{ font: `600 26px ${FONT}`, color: C.ink2, marginTop: 10 }}>{t}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        </Pop>
        <Pop at={w(b, 5, "không")} style={{ left: 0, right: 0, top: 780, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Doanh thu: không nhúc nhích một đồng</Tag></Pop>
        <Note at={s(b, 4)} left={1380} top={560}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={300} size={44} color={C.ink2}>Bạn không làm gì sai. Số liệu cũng không sai.</Mid>
        <Big at={s(b, 7)} top={420} size={90}>Bạn đang <Acc>ăn mừng nhầm</Acc> con số.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Đẹp mã vs hành động được ---------- */
const Col: React.FC<{ at: number; x: number; title: string; sub: string; c: string; items: [string, number][]; hl?: number }> = ({ at, x, title, sub, c, items, hl }) => {
  const f = useCurrentFrame();
  const on = hl !== undefined && f >= hl;
  return (
    <Pop at={at} style={{ left: x, top: 190, width: 720 }}>
      <Card style={{ padding: 34, borderColor: on ? c : C.line, borderWidth: on ? 3 : 1, borderStyle: "solid" }}>
        <div style={{ font: `800 40px ${DISPLAY}`, color: c }}>{title}</div>
        <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 4 }}>{sub}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
          {items.map(([t, a]) => <Pop key={t} at={a} style={{ position: "relative", font: `600 32px ${FONT}`, padding: "12px 18px", background: C.bg2, borderRadius: 12 }}>{t}</Pop>)}
        </div>
      </Card>
    </Pop>
  );
};
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Col at={s(b, 0)} x={200} title="Vanity metric" sub="chỉ số đẹp mã · nhìn ngầu, xong không biết làm gì" c={AMBER}
        items={[["Tổng lượt xem", w(b, 2, "tổng")], ["Số người theo dõi", w(b, 2, "số")], ["Tổng lượt tải app", w(b, 2, "app")]]} />
      <Col at={s(b, 3)} x={1000} title="Actionable metric" sub="hành động được · đổi là biết gạt cần nào" c={EMERALD} hl={s(b, 6)}
        items={[["Tỉ lệ chốt đơn", w(b, 4, "tỉ")], ["Doanh thu trên mỗi khách", w(b, 4, "doanh")], ["Tỉ lệ khách quay lại", w(b, 4, "khách")]]} />
      <Pop at={s(b, 1)} style={{ left: 200, top: 700, width: 720, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={28}>“Số tăng… rồi tôi làm gì?” 🤷</Tag></Pop>
      <Pop at={s(b, 5)} style={{ left: 1000, top: 700, width: 720, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>Số đổi → biết ngay việc cần làm</Tag></Pop>
      <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 800, textAlign: "center", font: `700 40px ${FONT}` }}>
        Toàn là <Acc c={C.ok}>tỉ lệ</Acc> hoặc <Acc c={C.ok}>số trên mỗi khách</Acc> · <Strike at={s(b, 7)}>số tổng</Strike>
      </Pop>
    </>
  );
};

/* ---------- 02. Ba câu hỏi ---------- */
const Q: React.FC<{ at: number; n: number; children: React.ReactNode }> = ({ at, n, children }) => (
  <Pop at={at} style={{ left: 0, right: 0, top: 160, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
    <span style={{ width: 70, height: 70, borderRadius: 99, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 38px ${FONT}` }}>{n}</span>
    <span style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em" }}>{children}</span>
  </Pop>
);
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const sw = Math.sin(f / 7) * 26 + Math.sin(f / 3) * 8;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Big at={0} top={330} size={70}>Ba câu hỏi để soi <Acc>một con số đẹp mã</Acc></Big>
        <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 30 }}>
          {[1, 2, 3].map((n) => <Pop key={n} at={s(b, 0, 1 + n * 0.25)} style={{ position: "relative", width: 90, height: 90, borderRadius: 99, background: C.accSoft, color: C.accInk, display: "grid", placeItems: "center", font: `800 44px ${FONT}` }}>{n}</Pop>)}
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Q at={s(b, 1)} n={1}>Nó có bao giờ <Acc>giảm</Acc> không?</Q>
        <Pop at={s(b, 2)} style={{ left: 260, top: 300, width: 620 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>Tổng người theo dõi</div>
            <svg width={560} height={200} style={{ marginTop: 10 }}>
              <polyline points={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `${i * 78},${180 - i * i * 2.6 - i * 4}`).join(" ")} fill="none" stroke={AMBER} strokeWidth={6} strokeLinecap="round"
                strokeDasharray={900} strokeDashoffset={lerp(f, s(b, 2), s(b, 2) + 30, 900, 0)} />
            </svg>
            <Pop at={w(b, 2, "chỉ")} style={{ position: "relative" }}><Tag color={AMBER} bg="#FFFBEB" size={26}>chỉ đi lên · không bao giờ báo tin xấu</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1000, top: 300, display: "flex", gap: 40, alignItems: "center" }}>
          <div style={{ textAlign: "center" }}><Icon name="odometer" size={220} color={AMBER} /><div style={{ font: `700 30px ${FONT}` }}>Đồng hồ quãng đường</div><div style={{ font: `500 24px ${FONT}`, color: C.bad }}>✕ chỉ cộng dồn</div></div>
          <Pop at={w(b, 4, "tốc")} style={{ position: "relative", textAlign: "center" }}><Gauge w={280} swing={sw} /><div style={{ font: `700 30px ${FONT}`, marginTop: 10 }}>Đồng hồ tốc độ</div><div style={{ font: `500 24px ${FONT}`, color: C.ok }}>✓ lên xuống theo thật</div></Pop>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Q at={s(b, 5)} n={2}>Ngày mai nó <Acc>gấp đôi</Acc>, bạn làm gì khác?</Q>
        <Pop at={s(b, 6)} style={{ left: 260, top: 320, width: 640 }}>
          <Card style={{ padding: 34, display: "flex", gap: 28, alignItems: "center" }}>
            <Person size={150} mood="blank" shirt="#A8A29E" />
            <div><div style={{ font: `700 34px ${FONT}` }}>Người theo dõi ×2</div><div style={{ font: `600 30px ${FONT}`, color: C.ink3, marginTop: 10 }}>→ thường là… chẳng làm gì</div></div>
          </Card>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 1020, top: 320, width: 640 }}>
          <Card style={{ padding: 34, display: "flex", gap: 28, alignItems: "center", borderColor: EMERALD, borderWidth: 3, borderStyle: "solid" }}>
            <Person size={150} mood="happy" shirt={EMERALD} raise />
            <div><div style={{ font: `700 34px ${FONT}` }}>Tỉ lệ chốt đơn ×2</div><div style={{ font: `600 30px ${FONT}`, color: C.ok, marginTop: 10 }}>→ nhân rộng kịch bản bán</div></div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Q at={s(b, 8)} n={3}>Nó có gì <Acc>để so</Acc> không?</Q>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 320, textAlign: "center" }}>
          <div style={{ font: `800 150px ${DISPLAY}`, letterSpacing: "-.04em" }}>5.000.000</div>
          <div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>lượt xem · nhiều hay ít?</div>
        </Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center", gap: 24 }}>
          <Pop at={w(b, 10, "chi")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>so với chi phí?</Tag></Pop>
          <Pop at={w(b, 10, "số")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>so với số người mua?</Tag></Pop>
        </div>
        <Mid at={s(b, 11)} top={740} size={40} color={C.bad}>Con số đứng một mình lúc nào cũng trông to.</Mid>
      </Phase>
    </>
  );
};

/* ---------- 03. Số tổng leo dốc, tỉ lệ trượt ---------- */
const VIEWS = [10, 30, 62, 98, 130, 162, 188];
const CONV = [88, 100, 72, 118, 44, 30, 16];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const W = 1100, H = 440, x = (i: number) => 40 + i * ((W - 80) / 6);
  const line = (vals: number[], max: number, at: number, dur: number) => {
    const n = lerp(f, at, at + dur, 0, vals.length - 1);
    const pts = vals.slice(0, Math.floor(n) + 1).map((v, i) => [x(i), H - 40 - (v / max) * (H - 80)]);
    const k = n - Math.floor(n), j = Math.floor(n);
    if (j < vals.length - 1) pts.push([x(j) + k * (x(j + 1) - x(j)), H - 40 - ((vals[j] + k * (vals[j + 1] - vals[j])) / max) * (H - 80)]);
    return pts;
  };
  const a = line(VIEWS, 200, s(b, 2), 70), c = line(CONV, 130, s(b, 4), 70);
  const last = (p: number[][]) => p[p.length - 1];
  return (
    <>
      <Mid at={0} top={140} size={46}>Vì sao <Acc c={AMBER}>số tổng</Acc> lừa được bạn, còn <Acc c={SKY}>tỉ lệ</Acc> thì không?</Mid>
      <Pop at={s(b, 1)} style={{ left: 200, top: 250 }}>
        <svg width={W} height={H} style={{ overflow: "visible" }}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <text key={i} x={x(i)} y={H} textAnchor="middle" style={{ font: `600 22px ${FONT}`, fill: C.ink3 }}>T{i + 1}</text>)}
          <line x1={20} y1={H - 40} x2={W} y2={H - 40} stroke={C.line} strokeWidth={2} />
          <polyline points={a.map((p) => p.join(",")).join(" ")} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          {f >= s(b, 4) && <polyline points={c.map((p) => p.join(",")).join(" ")} fill="none" stroke={SKY} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />}
          {a.length > 0 && <circle cx={last(a)[0]} cy={last(a)[1]} r={10} fill={AMBER} />}
          {f >= s(b, 4) && <circle cx={last(c)[0]} cy={last(c)[1]} r={10} fill={SKY} />}
        </svg>
      </Pop>
      <Pop at={s(b, 1)} style={{ left: 1360, top: 270, width: 440 }}>
        <Card style={{ padding: 24, borderLeft: `8px solid ${AMBER}` }}><div style={{ font: `700 30px ${FONT}` }}>Tổng lượt xem</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>cộng dồn mãi mãi · chỉ leo dốc</div></Card>
      </Pop>
      <Pop at={s(b, 3)} style={{ left: 1360, top: 420, width: 440 }}>
        <Card style={{ padding: 24, borderLeft: `8px solid ${SKY}` }}><div style={{ font: `700 30px ${FONT}` }}>Tỉ lệ chốt đơn</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>chia lại trên nền hiện tại</div></Card>
      </Pop>
      <Pop at={s(b, 5)} style={{ left: 1360, top: 580 }}><Tag color="#92400E" bg="#FFFBEB" size={28}>😴 Đường vàng: ngủ ngon</Tag></Pop>
      <Pop at={s(b, 6)} style={{ left: 1360, top: 660 }}><Tag color="#fff" bg={SKY} size={28}>⏰ Đường xanh: dậy sửa kịch bản</Tag></Pop>
      <Note at={s(b, 1)} left={200} top={720}>Cùng một doanh nghiệp · số minh hoạ</Note>
    </>
  );
};

/* ---------- 04. Chữa con số đẹp mã ---------- */
const Step: React.FC<{ at: number; n: number; top: number; title: string; children?: React.ReactNode }> = ({ at, n, top, title, children }) => (
  <Pop at={at} style={{ left: 200, top, width: 1520 }}>
    <Card style={{ padding: "24px 30px", display: "flex", alignItems: "center", gap: 26 }}>
      <span style={{ width: 60, height: 60, flex: "none", borderRadius: 99, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 32px ${FONT}` }}>{n}</span>
      <div style={{ font: `700 34px ${FONT}`, minWidth: 420 }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, flex: 1 }}>{children}</div>
    </Card>
  </Pop>
);
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Mid at={0} top={140} size={44}>Không cần vứt con số đẹp. <Acc>Chữa nó.</Acc></Mid>
        <Step at={s(b, 1)} n={1} top={240} title="Hỏi câu thần chú">
          <span style={{ font: `600 30px ${FONT}`, color: C.ink2 }}>“Số này đổi thì tôi làm gì khác?”</span>
          <Pop at={s(b, 2)} style={{ position: "relative" }}><Tag color={C.bad} bg="#FEF2F2" size={24}>không trả lời được → gỡ khỏi báo cáo</Tag></Pop>
        </Step>
        <Step at={s(b, 3)} n={2} top={400} title="Số tổng → tỉ lệ">
          <span style={{ font: `700 30px ${FONT}`, color: C.ink3 }}><Strike at={w(b, 4, "thành")}>18.000 lượt xem</Strike></span>
          <span style={{ font: `700 30px ${FONT}`, color: C.ink3 }}>→</span>
          <Pop at={w(b, 4, "tỉ")} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={26}>% để lại SĐT</Tag></Pop>
          <Pop at={w(b, 4, "doanh")} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={26}>doanh thu / 1.000 lượt xem</Tag></Pop>
        </Step>
        <Step at={s(b, 5)} n={3} top={560} title="Gắn với tiền / quyết định">
          <Icon name="money" size={70} color={EMERALD} />
          <span style={{ font: `600 30px ${FONT}`, color: C.ink2 }}>tăng giảm bao nhiêu đồng · dồn ngân sách vào đâu</span>
        </Step>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 240, top: 200, width: 600 }}>
          <Card style={{ padding: 34, textAlign: "center" }}>
            <Icon name="phoneLive" size={150} color={ROSE} />
            <div style={{ font: `700 36px ${FONT}`, marginTop: 10 }}>Lượt xem = độ phủ</div>
            <div style={{ font: `600 28px ${FONT}`, color: C.ok, marginTop: 6 }}>✓ thông tin thật</div>
            <Pop at={s(b, 7)} style={{ position: "relative", marginTop: 18 }}><Tag color={C.bad} bg="#FEF2F2" size={26}>✕ đừng lái công ty bằng nó</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 960, top: 200, width: 720 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>Báo cáo tuần của team</div>
            {["Lượt xem ▲ 42%", "Người theo dõi ▲ 3.100", "Lượt thích ▲ 18%"].map((t) => <div key={t} style={{ font: `600 30px ${FONT}`, padding: "10px 0", borderBottom: `1px solid ${C.line}` }}>{t}</div>)}
          </Card>
        </Pop>
        <Pop at={w(b, 8, "thế")} style={{ left: 1100, top: 560 }}><UserBubble>Thế còn tỉ lệ thì sao?</UserBubble></Pop>
        <Note at={s(b, 8)} left={960} top={470}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: định nghĩa chỉ số lái được một lần ---------- */
const Field: React.FC<{ k: string; v: React.ReactNode; at: number }> = ({ k, v, at }) => (
  <Pop at={at} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${C.line}`, font: `500 28px ${FONT}` }}>
    <span style={{ color: C.ink3 }}>{k}</span><b>{v}</b>
  </Pop>
);
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "một")} style={{ position: "relative" }}><Tag size={34}>Định nghĩa con số lái được: một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 170, width: 900 }}>
          <AppWindow title="Metrics · New Metric" style={{ position: "relative" }}>
            <div style={{ padding: "16px 34px 30px" }}>
              <Field at={s(b, 1, 0.4)} k="Tên chỉ số" v="Tỉ lệ chốt đơn" />
              <Field at={w(b, 1, "mẫu")} k="Formula Type" v="Two-Metric Formula" />
              <Field at={w(b, 1, "mẫu") + 8} k="Template" v={<span style={{ color: C.acc }}>Ratio · A ÷ B</span>} />
              <Field at={w(b, 1, "đơn")} k="Vế A" v="Số đơn" />
              <Field at={w(b, 1, "lượt")} k="Vế B" v="Lượt xem" />
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1160, top: 250, width: 600 }}>
          <Card style={{ padding: 26, background: "#1C1917", color: "#E7E5E4" }}>
            <div style={{ font: `500 22px ${FONT}`, color: "#A8A29E" }}>Preview SQL</div>
            <div style={{ font: `600 28px/1.6 ${FONT}`, marginTop: 10 }}>[Số đơn] / <span style={{ color: "#86EFAC", fontFamily: MONO }}>NULLIF</span>([Lượt xem], 0)</div>
          </Card>
        </Pop>
        <Pop at={w(b, 2, "chia")} style={{ left: 1160, top: 450 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>✓ tự chặn lỗi chia cho 0</Tag></Pop>
        <Pop at={w(b, 2, "xem")} style={{ left: 1160, top: 530 }}><Tag color={C.ink} bg={C.bg2} size={28}>xem trước câu truy vấn sinh ra</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 360, top: 190, width: 1200 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Tỉ lệ chốt đơn tuần này so với 4 tuần trước thế nào?</UserBubble></div>
              <Pop at={s(b, 3, 3)} style={{ position: "relative", display: "flex", gap: 22, marginTop: 24 }}>
                <Card style={{ padding: 24, flex: 1 }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Tuần này</div><div style={{ font: `800 60px ${DISPLAY}`, color: C.bad }}>1,8%</div></Card>
                <Card style={{ padding: 24, flex: 1 }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Trung bình 4 tuần trước</div><div style={{ font: `800 60px ${DISPLAY}` }}>2,3%</div></Card>
              </Pop>
              <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20, display: "flex", gap: 16 }}>
                <Tag size={24}>Metric: Tỉ lệ chốt đơn · đúng công thức đã chốt</Tag><Tag color={C.ink3} bg={C.bg2} size={24}>số minh hoạ</Tag>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 4, "lái")} style={{ left: 0, right: 0, top: 760, textAlign: "center", font: `700 40px ${FONT}` }}>Con số để <Acc c={C.ok}>lái</Acc>, không phải để <Acc c={AMBER}>khoe</Acc>.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Tiếng vỗ tay vs tấm gương + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const clap = 1 + Math.max(0, Math.sin(f / 3)) * 0.08;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 200, width: 620 }}>
          <Card style={{ padding: 40, textAlign: "center" }}>
            <div style={{ transform: `scale(${clap})` }}><Icon name="clap" size={190} color={AMBER} /></div>
            <div style={{ font: `800 44px ${DISPLAY}`, marginTop: 10 }}>Tiếng vỗ tay</div>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>chỉ số đẹp mã</div>
            <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 20 }}><Tag color={C.ink2} bg={C.bg2} size={26}>thấy ngầu · không biết sửa gì</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1040, top: 200, width: 620 }}>
          <Card style={{ padding: 40, textAlign: "center", borderColor: EMERALD, borderWidth: 3, borderStyle: "solid" }}>
            <Icon name="handMirror" size={190} color={EMERALD} />
            <div style={{ font: `800 44px ${DISPLAY}`, marginTop: 10 }}>Tấm gương</div>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>chỉ số hành động được</div>
            <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20 }}><Tag color={C.ok} bg="#ECFDF5" size={26}>khó nhìn · giúp sửa được mình</Tag></Pop>
          </Card>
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
  "01": { S: B01, tag: "Đẹp mã · hành động được" },
  "02": { S: B02, tag: "Ba câu hỏi" },
  "03": { S: B03, tag: "Số tổng vs tỉ lệ" },
  "04": { S: B04, tag: "Cách chữa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, { "vanity metric": "vanity metric" });
export const TOTAL_VANITY = LV.total;
export const LongVanity = LV.Video;
