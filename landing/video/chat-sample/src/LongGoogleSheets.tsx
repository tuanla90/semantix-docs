import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Center, Badge, Strike, Arrow,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/google-sheets-dung-tran/timings.json";
import BJ from "../../videos/google-sheets-dung-tran/beats.json";

/* BẢN DÀI "Google Sheets đụng trần" (slug google-sheets-dung-tran), dựng theo voice thật.
   Beat sản phẩm đã có sẵn trong voice (05). Audio 05 cũ còn đọc "Semantix": cần re-voice; phụ đề đã sửa thành tên mới.
   Không dùng logo Google/Shopee/TikTok: chỉ chữ + biểu tượng chung. Số theo lời thoại (1,2 / 1,08 tỷ); số khác minh hoạ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "google-sheets-dung-tran");
const FIX = { "Gu-gồ": "Google", "Sít": "Sheets", "Sít,": "Sheets,", "Sít.": "Sheets.", "Tích-tóc": "TikTok", "Sốp": "Shop" };
const SHEET = "#0F9D58";

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
/** một cửa sổ bảng tính chung chung (không logo) */
const Sheet: React.FC<{ at: number; name: string; style: React.CSSProperties; rows?: string[][]; hl?: number }> = ({ at, name, style, rows, hl }) => (
  <Pop at={at} style={style}>
    <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 16, overflow: "hidden", boxShadow: "0 12px 40px -12px rgba(12,10,9,.18)" }}>
      <div style={{ background: SHEET, color: "#fff", font: `600 22px ${FONT}`, padding: "10px 16px" }}>▦ {name}</div>
      <div style={{ display: "grid", gridTemplateColumns: "50px repeat(3, 1fr)" }}>
        {(rows ?? [["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]]).flatMap((r, i) => [
          <div key={`n${i}`} style={{ height: 44, borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, font: `400 18px ${FONT}`, color: C.ink3, display: "grid", placeItems: "center" }}>{i + 1}</div>,
          ...r.map((v, j) => <div key={`${i}-${j}`} style={{ height: 44, borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, font: `500 20px ${FONT}`, padding: "0 10px", display: "flex", alignItems: "center", background: hl === i ? "#FEF9C3" : undefined }}>{v}</div>),
        ])}
      </div>
    </div>
  </Pop>
);
const Check: React.FC<{ at: number; top: number; left?: number; children: React.ReactNode; ok?: boolean }> = ({ at, top, left = 560, children, ok = true }) => (
  <Pop at={at} style={{ left, top, font: `600 40px ${FONT}`, display: "flex", gap: 18, alignItems: "center" }}>
    <span style={{ color: ok ? C.ok : C.bad }}>{ok ? "✓" : "✕"}</span>{children}
  </Pop>
);

