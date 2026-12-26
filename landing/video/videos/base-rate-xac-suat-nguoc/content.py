# Canonical voiceover per beat — video bản dài (blog kt-026 "Base rate & xác suất ngược", series thống kê phần 3).
# Nguồn: landing/src/content/blog/base-rate-xac-suat-nguoc.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Mọi con số là số minh hoạ (1% gian lận, 95%, 1.000 đơn).

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn vừa lắp một mô hình phát hiện gian lận cho cửa hàng online. Đội kỹ thuật khoe: chính xác chín mươi lăm phần trăm.\n"
"Chiều nay nó nhấp nháy: đơn bốn nghìn bốn trăm bảy mươi mốt, nghi gian lận.\n"
"Phản xạ: mô hình đúng chín lăm phần trăm, vậy đơn này gian lận chín lăm phần trăm. Huỷ luôn, khoá tài khoản.\n"
"[confident] Sai. Trong ví dụ ta sắp tính, xác suất đơn đó gian lận thật chỉ khoảng mười sáu phần trăm.\n"
"Cứ sáu cảnh báo thì năm cái là oan. Lỗi không nằm ở mô hình. Nó nằm ở một con số bạn quên hỏi: tỉ lệ nền.",

"01":
"Tỉ lệ nền là thứ đó vốn hiếm hay phổ biến cỡ nào, trước khi bạn đo gì cả. Gian lận chiếm bao nhiêu phần trăm tổng số đơn? Ở đa số cửa hàng, rất thấp. Giả sử một phần trăm.\n"
"Nghe chính xác chín lăm phần trăm, não tự hiểu thành: nó kêu gian lận thì chín lăm phần trăm là thật.\n"
"Hai câu nghe giống nhau, nhưng là hai con số khác hẳn. Câu đầu nói mô hình đúng bao nhiêu lần. Câu sau nói khi nó kêu, khả năng đúng là bao nhiêu.\n"
"Và câu sau mới là thứ bạn cần để ra quyết định. Đảo chiều mà quên tỉ lệ nền, là cái bẫy đắt nhất khi đọc một tín hiệu.",

"02":
"Cách chắc nhất để gỡ: bỏ phần trăm, đếm đầu người. Lấy một nghìn đơn.\n"
"Tỉ lệ nền một phần trăm, nên có mười đơn gian lận thật, chín trăm chín mươi đơn sạch.\n"
"Mô hình tóm được gần hết mười đơn xấu. Nhưng nó cũng báo nhầm khoảng năm phần trăm đơn sạch. Năm phần trăm của chín trăm chín mươi, là khoảng năm mươi đơn bị báo oan.\n"
"Cộng lại, mô hình kêu gian lận sáu mươi lần. Chỉ mười lần là thật. Mười trên sáu mươi, khoảng mười sáu phần trăm.\n"
"Đám đông đơn sạch quá lớn, nên năm phần trăm sai sót của nó đẻ ra nhiều cảnh báo oan hơn toàn bộ số gian lận thật. Độ hiếm nuốt chửng độ chính xác.",

"03":
"Bẫy này đội nhiều lốt. Bất cứ khi nào bạn sàng lọc tìm thứ hiếm, nó quay lại y nguyên.\n"
"Lọc thư rác chính xác chín mươi chín phần trăm. Nhưng thư công việc quan trọng cũng hiếm, và một phần trăm sai của cả nghìn thư rác đủ dìm một hợp đồng vào thư mục spam.\n"
"Sàng lọc hồ sơ ứng viên. Người xuất sắc là thiểu số, nên bộ lọc quét nhầm không ít người giỏi.\n"
"Dự đoán khách rời. Nếu mỗi tháng chỉ ba phần trăm khách rời, danh sách sắp rời phần lớn vẫn ở lại. Tặng voucher cả danh sách là đốt tiền vào người chẳng định đi đâu.",

"04":
"Bạn không cần thuộc công thức Bayes để tự vệ. Chỉ cần một câu hỏi phản xạ: thứ này vốn hiếm cỡ nào trước khi tôi đo?\n"
"Hỏi xong, đếm đầu người trên một nghìn ca. Nếu thứ bạn săn rất hiếm, mặc định phần lớn cảnh báo sẽ là oan.\n"
"Một cảnh báo gian lận không phải lệnh khoá tài khoản. Nó là lời mời xem kỹ thêm.\n"
"Và nhớ, tín hiệu đúng chưa nói lên nguyên nhân. Biết ai sắp rời chưa cho bạn biết vì sao họ rời.",

"05":
"[warm] Nên nhớ thế này. Trước mọi con số chính xác bao nhiêu phần trăm, hỏi một câu duy nhất: thứ tôi đang tìm vốn hiếm cỡ nào?\n"
"Nếu nó hiếm, chờ đợi rất nhiều báo động giả. Đừng để một tín hiệu lẻ điều khiển tay bạn.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/ai-chat/README.md (hỏi dữ liệu bằng tiếng Việt), vi/studio/metrics.md
# (Two-Metric Formula, mẫu Ratio A ÷ B, NULLIF chống chia cho 0, định dạng percent). Không hứa công cụ "sửa Bayes hộ".
BEATS["04b"] = (
"[warm] Không công cụ nào làm Bayes hộ bạn. Nhưng phần lớn người ta sai ở tỉ lệ nền chỉ vì lười đếm.\n"
"Ở Semanio, bạn hỏi thẳng bằng tiếng Việt: mười hai tháng qua, bao nhiêu phần trăm đơn bị xác nhận là gian lận thật?\n"
"Tỉ lệ đó khai báo một lần thành chỉ số: đơn gian lận chia tổng đơn. Ai hỏi cũng ra cùng một con số nền.\n"
"Công cụ không quyết hộ bạn. Nó đưa con số nền ra đủ nhanh, để bạn kịp ngờ vực trước khi hành động."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Bayes": "bây-zơ",
"spam": "xờ-pam",
"voucher": "vao-chơ",
}
