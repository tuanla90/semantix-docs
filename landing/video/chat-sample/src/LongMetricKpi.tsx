import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip, useSpring, fadeUp, UserBubble } from "./kit";
import { lerp, Word } from "./ScenesV3";
import { BRAND } from "./brand";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Center, Num, Badge, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import TJ from "../../videos/metric-dimension-kpi/timings.json";
import BJ from "../../videos/metric-dimension-kpi/beats.json";
import EST05b from "./est/metric-dimension-kpi-05b.json";

/* BẢN DÀI "Metric, Dimension, KPI" (slug metric-dimension-kpi), dựng theo voice thật.
   Kiến thức (00–05, 06) mang dấu kênh; sản phẩm chỉ ở beat 05b (lời mới, chưa thu voice → timings ước lượng).
   Con số theo lời thoại: 4,2 / 3,8 tỷ, mục tiêu 4 tỷ, đạt 95%. Số khác là minh hoạ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "metric-dimension-kpi", [{ est: EST05b as Est, after: "05" }]);

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Bubble: React.FC<{ at: number; style: React.CSSProperties; color?: string; children: React.ReactNode }> = ({ at, style, color = C.line, children }) => (
  <Pop at={at} style={style}>
    <span style={{ display: "inline-block", font: `600 30px/1.3 ${FONT}`, background: "#fff", border: `2px solid ${color}`, borderRadius: 22, padding: "14px 22px", boxShadow: "0 8px 24px -10px rgba(0,0,0,.2)", maxWidth: 520 }}>{children}</span>
  </Pop>
);

/* ---------- 00. Phòng họp ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Center top={300}><Tag color={C.ink2} bg={C.bg2} size={32}>Sáng thứ Hai · phòng họp</Tag></Center>
        <Big at={6} top={400} size={84}>Phòng họp căng như dây đàn</Big>
      </Phase>
      <Phase from={s(b, 2)}>
        <Title at={s(b, 2)} top={130} size={60}>“Chốt lại, doanh thu tháng này <Acc>bao nhiêu?</Acc>”</Title>
        <Num at={s(b, 4)} team="Trưởng phòng Sales" color={SKY} v={4.2} note="“Dạ, bốn phẩy hai tỷ”" style={{ left: 300, top: 320, width: 560 }} big={96} />
        <Num at={s(b, 6)} team="Kế toán trưởng" color={EMERALD} v={3.8} note="“Có ba phẩy tám thôi”" style={{ left: 1060, top: 320, width: 560 }} big={96} />
        <Pop at={s(b, 7, 2.5)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Cùng công ty · cùng tháng · lệch gần nửa tỷ</Tag></Pop>
        {f < s(b, 10) ? <Badge at={s(b, 9)} style={{ left: 870, top: 250 }}>Ai tính sai?</Badge> : <Badge ok at={s(b, 10)} style={{ left: 820, top: 250 }}>✓ Chẳng ai tính sai</Badge>}
      </Phase>
    </>
  );
};

/* ---------- 01. Ba từ ---------- */
const Col: React.FC<{ at: number; left: number; name: string; desc: string; children: React.ReactNode }> = ({ at, left, name, desc, children }) => (
  <Pop at={at} style={{ left, top: 300, width: 520 }}>
    <Card style={{ padding: 34, height: 520 }}>
      <div style={{ font: `800 46px ${DISPLAY}`, color: C.acc, letterSpacing: "-.02em" }}>{name}</div>
      <div style={{ font: `500 28px/1.35 ${FONT}`, color: C.ink2, margin: "10px 0 26px" }}>{desc}</div>
      {children}
    </Card>
  </Pop>
);
const MiniBars: React.FC<{ at: number; labels: string[]; vals: number[]; target?: number; targetAt?: number }> = ({ at, labels, vals, target, targetAt }) => {
  const f = useCurrentFrame();
  const max = Math.max(...vals, target ?? 0) * 1.15;
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 14, height: 220, borderBottom: `2px solid ${C.line}` }}>
      {vals.map((v, i) => {
        const g = lerp(f, at + i * 4, at + i * 4 + 12, 0, 1);
        return (
          <div key={i} style={{ flex: 1, height: `${(v / max) * 100 * g}%`, background: i === 0 ? C.acc : "#E9E3F3", borderRadius: "8px 8px 0 0", position: "relative" }}>
            <span style={{ position: "absolute", bottom: -34, left: -10, right: -10, textAlign: "center", font: `500 18px ${FONT}`, color: C.ink3 }}>{labels[i]}</span>
          </div>
        );
      })}
      {target !== undefined && <div style={{ position: "absolute", left: 0, right: 0, bottom: `${(target / max) * 100}%`, borderTop: `3px dashed ${C.bad}`, opacity: lerp(f, targetAt ?? at + 14, (targetAt ?? at + 14) + 6, 0, 1) }}><span style={{ position: "absolute", right: 0, top: -30, font: `600 18px ${FONT}`, color: C.bad }}>mục tiêu</span></div>}
    </div>
  );
};
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Title top={140} size={56}>Lệch nhau gần như <Acc>không bao giờ</Acc> vì cộng sai</Title>
        <Pop at={s(b, 1)} style={{ left: 330, top: 380, width: 480 }}><Card style={{ padding: 34, textAlign: "center", font: `600 34px ${FONT}` }}>Tiền chốt đơn</Card></Pop>
        <Pop at={s(b, 1, 1.0)} style={{ left: 1110, top: 380, width: 480 }}><Card style={{ padding: 34, textAlign: "center", font: `600 34px ${FONT}` }}>Tiền về tài khoản</Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 580, textAlign: "center" }}><Tag size={40}>cùng gọi là “doanh thu”</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 200, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Gỡ được nó chỉ cần hiểu rõ ba từ</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 340, display: "flex", justifyContent: "center", gap: 80, font: `800 110px ${DISPLAY}`, letterSpacing: "-.03em" }}>
          <Pop at={w(b, 4, "metric")} style={{ position: "relative", color: C.acc }}>Metric</Pop>
          <Pop at={w(b, 4, "dimension")} style={{ position: "relative", color: C.acc }}>Dimension</Pop>
          <Pop at={w(b, 4, "kpi")} style={{ position: "relative", color: C.acc }}>KPI</Pop>
        </div>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 600, textAlign: "center", font: `500 36px ${FONT}`, color: C.ink2 }}>Sai lầm thường đến từ việc không làm rõ ba từ này</Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Col at={s(b, 6)} left={130} name="Metric" desc="Con số bạn đo được">
          <div style={{ font: `800 96px ${FONT}`, letterSpacing: "-.03em", marginTop: 40 }}>3,8 tỷ</div>
          <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>doanh thu</div>
        </Col>
        <Col at={s(b, 7)} left={700} name="Dimension" desc="Cái trục để cắt hoặc lọc con số">
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            {[["thời", "Thời gian"], ["kênh", "Kênh bán"], ["vùng", "Vùng miền"]].map(([k, t]) => (
              <Pop key={k} at={w(b, 7, k)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={22}>{t}</Tag></Pop>
            ))}
          </div>
          <MiniBars at={w(b, 7, "kênh")} labels={["TikTok", "Shopee", "Web", "Cửa hàng"]} vals={[1.4, 1.1, 0.7, 0.6]} />
        </Col>
        <Col at={s(b, 8)} left={1270} name="KPI" desc="Chính con số đó, gắn thêm một cái đích">
          <div style={{ font: `800 72px ${FONT}`, letterSpacing: "-.03em", marginTop: 30 }}>3,8 <span style={{ color: C.ink3, fontWeight: 600, fontSize: 44 }}>/ 4 tỷ</span></div>
          <Pop at={w(b, 8, "đích")} style={{ position: "relative", marginTop: 24 }}>
            <div style={{ height: 22, background: C.bg2, borderRadius: 99, overflow: "hidden" }}><div style={{ width: "95%", height: "100%", background: C.acc }} /></div>
            <div style={{ font: `600 26px ${FONT}`, color: C.accInk, marginTop: 10 }}>đạt 95%</div>
          </Pop>
        </Col>
      </Phase>
    </>
  );
};

