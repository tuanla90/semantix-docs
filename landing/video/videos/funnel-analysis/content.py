# Canonical voiceover per beat — video bản dài (blog pt-006 "Funnel Analysis").
# Nguồn: landing/src/content/blog/funnel-analysis.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Tình huống và mọi con số là minh hoạ.
# Khớp số: 82.000 xem → 36.000 giỏ (44%) → 12.000 tới bước trả tiền (33%) → 9.000 mua (75%).
#   Đẩy bước đầu 44→48%: ≈9.800 đơn (+9%). Vá bước rò 33→50%: 13.500 đơn (+50%).
# Khác blog: (1) shop bán trên website riêng, vì trên Shopee shop không sửa được bước nhập địa chỉ;
#   (2) gọi 67% là bất thường vì so với chính mình ba tháng trước (48%), không so benchmark ngành 68–70%.
#   (3) địa chỉ là tỉnh / xã / số nhà: cấp huyện đã bỏ từ 7/2025, blog còn ghi tỉnh/huyện/xã.
# Phễu con (nghìn): giỏ 36 → mở trang đặt hàng 33 → xong địa chỉ 18 → chọn vận chuyển 14,5 → trả tiền 12.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Một shop thời trang bán trên website riêng, tháng rồi tăng gấp đôi tiền quảng cáo.\n"
"Lượt xem sản phẩm từ bốn mươi nghìn lên tám mươi hai nghìn. Vui được vài hôm, tới khi nhìn doanh thu: gần như đứng im.\n"
"Phản xạ đầu tiên: quảng cáo dở, đổi agency thôi.\n"
"[confident] Khoan đã. Bạn đang bơm nước vào một cái xô thủng. Bơm càng mạnh, nước chảy ra càng nhiều.",

"01":
"Muốn thấy lỗ thủng, phải vẽ cái phễu.\n"
"Khách đi qua bốn bước: xem sản phẩm, thêm vào giỏ, tới bước trả tiền, rồi mua xong. Bước sau luôn ít người hơn bước trước. Chuyện đó bình thường.\n"
"Shop này có tám mươi hai nghìn lượt xem, ba mươi sáu nghìn vào giỏ, mười hai nghìn tới bước trả tiền, chín nghìn mua.\n"
"Nhiều người nhìn con số cuối rồi hoảng: có chín nghìn thôi à? Nhưng cái cần nhìn không phải độ cao từng tầng, mà là tỷ lệ giữa hai tầng.",

"02":
"Từ xem sang giỏ giữ được bốn mươi bốn phần trăm. Từ giỏ sang trả tiền chỉ giữ ba mươi ba. Từ trả tiền sang mua giữ bảy mươi lăm.\n"
"Mất hơn nửa ngay bước đầu thì chưa đáng lo. Phần lớn người ta chỉ lướt xem.\n"
"Còn người đã bỏ hàng vào giỏ là người có ý định mua. Mất hai phần ba số đó, mới là chảy máu.\n"
"Muốn chắc là bất thường, phải có cái để so. Ba tháng trước, bước này chỉ rớt bốn mươi tám phần trăm. Giờ rớt sáu mươi bảy. Vậy là có thứ gì đó vừa hỏng.",

"03":
"Giờ tới chỗ nhiều shop đốt tiền oan: đi vá nhầm chỗ.\n"
"Cách một, dồn sức vào bước đầu. Đổi ảnh, viết lại mô tả, kéo từ bốn mươi bốn lên bốn mươi tám phần trăm. Số đơn từ chín nghìn lên khoảng chín nghìn tám.\n"
"Cách hai, vá đúng bước đang rò. Kéo từ ba mươi ba lên năm mươi phần trăm. Số đơn lên mười ba nghìn rưỡi.\n"
"Cùng một công sức, một bên thêm chín phần trăm, một bên thêm năm mươi. Mái đang dột thì đừng đi sơn lại tường.",

"04":
"Biết tầng nào rò rồi, phóng to tầng đó ra.\n"
"Giữa giỏ hàng và lúc trả tiền còn mấy bước con: mở trang đặt hàng, nhập địa chỉ, chọn vận chuyển, rồi mới trả tiền.\n"
"Shop này rơi nhiều nhất ở ô nhập địa chỉ. Bắt gõ tay từng chữ tỉnh, xã, số nhà trên điện thoại.\n"
"Giờ thì không còn là câu than khách không mua. Nó là một việc cụ thể: cho chọn sẵn địa chỉ, khỏi gõ.\n"
"Hai chỗ rò hay gặp nữa: phí ship hiện ra phút chót, và bắt đăng ký tài khoản mới cho mua.",

"05":
"[warm] Phễu nào cũng rò. Chặn hết là chuyện không tưởng.\n"
"Chỉ cần hỏi: chỗ nào đang rò nặng nhất, và vá nó trước. Rồi hãy bơm thêm nước.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/ai-chat/funnel.md (cấu hình Funnel: Entity, Event Column, Steps, Conversion Window; kết quả có
# Conversion Rate / Drop-off từng bước) và vi/free-trial/04-upgrade.md (Cohort, RFM, Funnel có từ gói SME Growth).
BEATS["04b"] = (
"[warm] Ở Semanio, bạn khai báo các bước của phễu một lần: bước nào trước, bước nào sau, tính trong bao nhiêu ngày.\n"
"Rồi hỏi: vẽ phễu tháng này, bước nào rớt nhiều nhất, so điện thoại với máy tính.\n"
"Phễu hiện ra kèm tỷ lệ từng bước. Nếu điện thoại rớt nặng mà máy tính thì không, bạn biết luôn phải mở điện thoại lên mà thử.\n"
"Máy chỉ ra chỗ rò. Vì sao rò và vá thế nào, vẫn cần bạn tự tay đi thử một vòng."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"agency": "ê-giần-xi",
"website": "oép-sai",
"shop": "sóp",
"ship": "síp",
}
