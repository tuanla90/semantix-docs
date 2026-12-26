# Canonical voiceover per beat — video bản dài (blog kt-042 "Data catalog").
# Nguồn: landing/src/content/blog/data-catalog-tu-dien-du-lieu.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Tình huống và số minh hoạ: bảng khách cũ 8.400 dòng, bảng v2 5.100 dòng (gộp người trùng số), thừa 3.300 tin.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Sếp cần số doanh thu, gấp. Bạn mở dữ liệu ra, thấy một cột tên rev_amt.\n"
"Trừ giảm giá chưa? Có thuế không? Đơn hoàn tính sao?\n"
"Cả công ty, đúng một người biết. Hôm nay anh ấy nghỉ phép.\n"
"[confident] Bạn không thiếu dữ liệu. Bạn thiếu cuốn từ điển của nó.",

"01":
"Cứ mở bảng nào ra cũng gặp. Trạng thái bằng bảy là gì? À, đơn huỷ một phần. Ai đặt? Anh Minh, ba năm trước.\n"
"Cái biết đó không được ghi ở đâu hết. Nó nằm trong đầu anh Minh.\n"
"Dân kỹ thuật có một câu hỏi: mấy người vắng mặt, thì công việc đứng lại? Tiếng Anh gọi là bus factor.\n"
"Hỏi thử cho công ty mình đi. Nếu câu trả lời là một, thì bạn đang ngồi trên lửa. Chỉ là chưa thấy nóng.",

"02":
"Cuốn từ điển đó, dân data gọi là data catalog. Mỗi cột một tấm thẻ, trả lời năm câu.\n"
"Nghĩa là gì? Tiền hàng đã trừ giảm giá, đã trừ đơn hoàn, chưa gồm thuế.\n"
"Ai giữ? Sai thì hỏi người đó.\n"
"Lấy từ đâu? Đi qua mấy bước mới ra con số này.\n"
"Còn tin được không? Cập nhật mỗi sáng, hay nằm im từ quý trước.\n"
"Ai đang xài? Mười báo cáo đang dùng, hay ba năm không ai đụng.",

"03":
"Không có từ điển thì sao? Thì mình đoán.\n"
"Ví dụ có hai bảng khách. Bảng cũ, tám nghìn bốn trăm dòng. Bảng mới, năm nghìn một trăm dòng, vì đã gộp những người trùng số điện thoại.\n"
"Bạn đoán nhầm bảng cũ, rồi bấm gửi khuyến mãi. Ba nghìn ba trăm tin gửi thừa. Có người nhận hai, ba lần.\n"
"Không ai làm ẩu cả. Chỉ thiếu đúng một dòng ghi chú: bảng này cũ, xài bảng mới.",

"04":
"Bắt đầu thì khoan mua phần mềm. Mở một cái sheet, bốn cột: tên, nghĩa, ai giữ, sửa lần cuối.\n"
"Đừng ghi hết mấy trăm cột. Ghi mười con số hay bị hỏi nhất.\n"
"Mẹo nhỏ. Lần tới có ai nhắn hỏi cột này là gì, trả lời xong, chép luôn câu đó vào sheet.\n"
"Viết thì dễ. Khó là ba tháng sau, nghĩa đổi rồi, mà sheet thì chưa. Nên mỗi dòng phải có tên một người.",

"05":
"[warm] Tối nay hỏi thử một câu. Người rành dữ liệu nhất mà nghỉ ngày mai, mình còn đọc được số của mình không?\n"
"Nếu ngập ngừng, mở sheet ra. Viết dòng đầu tiên.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: Description, Synonyms cho cột và metric (vi/contexts/data-model.md, vi/user-guide/04-metrics.md);
# phỏng vấn nghiệp vụ 3 vòng, kết quả là bản nháp chờ người phụ trách duyệt (vi/getting-started/onboarding-interview.md).
# Docs không có lineage theo cột hay thống kê ai đang dùng, nên video không nhận hai phần đó.
BEATS["04b"] = (
"[warm] Semanio để phần ghi nghĩa nằm ngay chỗ hỏi số. Mỗi chỉ số có một ô mô tả, và một ô tên gọi khác.\n"
"Ghi một lần: doanh thu là tiền hàng, đã trừ giảm giá. Tên gọi khác: doanh số, tiền bán hàng.\n"
"Từ đó, ai hỏi doanh số, trợ lý cũng đọc đúng dòng đó để tính.\n"
"Không biết bắt đầu từ đâu, thì có bài phỏng vấn ba vòng. Nó hỏi, bạn trả lời, người phụ trách duyệt rồi mới áp dụng. Còn nghĩa đúng, thì vẫn phải từ người trong công ty."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"rev_amt": "rép am",
"data catalog": "đây-tờ ca-ta-lóc",
"bus factor": "bớt phác-tờ",
"sheet": "sít"
}
