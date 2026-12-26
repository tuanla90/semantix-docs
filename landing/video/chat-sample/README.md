# Video mẫu style "chat-first" (Semanio)

Bản mẫu ~53s, **không voice**, dùng để duyệt style trước khi đưa component vào engine `blog2video`.
Các cảnh theo thứ tự: F9 ba con số → F1 hook gõ câu hỏi → F7 AI hỏi lại → F8 đang xử lý → F3 trả lời + chart + định nghĩa (camera zoom) → F6 so sánh → F4 nhịp nhấn → F13 outro.
Số liệu đều là ví dụ minh hoạ. Logo "C" tím là logo tạm.

```bash
npm install
npm run studio   # xem/chỉnh trong Remotion Studio
npm run render   # v1 -> out/chat-sample.mp4
npm run render:v2  # v2 (bị chê "tua nhanh") -> out/chat-sample-v2.mp4
npm run render:v3  # v3 nhịp hai pha theo benchmark -> out/chat-sample-v3.mp4
npm run render:v4  # v4 kiến thức trước, Semanio sau -> out/chat-sample-v4.mp4
```

Trên Windows: sửa `remotion.config.ts` trỏ tới Chrome cài sẵn (như `landing/video/remotion.config.ts`).

- `src/kit.tsx`: component dùng lại (ChatWindow, UserBubble, Assistant chảy chữ, Pill, Cursor, Camera, Caption...). Khi port sang engine: thay `useStreamWords` bằng word timings từ `align`.
- `src/Scenes.tsx`: 8 cảnh + thời lượng.

## v2: nhịp nhanh (`src/ScenesV2.tsx`, composition `ChatSampleV2`, 26,6s)

- Hiệu ứng "snap" ~0,35s, hơi nảy (thay ~1s của v1). Bật bằng `<Motion.Provider value="snap">`.
- F1 → F7 → F8 → F3 gộp thành **một cảnh chat liền**: ô nhập biến hình thành cửa sổ, phần hỏi lại và các bước thu gọn thành 1 dòng khi xong, camera đẩy vào thẻ định nghĩa rồi lùi ra.
- Chuyển cảnh zoom chồng 8 frame (thay mờ qua nền trắng). Số đếm chạy lên ở cảnh ba con số, chữ đập từng từ, logo lắp ráp ở outro.
- Nền và camera trôi nhẹ liên tục.

| Số đo (`tools/measure_pacing.py`) | v1 | v2 |
|---|---|---|
| Thời lượng | 52,7s | 26,6s |
| % frame đứng yên | 71,5% | 56,2% |
| Đứng yên lâu nhất | 3,6s | 1,0s |
| Mật độ chuyển động TB | 0,72 | 1,25 |

Chưa đối chiếu với số đo video các hãng (chờ `landing/video-scripts/pacing-benchmark.md` từ Antigravity).

## v3: nhịp hai pha theo `landing/video-scripts/pacing-benchmark.md` (`src/ScenesV3.tsx`, 33,3s)

v2 bị chê "chỉ là tua nhanh, không kịp đọc". Benchmark 15 video hãng lớn cho thấy họ không chảy chữ chậm hơn, mà **bung nhanh rồi giữ cho đọc**:

- Bung UI ~300ms, rồi giữ chữ theo **số từ / 3,5** (chuẩn đo được 3,3–3,8 từ/giây giữ).
- Chỉ gõ từng ký tự ở câu hỏi đầu (45 cps). AI chảy chữ 12 từ/giây (trung vị AI/chatbot 12,4).
- Camera pan ~2% khung mỗi đoạn 3,3s, thở nhẹ: không có frame chết nhưng không chóng mặt.
- Mọi mốc thời gian bám lưới 120 BPM (`BEAT = 15` frame), sẵn để khớp nhạc nền.

| Số đo | v1 | v2 | **v3** | Trung vị AI/chatbot | Apple |
|---|---|---|---|---|---|
| Thời lượng | 52,7s | 26,6s | 33,3s | | |
| % frame đứng yên | 71,5% | 56,2% | **35,6%** | 36,1% | 24,6% |
| Đứng yên lâu nhất | 3,6s | 1,0s | 1,6s | | |
| Chảy chữ (từ/giây) | | 16 | 12 | 12,4 | |
| Gõ (ký tự/giây) | | 34 | 45 | 47 | |

Đã thử pan 5% như video Claude: static_pct tụt còn 5,2% (lệch hẳn mọi mốc, nhìn chóng mặt) nên hạ xuống 2%.

## v4: kiến thức trước, Semanio sau (`src/ScenesV4.tsx`, 40,4s)

v3 bị nhận xét "quảng cáo quá": ~80% thời lượng là ô chat Semanio, logo ở mọi frame. v4 giữ nhịp v3 nhưng đảo cấu trúc:

