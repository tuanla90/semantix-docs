import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Acc, Tag, Center, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import TJ from "../../videos/4-loai-thang-do-du-lieu/timings.json";
import BJ from "../../videos/4-loai-thang-do-du-lieu/beats.json";
import EST05b from "./est/4-loai-thang-do-du-lieu-05b.json";

/* BẢN DÀI "4 loại thang đo dữ liệu" (slug 4-loai-thang-do-du-lieu), dựng theo voice thật.
   Kiến thức 00–05 mang dấu kênh; sản phẩm ở beat 05b (lời mới, chưa thu voice → timings ước lượng) + outro.
   Số theo lời thoại: 3,4 sao, mã đơn TB 10.847, 4 tỷ = 2 × 2 tỷ. Số khác minh hoạ.
   Claim 05b: vi/studio/data-models.md (Data Type TEXT → lọc/nhóm/đếm; Description), vi/studio/metrics.md (SUM, COUNT_DISTINCT). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "4-loai-thang-do-du-lieu", [{ est: EST05b as Est, after: "05" }]);
const FIX = { "ếch": "Excel", "xeo,": "", "xeo": "", "ơ": "AVERAGE", "vơ": "", "rịt.": "", "rịt,": "", "rịt": "" };
const XL = "#107C41";
const LV_NAMES = ["Định danh", "Thứ bậc", "Khoảng", "Tỉ lệ"];
const LV_COL = [SKY, EMERALD, AMBER, C.acc];

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
/** cột bảng tính + công thức + kết quả */
const XlCol: React.FC<{ at: number; left: number; head: string; vals: string[]; formulaAt: number; resAt: number; res: string; bad?: boolean }> = ({ at, left, head, vals, formulaAt, resAt, res, bad }) => (
  <>
    <Pop at={at} style={{ left, top: 230, width: 520 }}>
      <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 14, overflow: "hidden", boxShadow: "0 12px 40px -12px rgba(12,10,9,.18)" }}>
        <div style={{ background: XL, color: "#fff", font: `600 22px ${FONT}`, padding: "10px 16px" }}>▦ {head}</div>
        {vals.map((v, i) => (
          <div key={i} style={{ height: 46, borderBottom: `1px solid ${C.line}`, background: "#EAF4EE", display: "flex", alignItems: "center", padding: "0 18px", font: `500 24px ${FONT}` }}>{v}</div>
        ))}
        <Pop at={formulaAt} style={{ position: "relative", height: 56, display: "flex", alignItems: "center", padding: "0 18px", font: `600 24px 'DejaVu Sans Mono', monospace`, color: XL, background: "#fff" }}>=AVERAGE( )</Pop>
      </div>
    </Pop>
    <Pop at={resAt} style={{ left, top: 650, width: 520, textAlign: "center" }}>
      <div style={{ font: `800 84px ${DISPLAY}`, color: bad ? C.bad : C.ink }}>{res}</div>
    </Pop>
  </>
);

/** cái thang 4 nấc, nấc `on` sáng lên; `upto` = đã hiện tới nấc nào */
const Ladder: React.FC<{ at: number; on: number; upto?: number; left?: number; step?: number }> = ({ at, on, upto = 3, left = 120, step = 0.5 }) => (
  <div style={{ position: "absolute", left, top: 200, width: 440, height: 600 }}>
    <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, width: 8, background: C.line, borderRadius: 4 }} />
    <div style={{ position: "absolute", right: 30, top: 0, bottom: 0, width: 8, background: C.line, borderRadius: 4 }} />
    {[0, 1, 2, 3].map((i) => i <= upto && (
      <Pop key={i} at={at + i * step * 30} style={{ left: 0, right: 0, top: 480 - i * 150 }}>
        <div style={{ margin: "0 20px", padding: "18px 26px", borderRadius: 16, background: i === on ? LV_COL[i] : "#fff", border: `2px solid ${i === on ? LV_COL[i] : C.line}`, color: i === on ? "#fff" : C.ink2, font: `700 32px ${FONT}`, display: "flex", justifyContent: "space-between" }}>
          <span>{LV_NAMES[i]}</span><span style={{ opacity: 0.7, fontWeight: 600 }}>{i + 1}</span>
        </div>
      </Pop>
    ))}
  </div>
);
const Op: React.FC<{ at: number; ok: boolean; children: React.ReactNode; size?: number }> = ({ at, ok, children, size = 36 }) => (
  <Pop at={at} style={{ position: "relative", font: `600 ${size}px/1.8 ${FONT}`, color: ok ? C.ink : C.ink3 }}>
    <span style={{ color: ok ? C.ok : C.bad, marginRight: 14 }}>{ok ? "✓" : "✕"}</span>{children}
  </Pop>
);
const Panel: React.FC<{ at: number; children: React.ReactNode; top?: number }> = ({ at, children, top = 200 }) => (
  <Pop at={at} style={{ left: 680, top, width: 1120 }}>{children}</Pop>
);

