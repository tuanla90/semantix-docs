# Canonical voiceover per beat — video bản dài (blog pt-047 "Tương quan & hồi quy").
# Nguồn: landing/src/content/blog/correlation-regression.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3 (gen_audio strip trước caption). Mọi con số là số minh hoạ.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn mở bảng số, thấy hai cột đi cùng nhau. Tháng nào chi quảng cáo nhiều, tháng đó doanh thu cao.\n"
"Phản xạ đầu tiên là hỏi: hai số này có liên quan không? Rồi gật đầu, vì nhìn rõ là có.\n"
"[confident] Nhưng câu đó con mắt đã trả lời từ lâu rồi. Câu đáng tiền là hai câu khác.\n"
"Một: hai số đi cùng nhau chặt cỡ nào? Hai: vặn quảng cáo thêm một triệu, doanh thu nhúc nhích thêm bao nhiêu?\n"
"Câu thứ nhất là việc của tương quan. Câu thứ hai là việc của hồi quy.",

"01":
"Tương quan được đo bằng một con số, gọi là hệ số r, chạy từ trừ một tới cộng một.\n"
"Dấu cho biết chiều. Dương là cùng lên cùng xuống. Âm là cái này lên thì cái kia xuống, như giá tăng thì số đơn giảm.\n"
"Độ lớn cho biết độ chặt. Gần một, các điểm gần như nằm gọn trên một đường thẳng. Gần không, biết cái này chẳng giúp đoán được cái kia.\n"
"Cùng là nhìn thấy có liên quan, nhưng r bằng không phẩy chín và r bằng không phẩy hai dẫn tới hai quyết định trái ngược.\n"
"Một lưu ý: r chỉ đo quan hệ thẳng. Quan hệ cong, như chi quá tay thì doanh thu đi ngang, r có thể thấp mà vẫn liên quan. Luôn nhìn biểu đồ trước khi tin con số.",

"02":
"Để trả lời câu thứ hai, ta vẽ một đường khớp qua đám điểm. Đó là hồi quy.\n"
"Dạng đơn giản nhất cho ra một công thức quen từ hồi cấp ba: doanh thu bằng a cộng b nhân chi quảng cáo.\n"
"a là doanh thu nền khi không chi đồng nào. Còn b, độ dốc, là con số đắt giá nhất.\n"
"Nếu b bằng một phẩy tám, mỗi triệu quảng cáo thêm đi kèm khoảng một phẩy tám triệu doanh thu. Đó mới là con số để cân ngân sách.\n"
"Đường khớp không đi qua mọi điểm. Nó là đường gần tất cả các điểm nhất. Và phần lệch còn lại, có một con số đo riêng.",

"03":
"Con số đó là R bình phương: đường khớp giải thích được bao nhiêu phần trăm lý do doanh thu lên xuống.\n"
"R bình phương không phẩy tám lăm, đường khớp giải thích được tám mươi lăm phần trăm. Khá tốt.\n"
"Không phẩy hai, thì phần lớn biến động đến từ chỗ khác. Công thức gần như vô dụng để dự đoán.\n"
"R bình phương thấp không phải là sai. Nó thú thật rằng quảng cáo không phải nhân tố chính, và bạn nên đi tìm cái khác.",

"04":
"Giờ tới hai cái bẫy đắt nhất.\n"
"Bẫy thứ nhất: đường dốc lên với R bình phương cao vẫn không chứng minh quảng cáo tạo ra doanh thu.\n"
"Mùa Tết làm bạn vừa tăng chi quảng cáo, vừa kéo khách về. Hồi quy vui vẻ gán hết công cho quảng cáo, và bạn rót thêm tiền vào mùa ế.\n"
"Bẫy thứ hai: ngoại suy. Đường khớp học từ những tháng chi mười tới ba mươi triệu. Cắm vào con số một trăm triệu rồi tin nó, là tự lừa mình.\n"
"Ở vùng đó bạn không có điểm dữ liệu nào, và quan hệ rất có thể đã cong từ lâu. Đường khớp chỉ đáng tin trong vùng nó từng thấy.",

"05":
"[warm] Nên nhớ thế này. Thấy hai số đi cùng nhau chưa bao giờ là điểm dừng.\n"
"Nó là điểm xuất phát của ba câu sắc hơn: chặt cỡ nào, đổi một đơn vị thì đổi bao nhiêu, và đường khớp đáng tin tới đâu.\n"
"Và không câu nào trong ba câu đó chứng minh nhân quả.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/dashboards/charts.md §8 (Scatter Chart: X, Y, Color By; khám phá tương quan,
# phát hiện outlier) + vi/studio/metrics.md (Metric định nghĩa một lần). KHÔNG hứa tính hồi quy/R² (blog cũng nói rõ).
BEATS["04b"] = (
"[warm] Ở Semanio, bước đầu tiên, cũng là bước hay tốn cả buổi, được rút ngắn: đưa đúng hai chỉ số ra cùng một biểu đồ phân tán.\n"
"Bạn hỏi bằng tiếng Việt: vẽ biểu đồ phân tán chi quảng cáo và doanh thu theo từng tháng, mười hai tháng qua.\n"
"Doanh thu và chi quảng cáo lấy đúng định nghĩa đã chốt trong mô hình. Tô màu theo kênh nếu muốn tách.\n"
"Nhìn là thấy quan hệ chặt hay lỏng, thẳng hay cong, có điểm lạ nào kéo lệch không. Còn tính hồi quy chuẩn, vẫn là việc của công cụ thống kê."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"R bình phương": "a bình phương",
}
