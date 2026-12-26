# Canonical voiceover per beat — video bản dài (blog pt-036 "Dự báo tồn kho thực chiến").
# Nguồn: landing/src/content/blog/du-bao-ton-kho-thuc-chien.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. 6 cái/ngày x 5 ngày chờ = 30; ngày đắt nhất 9 cái, hơn 3 cái x 5 ngày = 15 phòng hờ; điểm đặt hàng 45.
# Nhập xa 20 ngày: 6 x 20 = 120. Mùa lạnh 12 cái/ngày: 12 x 5 + 15 = 75.
# Bẫy hết hàng: 20 ngày x 6 + 10 ngày x 0 = 120; 120/30 = 4 nhưng nhu cầu thật là 6 (180 cái/tháng).
# time-series-forecast đã kể xu hướng/mùa vụ/khoảng dự báo, nên video này tập trung vào điểm đặt hàng.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Tháng mười hai. Khách hỏi áo khoác, shop hết sạch.\n"
"Quay lên gác, một núi quần kaki, nằm im từ hồi hè.\n"
"Cùng một shop. Cùng một người đặt hàng. Vừa thiếu, vừa thừa.\n"
"[confident] Nghe ngược nhau, mà chung một gốc: đặt hàng theo cảm giác.",

"01":
"Chạy xe đường dài, có ai đợi tắt máy rồi mới kiếm cây xăng không?\n"
"Không. Đèn vàng sáng là mình ghé. Lúc đó, trong bình vẫn còn một ít.\n"
"Kho hàng cũng vậy. Thấy kệ trống mới đặt, là trễ rồi. Hàng còn phải đi đường.\n"
"Nên câu cần trả lời là: còn mấy cái, thì đèn phải sáng?",

"02":
"Lấy một mã áo khoác. Mỗi ngày bán sáu cái. Đặt xong, năm ngày hàng mới về.\n"
"Vậy riêng lúc chờ, đã bán hết ba mươi cái.\n"
"Mà có ngày đắt, bán tới chín. Hơn ba cái một ngày, năm ngày là mười lăm. Để dành chừng đó phòng hờ.\n"
"Ba mươi cộng mười lăm. Còn bốn mươi lăm cái, là đèn sáng. Đặt liền.\n"
"Dân kho gọi chỗ này là điểm đặt hàng.\n"
"Hàng nhập xa, hai mươi ngày mới về? Riêng lúc chờ đã một trăm hai mươi cái. Đèn phải sáng sớm hơn nhiều.",

"03":
"Chỗ dễ sai nhất, nằm ở con số sáu kia.\n"
"Tháng đó áo bán một trăm hai mươi cái. Chia ba mươi ngày, ra bốn. Khoan, mở từng ngày ra coi.\n"
"Hai mươi ngày đầu, ngày nào cũng sáu. Mười ngày cuối, số không. Không phải hết người mua. Là hết hàng.\n"
"Máy chỉ ghi số bán được. Khách hỏi mà không có để bán, nó không ghi.\n"
"Tin con số bốn, tháng sau lại đặt một trăm hai. Rồi lại hết hàng. Rồi lại thấy bán ít. Cái vòng tự quay.\n"
"Nên mấy ngày hết hàng, bỏ ra trước khi chia.",

"04":
"Con số sáu cũng không đứng yên. Vô mùa lạnh, ngày bán mười hai cái. Vẫn năm ngày chờ, đèn phải sáng từ bảy mươi lăm.\n"
"Hết mùa mà quên hạ xuống, là có thêm một núi nữa trên gác.\n"
"Shop tám trăm mã, không cần làm kỹ hết. Vài chục mã gánh phần lớn tiền, thì canh sát.\n"
"Mấy mã còn lại, một luật gọn thôi. Ví dụ, còn hai mươi thì đặt thêm năm mươi.\n"
"Còn hàng mới tinh, chưa bán ngày nào, thì khoan tính. Nhập lô nhỏ, nhìn vài tuần, rồi hẵng đặt lớn.",

"05":
"[warm] Tối nay chọn một mã bán chạy nhất. Hỏi hai câu: ngày bán mấy cái, đặt thì mấy ngày mới về?\n"
"Nhân lên, cộng chút phòng hờ. Vậy là có cái đèn đầu tiên.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: đối chiếu repo semanio bf02ab6: dự báo dựng sẵn kèm khoảng tin cậy (packages/core/src/du-bao.ts), sai số kiểm chéo MAPE 'giấu k kỳ cuối, dự báo lại rồi so' (apps/web/src/i18n/vi-du-bao.ts fc.rb.*).
# Không nhận: tự tính điểm đặt hàng, cảnh báo sắp hết hàng, tự loại ngày hết hàng (chưa có).
BEATS["04b"] = (
"[warm] Khúc đoán sắp tới bán bao nhiêu, trong Semanio thì gõ: dự báo số áo khoác bán ra, bốn tuần tới.\n"
"Nó kéo tiếp đường cũ, kèm một dải mờ. Số thật nhiều khả năng rơi trong dải đó.\n"
"Đủ lịch sử, nó còn giấu mấy tuần cuối đi, đoán lại, rồi cho bạn biết thường lệch cỡ nào.\n"
"Nhưng ngày nào hết hàng, hàng đi mấy ngày, thì bạn mới biết. Đèn sáng ở số nào, bạn là người đặt."
)

PRON = {
"Semanio": "Xê-ma-ni-ô"
}
