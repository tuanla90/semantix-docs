# Canonical voiceover per beat — video bản dài (blog kt-019 "Bắt đầu từ câu hỏi").
# Nguồn: landing/src/content/blog/bat-dau-tu-cau-hoi.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Tình huống và số minh hoạ, không phải chuyện khách thật. Quán cà phê, nghìn đồng mỗi ngày theo khung 2 giờ.
# Tiền bán: 6-8h 300, 8-10h 1.200, 10-12h 900, 12-14h 700, 14-16h 600, 16-18h 800. Tiền công mỗi khung 360. Chưa tính nguyên liệu.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Một chủ quán cà phê mua phần mềm báo cáo. Mấy chục triệu. Hai tuần nối đủ sổ bán hàng, chấm công, kho.\n"
"Xong xuôi, mở lên. Một màn hình trống, chờ kéo thả.\n"
"Anh nhìn nó mười phút. Rồi nhắn một câu: giờ tôi hỏi gì đây?\n"
"[confident] Máy không hư. Chỉ là chưa ai đưa nó câu hỏi.",

"01":
"Giống đi chợ mà chưa biết nấu món gì. Thấy rau tươi, mua. Cá ngon, mua. Thịt giảm giá, cũng mua.\n"
"Về nhà, tủ lạnh đầy nhóc. Tới giờ cơm, vẫn đứng nhìn: tối nay ăn gì?\n"
"Người đi chợ giỏi làm ngược lại. Nghĩ món trước. Rồi mới viết tờ giấy đi chợ.\n"
"Dữ liệu cũng một chiều như vậy. Câu hỏi trước. Rồi cần số nào. Rồi mới tới công cụ.",

"02":
"Mà sao mới là câu hỏi? Cho tôi xem doanh thu. Nghe giống, nhưng chưa phải.\n"
"Thử liền: số cao thì bạn làm gì? Số thấp thì làm gì khác? Kiểu nào cũng làm y như cũ, thì đó là tò mò thôi.\n"
"Anh chủ quán nghĩ lại. Thứ làm anh mất ngủ, là cái ca sáng sớm. Giữ, hay cắt?\n"
"Vậy câu hỏi thật là: khung giờ nào, tiền công nhiều hơn tiền bán?\n"
"Có chỗ để nhìn. Có hai thứ để so. Có một việc đang chờ quyết.",

"03":
"Có câu hỏi rồi, tờ giấy đi chợ ngắn ngủn. Tiền bán theo giờ. Tiền công theo giờ. Hết.\n"
"Đặt hai cột cạnh nhau. Sáu tới tám giờ sáng, bán ba trăm nghìn. Tiền công, ba trăm sáu mươi.\n"
"Đó là còn chưa trừ tiền cà phê với sữa. Mấy khung còn lại, tiền bán đều cao hơn.\n"
"Một cái hình, hai dãy số. Mà có chuyện để bàn liền.",

"04":
"Khoan cắt ca. Câu trả lời tốt, thường đẻ ra câu hỏi tiếp.\n"
"Khách ghé sáu giờ sáng, chiều họ có quay lại không? Nếu có, cắt ca sáng là mất luôn ly buổi chiều.\n"
"Muốn biết, phải nhận ra được từng khách. Quán chưa ghi số khách, thì chưa trả lời được.\n"
"Vậy mới biết cần gom thêm gì. Gom vì có câu hỏi, không phải gom cho đủ.\n"
"Và cũng biết mình đang hỏi khó cỡ nào. Chuyện gì đã xảy ra, dễ. Vì sao, khó hơn. Sắp tới ra sao, khó nhất, không ai dám chắc.",

"05":
"[warm] Trước khi mua thêm công cụ nào, lấy một tờ giấy.\n"
"Viết xuống: tuần này mình phải quyết chuyện gì, mà đang thiếu số?\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: đối chiếu repo semanio bf02ab6: biểu đồ nhiều số liệu (packages/contracts/src/chart.ts values), dòng 'Đã hiểu là' bấm để đổi (apps/web/src/i18n/vi-doc-lai.ts), gợi ý 2-3 câu hỏi tiếp (apps/api/src/ai.ts trường next).
# Ví dụ dùng file có sẵn cột khung giờ; Semanio chia thời gian từ ngày trở lên nên không nhận là tự chia theo giờ.
BEATS["04b"] = (
"[warm] Semanio không nghĩ giùm bạn nên lo chuyện gì.\n"
"Nhưng có câu hỏi rồi, thì gõ thẳng ra: tiền bán và tiền công, theo khung giờ. Khỏi kéo thả.\n"
"Nó vẽ hai cột cạnh nhau, kèm một dòng: đã hiểu là gì. Sai chỗ nào, bấm vô đổi.\n"
"Bên dưới có vài câu gợi ý để hỏi tiếp. Hỏi trật thì hỏi lại, không tốn nửa ngày dựng bảng.\n"
"Còn giữ hay cắt ca sáng, vẫn là bạn quyết."
)

PRON = {
"Semanio": "Xê-ma-ni-ô"
}