/* ---------- 02. Metric: mỗi người một phách ---------- */
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 130, textAlign: "center" }}><Tag size={30}>Metric</Tag></Pop>
        <Title at={4} top={210} size={60}>Thứ bạn <Acc>đong đếm được</Acc> thành số</Title>
        <Center top={400}>
          {[["doanh", "Doanh thu"], ["số", "Số đơn hàng"], ["lượng", "Lượng khách mới"]].map(([k, t]) => (
            <Pop key={k} at={w(b, 1, k)} style={{ position: "relative" }}><Card style={{ padding: "26px 36px", font: `700 38px ${FONT}` }}>{t}</Card></Pop>
          ))}
        </Center>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 580, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Hỏi “bao nhiêu” → phải ra ngay một con số</Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 680, textAlign: "center", font: `600 38px ${FONT}` }}>Nghe thì dễ, đúng không?</Pop>
        <Badge at={s(b, 4)} style={{ left: 1260, top: 676 }}>Không đơn giản vậy</Badge>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 10) - 2}>
        <Title at={s(b, 5)} top={130} size={54}>Hỏi năm người: “doanh thu tính thế nào?”</Title>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `500 34px ${FONT}`, color: C.ink2 }}>Mỗi người một phách</Pop>
        <Bubble at={s(b, 7)} color={SKY} style={{ left: 180, top: 340 }}>Chốt đơn xong là tính</Bubble>
        <Bubble at={s(b, 8)} color={EMERALD} style={{ left: 1050, top: 330 }}>Tiền về tài khoản mới tính chứ!</Bubble>
        <Bubble at={w(b, 9, "trừ")} color={AMBER} style={{ left: 420, top: 520 }}>Có trừ đơn hoàn không?</Bubble>
        <Bubble at={w(b, 9, "cộng")} color={ROSE} style={{ left: 1000, top: 560 }}>Có cộng tiền ship không?</Bubble>
      </Phase>
      <Phase from={s(b, 10)}>
        <Pop at={s(b, 10)} style={{ left: 170, top: 200, width: 760 }}>
          <Card style={{ padding: 40 }}>
            <Chip color={SKY}>Doanh thu của Sales</Chip>
            <div style={{ font: `500 30px/1.6 ${FONT}`, color: C.ink2, margin: "20px 0" }}>Tiền chốt đơn<br />+ cộng cả ship<br />+ chưa trừ hoàn</div>
            <div style={{ font: `800 90px ${FONT}`, letterSpacing: "-.03em" }}>4,2 tỷ</div>
          </Card>
        </Pop>
        <Pop at={s(b, 11)} style={{ left: 990, top: 200, width: 760 }}>
          <Card style={{ padding: 40 }}>
            <Chip color={EMERALD}>Doanh thu của kế toán</Chip>
            <div style={{ font: `500 30px/1.6 ${FONT}`, color: C.ink2, margin: "20px 0" }}>Tiền thực tế về tài khoản<br />“ting ting”<br />&nbsp;</div>
            <div style={{ font: `800 90px ${FONT}`, letterSpacing: "-.03em" }}>3,8 tỷ</div>
          </Card>
        </Pop>
        <Badge ok at={s(b, 12)} style={{ left: 780, top: 170 }}>✓ Không file nào sai</Badge>
        <Pop at={s(b, 13)} style={{ left: 0, right: 0, top: 760, textAlign: "center", font: `600 40px ${FONT}` }}>Hai thứ khác nhau, <Acc>chung một cái tên</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Dimension thời gian: một đơn, ba tháng ---------- */
