# PLAN v2 — Chuyển blog thành video (làm lại, 2026-12-22)

> Thay cho cách đọc rời `VIDEO_PLAN.md` + `PLAN-VIDEO-CAU-NOI.md` + `SHIP-ORDER.md`. Ba file đó giữ làm tư liệu; file này là bản điều phối hiện hành.
> Lý do làm lại: dây chuyền render Remotion đã tốn ~93k credit voice từ tháng 7 mà mới ra **2 video mp4**. Tháng 8 đã rẽ sang deck tự bấm + facecam nhưng chưa có plan nối hai đường.

---

## 1. Kho skill dựng video hiện có

### Trong repo (`.claude/`)
| Skill / workflow | Làm gì | Đầu ra | Ghi chú |
|---|---|---|---|
| `content-writer` | Blog → script văn nói theo giọng Tuấn | `video/videos/<slug>/content.py` + `<slug>.PUBLISH.md` | Đọc STYLE.md + BLOG-TO-VIDEO.md |
| `video-pipeline` (workflow) | Batch slug → script → thumb.json → tự soát giọng (≤2 vòng) | content.py + thumb.json, điểm giọng | **Không** dựng scenes.json, không voice, không render |
| `content-deck` | Blog đã chốt → deck HTML tự bấm + kịch bản nói (quay OBS, facecam) | `video-decks/<slug>/deck.html` + `kich-ban-noi.md` | Hướng mới nhất (08/2026); mẫu: `llm-bia-sql` |
| `content-check` | QA giọng / NDA / SEO / build | Verdict | Dùng cho cả script |
| `content-publish` | Gói đăng YouTube, thumbnail, checklist | `.PUBLISH.md` | Upload API `publishAt` **chưa dựng** |
| `content-plan` | Rà tiến độ, gợi ý batch | Cập nhật plan | |
| `stop-slop` | Gỡ văn AI | | Bắt buộc trước khi giao |

### Engine `blog2video` (repo riêng, ngoài repo này)
`landing/video/package.json` trỏ `"blog2video": "file:../../../blog2video"` = **bản local trên máy anh**. Lệnh: `scaffold · audio (ElevenLabs v3) · align · registry · studio · edit · thumb · build`.
⚠️ Phiên cloud này **không thấy** repo engine (không có trên GitHub mà session truy cập được) → mọi bước render/voice chỉ chạy được trên máy anh.

### Bên ngoài: Topview (MCP đã kết nối)
Đã tra catalog 173 skill. Liên quan:
- `blog-clip-talking-video-toolkit`: chuẩn hình cho clip nói trích từ blog dài.
- `explainer-video-maker`: thư viện 16 style explainer (có style dựng data 3D).
- `shorts-effects-maker-kinetic-type-style`: đắp hiệu ứng kinetic lên video **đã quay sẵn**, giữ lời và timing.
- Canvas "article → video" + `topview_avatar_video` (avatar từ ảnh).

**Đánh giá:** không thay được lõi. Tốn credit cho mỗi lần sinh, khó giữ giọng Việt và brand tím, còn avatar AI đi ngược quyết định "không uncanny" (VIDEO_PLAN §L). Chỉ đáng thử ở **một chỗ**: đắp kinetic cho Short cắt từ bản facecam (mục 4, bước 6), thử 1 clip trước khi dùng đều.

---

## 2. Tồn kho thật (quét repo 2026-12-22)

| Hạng mục | Số lượng | Ở đâu |
|---|---|---|
| Blog live | 152 bài | `src/content/blog/` |
| Slug có đủ content.py + scenes.json + thumb.json | 14 | `video/videos/` (đã commit) |
| Có voice ElevenLabs | 44 (14 cũ + 30 batch 1–4) | `public/audio/` **trên máy anh**, không vào git |
| content.py của 30 batch mới | 30 | **Không có trong repo**: cần anh xác nhận còn ở máy local |
| Đã render mp4 | 2 (`metric-dimension-kpi`, `mot-nguon-su-that`) | `video/out/` local |
| Gói `.PUBLISH.md` | 7 | `video-scripts/` |
| Deck facecam | 2 (`llm-bia-sql`, `tro-lai`) | `video-decks/` |
| Đã lên YouTube | 0 (theo plan) | |

**Nút thắt:** khâu viết đã chạy trước khâu ra lò quá xa. 44 video có voice mà mới 2 file mp4 và chưa video nào lên sóng.

---

## 3. Quyết định đề xuất: hai làn, một lịch

| | Làn A, **Facecam deck** (chính) | Làn B, **Remotion render** (phụ) |
|---|---|---|
| Dùng cho | Long-form hằng tuần | Short 9:16 + vét tồn kho đã có voice |
| Vì sao | Mặt thật, giọng thật: hợp "dàn anh quán cafe" và kênh hồi sinh cần gặp lại người quen. Không tốn credit. Một tập ≈ 1 buổi quay. | Đã trả tiền voice rồi; kinetic cắt Short tốt |
| Skill | content-deck → content-check → content-publish | engine blog2video (máy anh) → content-publish |
| Không làm | Không render, không TTS | **Không gen voice mới** cho tới khi có ≥3 video render lên sóng và có số giữ chân |

