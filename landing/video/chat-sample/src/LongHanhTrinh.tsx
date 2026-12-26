import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Arrow,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, BrickWall, Server } from "./illus";
import TJ from "../../videos/hanh-trinh-cong-cu/timings.json";
import BJ from "../../videos/hanh-trinh-cong-cu/beats.json";

/* BẢN DÀI "Hành trình mười năm qua các công cụ" (slug hanh-trinh-cong-cu), dựng theo voice thật.
   Tên công cụ chỉ ghi chữ, không dùng logo. Sản phẩm ở beat 06 câu 0–4 (voice có sẵn, còn đọc "Semantix": cần re-voice).
   Khách hàng tư vấn chỉ nói theo ngành (xưởng may, phòng khám, XNK), không tên. Số trong mock là minh hoạ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "hanh-trinh-cong-cu");
joinPhrase(TM, ["Gu-gồ", "Síts"], "Google Sheets");
joinPhrase(TM, ["Pao-ơ", "Bi-Ai"], "Power BI");
joinPhrase(TM, ["Đây-ta", "Sờ-tu-đi-ô"], "Data Studio");
const TOOLS = [["Excel", EMERALD], ["Google Sheets", EMERALD], ["Power BI", AMBER], ["Data Studio", SKY], ["Superset", ROSE], ["Metabase", SKY], ["Nocobase", C.acc]] as const;

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const ToolChip: React.FC<{ name: string; c: string; dim?: boolean }> = ({ name, c, dim }) => (
  <div style={{ padding: "14px 26px", borderRadius: 14, background: "#fff", border: `3px solid ${c}`, font: `700 32px ${FONT}`, color: c, opacity: dim ? 0.35 : 1, whiteSpace: "nowrap" }}>{name}</div>
);
const Wall: React.FC<{ at: number; x: number; y: number; h?: number }> = ({ at, x, y, h = 120 }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 12, 0, 1);
  return <div style={{ position: "absolute", left: x, top: y + h * (1 - k), width: 18, height: h * k, borderRadius: 4, background: `repeating-linear-gradient(0deg, ${SLATE} 0 18px, #A8A29E 18px 22px)` }} />;
};

/* ---------- 00. Mười năm, bảy công cụ, bảy bức tường ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const walls = f >= s(b, 9);
  return (
    <>
      <Phase from={0} to={s(b, 10) - 2}>
        <Mid at={0} top={170} size={42} color={C.ink2}>Mười năm làm dữ liệu · đủ thứ công cụ</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 22, padding: "0 160px" }}>
          {TOOLS.map(([n, c], i) => (
            <Pop key={n} at={s(b, 1 + i)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 22 }}>
              <ToolChip name={n} c={c} />
              {walls && i < TOOLS.length - 1 && <BrickWall at={s(b, 9, i * 0.15)} w={30} h={72} />}
            </Pop>
          ))}
        </div>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 620, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Mỗi cái, từng tin là điểm dừng</Tag></Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 700, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Mỗi cái, đều đụng một bức tường 🧱</Tag></Pop>
      </Phase>
      <Phase from={s(b, 10)}>
        <Mid at={s(b, 10)} top={280} size={44} color={C.ink2}>Thứ gỡ được mọi bức tường đó…</Mid>
        <Big at={s(b, 11)} top={390} size={80}>lại <Acc>chẳng phải một công cụ</Acc> nào.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Excel ---------- */
