# Canonical voiceover per beat — video bản dài (blog pt-051 "WHY analysis").
# Nguồn: landing/src/content/blog/why-analysis.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. Tháng trước 1.000 khách x 2 món x 50 nghìn = 100 triệu. Tháng này 800 khách x 2,25 món x 45 nghìn = 81 triệu.
# Bóc lần lượt khách -> món -> giá: 100 -> 80 (-20) -> 90 (+10) -> 81 (-9). Đổi thứ tự bóc thì từng phần lệch chút, tổng vẫn -19.
# Theo kênh: quầy 40 -> 42, TikTok 20 -> 20, Shopee 40 -> 19; tổng 100 -> 81.
# Blog dùng 'giá' và 'đơn trung bình' như hai yếu tố riêng (chồng lên nhau), nên video tách thành khách x món x giá. Bỏ phần 'mix' cho gọn.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Đầu tháng, sếp chỉ lên màn hình: doanh thu giảm mười chín phần trăm. Vì sao?\n"
"Cả phòng im. Rồi có người nói: dạ, chắc do thị trường. Ông ngồi kế ghé tai: dịch cabin nha, là em chưa coi số.\n"
"Sếp gật. Ghi vô biên bản. Thị trường không có mặt để cãi. Họp xong, ai về chỗ nấy.\n"
"[confident] Đổ cho thị trường, chưa chắc sai. Nhưng sáng mai vô làm, bạn sửa được cái gì?",

"01":
"Coi con số như sợi dây kéo co. Bạn chỉ thấy cái nơ ở giữa, nhích về phía thua.\n"
"Còn ai kéo xuống, ai đang kéo lên, nhìn cái nơ không ra.\n"
"Shop này tháng trước bán một trăm triệu. Tháng này, tám mươi mốt.\n"
"Doanh thu là ba thứ nhân với nhau. Số khách, mỗi người mua mấy món, mỗi món bao nhiêu tiền.\n"
"Vậy là có ba người đang nắm sợi dây.",

"02":
"Người thứ nhất, số khách. Một nghìn người, còn tám trăm. Riêng chuyện này, kéo xuống hai mươi triệu.\n"
"Người thứ hai, giá. Mỗi món năm mươi nghìn, còn bốn mươi lăm. Kéo xuống thêm chín triệu.\n"
"Khoan. Hai mươi với chín, là hai mươi chín. Sao shop chỉ mất mười chín?\n"
"Vì có người kéo ngược lên. Mỗi khách mua nhiều món hơn trước. Được mười triệu. Phe này kéo muốn trẹo lưng, mà không ai khen câu nào.\n"
"Nhìn số tổng thì không thấy tin vui này. Hoảng lên giảm giá thêm, là tiếp sức cho phe kéo xuống.",

"03":
"Mất khách nhiều nhất. Mà mất ở đâu?\n"
"Cắt con số ra theo kênh. Quầy, bốn mươi lên bốn mươi hai. TikTok, vẫn hai mươi.\n"
"Shopee, bốn mươi, còn mười chín. Cả cú giảm nằm gọn một chỗ.\n"
"Nếu do thị trường, thường chỗ nào cũng xuống một ít. Đằng này một chỗ sập, hai chỗ kia vẫn đứng. Thị trường gì mà ghét mỗi Shopee.\n"
"Từ cả công ty, giờ chỉ còn một kênh phải coi.",

"04":
"Tới đây mới hỏi vì sao. Hỏi tới luôn, như đứa cháu bốn tuổi. Vì sao khách Shopee giảm? Shop tụt hạng tìm kiếm.\n"
"Vì sao tụt hạng? Điểm đánh giá rớt. Vì sao rớt? Giao hàng trễ.\n"
"Vì sao trễ? Đầu tháng, mình đổi bên vận chuyển. Cho rẻ.\n"
"Vậy là sáng mai có việc để làm rồi.\n"
"Mà khoan kết luận. Hai chuyện xảy ra cùng lúc, mới là manh mối thôi.\n"
"Coi lại đơn trước và sau ngày đổi. Trễ từ đúng hôm đó, thì chắc tay hơn. Trễ từ trước rồi, thì tìm tiếp.",

"05":
"[warm] Lần tới số tụt, khoan đổ cho thị trường. Nó gánh nhiều tội lắm rồi.\n"
"Hỏi coi: ai đang kéo dây, và kéo ở chỗ nào?\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: đối chiếu repo semanio bf02ab6 (KHÔNG dùng docs vi/ của Semantix cũ): so kỳ trước time.compare, biểu đồ theo nhóm (packages/contracts/src/chart.ts); chỉ số công thức FORMULA (apps/api/src/ai.ts definitions).
# Tự phân rã chênh lệch đang làm, CHƯA có trên main: video không nhận là có.
BEATS["04b"] = (
"[warm] Khúc cắt theo kênh, trong Semanio thì gõ một câu: doanh thu theo kênh, tháng rồi so với tháng trước đó.\n"
"Từng kênh hiện ra, hai tháng nằm cạnh nhau. Nhìn là thấy Shopee.\n"
"Hỏi tiếp số khách, rồi giá mỗi món. Mấy chỉ số này khai một lần, cả nhà dùng chung một cách tính.\n"
"Nhưng chuyện đổi bên vận chuyển, không nằm trong bảng nào hết. Chỗ đó, vẫn phải đi hỏi người."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"Shopee": "Sóp-pi",
"TikTok": "Tíc-tóc"
}
