import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/dashboard-linh-hoat-hoa-roi/timings.json";
import BJ from "../../videos/dashboard-linh-hoat-hoa-roi/beats.json";

/* BẢN DÀI "Dashboard linh hoạt hoá rối" (slug dashboard-linh-hoat-hoa-roi), dựng theo voice thật.
   Beat sản phẩm có sẵn trong voice (05, câu 5–6). Audio cũ còn đọc "Semantix": cần re-voice; phụ đề đã sửa.
   Không dùng logo Looker Studio, chỉ ghi chữ. Claim sản phẩm: hỏi tiếng Việt + ngữ cảnh (vi/ai-chat/README.md),
   câu hỏi gợi ý do Admin cấu hình (vi/studio/suggestions.md). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "dashboard-linh-hoat-hoa-roi");
const FIX = { "Lúc-cơ": "Looker", "x-tu-đi-ô": "Studio", "x-tu-đi-ô,": "Studio,", "Semantix:": "Semanio:" };

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
/** ô chọn dạng dropdown */
const Sel: React.FC<{ label: string; val: string; on?: boolean; open?: boolean }> = ({ label, val, on, open }) => (
  <div style={{ position: "relative", width: 250 }}>
    <div style={{ font: `500 20px ${FONT}`, color: C.ink3, marginBottom: 6 }}>{label}</div>
    <div style={{ height: 54, borderRadius: 10, border: `2px solid ${on ? C.acc : C.line}`, background: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", font: `600 24px ${FONT}` }}>{val}<span style={{ color: C.ink3 }}>▾</span></div>
    {open && (
      <div style={{ position: "absolute", top: 92, left: 0, right: 0, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, boxShadow: "0 12px 30px -10px rgba(0,0,0,.2)", zIndex: 2 }}>
        {["Kênh bán", "Sản phẩm", "Vùng", "Nhân viên", "Nhóm khách", "Ngày tạo", "Ngày giao", "…"].map((o) => <div key={o} style={{ padding: "8px 14px", font: `500 20px ${FONT}`, borderBottom: `1px solid ${C.bg2}` }}>{o}</div>)}
      </div>
    )}
  </div>
);
const MiniChart: React.FC<{ at: number; spike?: boolean }> = ({ at, spike }) => {
  const f = useCurrentFrame();
  const v = [40, 46, 44, 52, 50, spike ? 120 : 55, 58, 54];
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 200 }}>
      {v.map((x, i) => <div key={i} style={{ width: 56, height: x * 1.5 * lerp(f, at + i * 2, at + i * 2 + 12, 0, 1), background: spike && i === 5 ? C.bad : C.accSoft, borderRadius: "6px 6px 0 0" }} />)}
    </div>
  );
};

/* ---------- 00. Dashboard tự hào ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 10) - 2}>
        <Mid at={0} top={150} size={44}>Cái dashboard mình <Acc>tự hào kinh khủng</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 300, top: 300, width: 1320 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ display: "flex", gap: 30 }}>
              <Sel label="Xem theo" val={f >= s(b, 4) ? "Sản phẩm" : "Kênh bán"} on={f >= s(b, 3) && f < s(b, 6)} />
              <Sel label="Chỉ số" val="Doanh thu" on={f >= s(b, 6)} />
              <Sel label="Tỉ lệ" val="% so tháng trước" on={f >= s(b, 7)} />
            </div>
            <div style={{ marginTop: 30 }}><MiniChart at={s(b, 1)} /></div>
          </Card>
        </Pop>
        {[["Bấm.", s(b, 3)], ["Bấm.", s(b, 5)], ["Bấm hết.", s(b, 7)]].map(([t, at], i) => (
          <Pop key={i} at={at as number} style={{ left: 380 + i * 280, top: 220 }}><Tag size={26}>👆 {t}</Tag></Pop>
        ))}
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 760, textAlign: "center" }}><Tag color={C.ink} bg="#FEF9C3" size={32}>“Mọi câu hỏi của anh chị nằm trong này hết rồi.”</Tag></Pop>
      </Phase>
      <Phase from={s(b, 10)}>
        <Mid at={s(b, 10)} top={220} size={40} color={C.ink2}>Rồi ngồi xem họ dùng thật…</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", gap: 70 }}>
          {[0, 1, 2, 3].map((i) => <Pop key={i} at={s(b, 11, i * 0.2)} style={{ position: "relative" }}><Person size={160} mood="blank" shirt={["#A8A29E", "#94A3B8", "#C4B5FD", "#FCA5A5"][i]} /></Pop>)}
        </div>
        <Big at={s(b, 12)} top={580} size={80}>…ngơ ngác.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Chìa khoá vạn năng ---------- */
