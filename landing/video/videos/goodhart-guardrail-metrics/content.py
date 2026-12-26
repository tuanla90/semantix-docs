# Canonical voiceover per beat — video bản dài (blog kt-022 "Định luật Goodhart").
# Nguồn: landing/src/content/blog/goodhart-guardrail-metrics.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Tình huống và mọi con số là minh hoạ.
# Khớp số (doanh số gốc 1 tỷ): biên 25% → lãi 250tr. Ép doanh số: 1,3 tỷ × 17% = 221tr. Có lan can: 1,24 tỷ × 23% ≈ 285tr.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Một shop thời trang treo chỉ tiêu cho đội sale: tháng này doanh số tăng ba mươi phần trăm.\n"
"Cuối tháng, đội về đích đúng ba mươi. Sếp mở tiệc.\n"
"Một tuần sau, kế toán gửi con số khác. Bán nhiều hơn hẳn, mà lãi thì giảm.\n"
"[confident] Không ai tính nhầm, cũng không ai phá luật. Họ làm đúng cái luật sếp đặt ra: ép doanh số lên, bằng mọi giá.",

"01":
"Chuyện này có tên hẳn hoi: định luật Goodhart.\n"
"Khi một thước đo trở thành mục tiêu, nó thôi là một thước đo tốt.\n"
"Vì các con số trong công ty nối với nhau bằng dây. Kéo mạnh một đầu, đầu kia phải nhúc nhích.\n"
"Đội sale xả mã giảm giá, kẹp quà, gánh luôn phí ship. Doanh số lên một tỷ ba, nhưng biên lãi từ hai mươi lăm phần trăm tụt còn mười bảy.\n"
"Lãi từ hai trăm năm mươi triệu, còn hai trăm hai mươi mốt. Bán cực hơn, về ít tiền hơn.",

"02":
"Cái bẫy này có nhiều khuôn mặt.\n"
"Treo thưởng theo số đơn, thì đơn nào cũng chốt, kể cả khách chắc chắn sẽ hoàn.\n"
"Bắt chăm sóc khách hàng trả lời trong hai phút, thì họ trả lời cho có, rồi bấm đã xử lý.\n"
"Đòi lượt tải app, thì đội marketing mua lượt tải rác. Tải xong là xoá.\n"
"Lần nào cũng vậy. Một con số được làm vua, một con số khác bị hi sinh trong bóng tối.",

"03":
"Vậy bỏ hết chỉ tiêu à? Không. Đừng để một chỉ tiêu nào đứng một mình.\n"
"Mỗi con số bạn muốn đẩy lên, cần một con số canh đi kèm. Tiếng Anh gọi là guardrail, tức là cái lan can.\n"
"Lan can không phải thứ để phấn đấu. Nó chỉ có một dòng: không được vượt qua vạch này.\n"
"Doanh số thì canh bằng biên lãi. Số đơn canh bằng tỷ lệ hoàn. Tốc độ trả lời canh bằng mức hài lòng. Lượt tải canh bằng số người còn dùng sau bảy ngày.\n"
"Chưa biết chọn lan can nào, thì hỏi một câu: nếu ai đó muốn gian con số này, họ sẽ hi sinh cái gì? Cái đó chính là lan can.",

"04":
"Quay lại shop thời trang. Tháng này chỉ tiêu vẫn thế, doanh số tăng ba mươi, thêm đúng một dòng: biên lãi không dưới hai mươi hai phần trăm.\n"
"Tự nhiên không ai xả mã bừa được nữa. Đội sale phải nghĩ khác: bán combo biên cao, mời thêm phụ kiện, giữ giá mấy mã đang hot.\n"
"Cuối tháng, doanh số tăng hai mươi bốn phần trăm. Không chạm chỉ tiêu.\n"
"Nhưng biên giữ ở hai mươi ba, và lãi lên hai trăm tám mươi lăm triệu.\n"
"Con số kém đẹp hơn, lại là con số khoẻ hơn.",

"05":
"[warm] Chỉ tiêu mà không có lan can, giống như đạp ga mà tháo phanh. Vẫn đi nhanh, cho tới khúc cua đầu tiên.\n"
"Lần tới định treo một con số cho đội, đặt lan can trước, rồi hãy đạp ga.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio (định nghĩa metric dùng chung), vi/ai-chat/README.md (hỏi tiếng Việt),
# vi/notifications/README.md (Threshold Alert: Metric / is less than / Threshold / Channel).
# KHÔNG nói Semanio tự ghép cặp hay tự chọn lan can: người dùng định nghĩa.
BEATS["04b"] = (
"[warm] Ở Semanio, bạn định nghĩa doanh số và biên lãi một lần, cả công ty dùng chung một cách tính.\n"
"Rồi hỏi cả cặp trong một câu: doanh số tháng này theo từng nhân viên, kèm biên lãi. Ai bán nhiều mà bán mỏng, nhìn là thấy.\n"
"Và đặt cảnh báo cho lan can: biên lãi dưới hai mươi hai phần trăm thì nhắn mình ngay, không đợi kế toán báo cuối tháng.\n"
"Chọn lan can nào vẫn là việc của bạn. Canh nó mỗi ngày thì để máy làm."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Goodhart": "Gút-hạt",
"guardrail": "gạt-reo",
"app": "ép",
"shop": "sóp",
"ship": "síp",
"sale": "xeo",
"marketing": "ma-két-ting",
"combo": "com-bô",
}
