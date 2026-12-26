# Canonical voiceover per beat — video bản dài (blog pt-043 "Phân tích chuỗi thời gian").
# Nguồn: landing/src/content/blog/time-series-forecast.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ khớp nhau: tháng trước = 5,0 tỷ; tháng giáp Tết = 5,6 tỷ (+12%); giáp Tết năm ngoái = 5,49 tỷ (+2%).

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Doanh thu tháng này tăng mười hai phần trăm. Cả phòng vui, tính nhập thêm hàng, thuê thêm người.\n"
"Khoan đã. Tháng này là tháng giáp Tết.\n"
"Năm nào giáp Tết chả tăng. Rồi ra Tết lại rớt.\n"
"[confident] Vậy mười hai phần trăm đó, là mình lớn lên thật, hay chỉ là Tết về?",

"01":
"Một đường doanh thu, thật ra là ba câu chuyện chồng lên nhau.\n"
"Câu chuyện thứ nhất là xu hướng. Tính dài hơi, mình đang lớn lên hay teo lại?\n"
"Thứ hai là mùa vụ. Cái nhịp cứ tới hẹn lại lên: Tết thì tăng, cuối tuần thì đông.\n"
"Thứ ba là nhiễu. Một khách sỉ tự nhiên đặt to, hôm mưa nên vắng. Không lặp lại, cũng chẳng nói lên điều gì.\n"
"Nhìn chung một đường thì thấy lên xuống loạn xạ. Tách ra, mỗi lớp nói một chuyện.",

"02":
"Cách tách dễ nhất: đừng so với tháng trước. So với đúng tháng này năm ngoái.\n"
"Giáp Tết năm nay năm phẩy sáu tỷ. Giáp Tết năm ngoái năm phẩy bốn chín. Tăng hai phần trăm.\n"
"Mười hai với hai. Cùng một tháng, hai câu chuyện khác hẳn.\n"
"Nhớ một chỗ: Tết là lịch âm, năm rơi tháng một, năm rơi tháng hai. Nên so theo số ngày trước Tết, đừng so theo tháng dương.\n"
"Cách thứ hai, là lấy trung bình mấy tháng liền nhau, rồi trượt dần. Răng cưa phẳng bớt, xu hướng lộ ra.",

"03":
"Hiểu ba lớp rồi, mới nói tới dự báo. Nó không phải bói. Nó kéo dài xu hướng, và lặp lại nhịp mùa vụ.\n"
"Nhưng nếu ai nói: tháng sau bảy tỷ, thì hỏi lại ngay: chắc tới đâu?\n"
"Dự báo tử tế thì nói: khoảng sáu phẩy chín tới bảy phẩy sáu, nhiều khả năng quanh bảy phẩy ba.\n"
"Và cái khoảng đó càng xa thì càng loe ra. Giống dự báo bão. Ngày mai thì hẹp, năm ngày nữa thì rộng. Vẽ hẹp mãi mới là đáng ngờ.",

"04":
"Vậy có cái khoảng đó thì làm gì? Rất nhiều.\n"
"Hàng để lâu không hỏng, hết hàng là mất khách, thì nhập theo mép trên.\n"
"Hàng mau hỏng, thừa là bỏ, thì nhập theo mép dưới.\n"
"Thuê người dài hạn, thì nhìn xu hướng. Người làm thêm mùa Tết, thì nhìn mùa vụ.\n"
"Còn một cú nhảy lạ trong một ngày, thì đừng vội làm gì. Chờ xem nó có lặp lại không.",

"05":
"[warm] Lần tới thấy con số tăng, đừng mừng vội. Hỏi: trừ mùa vụ đi, còn lại bao nhiêu?\n"
"Phần còn lại mới là tin thật.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/dashboards/charts.md (Scorecard có Comparison Value / Comparison Label; biểu đồ đường) và
# vi/ai-chat/skills-overview.md (/metric-diagnostics tìm nguyên nhân chỉ số tăng giảm).
# Blog nói sản phẩm có dự báo Holt-Winters kèm dải tin cậy, nhưng docs trong vi/ KHÔNG có trang nào về dự báo, nên video chưa nhắc tới.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn hỏi như nói chuyện: doanh thu ba mươi ngày trước Tết, so với ba mươi ngày trước Tết năm ngoái.\n"
"Nó vẽ hai đường chồng lên nhau, và ghi luôn phần chênh.\n"
"Ghim lên dashboard, thì ô con số lúc nào cũng có mốc để so. Không ai nhìn mười hai phần trăm rồi mừng hụt nữa.\n"
"Thấy lệch lạ, hỏi tiếp: vì sao? Nó tách theo kênh, theo mặt hàng cho bạn xem. Còn nhập thêm hàng hay không, bạn quyết."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"dashboard": "đát-bo",
}