const Month: React.FC<{ x: number; t: string }> = ({ x, t }) => (
  <div style={{ position: "absolute", left: x - 90, top: 560, width: 180, textAlign: "center", font: `700 34px ${FONT}`, color: C.ink2 }}>{t}</div>
);
const Pin: React.FC<{ at: number; x: number; row: number; who: string; by: string; color: string }> = ({ at, x, row, who, by, color }) => (
  <Pop at={at} style={{ left: x - 160, top: 545 - 120 - 70 - 10 + row * 0, width: 320 }} dist={-30}>
    <div style={{ textAlign: "center" }}>
      <Card style={{ padding: "18px 20px", height: 120, boxSizing: "border-box" }}>
        <Chip color={color}>{who}</Chip>
        <div style={{ font: `600 24px/1.25 ${FONT}`, marginTop: 8 }}>theo {by}</div>
      </Card>
      <div style={{ width: 4, height: 70, background: color, margin: "0 auto" }} />
      <div style={{ width: 26, height: 26, borderRadius: 99, background: color, margin: "-3px auto 0" }} />
    </div>
  </Pop>
);
const B03: React.FC = () => {
  const b = "03";
  const X = [560, 960, 1360];
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={36}>✓ Chốt được 3,8 tỷ</Tag></Pop>
        <Big at={s(b, 1)} top={380} size={70}>Tưởng xong chuyện rồi?</Big>
        <Big at={s(b, 2)} top={490} size={90} color={C.bad}>Chưa đâu.</Big>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Đây mới là cái bẫy tinh vi</Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 9) - 2}>
        <Title at={s(b, 4)} top={120} size={52}>Cùng một đơn hàng, ghi vào <Acc>tháng nào?</Acc></Title>
        <Pop at={s(b, 4, 0.6)} style={{ left: 760, top: 200, width: 400, textAlign: "center" }}><Tag color={C.ink} bg="#fff" size={30}>📦 Đơn #1024 · định nghĩa giống hệt</Tag></Pop>
        <div style={{ position: "absolute", left: 360, width: 1200, top: 545, borderTop: `3px solid ${C.line}`, opacity: lerp(f, s(b, 4), s(b, 4) + 10, 0, 1) }} />
        {["Tháng 5", "Tháng 6", "Tháng 7"].map((t, i) => <Month key={t} x={X[i]} t={t} />)}
        <Pin at={s(b, 5)} x={X[0]} row={0} who="Kinh doanh" by="ngày chốt đơn" color={SKY} />
        <Pin at={s(b, 6)} x={X[1]} row={0} who="Kế toán" by="ngày khách trả tiền" color={EMERALD} />
        <Pin at={s(b, 7)} x={X[2]} row={0} who="Vận hành" by="ngày giao xong" color={AMBER} />
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>Một đơn · ba phòng · ba tháng</Tag></Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Cái cột ngày bạn chọn để tính</Pop>
        <Big at={w(b, 9, "dimension")} top={250} size={100} color={C.acc}>= Dimension thời gian</Big>
        <Center top={470}>
          {[["ngày", "Ngày chốt đơn", SKY], ["thu", "Ngày thu tiền", EMERALD], ["giao", "Ngày giao hàng", AMBER]].map(([k, t, c]) => (
            <Pop key={k} at={w(b, 10, k)} style={{ position: "relative" }}><Card style={{ padding: "22px 30px", display: "flex", gap: 12, alignItems: "center", font: `600 32px ${FONT}` }}><span style={{ width: 14, height: 14, borderRadius: 99, background: c }} />{t}</Card></Pop>
          ))}
        </Center>
        <Pop at={s(b, 11, 2)} style={{ left: 0, right: 0, top: 680, textAlign: "center", font: `600 38px ${FONT}` }}>Mỗi phòng neo một trục → doanh thu cả tháng <Acc>âm thầm đổi theo</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. KPI: phải có cái đích ---------- */