const Sheet: React.FC<{ rows: number; frozen?: boolean }> = ({ rows, frozen }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, overflow: "hidden", position: "relative" }}>
    <div style={{ display: "grid", gridTemplateColumns: "60px repeat(5, 1fr)", background: "#F0FDF4" }}>
      {["", "A", "B", "C", "D", "E"].map((h, i) => <div key={i} style={{ padding: "6px 10px", font: `600 18px ${FONT}`, color: C.ink3, borderRight: `1px solid ${C.line}` }}>{h}</div>)}
    </div>
    {Array.from({ length: rows }, (_, r) => (
      <div key={r} style={{ display: "grid", gridTemplateColumns: "60px repeat(5, 1fr)", borderTop: `1px solid ${C.line}` }}>
        <div style={{ padding: "6px 10px", font: `500 18px ${FONT}`, color: C.ink3, background: C.bg2 }}>{frozen ? 48211 + r : r + 1}</div>
        {[0, 1, 2, 3, 4].map((c) => <div key={c} style={{ padding: "6px 10px", font: `500 18px ${FONT}`, borderRight: `1px solid ${C.line}` }}>{c === 4 ? `${(r * 53 + c * 17) % 900 + 100}k` : c === 0 ? `0${(r % 9) + 1}/03` : ""}</div>)}
      </div>
    ))}
    {frozen && <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", justifyContent: "center", font: `700 34px ${FONT}`, color: C.ink2 }}>⏳ (Không phản hồi)</div>}
  </div>
);
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 180, top: 180, width: 820 }}><Sheet rows={10} /></Pop>
        <Pop at={0} style={{ left: 1080, top: 190, font: `800 80px ${DISPLAY}`, color: EMERALD }}>Excel</Pop>
        <Pop at={s(b, 1)} style={{ left: 1080, top: 310 }}><Tag color={C.ink} bg={C.bg2} size={30}>❤ Mê nó thật lòng</Tag></Pop>
        <div style={{ position: "absolute", left: 1080, top: 390, display: "flex", flexDirection: "column", gap: 14 }}>
          {[["Ai", "Ai cũng mở được"], ["gõ", "Gõ gì cũng được"], ["hỏi", "Hỏi gì là có ngay"]].map(([k, t]) => <Pop key={k} at={w(b, 2, k)} style={{ position: "relative", font: `600 32px ${FONT}` }}>✓ {t}</Pop>)}
        </div>
        <Pop at={s(b, 3)} style={{ left: 1080, top: 600, width: 640 }}><Card style={{ padding: 24, font: `600 28px ${FONT}` }}>Nơi mình học tư duy dữ liệu · <span style={{ color: C.acc }}>tới giờ vẫn biết ơn</span></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Pop at={s(b, 5)} style={{ left: 180, top: 180, width: 820 }}><Sheet rows={10} frozen /></Pop>
        <Pop at={s(b, 5)} style={{ left: 1080, top: 230, font: `800 64px ${DISPLAY}` }}>Vài chục nghìn dòng</Pop>
        <Pop at={s(b, 6)} style={{ left: 1080, top: 340 }}><Tag color={C.bad} bg="#FEF2F2" size={34}>Treo máy</Tag></Pop>
        <Pop at={s(b, 7)} style={{ left: 1080, top: 430, font: `600 36px ${FONT}`, color: C.ink2 }}>Gõ một ô · chờ <b style={{ color: C.ink }}>5 giây</b></Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", gap: 50 }}>
          {[["Kế toán", "1,82 tỷ"], ["Sale", "2,05 tỷ"], ["Kho", "1,64 tỷ"]].map(([who, v], i) => (
            <Pop key={who} at={s(b, 8, i * 0.4)} style={{ position: "relative" }}><Card style={{ padding: "28px 44px", textAlign: "center" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>{who}</div><div style={{ font: `800 54px ${DISPLAY}`, marginTop: 6 }}>{v}</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>doanh thu</div></Card></Pop>
          ))}
        </div>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 470, textAlign: "center", font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
        <Mid at={s(b, 9)} top={540} size={40} color={C.ink2}>Không ai sai.</Mid>
        <Big at={s(b, 10)} top={620} size={56}>Chữ “doanh thu” <Acc>chưa ai định nghĩa một lần</Acc>.</Big>
      </Phase>
    </>
  );
};

