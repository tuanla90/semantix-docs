# Canonical voiceover per beat — video bản dài (blog kt-005 "RAG là gì").
# Nguồn: landing/src/content/blog/rag-la-gi.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3 (gen_audio strip trước caption). Mọi con số là số minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn gõ vào ô chat: doanh thu kênh TikTok Shop quý trước là bao nhiêu?\n"
"AI trả lời ngay, trôi chảy, có cả số lẻ tới hàng triệu, kèm một câu nhận xét nghe rất chuyên nghiệp.\n"
"Chỉ có điều, con số đó sai. Nó chưa hề mở dữ liệu của bạn ra xem. Nó trả lời bằng trí nhớ.\n"
"Phản xạ thường gặp là: chắc model còn yếu, đợi bản thông minh hơn.\n"
"[confident] Không. Model giỏi gấp mười vẫn bịa y vậy. Cái nó thiếu không phải trí thông minh, mà là quyền tra cứu trước khi mở miệng.",

"01":
"Hình dung hai sinh viên trong phòng thi.\n"
"Người thứ nhất thông minh xuất chúng, nhưng thi học thuộc, không được mang gì vào. Người thứ hai thông minh vừa phải, nhưng được thi mở sách.\n"
"Hỏi thủ đô nước Pháp, cả hai đều đúng. Hỏi tài liệu nội bộ công ty bạn định nghĩa doanh thu thế nào, người thi học thuộc buộc phải bịa.\n"
"Cậu ta không nói em không biết. Cậu ta đoán một câu nghe hợp lý nhất, bằng giọng tự tin.\n"
"Mô hình ngôn ngữ lớn chính là người thi học thuộc đó. Nó được thiết kế để nói nghe hợp lý, không phải để nói thật.",

"02":
"RAG, viết tắt của Retrieval Augmented Generation, không phải một model mới. Nó là một quy trình, chèn thêm một bước vào giữa câu hỏi và câu trả lời.\n"
"Bạn hỏi. Hệ thống đi tìm trong kho của bạn những đoạn liên quan nhất. Nhét chúng vào cùng câu hỏi. Rồi mô hình mới trả lời, dựa trên tài liệu vừa đưa.\n"
"Giống một thủ thư giỏi. Không trả lời ngay, mà đi tới đúng kệ, rút đúng cuốn, mở đúng trang, rồi mới nói: theo tài liệu này thì thế này.\n"
"Tra trước, nói sau, và nói kèm nguồn.",

"03":
"Nhiều người đốt tiền oan ở đây. Thấy AI sai số liệu, liền tính huấn luyện lại model trên dữ liệu công ty.\n"
"Huấn luyện lại là nhồi thêm vào trí nhớ. Mà dữ liệu kinh doanh đổi mỗi ngày. Nhồi hôm nay, sáng mai đã cũ.\n"
"RAG thì đưa cho nó một cuốn sổ tra cứu luôn cập nhật. Sửa một định nghĩa trong sổ, lần hỏi tới AI đã dùng định nghĩa mới.\n"
"Huấn luyện lại dạy AI văn phong và kỹ năng. RAG cấp cho AI sự thật cập nhật. Sai số liệu, gần như luôn là bài toán của RAG.",

"04":
"Trong phân tích dữ liệu, thứ cần tra không chỉ là văn bản. Mà là cấu trúc bảng và định nghĩa nghiệp vụ của chính bạn.\n"
"Bảng nào chứa đơn hàng, cột nào là doanh thu? Doanh thu có trừ đơn hoàn không? Tháng này tính theo ngày đặt hay ngày thanh toán?\n"
"Hỏi doanh thu khách quay lại quý trước. Không tra, AI tự định nghĩa khách quay lại theo internet. Có tra, nó dùng đúng định nghĩa của bạn: mua từ hai lần, lần gần nhất trong chín mươi ngày.\n"
"Cùng câu hỏi, cùng dữ liệu, hai con số khác hẳn. Chỉ vì một bên có tra, một bên đoán.",

"05":
"[warm] Nên nhớ thế này. Lần tới AI trả lời sai số liệu công ty bạn, đừng hỏi model có đủ thông minh không.\n"
"Hỏi: trước khi trả lời, nó có được tra đúng tài liệu của mình chưa?\n"
"Một AI biết tra cứu đáng tin hơn một thiên tài thi học thuộc.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio/metrics.md (Metric định nghĩa một lần, AI luôn dùng đúng công thức),
# vi/studio/knowledge-bases.md (tài liệu nội bộ vector hoá, kết hợp Knowledge Base + Database trong một AI Assistant),
# vi/ai-chat/transparency-and-debug.md (ngăn Debug: tab Câu lệnh SQL, Copy SQL).
BEATS["04b"] = (
"[warm] Ở Semanio, cuốn sổ tra cứu đó được dựng sẵn.\n"
"Doanh thu, khách quay lại, được định nghĩa một lần trong tầng ngữ nghĩa. Mỗi câu hỏi, AI tra định nghĩa đó trước rồi mới viết truy vấn.\n"
"Còn chính sách, quy trình nằm trong tài liệu, thì đưa vào kho tri thức. Một trợ lý đọc được cả tài liệu lẫn số liệu trong cùng một câu trả lời.\n"
"Và muốn biết nó tra gì, mở ngăn gỡ lỗi ra xem đúng câu truy vấn đã chạy."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"RAG": "ráck",
"Retrieval Augmented Generation": "ri-tri-vồ ót-men-tịt gien-nơ-rây-sần",
"TikTok Shop": "Tíc Tóc Sóp",
}
