# Canonical voiceover per beat — video bản dài (blog hd-005 "Chọn đúng biểu đồ").
# Nguồn: landing/src/content/blog/chon-dung-bieu-do.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ: sáu kênh 26, 23, 18, 14, 11, 8 = 100%. Doanh thu 12 tháng và chấm giảm giá/đơn là số minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Sáu kênh bán hàng. Bạn vẽ một cái bánh tròn cho đẹp, rồi gửi sếp.\n"
"Sếp liếc qua: hai kênh đầu ngang nhau ha. Chia đôi ngân sách đi.\n"
"Nhưng một kênh hai mươi sáu phần trăm. Kênh kia hai mươi ba.\n"
"[confident] Số thì đúng hết. Chỉ là vẽ sai kiểu, nên người ta đọc ra chuyện khác.",

"01":
"Tại sao cái bánh làm mình nhìn nhầm?\n"
"Vì mắt người so góc rất dở. Hai miếng bánh gần bằng nhau, nhìn hoài cũng không biết miếng nào to hơn.\n"
"Nhưng so chiều cao thì rất giỏi. Dựng hai cột cạnh nhau, chênh một chút là thấy liền.\n"
"Nên đừng hỏi biểu đồ nào đẹp. Hỏi: người xem cần đọc ra điều gì trong ba giây?\n"
"Câu hỏi có trước. Biểu đồ đi theo sau.",

"02":
"Câu hỏi hay gặp nhất: cái nào hơn cái nào? Dùng cột. Và xếp từ cao xuống thấp, đừng bắt người ta đi tìm.\n"
"Tên dài, hay có tới mười mấy món? Xoay ngang lại. Khỏi phải nghiêng đầu đọc chữ.\n"
"Câu thứ hai: đang lên hay đang xuống? Dùng đường. Mười hai tháng nối lại, nhìn một cái là thấy hướng.\n"
"Nhưng đường chỉ dành cho thứ có trước có sau, như ngày tháng. Nối Shopee qua TikTok bằng một đường, thì chẳng có nghĩa gì.",

"03":
"Câu thứ ba: hai thứ này có dính nhau không? Ví dụ, giảm giá sâu hơn thì có bán nhiều hơn không?\n"
"Mỗi sản phẩm là một chấm. Ngang là mức giảm, dọc là số đơn. Tiếng Anh gọi là scatter.\n"
"Chấm xếp thành dải đi lên, là có dính. Chấm văng lung tung, là chưa thấy gì.\n"
"Dính thôi nhé, chưa chắc cái này gây ra cái kia.\n"
"Câu cuối: chính xác là bao nhiêu? Kế toán đối số, thì đừng vẽ gì hết. Đưa cái bảng.",

"04":
"Vậy bánh tròn bỏ hẳn hả? Không. Nó hợp đúng một chuyện: hai ba miếng, và bạn muốn nói phần này chiếm đa số.\n"
"Khách cũ mang về bảy mươi phần trăm doanh thu. Vẽ bánh, ai cũng thấy ngay.\n"
"Còn một cái bẫy nữa, dính cả với cột. Trục phải bắt đầu từ số không.\n"
"Chín mươi tám với một trăm. Cắt trục từ chín mươi bảy, cột này cao gấp ba cột kia. Kéo về số không, thì gần như bằng nhau.\n"
"Và mỗi hình, một câu hỏi thôi. Muốn trả lời ba câu, thì vẽ ba hình.",

"05":
"[warm] Trước khi bấm vẽ, viết câu hỏi ra giấy. Cái nào hơn? Lên hay xuống? Có dính nhau không? Chính xác bao nhiêu?\n"
"Câu hỏi rõ, thì biểu đồ tự chọn được.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. vi/ai-chat/README.md: tự động chọn loại biểu đồ phù hợp; vi/dashboards/README.md: đổi Chart Type tại chỗ, xem trước trực tiếp.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn chỉ cần gõ câu hỏi. Doanh thu từng kênh tháng này. Nó chọn cột.\n"
"Doanh thu mười hai tháng qua. Nó chọn đường.\n"
"Thấy chưa ưng, thì đổi kiểu ngay trên biểu đồ, xem trước liền tay, dữ liệu vẫn giữ nguyên.\n"
"Máy đỡ cho bạn khúc chọn hình. Còn hỏi câu gì cho trúng, thì vẫn là bạn."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Shopee": "sốp-pi",
"TikTok": "tích tóc",
"scatter": "xờ-ket-tơ",
}
