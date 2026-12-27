# Canonical voiceover per beat — video bản dài (blog pt-035 "Dự báo (Phần 2): mùa vụ & Tết").
# Nguồn: landing/src/content/blog/mua-vu-tet-seasonality.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ (triệu), năm ngoái: 130 260 60 70 70 65 65 85 95 80 100 120 = 1.200, tháng trung bình 100. Hệ số tháng 2 = 2,6; tháng 3 = 0,6. Năm nay tháng 3 bán 66 -> nền 110; 110 x 2,6 = 286.
# Tết thật: 29/1/2025 và 17/2/2026.
# So cùng kỳ đã có ở doc-tang-truong-mom-yoy và time-series-forecast, nên video này đi vào hệ số mùa.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Shop bánh mứt. Tháng Tết bán hai trăm sáu mươi triệu. Ham quá, tháng sau nhập y vậy.\n"
"Bán được có sáu mươi. Ôm nguyên kho. Cả nhà ăn mứt tới tháng Tư.\n"
"Sợ rồi. Tết năm sau nhập dè dặt. Chưa tới giao thừa, kệ đã trống trơn. Chủ shop nhìn kệ: ước gì trùng sinh.\n"
"[confident] Vừa ôm hàng, vừa cháy hàng. Lỗi tại ai? Tại con dốc.",

"01":
"Bán hàng giống như đạp xe. Tháng Tết là xuống dốc. Thả tay, xe cũng chạy.\n"
"Tháng ba là lên dốc. Đạp muốn xỉu, xe vẫn bò. Con nít chạy bộ qua mặt.\n"
"Đi nhanh lúc xuống dốc, đâu phải chân mình khoẻ. Đi chậm lúc lên dốc, cũng đâu phải chân yếu.\n"
"Muốn biết chân khoẻ hay yếu, phải trừ con dốc ra. Mà con dốc, thì đo được.",

"02":
"Lấy doanh thu cả năm ngoái, một tỷ hai, chia mười hai tháng. Tháng trung bình, một trăm triệu.\n"
"Rồi lấy từng tháng, chia cho một trăm. Tháng Tết hai trăm sáu, ra hai phẩy sáu. Tháng ba sáu mươi, ra không phẩy sáu.\n"
"Đó. Gọi là hệ số mùa. Mỗi tháng một con số.\n"
"Trên một, là tháng xuống dốc. Dưới một, là tháng lên dốc.",

"03":
"Có hệ số rồi, làm được hai chuyện. Một, coi chân mình khoẻ không.\n"
"Tháng ba năm nay, bán sáu mươi sáu triệu. Nghe thảm. Tin nhắn cắt thưởng soạn xong rồi. Chia cho không phẩy sáu, ra một trăm mười.\n"
"Năm ngoái, nền là một trăm. Vậy là đang khoẻ lên. Xoá tin nhắn đi.\n"
"Hai, nhập hàng. Lấy nền một trăm mười, nhân hai phẩy sáu. Tháng Tết tới, cỡ hai trăm tám mươi sáu triệu.\n"
"Qua Tết, nhân không phẩy sáu, còn sáu mươi sáu. Nhập theo đó. Đừng nhập theo tháng vừa rồi.",

"04":
"Có ba chỗ dễ vấp. Một, Tết biết chạy. Năm hai lăm, rơi hai mươi chín tháng một. Năm hai sáu, rơi mười bảy tháng hai.\n"
"Đem hệ số tháng hai năm này, gắn qua năm kia, là trật. Nên gộp tháng một với tháng hai, thành một cụm.\n"
"Hai, một năm chưa đủ. Lỡ năm đó hên thì sao. Trúng số một lần, đâu phải là lương. Lấy hai ba năm, rồi chia đều.\n"
"Ba, hệ số không biết chuyện mới. Bạn mở thêm quán, đổi giá, thì phải tự chỉnh.",

"05":
"[warm] Đi nhanh, coi chừng đang xuống dốc. Đi chậm, có khi chỉ là đang lên dốc.\n"
"Nhìn con dốc trước, rồi hãy chấm cái chân.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: line chart Color By year = mỗi năm một đường; dùng cho mùa vụ (vi/dashboards/charts.md mục 3).
# Blog ghi 'tự hiểu Tết, tự gộp cụm tháng'; docs không ghi vậy, nên video dặn người dùng nói rõ gộp tháng nào.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn hỏi: doanh thu từng tháng, ba năm gần đây, mỗi năm một đường.\n"
"Con dốc nào năm nào cũng lặp lại, nhìn là thấy.\n"
"Rồi hỏi tiếp: mỗi tháng gấp mấy lần tháng trung bình của năm đó?\n"
"Riêng Tết, nhớ nói rõ: gộp tháng một với tháng hai. Đừng để nó đoán. Còn nhập bao nhiêu, bạn quyết."
)

PRON = {
"Semanio": "Xê-ma-ni-ô"
}
