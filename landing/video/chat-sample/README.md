# Video mẫu style "chat-first" (Semanio)

Bản mẫu ~53s, **không voice**, dùng để duyệt style trước khi đưa component vào engine `blog2video`.
Các cảnh theo thứ tự: F9 ba con số → F1 hook gõ câu hỏi → F7 AI hỏi lại → F8 đang xử lý → F3 trả lời + chart + định nghĩa (camera zoom) → F6 so sánh → F4 nhịp nhấn → F13 outro.
Số liệu đều là ví dụ minh hoạ. Logo "C" tím là logo tạm.

```bash
npm install
npm run studio   # xem/chỉnh trong Remotion Studio
npm run render   # ra out/chat-sample.mp4
```

Trên Windows: sửa `remotion.config.ts` trỏ tới Chrome cài sẵn (như `landing/video/remotion.config.ts`).

- `src/kit.tsx`: component dùng lại (ChatWindow, UserBubble, Assistant chảy chữ, Pill, Cursor, Camera, Caption...). Khi port sang engine: thay `useStreamWords` bằng word timings từ `align`.
- `src/Scenes.tsx`: 8 cảnh + thời lượng.
