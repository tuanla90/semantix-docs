# Canonical voiceover per beat — video bản dài (blog kt-002 "Text-to-SQL").
# Nguồn: landing/src/content/blog/text-to-sql.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3 (gen_audio strip trước caption).
# Số 95–99% đúng cú pháp: theo blog (dẫn nghiên cứu 2025). Các con số khác là số minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Một con số làm nhiều người ngạc nhiên: AI bây giờ viết câu SQL đúng cú pháp chín mươi lăm tới chín mươi chín phần trăm số lần.\n"
"Gần như không bao giờ lỗi. Phản xạ đầu tiên là: vậy yên tâm rồi.\n"
"[confident] Đây mới đúng là chỗ nguy hiểm nhất. Vì đúng cú pháp không có nghĩa là đúng số.\n"
"Câu SQL chạy trơn tru, trả về một con số tròn trịa, và sai. Không dòng báo lỗi nào. Bạn mang nó vào phòng họp và ra quyết định.",

"01":
"Lỗi cú pháp thì dễ bắt, cơ sở dữ liệu tự từ chối ngay. Loại đáng sợ là lỗi ngữ nghĩa: câu lệnh hợp lệ, chạy ra kết quả, nhưng trả lời sai câu hỏi.\n"
"Bạn hỏi doanh thu tháng này. Bảng đơn hàng có tổng tiền, chiết khấu, tiền hoàn.\n"
"AI có thể cộng thẳng cột tổng tiền. Hoặc trừ chiết khấu, bỏ đơn hoàn, chỉ tính đơn đã xong.\n"
"Cả hai đều chạy, đều ra số, mà chênh nhau mười lăm, hai mươi phần trăm.\n"
"Phần viết được SQL coi như đã giải xong. Phần chưa giải là viết đúng theo nghĩa của riêng doanh nghiệp bạn. Và đó là bài toán kiến trúc, không phải bài toán ngôn ngữ.",

"02":
"Một hệ nghiêm túc không ném thẳng câu hỏi cho AI. Nó đi qua bốn lớp.\n"
"Lớp một, hiểu ý định: đo gì, chia theo gì, lọc gì, khoảng nào. Riêng tháng này, quý vừa rồi, đầu năm tới giờ, phải quy ra ngày cụ thể theo cách nói của người Việt.\n"
"Lớp hai, tìm đúng ngữ cảnh. Database có cả trăm bảng, hệ thống chỉ rút đúng mấy bảng, mấy cột liên quan. Kèm vài câu hỏi mẫu đã duyệt sẵn để AI bắt chước.\n"
"Lớp ba, quan trọng nhất: viết SQL trên nền định nghĩa nghiệp vụ đã chốt. Doanh thu đã khai báo là cách thứ hai, thì AI không còn cơ hội đoán cách thứ nhất.\n"
"Lớp bốn, chạy an toàn: tự áp phân quyền theo dòng, giới hạn thời gian chạy, và soát kết quả lạ, như doanh thu ra số âm.",

"03":
"Nhìn cả thị trường, có hai trường phái.\n"
"Một: định nghĩa nghiệp vụ trước, rồi AI chỉ việc lắp ghép. AI làm ít hơn nên bịa ít hơn, nhưng tốn công thiết lập ban đầu.\n"
"Hai: để AI tự suy, rồi sửa. Triển khai nhanh, linh hoạt, nhưng trần độ chính xác thấp hơn và tốn tiền AI hơn.\n"
"Các hệ trưởng thành đang hội tụ về giữa: dùng AI cho linh hoạt, nhưng neo vào một tầng định nghĩa để khỏi đoán mò.",

"04":
"Vậy khi chọn công cụ, đừng hỏi AI nào xịn nhất. Hỏi bốn câu sắc hơn.\n"
"Nó có hiểu định nghĩa nghiệp vụ của tôi không?\n"
"Khi không chắc, nó đoán, hay nó hỏi lại?\n"
"Ai hỏi cũng ra cùng một kết quả chứ?\n"
"Và phân quyền theo dòng có được áp tự động không? Chỉ một lần lộ bảng lương là đủ mất khách.",

"05":
"[warm] Nên nhớ thế này. Phần khó không phải dạy AI viết SQL, nó viết tốt rồi.\n"
"Phần khó là bắt nó viết đúng theo nghĩa của riêng bạn, và biết dừng lại khi không chắc, thay vì tự tin trả về số sai.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/studio/metrics.md (Metric định nghĩa một lần), vi/studio/ai-hub/golden-sql.md
# (Golden SQL: cặp câu hỏi–SQL đã duyệt, làm ví dụ mẫu few-shot + bộ đề Evals), vi/admin/security.md (ép RLS mọi kênh),
# vi/ai-chat/transparency-and-debug.md (ngăn Debug: Intent · SQL).
BEATS["04b"] = (
"[warm] Ở Semanio, bốn lớp đó có sẵn.\n"
"Doanh thu được định nghĩa một lần trong tầng ngữ nghĩa. Thư viện Golden SQL giữ các cặp câu hỏi và câu lệnh đã được người làm dữ liệu duyệt, vừa làm mẫu cho AI, vừa làm bộ đề chấm độ chính xác.\n"
"Phân quyền theo dòng được ép trên mọi kênh, quản lý miền Bắc hỏi thì chỉ thấy số miền Bắc.\n"
"Và ngăn gỡ lỗi cho bạn xem ý định AI hiểu được, cùng câu lệnh nó đã chạy."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"SQL": "ét-kiu-eo",
"database": "đây-ta-bết",
"Golden SQL": "gôn-đần ét-kiu-eo",
}