/* ---------- 00. Mười một giờ đêm ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const fly = (start: number) => {
    const k = lerp(f, start, start + 16, 0, 1);
    return { left: 620 + k * 500, top: 470 - Math.sin(k * Math.PI) * 120, opacity: k > 0 && k < 1 ? 1 : 0 };
  };
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Big at={0} top={290} size={150}>23:00</Big>
        <Pop at={s(b, 0, 0.8)} style={{ left: 0, right: 0, top: 500, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={34}>Cuối tháng · phòng tắt gần hết đèn</Tag></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Sheet at={s(b, 2)} name="Shopee_T11" style={{ left: 200, top: 300, width: 560 }} rows={[["Đơn", "Tiền", "Ngày"], ["#881", "320k", "02/11"], ["#882", "1,1tr", "02/11"], ["#883", "540k", "03/11"]]} />
        <Sheet at={s(b, 2, 2.5)} name="TikTokShop_T11" style={{ left: 1160, top: 300, width: 560 }} rows={[["Mã", "Doanh số", "Ngày"], ["T-21", "780k", "2/11/26"], ["", "", ""], ["", "", ""]]} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", ...fly(s(b, 2, 1.2 + i * 1.3)), font: `600 24px ${FONT}`, background: "#FEF9C3", border: "1px solid #FDE68A", borderRadius: 8, padding: "6px 12px" }}>⌘C → ⌘V</div>)}
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>Mai sếp cần báo cáo</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Title at={s(b, 4)} top={150} size={54}>Số rải ở <Acc>năm cái file</Acc>, mỗi nơi một kiểu</Title>
        {["Shopee_T11.xlsx", "TikTokShop_T11", "Lazada_export.csv", "Cua_hang.xlsx", "Tong_hop_FINAL_v4"].map((t, i) => (
          <Pop key={t} at={s(b, 4, 0.4 + i * 0.3)} style={{ left: [220, 760, 1300, 470, 1050][i], top: [320, 300, 330, 520, 530][i], transform: `rotate(${[-4, 2, -2, 3, -3][i]}deg)` }}>
            <Card style={{ padding: "22px 28px", font: `600 28px ${FONT}` }}>📄 {t}</Card>
          </Pop>
        ))}
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 720, textAlign: "center", font: `700 46px ${FONT}` }}>Cảnh này quen không?</Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 800, textAlign: "center", font: `500 34px ${FONT}`, color: C.ink2 }}>Vì sao nó lặp lại, tháng nào cũng vậy</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Nói sòng phẳng: Sheets rất tuyệt ---------- */
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `700 50px ${FONT}`, color: C.ink2 }}>Mà khoan.</Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `500 34px ${FONT}`, color: C.ink3 }}>Nói sòng phẳng một câu:</Pop>
        <Big at={s(b, 2)} top={290} size={60}><span style={{ color: SHEET }}>Google Sheets</span> là một trong những<br />phần mềm vĩ đại nhất từng có</Big>
        <Check at={s(b, 3)} top={520}>Mở lên là dùng</Check>
        <Check at={w(b, 4, "cài")} top={590}>Không cần cài, không cần học mô hình dữ liệu</Check>
        <Check at={w(b, 4, "xin")} top={660}>Không cần xin ai cấp quyền</Check>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 160, top: 170, width: 760 }}>
          <Card style={{ padding: 40 }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Nhiều năm tư vấn chuyển đổi số, khách đủ ngành</div>
            <div style={{ font: `700 44px/1.3 ${FONT}`, marginTop: 14 }}>Lần nào cũng bắt đầu từ Sheets</div>
            <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 24 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>✓ Và đó là lựa chọn đúng</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 1000, top: 170, width: 760 }}>
          <Card style={{ padding: 40 }}>
            <div style={{ font: `600 30px ${FONT}`, marginBottom: 18 }}>Shop nhỏ thì Sheets là đủ khi:</div>
            {[["một", "Một nguồn dữ liệu"], ["vài", "Vài người dùng"], ["mươi", "Mươi câu hỏi cố định"]].map(([k, t]) => (
              <Pop key={k} at={w(b, 7, k)} style={{ position: "relative", font: `500 32px/1.8 ${FONT}` }}><span style={{ color: C.ok }}>✓</span> {t}</Pop>
            ))}
            <Pop at={s(b, 8)} style={{ position: "relative", marginTop: 16 }}><Tag size={28}>Và miễn phí</Tag></Pop>
          </Card>
        </Pop>
        <Big at={s(b, 9)} top={690} size={56} color={C.acc}>Đừng vẽ rắn thêm chân.</Big>
      </Phase>
    </>
  );
};

