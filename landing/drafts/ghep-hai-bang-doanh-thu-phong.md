---
title: "Ghép hai bảng xong doanh thu phồng gấp ba, không ai báo lỗi"
code: "kt-046"
description: "Ghép bảng đơn hàng với bảng chi quảng cáo theo ngày, 2 triệu doanh thu thành 6 triệu mà không ô nào báo lỗi. Cách phát hiện trong một phút và ghép lại cho đúng."
pubDate: 2027-01-05
category: "Kiến Thức Nền Tảng"
readTime: 7
author: "Lê Anh Tuấn"
featured: false
cover: "/blog/covers/ghep-hai-bang-doanh-thu-phong.png"
coverAlt: "Bốn đơn hàng ghép với ba chiến dịch quảng cáo thành mười hai dòng"
---

Bạn chạy quảng cáo cần tính một con số quen: mỗi đồng chi ra thu về mấy đồng. Doanh thu nằm ở file đơn hàng, tiền chi nằm ở file tải từ trình quản lý quảng cáo. Hai file đều có cột ngày, thế là bạn ghép chúng lại theo ngày. Phần mềm chạy êm, bảng ra đẹp, chẳng có ô nào `#N/A`.

Cuối tháng kế toán hỏi: "Sao doanh thu bên em gấp ba bên chị?"

Dữ liệu gốc của cả hai đều đúng. Con số hỏng ngay lúc ghép, và phần mềm không có lý do gì để kêu, vì nó đã làm y như bạn bảo.

## Bốn đơn, ba chiến dịch, mười hai dòng

Lấy một ngày cho dễ nhìn *(số trong bài là ví dụ minh hoạ)*. Ngày 5/12 shop có bốn đơn:

| Ngày | Mã đơn | Doanh thu |
|---|---|---|
| 5/12 | A01 | 300.000 |
| 5/12 | A02 | 450.000 |
| 5/12 | A03 | 550.000 |
| 5/12 | A04 | 700.000 |

Cùng ngày đó shop chạy ba chiến dịch:

| Ngày | Chiến dịch | Tiền chi |
|---|---|---|
| 5/12 | Săn sale | 400.000 |
| 5/12 | Khách cũ | 300.000 |
| 5/12 | Video mới | 200.000 |

Doanh thu 2.000.000, chi 900.000. Mỗi đồng quảng cáo thu về khoảng 2,2 đồng.

Giờ ghép theo cột Ngày bằng lệnh `JOIN` (nối hai bảng theo cột chung) trong SQL, hoặc nút Merge trong Power Query. Máy lấy đơn A01, đi tìm mọi dòng bên kia có ngày 5/12, thấy ba dòng, nên chép A01 ra ba lần. Đơn A02 cũng vậy. Bốn đơn nhân ba chiến dịch thành **mười hai dòng**.

| | Đúng | Sau khi ghép |
|---|---|---|
| Số dòng | 4 đơn, 3 chiến dịch | 12 |
| Doanh thu | 2.000.000 | 6.000.000 |
| Tiền chi | 900.000 | 3.600.000 |
| Thu về trên một đồng chi | 2,2 | 1,7 |

Để ý dòng cuối. Doanh thu phồng gấp ba, tiền chi phồng gấp bốn, chia cho nhau lại ra 1,7. Con số đó trông hợp lý quá, chẳng ai giật mình. Nếu bạn chỉ báo cáo tỷ lệ mà không để hai số gốc bên cạnh, cái sai này có thể sống cả năm.

## Dùng VLOOKUP thì có thoát không?

Dân Sheets hay nghĩ mình an toàn, vì `VLOOKUP` không đẻ thêm dòng. Đúng là không đẻ dòng, nhưng nó sai kiểu khác.

Bạn đứng ở bảng đơn hàng, kéo `VLOOKUP` lấy tiền chi theo ngày. Hàm này gặp dòng khớp đầu tiên là dừng, nên cả bốn đơn đều nhận 400.000 của chiến dịch Săn sale. Hai chiến dịch còn lại biến mất. Cộng cột đó lên được 1.600.000, trong khi tiền chi thật là 900.000.

Vậy là cùng hai file, ba cách ghép cho ba con số tiền chi: 900.000, 1.600.000 và 3.600.000. Chỉ có số đầu tiên đúng.

## Gốc của vấn đề: mỗi dòng đang kể chuyện gì

Hình dung bạn có danh sách học sinh và danh sách phụ huynh của một lớp, ghép với nhau theo tên lớp. Em nào cũng bị ghép với phụ huynh của cả lớp. Muốn đúng, bạn phải ghép theo từng em.

Bảng đơn hàng có mỗi dòng là *một đơn*. Bảng quảng cáo có mỗi dòng là *một chiến dịch trong một ngày*. Dân dữ liệu gọi cái "mỗi dòng là gì" này là **grain** (độ mịn của bảng). Hai bảng khác độ mịn mà ghép thẳng bằng cột Ngày, thì một ngày bên này có nhiều dòng, bên kia cũng nhiều dòng, và máy bày ra đủ mọi cặp.

