import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note, muot, SLATE,
} from "./longkit";
import { Icon, Person } from "./illus";
import { May } from "./LongMoHinh";
import TJ from "../../videos/7-cau-hoi-sai-voi-ai/timings.json";
import BJ from "../../videos/7-cau-hoi-sai-voi-ai/beats.json";
import { Khi } from "./mem";

/* BẢN DÀI "7 câu hỏi sai khiến AI trả lời lệch" (slug 7-cau-hoi-sai-voi-ai). Kịch bản mới viết từ blog,
   CHƯA thu voice: timings ước lượng. Tình huống & con số đều minh hoạ.
   Beat 04b: vi/studio/metrics.md, vi/user-guide/04-metrics.md (Synonyms), vi/studio/ai-assistants.md (Personality). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "7-cau-hoi-sai-voi-ai");
joinPhrase(TM, ["một", "tỷ", "tám", "trăm", "bốn", "mươi", "triệu,"], "1,84 tỷ,");
joinPhrase(TM, ["bốn", "trăm", "triệu"], "400 triệu");

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);

/** 7 chấm tiến độ ở đầu khung */
const Dots: React.FC<{ cur: number }> = ({ cur }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 62, display: "flex", justifyContent: "center", gap: 14 }}>
    {Array.from({ length: 7 }, (_, i) => (
      <div key={i} style={{ width: i === cur ? 64 : 38, height: 38, borderRadius: 99, display: "grid", placeItems: "center", font: `800 22px ${FONT}`, background: i < cur ? "#D6D3D1" : i === cur ? C.acc : "#EDEAE7", color: i === cur ? "#fff" : C.ink2 }}>{i + 1}</div>
    ))}
  </div>
);
/** Một lỗi: người hỏi câu tồi (đỏ), máy ngơ ra vì thiếu gì, rồi câu hỏi lại (xanh) làm máy hiểu. ket = tag chốt */
const Err: React.FC<{
  n: number; title: string; at: number; bad: string; badAt: number;
  why: [string, number][]; good: string; goodAt: number; ket?: string[]; ketAt?: number;
}> = ({ n, title, at, bad, badAt, why, good, goodAt, ket, ketAt = 0 }) => {
  const f = useCurrentFrame();
  const g = muot(f, goodAt - 4, goodAt + 14, 0, 1), hoi = f >= badAt, xong = f >= goodAt + 14, ngo = hoi && !xong && f >= why[0][1];
  const lac = ngo ? Math.sin((f - why[0][1]) / 5) * 5 * Math.max(0, 1 - (f - why[0][1]) / 50) : 0, gat = xong ? Math.sin((f - goodAt - 14) / 3.4) * -10 * Math.max(0, 1 - (f - goodAt - 14) / 34) : 0;
  return (
    <>
      <Dots cur={n - 1} />
      <Pop at={at} style={{ left: 0, right: 0, top: 128, textAlign: "center", font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }}><Acc>Lỗi {n}:</Acc> {title}</Pop>
      <Pop at={at + 4} kieu="moc" style={{ left: 90, top: 500 }}><Person size={330} shirt={SKY} look="bob" mood={xong ? "happy" : ngo ? "worried" : "neutral"} /></Pop>
      <Pop at={at + 8} kieu="moc" style={{ left: 1500, top: 490 }}><div style={{ transform: `translateY(${gat}px) rotate(${lac}deg)`, transformOrigin: "50% 100%" }}><May size={340} c={SLATE} mood={xong ? "ok" : hoi ? "blank" : "ok"} /></div></Pop>
      <Pop at={badAt} style={{ left: 440, top: 0, width: 980, height: 820 }} kieu="quet">
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${400 - 145 * g}px) scale(${1 - 0.3 * g})`, transformOrigin: "0 0", width: 980, opacity: 1 - 0.35 * g }}>
          <div style={{ display: "inline-block", padding: "26px 40px", borderRadius: "36px 36px 36px 8px", background: "#FEF2F2", border: `4px solid ${C.bad}`, font: `700 54px/1.3 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}><span style={{ textDecoration: "line-through", textDecorationThickness: 5, textDecorationColor: `rgba(220,38,38,${g})` }}>“{bad}”</span></div>
        </div>
      </Pop>
      <Khi den={goodAt + 14}><div style={{ position: "absolute", left: 440, top: 640, width: 1020, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 16, opacity: 1 - g }}>
        {why.map(([t, a]) => <Pop key={t} at={a} style={{ position: "relative" }}><Tag color="#92400E" bg="#FEF3C7" size={42}>{t}</Tag></Pop>)}
      </div></Khi>
      <Pop at={goodAt + 6} style={{ left: 440, top: 410, width: 1020 }}>
        <div style={{ padding: "28px 42px", borderRadius: "36px 36px 36px 8px", background: "#ECFDF5", border: `4px solid ${C.ok}`, font: `700 ${good.length > 62 ? 46 : 54}px/1.28 ${DISPLAY}`, letterSpacing: "-.02em", display: "inline-block" }}>“{good}”</div>
      </Pop>
      {ket && <div style={{ position: "absolute", left: 440, top: 680, width: 1040, display: "flex", flexWrap: "wrap", gap: 16 }}>{ket.map((k, i) => <Pop key={k} at={ketAt + i * 8} style={{ position: "relative" }}><Tag color={C.ok} bg="#D1FAE5" size={40}>{k}</Tag></Pop>)}</div>}
    </>
  );
};

