# Canonical voiceover per beat — video bản dài (blog pt-049 "Sentiment Analysis").
# Nguồn: landing/src/content/blog/sentiment-analysis.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ: tiêu cực 12% -> 13% -> 13% -> 18% (tháng 1..4); 54 lời chê tháng 4 trên 300 review = 18%; 38/54 = 70% về giao hàng.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Tối chủ nhật, chị chủ shop mỹ phẩm mở đánh giá ra đọc. Ba trăm cái trong tháng.\n"
"Cái thì khen gói đẹp. Cái thì chê giao chậm. Đọc được mươi cái, mỏi mắt, lướt.\n"
"Bốn phẩy bảy sao. Chắc là ổn.\n"
"[confident] Nhưng tháng này khách thấy tốt hơn, hay tệ hơn tháng trước? Và vì cái gì? Chị không có con số nào để trả lời.",

"01":
"Doanh thu, số đơn, cộng được. Còn lời khen chê thì cộng kiểu gì?\n"
"Cách làm là đọc từng cái, rồi bỏ vào ba cái rổ. Khách vui. Khách bình thường. Khách bực.\n"
"Tiếng Anh gọi là sentiment analysis, phân tích cảm xúc.\n"
"Ít thì đọc tay. Nhiều thì để AI đọc rồi dán nhãn. Xong bạn có thêm một cột, và cột đó thì đếm được.",

"02":
"Một cái nhãn thì chẳng nói gì. Đếm theo từng tháng mới hay.\n"
"Tháng một, mười hai phần trăm là lời chê. Tháng hai, tháng ba, mười ba. Tháng tư, mười tám.\n"
"Mà doanh thu tháng tư vẫn đẹp.\n"
"Vì khách bực thì viết ngay. Còn bỏ đi, thì vài tuần sau mới bỏ. Nên rổ đỏ thường đầy lên trước, doanh thu rớt sau.\n"
"Không phải lúc nào cũng vậy. Nhưng đỏ tăng mà không ai hỏi vì sao, thì phí quá.",

"03":
"Biết đỏ đang tăng mới được một nửa. Nửa kia là: họ chê cái gì?\n"
"Chị chủ shop đoán: chắc tại lô kem mới. Tính đổi nhà cung cấp.\n"
"Rồi chị xếp năm mươi tư lời chê theo chủ đề. Ba mươi tám cái, là giao chậm. Kem chỉ có sáu.\n"
"Kem không có lỗi. Lỗi ở khâu giao hàng. Suýt nữa thì đổi nhầm.",

"04":
"Nhưng đừng tin máy tuyệt đối. Tiếng Việt khó lắm.\n"
"Giao đúng mười ngày, nhanh ghê. Máy thấy chữ nhanh, tưởng khen.\n"
"Cay quá. Với quán mì cay, đó là khen. Với kem dưỡng da, thì nguy.\n"
"Nên con số mười tám phần trăm, có thể lệch vài điểm. Cùng một cách đo, từ mười ba lên mười tám, thì chiều đi lên đáng tin hơn nhiều.\n"
"Và mỗi tháng, bốc hai ba chục cái ra tự đọc, xem máy dán nhãn có đúng không.",

"05":
"[warm] Bạn đang có bao nhiêu đánh giá mà chưa đếm bao giờ?\n"
"Tối nay lấy năm mươi cái mới nhất, chia ba rổ bằng tay. Rồi xem rổ đỏ nói gì nhiều nhất.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Theo blog: Semanio KHÔNG chấm cảm xúc; chỉ tổng hợp cột nhãn đã có. Claim dựa vi/connections (Google Sheets),
# vi/studio/metrics.md (định nghĩa chỉ số một lần), vi/notifications/telegram.md (cảnh báo; gói SME Growth trở lên theo vi/free-trial/04-upgrade.md).
BEATS["04b"] = (
"[warm] Nói rõ nhé: Semanio không chấm cảm xúc giúp bạn. Việc đọc và dán nhãn, là của một công cụ AI khác, hoặc của người.\n"
"Nhưng khi đã có cột nhãn, dù chỉ nằm trong Google Sheets, thì phần sau rất nhẹ.\n"
"Định nghĩa một lần, tỷ lệ chê là gì. Rồi hỏi: tỷ lệ chê theo tháng, tách theo chủ đề.\n"
"Đặt thêm một mức báo. Rổ đỏ vượt mười lăm phần trăm, thì nhắn vào nhóm. Đi hỏi khách vì sao, vẫn là việc của mình."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"sentiment analysis": "sen-ti-mần ơ-na-li-sịt",
"Google Sheets": "gu-gồ sít",
"AI": "ây-ai",
}
