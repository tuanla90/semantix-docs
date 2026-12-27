# Canonical voiceover per beat — video bản dài (blog pt-013 "Giỏ hàng bỏ quên").
# Nguồn: landing/src/content/blog/gio-hang-bo-quen.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ: 10.000 -> 6.000 -> 4.000 -> 1.800 -> 1.500 (phễu trong blog); giữ lại 60 / 67 / 45 / 83%.
# Tách máy (minh hoạ, cộng lại khớp): điện thoại 7.000 4.000 2.520 1.000 820; máy tính 3.000 2.000 1.480 800 680.
# Không dùng "68-70% toàn cầu" vì blog không ghi nguồn.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Hai người khách vào shop online của bạn.\n"
"Người thứ nhất lướt vài tấm hình, rồi thoát.\n"
"Người thứ hai chọn hàng, bỏ vào giỏ, gõ cả địa chỉ. Còn ghi chú: nhà có chó dữ. Rồi cũng biến mất, ngay trước nút thanh toán.\n"
"[confident] Bạn tiếc ai hơn? Ai cũng nói người thứ hai. Vậy sao tiền quảng cáo, toàn đổ đi tìm người thứ nhất?",

"01":
"Khách bỏ giỏ là người gần mua nhất. Họ biết shop, thích món đó, định rút ví rồi. Chỉ vấp một hòn đá ở phút chót.\n"
"Muốn biết hòn đá nằm đâu, đếm từng bước.\n"
"Mười nghìn người bỏ hàng vào giỏ. Sáu nghìn người mở trang thanh toán. Bốn nghìn người gõ địa chỉ.\n"
"Phí ship hiện ra. Còn một nghìn tám. Cuối cùng, một nghìn rưỡi đơn.\n"
"Mấy bước kia, cứ mười người thì sáu tới tám người đi tiếp. Riêng chỗ phí ship, chưa tới năm. Hòn đá nằm ở đó.",

"02":
"Mỗi chỗ rớt là một bệnh khác, thuốc cũng khác.\n"
"Rớt lúc thấy phí ship? Cho thấy phí sớm hơn, ngay ở trang sản phẩm.\n"
"Rớt ở màn bắt đăng ký tài khoản? Mua cái ốp lưng, mà bắt khai như làm căn cước. Cho người ta mua luôn, đăng ký sau.\n"
"Rớt ở chỗ chọn cách trả tiền? Coi lại có thiếu trả khi nhận hàng, hay quét mã không.\n"
"Còn rớt sạch, đột ngột, ở đúng một ô? Lấy điện thoại ra bấm thử đi. Khả năng cao là cái nút hư. Hư từ tuần trước.",

"03":
"Nhiều shop chọn cách nhanh hơn. Ai bỏ giỏ, gửi mã giảm mười phần trăm.\n"
"Tuần đầu, đơn tăng thật. Vài tuần sau, người bỏ giỏ nhiều hơn trước.\n"
"Vì khách học rất lẹ. Bỏ vào giỏ, thoát ra, chờ chút là có mã. Ai mua thẳng mới là người mua hớ.\n"
"Bạn không cứu giỏ hàng nữa. Bạn đang dạy khách bỏ giỏ. Có mã thì quay lại, hết mã thì chia tay. Shop than: quen nhau kiểu lò vi sóng vầy hoài sao.\n"
"Người ta vấp phí ship, thì dẹp hòn đá đó. Đừng ném tiền vào chỗ không đau.",

"04":
"Mà không phải giỏ nào bỏ cũng là mất. Có người xài giỏ như quyển sổ ghi nhớ. Để đó, mai mốt lãnh lương quay lại.\n"
"Mấy người này nhắc nhẹ một câu là đủ. Giỏ hàng của bạn vẫn còn đây.\n"
"Nhắc xong, đo cho đúng. Một trăm người được nhắc, mười hai người quay lại mua.\n"
"Khoan nhận công. Để riêng một trăm người không nhắc gì hết. Tám người cũng tự quay lại. Bạn marketing lẳng lặng sửa slide.\n"
"Vậy tin nhắn đó mang về bốn đơn, không phải mười hai.",

"05":
"[warm] Trước khi trả tiền tìm khách lạ, nhìn lại mấy cái giỏ đang nằm trước cửa.\n"
"Họ vấp ở bước nào? Dẹp hòn đá đó trước.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. vi/ai-chat/funnel.md: phễu theo bước, % rớt từng bước, tách mobile/desktop; cần bảng sự kiện (event_name, event_time).
# vi/free-trial/04-upgrade.md: Funnel từ gói SME Growth.
BEATS["04b"] = (
"[warm] Trong Semanio, cái này gọi là phân tích phễu, có từ gói SME Growth.\n"
"Bạn hỏi: khách rớt nhiều nhất ở bước nào, tách điện thoại với máy tính.\n"
"Nó đếm từng bước, rồi chỉ chỗ rớt. Ở đây, khách dùng điện thoại vấp phí ship nặng hơn.\n"
"Có một điều kiện: web của bạn phải ghi lại từng bước khách đi. Chỉ có danh sách đơn thì chưa đủ, vì người bỏ giỏ đâu có nằm trong đó."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"SME Growth": "ét em i gờ-râu",
"ship": "síp",
"online": "on-lai",
}