/* ---------- 02. Nghịch lý: quá vạn năng ---------- */
const B02: React.FC = () => {
  const b = "02";
  const cells = ["1,2 tỷ", "ok", "02/11", "=SUM(B:B)", "chưa chốt", "1.080.000.000", "x", "?"];
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag size={32}>Nghịch lý</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 290, top: 330, width: 600 }}><Card style={{ padding: 44, textAlign: "center" }}><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>HÔM NAY</div><div style={{ font: `800 64px ${FONT}`, color: C.ok }}>Tiện</div></Card></Pop>
        <Arrow at={s(b, 1, 1.5)} x={910} y={430} w={110} color={C.ink3} />
        <Pop at={s(b, 1, 2.2)} style={{ left: 1030, top: 330, width: 600 }}><Card style={{ padding: 44, textAlign: "center" }}><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>NGÀY MAI</div><div style={{ font: `800 64px ${FONT}`, color: C.bad }}>Nợ</div></Card></Pop>
        <Pop at={s(b, 1, 3)} style={{ left: 0, right: 0, top: 620, textAlign: "center", font: `500 34px ${FONT}`, color: C.ink2 }}>Cùng một thứ</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Pop at={s(b, 2)} style={{ left: 160, top: 180, width: 780 }}>
          <div style={{ font: `600 34px ${FONT}`, marginBottom: 20 }}>Một ô có thể là bất cứ thứ gì</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", border: `1px solid ${C.line}`, background: "#fff" }}>
            {cells.map((c, i) => <div key={i} style={{ height: 70, borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, font: `500 22px ${FONT}`, display: "grid", placeItems: "center", color: i % 3 === 1 ? C.bad : C.ink }}>{c}</div>)}
          </div>
          <Pop at={w(b, 2, "không")} style={{ position: "relative", marginTop: 20 }}><Tag color={C.bad} bg="#FEF2F2">Không gì ép bạn nhất quán</Tag></Pop>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 1020, top: 180, width: 740 }}>
          <div style={{ font: `600 34px ${FONT}`, marginBottom: 20 }}>Ai cũng sửa được</div>
          <div style={{ display: "flex", gap: 16 }}>
            {[SKY, EMERALD, AMBER, ROSE].map((c, i) => <div key={i} style={{ width: 90, height: 90, borderRadius: 99, background: c + "33", border: `3px solid ${c}`, display: "grid", placeItems: "center", font: `700 30px ${FONT}`, color: c }}>✎</div>)}
          </div>
          <Pop at={w(b, 3, "không")} style={{ position: "relative", marginTop: 30 }}><Tag color={C.bad} bg="#FEF2F2">Không gì giữ một định nghĩa đứng yên</Tag></Pop>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Big at={s(b, 4)} top={200} size={66} color={C.ink2}>Sheets không thua vì nó yếu.</Big>
        <Big at={s(b, 5)} top={300} size={66}>Nó thua vì nó <Acc>quá vạn năng</Acc>.</Big>
        <Pop at={s(b, 6)} style={{ left: 560, top: 470, width: 800 }}>
          <Card style={{ padding: 36, display: "flex", gap: 30, alignItems: "center" }}>
            <Icon name="toolbox" size={110} color={AMBER} />
            <div>
              <div style={{ font: `700 36px ${FONT}` }}>Dao đa năng</div>
              <Pop at={s(b, 7)} style={{ position: "relative", font: `500 30px/1.6 ${FONT}`, color: C.ok }}>✓ Tiện cho trăm việc nhỏ</Pop>
              <Pop at={s(b, 8)} style={{ position: "relative", font: `500 30px/1.6 ${FONT}`, color: C.bad }}>✕ Đừng dùng để xây nhà</Pop>
            </div>
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Bốn cái trần ---------- */
const Ceiling: React.FC<{ at: number; n: number; title: string; left: number; active: boolean; children: React.ReactNode }> = ({ at, n, title, left, active, children }) => (
  <Pop at={at} style={{ left, top: 270, width: 400 }}>
    <Card style={{ padding: 30, height: 470, boxSizing: "border-box", opacity: active ? 1 : 0.45, borderColor: active ? C.acc : C.line, borderWidth: active ? 2 : 1, borderStyle: "solid", transition: "none" }}>
      <div style={{ font: `800 26px ${FONT}`, color: C.acc }}>TRẦN {n}</div>
      <div style={{ font: `700 36px/1.2 ${FONT}`, margin: "8px 0 22px" }}>{title}</div>
      {children}
    </Card>
  </Pop>
);
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const act = f >= s(b, 15) ? 3 : f >= s(b, 10) ? 2 : f >= s(b, 6) ? 1 : 0;
  const L = [130, 560, 990, 1420];
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Big at={0} top={300} size={64}>Dữ liệu lớn thành <Acc>ngôi nhà</Acc></Big>
        <Big at={s(b, 0, 2.2)} top={400} size={64}>thì đụng đúng <Acc>bốn cái trần</Acc></Big>
      </Phase>
      <Phase from={s(b, 2)}>
        <Ceiling at={s(b, 2)} n={1} title="Thủ công, tốn công" left={L[0]} active={act === 0}>
          {["Copy", "Dán", "VLOOKUP"].map((t, i) => <Pop key={t} at={s(b, 4, i * 0.8)} style={{ position: "relative", marginBottom: 12 }}><Tag color={C.ink2} bg={C.bg2}>{t}</Tag></Pop>)}
          <Pop at={s(b, 5)} style={{ position: "relative", font: `500 24px ${FONT}`, color: C.ink3, marginTop: 10 }}>Cảnh nửa đêm lúc nãy</Pop>
        </Ceiling>
        <Ceiling at={s(b, 6)} n={2} title="Báo cáo luôn trễ" left={L[1]} active={act === 1}>
          <Pop at={s(b, 8)} style={{ position: "relative", font: `500 28px/1.4 ${FONT}`, color: C.ink2 }}>Số xong thì chuyện đã xảy ra rồi</Pop>
          <Pop at={s(b, 9)} style={{ position: "relative", marginTop: 26 }}><Icon name="rearview" size={110} color={C.acc} /></Pop>
          <Pop at={s(b, 9, 0.5)} style={{ position: "relative", font: `500 24px ${FONT}`, color: C.ink3 }}>Lái xe nhìn gương chiếu hậu</Pop>
        </Ceiling>
        <Ceiling at={s(b, 10)} n={3} title="Dễ sai, nhiều phiên bản" left={L[2]} active={act === 2}>
          <Pop at={w(b, 12, "sales")} style={{ position: "relative", display: "flex", justifyContent: "space-between", font: `600 28px/1.8 ${FONT}` }}><Chip color={SKY}>Sales</Chip>1,2 tỷ</Pop>
          <Pop at={w(b, 12, "kế")} style={{ position: "relative", display: "flex", justifyContent: "space-between", font: `600 28px/1.8 ${FONT}` }}><Chip color={EMERALD}>Kế toán</Chip>1,08 tỷ</Pop>
          <Pop at={s(b, 13)} style={{ position: "relative", marginTop: 14 }}><Tag color={C.bad} bg="#FEF2F2" size={24}>Một file · ba người ba số</Tag></Pop>
          <Pop at={s(b, 14)} style={{ position: "relative", font: `500 24px/1.4 ${FONT}`, color: C.ink3, marginTop: 14 }}>File không bao giờ la làng khi nó sai</Pop>
        </Ceiling>
        <Ceiling at={s(b, 15)} n={4} title="Một người gánh tất" left={L[3]} active={act === 3}>
          <Pop at={s(b, 17)} style={{ position: "relative", font: `500 26px/1.4 ${FONT}`, color: C.ink2 }}>Chỉ một người hiểu công thức trong file thần thánh</Pop>
          <Pop at={s(b, 18)} style={{ position: "relative", marginTop: 20 }}><Person size={100} mood="sick" shirt={C.bad} /></Pop>
          <Pop at={s(b, 19)} style={{ position: "relative", marginTop: 6 }}><Tag color={C.bad} bg="#FEF2F2" size={24}>Nghỉ một hôm = cả công ty mù</Tag></Pop>
        </Ceiling>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `700 46px ${DISPLAY}` }}>Bốn cái trần của Sheets</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Cùng một gốc ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const merge = lerp(f, s(b, 2), s(b, 2) + 14, 0, 1);
  const chips = ["Copy tay", "Báo cáo trễ", "Ba người ba số", "Một người gánh"];
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Title at={0} top={150} size={54}>Không cái nào là <Acc>lỗi của Sheets</Acc></Title>
        {chips.map((t, i) => (
          <Pop key={t} at={s(b, 1, i * 0.9)} style={{ left: [260, 720, 1180, 960][i] * (1 - merge) + 760 * merge, top: [350, 330, 350, 460][i] * (1 - merge) + 380 * merge, opacity: 1 - merge * 0.85 }}>
            <Tag color={C.ink2} bg={C.bg2} size={32}>{t}</Tag>
          </Pop>
        ))}
        <Pop at={s(b, 2, 0.4)} style={{ left: 0, right: 0, top: 520, textAlign: "center" }}><Tag size={40}>Cùng một gốc</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 190, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Bạn quên hỏi:</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", font: `700 56px/1.55 ${DISPLAY}` }}>
          {[["đo", "Con số này đo cái gì?"], ["ngữ", "Trong ngữ cảnh nào?"], ["sửa", "Ai được sửa?"], ["xem", "Ai được xem?"]].map(([k, t]) => (
            <Pop key={k} at={w(b, 4, k)} style={{ position: "relative" }}>{t}</Pop>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `600 50px ${FONT}`, color: C.ink2 }}>Thiếu <Strike at={s(b, 5, 1.2)}>một công thức xịn hơn</Strike></Pop>
        <Big at={s(b, 6)} top={380} size={96} color={C.acc}>Thiếu cấu trúc.</Big>
        <Big at={s(b, 7)} top={520} size={56}>Thiếu cách tư duy về dữ liệu.</Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Semanio (beat sản phẩm có sẵn trong voice) ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Đi đúng từ chỗ đau này</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 220, top: 330, width: 520 }}><Card style={{ padding: 40, textAlign: "center" }}><Icon name="sheet" size={96} color={SHEET} /><div style={{ font: `700 40px ${FONT}` }}>Google Sheets</div><div style={{ font: `500 26px ${FONT}`, color: C.ok, marginTop: 10 }}>✓ vẫn dùng tiếp</div></Card></Pop>
        <Arrow at={s(b, 2)} x={760} y={450} w={380} color={C.acc} />
        <Pop at={s(b, 2)} style={{ left: 790, top: 380, width: 320, textAlign: "center", font: `600 26px ${FONT}`, color: C.accInk }}>cánh cửa vào</Pop>
        <Pop at={s(b, 2, 0.6)} style={{ left: 1180, top: 330, width: 520 }}><Card style={{ padding: 40, textAlign: "center", borderColor: "#D9C8F2", background: "#FBF8FF", font: `800 56px ${DISPLAY}` }}><ProductLogo size={56} /></Card></Pop>
        <Pop at={s(b, 2, 1.2)} style={{ left: 0, right: 0, top: 660, textAlign: "center", font: `600 38px ${FONT}` }}>Cánh cửa vào, <Strike at={s(b, 2, 1.8)}>không phải cái trần</Strike></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Ý tưởng gọn thôi:</Pop>
        <Pop at={s(b, 4)} style={{ left: 560, top: 230, width: 800 }}>
          <Card style={{ padding: 36, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `700 40px ${FONT}`, color: C.accInk }}>◆ Doanh thu</div>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink2, marginTop: 8 }}>Định nghĩa đúng một lần, ở một chỗ</div>
          </Card>
        </Pop>
        {[["bạn", "Bạn", SKY], ["kế", "Kế toán", EMERALD], ["sếp", "Sếp", AMBER]].map(([k, t, c], i) => (
          <Pop key={k} at={w(b, 5, k)} style={{ left: 300 + i * 460, top: 520, width: 400 }}>
            <Card style={{ padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><Chip color={c}>{t}</Chip><span style={{ font: `800 46px ${FONT}` }}>1,08 tỷ</span></Card>
          </Pop>
        ))}
        <Pop at={w(b, 5, "cùng")} style={{ left: 0, right: 0, top: 700, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>✓ Ai hỏi cũng ra cùng một con số · số minh hoạ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink3 }}>Đó là chuyện của mấy video sau.</Pop>
        <Big at={s(b, 7)} top={330} size={60}>Hôm nay: nhìn ra <Acc>bốn cái trần</Acc> trước đã</Big>
        <Center top={520}>
          {["Copy tay", "Báo cáo trễ", "Ba người ba số", "Một người gánh"].map((t, i) => <Pop key={t} at={s(b, 7, 0.8 + i * 0.3)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={28}>{t}</Tag></Pop>)}
        </Center>
      </Phase>
    </>
  );
};

/* ---------- 06. Đụng trần là tin vui + outro ---------- */
const B06: React.FC = () => {
  const b = "06";
  const f = useCurrentFrame();
  const grow = lerp(f, s(b, 3), s(b, 3) + 30, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Nếu bạn theo mình từ thời Google Sheets:</Pop>
        <Big at={s(b, 1)} top={350} size={64}><span style={{ color: C.ok }}>✓</span> Mấy mẹo cũ vẫn đúng. Đừng bỏ.</Big>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <div style={{ position: "absolute", left: 360, top: 760, width: 1200, borderTop: `3px solid ${C.line}` }} />
        <div style={{ position: "absolute", left: 360, top: 300, width: 1200, borderTop: `6px solid ${C.bad}`, opacity: lerp(f, s(b, 3), s(b, 3) + 8, 0, 1) }}><span style={{ position: "absolute", right: 0, top: -44, font: `700 28px ${FONT}`, color: C.bad }}>trần</span></div>
        <div style={{ position: "absolute", left: 860, width: 200, bottom: 1080 - 760, height: 140 + grow * 320, background: C.acc, borderRadius: "16px 16px 0 0" }} />
        <Pop at={s(b, 2)} style={{ left: 380, top: 640, font: `600 34px ${FONT}` }}>Điểm khởi đầu hoàn hảo</Pop>
        <Pop at={s(b, 3)} style={{ left: 1120, top: 340, font: `600 34px ${FONT}` }}>Đụng trần khi bạn lớn lên</Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 810, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={36}>Đụng trần là tin vui: bạn đang lớn</Tag></Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 290, textAlign: "center", font: `600 52px ${FONT}`, color: C.ink2 }}>Không phải <Strike at={s(b, 5, 1.4)}>con dao to hơn</Strike></Pop>
        <Big at={s(b, 6)} top={410} size={80} color={C.acc}>Một cách tư duy mới về dữ liệu</Big>
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Google Sheets" },
  "02": { S: B02, tag: "Nghịch lý" },
  "03": { S: B03, tag: "Bốn cái trần" },
  "04": { S: B04 },
  "05": { S: B05, brand: (f) => (f < s("05", 6) ? "semanio" : "lab") },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_SHEETS = LV.total;
export const LongGoogleSheets = LV.Video;
void SLATE; void Badge; void Check;