| Cảnh | Nội dung | Thời lượng | Thương hiệu |
|---|---|---|---|
| 1. Nỗi đau | Ba phòng, ba con số. "Ai đúng?" | 4s | Tuấn LA Lab |
| 2. Giải phẫu | Waterfall: 5,61 − huỷ − hoàn = 4,82 − chưa xuất HĐ = 4,37. Mỗi phòng dừng ở một bước | 9s | Tuấn LA Lab |
| 3a. Cách sửa 1 | "Ba con số đều đúng. Chỉ thiếu ba cái tên": GMV / Doanh thu thuần / Doanh thu đã xuất HĐ | 6,5s | Tuấn LA Lab |
| 3b. Cách sửa 2 | Thẻ định nghĩa: công thức, nguồn, không gồm, người chốt. "Một trang Google Sheets cũng làm được" | 8s | Tuấn LA Lab |
| 4. Chốt | "Một con số. Một cái tên. Một định nghĩa." | 3s | Tuấn LA Lab |
| 5. Ở Semanio | Một câu hỏi, trả lời 4,82 tỷ kèm thẻ định nghĩa đã chốt | 7s | Semanio |
| 6. Outro | Tuấn LA Lab + một dòng "Thử Semanio miễn phí" | 4s | Kênh |

Tỉ lệ: kiến thức ~73%, sản phẩm ~17%, outro ~10%. Số đo: static_pct 46,4% (giữa AI 36% và SaaS 57%), đứng yên lâu nhất 2,3s.
Camera trôi 15px/đoạn: 10px làm static_pct vọt lên 69% (ngưỡng phát hiện), 20px tụt còn 13% vì cảnh chữ to có nhiều cạnh.

## Bản dài: "Một nguồn sự thật" (`src/LongMotNguon.tsx`, 3 phút 20 giây)

Long-form 16:9 đầu tiên theo style v4, dựng theo **voice thật** của slug `mot-nguon-su-that`:
- Thời lượng từng beat lấy từ `landing/video/videos/mot-nguon-su-that/beats.json`. Mọi hiệu ứng neo vào giây bắt đầu của câu trong `timings.json`, nên hình khớp lời.
- Phụ đề chạy theo từng từ của voice (từ đã đọc thì đậm).
- Phần kiến thức (beat 00–05a) mang dấu kênh Tuấn LA Lab. Semanio chỉ xuất hiện ở đoạn cuối beat 05 ("Cần đổi định nghĩa thì sửa đúng một chỗ…"): bật một công tắc trong định nghĩa, ba báo cáo cập nhật theo. Thêm một dòng nhỏ ở outro.
- Lời thoại hiện **không nhắc tên Semanio** (nói "Semantic Layer"). Muốn beat sản phẩm có lời thì re-voice câu cuối beat 05, ví dụ thêm "Ở Semanio, tụi mình làm đúng việc này".

### Ghép voice thật (trên máy anh, nơi có file audio)
File audio không nằm trong repo. Chép thư mục audio của slug sang `public/` của project này, rồi render với `audio: true`:

```
mkdir public\audio
xcopy /E /I <blog2video>\public\audio\mot-nguon-su-that public\audio\mot-nguon-su-that
npx remotion render src/index.ts LongMotNguon out/mot-nguon-su-that.mp4 --props="{\"audio\":true}"
```

Tên file phải đúng như `beats.json`: `audio/mot-nguon-su-that/beat-00.mp3` … `beat-06.mp3`. Render mặc định (`npm run render:long`) là bản câm có phụ đề, để duyệt hình.

### Cập nhật 2026-12-26: bỏ "lắc chữ", thêm beat 05b giới thiệu Semanio
- Camera bản dài **không trôi ngang nữa** (bản trước trôi qua lại 15px làm chữ lắc). Giờ chỉ zoom vào rất chậm, một chiều, 1 → 1,02 suốt mỗi beat.
- Beat 05 trở lại trung tính (từ điển chỉ số, không logo). Semanio có beat riêng **05b (~29s)** ngay sau: kết nối nguồn (Google Sheets, PostgreSQL, BigQuery) → định nghĩa chỉ số một lần → ai cũng hỏi bằng tiếng Việt, câu trả lời kèm định nghĩa đã dùng và câu truy vấn → Sales, Finance, Marketing ra một con số. Mọi tính năng nêu ra đều có trong docs `vi/connections`, `vi/ai-chat`.
- **Lời thoại 05b đã viết trong `videos/mot-nguon-su-that/content.py`, chưa thu voice.** Hình đang chạy theo timings ước lượng (`src/est/mot-nguon-su-that-05b.json`, tạo bằng `tools/estimate_timings.py` theo tốc độ giọng 3,95 từ/giây của chính slug này). Thu voice 05b + align xong thì code tự dùng số thật, không phải sửa gì.

