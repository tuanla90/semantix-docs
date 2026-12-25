# PLAN v2 — Blog → video Remotion để tạo niềm tin và nhu cầu cho sản phẩm (2026-12-22)

> **Mục tiêu đã chốt (user, 2026-12-22):** video chia sẻ kiến thức data → khán giả **tin** Tuấn hiểu nghề → nhận ra **nhu cầu** → tìm tới sản phẩm **Semanio**. **Remotion là định dạng chính.** Deck facecam (`content-deck`) chỉ là phương án phụ, không vào lịch.
> File này thay cho cách đọc rời `VIDEO_PLAN.md`, `PLAN-VIDEO-CAU-NOI.md` và `SHIP-ORDER.md`. Ba file đó giữ làm tư liệu kỹ thuật và lịch sử.
> ✅ **Tên sản phẩm đã chốt: Semanio** (user xác nhận 2026-12-22, repo sản phẩm chính cũng đã đổi tên). Repo này còn ghi "Semantix" ở 408 file (146 bài blog), 8 script video và voice ("Sơ-men-tích"). Việc đổi tên ở mục 6.1 phải xong trước khi render.

---

## 1. Kho skill dựng video

| Khâu | Công cụ | Trạng thái |
|---|---|---|
| Lên lịch | skill `content-plan` | Cần trỏ sang file này |
| Blog → script | skill `content-writer`, workflow `video-pipeline` (batch: script, thumb.json, soát giọng) | Chạy tốt, điểm giọng 42–45/50 |
| Script → voice | `blog2video audio` (ElevenLabs v3, voice clone, 0,5 credit/ký tự) | Chạy tốt, có retry |
| Voice → timing | `blog2video align` | Chạy tốt |
| Dựng cảnh | `blog2video scaffold` + `edit` (scenes.json, kit icon/chart/lottie) | **Nút thắt:** workflow không làm bước này |
| Render 16:9 + 9:16 | `blog2video build` / `studio` | Chạy tốt, mới dùng cho 2 video |
| Thumbnail | `blog2video thumb` (9 layout, có `mockup` giả lập màn sản phẩm) | Chạy tốt |
| QA | skill `content-check`, `stop-slop` | |
| Đóng gói + đăng | skill `content-publish` | Chưa có API upload |
| Bên ngoài | Topview MCP (`explainer-video-maker`, `kinetic-type`, avatar) | **Không dùng cho lõi** (tốn credit, khó giữ giọng/brand). Có thể thử làm B-roll lẻ |

**Hạ tầng:** engine `blog2video` chỉ có bản local trên máy anh (`file:../../../blog2video`). Voice (`public/audio/`) và mp4 (`out/`) cũng nằm ở local. Phiên cloud chỉ viết được script, scenes.json, thumb.json, gói đăng và skill; **voice và render phải chạy trên máy anh.**

## 2. Tồn kho (quét 2026-12-22)

- 152 bài blog live.
- 14 slug có đủ script, scenes.json, thumb.json và voice trong `video/videos/`. 2 slug đã render (`metric-dimension-kpi`, `mot-nguon-su-that`).
- 30 slug batch 1–4 đã có voice (theo SHIP-ORDER), nhưng **content.py không nằm trong repo** và chưa có scenes.json.
- 8/14 script đang có beat nhắc Semantix (tổng 28 lần): ai-viet-sql-nghe-data, dashboard-linh-hoat-hoa-roi, google-sheets-dung-tran, hanh-trinh-cong-cu, llm-bia-sql, phan-tram-vs-diem-phan-tram, tin-hieu-vs-nhieu, tu-cong-cu-den-tu-duy.
- Chưa video nào lên YouTube.

**Nút thắt:** khâu dựng cảnh và render. Script và voice đã đi trước khoảng 40 video.

---

## 3. Đổi chiến lược nội dung: từ "brand-light" sang "phễu niềm tin"

STYLE.md §4 đang quy định *"kênh là tài sản giáo dục, KHÔNG phải kênh bán hàng, phần lớn clip 0% sản phẩm"*. Mục tiêu mới cần sửa quy định này, nhưng **giữ luật trung thực**: không bịa khách, số liệu hay testimonial.

### Ba tầng video