/* ---------- 00. 1,84 tỷ · lệch 400 triệu ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 260, top: 160, width: 820 }}>
          <AppWindow plain title="Chat với AI" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này bao nhiêu?</UserBubble></div>
              <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 20, display: "inline-block", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "18px 26px" }}>
                <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Doanh thu tháng này</div>
                <div style={{ font: `800 72px ${DISPLAY}` }}>1,84 tỷ</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 300, top: 600, display: "flex", alignItems: "flex-end", gap: 20 }}>
          <Person size={150} shirt={SKY} mood="happy" /><Icon name="doc" size={90} color={SKY} /><Tag color={C.ink} bg={C.bg2} size={26}>mang đi báo cáo</Tag>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 1160, top: 230, width: 560 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}><Icon name="phoneLive" size={70} color={C.ink2} /><span style={{ font: `600 24px ${FONT}`, color: C.ink3 }}>Kế toán · 21:40</span></div>
          <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "18px 24px", font: `600 30px/1.4 ${FONT}` }}>Sao số chị đưa lệch <span style={{ color: C.bad }}>400 triệu</span> so với sổ?</div>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1160, top: 520, display: "flex", alignItems: "center", gap: 18 }}>
          <Person size={130} shirt={SKY} mood="worried" /><span style={{ font: `700 34px ${FONT}` }}>“AI này dở rồi.”</span>
        </Pop>
        <Note at={s(b, 1)} left={260} top={860}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={180} size={58}>AI <Strike at={s(b, 5, 1.5)}>dốt</Strike></Big>
        <Big at={s(b, 6)} top={300} size={58}>câu hỏi <Acc c={C.bad}>mơ hồ</Acc> → trả lời lệch</Big>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 450, textAlign: "center" }}><Tag color={C.ink} bg={C.bg2} size={32}>garbage question · garbage answer</Tag></Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 18 }}>
          {Array.from({ length: 7 }, (_, i) => (
            <Pop key={i} at={s(b, 9, i * 0.15)} style={{ position: "relative", width: 96, height: 96, borderRadius: 24, background: "#FEF2F2", border: `2px solid ${C.bad}`, display: "grid", placeItems: "center", font: `800 44px ${DISPLAY}`, color: C.bad }}>{i + 1}</Pop>
          ))}
        </Pop>
        <Mid at={s(b, 8)} top={740} size={34} color={C.ink2}>Hỏi đúng: học được trong vài phút</Mid>
      </Phase>
    </>
  );
};

/* ---------- 01. Lỗi 1–2 ---------- */
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Err n={1} title="Thiếu mốc thời gian" at={0} bad="Doanh thu bao nhiêu?" badAt={s(b, 1)}
          why={[["trọn tháng hay tới hôm nay?", s(b, 2)], ["ngày đặt hay ngày giao?", s(b, 3)]]}
          good="Doanh thu tháng 6 so với tháng 5, theo ngày giao?" goodAt={s(b, 4)} ket={["có kỳ", "có mốc so", "biết tốt hay xấu"]} ketAt={s(b, 5)} />
      </Phase>
      <Phase from={s(b, 6)}>
        <Err n={2} title="Khái niệm mơ hồ" at={s(b, 6)} bad="Khách tốt của tôi là ai?" badAt={s(b, 7)}
          why={[["với bạn: người chi nhiều", s(b, 8)], ["với AI: một khoảng trống", s(b, 9)]]}
          good="Khách mua ≥ 3 lần trong 6 tháng và chi > 5 triệu là ai?" goodAt={s(b, 10)} ket={["định nghĩa trước, khỏi để AI tự dựng"]} ketAt={s(b, 11)} />
      </Phase>
    </>
  );
};

