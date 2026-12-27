# Canonical voiceover per beat — video bản dài (blog kt-029 "Phân vị P50/P90/P99").
# Nguồn: landing/src/content/blog/phan-vi-percentile.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# 1.000 đơn minh hoạ (100 chấm, mỗi chấm 10 đơn): trung bình 30, P50 25, P90 55, P99 105. Mười người: 9 x 20 + 120 = 300, chia 10 = 30.
# Blog mô tả '10 khách thì 1 người đợi gần 2 tiếng' lệch với chính P90 = 55 phút của bài, video dùng P90 = 55.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Đơn bún bò trễ gần hai tiếng. Chủ quán nhắn xin lỗi. Khách nhắn lại: dạ, không sao đâu ạ.\n"
"Chủ quán thở phào. Mở app lên. Một sao.\n"
"Tháng đó dính sáu cái như vậy. Quán coi lại sổ, giao trung bình ba mươi phút. Không ai tính sai.\n"
"[confident] Vậy mấy người đợi hai tiếng, họ nằm ở đâu trong con số ba mươi?",

"01":
"Lấy một nghìn đơn, xếp thành một hàng. Nhanh đứng trước, chậm đứng sau. Khỏi chen, ở đây không có người quen.\n"
"Người đứng chính giữa, hai mươi lăm phút. Bún còn nóng. Cái đó gọi là P50, hay trung vị.\n"
"Đi tiếp tới người thứ chín trăm. Năm mươi lăm phút. Đó là P90. Nghĩa là cứ mười người, có một người đợi từ năm mươi lăm phút trở lên.\n"
"Tới người thứ chín trăm chín mươi. Một trăm lẻ năm phút. Đó là P99. Bún nở gấp đôi, coi như được thêm phần.\n"
"Không cộng, không chia. Xếp hàng, rồi chỉ tay. Cái đó gọi là phân vị.",

"02":
"Vậy sao trung bình không thấy họ? Vì nó hoà tan.\n"
"Lấy mười người. Chín người đợi hai mươi phút. Một người đợi hai tiếng. Cộng lại chia mười, ra đúng ba mươi. Mà có ai đợi ba mươi phút đâu.\n"
"Giống bữa có ông tỷ phú ghé quán trà đá. Tính trung bình, cả bàn đều là tỷ phú. Có đứa gọi sếp xin nghỉ luôn. Ổng uống xong, ổng về. Dạ sếp, em giỡn á.\n"
"Người đợi hai tiếng, đổ vô nồi chung là tan mất. Còn cái một sao của họ, thì không tan.",

"03":
"Thử ba chỗ, trung bình đều ba mươi phút. Giao đồ ăn. Chờ bàn tối thứ bảy. Trả lời tin nhắn.\n"
"Giờ nhìn P90. Giao đồ ăn, năm mươi lăm phút. Chờ bàn, bảy mươi lăm phút. Trả lời tin nhắn, bốn tiếng.\n"
"Khách hỏi: còn hàng không shop? Bốn tiếng sau, shop đáp: dạ còn. Hàng thì còn. Khách thì hết.\n"
"Nhìn trung bình, ba chỗ y như nhau. Nhìn P90, biết ngay chữa chỗ nào trước.\n"
"Bởi vậy cam kết giao hàng đàng hoàng, ít ai ghi trung bình hai ngày. Người ta ghi: chín mươi lăm phần trăm đơn, tới trong hai ngày.",

"04":
"Tự tính thì dễ. Trong bảng tính có sẵn hàm PERCENTILE. Chọn cột, gõ không phẩy chín, ra P90.\n"
"Nhớ ba điều. Một, ít đơn quá thì đừng xem P99. Có năm mươi đơn, thì P99 gần như chỉ là một người xui nhất. Shipper bể bánh một bữa, là số nhảy.\n"
"Hai, đặt P90 cạnh P50. Cách nhau càng xa, khách càng hên xui. Đặt tô bún, mà hồi hộp như dò vé số.\n"
"Ba, tách theo giờ. Đơn chậm ít khi rải đều. Nó hay dồn vô một khúc, như giờ cơm trưa.",

"05":
"[warm] Trung bình kể chuyện cả đám đông. Phân vị kể chuyện người đứng cuối hàng.\n"
"Tối nay xếp hàng thử đi. Trong một trăm khách, người thứ chín mươi đang đợi bao lâu?\n"
"Còn khách nói không sao, thì khoan mừng. Mở app, đếm coi mấy sao.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: hỏi tiếng Việt -> bảng + View SQL (vi/ai-chat/README.md); đường tham chiếu Average, Median (vi/dashboards/charts.md). Docs không có biểu đồ box plot, nên video không nhắc.
BEATS["04b"] = (
"[warm] Trong Semanio, hỏi thẳng phần đuôi luôn: thời gian giao tháng này, cho tôi trung bình, P50, P90.\n"
"Ba số đứng cạnh nhau. Bấm xem câu SQL, để biết nó xếp hàng trên những đơn nào.\n"
"Trên biểu đồ, bật thêm đường trung bình với đường trung vị. Hai đường cách xa nhau, là có đuôi.\n"
"Còn nếu dữ liệu chỉ ghi giờ đặt, mà không ghi giờ giao tới, thì chịu. Ghi lại đã, rồi hãy hỏi."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"SQL": "ét quy eo",
"P50": "pê năm mươi",
"P90": "pê chín mươi",
"P99": "pê chín chín",
"PERCENTILE": "pơ-xen-tai"
}
