# Canonical voiceover per beat — video bản dài (blog kt-024 "Mẫu và tổng thể").
# Nguồn: landing/src/content/blog/mau-va-tong-the.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Hộp 1.000 bi, 600 đỏ. Bốc 3: 3 đỏ 21,6% + 3 xanh 6,3% = khoảng 28% ra toàn một màu. Bốc 10: 5-7 đỏ khoảng 67%.
# Bốc 200: 95% số lần nằm trong 54-66% (blog ghi 56-64% "gần như chắc chắn", thật ra chỉ khoảng 80%).
# Sai số 95% khi hỏi ngẫu nhiên, tỷ lệ gần 50%: 100 người ±10 điểm, 400 người ±5, 1.600 người ±2,5.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn vừa ra món mới. Ba khách đầu tiên nhắn: mê quá chị ơi.\n"
"Ba trên ba. Một trăm phần trăm khen. Nhập kho gấp ba thôi.\n"
"Khoan. Ba người đó là ai? Người thứ nhất là em họ. Người thứ hai là bạn thân. Người thứ ba thì dễ tính sẵn.\n"
"[confident] Vậy hỏi bao nhiêu người, mới đủ để tin?",

"01":
"Lấy một cái hộp, một nghìn viên bi. Sáu trăm đỏ, bốn trăm xanh. Nhắm mắt bốc.\n"
"Bốc ba viên. Cứ mười lần bốc, gần ba lần ra toàn một màu. Bạn sẽ thề là trong hộp chỉ có một màu.\n"
"Bốc mười viên. Đỡ hơn, nhưng vẫn còn nhảy.\n"
"Bốc hai trăm viên. Lần nào cũng ra quanh sáu mươi phần trăm.\n"
"Cái hộp không đổi. Chỉ có số viên bạn bốc là đổi. Ba khách khen, cũng là bốc ba viên.",

"02":
"Vậy càng nhiều càng tốt? Đúng, nhưng càng về sau càng ít lời.\n"
"Hỏi một trăm người, kết quả có thể lệch mười điểm phần trăm. Hỏi bốn trăm người, còn lệch năm. Muốn lệch hai điểm rưỡi, phải hỏi một nghìn sáu.\n"
"Chính xác gấp đôi, thì tốn công gấp bốn.\n"
"Nên đừng hỏi ba người, mà cũng chưa cần hỏi mười nghìn. Với nhiều shop, vài trăm người chọn đàng hoàng là quyết được rồi.",

"03":
"Nhưng chữ quan trọng nằm ở khúc sau: chọn đàng hoàng.\n"
"Hỏi năm trăm người trong nhóm khách VIP. Chín mươi phần trăm hài lòng. Tất nhiên rồi. Người không hài lòng đâu có ở trong nhóm.\n"
"Giống như nhìn thành phố qua cửa sổ. Cửa to thì thấy rộng hơn. Nhưng cửa quay vô hẻm, phóng to cỡ nào cũng chỉ thấy cái hẻm.\n"
"Năm trăm người mà lệch, còn nguy hơn ba người. Vì ba người thì mình còn nghi. Năm trăm người thì mình tin.",

"04":
"Vậy bao nhiêu là đủ? Tuỳ hai chuyện.\n"
"Một, quyết sai thì mất gì. Đổi màu cái nút, vài chục người cũng được, sai thì đổi lại. Mở thêm chi nhánh, phải hỏi kỹ hơn nhiều.\n"
"Hai, khách có khác nhau nhiều không. Ai cũng giống ai, hỏi ít cũng đủ. Người mê người ghét, phải hỏi nhiều hơn.\n"
"Đọc lời chê cũng vậy. Một người kêu hộp móp, có khi là xui. Mười lăm trên một trăm người cùng kêu hộp móp, thì gọi bên đóng gói đi.",

"05":
"[warm] Lần tới nghe ai nói khách thích lắm, hỏi lại hai câu. Bao nhiêu khách? Chọn kiểu gì?\n"
"Hai câu đó, đỡ cho bạn cả một kho hàng tồn.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Hỏi tiếng Việt -> bảng + View SQL (vi/ai-chat/README.md). Số minh hoạ: 1/3 = 33%, 48/960 = 5%.
# Docs không có tính cỡ mẫu hay khoảng tin cậy, nên video không nhắc.
BEATS["04b"] = (
"[warm] Trong Semanio, tập thói quen hỏi kèm số lượng. Tỷ lệ hoàn từng món, kèm số đơn.\n"
"Khăn len, hoàn ba mươi ba phần trăm. Nghe ghê. Nhưng nhìn qua bên phải, mới có ba đơn.\n"
"Áo thun, hoàn năm phần trăm, trên chín trăm sáu mươi đơn. Cái này mới đáng đọc.\n"
"Muốn biết nó đang tính những đơn nào, bấm xem câu SQL. Còn người chưa từng mua, thì không bảng nào có. Phải đi hỏi."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"SQL": "ét quy eo",
"VIP": "víp",
}
