# Canonical voiceover per beat — video bản dài (blog hd-012 "7 câu hỏi sai khiến AI trả lời lệch").
# Nguồn: landing/src/content/blog/7-cau-hoi-sai-voi-ai.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Mọi con số là số minh hoạ (tình huống minh hoạ ở beat 00).

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn gõ: doanh thu tháng này bao nhiêu? AI trả về một tỷ tám trăm bốn mươi triệu, gọn gàng, tự tin. Bạn mang đi báo cáo.\n"
"Tối đó kế toán nhắn: sao số chị đưa lệch bốn trăm triệu so với sổ?\n"
"Phản xạ đầu tiên: AI này dở rồi.\n"
"[confident] Nhưng phần lớn trường hợp, AI không trả lời sai vì nó dốt. Nó trả lời lệch vì câu hỏi mơ hồ. Hỏi rác thì nhận về rác.\n"
"Tin tốt là hỏi đúng học được trong vài phút. Có bảy lỗi hay gặp nhất.",

"01":
"Lỗi một, thiếu mốc thời gian. Doanh thu bao nhiêu? Trọn tháng hay từ đầu tháng tới hôm nay? Theo ngày khách đặt hay ngày giao thành công?\n"
"Hỏi lại: doanh thu tháng sáu so với tháng năm, theo ngày giao. Có kỳ, có mốc đối chiếu, mới biết con số tốt hay xấu.\n"
"Lỗi hai, khái niệm mơ hồ. Khách tốt của tôi là ai? Với bạn, khách tốt là người chi nhiều. Với AI, đó là một khoảng trống.\n"
"Hỏi lại: khách mua từ ba lần trong sáu tháng và chi trên năm triệu là ai. Định nghĩa trước, đừng để AI tự dựng tiêu chí rồi giấu bạn.",

"02":
"Lỗi ba, hai ý trong một câu. Sản phẩm nào bán chạy, và vì sao khách bỏ giỏ? AI sẽ trả lời nửa vời cả hai, hoặc quên mất một vế.\n"
"Một câu, một ý. Hỏi xong cái thứ nhất rồi mới hỏi cái thứ hai.\n"
"Lỗi bốn, tiếng lóng nội bộ. Đơn bom tháng này nhiều không? Bom hàng, khách ruột, hàng xác, là tiếng của riêng văn phòng bạn. AI không lớn lên ở đó.\n"
"Hỏi lại: đơn bị huỷ sau khi giao, khách không nhận, tháng này nhiều không.",

"03":
"Lỗi năm, hỏi nhân quả từ dữ liệu tương quan. Gửi email nhiều có làm khách mua thêm không? Có thể khách vốn thích bạn, nên vừa mở email vừa mua nhiều.\n"
"Hỏi lại: nhóm nhận email và nhóm không nhận khác nhau thế nào về tỷ lệ mua lại. Muốn chứng minh nguyên nhân, phải có thử nghiệm với nhóm đối chứng.\n"
"Lỗi sáu, không nêu bộ lọc. Lợi nhuận đơn này bao nhiêu? Bán trên sàn thì tiền khách trả không phải tiền về túi bạn. Đã trừ phí sàn chưa, phí ship chưa, voucher shop gánh chưa?\n"
"Lỗi bảy, hỏi mở quá. Phân tích giúp tôi tình hình kinh doanh. Bạn sẽ nhận một bản tóm tắt đẹp mà vô dụng.\n"
"Hỏi lại: ba sản phẩm nào sụt doanh thu mạnh nhất tháng này so với tháng trước, và vì sao. Câu hỏi tốt dẫn tới một hành động.",

"04":
"Bảy lỗi rút lại thành ba thước đo, tự kiểm trước khi gõ Enter.\n"
"Cụ thể: có mốc thời gian, có đối chiếu, có bộ lọc. Một câu một ý. Và định nghĩa rõ: khách tốt, doanh thu, đơn bom, phải có nghĩa cụ thể.\n"
"Phía bên kia cũng có một dấu hiệu. AI tốt, gặp chỗ mơ hồ làm đổi con số, sẽ hỏi lại một câu thay vì đoán bừa. Giống bác sĩ giỏi hỏi thêm trước khi kê đơn.\n"
"AI trả lời ngay mọi thứ không phải AI thông minh. Đó là AI đang đoán.",

"05":
"[warm] Quy tắc vàng: trước khi trách AI trả lời sai, đọc lại câu hỏi của mình.\n"
"Nếu chính bạn cũng hiểu nó theo hai cách, thì AI cũng vậy.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio/metrics.md + vi/user-guide/04-metrics.md (Metric định nghĩa một lần,
# trường Synonyms: từ đồng nghĩa người dùng hay gõ), vi/studio/ai-assistants.md (Personality: "Khi không chắc về
# định nghĩa chỉ số, hỏi lại người dùng"). Không hứa AI tự hiểu mọi câu mơ hồ (đúng tinh thần blog).
BEATS["04b"] = (
"[warm] Ở Semanio, chúng tôi không hứa AI tự hiểu mọi câu mơ hồ. Model to hơn chỉ đoán mượt hơn.\n"
"Thay vào đó, doanh thu, đơn hoàn tất, được định nghĩa một lần trong tầng ngữ nghĩa, nên bạn khỏi lặp lại bộ lọc mỗi lần hỏi.\n"
"Tiếng lóng như đơn bom, thêm một lần vào ô từ đồng nghĩa của chỉ số.\n"
"Và trợ lý có thể được dặn: không chắc định nghĩa thì hỏi lại người dùng, chứ đừng đoán."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Enter": "en-tơ",
"email": "i-meo",
}
