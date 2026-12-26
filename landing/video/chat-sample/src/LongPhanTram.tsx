import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, Phase, Pop, Acc, Tag, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import { Icon } from "./illus";
import TJ from "../../videos/phan-tram-vs-diem-phan-tram/timings.json";
import BJ from "../../videos/phan-tram-vs-diem-phan-tram/beats.json";
import EST05b from "./est/phan-tram-vs-diem-phan-tram-05b.json";

/* BẢN DÀI "Phần trăm vs điểm phần trăm" (slug phan-tram-vs-diem-phan-tram), dựng theo voice thật.
   Số theo lời thoại: 18%→22%, 100k/50k/75k, Zalo 1→2 đơn, hoàn Shopee 4% (1.000 đơn) / TikTok Shop 10% (100 đơn) → 4,5%.
   Sản phẩm ở beat 05b (lời mới, chưa thu voice), đặt trước phần chốt 06.
   Claim 05b: vi/studio/metrics.md (mẫu Ratio, Growth %, Difference). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "phan-tram-vs-diem-phan-tram", [{ est: EST05b as Est, after: "05" }]);
const FIX = { "Tíc-tóc": "TikTok", "Sốp": "Shop" };
const MONO = "'DejaVu Sans Mono', monospace";

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Bar: React.FC<{ at: number; v: number; label: string; color: string; scale?: number }> = ({ at, v, label, color, scale = 14 }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 16, 0, 1);
  return (
    <div style={{ textAlign: "center", width: 150 }}>
      <div style={{ font: `800 40px ${FONT}`, marginBottom: 8, opacity: k }}>{label}</div>
      <div style={{ height: v * scale * k, background: color, borderRadius: "10px 10px 0 0" }} />
    </div>
  );
};

/* ---------- 00. 18% lên 22% ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={28}>Sáng thứ Hai · phòng họp</Tag></Pop>
        <Big at={s(b, 1)} top={230} size={110}>18% → 22%</Big>
        <Mid at={s(b, 1, 0.6)} top={380} size={34} color={C.ink2}>Tỷ lệ chốt đơn</Mid>
        <Pop at={s(b, 2)} style={{ left: 560, top: 480, width: 800 }}>
          <Card style={{ padding: "26px 34px", font: `600 40px ${FONT}` }}>📄 Báo cáo: “<span style={{ color: C.bad }}>tăng 4%</span>”</Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 650, textAlign: "center", font: `500 36px ${FONT}`, color: C.ink2 }}>😐 Sếp gật gù, thấy thường</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Mid at={s(b, 5)} top={200} size={40} color={C.ink2}>Viết cho đúng:</Mid>
        <Big at={s(b, 5, 0.8)} top={280} size={100} color={C.ok}>tăng hơn 20%</Big>
        <Mid at={s(b, 6)} top={440} size={40} color={C.ink2}>18 lên 22, không phải <Strike at={s(b, 6, 2)}>tăng 10%</Strike> như nhiều người tưởng</Mid>
        <Big at={s(b, 7)} top={570} size={56}>Cùng một con số · <Acc>hai cách nói · hai số phận</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Hai thứ trốn trong chữ "phần trăm" ---------- */