const Tiles: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 10, width: 1300 }}>
      {Array.from({ length: 36 }).map((_, i) => {
        const k = lerp(f, at + i * 0.8, at + i * 0.8 + 6, 0, 1);
        const red = (i * 7) % 3 === 0;
        return (
          <div key={i} style={{ height: 62, borderRadius: 10, background: red ? "#FEE2E2" : "#DCFCE7", border: `1px solid ${red ? "#FECACA" : "#BBF7D0"}`, opacity: k, transform: `scale(${0.8 + 0.2 * k})`, display: "grid", placeItems: "center", font: `700 18px ${FONT}`, color: red ? C.bad : C.ok }}>KPI</div>
        );
      })}
    </div>
  );
};
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const prog = lerp(f, w(b, 5, "giờ"), w(b, 5, "giờ") + 20, 0, 0.95);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Big at={0} top={250} size={140} color={C.acc}>KPI</Big>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 460, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Chỗ nhiều công ty hay tự lừa mình</Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 560, textAlign: "center", font: `600 40px ${FONT}` }}><Strike at={w(b, 2, "không")}>Số nào đo được cũng gọi là KPI</Strike></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 7) - 2}>
        <Pop at={s(b, 3)} style={{ left: 560, top: 200, width: 800 }}>
          <Card style={{ padding: 46 }}>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>Doanh thu tháng này</div>
            <div style={{ font: `800 110px ${FONT}`, letterSpacing: "-.03em" }}>3,8 tỷ</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginBottom: 20 }}>{f < s(b, 4) ? "metric trần trụi · tốt hay tệ?" : "KPI · có thước đo"}</div>
            <Pop at={w(b, 5, "mục")} style={{ position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: C.ink2, marginBottom: 10 }}><span>Mục tiêu</span><span>4 tỷ</span></div>
              <div style={{ height: 28, background: C.bg2, borderRadius: 99, overflow: "hidden" }}><div style={{ width: `${prog * 100}%`, height: "100%", background: C.acc }} /></div>
              <div style={{ font: `800 44px ${FONT}`, color: C.accInk, marginTop: 14 }}>{Math.round(prog * 100)}%</div>
            </Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag size={32}>Có thước để biết đang tốt hay tệ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Pop at={s(b, 7)} style={{ left: 310, top: 170 }}><Tiles at={s(b, 7) + 6} /></Pop>
        <Pop at={s(b, 7, 3.5)} style={{ left: 0, right: 0, top: 580, textAlign: "center", font: `600 38px ${FONT}`, color: C.ink2 }}>Ba bốn chục số xanh đỏ, gọi tất cả là KPI?</Pop>
        <Big at={s(b, 8)} top={680} size={52} color={C.acc}>Cái gì cũng then chốt thì chẳng có gì then chốt.</Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Soi lại phòng họp bằng ba từ ---------- */
