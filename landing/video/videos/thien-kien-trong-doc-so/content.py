# Canonical voiceover per beat — video bản dài (blog pt-033 "Những thiên kiến giết chết quyết định").
# Nguồn: landing/src/content/blog/thien-kien-trong-doc-so.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. Mẫu A: 6 ngày x 20 cái + 24 ngày x 2 cái = 168. Mẫu B: 30 ngày x 9 cái = 270. Trung bình mẫu A 5,6 cái/ngày nên đúng 24 ngày nằm dưới trung bình.
# Quán: 100 khách, 60 người chê đã đi; còn 40, trong đó 36 khen = 9/10. Trên cả trăm người chỉ 36.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Chị chủ shop tin chắc: khách mê mẫu A. Sáng nào cũng mở số, lọc đúng mấy ngày mẫu A bán chạy.\n"
"Số nào cũng gật. Chị nhập thêm mẫu A.\n"
"Ba tháng sau, kho đầy mẫu A. Còn mẫu B, hết hàng từ lúc nào.\n"
"[confident] Số nằm sẵn trong máy hết. Vậy sao chị không thấy?",

"01":
"Dữ liệu giống cái kho tối. Câu hỏi là cây đèn pin. Rọi chỗ nào, thấy chỗ đó.\n"
"Chị hỏi: cho coi mấy ngày mẫu A bán chạy. Thì máy đưa ra đúng mấy ngày đó.\n"
"Giờ coi đủ ba mươi ngày. Mẫu A, sáu ngày bán hai mươi cái. Hai mươi bốn ngày còn lại, bán có hai cái.\n"
"Mẫu B, ngày nào cũng chín cái. Cộng lại, B hơn A cả trăm cái.\n"
"Cái này gọi là thiên kiến xác nhận. Tin trước, rồi mới đi tìm số để gật.",

"02":
"Cây đèn thứ hai, rọi thiếu người. Quán hỏi khách đang ngồi ăn. Mười người, chín người khen.\n"
"Vậy là quán ngon? Khoan. Người chê, đâu còn ngồi đó.\n"
"Giả sử có một trăm khách. Sáu mươi người chê, họ đi rồi. Còn bốn mươi người ở lại, ba mươi sáu người khen.\n"
"Hỏi trong quán, chín phần mười khen. Hỏi đủ một trăm, chỉ có ba mươi sáu.\n"
"Gọi là thiên kiến kẻ sống sót. Mình chỉ hỏi được người còn ở lại.",

"03":
"Cái thứ ba, nằm trong phòng họp. Đang đặt mục tiêu năm. Có người buột miệng: mười hai tỷ nhé.\n"
"Từ đó, người kéo xuống mười một, người đẩy lên mười ba. Không ai hỏi, mười hai ở đâu ra.\n"
"Con số đầu tiên giống cái mỏ neo. Thả chỗ nào, cả thuyền quanh quẩn chỗ đó.\n"
"Gỡ dễ lắm. Trước khi ai mở miệng, mỗi người tự tính, viết ra giấy. Rồi lật cùng một lúc.\n"
"Lệch nhau càng tốt. Biết liền chỗ nào cần cãi.",

"04":
"Mấy cái này không tắt được đâu. Ai cũng dính. Chỉ có cách, bắt cây đèn rọi qua chỗ khác.\n"
"Một, viết ngược điều mình tin. Khách mê mẫu A, đổi thành khách không mê mẫu A. Rồi đi tìm số cho câu ngược.\n"
"Tìm không ra, thì mình tin chắc hơn. Tìm ra, thì vừa cứu được một kho hàng.\n"
"Hai, hỏi: ai không có mặt trong bảng này?\n"
"Ba, tự ước trước, rồi mới nghe số của người khác.",

"05":
"[warm] Lần tới thấy số nào cũng gật với mình, khoan mừng.\n"
"Rọi đèn qua góc kia coi.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: hỏi tiếng Việt ra bảng/biểu đồ (vi/free-trial/02-ask-ai.md).
# Video nói thẳng: máy trả lời đúng câu được hỏi, câu ngược là việc của người hỏi.
BEATS["04b"] = (
"[warm] Câu hỏi ngược hay bị bỏ qua, vì mệt. Phải lọc lại bảng, phải nhờ người kéo số.\n"
"Trong Semanio thì gõ luôn: những ngày mẫu A bán dưới trung bình, mẫu B bán ra sao?\n"
"Hai mẫu nằm cạnh nhau. Hai mươi bốn ngày đó, mẫu B vẫn đều chín cái.\n"
"Nhưng nhớ, nó trả lời đúng câu bạn hỏi. Bạn rọi một góc, nó cũng soi một góc. Câu ngược, bạn phải tự hỏi."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"A": "a",
"B": "bê"
}
