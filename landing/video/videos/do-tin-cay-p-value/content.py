# Canonical voiceover per beat — video bản dài (blog kt-025 "Độ tin cậy & p-value").
# Nguồn: landing/src/content/blog/do-tin-cay-p-value.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Đồng xu cân, tung 10 lần: P(từ 9 ngửa trở lên) = 11/1024 = 1,07%, nên 1.000 người thì khoảng 11 người. 20 phép thử ở mốc 0,05: P(ít nhất một lần trúng) = 1 - 0,95^20 = 64%.
# 18% so với 18,4%, mỗi bên 100.000 lượt: z = 2,3, p khoảng 0,02. Số minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Phòng họp. Bản quảng cáo mới thắng bản cũ. Trên màn hình ghi: p bằng không phẩy không ba.\n"
"Có người chốt luôn: vậy là chín mươi bảy phần trăm chắc ăn rồi. Cả phòng gật.\n"
"Nghe rất khoa học. Mà sai.\n"
"[confident] Con số p đó, không hề nói bạn đúng bao nhiêu phần trăm. Vậy nó nói cái gì?",

"01":
"Lấy một đồng xu. Tung mười lần, chín lần ngửa. Nghi không?\n"
"Khoan nghi. Hỏi ngược lại đã. Nếu đồng xu này bình thường, thì có khi nào ra vậy không?\n"
"Có. Mà hiếm. Đưa đồng xu bình thường cho một nghìn người, mỗi người tung mười lần. Chừng mười một người, sẽ ra chín ngửa trở lên.\n"
"Mười một trên một nghìn. Đó, chính là p.\n"
"Nói gọn: nếu thật ra chẳng có gì lạ, thì chuyện lạ cỡ này dễ gặp tới đâu. Số nhỏ, là khó đổ cho hên xui.",

"02":
"Vậy là chín mươi chín phần trăm đồng xu gian? Không.\n"
"Đồng xu đó móc từ túi quần bạn ra, thì chắc bạn vừa gặp hên.\n"
"Đồng xu đó nằm trong tay ông ảo thuật, thì nghi là phải.\n"
"Cùng chín lần ngửa. Cùng một số p. Mà tin khác hẳn nhau.\n"
"Vì p chỉ trả lời một câu: hiếm không? Nó không trả lời: gian không?",

"03":
"Chỗ này hay mất tiền nè. Thử nhiều quá.\n"
"Làm hai mươi cái nút mua hàng, đủ màu. Giả sử thật ra, nút nào cũng như nút nào.\n"
"Đem từng cái đi so, lấy mốc không phẩy không năm. Nghĩa là cứ hai mươi lần, hên trúng một lần.\n"
"Vậy là dễ có một nút, tự nhiên thắng. Đem đi khoe, tháng sau xẹp.\n"
"Nên chọn trước mình đo cái gì. Còn lỡ thấy cái lạ, thì đo lại lần nữa rồi hãy tin.",

"04":
"Trước khi móc ví, nhìn đủ ba thứ.\n"
"Một, hơn bao nhiêu. Tỷ lệ chốt từ mười tám, lên mười tám phẩy bốn phần trăm. Đo trên hai trăm nghìn lượt, p rất nhỏ. Có thật. Nhưng đổi cả quy trình vì chừng đó, có bõ không?\n"
"Hai, cái khoảng. Hơn ba điểm, nằm đâu đó từ một tới năm. Cả khoảng đều hơn. Làm.\n"
"Cũng hơn ba điểm, mà khoảng từ trừ hai tới tám. Tức là có khi còn tệ hơn. Đo thêm đã.\n"
"Ba, rồi mới tới p. Nó như máy dò kim loại. Kêu bíp, là dưới đó có gì đó. Vàng hay nắp chai, phải đào.",

"05":
"[warm] Lần tới nghe ai nói có ý nghĩa thống kê, hỏi lại hai câu. Hơn bao nhiêu? Khoảng nào?\n"
"Có thật, là một chuyện. Có đáng tiền không, là chuyện khác.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: /compare-groups so sánh hai nhóm; /validate-analysis soát cỡ mẫu, lỗi đo lường, Simpson (vi/ai-chat/skills-overview.md).
# Docs KHÔNG ghi tự tính p-value hay khoảng tin cậy (blog có nói), nên video nói thẳng phần đó làm bằng máy tính A/B test bên ngoài.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn hỏi: so tỷ lệ chốt hai bản quảng cáo, kèm số lượt mỗi bên.\n"
"Nó trả về hai tỷ lệ, và hai cỡ mẫu nằm ngay cạnh. Nhìn là biết đang so bốn mươi lượt, hay bốn nghìn lượt.\n"
"Trước khi gửi sếp, gõ thêm lệnh kiểm chứng phân tích. Nó soát lại cỡ mẫu với cách đo.\n"
"Còn khoảng tin cậy với p, thì lấy mấy con số đó, bỏ vô một trang tính A B test là ra. Đừng bắt AI đoán."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"p": "pi",
"A": "ây",
"B": "bi",
"AI": "ây-ai"
}