| Tầng | Tỉ lệ | Vai trò | Sản phẩm xuất hiện thế nào | Ví dụ slug |
|---|---|---|---|---|
| **T1: Kiến thức** (niềm tin) | ~60% | Chứng minh Tuấn hiểu nghề, giải một hiểu lầm data | 1 beat cuối: *"phần ngữ cảnh này chính là thứ Semanio giữ hộ bạn"*. CTA: blog | 4-loai-thang-do-du-lieu, trung-binh-noi-doi, phan-tram-vs-diem-phan-tram, tin-hieu-vs-nhieu |
| **T2: Nỗi đau** (nhu cầu) | ~30% | Dựng lại cảnh quen của SME: 3 con số doanh thu, sếp hỏi lại, Excel vỡ, AI bịa SQL | Beat "cách giải" có **screencast hoặc mockup** sản phẩm 20–40s. CTA: dùng thử hoặc đặt lịch | mot-nguon-su-that, google-sheets-dung-tran, dashboard-linh-hoat-hoa-roi, llm-bia-sql, ai-viet-sql-nghe-data |
| **T3: Sản phẩm** (chuyển đổi) | ~10% | Demo một tác vụ thật từ đầu tới cuối: hỏi tiếng Việt → ra số → ra chart | Toàn video | (chưa có, cần viết) |

### Luật cho beat sản phẩm
- Nêu nỗi đau trước, sản phẩm sau. Sản phẩm luôn là **một** cách giải, không phải "cách duy nhất".
- Định vị bằng so sánh với cái khán giả đang dùng: *"Sheets vẫn tốt, chỗ nó đụng trần là…"*. Không chê công cụ cũ.
- Chỉ show tính năng **đang chạy thật**. Hình phải lấy từ app thật (quay màn hình hoặc mockup bám đúng UI).
- Một video, một CTA, ghi rõ trong `.PUBLISH.md` và outro.

---

## 4. Quy trình một video (Remotion)

| # | Bước | Ai / ở đâu | Đầu ra |
|---|---|---|---|
| 1 | Chọn slug + tầng (T1/T2/T3) | `content-plan`, cloud | Dòng trong bảng mục 5 |
| 2 | Script | `content-writer` / `video-pipeline`, cloud | `content.py` có ghi tầng, beat sản phẩm, beat ✂️ Short |
| 3 | QA script | `content-check` + duyệt tai của anh, cloud | ≥ 40/50, không overclaim |
| 4 | **Dựng scenes.json** | Claude (mới, mục 6.2), cloud | `scenes.json` đủ visual cho mọi cảnh |
| 5 | Quay screencast sản phẩm (chỉ T2/T3) | Anh, máy local | `video/assets/screencast/<slug>-*.mp4` |
| 6 | Voice + align | `blog2video audio` + `align`, máy local | mp3 + timings |
| 7 | Duyệt Studio | `blog2video studio`, máy local | Ghi chú sửa |
| 8 | Render long 16:9 + Short 9:16 | `blog2video build`, máy local | `out/<slug>/` |
| 9 | Thumbnail + gói đăng | `blog2video thumb` + `content-publish` | thumb.png + `.PUBLISH.md` (CTA, chapters) |
| 10 | Upload + hẹn giờ, gắn link vào blog | Anh (tay) | Link YouTube |

## 5. Lịch 10 tuần (burst rồi giảm)

| Tuần | Long-form | Tầng | Short | Việc trước khi lên |
|---|---|---|---|---|
| 1 | `metric-dimension-kpi` | T1 | ✂️ đã render | Có sẵn, thêm CTA vào gói đăng |
| 1 | `mot-nguon-su-that` | T2 | ✂️ đã render | Viết `.PUBLISH.md` |
| 2 | `google-sheets-dung-tran` | T2 | 1 | Render (scenes có sẵn) |
| 3 | `4-loai-thang-do-du-lieu` | T1 | 1 | Render |
| 4 | `llm-bia-sql` | T2 | 1 | Thêm beat screencast, render |
| 5 | `trung-binh-noi-doi` | T1 | 1 | Render |
| 6 | `dashboard-linh-hoat-hoa-roi` | T2 | 1 | Thêm beat screencast, render |
| 7 | **Demo T3 đầu tiên** | T3 | 1 | Viết mới + quay |
| 8 | `phan-tram-vs-diem-phan-tram` | T1 | 1 | Render |
| 9 | `ai-viet-sql-nghe-data` | T2 | 1 | Render |
| 10 | **Đo:** CTR, giữ chân 30s/50%, click CTA, lượt dùng thử. Chỉnh tỉ lệ tầng | | | |

Khi đủ throughput (≥1 render/tuần ổn định) thì mở tiếp kho 30 slug batch 1–4.

## 6. Việc cần làm ngay

