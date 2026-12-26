# Canonical voiceover per beat — video bản dài (blog ai-007 "Schema linking").
# Nguồn: landing/src/content/blog/schema-linking.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. gmv 125 triệu (gồm 15 triệu đơn huỷ); total 110 (bỏ đơn huỷ, chưa trừ 10 triệu giảm giá); rev_amt 100.
# 100 đơn thành công: 45 completed + 30 done + 25 paid. Khách Hà Nội: 40 đơn người mua ở Hà Nội, 55 đơn giao tới Hà Nội.
# data-catalog đã kể rev_amt và bảng khách cũ, nên video này đi theo hình cuốn danh bạ, thêm giá trị lẫn và đường nối.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Sếp nhắn: gọi cho Hà giúp anh. Bạn mở danh bạ. Có tới ba người tên Hà.\n"
"Hà KT. Hà 2. Hà cũ. Gọi ai đây?\n"
"Bạn thì hỏi lại được. Còn AI, gặp y chuyện này, nhiều khi nó chọn đại một người.\n"
"[confident] Rồi báo tỉnh queo: em gọi xong rồi.",

"01":
"Bạn hỏi AI: doanh thu tháng này bao nhiêu? Trong máy có bốn mươi bảng, mấy trăm cột.\n"
"Không cột nào tên là doanh thu. Chỉ có gmv, total, rev_amt.\n"
"Trước khi tính, nó phải nối chữ doanh thu với đúng một cột. Dân kỹ thuật gọi là schema linking.\n"
"Mà nó thấy được gì? Tên cột. Kiểu số hay chữ. Bảng nào dính bảng nào. Hết.\n"
"Còn cái nghĩa, nằm trong đầu mấy người làm lâu.",

"02":
"Thử nối từng cột coi. Cột gmv, một trăm hai mươi lăm triệu. Nó tính luôn đơn đã huỷ.\n"
"Cột total, một trăm mười. Bỏ đơn huỷ rồi, nhưng chưa trừ giảm giá.\n"
"Cột rev_amt, một trăm. Cái này mới là số kế toán đang dùng.\n"
"Nối cột nào cũng chạy. Cột nào cũng ra một con số đẹp đẽ. Không có dòng nào báo lỗi.\n"
"Gọi nhầm người, nghe giọng là biết. Nối nhầm cột, nó im re.",

"03":
"Đúng cột rồi, vẫn còn hai chỗ dễ nhầm. Một, là chữ nằm bên trong cột.\n"
"Hỏi đơn thành công. Mà mỗi kênh ghi một kiểu. Bốn mươi lăm đơn ghi completed, ba mươi đơn ghi done, hai mươi lăm đơn ghi paid.\n"
"Lọc đúng một chữ completed, là rớt mất hơn nửa số đơn.\n"
"Hai, là đường nối. Hỏi đơn của khách Hà Nội. Là người mua ở Hà Nội, hay hàng giao tới Hà Nội?\n"
"Hai đường, hai con số. Bạn không nói, máy đâu biết đi đường nào.",

"04":
"Vậy đổi AI xịn hơn? Người giỏi cỡ nào, cầm cuốn danh bạ ghi Hà 2, cũng chịu.\n"
"Sửa danh bạ thì được. Hà KT, viết lại thành Hà kế toán.\n"
"Cột cũng vậy. rev_amt, viết là doanh thu thực. Đã trừ giảm giá, bỏ đơn huỷ.\n"
"Số cũ không ai xài, thì giấu đi. Khỏi ai bấm nhầm.\n"
"Đơn thành công gồm những chữ nào, chốt luôn. Khách Hà Nội tính theo đường nào, ghi ra luôn.\n"
"Bắt đầu từ mấy con số hay bị hỏi nhất. Không cần sửa hết một lần.",

"05":
"[warm] Lần tới AI đưa con số lạ, khoan chê nó dở.\n"
"Hỏi nó một câu: em vừa gọi Hà nào vậy?\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: đối chiếu repo semanio bf02ab6: đổi tên hiển thị / ẩn cột (packages/contracts/src/action.ts column.set), AI chỉ nhận cột không ẩn và chỉ số (apps/api/src/ai.ts names()), chỉ dùng mã có trong danh sách, không có thì ghi missed (ai.ts), dòng 'Đã hiểu là' bấm để đổi, 'Chưa làm được: ...' (apps/web/src/i18n/vi-doc-lai.ts).
# Không nhận: từ đồng nghĩa, tự hỏi lại câu số liệu mơ hồ (chưa có đường ghi / chưa có).
BEATS["04b"] = (
"[warm] Semanio có sẵn chỗ để sửa cuốn danh bạ đó. Đổi tên cột cho người đọc được. Cột nào không xài, ẩn đi.\n"
"Rồi khai một lần: doanh thu là cộng cột nào, chỉ tính đơn nào.\n"
"Lúc bạn hỏi, AI chỉ được chọn trong danh sách đó. Nó ghi lại một dòng: đã hiểu là gì. Sai thì bấm vô, đổi.\n"
"Không có cột nào hợp, nó được dặn phải nói là chưa làm được, không lấy cột gần giống thay vào.\n"
"Nhưng khai nhầm từ đầu, thì nó nhầm đều đều. Nên người khai phải là người hiểu số."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"AI": "ây-ai",
"KT": "ca tê",
"Hà 2": "Hà hai",
"gmv": "gi em vi",
"total": "tâu-tồ",
"rev_amt": "rép am",
"schema linking": "ski-mà linh-kinh",
"completed": "com-pli-tịt",
"done": "đân",
"paid": "pết"
}
