import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble, useTyped } from "./kit";
import {
  SKY, EMERALD, AMBER, Phase, Pop, Acc, Tag, Strike, Arrow,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon } from "./illus";
import TJ from "../../videos/ai-viet-sql-nghe-data/timings.json";
import BJ from "../../videos/ai-viet-sql-nghe-data/beats.json";

/* BẢN DÀI "AI viết SQL, nghề data đi đâu" (slug ai-viet-sql-nghe-data), dựng theo voice thật.
   Sản phẩm chỉ chạm nhẹ ở beat 05 câu 0 (voice có sẵn, còn đọc "Semantix": cần re-voice; phụ đề đã sửa).
   Cửa sổ chat phần kiến thức là "AI chung chung". Tiêu đề báo là câu chung, không trích nguồn thật. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "ai-viet-sql-nghe-data");
const MONO = "'DejaVu Sans Mono', monospace";

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Win: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 48px -16px rgba(12,10,9,.2)" }}>
    <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "12px 18px", borderBottom: `1px solid ${C.line}`, background: C.bg2 }}>
      {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 99, background: C.line }} />)}
      <span style={{ font: `500 20px ${FONT}`, color: C.ink3, marginLeft: 10 }}>Một trợ lý AI bất kỳ</span>
    </div>
    <div style={{ padding: 28 }}>{children}</div>
  </div>
);
const Code: React.FC<{ lines: React.ReactNode[] }> = ({ lines }) => (
  <div style={{ background: "#1C1917", color: "#E7E5E4", borderRadius: 12, padding: "20px 26px", font: `500 26px/1.6 ${MONO}` }}>{lines.map((l, i) => <div key={i}>{l}</div>)}</div>
);
const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;
const Typed: React.FC<{ text: string; start: number }> = ({ text, start }) => <>{useTyped(text, start, 40).shown}</>;

/* ---------- 00. AI viết SQL trong vài giây ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 260, top: 160, width: 1000 }}>
          <Win>
            <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble><Typed text="Doanh thu quý vừa rồi theo kênh" start={s(b, 1)} /></UserBubble></div>
            <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 20 }}>
              <Code lines={[<><K>SELECT</K> kenh, SUM(doanh_thu)</>, <><K>FROM</K> don_hang</>, <><K>WHERE</K> ngay <K>BETWEEN</K> <span style={{ color: "#86EFAC" }}>'2026-07-01'</span> <K>AND</K> <span style={{ color: "#86EFAC" }}>'2026-09-30'</span></>, <><K>GROUP BY</K> kenh;</>]} />
            </Pop>
          </Win>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1320, top: 260 }}><Tag size={30}>⏱ Vài giây</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 1320, top: 360, width: 420 }}><Card style={{ padding: 26 }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Ngày xưa</div><div style={{ font: `700 34px ${FONT}`, marginTop: 6 }}>☕ Hì hục cả buổi sáng</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Mid at={s(b, 5)} top={250} size={42} color={C.ink2}>Mình ngồi đực ra một lúc. Rồi tự hỏi:</Mid>
        <Big at={s(b, 7)} top={360} size={76}>Vậy… mình còn ngồi đây <Acc>để làm gì</Acc> nữa?</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Thừa nhận thẳng ---------- */
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={180} size={38} color={C.ink2}>Bạn cũng đang lo đúng câu đó?</Mid>
        {["“AI thay thế Data Analyst tới nơi rồi”", "“Nghề data sắp biến mất?”", "“Không cần biết SQL nữa”"].map((t, i) => (
          <Pop key={t} at={s(b, 1, i * 0.5)} style={{ left: [300, 820, 520][i], top: [300, 380, 500][i], transform: `rotate(${[-2, 2, -1][i]}deg)` }}>
            <Card style={{ padding: "22px 30px", font: `700 34px ${FONT}` }}>📰 {t}</Card>
          </Pop>
        ))}
        <Pop at={s(b, 1)} style={{ left: 300, top: 660, font: `500 22px ${FONT}`, color: C.ink3 }}>tiêu đề minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Mid at={s(b, 3)} top={170} size={40} color={C.ink2}>Mình không né. Thừa nhận thẳng:</Mid>
        <Big at={s(b, 5)} top={250} size={64}>Viết query, <Acc>AI nhanh hơn mình thật</Acc>.</Big>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 20 }}>
          {["Cú pháp", "Hàm", "JOIN bảng"].map((t) => <Tag key={t} color={C.ink} bg={C.bg2} size={34}>{t}</Tag>)}
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 20 }}>
          {["⚡ vài giây", "không kêu mệt", "không đòi nghỉ trưa"].map((t) => <Tag key={t} color={C.ok} bg="#ECFDF5" size={30}>{t}</Tag>)}
        </Pop>
        <Mid at={s(b, 8)} top={630} size={38}>Nếu nghề data chỉ có nhiêu đó… <span style={{ color: C.bad }}>thì lo là phải.</span></Mid>
      </Phase>
    </>
  );
};

