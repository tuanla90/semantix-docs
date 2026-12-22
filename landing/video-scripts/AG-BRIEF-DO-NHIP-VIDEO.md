# Brief cho Antigravity: đo nhịp video ra mắt sản phẩm của các hãng lớn

> Dán nguyên file này vào Antigravity (chạy trên máy anh, có trình duyệt + terminal).
> Lý do nhờ AG: phiên Claude cloud không vào được YouTube/Vimeo/trang hãng.
> Kết quả AG trả về: `landing/video-scripts/pacing-benchmark.md` + `pacing-benchmark.csv` + ảnh `*.sheet.png`. Sau đó Claude dùng số đo để chỉnh nhịp video mẫu `landing/video/chat-sample/`.

---

## Bối cảnh (cho AG)

Mình đang làm video giới thiệu kiến thức data + sản phẩm **Semanio** (chatbot hỏi dữ liệu bằng tiếng Việt) theo style "chat-first": nền sáng, ô chat là nhân vật chính. Bản mẫu hiện tại bị chê **chậm, ít "wow"**. Cần số đo thật từ video của các hãng lớn để chỉnh nhịp có căn cứ, không đoán.

**Số đo bản mẫu hiện tại (mốc so sánh):**

| video | dài | cắt cứng | độ dài cảnh TB | % frame đứng yên | đứng yên lâu nhất |
|---|---|---|---|---|---|
| chat-sample (Semanio v1) | 52,7s | 0 (toàn mờ dần) | 6,6s/cảnh | **71,5%** | 3,6s |
| chat-sample-v2 | 26,6s | 0 (zoom chồng) | ~5,3s/cảnh | 56,2% | 1,0s |

v2 bị chê: **"chỉ là tua nhanh, không kịp đọc"**. Chữ AI chảy 16 từ/giây, gõ 34 ký tự/giây. Vì vậy cột `text_hold` ở bước 3 là cột quan trọng nhất.

## Bước 1: chọn 12–15 video

Chỉ lấy video **chính thức** trên kênh của hãng, loại **ra mắt sản phẩm/tính năng**, dài 30 giây–3 phút. Không lấy keynote dài, livestream, podcast, video người thật nói chuyện là chính. Ưu tiên video đăng 2025–2026.

Gợi ý nguồn (AG tự tìm đúng video, ghi lại link):
- **AI/chatbot:** OpenAI, Anthropic (Claude), Google Gemini, Perplexity, Cursor, Notion (Notion AI)
- **SaaS nổi tiếng về motion:** Linear, Figma, Stripe, Vercel, Raycast, Arc / The Browser Company
- **Chuẩn mực motion:** Apple (1–2 video giới thiệu tính năng phần mềm, không lấy phim quảng cáo phần cứng)

Ưu tiên video có **giao diện sản phẩm chuyển động** (UI animation, gõ chữ, chat, chart), vì đó là thứ Semanio cần học.

## Bước 2: tải và đo tự động

```bash
pip install yt-dlp numpy
```

```bash
mkdir -p ~/pacing && cd ~/pacing
yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080][ext=mp4]" --ffmpeg-location "<đường dẫn ffmpeg>" -o "%(uploader)s__%(title).60s.%(ext)s" "<LINK_1>" "<LINK_2>" ...
```

Script đo: `landing/video/chat-sample/tools/measure_pacing.py` (cần numpy + ffmpeg, **không cần ffprobe**; trên Windows trỏ `--ffmpeg` tới binary của imageio_ffmpeg). **Không sửa ngưỡng trong script**: phải cùng hệ quy chiếu với mốc Semanio v1. Trước khi đo video hãng, chạy thử lại trên `out/chat-sample.mp4` nếu có: phải ra `static_pct=71.5`.

```bash
python <repo>/landing/video/chat-sample/tools/measure_pacing.py ~/pacing/*.mp4 --ffmpeg "<đường dẫn ffmpeg>" --csv <repo>/landing/video-scripts/pacing-benchmark.csv --sheet --sheet-dir <repo>/landing/video-scripts/pacing-sheets
```