/* ---------- 00. Mã đơn trung bình ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Big at={0} top={330} size={80}>Đừng tính <Acc>trung bình</Acc> mã sản phẩm.</Big>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 480, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Nghe thì hiển nhiên, đúng không?</Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}><Tag size={32}>Thử cái này với mình</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 11) - 2}>
        <XlCol at={s(b, 3)} left={300} head="Mức hài lòng (1–5)" vals={["4", "5", "3", "2", "4", "3"]} formulaAt={w(b, 3, "gõ")} resAt={s(b, 4)} res="3,4 ★" />
        <Pop at={s(b, 5)} style={{ left: 300, top: 770, width: 520, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>Đẹp, khoa học, vào báo cáo</Tag></Pop>
        <XlCol at={s(b, 6)} left={1100} head="Mã đơn hàng" vals={["10823", "10851", "10839", "10872", "10846", "10850"]} formulaAt={w(b, 6, "gõ")} resAt={s(b, 8)} res="10.847" bad />
        <Pop at={s(b, 9)} style={{ left: 1100, top: 770, width: 520, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={28}>“Mã đơn trung bình” ?!</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `500 30px ${FONT}`, color: C.ink3 }}>Excel · số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 11)}>
        <Title at={s(b, 11)} top={170} size={56}>Với máy, hai phép tính <Acc>y hệt nhau</Acc></Title>
        {[["Mức hài lòng", "3,4 ★"], ["Mã đơn hàng", "10.847"]].map(([h, r], i) => (
          <Pop key={h} at={s(b, 11, 0.6 + i * 0.4)} style={{ left: 330 + i * 680, top: 330, width: 580 }}>
            <Card style={{ padding: 34 }}>
              <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>{h}</div>
              <div style={{ font: `600 34px 'DejaVu Sans Mono', monospace`, color: XL, margin: "12px 0" }}>=AVERAGE( )</div>
              <div style={{ font: `800 60px ${DISPLAY}` }}>{r}</div>
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 12)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink2 }}>Nó không biết cái nào có nghĩa.</Pop>
        <Pop at={s(b, 13)} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}><Tag size={34}>Nó chỉ thấy số. Mà số thì cộng chia được tuốt.</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Cái bẫy + cái thang ---------- */
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 200, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Cái bẫy ít người để ý</Tag></Pop>
        <Big at={s(b, 1)} top={290} size={66}>Máy <Acc>luôn tính được</Acc>, kể cả khi phép tính vô nghĩa</Big>
        <Pop at={s(b, 2)} style={{ left: 360, top: 540, width: 520 }}><Card style={{ padding: 32, textAlign: "center" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Không nằm ở</div><div style={{ font: `800 56px ${DISPLAY}`, color: C.ink3 }}><Strike at={s(b, 2, 2)}>con số 3,4</Strike></div></Card></Pop>
        <Arrow at={s(b, 3)} x={900} y={620} w={120} color={C.acc} />
        <Pop at={s(b, 3)} style={{ left: 1040, top: 540, width: 520 }}><Card style={{ padding: 32, textAlign: "center", borderColor: "#D9C8F2", background: "#FBF8FF" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Mà nằm ở</div><div style={{ font: `800 56px ${DISPLAY}`, color: C.acc }}>loại dữ liệu</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Ladder at={s(b, 4, 0.5)} on={-1} />
        <Panel at={s(b, 4)} top={300}>
          <div style={{ font: `800 64px/1.2 ${DISPLAY}` }}>Mọi con số rơi vào<br /><Acc>một trong bốn thang đo</Acc></div>
        </Panel>
        <Panel at={s(b, 5)} top={520}>
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}><span style={{ font: `800 56px ${FONT}`, color: C.ok }}>↑</span><span style={{ font: `600 38px/1.4 ${FONT}` }}>Leo mỗi nấc, được làm <Acc>thêm một phép tính</Acc></span></div>
        </Panel>
      </Phase>
    </>
  );
};

/* ---------- 02. Định danh ---------- */
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Ladder at={-30} on={0} step={0} />
      <Phase from={0} to={s(b, 3) - 2}>
        <Panel at={0} top={220}>
          <div style={{ font: `800 72px ${DISPLAY}`, color: SKY }}>Định danh</div>
          <div style={{ font: `500 38px ${FONT}`, color: C.ink2, marginTop: 10 }}>Con số chỉ đóng vai <b style={{ color: C.ink }}>cái tên</b></div>
        </Panel>
        <div style={{ position: "absolute", left: 680, top: 480, display: "flex", gap: 18, flexWrap: "wrap", width: 1100 }}>
          {[["sản", "Mã sản phẩm"], ["kênh", "Kênh bán"], ["tỉnh", "Mã tỉnh"], ["máu", "Nhóm máu"]].map(([k, t]) => (
            <Pop key={k} at={w(b, 2, k)} style={{ position: "relative" }}><Tag color={C.ink} bg="#E0F2FE" size={36}>{t}</Tag></Pop>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Panel at={s(b, 3)} top={220}>
          <Card style={{ padding: 36, display: "inline-block" }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Mã đơn</div>
            <div style={{ font: `800 80px ${DISPLAY}` }}>#10847</div>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink2 }}>= cái nhãn, tình cờ viết bằng chữ số</div>
          </Card>
        </Panel>
        <Panel at={s(b, 4)} top={560}>
          <div style={{ font: `700 46px ${FONT}` }}>#10846 + #10848 = <span style={{ color: C.bad }}>?</span></div>
          <div style={{ font: `500 32px ${FONT}`, color: C.ink3, marginTop: 10 }}>vô nghĩa như cộng hai số điện thoại</div>
        </Panel>
      </Phase>
      <Phase from={s(b, 5)}>
        <Panel at={s(b, 5)} top={240}>
          <div style={{ font: `600 36px ${FONT}`, color: C.ink2, marginBottom: 16 }}>Với Định danh, bạn chỉ được:</div>
          <Op at={w(b, 5, "đếm")} ok>Đếm mỗi nhóm bao nhiêu</Op>
          <Op at={w(b, 5, "tìm")} ok>Tìm cái xuất hiện nhiều nhất</Op>
          <Op at={s(b, 6)} ok={false}>Trung bình: không bao giờ</Op>
        </Panel>
      </Phase>
    </>
  );
};

/* ---------- 03. Thứ bậc ---------- */
const GAPS = [["Rất ghét", 120], ["Ghét", 300], ["Bình thường", 210], ["Hài lòng", 90]] as const;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const eq = lerp(f, s(b, 6, 1.2), s(b, 6, 2.2), 0, 1);
  return (
    <>
      <Ladder at={-30} on={1} step={0} />
      <Phase from={0} to={s(b, 4) - 2}>
        <Panel at={0} top={210}>
          <div style={{ font: `800 72px ${DISPLAY}`, color: EMERALD }}>Thứ bậc</div>
          <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 10 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Chỗ 3,4 sao bị lật tẩy</Tag></Pop>
        </Panel>
        <Panel at={s(b, 2)} top={430}>
          <div style={{ font: `600 54px ${FONT}`, color: AMBER, letterSpacing: 6 }}>★ ★★ ★★★ ★★★★ ★★★★★</div>
        </Panel>
        <Panel at={w(b, 2, "hạng")} top={530}>
          <div style={{ font: `700 40px ${FONT}` }}>Đồng <span style={{ color: C.ink3 }}>‹</span> Bạc <span style={{ color: C.ink3 }}>‹</span> Vàng <span style={{ color: C.ink3 }}>‹</span> Kim cương</div>
        </Panel>
        <Panel at={s(b, 3)} top={640}><Tag color={C.ok} bg="#ECFDF5" size={32}>✓ 5★ hơn 4★ · có thứ tự rõ ràng</Tag></Panel>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Panel at={s(b, 4)} top={200}><div style={{ font: `700 46px ${FONT}` }}>Khoảng cách giữa các bậc <Acc>không đều</Acc></div></Panel>
        <div style={{ position: "absolute", left: 680, top: 330, width: 1100 }}>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            {GAPS.map(([lab, g], i) => {
              const wd = g * (1 - eq) + 180 * eq;
              return (
                <Pop key={lab} at={s(b, 5, i * 0.5)} style={{ position: "relative" }}>
                  <div style={{ width: wd, height: 70, background: [ROSE, AMBER, SKY, EMERALD][i] + "33", borderLeft: `4px solid ${[ROSE, AMBER, SKY, EMERALD][i]}`, display: "flex", alignItems: "center", paddingLeft: 12, font: `600 22px ${FONT}`, whiteSpace: "nowrap", boxSizing: "border-box" }}>{lab}</div>
                </Pop>
              );
            })}
            <Pop at={s(b, 5, 2)} style={{ position: "relative" }}><div style={{ height: 70, borderLeft: `4px solid ${C.acc}`, paddingLeft: 12, display: "flex", alignItems: "center", font: `600 22px ${FONT}` }}>Rất hài lòng</div></Pop>
          </div>
          <Pop at={s(b, 5, 1)} style={{ position: "relative", font: `500 28px/1.5 ${FONT}`, color: C.ink3, marginTop: 20 }}>Trong đầu ông khách, mỗi bước dài ngắn khác nhau</Pop>
        </div>
        <Panel at={s(b, 6)} top={560}>
          <div style={{ font: `600 38px/1.4 ${FONT}` }}>Cộng lại rồi chia = <span style={{ color: C.bad }}>ép mọi bước bằng nhau</span></div>
        </Panel>
      </Phase>
      <Phase from={s(b, 7)}>
        <Big at={s(b, 7)} top={200} size={80} color={C.bad}>Sai từ gốc.</Big>
        <Panel at={s(b, 8)} top={360}>
          <div style={{ font: `600 38px ${FONT}`, marginBottom: 24 }}>Đo bằng <Acc>trung vị</Acc>: giá trị đứng giữa</div>
          <div style={{ display: "flex", gap: 14 }}>
            {[1, 2, 3, 3, 4, 4, 5].map((v, i) => (
              <div key={i} style={{ width: 110, height: 110, borderRadius: 16, display: "grid", placeItems: "center", font: `800 44px ${FONT}`, background: i === 3 ? C.acc : "#fff", color: i === 3 ? "#fff" : C.ink, border: `2px solid ${i === 3 ? C.acc : C.line}` }}>{v}★</div>
            ))}
          </div>
          <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 18 }}>Xếp theo thứ tự, lấy người đứng giữa · số minh hoạ</div>
        </Panel>
      </Phase>
    </>
  );
};

