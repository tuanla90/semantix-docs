import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/base-rate-xac-suat-nguoc/timings.json";
import BJ from "../../videos/base-rate-xac-suat-nguoc/beats.json";

/* BẢN DÀI "Base rate & xác suất ngược" (slug base-rate-xac-suat-nguoc). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Mọi con số là minh hoạ (1% gian lận, 95%, 1.000 đơn → 10 thật / 50 oan / 16%).
   Beat 04b: vi/ai-chat/README.md (hỏi tiếng Việt), vi/studio/metrics.md (Two-Metric Formula · Ratio A ÷ B · NULLIF). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "base-rate-xac-suat-nguoc");
const J: [string[], string][] = [
  [["chín", "trăm", "chín", "mươi"], "990"],
  [["chín", "mươi", "chín", "phần", "trăm"], "99%"],
  [["chín", "mươi", "lăm", "phần", "trăm"], "95%"],
  [["chín", "lăm", "phần", "trăm"], "95%"],
  [["bốn", "nghìn", "bốn", "trăm", "bảy", "mươi", "mốt"], "#4471"],
  [["mười", "sáu", "phần", "trăm"], "16%"],
  [["mười", "hai", "tháng"], "12 tháng"],
  [["một", "phần", "trăm"], "1%"],
  [["năm", "phần", "trăm"], "5%"],
  [["ba", "phần", "trăm"], "3%"],
  [["một", "nghìn"], "1.000"],
  [["năm", "mươi"], "50"],
  [["sáu", "mươi"], "60"],
  [["mười", "đơn"], "10 đơn"],
  [["mười", "lần"], "10 lần"],
  [["Mười", "trên", "60"], "10/60"],
];
J.forEach(([p, t]) => joinPhrase(TM, p, t));

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);

/* ---- lưới 1.000 đơn: 10 gian lận thật, 50 báo oan (vị trí giả ngẫu nhiên cố định) ---- */
const COLS = 40, ROWS = 25, N = COLS * ROWS;
const rng = (seed: number) => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
const POS = (() => {
  const r = rng(7); const used = new Set<number>(); const pick = () => { let i; do { i = Math.floor(r() * N); } while (used.has(i)); used.add(i); return i; };
  const fraud = Array.from({ length: 10 }, pick); const fp = Array.from({ length: 50 }, pick);
  return { fraud: new Set(fraud), fp: new Set(fp) };
})();
/** stage: 0 xám · 1 hiện 10 đỏ · 2 hiện thêm 50 vàng (báo oan) · 3 làm mờ đơn không bị kêu */
const Grid: React.FC<{ stage: number; cell?: number; fpProg?: number }> = ({ stage, cell = 22, fpProg = 1 }) => {
  const gap = 4;
  const fpList = [...POS.fp];
  const shownFp = new Set(fpList.slice(0, Math.round(fpList.length * fpProg)));
  return (
    <svg width={COLS * (cell + gap)} height={ROWS * (cell + gap)}>
      {Array.from({ length: N }, (_, i) => {
        const x = (i % COLS) * (cell + gap), y = Math.floor(i / COLS) * (cell + gap);
        const isF = POS.fraud.has(i), isFp = POS.fp.has(i) && shownFp.has(i);
        let fill = "#E7E5E4", op = 1;
        if (stage >= 1 && isF) fill = C.bad;
        if (stage >= 2 && isFp) fill = AMBER;
        if (stage >= 3 && !isF && !isFp) op = 0.25;
        return <rect key={i} x={x} y={y} width={cell} height={cell} rx={4} fill={fill} opacity={op} />;
      })}
    </svg>
  );
};
const Legend: React.FC<{ at: number; c: string; n: string; t: string }> = ({ at, c, n, t }) => (
  <Pop at={at} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 30, height: 30, borderRadius: 6, background: c }} />
    <span style={{ font: `800 46px ${DISPLAY}`, minWidth: 110 }}>{n}</span>
    <span style={{ font: `600 28px ${FONT}`, color: C.ink2 }}>{t}</span>
  </Pop>
);