/* ---------- 02. Câu khó hơn: AI bịa cột ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const bad = f >= s(b, 5);
  return (
    <>
      <Phase from={0} to={s(b, 8) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 140, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={28}>Nhưng khoan · thử câu khó hơn</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 260, top: 220, width: 1000 }}>
          <Win>
            <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Giá trị vòng đời của khách VIP?</UserBubble></div>
            <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 20 }}>
              <Code lines={[<><K>SELECT</K> AVG(<span style={{ background: bad ? "#7F1D1D" : "transparent", color: bad ? "#FCA5A5" : undefined, padding: "0 4px", borderRadius: 4 }}>customer_lifetime_value</span>)</>, <><K>FROM</K> customers <K>WHERE</K> tier = <span style={{ color: "#86EFAC" }}>'VIP'</span>;</>]} />
            </Pop>
          </Win>
        </Pop>
        <Pop at={w(b, 3, "đẹp")} style={{ left: 1320, top: 360 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>✓ Đẹp long lanh</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 1320, top: 440 }}><Tag color={C.bad} bg="#FEF2F2" size={28}>✕ Cột không hề tồn tại</Tag></Pop>
        <Pop at={s(b, 6)} style={{ left: 1320, top: 520, font: `700 36px ${FONT}` }}>Nó tự bịa ra.</Pop>
        <Pop at={s(b, 7)} style={{ left: 1320, top: 580, font: `500 28px ${FONT}`, color: C.ink2 }}>Tự tin · không một lời cảnh báo</Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Big at={s(b, 9)} top={230} size={60}>AI <Acc c={C.bad}>không tra</Acc> dữ liệu của bạn.</Big>
        <Mid at={s(b, 10)} top={350} size={44}>Nó đoán cái gì nghe hợp lý nhất.</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", gap: 60 }}>
          <Pop at={w(b, 12, "trúng")} style={{ position: "relative" }}><Card style={{ padding: "26px 40px", textAlign: "center" }}><Icon name="target" size={90} color={C.ok} /><div style={{ font: `700 32px ${FONT}`, color: C.ok }}>có lúc trúng</div></Card></Pop>
          <Pop at={w(b, 12, "bịa")} style={{ position: "relative" }}><Card style={{ padding: "26px 40px", textAlign: "center" }}><Icon name="mask" size={90} color={C.bad} /><div style={{ font: `700 32px ${FONT}`, color: C.bad }}>có lúc bịa</div></Card></Pop>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 03. Giỏi cú pháp, mù ngữ cảnh ---------- */
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 80 }}>
          <Pop at={s(b, 1)} style={{ position: "relative" }}><Card style={{ padding: "36px 56px", textAlign: "center" }}><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>AI giỏi</div><div style={{ font: `800 64px ${DISPLAY}`, color: C.ok }}>Cú pháp</div></Card></Pop>
          <Pop at={s(b, 2)} style={{ position: "relative" }}><Card style={{ padding: "36px 56px", textAlign: "center", borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>AI mù tịt</div><div style={{ font: `800 64px ${DISPLAY}`, color: C.bad }}>Ngữ cảnh</div></Card></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 11) - 2}>
        <Mid at={s(b, 3)} top={160} size={40} color={C.ink2}>“Doanh thu tháng này?”</Mid>
        <Big at={s(b, 4)} top={230} size={60}>Doanh thu <Acc>công ty bạn</Acc> là gì?</Big>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 24 }}>
          {[["Trừ chiết khấu chưa?", 5], ["Tính đơn hoàn không?", 6], ["Chốt đơn hay đã thu tiền?", 7]].map(([t, i]) => (
            <Pop key={t as string} at={s(b, i as number)} style={{ position: "relative" }}><Tag color={C.ink} bg="#FEF9C3" size={34}>{t}</Tag></Pop>
          ))}
        </div>
        <Mid at={s(b, 8)} top={500} size={44}>AI không biết. <span style={{ color: C.bad }}>Nó đoán bừa một nhánh.</span></Mid>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 600, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Bạn không cách nào biết nó theo định nghĩa nào</Tag></Pop>
      </Phase>
      <Phase from={s(b, 11)}>
        <Mid at={s(b, 11)} top={260} size={44} color={C.ink2}>Cái đó, chỉ người hiểu nghề mới cấp được.</Mid>
        <Big at={s(b, 12)} top={380} size={90} color={C.acc}>Đó là phần của bạn.</Big>
      </Phase>
    </>
  );
};

