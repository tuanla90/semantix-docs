import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Arrow,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Baby } from "./illus";
import TJ from "../../videos/tu-cong-cu-den-tu-duy/timings.json";
import BJ from "../../videos/tu-cong-cu-den-tu-duy/beats.json";

/* BẢN DÀI "Từ công cụ đến tư duy" (slug tu-cong-cu-den-tu-duy): video mở lại kênh, dựng theo voice thật.
   Sản phẩm chỉ chạm ở beat 04 câu 6 (voice có sẵn, còn đọc "Semantix": cần re-voice; phụ đề đã sửa). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "tu-cong-cu-den-tu-duy");
const MONO = "'DejaVu Sans Mono', monospace";

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Reason: React.FC<{ at: number; n: number; label: string }> = ({ at, n, label }) => (
  <Pop at={at} style={{ left: 160, top: 150, display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ width: 64, height: 64, borderRadius: 99, background: C.acc, color: "#fff", font: `800 34px ${FONT}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
    <div style={{ font: `700 36px ${FONT}` }}>{label}</div>
  </Pop>
);

/* ---------- 00. Hơn một năm im lặng ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Mid at={0} top={180} size={40} color={C.ink2}>Mình vừa mở lại kênh.</Mid>
        <Pop at={s(b, 1)} style={{ left: 560, top: 280, width: 800 }}>
          <Card style={{ padding: 30, display: "flex", gap: 26, alignItems: "center" }}>
            <div style={{ width: 240, height: 135, borderRadius: 10, background: "#E7E5E4", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="play" size={110} color={C.ink2} /></div>
            <div><div style={{ font: `700 30px ${FONT}` }}>Video gần nhất</div><Pop at={s(b, 2)} style={{ position: "relative", font: `600 28px ${FONT}`, color: C.bad, marginTop: 8 }}>đăng hơn một năm trước</Pop></div>
          </Card>
        </Pop>
        <Big at={s(b, 3)} top={500} size={70}>Hơn một năm.</Big>
        <Mid at={s(b, 4)} top={610} size={36} color={C.ink3}>Không một video mới nào.</Mid>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 6)} style={{ left: 560, top: 220, width: 800 }}><Card style={{ padding: "26px 32px", font: `600 38px ${FONT}` }}>💬 “Anh ơi, anh bỏ kênh rồi à?”</Card></Pop>
        <Mid at={s(b, 7)} top={400} size={42}>Mình nợ các bạn <Acc>một câu trả lời thật</Acc>.</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 530, display: "flex", justifyContent: "center", gap: 30 }}>
          {[1, 2, 3].map((n, i) => <Pop key={n} at={s(b, 9, i * 0.25)} style={{ position: "relative" }}><div style={{ width: 110, height: 110, borderRadius: 99, background: C.acc, color: "#fff", font: `800 56px ${FONT}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div></Pop>)}
        </div>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 670, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink2 }}>ba lý do</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Lý do 1: em bé ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const posts = Math.floor(lerp(f, s(b, 5), s(b, 7, 3), 0, 12));
  return (
    <>
      <Reason at={0} n={1} label="Đời thường thôi" />
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 240, display: "flex", justifyContent: "center" }}><Baby size={250} at={s(b, 1)} /></Pop>
        <Mid at={s(b, 1)} top={480} size={40}>Nhà mình đón thêm một em bé</Mid>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 580, display: "flex", justifyContent: "center", gap: 20 }}>
          <Tag color={C.ink} bg={C.bg2} size={30}>🎙 Nói to, thu âm</Tag><Tag color={C.ink} bg={C.bg2} size={30}>😴 Bé giật mình dậy</Tag>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag size={32}>🎥 Đành gác máy quay</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={240} size={40}>Nhưng mình <Acc>không biến mất</Acc>.</Mid>
        <Pop at={s(b, 5)} style={{ left: 360, top: 340, width: 1200 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14 }}>
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} style={{ height: 120, borderRadius: 12, background: "#fff", border: `1px solid ${C.line}`, padding: 14, opacity: i < posts ? 1 : 0.12 }}>
                <div style={{ height: 14, width: "80%", background: C.ink2, borderRadius: 4 }} />
                <div style={{ height: 10, width: "95%", background: C.line, borderRadius: 4, marginTop: 14 }} />
                <div style={{ height: 10, width: "70%", background: C.line, borderRadius: 4, marginTop: 8 }} />
              </div>
            ))}
          </div>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 360, top: 640, font: `600 30px ${FONT}`, color: C.ink2 }}>✍ Chuyển qua viết blog, lặng lẽ, bài này đến bài khác</Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag size={32}>Kho blog = cái nền cho mọi thứ sắp kể</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Lý do 2: làn sóng AI ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const items = ["mô hình mới", "agent", "trợ lý code", "RAG", "MCP", "tool mới", "bản cập nhật", "API mới"];
  return (
    <>
      <Reason at={0} n={2} label="Làn sóng AI" />
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, right: 160, top: 280, height: 260, overflow: "hidden", maskImage: "linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 18, transform: `translateX(${-(f - s(b, 1)) * 5}px)` }}>
            {[...items, ...items, ...items, ...items, ...items].map((t, i) => <div key={i} style={{ flexShrink: 0, padding: "18px 26px", borderRadius: 14, background: [SKY, EMERALD, AMBER, ROSE][i % 4] + "22", border: `2px solid ${[SKY, EMERALD, AMBER, ROSE][i % 4]}`, font: `700 30px ${FONT}`, marginTop: (i % 3) * 70 }}>{t}</div>)}
          </div>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 580, textAlign: "center", font: `600 34px ${FONT}` }}>Chưa ngừng cập nhật · nhưng <span style={{ color: C.bad }}>không tài nào theo kịp</span></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 660, display: "flex", justifyContent: "center", gap: 20 }}>
          <Tag color={C.ink} bg={C.bg2} size={30}>🧪 Thử tận tay</Tag>
          <Pop at={s(b, 4)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>🧠 Tiêu hoá thành cái của mình</Tag></Pop>
          <Pop at={s(b, 5)} style={{ position: "relative" }}><Tag color="#fff" bg={C.bad} size={30}>⏳ Ngốn thời gian</Tag></Pop>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Big at={s(b, 6)} top={300} size={58}>Thà <Acc>chậm lên video</Acc>,</Big>
        <Big at={w(b, 6, "còn")} top={400} size={52}>còn hơn nói về thứ mình <Acc c={C.bad}>chưa thử tới nơi</Acc>.</Big>
      </Phase>
    </>
  );
};

/* ---------- 03. Lý do 3: AI viết SQL ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const sql = "SELECT kenh, SUM(doanh_thu) FROM don_hang GROUP BY kenh;";
  const n = Math.floor(lerp(f, s(b, 2), s(b, 2) + 25, 0, sql.length));
  return (
    <>
      <Reason at={0} n={3} label="Cái khiến mình trăn trở nhất" />
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 290, width: 1400 }}>
          <div style={{ background: "#1C1917", color: "#E7E5E4", borderRadius: 14, padding: "28px 34px", font: `500 32px ${MONO}`, minHeight: 60 }}>{sql.slice(0, n)}<span style={{ opacity: f % 20 < 10 ? 1 : 0 }}>▌</span></div>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 260, top: 420 }}><Tag color={C.ink} bg="#FEF9C3" size={32}>⚡ Nhoay nhoáy</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 260, top: 520, width: 1400 }}>
          <div style={{ display: "flex", gap: 30 }}>
            <Card style={{ padding: 26, flex: 1, textAlign: "center" }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Mình</div><div style={{ font: `700 40px ${FONT}` }}>☕ cả buổi</div></Card>
            <Card style={{ padding: 26, flex: 1, textAlign: "center", borderColor: C.acc, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>AI</div><div style={{ font: `700 40px ${FONT}`, color: C.acc }}>⏱ vài giây</div></Card>
          </div>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={260} size={40} color={C.ink2}>Mình ngồi tự hỏi: dân phân tích dữ liệu, dân BI như mình…</Mid>
        <Big at={s(b, 6)} top={360} size={86}>…còn <Acc>chỗ đứng</Acc> không?</Big>
        <Mid at={s(b, 7)} top={540} size={36} color={C.ink3}>Bí câu đó một thời gian dài · bí tới mức chẳng biết quay lại nói gì</Mid>
      </Phase>
    </>
  );
};

/* ---------- 04. Ngữ cảnh + Semanio chạm nhẹ ---------- */
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={220} size={40} color={C.ink2}>Cho tới khi chạm vào một thứ AI không tự làm được</Mid>
        <Big at={s(b, 1)} top={330} size={120} color={C.acc}>ngữ cảnh</Big>
        <Mid at={s(b, 2)} top={510} size={38}>Bối cảnh nghiệp vụ <b>của riêng bạn</b></Mid>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 200, top: 220, width: 700 }}><Card style={{ padding: 30 }}><div style={{ font: `700 34px ${FONT}`, color: C.ok }}>✓ AI viết được câu query</div></Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 1000, top: 220, width: 720 }}>
          <Card style={{ padding: 30, borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `700 34px ${FONT}`, color: C.bad }}>✕ Nhưng không biết doanh thu công ty bạn:</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
              {[["ship", "gồm ship hay chưa?"], ["chốt", "chốt đơn hay đã thu tiền?"]].map(([k, t]) => <Pop key={k} at={w(b, 4, k)} style={{ position: "relative" }}><Tag color={C.ink} bg="#FEF9C3" size={30}>{t}</Tag></Pop>)}
            </div>
          </Card>
        </Pop>
        <Big at={s(b, 5)} top={560} size={56}>Chỉ <Acc>người hiểu nghề</Acc> mới cấp được.</Big>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        <Mid at={s(b, 6)} top={200} size={36} color={C.ink2}>Nung nấu suốt loạt bài blog, rồi thành ý tưởng cho thứ mình đang xây</Mid>
        <Pop at={w(b, 6, "ý")} style={{ left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", font: `800 110px ${DISPLAY}` }}><ProductLogo size={100} /></Pop>
        <Pop at={w(b, 6, "ý") + 20} style={{ left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 20 }}>
          {[["◆ Định nghĩa chỉ số", C.acc], ["▦ Bảng, cột có thật", SKY], ["💬 Hỏi bằng tiếng Việt", EMERALD]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={30}>{t}</Tag>)}
        </Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={300} size={42} color={C.ink2}>Hiểu ra điều đó, mình biết:</Mid>
        <Big at={s(b, 8)} top={400} size={84}>Kênh này phải <Acc>đổi hướng</Acc>.</Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Từ công cụ sang tư duy ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} style={{ left: 300, top: 200, width: 520 }}><Card style={{ padding: 30, textAlign: "center" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Từ</div><div style={{ font: `800 50px ${DISPLAY}`, marginTop: 6 }}><Icon name="tools" size={64} style={{ verticalAlign: "middle", marginRight: 10 }} color={SKY} />Công cụ</div></Card></Pop>
        <Arrow at={s(b, 1)} x={860} y={280} w={200} color={C.acc} />
        <Pop at={s(b, 1)} style={{ left: 1100, top: 200, width: 520 }}><Card style={{ padding: 30, textAlign: "center", borderColor: C.acc, borderWidth: 2, borderStyle: "solid", background: "#FBF8FF" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Sang</div><div style={{ font: `800 50px ${DISPLAY}`, marginTop: 6, color: C.acc }}><Icon name="brain" size={64} style={{ verticalAlign: "middle", marginRight: 10 }} color={C.acc} />Tư duy</div></Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 300, top: 430, width: 520 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>Mẹo Google Sheets cũ: vẫn đúng, đừng bỏ</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 260, right: 260, top: 560 }}>
          <Card style={{ padding: 30, textAlign: "center" }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Nằm trước mọi công cụ</div>
            <Pop at={s(b, 5)} style={{ position: "relative", font: `800 46px ${DISPLAY}`, marginTop: 8 }}>Bạn đang <Acc>đo cái gì</Acc>, trong <Acc>bối cảnh nào</Acc>?</Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 560, top: 230, width: 800 }}><Card style={{ padding: 32, textAlign: "center" }}><div style={{ font: `700 40px ${FONT}` }}>Mỗi tuần · một khái niệm data</div><div style={{ font: `500 30px ${FONT}`, color: C.ink2, marginTop: 10 }}>gọn trong vài phút · chuyện công sở Việt gặp thật</div></Card></Pop>
        <Mid at={s(b, 8)} top={460} size={38} color={C.ink2}>Sợi chỉ đỏ xuyên suốt chỉ có một:</Mid>
        <Big at={s(b, 9)} top={530} size={80} color={C.acc}>👑 Ngữ cảnh là vua.</Big>
      </Phase>
    </>
  );
};