/* ---------- 00. 95% chính xác → 16% đúng ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const blink = f >= s(b, 2) && f < s(b, 5) && Math.floor((f - s(b, 2)) / 12) % 2 === 0;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 200, top: 200, display: "flex", alignItems: "flex-end", gap: 18 }}>
          <Person size={150} shirt={SKY} mood="happy" /><Icon name="laptop" size={120} color={C.ink2} />
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 200, top: 440 }}><Tag color={C.ok} bg="#ECFDF5" size={40}>Chính xác 95%</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 820, top: 200, width: 860 }}>
          <AppWindow plain title="Cảnh báo gian lận" style={{ position: "relative", borderColor: blink ? C.bad : C.line, borderWidth: 3 }}>
            <div style={{ padding: 30, display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 70, height: 70, borderRadius: 99, background: blink ? C.bad : "#FECACA", display: "grid", placeItems: "center", font: `900 44px ${DISPLAY}`, color: "#fff" }}>!</div>
              <div><div style={{ font: `800 40px ${DISPLAY}` }}>Đơn #4471</div><div style={{ font: `600 28px ${FONT}`, color: C.bad }}>nghi gian lận</div></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 820, top: 450, font: `600 32px ${FONT}` }}>“95% đúng → đơn này 95% gian lận”</Pop>
        <Pop at={s(b, 4)} style={{ left: 820, top: 530, display: "flex", gap: 14 }}>
          <Tag color="#fff" bg={C.bad} size={28}>Huỷ đơn</Tag><Tag color="#fff" bg={C.bad} size={28}><span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>Khoá tài khoản</span></Tag>
        </Pop>
        <Pop at={0} style={{ left: 200, top: 860, font: `500 22px ${FONT}`, color: C.ink3 }}>tình huống & số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `900 70px ${DISPLAY}`, color: C.bad }}>Sai.</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", justifyContent: "center", alignItems: "center", gap: 60 }}>
          <Pop at={s(b, 6)} style={{ position: "relative", textAlign: "center" }}><div style={{ font: `800 120px ${DISPLAY}`, color: C.ink3 }}><Strike at={s(b, 6, 1)}>95%</Strike></div></Pop>
          <Pop at={s(b, 6, 1)} style={{ position: "relative", font: `800 60px ${FONT}`, color: C.ink3 }}>→</Pop>
          <Pop at={s(b, 6, 1)} style={{ position: "relative", textAlign: "center" }}><div style={{ font: `800 160px ${DISPLAY}`, color: C.bad }}>~16%</div><div style={{ font: `600 28px ${FONT}`, color: C.ink2 }}>khả năng đơn đó gian lận thật</div></Pop>
        </div>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 16 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <Pop key={i} at={s(b, 7, i * 0.15)} style={{ position: "relative", width: 90, height: 90, borderRadius: 20, display: "grid", placeItems: "center", background: i === 0 ? C.bad : "#FEF3C7", border: `2px solid ${i === 0 ? C.bad : AMBER}`, font: `800 26px ${FONT}`, color: i === 0 ? "#fff" : "#92400E" }}>{i === 0 ? "thật" : "oan"}</Pop>
          ))}
        </Pop>
        <Big at={s(b, 9)} top={760} size={52}>Con số bạn quên hỏi: <Acc>tỉ lệ nền</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Tỉ lệ nền · hai câu nghe giống nhau ---------- */
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={140} size={42}><Acc>Tỉ lệ nền</Acc> = nó vốn hiếm cỡ nào, <i>trước khi</i> đo</Mid>
        <Pop at={s(b, 1)} style={{ left: 440, top: 250 }}>
          <svg width={1040} height={110}>
            {Array.from({ length: 100 }, (_, i) => <rect key={i} x={(i % 50) * 20.8} y={Math.floor(i / 50) * 56} width={16} height={48} rx={4} fill={i === 37 ? C.bad : "#E7E5E4"} />)}
          </svg>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 420, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={40}>gian lận ≈ 1% tổng số đơn</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 540, textAlign: "center", font: `600 30px ${FONT}`, color: C.ink3 }}>ở đa số cửa hàng: rất thấp</Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink2 }}>Hai câu nghe giống nhau…</Pop>
        <Pop at={s(b, 6)} style={{ left: 180, top: 230, width: 740 }}>
          <Card style={{ padding: 32, minHeight: 300 }}>
            <Tag color={C.ink} bg={C.bg2} size={24}>Câu 1</Tag>
            <div style={{ font: `800 40px/1.3 ${DISPLAY}`, marginTop: 16 }}>Mô hình đúng bao nhiêu lần?</div>
            <div style={{ font: `800 80px ${DISPLAY}`, color: C.ok, marginTop: 14 }}>95%</div>
          </Card>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 1000, top: 230, width: 740 }}>
          <Card style={{ padding: 32, minHeight: 300, borderColor: C.acc, borderWidth: 3, borderStyle: "solid" }}>
            <Tag color="#fff" bg={C.acc} size={24}>Câu 2</Tag>
            <div style={{ font: `800 40px/1.3 ${DISPLAY}`, marginTop: 16 }}>Nó kêu rồi, khả năng đúng là bao nhiêu?</div>
            <div style={{ font: `800 80px ${DISPLAY}`, color: C.bad, marginTop: 14 }}>?</div>
          </Card>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 1000, top: 580, width: 740, textAlign: "center" }}><Tag color={C.acc} bg="#F5F3FF" size={28}>← câu cần để ra quyết định</Tag></Pop>
        <Mid at={s(b, 9)} top={700} size={38}>Đảo chiều mà quên tỉ lệ nền = <Acc c={C.bad}>cái bẫy đắt nhất</Acc></Mid>
      </Phase>
    </>
  );
};

