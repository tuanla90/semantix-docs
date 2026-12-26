# Canonical voiceover per beat — video bản dài (blog ai-003 "Dual-Agent Debate").
# Nguồn: landing/src/content/blog/dual-agent-debate.md — tông "quán cafe / dàn anh gỡ rối cho đàn em" (xem STYLE.md).
# CHƯA thu voice: hình dựng theo timings ước lượng (chat-sample/tools/estimate_slug.py).
# "\n" = nhịp ngắt nghỉ. [tag] = delivery cue ElevenLabs v3.
# Số minh hoạ: quý này 2 tháng 800tr, quý trước 3 tháng 1.100tr (-27%); 2 tháng đầu quý trước 740tr (+8%). 3.200 - 900 = 2.300.
# Không dùng cặp 'tăng 40% -> 8%' của blog: so 2 tháng với 3 tháng thì số phải bị kéo THẤP, không thể kéo cao.

ORDER = ["00", "01", "02", "03", "04", "04b", "05"]

BEATS = {
"00":
"[thoughtful] Bạn hỏi AI: doanh thu quý này so với quý trước ra sao? Nó đáp liền: giảm hai mươi bảy phần trăm, nên cắt bớt ngân sách.\n"
"Câu chữ gọn gàng, giọng chắc nịch. Bạn chép vô slide, đem lên họp.\n"
"Mà quý này mới chạy được hai tháng. Nó đem hai tháng, so với ba tháng.\n"
"[confident] Số không bịa. Phép so thì sai. Và không ai trong phòng hỏi lại.",

"01":
"Vậy kêu nó tự kiểm tra? Nó đọc lại một lượt, rồi hay nói: đúng rồi đó.\n"
"Giống như cho học trò tự chấm bài của mình. Đã nghĩ sai, thì chấm cũng sai theo.\n"
"Ngoài đời, mình giải chuyện này lâu rồi. Kế toán lập sổ, kiểm toán cầm bút đỏ. Không phải vì kế toán dở. Mà vì người soát, được trả công để nghi.\n"
"Với AI cũng làm vậy được. Một con trả lời, một con chuyên đi tìm chỗ sai. Dân nghề gọi là dual agent debate.",

"02":
"Con thứ hai hỏi gì? Ba câu.\n"
"Một, có so cùng kỳ không? Hai tháng đầu quý trước là bảy trăm bốn mươi triệu. Quý này tám trăm. Không phải giảm hai mươi bảy, mà là tăng tám phần trăm.\n"
"Hai, lọc có đúng không? Báo cáo ghi ba nghìn hai trăm khách đang hoạt động. Nhưng chín trăm người trong đó, chỉ còn cái tài khoản, cả tháng không mua gì.\n"
"Ba, chia cho cái gì? Chuyển đổi mười hai phần trăm. Đơn chia cho lượt ghé, hay chia cho người đã bỏ giỏ?\n"
"Mấy lỗi này máy không báo đỏ. Câu lệnh vẫn chạy, bảng vẫn đẹp. Phải có người nghi mới thấy.",

"03":
"Nhưng hai AI cãi nhau, không phải cây đũa thần.\n"
"Hai đứa cùng đoán, cãi một hồi, vẫn có thể bắt tay nhau trên một con số sai.\n"
"Ra toà, hai bên cãi được là nhờ có luật. Trong dữ liệu, luật là định nghĩa. Doanh thu là gì, khách hoạt động là gì, viết sẵn ra.\n"
"Có cái đó, cãi là đối chiếu. Không có, cãi chỉ là to tiếng.",

"04":
"Cái này bạn làm được liền, với chatbot nào cũng được.\n"
"Bước một, chép câu trả lời, mở một cửa sổ chat mới. Đừng hỏi tiếp trong cửa sổ cũ, vì nó đang lỡ theo hướng đó rồi.\n"
"Bước hai, đừng hỏi: đúng chưa? Hỏi vậy nó dễ gật. Giao việc hẳn hoi: tìm cho tôi ba chỗ có thể sai.\n"
"Bước ba, dán định nghĩa vô. Doanh thu bên tôi tính như vầy, một quý là như vầy.\n"
"Nó bắt trúng, thì sửa. Nó bắt trật, thì bạn mất có một phút.",

"05":
"[warm] Lần tới AI trả lời trơn tru quá, khoan chép. Hỏi một câu: đã có ai cãi lại con số này chưa?\n"
"Chưa có, thì bạn cãi.\n"
"Thấy hữu ích thì theo dõi kênh. Mỗi tuần một khái niệm data, gỡ trong vài phút.",
}

# 04b: kỹ năng /validate-analysis, soát lỗi đo lường, cỡ mẫu, mẫu số trôi (vi/ai-chat/skills-overview.md 2.5); View SQL; định nghĩa metric.
# Docs KHÔNG mô tả hai agent tranh luận tự động, nên video chỉ nói lệnh người dùng tự gõ.
BEATS["04b"] = (
"[warm] Semanio có sẵn một lệnh để soi lại. Có câu trả lời rồi, gõ validate analysis.\n"
"Nó rà cách tính: số đo có chuẩn không, mẫu có đủ không, mẫu số có bị trôi không.\n"
"Doanh thu tính sao, thì ghi sẵn trong phần định nghĩa. Nghi chỗ nào, mở câu SQL ra xem.\n"
"Soi xong vẫn có thể sót. Người ký tên dưới báo cáo, vẫn là bạn."
)

PRON = {
"Semanio": "Xê-ma-ni-ô",
"AI": "ây-ai",
"SQL": "ét quy eo",
"dual agent debate": "điu-ồ ây-chần đi-bết",
"validate analysis": "va-li-đết ơ-na-li-xịt",
"chatbot": "chát-bót",
"slide": "xlai"
}
