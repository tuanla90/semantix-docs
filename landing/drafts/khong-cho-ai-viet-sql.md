---
title: "Mình từng để AI viết SQL cho người dùng. Giờ mình cấm"
code: "ai-010"
description: "Mình từng tin chỉ cần rào kỹ là AI viết SQL được. Làm lâu mới thấy khâu kiểm còn khó hơn khâu viết. Vì sao mình cho AI điền phiếu, và cái giá của nó."
pubDate: 2027-01-07
category: "AI & Công Nghệ"
readTime: 7
author: "Lê Anh Tuấn"
featured: false
cover: "/blog/covers/khong-cho-ai-viet-sql.png"
coverAlt: "Câu hỏi đi qua phiếu có ô sẵn rồi mới thành câu SQL"
---

Chị quản lý vùng gõ vào ô chat: "Doanh thu miền Bắc tháng 11?" Máy trả lời 4,2 tỷ. Chiều, chị hỏi lại để chép vào slide, lần này gõ "Tháng 11 miền Bắc bán được bao nhiêu?". Máy trả lời 4,5 tỷ.

Mở hai câu SQL ra xem thì câu đầu có bỏ đơn huỷ, câu sau quên. Cả hai chạy trơn tru. *(Tình huống và con số là ví dụ minh hoạ, nhưng ai từng nối AI vào database chắc đã gặp một phiên bản của nó.)*

Mình từng nghĩ chuyện này chữa được bằng cách rào cho kỹ. Bây giờ, trong công cụ mình đang làm, AI không được viết một dòng SQL nào.

## Mình đã từng bênh cách cũ

Mình có hẳn một bài về [kiến trúc bốn lớp cho AI viết SQL](/blog/kien-truc-text2sql-4-lop/): hiểu câu hỏi, dò vào từ điển nghiệp vụ, sinh SQL trong khung ràng buộc, rồi kiểm lại trước khi chạy. Bài đó vẫn đứng được. Nếu bạn buộc phải để AI viết SQL thì bốn lớp ấy là mức tối thiểu.

Chỗ mình đánh giá thấp là lớp cuối. Viết ra chữ "kiểm lại" thì nhanh, còn làm thì mỗi lần vá xong một lỗ lại lòi ra lỗ khác.

## Kiểm một câu SQL khó hơn viết ra nó

Thử đóng vai người gác cổng. AI đưa bạn một câu SQL dài bốn mươi dòng, bạn phải trả lời ba câu trước khi cho chạy:

- Câu này có đọc cột nào người hỏi không được xem, ví dụ giá vốn, qua một tên gọi tắt nào đó không?
- Điều kiện "chỉ miền Bắc" có áp vào mọi bảng bên trong không, hay chỉ áp ở lớp ngoài?
- Chỗ nối bảng có làm một đơn bị đếm nhiều lần không?

Cùng một ý, SQL có hàng chục cách viết: truy vấn lồng nhau, bảng tạm, đặt tên tắt, gộp trước hay gộp sau. Muốn kiểm cho chắc, bạn phải viết một chương trình đọc hiểu được tất cả các kiểu đó. Mà nếu đã hiểu tới mức ấy thì bạn thừa sức tự dựng câu SQL từ đầu, khỏi cần nhờ AI viết rồi ngồi soi.

## Cái cửa phụ luôn đông khách

Có một phương án nghe hợp lý: câu dễ thì đi đường an toàn, câu khó quá mới cho AI tự viết SQL. Mình đã cân nhắc rồi bỏ.

Câu khó là câu có nhiều bảng, nhiều điều kiện, so kỳ chồng lên xếp hạng. Đó cũng là câu dễ sai nhất và khó kiểm nhất. Mở cửa phụ cho riêng nhóm này nghĩa là bỏ gác đúng chỗ cần gác. Thêm nữa, đã có cửa phụ thì AI sẽ đi cửa phụ mỗi khi gặp khó, và bạn không biết hôm nay câu trả lời tới từ cửa nào.

## Đổi sang điền phiếu

Ra quầy ngân hàng chuyển tiền, bạn điền một tờ phiếu: người nhận, số tài khoản, số tiền. Bạn không bước vào trong tự gõ lên hệ thống. Điền thiếu ô nào, giao dịch viên trả lại, chỉ đúng ô đó.

AI trong Semanio, công cụ mình đang làm, cũng chỉ được điền phiếu. Câu hỏi của chị quản lý vùng thành một tờ phiếu cỡ như này (rút gọn cho dễ đọc):