/* ---------- 04. Khoảng + Tỉ lệ ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const on = f >= s(b, 5) ? 3 : 2;
  return (
    <>
      <Ladder at={-30} on={on} step={0} />
      <Phase from={0} to={s(b, 5) - 2}>
        <Panel at={0} top={200}>
          <div style={{ font: `800 72px ${DISPLAY}`, color: AMBER }}>Khoảng</div>
          <div style={{ font: `500 34px ${FONT}`, color: C.ink2, marginTop: 8 }}>Khoảng cách đều thật · nhưng số 0 chỉ là quy ước</div>
        </Panel>
        <Panel at={s(b, 2)} top={400}>
          <div style={{ display: "flex", gap: 30 }}>
            <Card style={{ padding: "26px 34px" }}><div style={{ font: `700 40px ${FONT}` }}>🌡 20° → 21°</div></Card>
            <div style={{ font: `800 50px ${FONT}`, color: C.ok, alignSelf: "center" }}>=</div>
            <Card style={{ padding: "26px 34px" }}><div style={{ font: `700 40px ${FONT}` }}>30° → 31°</div></Card>
          </div>
        </Panel>
        <Panel at={s(b, 4)} top={560}>
          <div style={{ font: `700 46px ${FONT}` }}>40° <span style={{ color: C.bad }}>≠</span> 2 × 20°</div>
          <Pop at={w(b, 4, "vì")} style={{ position: "relative", font: `500 30px ${FONT}`, color: C.ink3, marginTop: 10 }}>Không có “gốc không” thật để so gấp mấy lần</Pop>
        </Panel>
      </Phase>
      <Phase from={s(b, 5)}>
        <Panel at={s(b, 5)} top={200}>
          <div style={{ font: `800 72px ${DISPLAY}`, color: C.acc }}>Tỉ lệ</div>
          <Pop at={s(b, 6)} style={{ position: "relative", font: `500 34px ${FONT}`, color: C.ink2, marginTop: 8 }}>Có <b style={{ color: C.ink }}>gốc không thật</b></Pop>
        </Panel>
        <Panel at={s(b, 7)} top={400}><Card style={{ padding: "24px 32px", display: "inline-block", font: `600 36px ${FONT}` }}>Doanh thu 0 đồng = không bán được gì</Card></Panel>
        <Panel at={s(b, 8)} top={530}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
            <div style={{ textAlign: "center" }}><div style={{ width: 120, height: 90, background: C.accSoft, borderRadius: "10px 10px 0 0" }} /><div style={{ font: `700 30px ${FONT}`, marginTop: 6 }}>2 tỷ</div></div>
            <div style={{ textAlign: "center" }}><div style={{ width: 120, height: 180, background: C.acc, borderRadius: "10px 10px 0 0" }} /><div style={{ font: `700 30px ${FONT}`, marginTop: 6 }}>4 tỷ</div></div>
            <div style={{ font: `700 42px ${FONT}`, marginLeft: 20, marginBottom: 50 }}><span style={{ color: C.ok }}>✓</span> đúng là gấp đôi</div>
          </div>
        </Panel>
        <Panel at={s(b, 9)} top={790}><div style={{ display: "flex", gap: 16 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>Làm gì cũng được</Tag><Pop at={s(b, 10)} style={{ position: "relative" }}><Tag size={30}>Đa số số ra quyết định nằm ở đây</Tag></Pop></div></Panel>
      </Phase>
    </>
  );
};

/* ---------- 05. Hỏi trước khi bấm ---------- */
const OPS = ["Đếm", "Trung vị", "Cộng / trừ", "Trung bình", "Nhân / chia"];
const ALLOW = [1, 2, 4, 5]; // số phép tính mỗi thang được làm: định danh 1 (đếm/mốt), thứ bậc 2, khoảng 4, tỉ lệ 5
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 760, top: 200, width: 400 }}>
          <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ background: XL, color: "#fff", font: `700 26px ${FONT}`, padding: "12px 18px", textAlign: "center" }}>Cột C · <span style={{ color: "#FDE68A" }}>thang nào?</span></div>
            {["4", "10823", "3", "2"].map((v, i) => <div key={i} style={{ height: 52, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", font: `500 26px ${FONT}` }}>{v}</div>)}
          </div>
        </Pop>
        <Pop at={0} style={{ left: 0, right: 0, top: 520, textAlign: "center", font: `700 46px ${FONT}` }}>Con số không tự khai nó thuộc thang nào</Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 610, textAlign: "center", font: `500 36px ${FONT}`, color: C.ink2 }}>Còn máy thì cộng chia bất cứ thứ gì trông như số</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink2 }}>Trước khi bấm AVERAGE, đừng hỏi <Strike at={s(b, 2, 2.5)}>“ra bao nhiêu?”</Strike></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 260, textAlign: "center" }}><Tag size={32}>Hỏi trước đã</Tag></Pop>
        <Big at={w(b, 4, "cột")} top={350} size={60}>① Cột này là <Acc>thang đo gì</Acc>?</Big>
        <Big at={w(b, 4, "phép")} top={450} size={60}>② Phép tính sắp làm <Acc>có được phép</Acc> không?</Big>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 260, top: 180, width: 1400 }}>
          <Card style={{ padding: "26px 36px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "260px repeat(5, 1fr)", font: `700 26px ${FONT}`, color: C.ink3, paddingBottom: 12, borderBottom: `1px solid ${C.line}` }}>
              <div />{OPS.map((o) => <div key={o} style={{ textAlign: "center" }}>{o}</div>)}
            </div>
            {LV_NAMES.map((n, r) => (
              <Pop key={n} at={s(b, 5, 0.4 + r * 0.5)} style={{ position: "relative" }}>
                <div style={{ display: "grid", gridTemplateColumns: "260px repeat(5, 1fr)", height: 74, alignItems: "center", borderBottom: r < 3 ? `1px solid ${C.line}` : undefined }}>
                  <div style={{ font: `700 32px ${FONT}`, color: LV_COL[r] }}>{n}</div>
                  {OPS.map((o, c) => <div key={o} style={{ textAlign: "center", font: `700 34px ${FONT}`, color: c < ALLOW[r] ? C.ok : C.line }}>{c < ALLOW[r] ? "✓" : "✕"}</div>)}
                </div>
              </Pop>
            ))}
          </Card>
        </Pop>
        <Pop at={s(b, 5, 3)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `600 36px ${FONT}` }}>Trả lời được câu đó, bạn đã hơn phần lớn người <Acc>bôi cột rồi bấm trung bình</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const Row: React.FC<{ k: string; v: React.ReactNode }> = ({ k, v }) => (
  <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", padding: "12px 0", borderBottom: `1px solid ${C.line}`, font: `500 26px ${FONT}` }}>
    <span style={{ color: C.ink3 }}>{k}</span><span>{v}</span>
  </div>
);
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Gắn câu hỏi “thang đo gì” vào từng cột, một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 200, width: 820 }}>
        <AppWindow title="Data Model · Cột" style={{ position: "relative" }}>
          <div style={{ padding: "18px 30px" }}>
            <Row k="Cột" v={<b>ma_don</b>} />
            <Row k="Tên hiển thị" v="Mã đơn hàng" />
            <Row k="Kiểu dữ liệu" v={<Tag color={C.ink} bg="#E0F2FE" size={24}>TEXT</Tag>} />
            <Pop at={s(b, 2)} style={{ position: "relative" }}><Row k="Mô tả" v="Mã định danh đơn, không mang ý nghĩa số lượng" /></Pop>
          </div>
        </AppWindow>
        </Pop>
        <Pop at={w(b, 1, "lọc")} style={{ left: 1100, top: 200, width: 640 }}>
          <Card style={{ padding: 32 }}>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink3, marginBottom: 10 }}>Kiểu chữ → AI chỉ dùng để</div>
            <Op at={w(b, 1, "lọc")} ok size={32}>Lọc</Op>
            <Op at={w(b, 1, "nhóm")} ok size={32}>Nhóm</Op>
            <Op at={w(b, 1, "đếm")} ok size={32}>Đếm</Op>
            <Op at={w(b, 1, "trung")} ok={false} size={32}>Lấy trung bình</Op>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 160, textAlign: "center", font: `600 40px ${FONT}` }}>Chỉ số: <Acc>chọn phép tính</Acc> ngay lúc định nghĩa</Pop>
        {[["số", "Số đơn", "COUNT_DISTINCT(ma_don)", "đếm không trùng"], ["doanh", "Doanh thu", "SUM(doanh_thu)", "cộng tổng"]].map(([k, n, fm, note], i) => (
          <Pop key={k} at={w(b, 3, k)} style={{ left: 280 + i * 700, top: 260, width: 640 }}>
            <Card style={{ padding: 30, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
              <div style={{ font: `700 36px ${FONT}`, color: C.accInk }}>◆ {n}</div>
              <div style={{ font: `600 26px 'DejaVu Sans Mono', monospace`, margin: "12px 0" }}>{fm}</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{note}</div>
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 4)} style={{ left: 520, top: 540, width: 880 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Tháng này bao nhiêu đơn?</UserBubble></div>
              <Pop at={s(b, 4, 1.4)} style={{ position: "relative", font: `500 28px ${FONT}`, marginTop: 14 }}>Tháng này có <b>1.284 đơn</b>. <Tag size={22}>◆ Số đơn · đếm không trùng</Tag></Pop>
            </div>
          </AppWindow>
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
  "01": { S: B01, tag: "4 thang đo" },
  "02": { S: B02, tag: "Nấc 1 · Định danh" },
  "03": { S: B03, tag: "Nấc 2 · Thứ bậc" },
  "04": { S: B04, tag: "Nấc 3–4 · Khoảng, Tỉ lệ" },
  "05": { S: B05 },
  "05b": { S: B05b, brand: (f) => (f < s("05b", 5) ? "semanio" : "lab"), tag: "Dữ liệu minh hoạ" },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_THANGDO = LV.total;
export const LongThangDo = LV.Video;
void Chip; void Center;
