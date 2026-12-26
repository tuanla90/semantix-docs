# Canonical voiceover per beat — video bản dài (blog pt-001 "Cohort Analysis phần 1").
# Nguồn: landing/src/content/blog/cohort-analysis.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ, đã tính cho khớp nhau. Khách mới T1..T6: 200 220 240 260 290 320; tỷ lệ còn lại theo tuổi: 100 45 30 25 22 20%.
# Khách có từ trước T1 còn mua: 400 330 270 230 195 165. Tổng mỗi tháng: 600 640 669 714 773 842 -> T6 so với T1 tăng 40%.
# Không dùng chuyện "startup năm 2023" trong blog vì không có nguồn.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Một shop online. Sáu tháng, số khách mua mỗi tháng tăng bốn mươi phần trăm. Cả nhà ăn mừng.\n"
"Rồi có người hỏi một câu: hai trăm khách mới hồi tháng một, giờ còn bao nhiêu?\n"
"Còn bốn mươi.\n"
"[confident] Mười người vào, tám người đã đi. Vậy shop này đang lớn, hay đang thủng?",

"01":
"Tưởng tượng một cái xô thủng đáy.\n"
"Nước rỉ ra hoài. Nhưng nếu bạn rót vào nhanh hơn, mực nước vẫn cứ lên.\n"
"Con số tổng chính là mực nước. Nó gộp khách cũ còn lại, với khách mới vừa rót vào.\n"
"Nên nhìn mực nước, không biết được lỗ thủng to cỡ nào. Chỉ biết tháng sau phải rót nhiều hơn tháng này.\n"
"Muốn thấy cái lỗ, phải nhuộm màu từng ca nước. Khách tháng một một màu, khách tháng hai một màu.\n"
"Mỗi màu là một nhóm bắt đầu cùng lúc. Tiếng Anh gọi là cohort.",

"02":
"Giờ xếp từng nhóm ra bảng. Mỗi hàng là một nhóm khách. Mỗi cột là tuổi của nhóm đó, tính từ tháng đầu mua.\n"
"Đọc ngang trước. Nhóm tháng một, một trăm phần trăm. Tháng sau còn bốn mươi lăm. Rồi ba mươi, rồi hai mươi lăm. Đó là tốc độ rỉ.\n"
"Đa số người ta dừng ở đây. Nhưng chuyện hay nằm ở chiều dọc.\n"
"Nhìn thẳng xuống cột một tháng tuổi. Bốn mươi lăm, bốn mươi lăm, vẫn bốn mươi lăm.\n"
"Nửa năm trời, chạy đủ chương trình. Mà khách mới vào sau, không ai ở lại lâu hơn khách vào trước.",

"03":
"Giờ coi một shop khác. Tổng khách tăng chậm hơn, nhìn không có gì để khoe.\n"
"Nhưng đọc xuống cột một tháng tuổi. Bốn mươi lăm. Năm mươi hai. Năm mươi tám. Sáu mươi tư.\n"
"Nhóm sau ở lại nhiều hơn nhóm trước. Cái lỗ đang nhỏ lại.\n"
"Hỏi tiếp được ngay: từ tháng ba mình đổi cái gì? Gói hàng kỹ hơn? Nhắn hỏi thăm sau khi giao?\n"
"Bảng không trả lời giùm bạn. Nhưng nó chỉ đúng chỗ để hỏi.",

"04":
"Có hai chỗ hay đọc nhầm.\n"
"Một, so lệch tuổi. Nhóm tháng một còn hai mươi phần trăm, nhóm tháng năm còn bốn mươi lăm. Tháng năm giỏi hơn hả? Không. Nó mới một tháng tuổi thôi.\n"
"Giống như so chiều cao đứa sáu tuổi với đứa một tuổi. Muốn so, thì so lúc cùng tuổi.\n"
"Hai, nhóm quá nhỏ. Năm khách, còn bốn, là tám mươi phần trăm. Một người đổi ý, rớt còn sáu mươi.\n"
"Nên cạnh phần trăm, luôn để số người.",

"05":
"[warm] Lần tới thấy con số tổng đi lên, đừng vội mừng. Hỏi thêm: nhóm khách mới có ở lại lâu hơn nhóm cũ không?\n"
"Có, là bạn đang xây. Không, là bạn đang rót nước.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. vi/ai-chat/cohort.md: ma trận giữ chân có cả số người và %, kỳ tuần/tháng; vi/free-trial/04-upgrade.md: Cohort từ gói SME Growth.
BEATS["04b"] = (
"[warm] Trong Semanio, phân tích này có sẵn từ gói SME Growth.\n"
"Bạn hỏi: khách mua lần đầu theo từng tháng, sau đó còn bao nhiêu người quay lại?\n"
"Nó trả về đúng cái bảng này. Phần trăm, kèm số người ở từng ô. Ô trống là tháng chưa tới.\n"
"Bạn chỉ cần nhớ cách đọc. Ngang là tốc độ rỉ. Dọc là mình có khá lên không."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"cohort": "câu-hót",
"SME Growth": "ét em i gờ-râu",
}