```json
{
  "chi_so": "doanh_thu",
  "khoang_ngay": "tháng 11/2026",
  "loc": { "mien": "Bắc" },
  "chia_theo": null
}
```

Ô `chi_so` chỉ nhận thứ đã khai sẵn trong bộ dữ liệu. Phiếu không có ô nào nhận SQL. Điền xong, một đoạn code cố định đọc phiếu và dựng câu SQL. Phần loại đơn huỷ nằm trong định nghĩa `doanh_thu`, do người khai, nên AI không có cơ hội quên.

Hai cách hỏi của chị quản lý vùng, nếu AI hiểu như nhau, sẽ ra cùng một tờ phiếu và cùng một con số.

Con số trong câu trả lời cũng vậy. AI viết lời văn và chừa chỗ trống, code lấy số từ kết quả truy vấn điền vào. Nó không có dịp chép nhầm 4,2 thành 4,5.

## Cái giá phải trả

Cách này không miễn phí, và bạn nên biết trước khi khen nó.

Thứ nhất, có những câu máy **không trả lời được**. Câu hỏi cần một phép tính chưa có ô trên phiếu thì nó phải nói thẳng là chưa làm được và thiếu cái gì. AI viết SQL tự do thì câu nào cũng đáp, kể cả những câu đáng lẽ nên im.

Thứ hai, AI vẫn có thể **điền sai phiếu**. Bạn hỏi doanh thu, trong bộ dữ liệu có cả doanh thu gộp và doanh thu thuần, nó chọn nhầm thì số vẫn sai. Được cái tờ phiếu ngắn, đọc bằng mắt thường được. "Doanh thu gộp, miền Bắc, tháng 11": chị quản lý vùng nhìn là biết nhầm. Bốn mươi dòng SQL thì chị chịu. Chỗ nào hiểu được hai nghĩa thì tốt nhất là [AI biết hỏi lại](/blog/ai-biet-hoi-lai/).

Thứ ba, người ta phải ngồi khai định nghĩa trước. Không ai làm hộ bạn được chuyện "doanh thu công ty mình trừ những khoản gì".

## Vậy AI viết SQL là đồ bỏ?

Không hề. Bạn là analyst, đọc được SQL, thì cứ để AI viết nháp cho nhanh. Bạn là người gác cổng, bạn thấy nó quên đơn huỷ thì bạn sửa.

Chuyện khác hẳn khi người nhận con số không đọc được SQL. Chị quản lý vùng, kế toán, chủ shop chỉ thấy "4,5 tỷ" và tin. Với họ, đừng đặt một câu SQL chưa ai soát phía sau con số rồi gọi đó là câu trả lời.

Nếu bạn đang chọn công cụ hỏi đáp dữ liệu, hỏi người bán mấy câu này:

1. AI viết SQL, hay chỉ chọn trong danh sách đã khai?
2. Gặp câu khó, có đường nào cho nó tự viết không?
3. Hỏi cùng một ý bằng ba cách, có ra ba con số không? Bảo họ làm thử trước mặt bạn.
4. Câu nào nó từ chối trả lời? Nếu họ bảo "không có câu nào", bạn nên hỏi thêm.

## Tóm lại

| | AI viết SQL có rào | AI điền phiếu |
|---|---|---|
| AI tạo ra | Một câu SQL, mỗi lần mỗi kiểu | Một tờ phiếu có ô sẵn |
| Khâu kiểm | Phải đọc hiểu SQL tự do | So từng ô với danh sách đã khai |
| Câu khó, câu lạ | Vẫn cố trả lời | Nói thiếu gì, hoặc hỏi lại |
| Khi hiểu sai câu hỏi | Lỗi chìm trong SQL | Đọc phiếu là thấy |
| Hợp với | Người đọc được SQL | Người chỉ nhận con số |

Mình không dám nói đây là cách cuối cùng. Nhưng nếu phải chọn giữa một công cụ đôi khi nói "chưa làm được" và một công cụ câu nào cũng có số, mình biết mình muốn đưa cái nào cho sếp.

---

*Đọc tiếp: [vì sao AI viết SQL gần như không lỗi mà vẫn ra số sai](/blog/text-to-sql/), hoặc [xây Semantic Layer đầu tiên](/blog/xay-semantic-layer-dau-tien/) để có danh sách định nghĩa cho AI chọn.*
