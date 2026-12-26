# Canonical voiceover per beat — video bản dài (blog kt-030 "Đọc hình dạng phân phối").
# Nguồn: landing/src/content/blog/doc-hinh-dang-phan-phoi.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Mỗi quán 40 đơn, tổng đúng 10.000 nghìn nên trung bình đúng 250 nghìn; số ô gạch nằm trong LongHinhDang.tsx. Quán hai trung vị 200. Quán ba: 39 đơn quanh trăm nghìn + 1 đơn 6.850 nghìn; bỏ đơn đó còn 80,8 nghìn.
# Blog viết quán ba 'một khách sỉ chục triệu, cả ngàn khách 80k' thì trung bình chỉ khoảng 90k, không ra 250k, nên video dựng lại số.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bốn quán gửi báo cáo về. Quán nào cũng ghi: đơn trung bình, hai trăm năm mươi nghìn.\n"
"Vậy khách bốn quán y như nhau. Nhập hàng giống nhau cho lẹ.\n"
"Một tháng sau, có quán bán hết. Có quán, hàng còn nguyên.\n"
"[confident] Con số không sai. Nó chỉ giấu mất một thứ. Cái dáng.",

"01":
"Muốn thấy cái dáng, làm như xếp gạch. Mỗi đơn là một viên.\n"
"Dưới đất, kẻ ô theo giá. Ô năm mươi nghìn, ô một trăm, ô một trăm rưỡi.\n"
"Đơn giá nào, thả vô ô đó. Thả hết bốn mươi đơn, là hiện ra cái dáng.\n"
"Dân nghề gọi là histogram. Nhìn một cái biết liền: khách tụ ở đâu, ai đứng lạc loài.",

"02":
"Quán một. Giống cái chuông. Dồn ở giữa, thưa dần hai bên. Ở đây, hai trăm rưỡi là thật. Cứ theo đó mà nhập.\n"
"Quán hai. Bị lệch. Phần đông mua từ một trăm rưỡi tới hai trăm. Vài đơn to, kéo cái đuôi qua bên phải.\n"
"Người đứng giữa hàng, chỉ mua hai trăm. Nhập theo hai trăm rưỡi, là với hơi cao.",

"03":
"Quán ba. Ba mươi chín đơn, dồn quanh một trăm nghìn. Còn viên cuối đâu?\n"
"Nó nằm tuốt ngoài kia. Gần bảy triệu. Bỏ đúng một đơn đó ra, trung bình rớt còn tám mươi mốt nghìn.\n"
"Quán bốn. Hai cái bướu. Một bướu quanh một trăm. Một bướu quanh sáu trăm.\n"
"Còn hai trăm rưỡi? Rơi đúng chỗ trống. Không một ai mua giá đó.\n"
"Hai bướu, thường là hai nhóm khách bị trộn chung. Khách lẻ, và khách sỉ.",

"04":
"Thấy dáng rồi thì làm gì? Dễ thôi.\n"
"Cái chuông, xài trung bình. Bị lệch, xài trung vị.\n"
"Đuôi dài, tách mấy đơn khổng lồ ra, chăm riêng. Hai bướu, thì tách hai nhóm, tính riêng từng nhóm.\n"
"Nhớ một chuyện. Kẻ ô rộng quá, hai bướu dính lại thành một cục. Kẻ hẹp quá, thì lởm chởm, chẳng ra dáng gì.\n"
"Nên thử vài cỡ ô. Cái bướu thật, thì đổi cỡ vẫn còn.",

"05":
"[warm] Trung bình giống như tả một người bằng đúng cân nặng. Sáu mươi ký. Rồi sao, cao hay thấp?\n"
"Lần tới cầm một con số trung bình, nói một câu thôi: cho tôi xem cái dáng.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: hỏi tiếng Việt ra bảng + biểu đồ cột; đường tham chiếu đặt được trên trục X, có Average, Median (vi/dashboards/charts.md mục 13).
# Docs không có loại biểu đồ histogram riêng, nên video nói là đếm đơn theo khoảng giá rồi vẽ cột.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn hỏi: đếm số đơn tháng này, theo từng khoảng năm mươi nghìn, vẽ cột.\n"
"Cái dáng hiện ra. Kẻ thêm một đường ở mức trung bình, để coi nó có rơi vô chỗ trống không.\n"
"Thấy hai bướu, hỏi tiếp: tách khách lẻ, khách sỉ. Mỗi nhóm một màu.\n"
"Nhưng muốn tách được, thì lúc bán phải có ghi ai lẻ, ai sỉ. Máy không đoán giùm chỗ đó."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"histogram": "hít-tô-gram"
}