Lý do chọn A làm chính: hai deck đã có, chi phí gần 0, và làn B đã chứng minh là chậm (từ tháng 7 tới giờ ra 2 mp4).

---

## 4. Quy trình một tập (làn A)

1. **Chọn slug** theo lịch ở mục 5 (`content-plan`).
2. **Rà bài blog**: bài cũ chưa qua merge AG thì chạy `content-check` trên bài trước. Sửa bài trước, dựng deck sau.
3. **`/content-deck <slug>`** → deck.html + kich-ban-noi.md (6–9 beat, ~5–6 phút). Nếu slug đã có `content.py`, lấy BEATS làm xương thay vì bẻ lại từ đầu.
4. **Duyệt**: anh mở `/admin` → 🖥 Slide, bấm thử, đọc kịch bản thành tiếng một lượt. Claude sửa theo góp ý.
5. **Quay** OBS (webcam góc dưới-phải, `G` để canh ô). Cắt thô đầu/cuối.
6. **Short**: chọn 1 beat punchy trong kịch bản (đánh dấu ✂️ ngay ở bước 3), cắt dọc từ bản quay. Muốn thêm chữ chạy thì chọn một trong hai: (a) làn B render kinetic cho đúng beat đó nếu slug có scenes, hoặc (b) thử Topview `kinetic-type` trên clip đã quay (hỏi giá trước).
7. **`/content-publish <slug>`** → `.PUBLISH.md` (3 tiêu đề, mô tả, chapters theo slide, comment ghim) + thumbnail `blog2video thumb`.
8. Anh upload và hẹn giờ tay trên YouTube Studio. API upload để sau 8 tập.
9. Gắn link video vào bài blog (callout 🎬) và cập nhật bảng ở mục 5.

## 5. Lịch 8 tuần đầu (burst rồi giảm)

| Tuần | Long-form (làn A) | Short | Ghi chú |
|---|---|---|---|
| 1 | `tro-lai` (deck có sẵn) + `metric-dimension-kpi` (mp4 có sẵn) | 1 từ metric-dimension-kpi (đã render) | Burst: kênh sống lại |
| 1 | `llm-bia-sql` (deck có sẵn) | | 3 video tuần đầu |
| 2 | `mot-nguon-su-that` (mp4 có sẵn, thiếu PUBLISH.md) | 1 | |
| 3 | `google-sheets-dung-tran` (bridge) | 1 | content.py có sẵn → deck |
| 4 | `4-loai-thang-do-du-lieu` | 1 | |
| 5 | `phan-tram-vs-diem-phan-tram` | 1 | |
| 6 | `trung-binh-noi-doi` | 1 | |
| 7 | `dashboard-linh-hoat-hoa-roi` | 1 | |
| 8 | **Đo**: CTR, % giữ chân 30s/50%, sub mới. Quyết định giữ làn A, nâng làn B, hay trộn | | |

Song song (làn B, khi anh rảnh máy): render 12 slug còn lại trong `video/videos/` theo thứ tự lịch, ưu tiên bản **Short** trước.

## 6. Việc cần làm ngay (theo thứ tự)

1. **Anh xác nhận**: thư mục `blog2video` + `public/audio` + content.py của 30 batch mới còn trên máy không? Nên commit content.py/thumb.json của 30 slug đó vào `video/videos/` (file nhẹ) để không mất.
2. Viết `mot-nguon-su-that.PUBLISH.md` (Claude làm được ngay ở đây).
3. Rà 2 deck có sẵn bằng `content-check` + chụp screenshot duyệt.
4. Dựng deck tuần 3–4 (`google-sheets-dung-tran`, `4-loai-thang-do-du-lieu`) từ content.py có sẵn.
5. Sửa `content-deck` SKILL: thêm bước "slug đã có content.py thì dùng BEATS làm xương" và "đánh dấu ✂️ beat cắt Short".
6. Sửa `content-plan` SKILL: đọc file này thay vì PLAN-VIDEO-CAU-NOI.md.

## 7. Rủi ro

- **Engine chỉ ở local**: mất máy là mất dây chuyền render. Nên đẩy `blog2video` lên GitHub (private).
- **Kịch bản deck dài như bài viết**: giữ 6–9 slide, slide là điểm neo, lời nói mới là nội dung.
- **Bài blog cũ xưng "tôi"**: đổi sang "mình" khi nói, không sửa bài gốc.
- **Burst rồi tắt**: tuần 1 dùng toàn hàng có sẵn để dồn sức quay cho tuần 3 trở đi.
