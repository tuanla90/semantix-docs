# Canonical voiceover per beat — video bản dài (blog pt-028 "5 sai lầm khi phân tích dữ liệu").
# Nguồn: landing/src/content/blog/sai-lam-khi-phan-tich-du-lieu.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ, tính lại cho khớp: 97 đơn 300 nghìn + 3 đơn 18 triệu = 83,1 triệu / 100 đơn = 831 nghìn (blog ghi tròn 850).
# Simpson: Shopee 24 -> 22, TikTok 12 -> 10; tỷ trọng Shopee 50% -> 92% nên gộp lại 18 -> 21.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Số trong báo cáo đúng hết. Không sai một đồng.\n"
"Vậy mà quyết định vẫn sai. Sao kỳ vậy?\n"
"Vì con số như nhân chứng. Nó kể thật những gì nó thấy. Còn suy ra cái gì, là do người nghe.\n"
"[confident] Có năm cái bẫy, gần như ai đọc số cũng từng dính. Mình đi qua từng cái, ngay trong một cái shop.",

"01":
"Bẫy thứ nhất: thấy hai số cùng lên, tưởng số này kéo số kia.\n"
"Tháng nào đổ nhiều tiền quảng cáo, tháng đó doanh thu cao. Vậy tăng ngân sách thôi. Tăng xong, doanh thu đứng im.\n"
"Vì tháng đó là Tết. Tết làm mình chi nhiều hơn, và Tết cũng làm khách mua nhiều hơn.\n"
"Nên câu cần hỏi là: có ai đứng sau, kéo cả hai cùng lên không?",

"02":
"Bẫy thứ hai: tin con số trung bình.\n"
"Một trăm đơn. Chín mươi bảy đơn, mỗi đơn ba trăm nghìn. Ba đơn sỉ, mỗi đơn mười tám triệu.\n"
"Trung bình ra tám trăm ba mươi nghìn. Mà chẳng có đơn nào gần mức đó cả.\n"
"Xếp hàng từ nhỏ tới lớn, rồi nhìn người đứng giữa. Ba trăm nghìn. Đó mới là khách quen của shop.\n"
"Hai con số cách xa nhau, là có mấy đơn khổng lồ đang kéo lệch.",

"03":
"Bẫy thứ ba: mê số đẹp. Năm triệu lượt xem, cả phòng vỗ tay. Tháng này mấy người mua? Bốn mươi.\n"
"Thử hỏi: số này gấp đôi thì mình làm gì khác? Không trả lời được, thì nó chỉ để ngắm.\n"
"Bẫy thứ tư: chỉ hỏi người còn ở lại.\n"
"Khảo sát khách đang mua, chín mươi hai phần trăm hài lòng. Dĩ nhiên rồi. Ai không hài lòng thì đã đi mất.\n"
"Bốn nghìn người đã bỏ đi, không có mặt trong khảo sát. Mà họ mới biết vì sao người ta bỏ mình.",

"04":
"Bẫy thứ năm, khó thấy nhất. Tỷ lệ chốt đơn cả shop, từ mười tám lên hai mươi mốt phần trăm. Tin vui.\n"
"Tách theo kênh thử. Shopee, từ hai mươi bốn xuống hai mươi hai. TikTok, từ mười hai xuống mười.\n"
"Kênh nào cũng giảm, mà tổng lại tăng. Nghe như đùa.\n"
"Tại tháng này khách dồn gần hết về Shopee, là kênh vốn chốt cao. Tổng tăng vì đổi chỗ, chứ không phải vì bán giỏi hơn.\n"
"Người ta gọi là nghịch lý Simpson. Thuốc giải thì đơn giản: thấy số tổng, tách ra xem lại.",

"05":
"[warm] Năm cái bẫy, gom lại còn năm câu hỏi. Ai đứng sau? Người ở giữa là bao nhiêu? Gấp đôi thì làm gì? Ai không có mặt? Tách ra còn đúng không?\n"
"Lần tới sắp chốt việc gì theo số, hỏi đủ năm câu đã.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/ai-chat/skills-overview.md: /validate-analysis soát lỗi đo lường, cỡ mẫu, mẫu số trôi, nghịch lý Simpson;
# tự kích hoạt khi câu hỏi có "có đúng không", "kiểm tra lại". Blog nói tự trả median kèm mean: docs không có nên video không nhắc.
BEATS["04b"] = (
"[warm] Trong Semanio có sẵn một bước để soi lại. Nhận được con số, bạn hỏi tiếp: số này có đúng không?\n"
"Nó sẽ rà mấy lỗi hay gặp: đo có nhầm không, mẫu có quá ít không, mẫu số có đổi không, và có dính nghịch lý Simpson không.\n"
"Giống có thêm một người ngồi cạnh đọc lại, trước khi bạn gửi cho sếp.\n"
"Nhưng nó chỉ thấy cái có trong dữ liệu. Người đã bỏ đi, hay cái Tết đứng sau, vẫn phải là bạn nhớ ra."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Shopee": "sốp-pi",
"TikTok": "tích tóc",
"Simpson": "xim-sần",
}
