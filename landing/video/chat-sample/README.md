# Video mẫu style "chat-first" (Semanio)

Bản mẫu ~53s, **không voice**, dùng để duyệt style trước khi đưa component vào engine `blog2video`.
Các cảnh theo thứ tự: F9 ba con số → F1 hook gõ câu hỏi → F7 AI hỏi lại → F8 đang xử lý → F3 trả lời + chart + định nghĩa (camera zoom) → F6 so sánh → F4 nhịp nhấn → F13 outro.
Số liệu đều là ví dụ minh hoạ. Logo "C" tím là logo tạm.

```bash
npm install
npm run studio   # xem/chỉnh trong Remotion Studio
npm run render   # v1 -> out/chat-sample.mp4
npm run render:v2  # v2 nhịp nhanh -> out/chat-sample-v2.mp4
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
