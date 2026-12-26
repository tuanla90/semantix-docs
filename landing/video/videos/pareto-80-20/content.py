# Canonical voiceover per beat — video bản dài (blog pt-007 "Pareto 80/20").
# Nguồn: landing/src/content/blog/pareto-80-20.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3 (gen_audio strip trước caption).
# Shop mỹ phẩm là tình huống minh hoạ; mọi con số là số minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Một chủ shop mỹ phẩm đọc về quy luật tám mươi hai mươi, mở báo cáo ra, thấy đúng như sách.\n"
"Hai mươi hai phần trăm mã hàng tạo ra bảy mươi chín phần trăm doanh thu.\n"
"Kết luận có vẻ hiển nhiên: dồn sức cho ngôi sao, dẹp phần còn lại cho gọn kho. Chị cắt gần nửa danh mục.\n"
"Ba tháng sau, doanh thu của chính nhóm ngôi sao cũng tụt.\n"
"[confident] Biết tám mươi hai mươi là phần dễ. Phần khó, và nguy hiểm, là biết phải làm gì với nó.",

"01":
"Quy luật Pareto nói: phần lớn kết quả đến từ một thiểu số nguyên nhân. Phần lớn doanh thu từ vài sản phẩm, phần lớn khiếu nại từ vài loại lỗi.\n"
"Nhưng tám mươi hai mươi không phải con số thiêng. Shop bạn có thể là chín mươi mười, rất tập trung, sống nhờ vài mã. Hoặc sáu mươi bốn mươi, dàn trải, chưa có sản phẩm chủ lực.\n"
"Hai con số đó dẫn tới hai chiến lược khác hẳn. Nên phải đo, đừng mặc định.\n"
"Và nhớ: Pareto là một quan sát, không phải mệnh lệnh. Nó không hề bảo bạn bỏ phần còn lại.",

"02":
"Có hai sự thật ít người để ý.\n"
"Một: Pareto tự nhân lên. Áp thêm lần nữa, bốn phần trăm sản phẩm có thể gánh sáu mươi tư phần trăm doanh thu. Nhóm sống còn của bạn nhỏ hơn bạn tưởng.\n"
"Hai, quan trọng hơn: danh sách ngôi sao theo doanh thu thường khác hẳn danh sách theo lợi nhuận.\n"
"Một mã bán chạy nhất, đại hạ giá để kéo khách, đứng đầu bảng doanh thu mà có khi lỗ. Còn một mã bán chậm, biên lời sáu mươi phần trăm, lại là con bò sữa thầm lặng.\n"
"Nên luôn chạy Pareto trên lợi nhuận gộp, không chỉ doanh thu.",

"03":
"Giờ quay lại shop mỹ phẩm. Vì sao cắt cái đuôi lại làm sụp cái đầu?\n"
"Vì cái đuôi nuôi cái đầu theo những cách không hiện trên báo cáo từng mã.\n"
"Một lọ serum hiếm, một màu son lạ, là lý do khách ghé shop. Vào rồi, họ mua kèm mấy món bán chạy.\n"
"Một khách mua một ngôi sao cộng bốn món đuôi, đáng giá hơn khách chỉ mua đúng ngôi sao. Phải nhìn theo khách, không nhìn theo mã hàng.\n"
"[confident] Pareto chỉ ra nên ưu tiên cái gì. Nó không chỉ ra nên xoá cái gì.",

"04":
"Pareto còn mạnh ngang vậy khi soi cái xấu.\n"
"Thường hai mươi phần trăm loại lỗi gây tám mươi phần trăm khiếu nại. Vài lý do gây phần lớn đơn hoàn.\n"
"Xếp các vấn đề theo tần suất, bạn biết ngay nên sửa cái gì trước, thay vì dàn lực mỏng khắp nơi.",

"05":
"[warm] Nên nhớ thế này. Pareto tuyệt vời để ưu tiên, nguy hiểm khi dùng để xoá.\n"
"Dồn lực vào thiểu số quan trọng, nhưng đừng chặt mất dòng máu đang nuôi chúng.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/ai-chat/skills-overview.md (lệnh /pareto-contribution: chiều phân tích + metric giá trị,
# doanh thu/lợi nhuận/chi phí) + vi/studio/metrics.md (Metric định nghĩa một lần, dùng nhất quán trong AI Chat).
BEATS["04b"] = (
"[warm] Ở Semanio, bạn định nghĩa lợi nhuận gộp một lần trong mô hình dữ liệu.\n"
"Rồi gõ lệnh phân tích Pareto, chọn chiều là sản phẩm, chỉ số là lợi nhuận gộp.\n"
"AI xếp hạng, vẽ đường tích luỹ, và chỉ ra bao nhiêu phần trăm mã hàng tạo tám mươi phần trăm lợi nhuận.\n"
"Đổi chỉ số sang doanh thu để so hai danh sách. Hay đổi chiều sang loại lỗi, để soi Pareto ngược."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Pareto": "Pa-rê-tô",
"serum": "xê-rum",
}