/* ---------- 02. Dashboard ---------- */
const Dash: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const hs = [0.5, 0.72, 0.6, 0.88, 0.7, 0.95];
  return (
    <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 16, padding: 26, boxShadow: "0 16px 48px -16px rgba(12,10,9,.2)" }}>
      <div style={{ display: "flex", gap: 16 }}>
        {[["Doanh thu", "4,2 tỷ"], ["Đơn", "12.480"], ["Khách mới", "1.930"]].map(([k, v]) => <div key={k} style={{ flex: 1, background: C.bg2, borderRadius: 10, padding: "12px 16px" }}><div style={{ font: `500 18px ${FONT}`, color: C.ink3 }}>{k}</div><div style={{ font: `700 30px ${FONT}` }}>{v}</div></div>)}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 220, marginTop: 22 }}>
        {hs.map((h, i) => <div key={i} style={{ flex: 1, height: 220 * h * lerp(f, at + i * 3, at + 18 + i * 3, 0, 1), background: i === 5 ? C.acc : "#C4B5FD", borderRadius: 6 }} />)}
      </div>
    </div>
  );
};
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 200, top: 170, display: "flex", gap: 18 }}><ToolChip name="Power BI" c={AMBER} /><ToolChip name="Data Studio" c={SKY} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 200, top: 290, width: 820 }}><Dash at={s(b, 1)} /></Pop>
        <Pop at={s(b, 1, 2)} style={{ left: 200, top: 720, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
        <div style={{ position: "absolute", left: 1100, top: 320, display: "flex", flexDirection: "column", gap: 20 }}>
          {[[2, "🖱 Bấm vào là lọc"], [3, "🌅 Sáng ra số đã mới"], [4, "🔗 Một link, cả công ty xem"]].map(([i, t]) => <Pop key={i as number} at={s(b, i as number)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}>{t}</Tag></Pop>)}
        </div>
        <Pop at={s(b, 1, 1.5)} style={{ left: 1100, top: 220, font: `700 38px ${FONT}` }}>Mừng phát khóc 🥲</Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 9) - 2}>
        <Mid at={s(b, 5)} top={180} size={40} color={C.ink2}>Mình tưởng xong. Cho tới khi sếp hỏi…</Mid>
        <Pop at={s(b, 6)} style={{ left: 460, top: 300, width: 1000 }}><Card style={{ padding: 30, font: `600 36px ${FONT}` }}>👔 “Doanh thu khách cũ quay lại, theo từng tỉnh?”<div style={{ font: `500 24px ${FONT}`, color: C.bad, marginTop: 10 }}>dashboard chưa dựng sẵn</div></Card></Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 520, textAlign: "center" }}><Tag size={34}>“Để em về dựng thêm.”</Tag></Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <Big at={s(b, 9)} top={220} size={60}>Nút cổ chai <Acc c={C.bad}>không mất đi</Acc>.</Big>
        <Pop at={s(b, 10)} style={{ left: 420, top: 420, width: 400 }}><Card style={{ padding: 30, textAlign: "center" }}><Icon name="doc" size={90} color={SKY} /><div style={{ font: `700 32px ${FONT}` }}>Cái file</div></Card></Pop>
        <Arrow at={s(b, 10, 1)} x={850} y={510} w={220} color={C.bad} />
        <Pop at={s(b, 11)} style={{ left: 1100, top: 420, width: 400 }}><Card style={{ padding: 30, textAlign: "center", borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}><Person size={96} raise mood="worried" shirt={C.bad} /><div style={{ font: `700 32px ${FONT}`, color: C.bad }}>Chính mình</div></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Mã nguồn mở ---------- */
const Disk: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const p = lerp(f, at, at + 30, 62, 100);
  return (
    <div style={{ width: 640 }}>
      <div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}` }}><span>💽 Ổ đĩa server</span><span style={{ color: p >= 99 ? C.bad : C.ink }}>{Math.round(p)}%</span></div>
      <div style={{ height: 34, borderRadius: 8, background: C.bg2, marginTop: 10, overflow: "hidden" }}><div style={{ width: `${p}%`, height: "100%", background: p >= 99 ? C.bad : AMBER }} /></div>
    </div>
  );
};
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={170} size={42} color={C.ink2}>Tìm tới mã nguồn mở</Mid>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", gap: 22 }}><ToolChip name="Superset" c={ROSE} /><ToolChip name="Metabase" c={SKY} /></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 30 }}>
          {[["Cài", "stopwatch", "15 phút cài"], ["license", "money", "0đ license"], ["dữ", "monitor", "Dữ liệu trên máy mình"]].map(([k, ic, t]) => (
            <Pop key={k} at={w(b, 2, k)} style={{ position: "relative" }}><Card style={{ padding: "26px 34px", textAlign: "center", width: 340 }}><Icon name={ic as any} size={80} color={EMERALD} /><div style={{ font: `700 30px ${FONT}`, marginTop: 6 }}>{t}</div></Card></Pop>
          ))}
        </div>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag size={30}>Cảm giác tự chủ có thật · quý tới giờ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 8) - 2}>
        <Pop at={s(b, 4)} style={{ left: 200, top: 200, font: `600 34px ${FONT}`, color: C.ink2 }}>Tháng thứ ba · đêm trước ngày họp</Pop>
        <Pop at={s(b, 4)} style={{ left: 200, top: 270, display: "flex", alignItems: "center", gap: 30 }}><Server at={s(b, 4, 1)} size={130} /><Disk at={s(b, 4, 1)} /></Pop>
        <Pop at={s(b, 5)} style={{ left: 200, top: 430, width: 640 }}><Card style={{ padding: 26, background: "#1C1917", color: "#E7E5E4", font: `500 22px/1.6 'DejaVu Sans Mono', monospace` }}>$ du -sh /var/log<br />$ rm app-2026-*.log<br /><span style={{ color: "#FCA5A5" }}>No space left on device</span></Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1100, top: 250, display: "flex", alignItems: "center", gap: 24, font: `800 140px ${DISPLAY}` }}><Icon name="clock" size={150} color={C.acc} />1:00</Pop>
        <Pop at={s(b, 6)} style={{ left: 1100, top: 470, width: 640 }}><Card style={{ padding: 28 }}><div style={{ font: `600 32px ${FONT}` }}>Công cụ: <span style={{ color: C.ok }}>miễn phí</span></div><Pop at={s(b, 7)} style={{ position: "relative", font: `600 32px ${FONT}`, marginTop: 10 }}>Đêm đó của mình: <span style={{ color: C.bad }}>không</span></Pop></Card></Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Mid at={s(b, 8)} top={280} size={46} color={C.ink2}>Chi phí không biến mất đâu…</Mid>
        <Big at={s(b, 9)} top={390} size={90} color={C.acc}>nó chỉ dời chỗ.</Big>
      </Phase>
    </>
  );
};

/* ---------- 04. Tư vấn chuyển đổi số ---------- */
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={160} size={40} color={C.ink2}>Song song: tư vấn chuyển đổi số</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
          {[["Google", "Google Sheets", EMERALD], ["AppSheet", "AppSheet", SKY], ["Nocobase", "Nocobase", C.acc]].map(([k, n, c], i) => (
            <Pop key={k} at={w(b, 1, k)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 20 }}>{i > 0 && <span style={{ font: `700 40px ${FONT}`, color: C.ink3 }}>→</span>}<ToolChip name={n} c={c} /></Pop>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 36 }}>
          {[["xưởng", "spool", "Xưởng may"], ["phòng", "stethoscope", "Phòng khám"], ["xuất", "ship", "Xuất nhập khẩu"]].map(([k, ic, t]) => (
            <Pop key={k} at={w(b, 2, k)} style={{ position: "relative" }}><Card style={{ padding: "26px 40px", textAlign: "center", width: 320 }}><Icon name={ic as any} size={84} color={C.acc} /><div style={{ font: `700 32px ${FONT}`, marginTop: 6 }}>{t}</div></Card></Pop>
          ))}
        </div>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag size={30}>Mỗi nghề một cách tổ chức số liệu</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={170} size={38} color={C.ink2}>Điều không phần mềm nào dạy được</Mid>
        <Pop at={s(b, 6)} style={{ left: 240, right: 240, top: 330, borderTop: `6px dashed ${C.bad}` }}><span /></Pop>
        <Pop at={s(b, 6)} style={{ left: 240, top: 270, font: `700 34px ${FONT}`, color: C.bad }}>cái trần</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 28 }}>
          {TOOLS.map(([n, c], i) => (
            <Pop key={n} at={s(b, 5, i * 0.12)} style={{ position: "relative" }}>
              <div style={{ width: 170, height: 340, borderRadius: 14, background: c + "22", border: `3px solid ${c}`, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 14, font: `700 24px ${FONT}`, color: c, textAlign: "center" }}>{n}</div>
            </Pop>
          ))}
        </div>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 770, textAlign: "center", font: `600 32px ${FONT}` }}>Công cụ nào cũng mạnh · <span style={{ color: C.bad }}>cái trần giống nhau lạ kỳ</span></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Gọi tên cái trần ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Mid at={0} top={150} size={38} color={C.ink2}>Lùi lại nhìn cả mười năm</Mid>
        <Pop at={s(b, 4)} style={{ left: 260, right: 260, top: 230 }}>
          <Card style={{ padding: 30, textAlign: "center", borderColor: C.acc, borderWidth: 2, borderStyle: "solid", background: "#FBF8FF" }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Nằm cao hơn mọi công cụ</div>
            <Pop at={s(b, 5)} style={{ position: "relative", font: `800 44px/1.3 ${DISPLAY}`, marginTop: 8 }}>Bạn đang <Acc>đo cái gì</Acc>, trong <Acc>ngữ cảnh nào</Acc>?</Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 260, right: 260, top: 470, borderTop: `4px dashed ${C.line}` }}><span /></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 22 }}>
          {[["Excel", EMERALD], ["Power BI", AMBER], ["Superset", ROSE]].map(([n, c], i) => <Pop key={n} at={s(b, 2, i * 0.8)} style={{ position: "relative" }}><ToolChip name={n} c={c} /></Pop>)}
        </div>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `600 34px ${FONT}` }}>Không cái nào thua vì yếu · <Pop at={s(b, 3)} style={{ position: "relative", display: "inline-block", color: C.ok }}>cái nào cũng giỏi</Pop></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Big at={s(b, 6)} top={190} size={52}>Doanh thu: <Acc>chốt đơn</Acc> hay <Acc>đã thu tiền</Acc>?</Big>
        <Mid at={s(b, 7)} top={300} size={44}>Có gồm phí ship chưa?</Mid>
        <Pop at={s(b, 9)} style={{ left: 380, top: 440, width: 520 }}><Card style={{ padding: 30, textAlign: "center", opacity: 0.6 }}><Icon name="laptop" size={90} color={SKY} /><div style={{ font: `700 30px ${FONT}` }}>Không nằm trong phần mềm</div></Card></Pop>
        <Pop at={s(b, 10)} style={{ left: 1020, top: 440, width: 520 }}><Card style={{ padding: 30, textAlign: "center", borderColor: C.acc, borderWidth: 2, borderStyle: "solid" }}><Icon name="brain" size={90} color={C.acc} /><div style={{ font: `700 30px ${FONT}`, color: C.accInk }}>Nằm trong đầu người hiểu nghề</div></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 06. Semanio: đứng trên vai các công cụ (voice có sẵn) ---------- */
const B06: React.FC = () => {
  const b = "06";
  const base = [["tự", "Tự do hỏi", "Excel", EMERALD], ["kỷ", "Kỷ luật mô hình hoá", "Power BI", AMBER], ["quyền", "Quyền làm chủ dữ liệu", "Superset", ROSE]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", font: `800 90px ${DISPLAY}` }}><ProductLogo size={84} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 290, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink2 }}>Không để chê công cụ cũ · <b style={{ color: C.ink }}>đứng trên vai chúng</b></Pop>
        <Pop at={s(b, 4)} style={{ left: 360, right: 360, top: 400 }}>
          <div style={{ background: C.acc, color: "#fff", borderRadius: 16, padding: "22px 30px", textAlign: "center" }}>
            <div style={{ font: `800 36px ${FONT}` }}>Tầng ngữ cảnh</div>
            <div style={{ font: `500 24px ${FONT}`, opacity: 0.9, marginTop: 4 }}>câu hỏi tiếng Việt không bị trả về con số sai mà trông rất tròn</div>
          </div>
        </Pop>
        <div style={{ position: "absolute", left: 360, right: 360, top: 560, display: "flex", gap: 20 }}>
          {base.map(([k, t, n, c]) => (
            <Pop key={k} at={w(b, 3, k)} style={{ position: "relative", flex: 1 }}>
              <div style={{ background: "#fff", border: `3px solid ${c}`, borderRadius: 14, padding: "22px 18px", textAlign: "center", height: 150 }}>
                <div style={{ font: `700 30px ${FONT}` }}>{t}</div><div style={{ font: `600 24px ${FONT}`, color: c, marginTop: 8 }}>của {n}</div>
              </div>
            </Pop>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={290} size={64}>Đây <Acc c={C.bad}>không phải</Acc> video bán hàng.</Big>
        <Mid at={s(b, 6)} top={420} size={40} color={C.ink2}>Sợi chỉ đỏ ở dưới mới là thứ đáng mang về 🧵</Mid>
      </Phase>
    </>
  );
};

/* ---------- 07. Sợi chỉ đỏ + outro ---------- */
const B07: React.FC = () => {
  const b = "07";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={200} size={40} color={C.ink2}>Theo mình từ thời Google Sheets? Đừng bỏ mấy mẹo cũ</Mid>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 290, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Vẫn đúng · vẫn dùng tốt</Tag></Pop>
        <Mid at={s(b, 2)} top={400} size={40} color={C.ink2}>Sắp tới: thứ nằm trước mọi công cụ</Mid>
        <Big at={s(b, 3)} top={480} size={82} color={C.acc}>Cách tư duy về số.</Big>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Pop at={s(b, 4)} style={{ left: 560, top: 230, width: 800 }}><Card style={{ padding: 32, textAlign: "center" }}><div style={{ font: `700 40px ${FONT}` }}>Mỗi tuần · một khái niệm</div><div style={{ font: `500 30px ${FONT}`, color: C.ink2, marginTop: 10 }}>gọn trong vài phút · chuyện công sở Việt gặp thật</div></Card></Pop>
        <Mid at={s(b, 5)} top={460} size={38} color={C.ink2}>Sợi chỉ đỏ chỉ có một:</Mid>
        <Big at={s(b, 6)} top={530} size={80} color={C.acc}>👑 Ngữ cảnh là vua.</Big>
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Excel" },
  "02": { S: B02, tag: "Dashboard" },
  "03": { S: B03, tag: "Mã nguồn mở" },
  "04": { S: B04, tag: "Tư vấn" },
  "05": { S: B05, tag: "Cái trần" },
  "06": { S: B06, brand: (f) => (f < s("06", 5) ? "semanio" : "lab") },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HANHTRINH = LV.total;
export const LongHanhTrinh = LV.Video;