1. **Đổi tên sang Semanio (đã chốt).** Phạm vi video: sửa 28 chỗ trong 8 `content.py`, `STYLE.md`, `.PUBLISH.md` và từ điển phát âm `PRON`, rồi **re-voice đúng các beat đó** (`gen_audio.py <slug> <beat>`, ước tính vài nghìn credit). Làm **trước** khi render. ✅ Đã sửa text + `PRON` ("Xê-ma-ni-ô"); còn re-voice 5 beat: ai-viet-sql-nghe-data/05, dashboard-linh-hoat-hoa-roi/05, google-sheets-dung-tran/05, hanh-trinh-cong-cu/06, tu-cong-cu-den-tu-duy/04. Đổi tên trên toàn site (blog, landing, docs) là việc riêng, không nằm trong plan này.
2. **Bổ sung khâu dựng scenes vào `video-pipeline`:** thêm phase "Scenes" để Claude tạo scenes.json từ content.py theo kit, giúp gỡ nút thắt cho 30 slug.
3. **Sửa STYLE.md §4** theo mục 3 (ba tầng, luật beat sản phẩm), sửa `content-writer` cho script ghi tầng, beat sản phẩm và CTA.
4. **Đưa 30 content.py batch 1–4 vào repo** (file nhẹ) để không mất. Voice/mp3 vẫn để local.
5. Viết `mot-nguon-su-that.PUBLISH.md` có CTA.
6. Chốt **đích CTA**: trang landing sản phẩm hay form dùng thử. Lưu ý `/docs/vi/free-trial/` đang là link chết.
7. Đẩy engine `blog2video` lên GitHub private để phiên cloud dùng được và không phụ thuộc một máy.

## 7. Rủi ro

- **Bán lộ quá sớm:** kênh ~1,6k sub cũ đến vì mẹo Sheets. 2–3 tuần đầu giữ T1/T2, demo T3 để tuần 7.
- **Show tính năng chưa có:** mất niềm tin nhanh hơn mọi thứ. Chỉ quay cái đang chạy.
- **Throughput render:** chỉ máy anh render được. Nếu quá một buổi/video thì ưu tiên Short trước long-form.
- **Credit voice:** sửa script sau khi đã voice nghĩa là phải re-voice. Chốt script (bước 3) xong mới voice.

---

## 8. Style video mới: "chat-first" giống các tool chatbot (chốt hướng 2026-12-22)

**Khung hình mẫu:** `style-frames/index.html` + `f1.png`…`f5.png` (thư mục cạnh file này).

### Các tool chatbot làm video thế nào (điểm chung, không chép riêng hãng nào)
- Nền sáng, trung tính, nhiều khoảng trắng. Một màu nhấn duy nhất.
- **Ô chat là nhân vật chính:** câu hỏi gõ từng chữ có con trỏ → câu trả lời chảy ra từng chữ → sinh ra "sản phẩm" (chart, bảng, code).
- Giao diện thật hoặc bám sát giao diện thật, cửa sổ bo góc + bóng mềm, camera zoom/pan chậm vào chỗ cần xem.
- Chữ trên màn hình ít, phông sans hiện đại, motion tiết chế. Kết bằng tên sản phẩm/logo.
- Theo khảo sát 86 explainer AI năm 2026 (ADVIDS): 70/86 mở bằng một dòng chữ hoặc một cảnh chứ không mở thẳng vào UI, và 65/86 kết bằng tên sản phẩm.

### Áp vào kênh: đổi gì so với kit hiện tại
| | Kit cũ | Style mới |
|---|---|---|
| Nền | Tối `#0A0A0A`, lưới dashboard | Sáng `#FAFAF9` + vầng tím rất nhạt (light mode của app) |
| Thiết bị kể chính | Kinetic typography dày, icon Lottie | **Ô chat**: hỏi → trả lời chảy chữ → chart/định nghĩa/SQL |
| Màu nhấn | Xanh `#227FE1` + nhiều màu chart | Tím brand `#783ABF` duy nhất; đỏ chỉ cho "sai" |
| Phông | | Inter / Inter Display, số to đậm |
| Motion | Fade-up, glow, nhiều hiệu ứng | Gõ chữ, stream chữ, zoom camera, con trỏ click. Ít hiệu ứng |
| Phụ đề | | Viên thuốc trắng ở đáy, 1 cụm in đậm |

~~Vì sao hợp mục tiêu bán hàng: khi mọi video, kể cả video kiến thức T1, đều kể bằng ô chat…~~ **Bỏ (2026-12-25).** Kể mọi thứ bằng ô chat Semanio biến video kiến thức thành quảng cáo (bản v3 có ~80% thời lượng là sản phẩm). Sửa thành:

### Luật "kiến thức trước, Semanio sau" (chốt 2026-12-25, mẫu: `landing/video/chat-sample` v4)
- **~75% kiến thức trung tính**: nỗi đau → giải phẫu vì sao → cách sửa ai cũng làm được (kể cả chỉ với Google Sheets) → câu chốt. Phần này mang dấu kênh **Tuấn LA Lab**, không logo sản phẩm, không ô chat Semanio. Hình kể bằng biểu đồ, bảng, thẻ định nghĩa trung tính.
- **~15% beat Semanio, đúng 1 lần, ở cuối**: mở bằng câu "Ở Semanio, tụi mình làm sẵn bước này", ô chat cho thấy đúng thứ người xem vừa học (ví dụ thẻ định nghĩa vừa dựng ở phần cách sửa).
- **Outro ~10%**: kênh là chính, sản phẩm chỉ một dòng nhỏ "Thử Semanio miễn phí · link ở mô tả".
- Ô chat (F1, F3, F7, F8, F10) chỉ dùng ở beat Semanio và ở video T3 demo. Video T1/T2 dùng F4, F6, F9, F11 và cảnh waterfall/đặt tên/thẻ định nghĩa của v4.
- Video T3 (demo) mới được kể bằng ô chat từ đầu đến cuối.

### 5 loại cảnh (thay bộ scene cũ)
| Mã | Cảnh | Dùng ở | File mẫu |
|---|---|---|---|
| F1 | **Hook**: câu hỏi lớn + ô nhập đang gõ | Mở mọi video | f1.png |
| F2 | **Giải thích**: hội thoại, trả lời stream, từ khoá tô tím | T1 | f2.png |
| F3 | **Beat sản phẩm**: trả lời kèm chart + thẻ "Định nghĩa đang dùng" + SQL, con trỏ click | T2/T3 | f3.png |
| F4 | **Nhịp nhấn**: một con số / một so sánh, nền sạch | Chuyển đoạn | f4.png |
| F5 | **Short 9:16**: cùng ô chat xếp dọc, tiêu đề to phía trên | Short | f5.png |
| F6 | **So sánh 2 câu trả lời**: cùng câu hỏi, AI thiếu ngữ cảnh vs Semanio có định nghĩa | T2 (beat lật) | f6.png |
| F7 | **AI hỏi lại**: câu hỏi mơ hồ → hỏi lại kèm lựa chọn, con trỏ chọn | T1/T2 | f7.png |
| F8 | **Đang xử lý**: các bước hiện lần lượt (hiểu câu hỏi → dùng định nghĩa → chọn bảng → chạy) | T2/T3 | f8.png |
| F9 | **Ba con số vênh**: ba phòng ba thẻ số, cùng một câu hỏi | Mở đầu T2 | f9.png |
| F10 | **Bảng kết quả + gợi ý hỏi tiếp** | Demo T3 | f10.png |
| F11 | **Sơ đồ khái niệm 3 tầng**: câu hỏi → lớp định nghĩa → nguồn dữ liệu | T1 | f11.png |
| F12 | **Lời kể người thật**: ảnh Tuấn + 1 câu chuyện nghề THẬT (lấy từ author bible) | Mọi tầng, tạo niềm tin | f12.png |
| F13 | **Outro + CTA**: logo, ô hỏi trống, một lời mời duy nhất | Cuối mọi video | f13.png |

**Tần suất gợi ý trong một video 5–7 phút:** F1 ×1 mở · F2/F7 là thân bài (60–70% thời lượng) · F4 xen 2–3 lần làm nhịp · F9 hoặc F6 ×1 cho video T2 · F3/F8/F10 ×1 cho beat sản phẩm · F12 ×1 (≤ 1 lần) · F13 ×1 kết.

### Luật riêng
- Không dùng logo, hình "orb", ngôi sao hay màu đặc trưng của hãng khác. Chỉ mượn **ngữ pháp** chung của thể loại.
- Cảnh F3 phải bám giao diện **thật** của app Semanio. Nếu app khác mockup thì sửa mockup, không sửa app trong video. Số liệu ghi "dữ liệu minh hoạ".
- Kit cũ (dark + kinetic) giữ cho 2 video đã render. Video mới dùng style mới. Không trộn hai style trong một video.

### Việc kỹ thuật (làm trong engine `blog2video`, máy local)
1. Thêm theme `light-chat` vào `video.config.json` (token màu + phông như trên).
2. Thêm component kit: `ChatWindow`, `PromptTyping` (gõ theo timings), `StreamAnswer` (chảy chữ theo word timings đã có từ `align`), `ArtifactChart`, `MetricDefCard`, `SqlBlock`, `CameraZoom`, `Cursor`.
3. Thêm loại cảnh F1–F5 vào schema `scenes.json`. Viết lại scenes cho video đầu tiên (`google-sheets-dung-tran`) làm mẫu, duyệt Studio rồi mới nhân rộng.
4. Thumbnail: thêm layout `chat` (câu hỏi lớn + ô chat) bên cạnh `mockup`.
