# Canonical voiceover per beat — video bản dài (blog pt-008 "Đọc tăng trưởng: MoM, YoY").
# Nguồn: landing/src/content/blog/doc-tang-truong-mom-yoy.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ (triệu). Năm nay: Tết 1.300, tháng 2 450, tháng 3 585. Năm ngoái: 1.350, 480, 636. MoM tháng 3: +30%; YoY: -8%. Sau Tết: -65% so với -64% năm ngoái.
# 1,1 mũ 12 = 3,138.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Tháng ba, doanh thu tăng ba mươi phần trăm so với tháng trước. Bạn nhắn cả nhóm: bùng nổ rồi anh em.\n"
"Mở sổ năm ngoái. Cũng tháng ba, bán sáu trăm ba mươi sáu triệu. Năm nay, năm trăm tám mươi lăm. Thụt tám phần trăm.\n"
"Vừa tăng ba mươi, vừa giảm tám. Cả hai đều đúng.\n"
"[confident] Vậy tháng này nên mừng, hay nên lo?",

"01":
"Số tăng trưởng nào cũng là so với một cái mốc. Đổi mốc, số đổi.\n"
"So với tháng liền trước, dân nghề gọi là MoM. So với đúng tháng này năm ngoái, gọi là YoY.\n"
"Giống như đứng ngoài biển. Buổi sáng nước lên, đâu phải biển đang dâng. Muốn biết biển có dâng không, phải so đúng cùng con nước.\n"
"MoM nhìn thấy con nước. YoY nhìn thấy mực biển.",

"02":
"Ví dụ một shop bánh kẹo. Tháng Tết bán một nghìn ba trăm triệu. Tháng sau còn bốn trăm năm mươi. Rớt sáu mươi lăm phần trăm.\n"
"Hoảng chưa? Khoan. Mở năm ngoái ra. Tết xong cũng rớt sáu mươi bốn phần trăm.\n"
"Đó là con nước. Ăn Tết xong, năm nào cũng rút.\n"
"Tháng ba nảy lên ba mươi phần trăm, cũng là con nước. Năm ngoái, nó còn nảy hơn vậy.\n"
"Đặt hai năm chồng lên nhau mới thấy chuyện thật. Tháng nào năm nay, cũng thấp hơn một chút.",

"03":
"So cùng kỳ, vẫn có bẫy. Một, Tết biết chạy. Có năm rơi tháng một, có năm rơi tháng hai. Gộp cả hai tháng lại, rồi hãy so.\n"
"Hai, chọn mốc để khoe. Tăng tám mươi phần trăm kể từ đáy. So với đáy, thì cái gì chẳng tăng.\n"
"Ba, cộng phần trăm với nhau. Mỗi tháng tăng mười phần trăm, một năm là một trăm hai mươi?\n"
"Không. Tháng sau tăng trên cái nền đã lớn hơn. Bắt đầu một trăm, cuối năm thành ba trăm mười bốn.",

"04":
"Vậy xài cái nào? Cả hai, mỗi cái một việc.\n"
"Muốn biết tháng này có gì hư không, nhìn MoM. Nó nhạy, nó kêu sớm.\n"
"Muốn kết luận năm nay có khá hơn không, nhìn YoY.\n"
"Kênh mới mở, chưa có năm ngoái, thì đành nhìn MoM. Nhớ ghi luôn: từ mấy đơn, lên mấy đơn.\n"
"Còn viết báo cáo, viết đủ một dòng. Năm trăm tám mươi lăm triệu. Tăng ba mươi so với tháng hai. Giảm tám so với tháng ba năm ngoái.",

"05":
"[warm] Lần tới nghe ai khoe tăng ba mươi phần trăm, hỏi lại: so với lúc nào?\n"
"Biển đang dâng, hay chỉ là con nước?\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: hỏi tiếng Việt; line chart nét liền kỳ này, nét đứt kỳ trước (vi/dashboards/charts.md); chẩn đoán chỉ số so kỳ này với kỳ trước/cùng kỳ, phân rã theo nhóm (vi/ai-chat/metric-diagnostics.md).
# Docs không nói tự trả cả MoM lẫn YoY hay tự cảnh báo nền nhỏ, nên video để người dùng hỏi rõ hai mốc.
BEATS["04b"] = (
"[warm] Trong Semanio, hỏi một câu, nói rõ hai mốc: doanh thu tháng ba, so với tháng hai, và so với tháng ba năm ngoái.\n"
"Muốn nhìn con nước, thì vẽ hai đường chồng nhau. Năm nay nét liền, năm ngoái nét đứt.\n"
"Thấy tụt mà chưa biết vì sao, nhờ nó chẩn đoán chỉ số. Nó tách ra, xem tụt ở nhóm nào.\n"
"Nhưng muốn so năm ngoái, thì năm ngoái phải có ghi sổ. Chưa có, thì bắt đầu ghi từ tháng này."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"MoM": "em-ô-em",
"YoY": "quai-ô-quai"
}
