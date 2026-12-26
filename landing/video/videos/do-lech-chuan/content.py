# Canonical voiceover per beat — video bản dài (blog kt-028 "Độ lệch chuẩn").
# Nguồn: landing/src/content/blog/do-lech-chuan.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ, đã tính lại. Quán A: 4,8 5,1 4,9 5,2 5,0 5,3 4,7 -> TB 5,0, độ lệch chuẩn 0,2.
# Quán B: 9 1,5 6 2 7,5 4 5 -> TB 5,0, độ lệch chuẩn 2,55 (blog dùng dãy khác và ghi hai số khác nhau 2,4 / 3,1).
# Outlier: 99 đơn quanh 5 phút (lệch 1 phút) + 1 đơn 180 phút -> độ lệch chuẩn khoảng 17 phút.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Hai quán cà phê, cùng một con phố. Cuối tháng, cả hai đều báo: trung bình mỗi ngày năm triệu.\n"
"Trên giấy, hai quán y như nhau.\n"
"Nhưng chủ quán A thì ngủ ngon. Chủ quán B thì đêm nào cũng thức tính tiền.\n"
"[confident] Cùng năm triệu. Sao người ngủ được, người không?",

"01":
"Mở sổ từng ngày ra thì thấy.\n"
"Quán A, bốn triệu tám, năm triệu mốt, bốn triệu chín. Ngày nào cũng loanh quanh năm triệu.\n"
"Quán B, nay chín triệu, mai triệu rưỡi, mốt sáu triệu, rồi lại hai triệu.\n"
"Cộng lại chia bảy, cả hai ra năm triệu. Con số trung bình đã san phẳng hết mấy cú nhảy đó.\n"
"Nó chỉ nói cái tâm ở đâu. Nó không nói, mọi ngày văng xa cái tâm đó cỡ nào.",

"02":
"Muốn biết văng xa cỡ nào, thì đo.\n"
"Mỗi ngày, xem nó cách năm triệu bao nhiêu. Ngày chín triệu, cách bốn. Ngày triệu rưỡi, cách ba rưỡi.\n"
"Rồi gom mấy khoảng cách đó lại thành một con số. Đó là độ lệch chuẩn.\n"
"Công thức có bình phương rồi lấy căn, để ngày cao không bù trừ cho ngày thấp. Máy tính làm hết, bạn chỉ cần đọc.\n"
"Quán A, hai trăm nghìn. Quán B, hơn hai triệu rưỡi. Gấp hơn mười lần.",

"03":
"Con số đó dùng để làm gì? Để biết phải chừa bao nhiêu.\n"
"Quán A nhập sữa cho năm triệu tiền hàng, ngày nào cũng vừa.\n"
"Quán B cũng nhập cho năm triệu. Ngày chín triệu thì hết sữa giữa buổi. Ngày triệu rưỡi thì đổ bỏ.\n"
"Nên quán B phải để dành nhiều tiền mặt hơn, và gọi người làm theo ca, thay vì thuê cố định.\n"
"Giao hàng cũng vậy. Trung bình ba mươi phút, lệch ba phút, khách yên tâm. Trung bình ba mươi phút, lệch mười lăm phút, khách đứng ngóng.",

"04":
"Nhưng coi chừng, con số này cũng bị kéo.\n"
"Một trăm đơn giao. Chín mươi chín đơn khoảng năm phút. Một đơn ba tiếng, vì tài xế lạc đường.\n"
"Độ lệch chuẩn từ một phút, nhảy vọt lên mười bảy phút. Nhìn vào tưởng cả shop loạn hết. Thật ra chỉ có một đơn.\n"
"Nên trước khi tin nó, vẽ từng ngày, từng đơn ra nhìn một cái đã.\n"
"Và lệch nhiều không phải lúc nào cũng xấu. Quán bán theo mùa lễ hội, lên xuống là chuyện thường. Quan trọng là biết trước.",

"05":
"[warm] Lần tới ai đưa bạn một con số trung bình, hỏi thêm đúng một câu: nó xê dịch cỡ nào?\n"
"Một câu đó, phân biệt được quán ngủ ngon với quán mất ngủ.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Hỏi tiếng Việt -> SQL (vi/ai-chat/README.md, View SQL); biểu đồ đường có Reference Lines mục tiêu / trung bình (vi/dashboards/charts.md).
# Docs không có histogram, nên video không nhắc "vẽ phân phối" như blog.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn hỏi luôn cả hai trong một câu: doanh thu trung bình mỗi ngày của từng quán, kèm độ lệch chuẩn.\n"
"Ra một bảng nhỏ. Nhìn là biết quán nào êm, quán nào xóc.\n"
"Rồi hỏi tiếp: vẽ doanh thu từng ngày. Kẻ thêm một đường trung bình lên biểu đồ, là thấy ngày nào văng xa.\n"
"Vì sao hôm đó văng, có khi chỉ người đứng quầy mới biết. Con số chỉ đường, còn hỏi thăm là việc của mình."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
}
