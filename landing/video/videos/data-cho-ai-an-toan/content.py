# Canonical voiceover per beat — video bản dài (blog kt-012 "Đưa dữ liệu cho AI có an toàn không?").
# Nguồn: landing/src/content/blog/data-cho-ai-an-toan.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Khác blog có chủ đích: beat 02 tách "không huấn luyện" khỏi "không lưu" (nhà cung cấp API vẫn có thể giữ log một thời gian).

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Chị chủ shop xem thử một công cụ AI. Hay thật. Rồi chị hỏi: đưa hết số khách, giá vốn của tôi cho nó, lỡ rò ra ngoài thì sao?\n"
"Lo vậy là đúng. Nhưng hỏi AI có an toàn không, thì chẳng ai trả lời được.\n"
"Giống hỏi: gửi tiền có an toàn không? Còn tuỳ gửi ở đâu, và ai giữ chìa khoá.\n"
"[confident] Nên đổi thành bốn câu hỏi. Câu nào cũng kiểm tra được.",

"01":
"Câu một: AI thấy những gì?\n"
"Nhiều người tưởng nó phải đọc từng khách, từng đơn, mới trả lời được. Không cần.\n"
"Nó chỉ cần tấm bản đồ: có bảng đơn hàng, có cột doanh thu, doanh thu là tiền sau khi trừ hàng hoàn.\n"
"Giống thuê đầu bếp về nhà. Bạn đưa công thức, họ nấu trong bếp của bạn. Chứ không ai khuân cả cái tủ lạnh sang nhà họ.\n"
"AI viết câu lệnh. Câu lệnh chạy trong máy của bạn. Danh sách khách nằm yên tại chỗ.",

"02":
"Câu hai: thứ gửi đi thì đi đâu, và có bị giữ lại không?\n"
"Cùng một hãng AI, thường có hai cửa. Cửa chat cá nhân, nội dung bạn gõ có thể được dùng để dạy AI, tuỳ cài đặt. Cửa cho doanh nghiệp, các hãng lớn thường cam kết không dùng để dạy.\n"
"Nhưng để ý: không dùng để dạy, khác với không lưu. Nhiều nơi vẫn giữ nhật ký một thời gian.\n"
"Nên đừng nghe truyền miệng. Mở điều khoản ra, tìm đúng hai chữ: huấn luyện, và lưu trữ.",

"03":
"Câu ba: ai giữ chìa khoá?\n"
"Muốn gọi AI thì phải có một cái khoá. Nếu là khoá của bên bán công cụ, dữ liệu đi qua tay họ, bạn phải tin thêm một người.\n"
"Nếu là khoá của bạn, hoá đơn về bạn, và rút khoá lúc nào là cắt lúc đó.\n"
"Còn dữ liệu nhạy cảm nhất thì đặt cả hệ thống trong máy chủ của mình.\n"
"Tôi làm báo cáo ở ngân hàng. Câu đầu tiên tôi hỏi không phải AI này giỏi cỡ nào, mà là: dữ liệu có ra khỏi nhà không?",

"04":
"Câu bốn, ít người nghĩ tới: trong công ty, ai được hỏi gì?\n"
"Bạn nhân viên không mở được bảng lương. Nhưng gõ cho AI: lương trung bình phòng kế toán là bao nhiêu? Nó trả lời luôn. Thế là có cửa sau.\n"
"Cách chặn: người hỏi có quyền tới đâu, AI chỉ được lấy tới đó.\n"
"Quản lý chi nhánh Hà Nội hỏi doanh thu, thì ra doanh thu Hà Nội. Không hơn một dòng.",

"05":
"[warm] Vậy lần tới có ai hỏi: đưa dữ liệu cho AI có an toàn không? Đừng trả lời có, hay không.\n"
"Hỏi lại bốn câu. AI thấy gì? Gửi đi đâu? Ai giữ khoá? Ai được hỏi gì?\n"
"Bên nào trả lời rõ được cả bốn, hãy ngồi nói chuyện tiếp.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/admin/security.md (AI nhận tên bảng, tên cột, mô tả, quy tắc; SQL chạy trên database của DN; khuyến nghị user chỉ đọc),
# vi/contexts/rls.md (tự thêm điều kiện lọc theo người hỏi ở server), vi/free-trial/04-upgrade.md (khoá riêng + cài trên máy chủ riêng: gói Enterprise).
# KHÔNG nói "AI không bao giờ thấy kết quả" và "không lưu gì": docs còn chỗ chưa khớp (AI viết nhận xét số liệu; cache kết quả ở Redis).
BEATS["04b"] = (
"[warm] Đem bốn câu đó hỏi Semanio nhé.\n"
"Để viết câu lệnh, AI nhận câu hỏi của bạn, tên bảng, tên cột và định nghĩa. Câu lệnh chạy ngay trên database của bạn, và bạn chỉ cần cấp cho nó tài khoản chỉ đọc.\n"
"Ai hỏi thì lọc theo quyền người đó, tự thêm vào từng câu lệnh.\n"
"Còn khoá AI riêng, và cài trong máy chủ của mình, thì có ở gói Enterprise.\n"
"Tin thì tốt. Nhưng cứ hỏi, và cứ bắt bên bán chỉ ra cho xem."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"database": "đa-ta-bây",
"Enterprise": "en-tơ-prai",
"AI": "ây-ai",
}
