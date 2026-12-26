# Canonical voiceover per beat — video bản dài (blog pt-053 "Dòng tiền vs lợi nhuận").
# Nguồn: landing/src/content/blog/dong-tien-vs-loi-nhuan.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Tình huống và mọi con số là minh hoạ.
# Khớp số: đầu tháng 180 + lãi 200 − hàng nhập thêm 120 − khách sỉ nợ 180 = 80 triệu; lương 130 → thiếu 50.
# (Blog chỉ cho lãi 200 / còn 80 / lương 130; phần cầu nối ở giữa dựng thêm để người xem thấy tiền đi đâu.)

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Cuối tháng, kế toán gửi báo cáo: lãi hai trăm triệu. Chị chủ shop gật gù, tháng tốt.\n"
"Mùng năm, ngày trả lương, chị mở app ngân hàng. Tài khoản còn tám mươi triệu. Bảng lương một trăm ba mươi.\n"
"Lãi hai trăm triệu, mà sao trong két không có tiền?\n"
"[confident] Kế toán không tính nhầm. Báo cáo lãi đúng, tài khoản cạn cũng đúng, cùng một lúc.\n"
"Vì đó là hai con số khác nhau: lợi nhuận, và dòng tiền.",

"01":
"Dân tài chính có câu: lợi nhuận là ý kiến, tiền mặt là sự thật.\n"
"Lợi nhuận ghi theo lúc phát sinh, không phải lúc tiền đổi tay. Hôm nay bạn xuất hoá đơn, sổ ghi doanh thu hôm nay, dù khách hẹn bốn mươi lăm ngày nữa mới trả.\n"
"Còn nhập hàng thì ngược lại. Tiền rời két ngay, nhưng chi phí chỉ ghi khi bán được món hàng đó.\n"
"Dòng tiền không có chỗ cho quy ước. Hoặc tiền vào tài khoản, hoặc không.",

"02":
"Vậy hai trăm triệu tiền lãi của chị đi đâu? Lần theo từng bước.\n"
"Đầu tháng, két có một trăm tám mươi triệu. Cộng hai trăm triệu lãi, đáng ra phải có ba trăm tám mươi.\n"
"Nhưng chị nhập thêm hàng, một trăm hai mươi triệu nằm im trong kho. Trên sổ nó là tài sản, chưa phải chi phí, nên lãi không giảm đồng nào.\n"
"Rồi chị bán sỉ cho đại lý, cho nợ một trăm tám mươi triệu. Sổ đã ghi doanh thu, tiền thì chưa về.\n"
"Còn lại đúng tám mươi triệu. Không ai lấy mất. Tiền nằm trong kho, và nằm ngoài đường.",

"03":
"Nên có những cửa hàng đóng cửa ngay lúc sổ sách vẫn báo lãi. Lỗ thì chết từ từ. Cạn tiền thì chết trong một ngày, đúng ngày không trả nổi một khoản đến hạn.\n"
"Muốn thấy trước, nhìn ba con số.\n"
"Một, tiền vào ra thật trong kỳ. Két tháng này dày lên hay mỏng đi?\n"
"Hai, công nợ phải thu. Nợ phình ra mà doanh thu đứng yên, nghĩa là bạn đang tài trợ vốn cho khách.\n"
"Ba, tiền kẹt trong tồn kho. Hàng tăng nhanh hơn tốc độ bán, là tiền đang đông lạnh trong thùng.",

"04":
"Gói cả ba lại có một con số: chu kỳ tiền mặt. Từ lúc chi tiền nhập hàng, tới lúc tiền bán hàng quay về két, mất bao nhiêu ngày.\n"
"Nhà phân phối để hàng trong kho sáu mươi ngày, cho đại lý nợ thêm bốn mươi lăm ngày. Một đồng vốn đi một trăm lẻ năm ngày mới về nhà.\n"
"Shop bán lẻ thì khác. Hàng nằm kho hai mươi ngày, khách trả ngay, mà ba mươi ngày sau mới phải trả nhà cung cấp. Cầm tiền trước, trả tiền sau.\n"
"Cùng một mức lãi, hai cuộc sống khác hẳn. Nên nhiều khi thu nợ sớm hơn, ôm kho ít đi, cứu bạn nhanh hơn là cố lãi thêm vài phần trăm.",

"05":
"[warm] Nên nhớ thế này. Lợi nhuận cho biết việc kinh doanh có nên tồn tại không. Dòng tiền cho biết nó có sống qua tháng sau không.\n"
"Cuối tháng này, đừng chỉ hỏi lãi bao nhiêu. Hỏi thêm một câu: tiền của mình đang ở đâu?\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/getting-started/quick-start.md (nối Google Sheets, database), vi/dashboards/charts.md §3
# (Line Chart nhiều đường), vi/ai-chat/README.md (hỏi tiếng Việt), vi/notifications/README.md (Threshold Alert "is less than",
# gửi qua kênh). KHÔNG nói nối thẳng ngân hàng/KiotViet (docs không ghi).
BEATS["04b"] = (
"[warm] Cái khó là ba con số này nằm rải rác: file công nợ một nơi, kho một nơi, sổ quỹ một nơi.\n"
"Ở Semanio, bạn nối các bảng đó vào, từ Google Sheets hay cơ sở dữ liệu, rồi đặt đường tiền mặt cạnh đường lợi nhuận trên cùng một biểu đồ. Hai đường tách nhau là thấy ngay.\n"
"Hỏi thẳng cũng được: công nợ quá hạn trên ba mươi ngày đang là bao nhiêu?\n"
"Và đặt một cảnh báo: số dư tiền mặt xuống dưới mức lương tháng thì nhắn mình, trước ngày trả lương, chứ không phải đúng ngày."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"app": "ép",
"Google Sheets": "Gu-gồ Sít",
"shop": "sóp",
}