const B01: React.FC = () => {
  const b = "01";
  const SELS = [["Chiều 1", "Kênh bán"], ["Chiều 2", "Tháng"], ["Chỉ số 1", "Doanh thu"], ["Chỉ số 2", "Số đơn"], ["Tỉ lệ", "% chốt"]];
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 160, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={28}>Làm trên Looker Studio · hồi đi tư vấn</Tag></Pop>
        <Mid at={s(b, 1)} top={240} size={48}>Một template · <Acc>linh hoạt tối đa</Acc></Mid>
        <div style={{ position: "absolute", left: 160, top: 400, display: "flex", gap: 26 }}>
          {SELS.map(([l, v], i) => <Pop key={l} at={s(b, 2, i * 0.9)} style={{ position: "relative" }}><Sel label={l} val={v} on /></Pop>)}
        </div>
      </Phase>
      <Phase from={s(b, 3)}>
        <Mid at={s(b, 3)} top={220} size={40} color={C.ink2}>Trên giấy thì quá đẹp</Mid>
        <Big at={s(b, 4)} top={300} size={66}>1 dashboard = <Acc>1.000 câu hỏi</Acc></Big>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 440, textAlign: "center" }}><Icon name="key" size={190} color={AMBER} /></Pop>
        <Mid at={s(b, 5, 0.6)} top={650} size={38}>“Chiếc chìa khoá vạn năng”</Mid>
      </Phase>
    </>
  );
};

/* ---------- 02. Không biết cắm vào ổ nào ---------- */
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", gap: 60, alignItems: "center" }}>
          <Pop at={0} style={{ position: "relative" }}><Icon name="key" size={170} color={AMBER} /></Pop>
          {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={s(b, 1, i * 0.3)} style={{ position: "relative" }}><Icon name="lock" size={110} color={[SKY, EMERALD, ROSE, C.acc, "#64748B"][i]} /></Pop>)}
        </div>
        <Mid at={s(b, 1)} top={520} size={44}>Đa số người dùng không biết <Acc>cắm vào ổ nào</Acc></Mid>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 160, top: 170, display: "flex", gap: 26 }}>
          {["Chiều 1", "Chiều 2", "Chỉ số 1", "Chỉ số 2", "Tỉ lệ"].map((l, i) => <Pop key={l} at={s(b, 2, i * 0.2)} style={{ position: "relative" }}><Sel label={l} val="— chọn —" open={i === 0 || i === 2} /></Pop>)}
        </div>
        <Pop at={s(b, 3)} style={{ left: 1100, top: 560 }}><Tag color={C.ink} bg="#FEF9C3" size={34}>Chọn chiều nào?</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 1100, top: 640 }}><Tag color={C.ink} bg="#FEF9C3" size={34}>Ghép chỉ số nào thì có nghĩa?</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 1100, top: 740, font: `700 40px ${FONT}` }}>Họ không biết. <span style={{ color: C.acc }}>Đâu phải việc của họ.</span></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Pop at={s(b, 7)} style={{ left: 400, top: 220 }}><Tag color={C.ok} bg="#ECFDF5" size={34}>✓ Chạy ngon</Tag></Pop>
        <Pop at={s(b, 8)} style={{ left: 400, top: 300 }}><Tag color={C.ok} bg="#ECFDF5" size={34}>✓ Không lỗi gì</Tag></Pop>
        <Pop at={s(b, 9)} style={{ left: 860, top: 200, width: 700 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3, marginBottom: 16 }}>Lượt mở theo tuần</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 180 }}>
              {[100, 8, 3, 0, 0, 0, 0].map((v, i) => <div key={i} style={{ width: 60, height: Math.max(4, v * 1.7), background: i === 0 ? C.acc : C.line, borderRadius: "6px 6px 0 0" }} />)}
            </div>
            <div style={{ font: `500 24px ${FONT}`, color: C.bad, marginTop: 14 }}>Mở lên một lần, rồi thôi · minh hoạ</div>
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Đào sâu = dựng lại từ 0 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const step = f >= s(b, 4) ? 3 : f >= w(b, 3, "nọ") ? 2 : f >= w(b, 3, "lọc") ? 1 : f >= s(b, 3) ? 0 : -1;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Tệ nhất: khoản đào sâu</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 200, top: 280, width: 700 }}>
          <Card style={{ padding: 30 }}><MiniChart at={s(b, 1)} spike /><div style={{ font: `600 26px ${FONT}`, color: C.bad, marginTop: 10 }}>Chỗ bất thường này là sao?</div></Card>
        </Pop>
        <div style={{ position: "absolute", left: 1000, top: 290, width: 720 }}>
          {["Chọn lại chiều", "Đặt lại bộ lọc", "Đổi chỉ số"].map((t, i) => (
            <Pop key={t} at={s(b, 2, 0.3 + i * 0.5)} style={{ position: "relative", marginBottom: 16 }}>
              <div style={{ padding: "18px 24px", borderRadius: 14, border: `2px solid ${step >= i ? C.acc : C.line}`, background: "#fff", font: `600 30px ${FONT}` }}>{i + 1}. {t}</div>
            </Pop>
          ))}
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>↺ Hỏi sâu thêm 1 câu = dựng lại từ 0</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Big at={s(b, 5)} top={240} size={70}>Mình thiết kế để <Acc>LINH HOẠT</Acc></Big>
        <Mid at={s(b, 6)} top={400} size={38} color={C.ink2}>Với người dùng, linh hoạt nghĩa là:</Mid>
        <Big at={s(b, 7)} top={480} size={56} color={C.bad}>Không có lối đi sẵn. Tự bơi đi.</Big>
      </Phase>
      <Phase from={s(b, 8)}>
        <Big at={s(b, 8)} top={300} size={90}>Linh hoạt quá…</Big>
        <Big at={s(b, 9)} top={440} size={120} color={C.bad}>hoá rối.</Big>
      </Phase>
    </>
  );
};

