# Canonical voiceover per beat — video bản dài (blog kt-017 "Embedding & Vector Search").
# Nguồn: landing/src/content/blog/embedding-vector-search.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Vị trí các điểm và toạ độ trên hình là minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn gõ vào ô tìm kiếm: khách sộp mua nhiều.\n"
"Trong dữ liệu không có chữ sộp nào cả. Nhãn ghi là khách VIP. Vậy mà máy vẫn lôi đúng nhóm đó ra.\n"
"Bạn nghĩ chắc ai đó đã ngồi khai: sộp nghĩa là VIP. Không, chẳng ai khai gì.\n"
"[confident] Mà máy cũng đâu có hiểu chữ sộp. Nó chỉ biết: toạ độ của chữ sộp, nằm rất gần toạ độ của chữ VIP.",

"01":
"Máy không đọc chữ. Nó đọc số.\n"
"Nên người ta dịch mỗi câu thành một dãy số, vài trăm tới vài nghìn con số. Tiếng Anh gọi là embedding.\n"
"Dãy số đó giống toạ độ trên bản đồ. Quán cà phê có kinh độ, vĩ độ. Câu chữ thì có toạ độ của ý nghĩa.\n"
"Bản đồ thường có hai chiều. Bản đồ này có hàng trăm chiều. Vẽ ra không nổi, nhưng đo khoảng cách thì vẫn đo được.",

"02":
"Và đây là chỗ hay. Câu nào gần nghĩa, thì điểm nằm gần nhau.\n"
"Khách sộp, khách VIP, khách chi đậm, tụm một góc. Khách bỏ giỏ hàng, khách không quay lại, tụm góc khác.\n"
"Giờ bạn hỏi một câu. Máy đặt câu đó lên bản đồ thành một điểm, rồi tìm mấy hàng xóm gần nhất. Vậy thôi. Đó là vector search.\n"
"Tìm kiểu cũ là so mặt chữ. Gõ sộp, dữ liệu ghi VIP, thì không ra gì cả. Tìm kiểu này là so ý.",

"03":
"Cái này nằm ngay dưới RAG, tức là cho AI tra tài liệu trước khi trả lời.\n"
"Công ty có hàng nghìn đoạn tài liệu. Không thể đưa hết cho AI đọc, mỗi lượt nó chỉ đọc được chừng đó chữ.\n"
"Nên phải chọn. Bước một, đặt sẵn mọi đoạn tài liệu lên bản đồ. Bước hai, đặt câu hỏi lên, lấy vài đoạn gần nhất. Bước ba, đưa mấy đoạn đó cho AI đọc rồi mới trả lời.\n"
"Nếu AI là người thủ thư, thì vector search là cái khả năng đi đúng tới kệ.",

"04":
"Nhưng đừng vội mừng. Gần nghĩa không có nghĩa là đúng.\n"
"Doanh thu tăng, và doanh thu giảm. Ngược hẳn nhau, mà trên bản đồ lại nằm sát nhau, vì cùng nói về doanh thu.\n"
"Đơn trên năm triệu, đơn dưới năm triệu, cũng vậy.\n"
"Nó giúp tìm đúng chủ đề. Còn trên hay dưới, tăng hay giảm, cộng hay trừ, phải có luật rõ ràng ở bước sau.\n"
"Và bản đồ chỉ tốt khi mô hình rành tiếng Việt. Mô hình học ít tiếng Việt, sộp với VIP có khi nằm hai đầu.",

"05":
"[warm] Lần tới bạn gõ lủng củng mà AI vẫn hiểu, đừng nghĩ nó thông minh.\n"
"Nó vừa biến câu của bạn thành một điểm, rồi đi tìm hàng xóm. Phép màu nằm ở đó, mà giới hạn cũng nằm ở đó.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio/knowledge-bases.md (tài liệu PDF, Word được vector hoá để trợ lý tra cứu; phải Sync lại khi đổi)
# và vi/studio/metrics.md (định nghĩa metric một lần + trường Synonyms do người dùng khai).
# KHÁC blog: docs cho thấy từ đồng nghĩa của chỉ số là do người khai, nên KHÔNG nói "Semanio tự hiểu, không cần khai".
BEATS["04b"] = (
"[warm] Semanio dùng cả hai thứ, mỗi thứ một việc.\n"
"Tài liệu nội bộ, bạn tải lên kho tri thức, nó được đặt lên bản đồ nghĩa. Nhân viên hỏi theo cách nói của họ, trợ lý vẫn tìm ra đúng đoạn.\n"
"Còn con số thì không để đoán theo nghĩa. Doanh thu tính thế nào, từ cột nào, bạn định nghĩa một lần. Cách gọi khác của nó, bạn cũng khai luôn vào đó.\n"
"Tìm thì theo nghĩa. Tính thì theo luật."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"embedding": "em-bét-đing",
"vector search": "véc-tơ sớt",
"RAG": "ráck",
"VIP": "víp",
"AI": "ây-ai",
}