/* ---------- 02. Đếm 1.000 đơn ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const stage = f >= s(b, 6) ? 3 : f >= s(b, 4) ? 2 : f >= s(b, 2) ? 1 : 0;
  const fpProg = lerp(f, s(b, 4), s(b, 5, 2), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 9) - 2}>
        <Pop at={0} style={{ left: 120, top: 120, font: `800 40px ${DISPLAY}` }}>Bỏ phần trăm · <Acc>đếm đầu người</Acc></Pop>
        <Pop at={s(b, 1)} style={{ left: 120, top: 210 }}><Grid stage={stage} fpProg={fpProg} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 120, top: 870, font: `500 22px ${FONT}`, color: C.ink3 }}>1.000 đơn · số minh hoạ</Pop>
        <div style={{ position: "absolute", left: 1240, top: 230, display: "flex", flexDirection: "column", gap: 26 }}>
          <Legend at={s(b, 2)} c={C.bad} n="10" t="gian lận thật (1%)" />
          <Legend at={s(b, 2, 1)} c="#E7E5E4" n="990" t="đơn sạch" />
          <Pop at={s(b, 3)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={26}>✓ mô hình tóm gần hết 10 đơn xấu</Tag></Pop>
          <Legend at={s(b, 5)} c={AMBER} n="~50" t="đơn sạch bị báo oan (5% × 990)" />
          <Pop at={s(b, 6)} style={{ position: "relative", padding: "20px 24px", borderRadius: 18, background: "#fff", border: `2px solid ${C.ink}` }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink2 }}>Mô hình kêu “gian lận”</div>
            <div style={{ font: `800 60px ${DISPLAY}` }}>60 lần</div>
            <Pop at={s(b, 7)} style={{ position: "relative", font: `700 30px ${FONT}`, color: C.bad }}>chỉ 10 lần là thật</Pop>
          </Pop>
          <Pop at={s(b, 8)} style={{ position: "relative", font: `800 70px ${DISPLAY}` }}>10 / 60 ≈ <span style={{ color: C.bad }}>16%</span></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 9)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 120 }}>
          <Pop at={s(b, 9)} style={{ position: "relative", textAlign: "center" }}>
            <div style={{ width: 380, height: 380, borderRadius: 999, background: "#E7E5E4", display: "grid", placeItems: "center", font: `800 40px ${DISPLAY}` }}>990 sạch</div>
            <div style={{ font: `700 30px ${FONT}`, marginTop: 14 }}>5% sai → <span style={{ color: "#B45309" }}>~50 oan</span></div>
          </Pop>
          <Pop at={s(b, 9, 1)} style={{ position: "relative", textAlign: "center" }}>
            <div style={{ width: 120, height: 120, borderRadius: 999, background: C.bad, display: "grid", placeItems: "center", font: `800 30px ${DISPLAY}`, color: "#fff", margin: "0 auto" }}>10</div>
            <div style={{ font: `700 30px ${FONT}`, marginTop: 14 }}>95% đúng → <span style={{ color: C.bad }}>~10 thật</span></div>
          </Pop>
        </div>
        <Big at={s(b, 10)} top={740} size={58}>Độ hiếm <Acc c={C.bad}>nuốt chửng</Acc> độ chính xác</Big>
      </Phase>
    </>
  );
};

/* ---------- 03. Nhiều lốt ---------- */
const Case: React.FC<{ at: number; x: number; icon: "doc" | "receipt" | "heart"; title: string; rare: string; trap: string; c: string; trapAt: number }> = ({ at, x, icon, title, rare, trap, c, trapAt }) => (
  <Pop at={at} style={{ left: x, top: 260, width: 500 }}>
    <Card style={{ padding: 30, minHeight: 430 }}>
      <Icon name={icon} size={90} color={c} />
      <div style={{ font: `800 36px ${DISPLAY}`, marginTop: 10 }}>{title}</div>
      <div style={{ marginTop: 14 }}><Tag color={C.ink} bg={C.bg2} size={24}>thứ hiếm: {rare}</Tag></div>
      <Pop at={trapAt} style={{ position: "relative", marginTop: 18, font: `600 26px/1.45 ${FONT}`, color: C.bad }}>{trap}</Pop>
    </Card>
  </Pop>
);
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Mid at={0} top={130} size={42}>Sàng lọc tìm <Acc>thứ hiếm</Acc> → bẫy quay lại</Mid>
      <Case at={s(b, 2)} x={170} icon="doc" title="Lọc thư rác 99%" rare="thư công việc quan trọng" trap="1% sai của cả nghìn thư rác → hợp đồng rơi vào spam" c={SKY} trapAt={s(b, 3)} />
      <Case at={s(b, 4)} x={710} icon="receipt" title="Lọc hồ sơ ứng viên" rare="người xuất sắc" trap="đám đông hồ sơ trung bình quá lớn → quét nhầm người giỏi" c={AMBER} trapAt={s(b, 5)} />
      <Case at={s(b, 6)} x={1250} icon="heart" title="Dự đoán khách rời" rare="3% khách rời / tháng" trap="voucher cho cả danh sách → đốt tiền vào người không định đi" c={ROSE} trapAt={s(b, 8)} />
    </>
  );
};