/* ---------- 04. Thiếu ngữ cảnh ---------- */
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={200} size={40} color={C.ink2}>Mãi sau mình mới thấm:</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", gap: 120 }}>
          <Pop at={s(b, 1)} style={{ position: "relative", textAlign: "center" }}><Icon name="wrench" size={160} color={SKY} /><div style={{ font: `700 36px ${FONT}`, color: C.ok }}>✓ Đã đưa công cụ</div></Pop>
          <Pop at={w(b, 1, "quên")} style={{ position: "relative", textAlign: "center" }}><Icon name="brain" size={160} color={C.acc} style={{ opacity: 0.35 }} /><div style={{ font: `700 36px ${FONT}`, color: C.bad }}>✕ Quên đưa tư duy</div></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Mid at={s(b, 2)} top={170} size={36} color={C.ink2}>Mấy ô chọn chỉ có nghĩa khi bạn đã biết:</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", font: `700 52px/1.6 ${DISPLAY}` }}>
          {[["đo", "Đang đo cái gì?"], ["cắt", "Cắt theo chiều nào?"], ["bối", "Trong bối cảnh nào?"]].map(([k, t]) => <Pop key={k} at={w(b, 2, k)} style={{ position: "relative" }}>{t}</Pop>)}
        </div>
        <Pop at={s(b, 3)} style={{ left: 300, top: 560, width: 600 }}><Card style={{ padding: 26, textAlign: "center" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Người làm kinh doanh</div><div style={{ font: `700 32px ${FONT}`, marginTop: 6 }}>không có nghĩa vụ phải biết</div></Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 1020, top: 560, width: 600 }}><Card style={{ padding: 26, textAlign: "center", borderColor: "#D9C8F2", background: "#FBF8FF" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Người làm data</div><div style={{ font: `700 32px ${FONT}`, marginTop: 6, color: C.accInk }}>đó là phần của mình</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Mid at={s(b, 5)} top={240} size={40} color={C.ink2}>Mình đếm thiếu một thứ</Mid>
        <Mid at={s(b, 6)} top={330} size={52} color={C.ink2}>Họ không thiếu <Strike at={s(b, 6, 1)}>nút bấm</Strike></Mid>
        <Big at={s(b, 7)} top={460} size={110} color={C.acc}>Thiếu NGỮ CẢNH.</Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Không lỗi của công cụ + Semanio ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 420, top: 270, width: 520 }}><Card style={{ padding: 34, textAlign: "center" }}><div style={{ font: `700 38px ${FONT}` }}>Looker Studio</div><div style={{ font: `600 28px ${FONT}`, color: C.ok, marginTop: 12 }}>✓ Không có lỗi gì</div></Card></Pop>
        <Pop at={s(b, 1)} style={{ left: 1000, top: 270, width: 520 }}><Card style={{ padding: 34, textAlign: "center" }}><div style={{ font: `700 38px ${FONT}` }}>Dashboard</div><div style={{ font: `600 28px ${FONT}`, color: C.ok, marginTop: 12 }}>✓ Tuyệt cho thứ theo dõi đều</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Mid at={s(b, 2)} top={200} size={40} color={C.ink2}>Cái trần nằm ở chỗ khác</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", padding: "0 300px" }}>
          {["+ nút lọc", "+ ô chọn", "+ tính năng", "+ tab", "+ nút xuất", "+ chế độ xem"].map((t, i) => <Pop key={t} at={s(b, 3, i * 0.25)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={30}>{t}</Tag></Pop>)}
        </div>
        <Big at={s(b, 4)} top={500} size={54}>…không thay được <Acc>tư duy phía sau câu hỏi</Acc></Big>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", font: `800 72px ${DISPLAY}` }}><ProductLogo size={64} /></Pop>
        <Pop at={s(b, 6)} style={{ left: 410, top: 280, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
                {["Doanh thu tháng này theo kênh?", "Top 5 sản phẩm tuần qua?"].map((t) => <Tag key={t} color={C.ink2} bg={C.bg2} size={22}>💡 {t}</Tag>)}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này theo kênh?</UserBubble></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 6, "ngữ")} style={{ left: 410, top: 600, width: 1100 }}>
          <div style={{ border: `2px dashed ${C.acc}`, borderRadius: 16, padding: "18px 24px", background: "#FBF8FF" }}>
            <div style={{ font: `600 24px ${FONT}`, color: C.accInk, marginBottom: 10 }}>Ngữ cảnh cài sẵn bên dưới · một lần</div>
            <div style={{ display: "flex", gap: 14 }}>{["◆ Doanh thu = đơn đã thu tiền", "▦ Kênh bán", "📅 Theo ngày thu tiền"].map((t) => <Tag key={t} size={24}>{t}</Tag>)}</div>
          </div>
        </Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={290} size={46} color={C.ink2}>Tính năng: ai cũng cộng thêm được.</Mid>
        <Big at={s(b, 8)} top={400} size={80} color={C.acc}>Thứ khó cộng là tư duy.</Big>
      </Phase>
    </>
  );
};

