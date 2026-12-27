# Canonical voiceover per beat — video bản dài (blog hd-008 "Trình bày số cho sếp").
# Nguồn: landing/src/content/blog/trinh-bay-so-cho-sep.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Tình huống và mọi con số là minh hoạ.
# Khớp số TikTok Shop: quý trước 5.000 đơn × 400k = 2 tỷ; quý này 5.000 × 328k = 1,64 tỷ → −18%, số đơn đứng yên.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn thức tới nửa đêm. Gộp số từ ba nguồn, dựng hai mươi slide, slide nào cũng có biểu đồ chỉn chu.\n"
"Sáng họp, bạn trình một mạch hai mươi lăm phút. Sếp gật gù. Bạn tưởng sếp hiểu. Sếp đang đếm còn mấy slide. Xem hết, sếp hỏi đúng một câu: ờ, vậy nên làm gì?\n"
"Phản xạ đầu tiên: chắc mình thiếu số nào, để thêm slide.\n"
"[confident] Ngược lại. Bạn đưa sếp hai mươi mảnh ghép, rồi bắt sếp tự xếp thành tranh.",

"01":
"Có hai loại báo cáo, nhìn thì giống nhau.\n"
"Loại thứ nhất trả lời câu: tháng qua tôi bận thế nào. Đo được gì đưa hết, càng nhiều slide càng yên tâm. Tới slide mười bảy, có người mở điện thoại đặt cơm.\n"
"Loại thứ hai trả lời câu: sếp cần biết gì để quyết cho đúng.\n"
"Cách lọc rất đơn giản. Con số nào không làm thay đổi việc sếp sắp làm, thì nó không thuộc về slide đó.",

"02":
"Việc đầu tiên: mỗi slide một ý, và ý đó nằm ngay trên tiêu đề.\n"
"Cùng một biểu đồ nhé. Tiêu đề kiểu cũ: doanh thu theo kênh, quý hai. Người nghe nhìn vào, ờ, thì sao?\n"
"Đổi lại: doanh thu TikTok Shop giảm mười tám phần trăm, vì giá trị mỗi đơn, không phải vì số đơn. Nghe xong là biết phải nhìn vào đâu.\n"
"Rồi giúp mắt họ luôn. Tô đậm đúng một cột, làm xám phần còn lại, ghi chú ngay cạnh cột đó.\n"
"Mẹo kiểm tra: che hết biểu đồ, chỉ đọc các tiêu đề nối nhau. Thành một câu chuyện thì ổn. Thành cái mục lục thì làm lại.",

"03":
"Câu chuyện đó có ba hồi.\n"
"Hồi một, bối cảnh. Quý vừa rồi tổng doanh thu đạt kế hoạch. Một câu thôi, để cả phòng đứng chung một chỗ.\n"
"Hồi hai, cái lệch. Nhưng tách riêng TikTok Shop, giá trị mỗi đơn từ bốn trăm nghìn tụt còn ba trăm hai mươi tám. Chỗ này người ta ngồi thẳng dậy.\n"
"Hồi ba, đề xuất. Đặt lại giá ba combo bán chạy nhất, marketing phụ trách, duyệt trước thứ Sáu.",

"04":
"Để ý câu cuối. Nó có việc cụ thể, có người làm, có hạn chót.\n"
"Còn câu: chúng ta nên cân nhắc tối ưu giá. Đó là lời chúc. Giống câu: bữa nào cà phê nha.\n"
"Và nhớ gắn đề xuất vào thứ điều khiển được hôm nay. Doanh thu quý trước thì đã rồi. Giá combo thì sửa được ngay chiều nay.\n"
"Mười mấy slide còn lại thì sao? Cho vào phụ lục. Ai hỏi thì mở. Thường thì không ai hỏi.\n"
"Khó nhất không phải là làm thêm, mà là dám cắt.",

"05":
"[warm] Lần tới trước khi trình, che biểu đồ đi, đọc to các tiêu đề. Nếu chúng kể được một câu chuyện, kết bằng việc cần làm, bạn sẵn sàng rồi.\n"
"Đừng trình dữ liệu. Trình một quyết định, có dữ liệu đỡ lưng.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/ai-chat/README.md (hỏi tiếng Việt, trả số + biểu đồ), vi/studio/metrics.md (định nghĩa một lần),
# vi/dashboards/README.md (sửa Title widget), vi/free-trial/04-upgrade.md (Báo cáo PowerPoint 1-click, có từ gói cao hơn Free).
# KHÔNG nói Semanio tự nghĩ ra thông điệp hay tự viết đề xuất.
BEATS["04b"] = (
"[warm] Thường thì người ta không kể được chuyện vì đã kiệt sức ở khâu gộp số.\n"
"Khâu đó giao cho Semanio. Hỏi một câu: doanh thu TikTok Shop quý này so với quý trước, tách theo số đơn và giá trị mỗi đơn. Số và biểu đồ ra trong một lượt hỏi, theo đúng cách tính cả công ty đã thống nhất.\n"
"Bạn sửa cái tiêu đề thành câu mình muốn nói, rồi xuất ra PowerPoint.\n"
"Máy lo phần lấy số. Nghĩ xem nên nói gì với sếp, vẫn là phần của bạn."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"slide": "sờ-lai",
"TikTok Shop": "Tích-tóc Sóp",
"PowerPoint": "Pao-ơ Poi",
"combo": "com-bô",
"marketing": "ma-két-ting",
}