Ghép an toàn khi **ít nhất một bên có cột ghép không lặp lại**. Đơn hàng ghép với danh sách cửa hàng thì yên tâm: mỗi mã cửa hàng xuất hiện một lần trong danh sách, đơn nào cũng tìm được đúng một dòng. *(Vì sao nên tách bảng số đo với bảng mô tả ngay từ đầu, mình viết ở [bảng fact và bảng dimension](/blog/data-modeling-fact-dimension/).)*

## Ba phép thử mất một phút

Làm trước khi gửi báo cáo, lúc nào vừa ghép bảng xong:

1. **Đếm dòng trước và sau.** Bảng đơn có 1.200 dòng, ghép xong thành 3.100 thì dừng lại.
2. **Cộng lại một cột tiền.** Tổng doanh thu sau khi ghép phải bằng tổng trong file gốc. Phép thử này còn bắt được cả trường hợp mất dòng.
3. **Kiểm cột ghép có lặp không.** Trong bảng mà bạn tra sang, chạy công thức này với cột dùng để ghép:

```
=COUNTA(A2:A) - COUNTUNIQUE(A2:A)
```

Ra 0 thì mỗi giá trị xuất hiện một lần, cứ ghép. Ra số lớn hơn 0 thì phải gộp bảng đó lại trước.

## Cách ghép cho đúng: gộp trước, ghép sau

Đưa cả hai bảng về cùng độ mịn rồi mới đặt cạnh nhau. Ở đây là mỗi ngày một dòng.

Tạo một trang mới, cột A liệt kê các ngày trong tháng. Cột B lấy doanh thu, cột C lấy tiền chi (trong hai trang gốc, cột A là ngày, cột C là số tiền):

```
=SUMIFS(DonHang!C:C; DonHang!A:A; A2)
=SUMIFS(QuangCao!C:C; QuangCao!A:A; A2)
```

Ngày 5/12 giờ chỉ còn một dòng: 2.000.000 và 900.000. Chia nhau ra 2,2.

Nhớ tự gõ danh sách ngày cho đủ, đừng lấy từ bảng đơn hàng. Hôm nào có chạy quảng cáo mà không có đơn thì bảng đơn không có ngày đó, tiền chi hôm ấy sẽ rơi mất.

Có một cách chữa nhìn thì thông minh mà lại gài thêm bẫy: để nguyên mười hai dòng rồi dùng `SUM(DISTINCT doanh_thu)` cho nó bỏ số trùng. Hôm nào có hai đơn cùng 450.000, máy tưởng là một và bỏ luôn một đơn thật.

Còn nếu bạn muốn biết *từng chiến dịch* mang về bao nhiêu, gộp theo ngày không trả lời được. Bạn cần đơn hàng có ghi nó tới từ chiến dịch nào, và chuyện ai được nhận công thì lại là [một câu chuyện dài khác](/blog/marketing-do-roi-ads/).

## Khi giao việc ghép bảng cho máy

AI viết SQL cũng ngã đúng chỗ này, mình đã kể trong [LLM bịa ra SQL](/blog/llm-bia-sql/). Vì vậy khi làm Semanio, công cụ hỏi đáp dữ liệu của mình, mình đặt luật cho phần ghép bảng: chỉ nối theo chiều nhiều dòng về một dòng, còn hai bảng cùng có số đo thì gộp riêng từng bảng rồi mới ghép. Gặp hai đường nối tới cùng một bảng thì nó báo lỗi để bạn chọn. Bạn vẫn phải khai đúng cột nào nối với cột nào, máy không đoán thay được.

## Tóm lại

| Dấu hiệu | Chuyện gì đang xảy ra | Làm gì |
|---|---|---|
| Ghép xong số dòng tăng | Cột ghép bị lặp ở cả hai bên | Gộp mỗi bảng về cùng độ mịn trước |
| Tổng tiền khác file gốc | Dòng bị chép thêm hoặc bị rơi | So tổng trước và sau khi ghép |
| VLOOKUP ra cùng một số ở mọi dòng | Hàm chỉ lấy dòng khớp đầu tiên | Đổi sang `SUMIFS` |
| Tỷ lệ đẹp nhưng không ai thấy số gốc | Tử và mẫu cùng phồng | Để doanh thu và tiền chi cạnh tỷ lệ |

Mở lại file báo cáo quảng cáo tháng trước, cộng cột doanh thu và so với file đơn hàng gốc. Nếu hai số khớp, bạn mất một phút. Nếu lệch, bạn vừa tránh được một tháng ra quyết định theo số sai.

---

*Đọc tiếp: [đo hiệu quả quảng cáo cho đúng](/blog/marketing-do-roi-ads/), hoặc [bảng fact và bảng dimension](/blog/data-modeling-fact-dimension/) để sắp dữ liệu gọn từ gốc.*