/* ---------- 04. Câu hỏi phản xạ ---------- */
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink3 }}>Không cần thuộc <Strike at={s(b, 0, 1.5)}>công thức Bayes</Strike></Pop>
        <Big at={s(b, 1)} top={250} size={62}>“Thứ này vốn <Acc>hiếm cỡ nào</Acc> trước khi tôi đo?”</Big>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
          <Tag color={C.ink} bg={C.bg2} size={30}>① hỏi tỉ lệ nền</Tag><span style={{ font: `800 34px ${FONT}`, color: C.ink3 }}>→</span>
          <Tag color={C.ink} bg={C.bg2} size={30}>② đếm trên 1.000 ca</Tag><span style={{ font: `800 34px ${FONT}`, color: C.ink3 }}>→</span>
          <Pop at={s(b, 3)} style={{ position: "relative" }}><Tag color="#92400E" bg="#FFFBEB" size={30}>③ hiếm → phần lớn cảnh báo là oan</Tag></Pop>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 300, top: 220, width: 600 }}>
          <Card style={{ padding: 30, textAlign: "center" }}>
            <Tag color="#fff" bg={C.bad} size={30}><Strike at={s(b, 4, 1.5)}>Khoá tài khoản</Strike></Tag>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3, marginTop: 14 }}>lệnh thi hành</div>
          </Card>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 1020, top: 220, width: 600 }}>
          <Card style={{ padding: 30, textAlign: "center", borderColor: C.ok, borderWidth: 3, borderStyle: "solid" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 14, alignItems: "center" }}><Icon name="handMirror" size={70} color={C.ok} /><span style={{ font: `800 34px ${DISPLAY}`, color: C.ok }}>Xem kỹ thêm</span></div>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3, marginTop: 14 }}>lời mời kiểm tra</div>
          </Card>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}><Tag color={C.ink} bg={C.bg2} size={30}>tín hiệu đúng ≠ nguyên nhân</Tag></Pop>
        <Mid at={s(b, 7)} top={660} size={36} color={C.ink2}>Biết <b>ai</b> sắp rời · chưa biết <b>vì sao</b> họ rời</Mid>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}><Strike at={s(b, 0, 1)}>làm Bayes hộ bạn</Strike></Tag></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", font: `600 32px ${FONT}`, color: C.ink2 }}>người ta sai ở tỉ lệ nền vì <Acc>lười đếm</Acc></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 310, top: 200, width: 1300 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>12 tháng qua, bao nhiêu phần trăm đơn bị xác nhận là gian lận thật?</UserBubble></div>
              <Pop at={s(b, 2, 3)} style={{ position: "relative", marginTop: 22, display: "inline-block", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "18px 26px" }}>
                <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Tỷ lệ đơn gian lận · 12 tháng</div>
                <div style={{ font: `800 80px ${DISPLAY}` }}>0,8%</div>
                <div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>1.204 / 150.512 đơn</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2, 3)} style={{ left: 310, top: 720, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 360, top: 200, width: 1200 }}>
          <AppWindow title="Metrics · Two-Metric Formula" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 32px ${FONT}` }}>Tỷ lệ đơn gian lận</div>
              <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20 }}>
                <Tag color={C.ink} bg="#FEF2F2" size={28}>A · đơn gian lận xác nhận</Tag><span style={{ font: `800 40px ${FONT}` }}>÷</span><Tag color={C.ink} bg={C.bg2} size={28}>B · tổng đơn</Tag>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}><Tag color={C.ink3} bg={C.bg2} size={22}>Ratio · A ÷ B</Tag><Tag color={C.ink3} bg={C.bg2} size={22}>percent</Tag><Tag color={C.ink3} bg={C.bg2} size={22}>NULLIF chống chia 0</Tag></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 30 }}>
          {[SKY, AMBER, EMERALD].map((c, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}><Person size={80} shirt={c} mood="neutral" /><Tag color={C.ink} bg={C.bg2} size={26}>0,8%</Tag></div>)}
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={260} size={50}>Công cụ <Strike at={s(b, 5, 1)}>quyết hộ</Strike></Big>
        <Big at={s(b, 6)} top={400} size={56}>đưa con số nền ra nhanh → <Acc>kịp ngờ vực</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Mental model ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 200, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>“chính xác X%”</Tag></Pop>
        <Big at={w(b, 1, "hỏi")} top={300} size={60}>“Thứ tôi tìm vốn <Acc>hiếm cỡ nào</Acc>?”</Big>
        <Mid at={s(b, 2)} top={480} size={38}>Hiếm → chờ đợi <Acc c={AMBER}>nhiều báo động giả</Acc></Mid>
        <Mid at={s(b, 3)} top={580} size={38}>Đừng để <b>một tín hiệu lẻ</b> điều khiển tay bạn</Mid>
      </Phase>
      <Phase from={s(b, 4)}>
        <OutroCard at={s(b, 4)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tỉ lệ nền" },
  "02": { S: B02, tag: "Đếm 1.000 đơn" },
  "03": { S: B03, tag: "Nhiều lốt" },
  "04": { S: B04, tag: "Câu hỏi phản xạ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BASERATE = LV.total;
export const LongBaseRate = LV.Video;