const Way: React.FC<{ at: number; x: number; n: string; calc: React.ReactNode; name: string; nameAt: number; note: string; color: string }> = ({ at, x, n, calc, name, nameAt, note, color }) => (
  <Pop at={at} style={{ left: x, top: 220, width: 720 }}>
    <Card style={{ padding: 36 }}>
      <div style={{ font: `700 26px ${FONT}`, color: C.ink3 }}>{n}</div>
      <div style={{ font: `800 64px ${DISPLAY}`, margin: "14px 0" }}>{calc}</div>
      <Pop at={nameAt} style={{ position: "relative" }}><Tag color="#fff" bg={color} size={34}>{name}</Tag></Pop>
      <Pop at={nameAt + 30} style={{ position: "relative", font: `500 28px ${FONT}`, color: C.ink2, marginTop: 14 }}>{note}</Pop>
    </Card>
  </Pop>
);
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 10) - 2}>
        <Mid at={0} top={130} size={38} color={C.ink2}>Hai thứ khác nhau cùng trốn trong chữ <b style={{ color: C.ink }}>“phần trăm”</b></Mid>
        <Way at={s(b, 1)} x={180} n="CÁCH 1 · trừ" calc={<>22 − 18 = <span style={{ color: SKY }}>4</span></>} name="điểm phần trăm" nameAt={s(b, 4)} note="khoảng cách giữa hai tỷ lệ" color={SKY} />
        <Pop at={s(b, 5)} style={{ left: 180, top: 620, width: 720 }}>
          <div style={{ position: "relative", height: 120 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 50, borderTop: `3px solid ${C.line}` }} />
            {[[0.2, "18%"], [0.8, "22%"]].map(([x, t]) => <div key={t as string} style={{ position: "absolute", left: `${(x as number) * 100}%`, top: 36, width: 4, height: 30, background: C.ink, transform: "translateX(-2px)" }}><span style={{ position: "absolute", top: 40, left: -30, width: 64, textAlign: "center", font: `700 28px ${FONT}` }}>{t}</span></div>)}
            <div style={{ position: "absolute", left: "20%", width: "60%", top: 40, height: 20, background: SKY + "55", borderRadius: 6 }} />
            <div style={{ position: "absolute", left: "20%", width: "60%", top: 0, textAlign: "center", font: `700 26px ${FONT}`, color: SKY }}>4 điểm</div>
          </div>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 1020, top: 620, width: 720 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 140 }}>
            {Array.from({ length: 18 }, (_, i) => <div key={i} style={{ width: 22, height: 90, background: C.accSoft, borderRadius: 4 }} />)}
            {Array.from({ length: 4 }, (_, i) => <div key={`n${i}`} style={{ width: 22, height: 90, background: C.acc, borderRadius: 4 }} />)}
          </div>
          <div style={{ font: `600 24px ${FONT}`, color: C.ink2, marginTop: 10 }}>nền 18 · thêm 4 ≈ thêm 22%</div>
        </Pop>
        <Way at={s(b, 6)} x={1020} n="CÁCH 2 · so với nền" calc={<>4 ÷ 18 ≈ <span style={{ color: C.acc }}>22%</span></>} name="thay đổi tương đối" nameAt={s(b, 9)} note="to lên bao nhiêu so với lúc đầu" color={C.acc} />
      </Phase>
      <Phase from={s(b, 10)}>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 160, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>✓ Cả hai đều đúng</Tag></Pop>
        <Pop at={s(b, 11)} style={{ left: 300, top: 280, width: 600 }}>
          <Card style={{ padding: 30, textAlign: "center" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Bạn nói</div><div style={{ font: `800 56px ${FONT}` }}>“tăng 4%”</div><div style={{ font: `500 28px ${FONT}`, color: C.ink2, marginTop: 8 }}><Icon name="ear" size={40} style={{ verticalAlign: "middle", marginRight: 8 }} />nghe thành: nhích tí xíu</div></Card>
        </Pop>
        <Pop at={w(b, 11, "trong")} style={{ left: 1020, top: 280, width: 600 }}>
          <Card style={{ padding: 30, textAlign: "center", borderColor: C.acc, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Thực tế</div><div style={{ font: `800 56px ${FONT}`, color: C.acc }}>to lên gần ¼</div><div style={{ font: `500 28px ${FONT}`, color: C.ink2, marginTop: 8 }}>18 → 22</div></Card>
        </Pop>
        <div style={{ position: "absolute", left: 760, top: 560, display: "flex", gap: 60, alignItems: "flex-end", height: 360 }}>
          <Bar at={s(b, 11, 1)} v={18} label="18%" color={C.accSoft} />
          <Bar at={s(b, 11, 1.4)} v={22} label="22%" color={C.acc} />
        </div>
      </Phase>
    </>
  );
};

/* ---------- 02. Quy tắc: trừ hai tỷ lệ = điểm phần trăm ---------- */
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag size={30}>Nhớ một quy tắc thôi</Tag></Pop>
        <Big at={s(b, 1)} top={260} size={64}>Trừ hai tỷ lệ → <Acc c={SKY}>ĐIỂM phần trăm</Acc></Big>
        <Mid at={s(b, 2)} top={380} size={44} color={C.ink2}>Không phải <Strike at={s(b, 2, 0.6)}>phần trăm</Strike></Mid>
        <Mid at={s(b, 3)} top={500} size={36}>Sai một chữ → cả phòng họp <span style={{ color: C.bad }}>hiểu lệch mức độ</span></Mid>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Pop at={s(b, 4)} style={{ left: 260, top: 200, width: 640 }}>
          <Card style={{ padding: 32 }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>Thực tế</div>
            <div style={{ font: `800 50px ${FONT}`, margin: "10px 0" }}>10% → 12%</div>
            <div style={{ font: `600 28px ${FONT}`, color: C.ok }}>+2 điểm · tức +20%</div>
          </Card>
        </Pop>
        <Pop at={s(b, 4, 1.5)} style={{ left: 1020, top: 200, width: 640 }}>
          <Card style={{ padding: 32, borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>Viết nhầm “tăng 20 điểm” → người ta tưởng</div>
            <div style={{ font: `800 50px ${FONT}`, margin: "10px 0", color: C.bad }}>10% → 30%</div>
            <div style={{ font: `600 28px ${FONT}`, color: C.bad }}>+20 điểm</div>
          </Card>
        </Pop>
        <Big at={s(b, 5)} top={520} size={66} color={C.bad}>Sai gấp 10 lần thực tế.</Big>
        <Pop at={s(b, 4)} style={{ left: 260, top: 470, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 560, top: 250, width: 800 }}>
          <Card style={{ padding: 36 }}>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Hồi ráp báo cáo bằng Excel</div>
            <div style={{ font: `700 40px/1.4 ${FONT}`, marginTop: 12 }}>Quên một chữ “<span style={{ color: SKY }}>điểm</span>”</div>
            <Pop at={w(b, 6, "sếp")} style={{ position: "relative", marginTop: 20 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>→ sếp duyệt sai cả một khoản ngân sách</Tag></Pop>
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Giảm 50% rồi tăng 50% ---------- */
const Price: React.FC<{ at: number; x: number; v: string; color?: string }> = ({ at, x, v, color = C.ink }) => (
  <Pop at={at} style={{ left: x, top: 330, width: 300 }}>
    <Card style={{ padding: "30px 20px", textAlign: "center" }}><Icon name="cup" size={76} color="#92400E" /><div style={{ font: `800 54px ${FONT}`, color }}>{v}</div></Card>
  </Pop>
);
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Pop at={0} style={{ left: 0, right: 0, top: 160, textAlign: "center" }}><Tag size={30}>Bẫy thử ngay tại quán cà phê</Tag></Pop>
      <Price at={s(b, 1)} x={260} v="100k" />
      <Arrow at={s(b, 2)} x={590} y={440} w={180} color={C.bad} />
      <Pop at={s(b, 2)} style={{ left: 600, top: 380, width: 170, textAlign: "center", font: `700 30px ${FONT}`, color: C.bad }}>−50%</Pop>
      <Price at={w(b, 2, "còn")} x={800} v="50k" />
      <Arrow at={s(b, 3)} x={1130} y={440} w={180} color={C.ok} />
      <Pop at={s(b, 3)} style={{ left: 1140, top: 380, width: 170, textAlign: "center", font: `700 30px ${FONT}`, color: C.ok }}>+50%</Pop>
      <Pop at={s(b, 4)} style={{ left: 1340, top: 330, width: 300, opacity: 1 }}>
        <Card style={{ padding: "30px 20px", textAlign: "center", borderStyle: "dashed" }}><Icon name="cup" size={76} color="#92400E" /><div style={{ font: `800 54px ${FONT}`, color: C.ink3 }}>{"100k?"}</div></Card>
      </Pop>
      <Pop at={s(b, 6)} style={{ left: 1340, top: 330, width: 300 }}>
        <Card style={{ padding: "30px 20px", textAlign: "center", borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}><Icon name="cup" size={76} color="#92400E" /><div style={{ font: `800 54px ${FONT}`, color: C.bad }}>75k</div></Card>
      </Pop>
      <Pop at={s(b, 5)} style={{ left: 1380, top: 580 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Không nhé.</Tag></Pop>
      <Pop at={s(b, 7)} style={{ left: 260, top: 640, width: 1400, display: "flex", gap: 30, justifyContent: "center" }}>
        <Tag color={C.ink} bg={C.bg2} size={30}>Lần giảm: nền 100k</Tag><Tag color={C.ink} bg={C.bg2} size={30}>Lần tăng: nền 50k</Tag>
      </Pop>
      <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 740, textAlign: "center", font: `600 36px ${FONT}` }}>% tăng và % giảm <Acc>không triệt tiêu nhau</Acc>: hai cái nền khác cỡ</Pop>
    </>
  );
};

/* ---------- 04. Tăng từ nền nhỏ ---------- */
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 8) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Bẫy hay gặp nhất: tăng từ nền nhỏ</Tag></Pop>
        <div style={{ position: "absolute", left: 460, top: 260, display: "flex", gap: 80, alignItems: "flex-end" }}>
          <Pop at={s(b, 2)} style={{ position: "relative", textAlign: "center" }}><div><Icon name="receipt" size={100} color={EMERALD} /></div><div style={{ font: `600 30px ${FONT}` }}>Tháng trước: 1 đơn Zalo</div></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", textAlign: "center" }}><div><Icon name="receipt" size={100} color={EMERALD} /><Icon name="receipt" size={100} color={EMERALD} /></div><div style={{ font: `600 30px ${FONT}` }}>Tháng này: 2 đơn</div></Pop>
        </div>
        <Big at={s(b, 4)} top={430} size={110} color={C.ok}>+100% ✨</Big>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 590, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>Đúng về số học</Tag></Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 670, textAlign: "center", font: `700 44px ${FONT}` }}>Sự thật bé tí: <span style={{ color: C.bad }}>tăng đúng 1 đơn</span></Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Mid at={s(b, 8)} top={220} size={40} color={C.ink2}>Cách tự vệ: một câu hỏi</Mid>
        <Big at={s(b, 9)} top={320} size={62}>“+100%, nhưng <Acc>từ bao nhiêu lên bao nhiêu</Acc>?”</Big>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 520, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Né con số gốc = cái nền đang bé</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Bình quân các phần trăm ---------- */
const Ch: React.FC<{ at: number; x: number; name: string; rate: string; orders?: string; ordersAt?: number; color: string }> = ({ at, x, name, rate, orders, ordersAt = 0, color }) => (
  <Pop at={at} style={{ left: x, top: 260, width: 520 }}>
    <Card style={{ padding: 30 }}>
      <div style={{ font: `700 32px ${FONT}`, color }}>{name}</div>
      <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 10 }}>Tỷ lệ hoàn</div>
      <div style={{ font: `800 64px ${DISPLAY}` }}>{rate}</div>
      {orders && <Pop at={ordersAt} style={{ position: "relative", font: `600 30px ${FONT}`, color: C.ink2, marginTop: 8 }}>{orders}</Pop>}
    </Card>
  </Pop>
);
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Âm thầm hơn: bình quân các phần trăm</Tag></Pop>
      <Ch at={s(b, 3)} x={300} name="Shopee" rate="4%" orders="1.000 đơn → 40 hoàn" ordersAt={s(b, 6)} color={AMBER} />
      <Ch at={w(b, 3, "Tíc-tóc")} x={1100} name="TikTok Shop" rate="10%" orders="100 đơn → 10 hoàn" ordersAt={w(b, 6, "Tíc-tóc")} color={SKY} />
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 600, textAlign: "center", font: `700 44px ${FONT}` }}>(4% + 10%) ÷ 2 = <span style={{ color: C.bad }}>7%</span> ?</Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>✕ Sai</Tag></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 600, textAlign: "center", font: `700 44px ${FONT}` }}>50 ÷ 1.100 ≈ <span style={{ color: C.ok }}>4,5%</span> · không phải 7%</Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag color={C.ink} bg="#FEF9C3" size={30}>Chia đều = coi kênh nhỏ nặng ngang kênh lớn</Tag></Pop>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 770, textAlign: "center" }}><Tag size={30}>Gộp đúng: đánh trọng số theo nền</Tag></Pop>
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
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Cái nền nằm ngay trong định nghĩa chỉ số</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 180, width: 700 }}>
          <AppWindow title="Metric" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 38px ${FONT}`, color: C.accInk }}>◆ Tỷ lệ hoàn</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3, marginTop: 14 }}>Mẫu công thức</div>
              <div style={{ font: `700 30px ${FONT}` }}>Tỷ lệ · A ÷ B</div>
              <div style={{ font: `600 26px ${MONO}`, marginTop: 14 }}>A = SUM(don_hoan)</div>
              <div style={{ font: `600 26px ${MONO}` }}>B = SUM(don_hang)</div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1040, top: 200, width: 640 }}>
          <Card style={{ padding: 32 }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>Gộp hai kênh</div>
            <div style={{ font: `700 38px ${MONO}`, margin: "14px 0", color: C.ok }}>(40+10) ÷ (1.000+100)</div>
            <div style={{ font: `800 60px ${DISPLAY}`, color: C.ok }}>= 4,5% ✓</div>
            <Pop at={w(b, 2, "trung")} style={{ position: "relative", font: `600 30px ${FONT}`, color: C.ink3, marginTop: 14 }}><Strike at={w(b, 2, "trung") + 20}>(4% + 10%) ÷ 2 = 7%</Strike></Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Mid at={s(b, 3)} top={190} size={40}>Tách tên từ đầu: con số <Acc>đứng trên nền nào</Acc></Mid>
        {[["Chênh lệch", "A − B", "điểm / đơn vị gốc", SKY], ["Tăng trưởng %", "A ÷ B − 1", "so với nền B", C.acc], ["Tỷ lệ", "A ÷ B", "trên nền B", EMERALD]].map(([n, fm, note, c], i) => (
          <Pop key={n} at={s(b, 3, 0.6 + i * 0.5)} style={{ left: 240 + i * 500, top: 320, width: 440 }}>
            <Card style={{ padding: 30, textAlign: "center" }}>
              <div style={{ font: `700 34px ${FONT}`, color: c }}>{n}</div>
              <div style={{ font: `700 40px ${MONO}`, margin: "12px 0" }}>{fm}</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{note}</div>
            </Card>
          </Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 06. Phần trăm luôn dính một cái nền + outro ---------- */
const B06: React.FC = () => {
  const b = "06";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Big at={s(b, 1)} top={240} size={60}>Phần trăm <Acc>không bao giờ</Acc> đứng một mình</Big>
        <Mid at={s(b, 2)} top={360} size={42} color={C.ink2}>Nó luôn dính vào một cái nền</Mid>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 480, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Giấu cái nền đi → công cụ đánh lừa hoàn hảo</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Mid at={s(b, 4)} top={200} size={38} color={C.ink2}>💉 Liều vắc-xin: ghi luôn cả hai con số gốc</Mid>
        <Big at={s(b, 5)} top={300} size={96}>18% → 22%</Big>
        <Pop at={w(b, 5, "cộng")} style={{ left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", gap: 30 }}>
          <Tag color="#fff" bg={SKY} size={36}>+4 điểm</Tag><Tag color="#fff" bg={C.acc} size={36}>+22%</Tag>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 9) - 2}>
        <Mid at={s(b, 6)} top={220} size={38} color={C.ink2}>Lần tới đọc một con số phần trăm, hỏi luôn:</Mid>
        <Big at={s(b, 7)} top={310} size={72}>Nó đang đứng trên <Acc>cái nền nào</Acc>?</Big>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 480, textAlign: "center" }}><Tag size={30}>Trả lời được: bạn đi trước phần lớn người đọc số</Tag></Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <OutroCard at={s(b, 9)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "% vs điểm %" },
  "02": { S: B02 },
  "03": { S: B03 },
  "04": { S: B04 },
  "05": { S: B05 },
  "05b": { S: B05b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_PHANTRAM = LV.total;
export const LongPhanTram = LV.Video;
