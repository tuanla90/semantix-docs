# Canonical voiceover per beat — video bản dài (blog pt-016 "RFM nâng cao").
# Nguồn: landing/src/content/blog/rfm-nang-cao.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. 1.000 khách: 620 mua 1 lần, 180 mua 2 lần, 200 mua 3 lần trở lên (62% / 18% theo blog).
# Chia 5 nhóm đều 200 người -> nhóm 1, 2, 3 toàn khách mua 1 lần, thêm 20 người lọt nhóm 4.
# 100 khách ruột kỳ sau: 78 / 12 / 8 / 2 (ma trận trong blog). Tiền đang treo: 180 x 9,5tr x 60% = 1,03 tỷ; 900 x 1,2tr x 85% = 918 triệu.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Hai khách hàng. Chị Lan, một điểm. Chị Hoa, ba điểm.\n"
"Shop gọi điện chăm chị Hoa, còn chị Lan thì thôi.\n"
"Mở sổ ra coi. Chị Lan mua đúng một lần. Chị Hoa, cũng đúng một lần.\n"
"[confident] Mua y như nhau. Vậy hai điểm chênh đó ở đâu ra?",

"01":
"Cách chấm này tên là RFM. Ba câu hỏi thôi: mua gần đây không, mua mấy lần, chi bao nhiêu.\n"
"Sách dạy: xếp khách thành hàng, cắt làm năm khúc bằng nhau, chấm từ một tới năm điểm.\n"
"Nghe hợp lý. Nhưng thử với một nghìn khách. Sáu trăm hai mươi người chỉ mua một lần.\n"
"Mỗi khúc hai trăm người. Khúc một, toàn mua một lần. Khúc hai, cũng vậy. Khúc ba, cũng vậy luôn.\n"
"Chị Lan với chị Hoa chỉ khác nhau chỗ đứng trong hàng. Con dao cắt trúng đâu, thì ra điểm đó.",

"02":
"Sửa sao? Trước khi cắt, nhìn cái hàng một cái đã.\n"
"Lát cắt đầu tiên, tách người mua một lần với người có quay lại. Đó là ranh giới quan trọng nhất.\n"
"Rồi tự đặt mốc cho số lần mua. Một lần, hai lần, ba tới năm, sáu tới mười, trên mười. Ai mua như nhau, thì điểm như nhau.\n"
"Còn số tiền, thử tính bằng tiền lời.\n"
"Khách này chi mười triệu, toàn hàng xả kho, lời hai trăm nghìn. Khách kia chi bốn triệu, lời một triệu hai. Ai mới là khách quý?",

"03":
"Chấm xong, bạn có một tấm ảnh. Hôm nay ai đứng ở đâu.\n"
"Nhưng cùng đứng ở bậc giữa, có người đang đi lên, có người vừa rớt từ trên xuống. Nhìn ảnh thì không phân biệt được.\n"
"Nên chấm hai lần, kỳ trước và kỳ này, rồi so.\n"
"Một trăm khách ruột kỳ trước. Bảy mươi tám người còn đó. Mười hai người tụt một bậc. Tám người sắp rời. Hai người mất hẳn.\n"
"Tám người đó, gọi hôm nay. Họ vừa mới quay lưng, còn nghe máy.",

"04":
"Mà gọi ai trước? Nhiều shop chọn nhóm đông nhất.\n"
"Chín trăm khách ngủ đông, lâu rồi không ghé, mỗi người cỡ một triệu hai. Một trăm tám mươi khách sắp rời, mỗi người chín triệu rưỡi.\n"
"Nhân ra, tiền đang treo của hai nhóm gần bằng nhau, đều cỡ một tỷ. Nhưng một bên phải gọi chín trăm cuộc, mà người ta quên mình rồi.\n"
"Bên kia, một trăm tám mươi cuộc.\n"
"Và nhớ chừa lại một nhóm nhỏ không gọi. Không có họ để so, bạn chẳng biết khách quay lại là nhờ mình, hay họ tự về.",

"05":
"[warm] Điểm số không phải để dán nhãn khách. Nó để bạn biết sáng mai gọi ai.\n"
"Nếu chấm xong mà không làm gì khác đi, thì khỏi chấm.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. vi/ai-chat/rfm.md: Value Column chọn được, heatmap R x F, Export CSV theo phân khúc, chạy lại hàng tháng.
# vi/free-trial/04-upgrade.md: RFM từ gói SME Growth. Docs chấm theo phân vị (Score Bins), không có mốc tay hay ma trận dịch chuyển -> video nói thẳng là chia đều.
BEATS["04b"] = (
"[warm] Trong Semanio, RFM có sẵn từ gói SME Growth. Bạn chọn cột ngày, chọn cột tiền, muốn dùng cột tiền lời cũng được.\n"
"Nó chấm điểm, chia nhóm, rồi vẽ thành một bảng màu.\n"
"Chọn nhóm sắp rời, xuất danh sách, là có người để gọi. Tháng sau chạy lại, coi ai vừa đổi chỗ.\n"
"Nó cũng chia theo khúc đều. Nên nhớ hỏi thêm một câu: có bao nhiêu khách mới mua đúng một lần?"
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"RFM": "rờ ép em",
"SME Growth": "ét em i gờ-râu",
}
