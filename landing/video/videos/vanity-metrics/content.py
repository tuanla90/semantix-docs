# Canonical voiceover per beat — video bản dài (blog pt-025 "Vanity metrics").
# Nguồn: landing/src/content/blog/vanity-metrics.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3 (gen_audio strip trước caption).
# Số liệu trong kịch bản là số minh hoạ (tình huống minh hoạ), không phải khách thật.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Tháng này livestream của bạn lập kỷ lục. Mười tám nghìn lượt xem, gấp đôi tháng trước.\n"
"Fanpage thêm bốn nghìn người theo dõi. Chụp màn hình khoe cả nhóm. Có bạn thả: cộng một nghìn aura!\n"
"Rồi cuối tháng kế toán nhắn: dạ, doanh thu cộng không đồng. Y hệt tháng trước.\n"
"[confident] Bạn không làm gì sai, số liệu cũng không sai. Bạn chỉ đang ăn mừng nhầm con số.",

"01":
"Loại con số đó có tên: vanity metric, chỉ số đẹp mã.\n"
"Nhìn vào thì thấy ngầu. Đem ra chợ, không đổi được bó rau. Tổng lượt xem, số người theo dõi, tổng lượt tải app.\n"
"Ngược lại là chỉ số hành động được. Tỉ lệ chốt đơn, doanh thu trên mỗi khách, tỉ lệ khách quay lại. Con số này đổi, bạn biết ngay phải gạt cái cần nào.\n"
"Để ý cột thứ hai: toàn là tỉ lệ, hoặc số trên mỗi khách. Không có con số tổng nào cả.",

"02":
"Nhận ra một con số đẹp mã chỉ cần ba câu hỏi.\n"
"Một: nó có bao giờ giảm không? Tổng người theo dõi, tổng đơn từ ngày khai trương, chỉ đi lên. Giống cân nặng của mình. Con số không bao giờ báo tin xấu thì cũng chẳng bao giờ cảnh báo được gì. Nó là đồng hồ đo quãng đường, không phải đồng hồ tốc độ.\n"
"Hai: nếu ngày mai nó gấp đôi, bạn làm gì khác? Người theo dõi gấp đôi, thường là chẳng làm gì. Tỉ lệ chốt đơn gấp đôi, bạn biết ngay kịch bản bán đang chạy và nên nhân rộng.\n"
"Ba: nó có gì để so không? Năm triệu lượt xem là nhiều hay ít? So với chi phí, với số người mua? Con số đứng một mình lúc nào cũng trông to.",

"03":
"Vì sao số tổng lừa được bạn, còn tỉ lệ thì không?\n"
"Số tổng cộng dồn mãi mãi. Tháng nào cũng cộng thêm, nên đường của nó chỉ leo dốc, lúc nào nhìn cũng thấy đang phát triển.\n"
"Tỉ lệ thì luôn chia lại trên nền hiện tại. Cùng doanh nghiệp đó, tỉ lệ chốt đơn có thể đang trượt xuống từng tháng.\n"
"[thoughtful] Đường thứ nhất cho bạn ngủ ngon. Đường thứ hai đánh thức bạn dậy sửa kịch bản bán.",

"04":
"Tin tốt là không cần vứt con số đẹp đi, chỉ cần chữa nó.\n"
"Bước một, hỏi câu thần chú: số này đổi thì tôi làm gì khác? Không trả lời được thì gỡ khỏi báo cáo điều hành.\n"
"Bước hai, đổi số tổng thành tỉ lệ. Mười tám nghìn lượt xem thành tỉ lệ người xem để lại số điện thoại, và doanh thu trên mỗi nghìn lượt xem.\n"
"Bước ba, gắn nó với tiền hoặc một quyết định.\n"
"Công bằng mà nói, lượt xem vẫn đo độ phủ, đó là thông tin thật. Chỉ là đừng lái công ty bằng nó. Ai gửi báo cáo toàn lượt xem với người theo dõi, cứ hỏi lại: thế còn tỉ lệ chốt? Thường tới đó là người ta rớt mạng.",

"05":
"[warm] Nên nhớ thế này. Chỉ số đẹp mã là tiếng vỗ tay. Chỉ số hành động được là tấm gương.\n"
"Tiếng vỗ tay làm bạn thấy ngầu, nhưng không cho biết phải sửa gì. Tấm gương đôi khi khó nhìn, mà là thứ duy nhất giúp bạn sửa được mình.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio/metrics.md (Metric định nghĩa một lần, dùng nhất quán trong AI Chat/Dashboard;
# mẫu công thức Tỷ lệ A ÷ B, mẫu số tự bọc NULLIF chống chia cho 0, xem trước SQL sinh tự động).
BEATS["04b"] = (
"[warm] Ở Semanio, bạn định nghĩa con số lái được đó một lần.\n"
"Tạo chỉ số tỉ lệ chốt đơn bằng mẫu công thức hai vế: số đơn chia số lượt xem. Hệ thống tự chặn lỗi chia cho không, và cho xem trước câu truy vấn nó sinh ra.\n"
"Từ đó, mỗi sáng bạn hỏi bằng tiếng Việt: tỉ lệ chốt đơn tuần này so với bốn tuần trước thế nào?\n"
"AI luôn dùng đúng công thức đã chốt, nên con số trả về là loại để lái, không phải loại để khoe."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"vanity metric": "va-ni-ti mét-trích",
"livestream": "lai-xờ-trim",
"app": "áp",
"fanpage": "phan-pết",
}
