# Canonical voiceover per beat — video bản dài (blog pt-037 "HiPPO vs thử nghiệm").
# Nguồn: landing/src/content/blog/hippo-vs-thu-nghiem.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ, đã kiểm: mỗi bản 11.000 khách, 341 và 418 người mua = 3,1% và 3,8% (z khoảng 2,8, khó là may rủi).
# Chênh cỡ 0,7 điểm cần chừng 11.000 khách mỗi bản, nên shop 10 khách một ngày phải chờ khoảng sáu năm (blog ghi "hàng tháng").

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Họp mười lăm phút, chỉ để cãi nhau về một cái nút. Người đòi màu cam. Người đòi màu xanh.\n"
"Rồi sếp nói: cứ để cam. Tôi làm nghề mười năm, tôi biết khách thích gì. Nói xong, dựa lưng vô ghế. Bạn thực tập thì thầm: bá khí.\n"
"Cả phòng im. Xong.\n"
"[confident] Nhưng khoan. Trong phòng đó, có ai thật sự biết màu nào bán tốt hơn không? Không ai cả. Kể cả sếp.",

"01":
"Tiếng Anh có một chữ rất vui cho chuyện này: HiPPO. Nghĩa là ý kiến của người lương cao nhất.\n"
"Đọc lên thì trùng với con hà mã. To, nặng, và đã ngồi xuống thì khó ai đẩy đi. Nhất là lúc sắp xét thưởng Tết.\n"
"Không phải sếp dở. Mười năm trong nghề, nhiều khi đoán trúng thật.\n"
"Cái dở là không ai kiểm được. Trúng, thì khen sếp giỏi. Trật, thì đổ cho mùa vụ, cho đối thủ. Chẳng ai học được gì.",

"02":
"Cách gỡ bắt đầu từ một câu nói. Đừng hỏi: ai đúng? Hỏi: làm sao biết ai đúng?\n"
"Rồi thử. Chia khách làm hai nửa, chia ngẫu nhiên. Nửa này thấy nút cam, nửa kia thấy nút xanh. Còn lại y hệt nhau.\n"
"Mỗi bên mười một nghìn khách. Xanh, ba phẩy một phần trăm mua. Cam, ba phẩy tám.\n"
"Hai nửa chỉ khác nhau đúng cái nút. Nên phần chênh, là do cái nút.\n"
"Lần này sếp đúng. May quá, khỏi ai phải đi báo tin. Nhưng giờ thì cả phòng biết là đúng, chứ không phải tin là đúng.",

"03":
"Có điều, không phải shop nào cũng thử được.\n"
"Muốn thấy rõ một chênh lệch nhỏ như vậy, cần cả chục nghìn khách mỗi bên. Shop mỗi ngày mười khách, thì chờ khoảng sáu năm. Lúc đó web cũng thay ba lần rồi.\n"
"Ít khách thì đừng thử màu nút. Thử cái gì khác hẳn: đổi hẳn lời chào hàng, đổi hẳn ưu đãi. Chênh lớn thì cần ít khách hơn.\n"
"Và đừng ngó thấy một bên nhỉnh hơn sau hai ngày, là dừng. Tính trước cần bao nhiêu khách, rồi chờ cho đủ.",

"04":
"Cũng đừng đòi thử mọi thứ.\n"
"Có những cánh cửa đi hai chiều. Tiêu đề, ảnh bìa, vị trí nút. Sai thì quay lại, mất năm phút. Cái đó, thử.\n"
"Có những cánh cửa một chiều. Đổi tên thương hiệu. Đóng một chi nhánh. Xăm tên người yêu. Bước qua rồi, quay lại rất đắt.\n"
"Chỗ đó mới cần mười năm kinh nghiệm của sếp. Vẫn nhìn số, nhưng người phải quyết.",

"05":
"[warm] Tuần này họp, lúc hai bên cãi qua cãi lại, thử nói một câu: hay mình thử xem?\n"
"Không ai thua cả. Khách trả lời giùm.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Theo blog: Semanio KHÔNG chạy A/B test, chỉ giúp đọc kết quả. /compare-groups so sánh hai nhóm, /validate-analysis kiểm cỡ mẫu
# (vi/ai-chat/skills-overview.md). Không nói nó tính ý nghĩa thống kê vì docs không ghi.
BEATS["04b"] = (
"[warm] Semanio không chia khách giùm bạn. Việc cho ai thấy nút nào, là của website hay app bán hàng.\n"
"Nó giúp ở khúc sau, chỗ nhiều nơi bỏ cuộc: đọc kết quả. Nhóm nào đã được ghi vào dữ liệu, thì chỉ cần hỏi: so tỷ lệ mua của nhóm nút cam, với nhóm nút xanh.\n"
"Rồi hỏi thêm: kết quả này tin được không? Nó soát lại, xem số khách đã đủ chưa.\n"
"Hỏi mất một phút, rẻ hơn họp mười lăm phút. Còn chốt đổi hay không, vẫn là phòng họp."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"HiPPO": "híp-pô",
"website": "oép-sai",
"app": "áp",
}