/* ---------- 04. Nghề data dịch chuyển ---------- */
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Mid at={0} top={170} size={38} color={C.ink2}>Thế là mình nhẹ cả người</Mid>
        <Big at={s(b, 1)} top={240} size={60}>Nghề data không chết. <Acc>Nó đang dịch chuyển.</Acc></Big>
        <Pop at={s(b, 3)} style={{ left: 200, top: 430, width: 620 }}><Card style={{ padding: 32, textAlign: "center" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Từ</div><div style={{ font: `700 36px ${FONT}`, marginTop: 8 }}>Người viết query nhanh nhất</div></Card></Pop>
        <Arrow at={s(b, 4)} x={850} y={510} w={200} color={C.acc} />
        <Pop at={s(b, 4)} style={{ left: 1080, top: 430, width: 640 }}><Card style={{ padding: 32, textAlign: "center", borderColor: "#D9C8F2", background: "#FBF8FF" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Sang</div><div style={{ font: `700 36px ${FONT}`, marginTop: 8, color: C.accInk }}>Người định nghĩa ngữ cảnh & đặt đúng câu hỏi</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 200, top: 220, width: 680 }}>
          <Card style={{ padding: 34 }}>
            <div style={{ font: `700 36px ${FONT}` }}>🤖 Để máy gánh</div>
            <div style={{ font: `500 30px/1.7 ${FONT}`, color: C.ink2, marginTop: 12 }}>• Bưng số lặp đi lặp lại<br />• Dọn dữ liệu bẩn</div>
            <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 10 }}><Tag color={C.ink2} bg={C.bg2} size={26}>Mệt mỏi mà</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 1040, top: 220, width: 680 }}>
          <Card style={{ padding: 34, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `700 36px ${FONT}`, color: C.accInk }}>🧠 Bạn lo phần ý nghĩa</div>
            {[["Đo", "Đo cái gì?"], ["bối", "Trong bối cảnh nào?"], ["ra", "Để ra quyết định gì?"]].map(([k, t]) => (
              <Pop key={k} at={w(b, 9, k)} style={{ position: "relative", font: `600 32px/1.7 ${FONT}` }}>{t}</Pop>
            ))}
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Semanio chạm nhẹ + sợi chỉ đỏ ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={180} size={36} color={C.ink2}>Loay hoay suốt cả loạt bài blog, rồi thành ý tưởng cho thứ mình đang xây</Mid>
        <Pop at={w(b, 0, "ý")} style={{ left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", font: `800 110px ${DISPLAY}` }}><ProductLogo size={100} /></Pop>
        <Pop at={w(b, 0, "ý") + 20} style={{ left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", gap: 20 }}>
          {[["◆ Định nghĩa chỉ số", C.acc], ["▦ Bảng, cột có thật", SKY], ["💬 Hỏi bằng tiếng Việt", EMERALD]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={30}>{t}</Tag>)}
        </Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Mid at={s(b, 1)} top={230} size={44} color={C.ink2}>Lõi không nằm ở <Strike at={s(b, 1, 1)}>công cụ</Strike></Mid>
        <Big at={s(b, 2)} top={340} size={70}>Nằm ở <Acc>tư duy</Acc>:</Big>
        <Big at={s(b, 3)} top={460} size={54}>Dạy AI ngữ cảnh trước, để nó <Acc c={C.ok}>hết chỗ mà bịa</Acc>.</Big>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={200} size={40} color={C.ink2}>Đó đúng là thứ kênh này sắp làm</Mid>
        <Pop at={s(b, 5)} style={{ left: 560, top: 290, width: 800 }}><Card style={{ padding: 32, textAlign: "center" }}><div style={{ font: `700 40px ${FONT}` }}>Mỗi tuần · một khái niệm data</div><div style={{ font: `500 30px ${FONT}`, color: C.ink2, marginTop: 10 }}>gọn trong vài phút · chuyện công sở Việt gặp thật</div></Card></Pop>
        <Mid at={s(b, 7)} top={520} size={38} color={C.ink2}>Sợi chỉ đỏ chỉ có một:</Mid>
        <Big at={s(b, 8)} top={590} size={80} color={C.acc}>👑 Ngữ cảnh là vua.</Big>
      </Phase>
    </>
  );
};

/* ---------- 07. Thứ AI không lấy được + outro ---------- */
const B07: React.FC = () => {
  const b = "07";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={200} size={38} color={C.ink2}>Đang lo AI cướp nghề? Nói thật lòng:</Mid>
        <Big at={s(b, 1)} top={290} size={60}>Thứ AI không lấy được là <Acc>cái bạn hiểu về công việc của mình</Acc></Big>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 520, textAlign: "center" }}><Tag size={32}>🔪 Từ giờ: mài cho sắc đúng cái đó</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 460, top: 250, width: 1000 }}>
          <Card style={{ padding: 40 }}>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>💬 Kể mình nghe ở phần bình luận</div>
            <div style={{ font: `700 46px/1.3 ${FONT}`, marginTop: 14 }}>Bạn đang <span style={{ color: C.bad }}>lo</span>, hay thấy AI <span style={{ color: C.ok }}>mở thêm cửa</span> cho nghề?</div>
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
  "01": { S: B01 },
  "02": { S: B02 },
  "03": { S: B03, tag: "Ngữ cảnh" },
  "04": { S: B04 },
  "05": { S: B05, brand: (f) => (f < s("05", 1) ? "semanio" : "lab") },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_AISQL = LV.total;
export const LongAiSql = LV.Video;
void AMBER;
