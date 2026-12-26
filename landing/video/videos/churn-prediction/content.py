# Canonical voiceover per beat — video bản dài (blog pt-012 "Churn prediction").
# Nguồn: landing/src/content/blog/churn-prediction.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Nhân vật chị Hà và mọi con số là tình huống minh hoạ. Ngưỡng 1,3 và 2 lần lấy từ blog, nói rõ là điểm bắt đầu để tự chỉnh.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Cuối tháng, báo cáo ghi: một trăm hai mươi khách, sáu tháng không mua.\n"
"Đọc xong, bạn làm được gì? Gần như không. Họ đi từ lâu rồi.\n"
"[confident] Thứ bạn cần không phải danh sách người đã đi. Mà là cái chuông, kêu lúc họ mới dợm bước.\n"
"Tiếng Anh gọi là churn prediction, đoán trước khách sắp rời. Nghe to tát, chứ bắt đầu bằng một luật rất đơn giản.",

"01":
"Khách hiếm khi đi cái rụp. Họ thưa dần.\n"
"Ví dụ chị Hà, mua thức ăn cho mèo, đều đặn ba mươi ngày một lần.\n"
"Rồi có lần ba mươi tám ngày. Lần sau bốn mươi bảy. Đơn nhỏ lại một chút. Tin nhắn của shop, chị không mở nữa.\n"
"Từng chuyện một thì chẳng có gì. Gộp lại, nó là một con dốc.",

"02":
"Vậy cái chuông đặt ở đâu? Đặt theo nhịp mua của chính người đó.\n"
"Trễ chút đỉnh, dưới một phẩy ba lần nhịp quen, thì xanh. Từ một phẩy ba tới hai lần, thì vàng. Quá hai lần, thì đỏ.\n"
"Chị Hà nhịp ba mươi ngày. Hôm nay là ngày thứ sáu mươi hai chị chưa quay lại. Hơn gấp đôi. Đỏ.\n"
"Không cần máy học gì cả. Một cột ngày mua gần nhất, một cột nhịp quen, chia cho nhau là ra.\n"
"Hai con số một phẩy ba và hai, chỉ để bắt đầu. Dùng một thời gian rồi chỉnh lại theo shop mình.",

"03":
"Nhưng đừng mượn ngưỡng của người khác.\n"
"Cũng im sáu mươi ngày. Khách quán cà phê, sáng nào cũng ghé, thì chắc là đi hẳn rồi.\n"
"Khách tiệm nội thất, vài năm mới mua một lần, thì hoàn toàn bình thường.\n"
"Nên trước khi đo bất cứ thứ gì, ngồi chốt một câu: với shop mình, thế nào thì gọi là rời?",

"04":
"Có danh sách đỏ rồi, cũng đừng nhắn hết một lượt.\n"
"Khách mua đều, chi nhiều, thì gọi điện hỏi thăm. Khách nhỏ, thì một tin nhắn tự động là đủ. Khách chỉ săn mã một lần rồi biến mất, thì để họ đi.\n"
"Và cẩn thận với voucher. Gửi cho người vốn chẳng định đi đâu, bạn vừa mất tiền, vừa dạy họ ngồi chờ giảm giá.\n"
"Muốn biết việc giữ khách có ăn thua không, chừa lại một nhóm nhỏ, không nhắn gì. Tháng sau so hai bên, bên nào quay lại nhiều hơn.",

"05":
"[warm] Khách không đi trong một ngày. Họ thưa dần, và để lại dấu ngay trong ngày mua hàng.\n"
"Tối nay thử mở bảng đơn ra: ai đang trễ gấp đôi nhịp của chính họ? Gọi cho người đầu tiên trong danh sách đó.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/ai-chat/skills-overview.md: /churn-risk "Lập danh sách khách hàng đang im lặng quá hạn
# so với nhịp mua thường lệ của chính họ kèm giá trị đang treo".
BEATS["04b"] = (
"[warm] Trong Semanio có sẵn một lệnh cho việc này. Gõ churn risk, rồi nói bảng nào là khách, cột nào là ngày mua.\n"
"Nó lập danh sách ai đang im lặng quá hạn, so với nhịp mua của chính người đó, kèm số tiền đang treo.\n"
"Rồi hỏi tiếp như nói chuyện: xếp theo giá trị, lấy hai mươi người đầu.\n"
"Máy lập danh sách. Còn cuộc gọi hỏi thăm, là việc của bạn."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"churn prediction": "chơn pri-đích-sừn",
"churn risk": "chơn rít",
"voucher": "vao-chờ",
}