## Khung bản dài dùng chung + thương hiệu một chỗ (2026-12-26)
- **`src/brand.ts`**: tên sản phẩm, slug hiện trên cửa sổ app, tagline, lời mời dùng thử, tên kênh, màu nhấn. Chốt thương hiệu xong chỉ sửa file này, mọi bản dài đổi theo (video mẫu v1–v4 giữ nguyên để so sánh).
- **`src/longkit.tsx`**: khung chung cho bản dài: nạp timings/beats (`loadSlug`, tự chèn beat chưa thu voice bằng timings ước lượng), `Phase`/`Pop`/thẻ số/huy hiệu/mũi tên, phụ đề theo từng từ, cửa sổ app, outro chuẩn, `makeLongVideo` ráp các beat + audio.
- Mỗi video mới = một file `Long<Slug>.tsx` chỉ chứa hình của từng beat.

| Video | File | Thời lượng | Render |
|---|---|---|---|
| Một nguồn sự thật | `LongMotNguon.tsx` | 3:50 (05b ước lượng) | `npm run render:long` |
| Metric, Dimension, KPI | `LongMetricKpi.tsx` | ~4:28 (05b ước lượng) | `npm run render:metric` |
| Google Sheets đụng trần | `LongGoogleSheets.tsx` | 3:01 | `npm run render:sheets` |
| 4 loại thang đo dữ liệu | `LongThangDo.tsx` | 3:14 (05b ước lượng) | `npm run render:thangdo` |
| LLM bịa SQL | `LongLlmSql.tsx` | 3:09 (05b ước lượng) | `npm run render:llmsql` |
| Trung bình nói dối | `LongTrungBinh.tsx` | 3:05 (05b ước lượng) | `npm run render:trungbinh` |
| Dashboard linh hoạt hoá rối | `LongDashboard.tsx` | 2:23 | `npm run render:dashboard` |
| Phần trăm vs điểm phần trăm | `LongPhanTram.tsx` | 3:25 (05b ước lượng) | `npm run render:phantram` |
| AI viết SQL, nghề data đi đâu | `LongAiSql.tsx` | 2:24 | `npm run render:aisql` |
| Fact và Dimension | `LongFactDim.tsx` | 2:58 (04b ước lượng) | `npm run render:factdim` |
| Hành trình mười năm qua các công cụ | `LongHanhTrinh.tsx` | 3:02 | `npm run render:hanhtrinh` |
| Chỉ số báo trước vs đã rồi | `LongLeadLag.tsx` | 2:55 (04b ước lượng) | `npm run render:leadlag` |
| Tín hiệu vs nhiễu | `LongTinHieu.tsx` | 2:45 (04b ước lượng) | `npm run render:tinhieu` |
| Từ công cụ đến tư duy | `LongTuDuy.tsx` | 2:18 | `npm run render:tuduy` |

### Việc thu voice còn lại

- **Thu mới beat sản phẩm** (lời đã viết trong `content.py`, timings đang ước lượng ở `src/est/`): `mot-nguon-su-that` 05b, `metric-dimension-kpi` 05b, `4-loai-thang-do-du-lieu` 05b, `llm-bia-sql` 05b, `trung-binh-noi-doi` 05b, `phan-tram-vs-diem-phan-tram` 05b, `data-modeling-fact-dimension` 04b, `leading-lagging-indicator` 04b, `tin-hieu-vs-nhieu` 04b. Thu xong thì chạy lại align để có timings thật và xoá file `src/est/` tương ứng.
- **Thu lại câu còn đọc "Semantix"**: `google-sheets-dung-tran` 05, `dashboard-linh-hoat-hoa-roi` 05, `ai-viet-sql-nghe-data` 05 câu 0, `hanh-trinh-cong-cu` 06 câu 0, `tu-cong-cu-den-tu-duy` 04 câu 6. Phụ đề đã tự sửa sang Semanio.
- Tên công cụ chỉ ghi chữ (Excel, Power BI, Looker Studio, TikTok Shop…), không dùng logo. Phụ đề gộp chữ phiên âm về tên gốc bằng `fix` hoặc `joinPhrase` trong `longkit.tsx`.

`google-sheets-dung-tran` đã có beat sản phẩm trong voice (05), không cần 05b. Audio beat 05 cũ còn đọc "Semantix": cần re-voice. Phụ đề đã tự sửa tên cũ và chữ phiên âm ("Gu-gồ Sít" → "Google Sheets") qua bảng `fix` trong `makeLongVideo`.

Cả hai đều có beat **05b** giới thiệu Semanio, lời mới đã viết trong `content.py` của slug, **chưa thu voice**. Ghép audio: chép `public/audio/<slug>` từ blog2video sang `public/audio/<slug>` của project này rồi render với `--props="{\"audio\":true}"`.