/* ---------- 02. Lỗi 3–4 ---------- */
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Err n={3} title="Hai ý trong một câu" at={0} bad="Sản phẩm nào bán chạy, và vì sao khách bỏ giỏ?" badAt={s(b, 1)}
          why={[["trả lời nửa vời cả hai", s(b, 2)], ["hoặc quên mất một vế", w(b, 2, "hoặc")]]}
          good="Sản phẩm nào bán chạy nhất tháng này?” Xong rồi mới hỏi: “Vì sao khách bỏ giỏ?" goodAt={s(b, 3)} ket={["một câu, một ý"]} ketAt={s(b, 4)} />
      </Phase>
      <Phase from={s(b, 5)}>
        <Err n={4} title="Tiếng lóng nội bộ" at={s(b, 5)} bad="Đơn ‘bom’ tháng này nhiều không?" badAt={s(b, 6)}
          why={[["bom hàng · khách ruột · hàng xác", s(b, 7)], ["AI không lớn lên ở văn phòng bạn", s(b, 8)]]}
          good="Đơn bị huỷ sau khi giao (khách không nhận) tháng này nhiều không?" goodAt={s(b, 9)} />
      </Phase>
    </>
  );
};

/* ---------- 03. Lỗi 5–7 ---------- */
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Err n={5} title="Hỏi nhân quả từ tương quan" at={0} bad="Gửi email nhiều có làm khách mua thêm không?" badAt={s(b, 1)}
          why={[["khách vốn thích bạn → vừa mở email vừa mua", s(b, 2)]]}
          good="Nhóm nhận email và nhóm không nhận khác nhau thế nào về tỷ lệ mua lại?" goodAt={s(b, 3)} ket={["muốn chắc nguyên nhân: thử nghiệm có đối chứng"]} ketAt={s(b, 4)} />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 9) - 2}>
        <Err n={6} title="Không nêu bộ lọc" at={s(b, 5)} bad="Lợi nhuận đơn này bao nhiêu?" badAt={s(b, 6)}
          why={[["tiền khách trả ≠ tiền về túi", s(b, 7)], ["phí sàn? phí ship? voucher shop gánh?", s(b, 8)]]}
          good="Lợi nhuận đơn này sau phí sàn, phí ship và voucher shop gánh?" goodAt={s(b, 8, 1.5)} />
      </Phase>
      <Phase from={s(b, 9)}>
        <Err n={7} title="Hỏi mở quá" at={s(b, 9)} bad="Phân tích giúp tôi tình hình kinh doanh." badAt={s(b, 10)}
          why={[["tóm tắt đẹp mà vô dụng", s(b, 11)], ["không gắn với quyết định nào", s(b, 11, 1.2)]]}
          good="3 sản phẩm nào sụt doanh thu mạnh nhất tháng này so tháng trước, và vì sao?" goodAt={s(b, 12)} ket={["câu hỏi tốt dẫn tới một hành động"]} ketAt={s(b, 13)} />
      </Phase>
    </>
  );
};