/* ---------- 07. Cảm ơn + outro ---------- */
const B07: React.FC = () => {
  const b = "07";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={220} size={40}>Theo kênh từ thời Google Sheets? <Acc>Cảm ơn bạn đã chờ.</Acc></Mid>
        <Big at={s(b, 1)} top={330} size={80}>Mình quay lại thật rồi. 👋</Big>
        <Mid at={s(b, 2)} top={480} size={36} color={C.ink2}>Mới biết mình? Rất vui được gặp.</Mid>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 460, top: 250, width: 1000 }}>
          <Card style={{ padding: 40 }}>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>💬 Kể mình nghe ở phần bình luận</div>
            <div style={{ font: `700 44px/1.3 ${FONT}`, marginTop: 14 }}>Thời AI này, bạn có đang <span style={{ color: C.bad }}>lo cho nghề data</span> của mình không?</div>
            <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 20 }}><Tag size={28}>Mình đọc hết</Tag></Pop>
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
  "00": { S: B00 },
  "01": { S: B01, tag: "Lý do 1" },
  "02": { S: B02, tag: "Lý do 2" },
  "03": { S: B03, tag: "Lý do 3" },
  "04": { S: B04, brand: (f) => (f >= s("04", 6) && f < s("04", 7) ? "semanio" : "lab") },
  "05": { S: B05 },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TUDUY = LV.total;
export const LongTuDuy = LV.Video;
void Strike;