const Row: React.FC<{ at: number; k: string; v: string; top: number }> = ({ at, k, v, top }) => (
  <Pop at={at} style={{ left: 260, top, width: 1400 }}>
    <Card style={{ padding: "26px 36px", display: "flex", alignItems: "center", gap: 30 }}>
      <span style={{ width: 260, font: `800 40px ${DISPLAY}`, color: C.acc }}>{k}</span>
      <span style={{ font: `500 32px/1.35 ${FONT}`, color: C.ink }}>{v}</span>
      <span style={{ marginLeft: "auto", font: `700 26px ${FONT}`, color: C.bad }}>✕</span>
    </Card>
  </Pop>
);
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Title at={0} top={120} size={52}>Soi phòng họp sáng thứ Hai bằng <Acc>ba từ</Acc></Title>
        <Row at={s(b, 1)} k="Metric" v="Chưa ai thống nhất: gồm ship hay không?" top={270} />
        <Row at={s(b, 2)} k="Dimension" v="Mỗi phòng neo một cột ngày khác nhau" top={420} />
        <Row at={s(b, 3)} k="KPI" v="Chưa ai chốt mục tiêu: tốt hay tệ?" top={570} />
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 740, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>= mười lăm phút cãi vã</Tag></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Đáng ra chỉ cần hỏi đúng một câu:</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", font: `800 76px/1.35 ${DISPLAY}`, letterSpacing: "-.02em" }}>
          <Pop at={w(b, 6, "metric")} style={{ position: "relative" }}><Acc>Metric</Acc> nào?</Pop>
          <Pop at={w(b, 6, "dimension")} style={{ position: "relative" }}>Cắt theo <Acc>Dimension</Acc> nào?</Pop>
          <Pop at={w(b, 6, "kpi")} style={{ position: "relative" }}>So với <Acc>KPI</Acc> nào?</Pop>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 05b. Ở Semanio (lời mới, chưa thu voice) ---------- */