Script cho mỗi video: `cuts`, `asl_s` (độ dài shot trung bình), `cuts_per_min`, `static_pct` (% frame đứng yên), `motion_avg`, `longest_still_s`, kèm ảnh `*.sheet.png` (1 frame mỗi shot).

⚠️ **Không commit file video** vào git (bản quyền + dung lượng). Chỉ commit CSV, file .md và ảnh sheet trong `landing/video-scripts/pacing-sheets/`.

## Bước 3: đo tay những thứ script không đo được

Xem từng video ở tốc độ **0,25x** (hoặc bước từng frame bằng phím `.` `,` trên YouTube). Điền bảng:

| Cột | Cách đo |
|---|---|
| `t_product` | Giây thứ mấy giao diện sản phẩm xuất hiện lần đầu |
| `t_hook` | Giây thứ mấy có câu/hình nói rõ "cái này làm được gì" |
| `ui_anim_ms` | Đo 3 animation UI điển hình (một thẻ hiện ra, một panel trượt, một nút bấm): từ frame bắt đầu chuyển động tới frame dừng hẳn, ghi ms |
| `typing_cps` | Nếu có cảnh gõ chữ: số ký tự / số giây gõ |
| `stream_wps` | Nếu có cảnh AI trả lời chảy chữ: số từ / giây |
| `camera` | Có zoom/pan camera vào UI không? Tốc độ: chậm (>1s) / vừa / gắt (<0,4s) |
| `transitions` | Kiểu chuyển cảnh chính: cắt cứng / morph (vật thể biến thành cảnh sau) / trượt / mờ dần. Đếm từng loại |
| `text_on_screen` | Chữ to trên màn hình: bao nhiêu chữ mỗi lần hiện, giữ bao lâu |
| `text_hold` | **Quan trọng nhất.** Chọn 5 khối chữ đọc được (câu tiêu đề, câu trả lời của AI, chú thích). Mỗi khối ghi: số từ · giây từ lúc hiện đủ tới lúc bắt đầu biến mất. Tính "từ/giây giữ". Bản v2 của Semanio bị chê "tua nhanh, không kịp đọc": cần biết các hãng cho người xem bao nhiêu thời gian đọc |
| `motion_vs_hold` | Trong mỗi cảnh: bao nhiêu % thời gian là chuyển động, bao nhiêu % là đứng yên cho đọc. Các hãng nhanh ở chỗ nào (chuyển cảnh? hiệu ứng?) và chậm ở chỗ nào (giữ chữ?) |
| `voice_wpm` | Nếu có lời đọc: số từ/phút (đếm 20s giữa video × 3) |
| `music_bpm` | Nhịp nhạc nền (ước lượng bằng gõ tay theo nhịp 10s) và cắt có khớp nhịp nhạc không |
| `wow_moments` | 1–3 khoảnh khắc "wow" nhất: mô tả bằng lời + timestamp. Wow đến từ đâu (tốc độ, morph, 3D, chiều sâu, ánh sáng, đồng bộ nhạc...) |

## Bước 4: trả kết quả

Ghi vào `landing/video-scripts/pacing-benchmark.md`:

1. **Bảng tổng** mọi video: link, hãng, thời lượng, các chỉ số tự động + tay.
2. **Trung vị** từng chỉ số cho 3 nhóm (AI/chatbot · SaaS motion · Apple), đặt cạnh dòng "Semanio v1" ở trên.
3. **5–8 kỹ thuật lặp lại nhiều nhất** làm nên cảm giác "nhanh, mượt, wow", mỗi kỹ thuật 1 câu + ví dụ timestamp.
4. **3 video nên học nhất** cho style chat-first, kèm lý do.

Ràng buộc khi viết: chỉ ghi số **đo được**. Không đo được thì ghi "không đo", đừng ước đoán cho đủ bảng. Không chép nguyên văn lời thoại dài của video.

Xong thì báo Claude: "đã có pacing-benchmark". Claude sẽ đối chiếu và chỉnh `chat-sample` (thời lượng cảnh, kiểu chuyển cảnh, tốc độ gõ/chảy chữ, spring, camera).