/* ---------- 04. Ba thước đo + AI biết hỏi lại ---------- */
const Rule: React.FC<{ at: number; x: number; icon: "target" | "key" | "doc"; title: string; sub: string; c: string }> = ({ at, x, icon, title, sub, c }) => (
  <Pop at={at} style={{ left: x, top: 280, width: 480 }}>
    <Card style={{ padding: 30, textAlign: "center", minHeight: 330 }}>
      <Icon name={icon} size={100} color={c} />
      <div style={{ font: `800 38px ${DISPLAY}`, color: c, marginTop: 10 }}>{title}</div>
      <div style={{ font: `500 26px/1.4 ${FONT}`, color: C.ink2, marginTop: 8 }}>{sub}</div>
    </Card>
  </Pop>
);
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={150} size={42}>Ba thước đo · tự kiểm trước khi gõ <b>Enter</b></Mid>
        <Rule at={s(b, 1)} x={180} icon="target" title="Cụ thể" sub="mốc thời gian · đối chiếu · bộ lọc" c={SKY} />
        <Rule at={s(b, 2)} x={720} icon="key" title="Một câu một ý" sub="hỏi xong cái này rồi mới tới cái kia" c={AMBER} />
        <Rule at={s(b, 3)} x={1260} icon="doc" title="Định nghĩa rõ" sub="khách tốt · doanh thu · đơn bom" c={EMERALD} />
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={140} size={40}>Phía AI: dấu hiệu của một AI tốt</Mid>
        <Pop at={s(b, 5)} style={{ left: 300, top: 240, width: 1320 }}>
          <AppWindow plain title="Chat với AI" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này?</UserBubble></div>
              <Pop at={s(b, 5, 1.5)} style={{ position: "relative", marginTop: 18, display: "inline-block", background: "#fff", border: `2px solid ${C.acc}`, borderRadius: 22, padding: "18px 26px", font: `500 28px/1.5 ${FONT}` }}>
                Bạn muốn tính theo <b>ngày đặt</b> hay <b>ngày giao thành công</b>? Hai cách lệch nhau đáng kể.
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 6)} style={{ left: 300, top: 600, display: "flex", alignItems: "center", gap: 20 }}>
          <Icon name="stethoscope" size={90} color={EMERALD} /><span style={{ font: `600 30px ${FONT}` }}>như bác sĩ giỏi hỏi thêm trước khi kê đơn</span>
        </Pop>
        <Big at={s(b, 7)} top={730} size={46}><Strike at={s(b, 8)}>trả lời ngay mọi thứ = thông minh</Strike> · <Acc c={C.bad}>đang đoán</Acc></Big>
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
          <Pop at={w(b, 0, "không")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}><Strike at={w(b, 0, "không") + 8}>AI tự hiểu mọi câu mơ hồ</Strike></Tag></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", font: `600 30px ${FONT}`, color: C.ink2 }}>model to hơn → chỉ đoán mượt hơn</Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Pop at={s(b, 2)} style={{ left: 260, top: 200, width: 1400 }}>
          <AppWindow title="Metrics · Doanh thu thuần" style={{ position: "relative" }}>
            <div style={{ padding: 30, display: "grid", gridTemplateColumns: "260px 1fr", rowGap: 22, font: `600 28px ${FONT}` }}>
              <span style={{ color: C.ink3 }}>Định nghĩa</span><span>đơn hoàn tất · trừ chiết khấu · bỏ đơn hoàn</span>
              <span style={{ color: C.ink3 }}>Thời gian</span><span>theo ngày giao thành công</span>
              <span style={{ color: C.ink3 }}>Synonyms</span>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["doanh thu", "doanh số", "tiền bán hàng"].map((t) => <Tag key={t} color={C.ink} bg={C.bg2} size={24}>{t}</Tag>)}
              </div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2, 2.5)} style={{ left: 260, top: 640 }}><Tag color={C.acc} bg="#F5F3FF" size={28}>định nghĩa một lần · khỏi lặp lại bộ lọc mỗi câu hỏi</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 260, top: 740, width: 1400 }}>
          <Card style={{ padding: 22, display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ font: `700 28px ${FONT}` }}>Đơn huỷ sau giao</span><span style={{ color: C.ink3, font: `500 24px ${FONT}` }}>Synonyms:</span>
            <Pop at={s(b, 3, 1)} style={{ position: "relative" }}><Tag color="#fff" bg={C.acc} size={26}>+ đơn bom</Tag></Pop>
            <Tag color={C.ink} bg={C.bg2} size={24}>bom hàng</Tag>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 360, top: 220, width: 1200 }}>
          <AppWindow title="Trợ lý AI · Personality" style={{ position: "relative" }}>
            <div style={{ padding: 30, font: `500 28px/1.7 ${FONT}`, color: C.ink2 }}>
              <div>Bạn là trợ lý phân tích bán hàng…</div>
              <div>Ưu tiên: tăng trưởng so cùng kỳ, top sản phẩm…</div>
              <Pop at={s(b, 4, 1.5)} style={{ position: "relative", marginTop: 8, padding: "10px 16px", borderRadius: 12, background: "#F5F3FF", color: C.ink, fontWeight: 700 }}>Khi không chắc về định nghĩa chỉ số, hỏi lại người dùng.</Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Quy tắc vàng ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag color="#92400E" bg="#FFFBEB" size={30}>Quy tắc vàng</Tag></Pop>
        <Big at={w(b, 0, "đọc")} top={270} size={58}>Trước khi trách AI, <Acc>đọc lại câu hỏi</Acc></Big>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 460, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <div style={{ padding: "18px 28px", borderRadius: 22, background: "#FEF2F2", border: `2px solid ${C.bad}`, font: `600 34px ${FONT}` }}>“Khách tốt là ai?”</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Tag color={C.ink} bg={C.bg2} size={26}>→ chi nhiều?</Tag><Tag color={C.ink} bg={C.bg2} size={26}>→ mua đều?</Tag>
          </div>
        </Pop>
        <Mid at={w(b, 1, "thì")} top={680} size={40}>Bạn hiểu được hai cách → <Acc c={ROSE}>AI cũng vậy</Acc></Mid>
      </Phase>
      <Phase from={s(b, 2)}>
        <OutroCard at={s(b, 2)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Lỗi 1–2" },
  "02": { S: B02, tag: "Lỗi 3–4" },
  "03": { S: B03, tag: "Lỗi 5–7" },
  "04": { S: B04, tag: "Ba thước đo" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_7CAU = LV.total;
export const Long7Cau = LV.Video;
