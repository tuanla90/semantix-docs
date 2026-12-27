# Canonical voiceover per beat — video bản dài (blog pt-030 "Outlier: rác hay mỏ vàng").
# Nguồn: landing/src/content/blog/outlier-rac-hay-mo-vang.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# Viết 2026-12-26, CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3. Mọi con số là số minh hoạ (tình huống minh hoạ ở beat 00).
# Khớp số: 76 đơn TB 1,2tr + 1 đơn 200tr → TB ≈ 3,8tr (blog viết "hàng nghìn đơn" không khớp phép tính nên đổi thành "vài chục đơn").

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn mở báo cáo tháng. Giá trị trung bình mỗi đơn vọt từ một phẩy hai triệu lên ba phẩy tám triệu. Đẹp bất ngờ.\n"
"Kéo xuống, thấy thủ phạm: một đơn hai trăm triệu nằm chình ình giữa vài chục đơn lẻ tẻ.\n"
"Phản xạ của hầu hết mọi người: xoá nó đi, cho số về lại mức hợp lý.\n"
"[confident] Đó là khoảnh khắc bạn có thể vừa xoá khách hàng giá trị nhất của mình. Hoặc vừa bỏ qua một vụ gian lận đang diễn ra.\n"
"Điểm ngoại lệ không tự nói nó là rác hay là vàng. Việc của bạn là hỏi, chứ không phải xoá.",

"01":
"Xoá đi thì dễ chịu nhất. Bảng gọn, đường trung bình mượt, slide trông chuyên nghiệp.\n"
"Nhưng bạn vừa ra một quyết định phân tích, giữ điểm nào, bỏ điểm nào, trước khi hiểu nó là gì.\n"
"Giống tiếng động lạ trong động cơ xe. Bạn có thể vặn to nhạc cho khỏi nghe, hoặc mở nắp ca pô ra xem. Xoá ngoại lệ mà chưa điều tra, là vặn to nhạc. Xe vẫn hư, được cái nhạc hay.\n"
"Phần lớn dữ liệu bình thường chỉ xác nhận điều bạn đã biết. Cái lệch ra mới mang tin mới.",

"02":
"Mọi điểm ngoại lệ rơi vào một trong hai nhóm, và nhầm nhóm là nhầm tất cả.\n"
"Nhóm một, do lỗi. Gõ thừa ba số không, đơn bị xuất trùng, đơn thử của nhân viên kỹ thuật lọt vào dữ liệu thật. Tên khách: test test. Số nhà: một hai ba. Đây là rác. Sửa được thì sửa, không thì bỏ, và ghi lại lý do.\n"
"Nhóm hai, có thật. Một khách sỉ đặt hai trăm triệu thật. Một mã hàng bỗng viral. Một tài khoản đặt rồi huỷ liên tục. Đây là tín hiệu. Giữ lại và điều tra.\n"
"Cùng một điểm hai trăm triệu. Nhóm một thì phải bỏ, nhóm hai thì là thứ quý nhất trong cả bảng. Không quy tắc tự động nào phân biệt giúp bạn.",

"03":
"Trước khi phán xét, phải phát hiện cho khách quan. Đừng dò bằng trung bình, vì chính điểm ngoại lệ kéo trung bình lệch.\n"
"Dùng trung vị, giá trị nằm chính giữa. Một đơn hai trăm triệu đi ngang, trung bình nhảy dựng. Trung vị không thèm ngó. Khoảng cách giữa hai con số đó là lời mách: có gì lệch ở đây.\n"
"Rồi lấy khoảng giữa năm mươi phần trăm dữ liệu, gọi là IQR. Điểm nào văng xa ngoài khoảng đó một rưỡi lần thì được gắn cờ.\n"
"Gắn cờ, không phải xoá. Nó chỉ bảo: nhìn kỹ điểm này.",

"04":
"Khi một điểm bị gắn cờ, chạy qua bốn câu hỏi.\n"
"Một, có khả thi không? Đơn cà phê hai trăm triệu ở quán lẻ là phi lý. Ở nhà phân phối sỉ thì bình thường.\n"
"Hai, đối chiếu nguồn. Có hoá đơn, có khách, có lịch sử giao hàng không? Điểm thật luôn truy được về một thực thể có thật.\n"
"Ba, hỏi người làm nghiệp vụ. Cả nhóm cãi nửa tiếng: lỗi hay gian lận? Bạn sale ló đầu vô: dạ, khách sỉ ạ.\n"
"Bốn, nếu thật, nó dạy bạn điều gì? Và nhớ: một điểm lệch là một câu hỏi. Lệch lặp lại mỗi tháng, là một câu trả lời.",

"05":
"[warm] Nên nhớ thế này. Điểm ngoại lệ không phải lỗi của biểu đồ. Nó là câu hỏi biểu đồ đang đặt cho bạn.\n"
"Trả lời câu hỏi đó trước, rồi mới quyết giữ hay bỏ. Xoá trước khi hiểu, là xoá luôn câu trả lời.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: beat sản phẩm. Claim dựa vi/dashboards/charts.md (Reference Lines: Calculate Average/Median),
# vi/ai-chat/metric-diagnostics.md (/metric-diagnostics chế độ Tập Trung Tỷ Trọng: vài đối tượng cá biệt chi phối),
# vi/ai-chat/skills-overview.md (/data-quality-profile: tỷ lệ NULL, độ duy nhất, giá trị ngoại lai).
# Không nói Semanio tự cắt outlier (đúng tinh thần blog: phơi bày, không che).
BEATS["04b"] = (
"[warm] Ở Semanio, không có nút tự cắt ngoại lệ cho đẹp số. Cách làm ngược lại: phơi ra để bạn điều tra.\n"
"Trên biểu đồ, thêm đường trung bình và đường trung vị cạnh nhau, khoảng hở hiện ra ngay.\n"
"Gọi chẩn đoán chỉ số, AI chỉ ra có phải vài khách cá biệt đang kéo cả con số không. Còn kiểm chất lượng bảng thì liệt kê giá trị ngoại lai để bạn soi nguồn.\n"
"Giữ hay bỏ vẫn là quyết định của bạn."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"IQR": "ai-kiu-a",
"viral": "vai-rồ",
"slide": "xờ-lai",
}