const Field: React.FC<{ at: number; k: string; v: string }> = ({ at, k, v }) => {
  const p = useSpring(at);
  return (
    <div style={{ display: "flex", gap: 24, padding: "16px 0", borderTop: `1px solid ${C.line}`, font: `400 28px/1.35 ${FONT}`, ...fadeUp(p, 12) }}>
      <span style={{ width: 230, flex: "none", color: C.ink3, fontWeight: 500 }}>{k}</span><span>{v}</span>
    </div>
  );
};
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "khai")} style={{ position: "relative" }}><Tag size={36}>Khai báo ba từ một lần, cho cả công ty</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 160, width: 1000 }}>
          <AppWindow title="Metric">
            <div style={{ padding: "22px 40px 26px" }}>
              <div style={{ font: `700 40px ${FONT}`, color: C.accInk, marginBottom: 10 }}>◆ Doanh thu</div>
              <Field at={w(b, 1, "tên")} k="Tên" v="Doanh thu" />
              <Field at={w(b, 1, "công")} k="Công thức" v="SUM(tiền thu)" />
              <Field at={w(b, 1, "điều")} k="Điều kiện lọc" v="Đơn đã thu tiền, đã trừ hoàn" />
              <Field at={w(b, 1, "ghi")} k="Ghi chú" v="Tính theo ngày thu tiền" />
              <Field at={s(b, 2)} k="Tên gọi khác" v="doanh số · tiền thu" />
            </div>
          </AppWindow>
        </Pop>
        <Bubble at={w(b, 2, "doanh")} color={SKY} style={{ left: 1300, top: 380 }}>“doanh số tháng 6?”</Bubble>
        <Bubble at={w(b, 2, "tiền")} color={EMERALD} style={{ left: 1300, top: 500 }}>“tiền thu tháng 6?”</Bubble>
        <Pop at={w(b, 2, "hiểu")} style={{ left: 1300, top: 640, width: 460 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>→ cùng metric Doanh thu</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 150, top: 170, width: 780 }}>
          <AppWindow title="Chat">
            <div style={{ padding: "26px 34px", display: "flex", flexDirection: "column", gap: 18 }}>
              <UserBubble delay={s(b, 3) + 4}>Doanh thu tháng 6?</UserBubble>
              <div style={{ font: `500 30px ${FONT}` }}>Doanh thu tháng 6 là <b>3,8 tỷ</b>.</div>
              <div><Tag size={22}>◆ Định nghĩa đã dùng: Doanh thu</Tag></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "dashboard")} style={{ left: 990, top: 170, width: 780 }}>
          <AppWindow title="Dashboard">
            <div style={{ padding: "26px 34px 50px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <span style={{ font: `700 30px ${FONT}` }}>Doanh thu theo tháng</span><Tag size={20}>◆ Doanh thu</Tag>
              </div>
              <MiniBars at={w(b, 3, "dashboard") + 6} labels={["T3", "T4", "T5", "T6"]} vals={[3.1, 3.4, 3.6, 3.8]} target={4} targetAt={w(b, 4, "mục")} />
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "chung")} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={32}>Chat hay dashboard · chung một định nghĩa</Tag></Pop>
        <Pop at={w(b, 4, "mục")} style={{ left: 0, right: 0, top: 730, textAlign: "center", font: `600 34px ${FONT}` }}>KPI: <Acc>đường mục tiêu 4 tỷ</Acc> ngay trên biểu đồ · đạt 95%</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={30}>Sáng thứ Hai</Tag></Pop>
        <Num at={w(b, 5, "sales")} team="Sales" color={SKY} v={3.8} style={{ left: 380, top: 290, width: 520 }} big={100} />
        <Num at={w(b, 5, "kế")} team="Kế toán" color={EMERALD} v={3.8} style={{ left: 1020, top: 290, width: 520 }} big={100} />
        <Pop at={w(b, 5, "cùng")} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={36}>✓ Cùng một con số</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 06. Câu hỏi mang về + outro ---------- */
const B06: React.FC = () => {
  const b = "06";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `600 44px ${FONT}`, color: C.ink2 }}>Hai báo cáo lệch nhau? Đừng vội <Strike at={s(b, 0, 2.0)}>tìm lỗi cộng trừ</Strike></Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 280, textAlign: "center", font: `500 36px ${FONT}`, color: C.ink3 }}>Hỏi trước:</Pop>
        <div style={{ position: "absolute", left: 640, top: 360, font: `700 52px/1.6 ${FONT}` }}>
          {[["metric", "Metric nào?"], ["dimension", "Dimension nào?"], ["kpi", "KPI nào?"]].map(([k, t]) => (
            <Pop key={k} at={w(b, 2, k)} style={{ position: "relative" }}><span style={{ color: C.ok }}>☑</span> {t}</Pop>
          ))}
        </div>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}><Tag size={34}>9/10 lần, sai số tan biến khi gọi đúng tên</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Pop at={s(b, 4)} style={{ left: 360, top: 250, width: 1200 }}>
          <Card style={{ padding: 50 }}>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink3, marginBottom: 14 }}>💬 Hỏi thật</div>
            <div style={{ font: `700 52px/1.3 ${DISPLAY}`, letterSpacing: "-.02em" }}>Ở công ty bạn, Sales với kế toán có hay cãi nhau vì con số doanh thu không?</div>
            <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 26 }}><Tag size={30}>Kể mình nghe ở phần bình luận nhé</Tag></Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <OutroCard at={s(b, 6)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00, tag: "Số liệu minh hoạ" },
  "01": { S: B01, tag: "Metric · Dimension · KPI" },
  "02": { S: B02, tag: "Metric" },
  "03": { S: B03, tag: "Dimension" },
  "04": { S: B04, tag: "KPI" },
  "05": { S: B05 },
  "05b": { S: B05b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_METRIC = LV.total;
export const LongMetricKpi = LV.Video;
void SLATE; void BRAND;