/* ---------- 07. Hỏi trước khi nhồi nút + outro ---------- */
const B07: React.FC = () => {
  const b = "07";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={200} size={40} color={C.ink2}>Định nhồi thêm nút bấm cho dashboard “xịn”?</Mid>
        <Big at={s(b, 1)} top={290} size={70} color={C.bad}>Khoan đã.</Big>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 430, textAlign: "center" }}><Tag size={30}>Hỏi trước</Tag></Pop>
        <Big at={s(b, 3)} top={510} size={50}>Người mở nó lên có biết mình đang tìm <Acc>câu trả lời cho câu hỏi gì</Acc>?</Big>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Mid at={s(b, 4)} top={270} size={48} color={C.ink2}>Linh hoạt không phải <Strike at={s(b, 4, 1.4)}>cho chọn mọi thứ</Strike></Mid>
        <Big at={s(b, 5)} top={400} size={62}>Linh hoạt là <Acc>dẫn đúng người tới đúng câu trả lời</Acc></Big>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        <Pop at={s(b, 6)} style={{ left: 560, top: 300, width: 800 }}>
          <Card style={{ padding: 36 }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>Tuần sau</div>
            <div style={{ font: `700 42px/1.3 ${FONT}`, marginTop: 10 }}>Một con số doanh thu, <span style={{ color: C.bad }}>ba phòng cãi nhau</span></div>
            <div style={{ display: "flex", gap: 14, marginTop: 20 }}>{[["Sales", SKY], ["Kế toán", EMERALD], ["Marketing", AMBER]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={24}>{t}</Tag>)}</div>
          </Card>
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
  "01": { S: B01, tag: "Looker Studio" },
  "02": { S: B02 },
  "03": { S: B03 },
  "04": { S: B04 },
  "05": { S: B05, brand: (f) => (f >= s("05", 5) && f < s("05", 7) ? "semanio" : "lab") },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_DASHBOARD = LV.total;
export const LongDashboard = LV.Video;
void ROSE;
