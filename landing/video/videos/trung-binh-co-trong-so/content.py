# Canonical voiceover per beat — video bản dài (blog kt-032 "Trung bình có trọng số").
# Nguồn: landing/src/content/blog/trung-binh-co-trong-so.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Sao: (4,8 x 500 + 3 x 20) / 520 = 2.460 / 520 = 4,73. Giá vốn: (1.000 x 60 + 100 x 50 + 100 x 40) / 1.200 = 57,5 nghìn; bán 55 lỗ 2,5 nghìn x 1.200 = 3 triệu. Số minh hoạ.
# Ví dụ hai kênh quảng cáo đã dùng trong phan-tram-vs-diem-phan-tram, nên video này đi bằng sao đánh giá và giá vốn.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn có hai quán. Quán cũ bốn phẩy tám sao. Quán mới ba sao. Trung bình hai quán là mấy sao?\n"
"Bấm máy: ba phẩy chín. Ủa, sao tệ dữ vậy.\n"
"Khoan. Quán cũ có năm trăm lượt chấm. Quán mới có hai mươi.\n"
"[confident] Số đúng là bốn phẩy bảy ba. Máy tính không sai. Sai ở chỗ coi hai mươi người, nặng bằng năm trăm người.",

"01":
"Tưởng tượng một cây thước dài, chia vạch theo số sao. Ở vạch bốn phẩy tám, đặt một bao năm trăm ký. Ở vạch ba, đặt một bao hai mươi ký.\n"
"Giờ tìm chỗ kê, sao cho cây thước nằm ngang. Kê ngay chính giữa, nó đổ liền về bên nặng.\n"
"Phải nhích tới sát bao lớn, nó mới chịu đứng yên. Vạch bốn phẩy bảy ba.\n"
"Đó là trung bình có trọng số. Trọng số, là mỗi bên nặng bao nhiêu.\n"
"Hai bên nặng bằng nhau, thì kê giữa là đúng. Mà ngoài đời, hiếm khi bằng.",

"02":
"Cách tính thì khỏi nhớ công thức. Nhớ một câu: về lại số gốc, cộng hết, rồi mới chia.\n"
"Quán cũ, bốn phẩy tám nhân năm trăm, được hai nghìn bốn trăm sao. Quán mới, ba nhân hai mươi, được sáu mươi sao.\n"
"Cộng sao với sao, lượt với lượt. Hai nghìn bốn trăm sáu mươi sao, chia năm trăm hai mươi lượt. Bốn phẩy bảy ba.",

"03":
"Sai điểm sao thì quê thôi. Sai chỗ này, là mất tiền thật. Giá vốn.\n"
"Bạn nhập cùng một loại ly, ba đợt. Một nghìn cái, giá sáu mươi nghìn. Một trăm cái, giá năm mươi. Một trăm cái nữa, giá bốn mươi.\n"
"Cộng ba giá chia ba, năm mươi nghìn một cái. Bán năm mươi lăm, lời năm nghìn. Ngon.\n"
"Tính lại theo số lượng. Giá vốn thật, năm mươi bảy nghìn rưỡi.\n"
"Bán năm mươi lăm, là lỗ hai nghìn rưỡi một cái. Bán hết một nghìn hai trăm cái, lỗ ba triệu. Mà trong sổ, vẫn ghi là lời.",

"04":
"Khi nào phải nghi? Khi bạn sắp lấy trung bình, của mấy con số vốn đã là trung bình, hay đã là phần trăm.\n"
"Điểm sao từng quán. Tỷ lệ chốt từng kênh. Giá trị đơn từng tháng. Trước khi chia, hỏi: mấy nhóm này có bằng cỡ không?\n"
"Nhưng cũng có lúc cân đều mới đúng ý. Muốn biết các quán của mình làm có đều tay không, thì mỗi quán một phiếu. Khác câu hỏi, khác cách cân. Miễn là nói rõ.\n"
"Và nhớ, bốn phẩy bảy ba nghe đẹp, vẫn đang giấu một quán ba sao. Gộp xong, nhìn lại từng quán.",

"05":
"[warm] Lần tới thấy ai cộng hai số rồi chia hai, hỏi nhẹ một câu: hai bên có nặng bằng nhau không?\n"
"Còn tối nay, lôi bảng giá vốn ra tính lại trước. Chỗ đó đau nhất.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: metric dạng tỷ lệ khai bằng phép chia tổng/tổng (vi/studio/metrics.md); tỷ lệ và AVG luôn tính trên dữ liệu thô đã lọc, tránh trung bình của trung bình
# (vi/deep-dives/three-layer-architecture.md, mục 3 Non-additive Metrics).
BEATS["04b"] = (
"[warm] Trong Semanio, điểm sao được khai là một phép chia: tổng số sao, chia tổng lượt chấm.\n"
"Xem từng quán, nó chia cho từng quán. Gộp lại, nó cộng từ đầu rồi mới chia. Không lấy trung bình của hai số có sẵn.\n"
"Lọc theo tháng cũng vậy. Lọc dữ liệu gốc trước, tính sau.\n"
"Nhưng bảng gốc phải có số lượt. Nếu chỉ có một cột điểm trung bình, thì không ai cân giùm bạn được."
)

PRON = {
"Semanio": "Xê-ma-ni-ô"
}
