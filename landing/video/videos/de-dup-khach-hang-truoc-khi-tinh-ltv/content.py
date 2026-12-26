# Canonical voiceover per beat — video bản dài (blog pt-031 "Một khách, năm hồ sơ").
# Nguồn: landing/src/content/blog/de-dup-khach-hang-truoc-khi-tinh-ltv.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. Chị Lan 24 triệu / 5 hồ sơ = 4,8 triệu. Shop 3 tỷ: 1.000 hồ sơ = 3 triệu/hồ sơ; 600 người = 5 triệu/người.
# Blog ghi 11.000 hồ sơ còn 7.400 người mà LTV từ 1,2 lên 4,8 triệu: không khớp (cùng doanh thu thì chỉ lên khoảng 1,8 triệu), nên video dựng số riêng.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Cuối quý, số khách tăng từ tám trăm lên một nghìn. Cả nhà vui, tính rót thêm tiền quảng cáo.\n"
"Bạn kho buột miệng: chị Lan mua hoài mà, sao chị có tới năm tài khoản?\n"
"Gõ tên Lan. Năm hồ sơ hiện ra. Cùng một người.\n"
"[confident] Vậy một nghìn khách kia, thật ra là mấy người?",

"01":
"Hình dung cái máy đếm, đặt ngay cửa. Chị Lan vô, máy cộng một.\n"
"Chị về, đổi cái nón, quay lại. Máy lại cộng một.\n"
"Ngoài đời, cái nón là số điện thoại. Mua Shopee, dùng số của chị. TikTok, số của chồng. Ra quầy, đọc số Zalo.\n"
"Không ai gian gì hết. Chỉ là cái máy nhận người bằng cái nón.",

"02":
"Đếm dư, chưa phải chỗ đau nhất. Chị Lan chi hết hai mươi bốn triệu. Xé ra năm hồ sơ, mỗi hồ sơ chưa tới năm triệu.\n"
"Đáng lẽ là khách quý. Máy chỉ thấy năm khách thường.\n"
"Rồi tới chuyện quay lại. Tháng một chị mua Shopee. Tháng tư, TikTok. Tháng tám, ra quầy.\n"
"Khách ruột đó. Mà máy ghi: ba khách mới, mỗi người mua một lần, rồi mất.\n"
"Nhìn vô tưởng hàng mình dở. Thật ra khách có quay lại. Mình không nhận ra thôi.",

"03":
"Gộp lại, ba bước. Một, chọn thứ để nhận người. Số điện thoại trước, email sau. Đừng dùng tên. Nguyễn Văn Hùng, cả nước đếm không xuể.\n"
"Hai, viết lại cho cùng một kiểu. Có dấu cách, có cộng tám bốn, có số không ở đầu. Ba kiểu viết, một số máy.\n"
"Xong bước này, nhiều hồ sơ tự dính vô nhau. Khỏi đoán.\n"
"Ba, mấy cặp giống giống mà không chắc. Để riêng ra, cho người coi.",

"04":
"Sao không cho máy gộp luôn cho lẹ? Vì gộp nhầm, đau hơn gộp sót.\n"
"Gộp sót, số khách phồng lên chút. Mai gộp tiếp.\n"
"Gộp nhầm, là đơn của người này lẫn vô người kia. Không giữ bản gốc, thì khỏi gỡ.\n"
"Hai vợ chồng xài chung một số, gộp không? Tuỳ bạn đếm người, hay đếm nhà. Chốt một cách, rồi ghi lại.\n"
"Gộp xong, đếm lại. Một nghìn hồ sơ, còn sáu trăm người. Mỗi người chi năm triệu, không phải ba.\n"
"Quý trước cũng đếm lại y vậy. Rồi mới biết, có tăng thật không.",

"05":
"[warm] Trước khi đếm khách, hỏi một câu: mỗi dòng này, có chắc là một người không?\n"
"Đổi nón rồi, vẫn là chị Lan thôi.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: cột tính toán (vi/studio/calculated-fields.md, virtual-columns.md); metric COUNT_DISTINCT(customer_id) = số khách khác nhau (vi/studio/metrics.md).
# Blog cũng nói rõ Semanio không tự đoán hai hồ sơ khác khoá là một người.
BEATS["04b"] = (
"[warm] Trong Semanio, bạn tạo một cột: số điện thoại đã viết lại cho cùng kiểu.\n"
"Rồi khai: đếm khách, là đếm số điện thoại khác nhau trong cột đó. Khai một lần. Ai hỏi số khách, cũng ra một cách đếm.\n"
"Nó gộp đúng theo cột bạn khai. Hai số máy khác hẳn nhau, nó không tự biết là một người.\n"
"Mấy cặp đó, vẫn là một danh sách, cho người ngồi duyệt."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Shopee": "Sốp-pi",
"TikTok": "Tích-tóc",
"Zalo": "Za-lô",
"email": "i-meo"
}
