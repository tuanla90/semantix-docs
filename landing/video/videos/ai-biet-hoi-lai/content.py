# Canonical voiceover per beat — video bản dài (blog ai-006 "AI tốt là AI biết hỏi lại").
# Nguồn: landing/src/content/blog/ai-biet-hoi-lai.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ khớp nhau: 1,84 tỷ đơn đặt; hoàn huỷ 22% -> 1,44 tỷ; phí sàn, phí thanh toán, voucher shop gánh 18% -> 1,18 tỷ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn hỏi AI: doanh thu tháng này bao nhiêu? Hai giây sau, nó đáp: một phẩy tám tư tỷ.\n"
"Gọn gàng, tự tin. Bạn gật gù, mang đi báo cáo.\n"
"Khoan. Số đó đã trừ đơn hoàn, đơn huỷ chưa? Trước hay sau phí sàn? Tính theo ngày đặt, hay ngày giao?\n"
"[confident] Nó đâu có biết. Nó cũng không hỏi. Nó đoán, rồi trả lời như thể chắc lắm.",

"01":
"Bạn tới bác sĩ, nói: tôi đau đầu.\n"
"Bác sĩ giỏi không kê đơn ngay. Họ hỏi: đau bên nào? Từ bao giờ? Có sốt không?\n"
"Người mới nghe hai chữ đau đầu đã kê thuốc, thì không phải nhanh. Mà là ẩu.\n"
"Với AI cũng vậy. Nó trả lời ngay mọi câu, chưa chắc là nó giỏi. Có khi nó chỉ đang đoán mượt.",

"02":
"Thử xem một câu doanh thu giấu bao nhiêu ngã rẽ.\n"
"Cộng hết đơn khách đặt, ra một phẩy tám tư tỷ.\n"
"Bỏ đơn hoàn, đơn huỷ, hai mươi hai phần trăm, còn một phẩy bốn tư.\n"
"Trừ tiếp phí sàn, phí thanh toán, voucher shop chịu, về túi còn một phẩy mười tám.\n"
"Ba con số, đều có người gọi là doanh thu. Con đầu với con cuối lệch nhau hơn sáu trăm triệu.\n"
"Lấy nhầm con đầu để quyết có tăng tiền quảng cáo hay không, là đủ mệt.",

"03":
"Còn hai chỗ nữa hay bị bỏ qua.\n"
"Một là ngày. Đơn đặt ngày ba mươi, giao ngày mùng ba. Nó thuộc tháng này, hay tháng sau?\n"
"Hai là đếm cái gì. Một chị mua ba lần, bằng ba tài khoản. Đó là một khách, hay ba khách?\n"
"Đếm là ba, thì mỗi khách chi năm trăm nghìn. Đếm là một, thì một triệu rưỡi. Cùng một người, cùng số tiền.",

"04":
"Vậy AI hỏi lại thì trông thế nào? Một câu thôi, đúng chỗ làm con số đổi.\n"
"Bạn muốn doanh thu khách đặt, hay doanh thu thực nhận sau khi trừ hoàn và phí? Bạn chọn. Rồi nó mới tính, và ghi rõ đã tính theo cách nào.\n"
"Nhưng hỏi hoài cũng bực. Nên giống nhân viên mới mà giỏi: ngày đầu hỏi sếp, doanh thu mình tính trước hay sau phí? Ghi vào sổ. Từ hôm sau khỏi hỏi nữa.\n"
"Chỗ nào còn mơ hồ thì hỏi. Chỗ nào chốt rồi thì nhớ.",

"05":
"[warm] Lần tới AI đưa bạn một con số, hỏi lại nó đúng một câu: số này tính theo cách nào?\n"
"Nói được rõ ràng, thì xem tiếp. Không nói được, thì nó vừa đoán đấy.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio/ai-assistants.md (trường Personality: "Khi không chắc về định nghĩa chỉ số, hỏi lại người dùng"),
# vi/studio/metrics.md (định nghĩa một lần), vi/studio/change-requests.md (phản hồi lặp lại được gom thành đề xuất, người phụ trách duyệt mới áp dụng).
# KHÔNG nói "Semanio luôn hỏi lại đúng chỗ": docs chỉ cho thấy đây là điều người dùng dặn trong cấu hình trợ lý.
BEATS["04b"] = (
"[warm] Ở Semanio, cuốn sổ đó là phần định nghĩa chỉ số. Doanh thu thực nhận tính thế nào, bạn chốt một lần, cả công ty dùng chung.\n"
"Lúc tạo trợ lý, bạn dặn nó: không chắc định nghĩa thì hỏi lại.\n"
"Còn khi mọi người cứ phải sửa nó: ý tôi là doanh số, không phải tiền thu. Hệ thống gom lại thành một đề xuất. Người phụ trách duyệt, thì mới thành định nghĩa chung.\n"
"Máy hỏi và ghi. Chốt nghĩa nào là đúng, vẫn là bạn."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"voucher": "vao-chờ",
"AI": "ây-ai",
}
