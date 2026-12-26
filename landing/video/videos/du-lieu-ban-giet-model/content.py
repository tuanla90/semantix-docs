# Canonical voiceover per beat — video bản dài (blog pt-027 "Dữ liệu bẩn giết mô hình").
# Nguồn: landing/src/content/blog/du-lieu-ban-giet-model.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Tình huống và số minh hoạ. Không dùng cặp 71% -> 89% của blog vì đó không phải kết quả đo.
# Máy lười: 100 khách, 3 người sắp đi, đoán ai cũng ở lại = đúng 97%, bắt được 0/3.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Đội bạn dạy máy đoán khách nào sắp bỏ đi. Chạy thử, đúng chín mươi bốn phần trăm. Cả phòng vỗ tay.\n"
"Đem ra chạy thật một tháng. Trật gần một nửa.\n"
"Phản xạ đầu tiên: máy còn dở, đổi máy xịn hơn. Hai tuần sau, nhích được chút xíu, rồi đứng im.\n"
"[confident] Vì chỗ hư không nằm ở cái máy. Nó nằm ở thứ mình đem ra dạy.",

"01":
"Cứ coi cái máy là một đứa học trò, ôn thi bằng sách giải.\n"
"Sách in sai vài câu. Nó càng chăm, càng thuộc mấy câu sai đó.\n"
"Đổi qua đứa giỏi hơn? Nó thuộc cái sai còn nhanh hơn.\n"
"Muốn điểm lên thì sửa sách trước. Dân kỹ thuật có câu cũ: rác vào, rác ra.\n"
"Vậy sách của mình hay hư ở đâu? Có bốn chỗ.",

"02":
"Chỗ thứ nhất, lộ đề. Nguy nhất, vì nó làm điểm đẹp lên.\n"
"Bạn muốn máy đoán ai sắp huỷ. Mà trong bảng lỡ để cột ngày huỷ. Máy chỉ việc nhìn: ô nào có ngày, thì người đó huỷ. Điểm cao chót vót.\n"
"Tới lúc chạy thật, khách chưa huỷ, cột đó trống trơn. Máy đứng hình.\n"
"Tiếng Anh gọi là data leakage. Nên thấy điểm đẹp quá, khoan vỗ tay. Hỏi từng cột một: vào lúc cần đoán, mình đã có số này chưa?",

"03":
"Chỗ thứ hai, câu trùng. Gộp hai file, một nghìn hai trăm dòng bị lặp. Câu đem ra thi, lại nằm sẵn trong sách ôn. Điểm cao, mà là học vẹt.\n"
"Chỗ thứ ba, đáp án sai. Khách vẫn đang mua, mà bị đánh dấu là đã đi. Máy đâu biết cãi. Nó học y như vậy.\n"
"Chỗ thứ tư, lẫn đơn vị. Cùng một đơn hàng, chỗ ghi đồng, chỗ ghi nghìn đồng. Mắt người nhìn là hiểu. Máy thì thấy hai số, cách nhau một nghìn lần.",

"04":
"Dọn hết rồi, vẫn còn một cái bẫy. Nó nằm ngay trong chữ chính xác.\n"
"Một trăm khách, có ba người sắp đi. Gặp cái máy lười, ai nó cũng đoán: ở lại.\n"
"Đúng chín mươi bảy trên một trăm. Nghe giỏi. Nhưng ba người cần cứu, nó sót sạch.\n"
"Nên đừng chỉ hỏi đúng bao nhiêu phần trăm. Hỏi hai câu này. Trong ba người sắp đi, bắt được mấy người? Và gọi tên mười người, thì trúng mấy?",

"05":
"[warm] Lần tới máy đoán trật, khoan đổi máy. Mở cuốn sách ra trước.\n"
"Có lộ đề không? Có câu trùng không? Đáp án đúng chưa? Đơn vị có lẫn không?\n"
"Sửa sách xong, có khi đứa học trò cũ là đủ giỏi rồi.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: hỏi tiếng Việt -> SQL (vi/ai-chat/README.md); cột ảo, chế độ SQL tuỳ chỉnh, không đổi bảng vật lý (vi/studio/virtual-columns.md).
# Docs không có tính năng tự dọn trùng / tự bắt nhãn sai, nên video không nhận.
BEATS["04b"] = (
"[warm] Semanio không tự dọn sạch giùm bạn. Nhưng nó giúp soi rất nhanh.\n"
"Hỏi: mã đơn nào xuất hiện hơn một lần? Nó ra danh sách. Bấm xem câu SQL, là biết nó đếm kiểu gì.\n"
"Cột tiền lẫn đơn vị, thì thêm một cột ảo, quy hết về đồng. Bảng gốc vẫn y nguyên.\n"
"Còn đáp án nào đúng, đáp án nào sai, thì phải là người hiểu khách ngồi xem."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"SQL": "ét quy eo",
"data leakage": "đây-tờ lích-kịch",
"file": "phai"
}
