# Canonical voiceover per beat — video bản dài (blog pt-023 "Tương quan không phải nhân quả").
# Nguồn: landing/src/content/blog/tuong-quan-nhan-qua.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ. Khách ruột: có app 6,1 ly, không app 6,0. Vãng lai: 2,1 và 1,9. App: 97,5% khách ruột nên trung bình 6,0; không app: 97,5% vãng lai nên trung bình 2,0.
# Ví dụ quảng cáo và mùa Tết đã dùng trong correlation-regression, nên video này dùng app quán trà sữa.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Quán trà sữa có cái app. Khách có app, mỗi tháng mua sáu ly. Khách không app, hai ly.\n"
"Gấp ba. Vậy cứ dụ mọi người cài app, là bán gấp ba chứ gì?\n"
"Quán tặng quà cho một nghìn khách, để họ cài. Khách cài, lấy quà, rồi xoá app. Đứng ngay quầy xoá luôn.\n"
"Tháng sau, đám khách mới cài vẫn mua hai ly.\n"
"[confident] Ủa. Con số đâu có sai. Vậy sai ở đâu?",

"01":
"Hai con rối cùng giơ tay. Nhìn như con này ra lệnh cho con kia.\n"
"Kéo màn lên. Có một bàn tay, giật dây cả hai.\n"
"Hai số đi cùng nhau, gọi là tương quan. Cái này làm ra cái kia, gọi là nhân quả.\n"
"Biểu đồ chỉ cho thấy cái đầu. Cái sau, là đầu mình tự thêm vô.",

"02":
"Thấy hai số đi cùng nhau, thử nghĩ ba đường khác đã.\n"
"Một, hên. Dò đủ nhiều cặp số, thể nào cũng có cặp khớp nhau. Tôi rửa xe là trời mưa. Đâu phải tôi điều khiển thời tiết.\n"
"Hai, ngược chiều. Đâu phải cài app rồi mới ghiền. Ghiền rồi, người ta mới chịu cài app.\n"
"Ba, có kẻ thứ ba. Hè tới, kem bán chạy, mà người đuối nước cũng tăng. Kem đâu có dìm ai. Tại trời nóng.",

"03":
"Vậy làm sao biết chắc? Đụng thử vô một cái, coi cái kia có nhúc nhích không.\n"
"Lấy hai trăm khách chưa có app. Tung đồng xu, chia làm hai bên. Bên này mời cài. Bên kia để yên.\n"
"Vì chia bằng đồng xu, nên hai bên giống nhau từ đầu. Người ghiền chia đều. Trời nóng, cũng nóng đều.\n"
"Đợi một tháng. Bên được mời, hai phẩy một ly. Bên để yên, hai ly.\n"
"Vậy app gần như không làm ai mua thêm. Biết sớm, đỡ một nghìn phần quà.",

"04":
"Không chia được thì sao? Thì so trong cùng một nhóm.\n"
"Khách ruột so với khách ruột. Có app, sáu phẩy một ly. Không app, sáu ly.\n"
"Khách vãng lai so với vãng lai. Hai phẩy một, với một phẩy chín.\n"
"Cái gấp ba biến mất tiêu. Hoá ra người có app, đa số là khách ruột sẵn rồi.\n"
"Cách này không chắc bằng tung đồng xu. Nhưng đỡ bị lừa. Còn con số gấp ba, vẫn xài được. Nó chỉ cho bạn khách ruột đang ở đâu.",

"05":
"[warm] Lần tới thấy hai đường đi lên cùng nhau, khoan vỗ tay. Hỏi: ai đang giật dây? Còn trời mưa, thì cứ đổ cho tôi.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: hỏi tiếng Việt, cắt theo nhóm; biểu đồ phân tán có đường xu hướng (vi/dashboards/charts.md mục 8); /validate-analysis soát nghịch lý Simpson (vi/ai-chat/skills-overview.md).
BEATS["04b"] = (
"[warm] Nói thật, không công cụ nào chứng minh nhân quả giùm bạn. Semanio cũng vậy.\n"
"Nó giúp khúc tách nhóm. Bạn hỏi: so số ly có app và không app, tách khách ruột, khách vãng lai.\n"
"Trước khi tin, gõ lệnh kiểm chứng phân tích. Nó soát coi con số gộp, có đang lừa mình không.\n"
"Còn chuyện tung đồng xu chia khách, là việc của bạn. Mà cũng rẻ thôi."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"app": "áp"
}
