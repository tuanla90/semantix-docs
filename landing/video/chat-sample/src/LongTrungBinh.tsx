import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Arrow, Sent,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import TJ from "../../videos/trung-binh-noi-doi/timings.json";
import BJ from "../../videos/trung-binh-noi-doi/beats.json";
import EST05b from "./est/trung-binh-noi-doi-05b.json";

/* BẢN DÀI "Trung bình nói dối" (slug trung-binh-noi-doi), dựng theo voice thật.
   Chị chủ shop = tình huống minh hoạ (ghi rõ trên hình). Số theo lời thoại: 500k, 600k, 150k, đơn sỉ 10tr, +300%.
   Bảng Simpson là số minh hoạ tự dựng cho đúng nghịch lý.
   Claim 05b: vi/dashboards/charts.md §13 (Reference Lines Average/Median), vi/ai-chat/metric-diagnostics.md. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "trung-binh-noi-doi", [{ est: EST05b as Est, after: "05" }]);

/** phụ đề: gộp cụm phiên âm nhiều chữ về chính tả đúng ("mê đi ừn" → median, "xim sần" → Simpson) */
const joinPhrase = (tm: Record<string, Sent[]>, parts: string[], to: string) => {
  for (const sents of Object.values(tm)) for (const st of sents) {
    const ws = st.words;
    for (let i = 0; i + parts.length <= ws.length; i++) {
      const last = ws[i + parts.length - 1].w;
      const ok = parts.every((p, j) => (j === parts.length - 1 ? ws[i + j].w.replace(/[.,:?!]+$/, "") : ws[i + j].w) === p);
      if (!ok) continue;
      const punct = last.slice(parts[parts.length - 1].length);
      ws[i] = { ...ws[i], w: to + punct };
      for (let j = 1; j < parts.length; j++) ws[i + j] = { ...ws[i + j], w: "" };
    }
  }
};
joinPhrase(TM, ["mê", "đi", "ừn"], "median");
joinPhrase(TM, ["xim", "sần"], "Simpson");

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
/** biểu đồ cột phân phối giá trị đơn, có vạch mean (và median nếu có) */
const HIST = [6, 22, 30, 18, 9, 5, 3, 2, 1, 1, 1, 2];
const Hist: React.FC<{ at: number; left: number; top: number; meanAt?: number; medAt?: number; w?: number }> = ({ at, left, top, meanAt, medAt, w: W = 1000 }) => {
  const f = useCurrentFrame();
  const bw = W / HIST.length;
  return (
    <div style={{ position: "absolute", left, top, width: W, height: 360 }}>
      {HIST.map((v, i) => {
        const k = lerp(f, at + i * 2, at + i * 2 + 14, 0, 1);
        return <div key={i} style={{ position: "absolute", left: i * bw + 4, bottom: 40, width: bw - 8, height: v * 9 * k, background: i <= 3 ? C.acc : C.accSoft, borderRadius: "6px 6px 0 0" }} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 38, borderTop: `2px solid ${C.line}` }} />
      {["0", "250k", "500k", "750k", "1tr", "5tr+"].map((t, i) => <div key={t} style={{ position: "absolute", bottom: 0, left: (i / 5) * W - 30, width: 60, textAlign: "center", font: `500 20px ${FONT}`, color: C.ink3 }}>{t}</div>)}
      {meanAt !== undefined && f >= meanAt && (
        <div style={{ position: "absolute", left: 0.4 * W, top: -20, bottom: 40, borderLeft: `4px dashed ${C.bad}` }}>
          <span style={{ position: "absolute", left: 10, top: -10, font: `700 26px ${FONT}`, color: C.bad, whiteSpace: "nowrap" }}>Trung bình 500k</span>
        </div>
      )}
      {medAt !== undefined && f >= medAt && (
        <div style={{ position: "absolute", left: 0.12 * W, top: 40, bottom: 40, borderLeft: `4px solid ${C.ok}` }}>
          <span style={{ position: "absolute", left: 10, top: -10, font: `700 26px ${FONT}`, color: C.ok, whiteSpace: "nowrap" }}>Trung vị 150k</span>
        </div>
      )}
    </div>
  );
};
const Person: React.FC<{ at: number; v: string; hl?: boolean; big?: boolean; dim?: boolean }> = ({ at, v, hl, big, dim }) => (
  <Pop at={at} style={{ position: "relative" }}>
    <div style={{ width: 130, textAlign: "center", opacity: dim ? 0.35 : 1 }}>
      <div style={{ font: `400 ${big ? 84 : 64}px ${FONT}` }}>{big ? "🧔" : "🙂"}</div>
      <div style={{ font: `700 26px ${FONT}`, color: hl ? "#fff" : big ? C.bad : C.ink, background: hl ? C.ok : "transparent", borderRadius: 10, padding: "2px 0" }}>{v}</div>
    </div>
  </Pop>
);

/* ---------- 00. 500 nghìn mỗi đơn ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Báo cáo cuối tháng: khách chi trung bình</Pop>
        <Big at={0} top={240} size={140}>500.000đ<span style={{ font: `600 50px ${FONT}`, color: C.ink3 }}> / đơn</span></Big>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 460, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={28}>Chủ shop mỹ phẩm · tình huống minh hoạ</Tag></Pop>
        <Mid at={s(b, 3)} top={540} size={46}>“Khách mình <Acc>sộp</Acc> thật!”</Mid>
        <Pop at={s(b, 4)} style={{ left: 660, top: 650, width: 600 }}><Card style={{ padding: "22px 30px", display: "flex", gap: 20, alignItems: "center" }}><span style={{ font: `400 56px ${FONT}` }}>📦</span><div style={{ font: `600 32px ${FONT}` }}>Nhập lô combo cao cấp ~600k</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `700 44px ${FONT}` }}>Một tháng sau: lô combo <span style={{ color: C.bad }}>nằm đắp chiếu</span></Pop>
        <Hist at={s(b, 6)} left={460} top={300} meanAt={s(b, 6, 2)} />
        <Pop at={w(b, 6, "trăm")} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}><Tag size={30}>Phần lớn khách chỉ chi quanh 150k</Tag></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Big at={s(b, 7)} top={300} size={58}>500k không sai <Acc c={C.ok}>một ly về số học</Acc>.</Big>
        <Big at={s(b, 8)} top={430} size={80} color={C.bad}>Đúng, mà vẫn đánh lừa.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Mean dễ bị bắt nạt ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const meanK = lerp(f, w(b, 6, "phình"), w(b, 6, "phình") + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={200} size={50}>500k ở đâu ra?</Mid>
        <Pop at={s(b, 1)} style={{ left: 560, top: 330, width: 800 }}>
          <Card style={{ padding: 34, display: "flex", gap: 28, alignItems: "center" }}>
            <span style={{ font: `400 90px ${FONT}` }}>🧔</span>
            <div><div style={{ font: `700 40px ${FONT}` }}>Vài đơn sỉ</div><div style={{ font: `500 30px ${FONT}`, color: C.ink2, marginTop: 6 }}>người bán lại, ôm 5–10 triệu một lần</div></div>
          </Card>
        </Pop>
        <Pop at={w(b, 2, "kéo")} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Kéo lệch cả mặt bằng</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 180, textAlign: "center" }}><Tag size={30}>Chỗ mình hay nhầm</Tag></Pop>
        <Big at={s(b, 4)} top={270} size={64}>“Trung bình” = <Acc>mean</Acc></Big>
        <Mid at={w(b, 4, "cộng")} top={380} size={40} color={C.ink2}>cộng hết lại rồi chia đều</Mid>
        <Big at={s(b, 5)} top={500} size={60} color={C.bad}>Mà mean thì dễ bị bắt nạt lắm.</Big>
      </Phase>
      <Phase from={s(b, 6)}>
        <div style={{ position: "absolute", left: 160, top: 250, display: "flex", gap: 22, alignItems: "flex-end" }}>
          {Array.from({ length: 9 }, (_, i) => <Person key={i} at={s(b, 6, i * 0.12)} v="150k" dim={f >= s(b, 7) && false} />)}
          <Person at={w(b, 6, "mười")} v="10tr" big />
        </div>
        <Pop at={w(b, 6, "phình")} style={{ left: 0, right: 0, top: 520, textAlign: "center" }}>
          <div style={{ font: `600 34px ${FONT}`, color: C.ink2 }}>Mean của 10 đơn</div>
          <div style={{ font: `800 90px ${DISPLAY}`, color: C.bad }}>{(0.15 + meanK * (1.135 - 0.15)).toFixed(2).replace(".", ",")} triệu</div>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 740, textAlign: "center" }}><Tag color={C.ink} bg="#FEF9C3" size={30}>9/10 khách chẳng dính gì tới con số đó, vậy mà nó đại diện cả tệp</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Median ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const huge = f >= w(b, 1, "trăm");
  const vals = ["90k", "120k", "140k", "150k", "150k", "150k", "160k", "180k", "200k", huge ? "100tr" : "10tr"];
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Big at={0} top={150} size={60}>La bàn tỉnh hơn: <Acc c={C.ok}>median</Acc> · trung vị</Big>
        <Mid at={s(b, 2)} top={260} size={36} color={C.ink2}>Xếp từ thấp lên cao, người <b style={{ color: C.ink }}>đứng chính giữa</b> chi bao nhiêu?</Mid>
        <div style={{ position: "absolute", left: 160, top: 360, display: "flex", gap: 22, alignItems: "flex-end" }}>
          {vals.map((v, i) => <Person key={i} at={s(b, 3, i * 0.1)} v={v} big={i === 9} hl={f >= s(b, 3, 2) && (i === 4 || i === 5)} />)}
        </div>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 620, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Ông sỉ 10 triệu hay 100 triệu, người giữa vẫn 150k</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 710, textAlign: "center", font: `700 40px ${FONT}` }}>Median ở shop này ≈ <span style={{ color: C.ok }}>150k</span></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        {[["Mean", "tổng chia đều", C.bad, s(b, 6)], ["Median", "người ở giữa thật sự thế nào", C.ok, s(b, 7)]].map(([n, d, c, at], i) => (
          <Pop key={n as string} at={at as number} style={{ left: 300 + i * 680, top: 240, width: 620 }}>
            <Card style={{ padding: 36, textAlign: "center" }}><div style={{ font: `800 56px ${DISPLAY}`, color: c as string }}>{n}</div><div style={{ font: `500 32px ${FONT}`, color: C.ink2, marginTop: 10 }}>{d}</div></Card>
          </Pop>
        ))}
        <Big at={s(b, 8)} top={520} size={56}>Dữ liệu lệch, <Acc c={C.ok}>median</Acc> mới là đứa nói thật.</Big>
      </Phase>
    </>
  );
};

/* ---------- 03. Mean + median cạnh nhau; phần trăm trên nền nhỏ ---------- */
const Pair: React.FC<{ at: number; x: number; mean: string; med: string; ok: boolean; note: string }> = ({ at, x, mean, med, ok, note }) => (
  <Pop at={at} style={{ left: x, top: 300, width: 640 }}>
    <Card style={{ padding: 34, borderColor: ok ? C.line : C.bad, borderWidth: 2, borderStyle: "solid" }}>
      <div style={{ display: "flex", justifyContent: "space-around", font: `800 52px ${DISPLAY}` }}>
        <div style={{ textAlign: "center" }}><div style={{ font: `600 24px ${FONT}`, color: C.ink3 }}>Mean</div>{mean}</div>
        <div style={{ textAlign: "center" }}><div style={{ font: `600 24px ${FONT}`, color: C.ink3 }}>Median</div>{med}</div>
      </div>
      <div style={{ textAlign: "center", marginTop: 20 }}><Tag color={ok ? C.ok : C.bad} bg={ok ? "#ECFDF5" : "#FEF2F2"} size={28}>{note}</Tag></div>
    </Card>
  </Pop>
);
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag size={30}>Mẹo dùng được ngay</Tag></Pop>
        <Mid at={s(b, 1)} top={210} size={44}>Đừng nhìn mean một mình: <Acc>xem cạnh median</Acc></Mid>
        <Pair at={s(b, 3)} x={280} mean="480k" med="470k" ok note="Sát nhau → dữ liệu cân, mean ổn" />
        <Pair at={s(b, 4)} x={1000} mean="1tr" med="150k" ok={false} note="🚨 Lệch xa → có đuôi dài, có ngoại lai" />
        <Pop at={s(b, 3)} style={{ left: 280, top: 600, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={160} size={38} color={C.ink2}>Kẻ nói dối thứ hai: <b style={{ color: C.ink }}>phần trăm trên nền nhỏ</b></Mid>
        <Pop at={s(b, 9)} style={{ left: 460, top: 290, width: 1000 }}>
          <div style={{ display: "flex", gap: 40, alignItems: "flex-end", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}><div style={{ font: `400 60px ${FONT}` }}>🧾</div><div style={{ font: `600 28px ${FONT}` }}>Tháng trước: 1 đơn</div></div>
            <div style={{ font: `700 50px ${FONT}`, color: C.ink3, marginBottom: 30 }}>→</div>
            <div style={{ textAlign: "center" }}><div style={{ font: `400 60px ${FONT}` }}>🧾🧾🧾🧾</div><div style={{ font: `600 28px ${FONT}` }}>Tháng này: 4 đơn</div></div>
          </div>
        </Pop>
        <Big at={s(b, 10)} top={480} size={110} color={C.bad}>+300% 🚀</Big>
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag color={C.ink} bg="#FEF9C3" size={34}>Hoá ra thêm đúng 3 cái đơn</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Hỏi số tuyệt đối; nghịch lý Simpson ---------- */
const SIM = [["Khách mới", "10/100 = 10%", "4/50 = 8%"], ["Khách cũ", "30/50 = 60%", "140/250 = 56%"], ["Gộp chung", "40/150 ≈ 27%", "144/300 = 48%"]];
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={250} size={44}>Nghe phần trăm gây sốc? Hỏi ngay <Acc>con số tuyệt đối</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 30 }}>
          <Tag color={C.ink} bg={C.bg2} size={36}>Tăng bao nhiêu đơn?</Tag><Tag color={C.ink} bg={C.bg2} size={36}>Trên bao nhiêu khách?</Tag>
        </Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 8) - 2}>
        <Mid at={s(b, 2)} top={140} size={36} color={C.ink2}>Cái bẫy cuối, có hẳn tên riêng</Mid>
        <Big at={s(b, 3)} top={190} size={60}>Nghịch lý <Acc>Simpson</Acc></Big>
        <Pop at={s(b, 4)} style={{ left: 410, top: 320, width: 1100 }}>
          <Card style={{ padding: "18px 34px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 1fr", font: `700 28px ${FONT}`, color: C.ink3, padding: "10px 0", borderBottom: `1px solid ${C.line}` }}>
              <div>Tỉ lệ chốt</div><div style={{ color: SKY }}>Kênh A</div><div style={{ color: AMBER }}>Kênh B</div>
            </div>
            {SIM.map(([g, a, bb], r) => (
              <Pop key={g} at={r < 2 ? w(b, 5, r === 0 ? "mới" : "cũ") : s(b, 7)} style={{ position: "relative" }}>
                <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 1fr", font: `600 32px ${FONT}`, padding: "14px 0", borderBottom: r < 2 ? `1px solid ${C.line}` : undefined, background: r === 2 ? C.bg2 : undefined }}>
                  <div>{g}</div>
                  <div style={{ color: r < 2 ? C.ok : C.bad }}>{a} {r < 2 ? "✓" : "✕"}</div>
                  <div>{bb}</div>
                </div>
              </Pop>
            ))}
          </Card>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>A thắng cả hai nhóm… mà gộp lại thua · số minh hoạ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Mid at={s(b, 8)} top={190} size={42}>Con số gộp <Acc>giấu mất tỷ trọng</Acc> từng nhóm</Mid>
        <div style={{ position: "absolute", left: 560, top: 330, display: "flex", gap: 60, alignItems: "flex-end" }}>
          <Pop at={s(b, 8, 1.5)} style={{ position: "relative" }}><div style={{ width: 160, height: 180, background: SKY, borderRadius: "0 0 30px 30px" }} /></Pop>
          <Pop at={s(b, 8, 2)} style={{ position: "relative", font: `800 60px ${FONT}`, color: C.ink3, marginBottom: 60 }}>+</Pop>
          <Pop at={s(b, 8, 2)} style={{ position: "relative" }}><div style={{ width: 160, height: 180, background: AMBER, borderRadius: "0 0 30px 30px" }} /></Pop>
          <Pop at={s(b, 8, 3.5)} style={{ position: "relative", font: `800 60px ${FONT}`, color: C.ink3, marginBottom: 60 }}>=</Pop>
          <Pop at={s(b, 8, 3.5)} style={{ position: "relative" }}><div style={{ width: 200, height: 220, background: "#84A98C", borderRadius: "0 0 30px 30px", display: "grid", placeItems: "center", font: `800 70px ${FONT}`, color: "#fff" }}>?</div></Pop>
        </div>
        <Pop at={s(b, 8, 4.5)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `500 32px ${FONT}`, color: C.ink2 }}>Trộn hai xô sơn rồi, chẳng còn biết xô nào màu gì</Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Bỏ bớt, không phải sai ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const flat = lerp(f, s(b, 1), s(b, 1) + 30, 0, 1);
  const traps = ["Mean bị kéo lệch", "% trên nền nhỏ", "Nghịch lý Simpson"];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={160} size={40} color={C.ink2}>Điểm chung của cả ba cái bẫy</Mid>
        <Phase from={0} to={s(b, 1, 1) - 1}>
          {traps.map((t, i) => (
            <Pop key={t} at={s(b, 0, 0.4 + i * 0.3)} style={{ left: [360, 760, 1160][i] * (1 - flat) + 800 * flat, top: 280 + i * 70 * (1 - flat) + 50 * flat }}>
              <Tag color={C.ink} bg={C.bg2} size={32}>{t}</Tag>
            </Pop>
          ))}
        </Phase>
        <Pop at={s(b, 1, 1)} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 90px ${DISPLAY}` }}>— 500k —</Pop>
        <Mid at={s(b, 1, 1.4)} top={460} size={34} color={C.ink2}>Câu chuyện nhiều lớp → một con số phẳng</Mid>
        <Big at={s(b, 2)} top={560} size={48}>Không nói dối vì <Strike at={s(b, 2, 1)}>sai</Strike>.</Big>
        <Big at={s(b, 3)} top={640} size={60} color={C.acc}>Nói dối vì bỏ bớt.</Big>
      </Phase>
      <Phase from={s(b, 4)}>
        <div style={{ position: "absolute", left: 560, top: 180, width: 800, height: 380, borderRadius: 24, background: "#fff", border: `1px solid ${C.line}`, overflow: "hidden" }}>
          {Array.from({ length: 90 }, (_, i) => {
            const x = (i * 97) % 760 + 20, y = (i * 53) % 340 + 20;
            const show = f >= s(b, 5);
            return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 18, borderRadius: 99, background: show ? [SKY, EMERALD, AMBER, ROSE][i % 4] : C.ink3, opacity: show ? 1 : 0.25 }} />;
          })}
        </div>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 590, textAlign: "center", font: `500 32px ${FONT}`, color: C.ink2 }}>Con số tóm tắt = ảnh chụp đám đông từ trên cao</Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag size={34}>“Cho tôi xem cả phân phối, cho tôi xem từng người.”</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Cài sẵn câu hỏi “cho xem phân phối” vào công cụ</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 360, top: 170, width: 1200 }}>
          <AppWindow title="Dashboard · Giá trị đơn" style={{ position: "relative" }}>
            <div style={{ position: "relative", height: 470 }}>
              <Hist at={s(b, 1, 0.5)} left={100} top={80} meanAt={w(b, 1, "trung")} medAt={w(b, 1, "vị")} />
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 380, top: 690 }}><Tag size={26}>Đường tham chiếu: Average + Median</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 1100, top: 690 }}><Tag color={C.bad} bg="#FEF2F2" size={26}>Lệch xa → có đuôi dài</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 410, top: 170, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>/metric-diagnostics doanh thu tháng 12 tăng vọt</UserBubble></div>
              <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20 }}>
                <div style={{ font: `600 28px ${FONT}`, marginBottom: 12 }}>Chế độ: Tập trung tỷ trọng</div>
                <div style={{ font: `500 28px/1.6 ${FONT}`, color: C.ink2 }}>• Phần lớn mức tăng đến từ <b style={{ color: C.ink }}>3 khách sỉ</b></div>
                <div style={{ font: `500 28px/1.6 ${FONT}`, color: C.ink2 }}>• Tách riêng: dịch chuyển cơ cấu vs hiệu suất từng nhóm</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={32}>Không dừng ở một con số phẳng: xem tiếp lớp bên dưới</Tag></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <OutroCard at={s(b, 6)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00, tag: "Tình huống minh hoạ" },
  "01": { S: B01, tag: "Mean" },
  "02": { S: B02, tag: "Median" },
  "03": { S: B03 },
  "04": { S: B04 },
  "05": { S: B05 },
  "05b": { S: B05b, brand: (f) => (f < s("05b", 6) ? "semanio" : "lab"), tag: "Dữ liệu minh hoạ" },
};
const LV = makeLongVideo(TM, BEATS, SCENES, { "min": "mean", "min,": "mean," });
export const TOTAL_TRUNGBINH = LV.total;
export const LongTrungBinh = LV.Video;
void EMERALD; void ROSE; void Arrow;
