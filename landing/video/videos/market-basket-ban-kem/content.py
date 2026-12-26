# Canonical voiceover per beat — video bản dài (blog pt-011 "Market Basket").
# Nguồn: landing/src/content/blog/market-basket-ban-kem.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ khớp nhau: 1.000 đơn; 200 có kem chống nắng; 125 có tẩy trang; 80 có cả hai -> 8%, 40%, 40/12,5 = 3,2 lần.
# Túi nilon: 95% mọi đơn, 95% đơn mì gói -> 1,0 lần (blog ghi 70% và support 22%, tức túi chỉ có trong ~31% đơn, không khớp "gần như mọi đơn").
# Bỉm -> sữa: 62% so với 48% mọi đơn = 1,3 lần.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn vừa bỏ bịch bỉm vào giỏ. Màn hình hiện lên: mua thêm sữa bột nhé?\n"
"Bạn nghĩ: thì tôi đang định mua mà. Tắt.\n"
"Lần sau, mua kem chống nắng. Hiện lên: có cần tẩy trang không? Ừ đúng, suýt quên.\n"
"[confident] Cùng là gợi ý mua kèm. Một cái làm phiền, một cái được việc. Khác nhau ở đâu?",

"01":
"Câu trả lời nằm trong đống hoá đơn cũ. Lấy một nghìn đơn ra đếm.\n"
"Hai trăm đơn có kem chống nắng. Trong đó, tám mươi đơn có cả tẩy trang.\n"
"Tám mươi trên một nghìn, là tám phần trăm. Đủ nhiều để quan tâm.\n"
"Tám mươi trên hai trăm, là bốn mươi phần trăm. Cứ mười người mua kem, có bốn người lấy thêm tẩy trang.\n"
"Nghe hay rồi. Nhưng khoan làm combo vội.",

"02":
"Vì có một món còn cao hơn nhiều. Túi nilon.\n"
"Người mua mì gói, chín mươi lăm phần trăm có lấy túi nilon. Vậy làm combo mì với túi hả?\n"
"Không. Vì ai mua gì cũng lấy túi. Tính trên mọi đơn, cũng chín mươi lăm phần trăm.\n"
"Con số cao, chỉ vì món đó ai cũng mua. Chứ không phải vì hai món hợp nhau.",

"03":
"Nên phải so thêm một bước. So với lúc bình thường.\n"
"Trong mọi đơn, chỉ mười hai phẩy năm phần trăm có tẩy trang. Trong đơn có kem chống nắng, bốn mươi.\n"
"Bốn mươi chia mười hai phẩy năm, là gấp ba phẩy hai lần. Con số này gọi là lift.\n"
"Bằng một, là chẳng liên quan. Túi nilon đứng ngay đó.\n"
"Lớn hơn một nhiều, là hai món thật sự kéo nhau. Nhỏ hơn một, là có món này thì thôi món kia.",

"04":
"Vậy bỉm với sữa thì sao? Lift một phẩy ba. Có kéo nhau chút đỉnh.\n"
"Nhưng ba mẹ đằng nào cũng mua sữa. Nhắc thì cũng vậy. Gợi ý đáng tiền, là món khách suýt quên.\n"
"Muốn biết chắc, thì thử: nửa khách thấy gợi ý, nửa không. Xem giỏ có to lên thật không.\n"
"Có cặp tốt rồi, cũng đừng chỉ nghĩ tới combo giảm giá. Đặt hai món cạnh nhau trên kệ, khách tự lấy, khỏi tốn đồng nào.\n"
"Và coi chừng cặp chỉ có ba bốn đơn. Lift cao mấy, cũng có thể là tình cờ.",

"05":
"[warm] Tối nay lấy món bán chạy nhất của shop, hỏi một câu: người mua nó, hay mua thêm gì hơn người khác?\n"
"Hơn người khác. Ba chữ đó là cả bài hôm nay.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Docs vi/ KHÔNG có kỹ năng market basket riêng (vi/ai-chat/skills-overview.md liệt kê đủ lệnh), nên video nói đúng cách làm được:
# hỏi hai câu đếm bằng tiếng Việt trên bảng chi tiết đơn, rồi so. Blog viết "tự hiểu là Market Basket, tự lọc cặp giả": chưa có docs chống lưng.
BEATS["04b"] = (
"[warm] Với Semanio, bạn làm chuyện này bằng hai câu hỏi. Dữ liệu cần có, là bảng chi tiết: mỗi đơn gồm những món nào.\n"
"Câu một: trong các đơn có kem chống nắng, bao nhiêu phần trăm có tẩy trang?\n"
"Câu hai: trong tất cả các đơn thì bao nhiêu? Hai số đặt cạnh nhau, là thấy liền.\n"
"Rồi hỏi tiếp cho món khác. Mỗi con số đều xem lại được câu truy vấn phía sau. Còn bày kệ thế nào, bạn rành hơn nó nhiều."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"combo": "com-bô",
"lift": "líp",
}
