---
title: "Mùng 10 đã báo giảm 69%: bẫy so sánh doanh thu tháng dở"
code: "pt-056"
description: "Mới mùng 10, dashboard đã báo doanh thu giảm 69% so với tháng trước. Shop vẫn bán đều. Lỗi nằm ở phép so, sửa được ngay trong Google Sheets."
pubDate: 2026-12-30
category: "Phân Tích Dữ Liệu"
readTime: 7
author: "Lê Anh Tuấn"
featured: false
cover: "/blog/covers/so-thang-dang-do.png"
coverAlt: "Hai đường doanh thu cộng dồn của tháng 11 và tháng 12, đường tháng 12 mới đi tới ngày 10"
---

Sáng 11/12, chị chủ shop mở dashboard. Thẻ doanh thu tháng này ghi 290 triệu, bên cạnh là mũi tên đỏ: **giảm 69% so với tháng trước**. Chị nhắn vào nhóm Zalo của cả đội: "Tháng này sao thế các em?"

Cả đội cuống lên. Bạn chạy quảng cáo xin thêm ngân sách, bạn bán hàng đề xuất giảm giá cuối tuần. Tới chiều mới có người để ý: tháng 11 có 30 ngày, còn tháng 12 mới đi được 10 ngày.

Phép so đó lấy 10 ngày đặt cạnh 30 ngày. Đầu tháng nào nó cũng báo giảm, kể cả tháng bán tốt nhất năm. *(Shop và các con số trong bài là ví dụ minh hoạ, còn lịch là lịch thật của tháng 11 và 12/2026.)*

## Bước 1: so cùng số ngày

Cách sửa đầu tiên ai cũng nghĩ ra: tháng này tính tới ngày 10 thì tháng trước cũng chỉ lấy tới ngày 10. Dân làm số gọi con số này là **MTD** (month-to-date, luỹ kế từ đầu tháng tới nay).

| Cách so | Tháng 11 | Tháng 12 | Chênh lệch |
|---|---|---|---|
| 10 ngày với cả tháng | 930 triệu | 290 triệu | -69% |
| 10 ngày với 10 ngày | 310 triệu | 290 triệu | -6% |

Từ giảm 69% về giảm 6%. Đỡ hoảng hẳn, nhưng 6% vẫn là một con số khiến người ta muốn làm gì đó. Khoan đã.

## Bước 2: đếm xem mỗi bên có mấy ngày cuối tuần

Shop này ngày thường bán 25 triệu, thứ Bảy và Chủ nhật bán 45 triệu. Mở lịch ra đếm:

- Từ 1/11 tới 10/11 có **ba** ngày cuối tuần, vì mùng 1 rơi đúng Chủ nhật.
- Từ 1/12 tới 10/12 chỉ có **hai** ngày cuối tuần.

Tháng 11 hơn đúng một ngày cuối tuần, tức là hơn 20 triệu. Khoản "giảm 6%" nằm trọn ở đó. Sức bán của shop không đổi một đồng nào.

Vẽ cộng dồn từng ngày thì thấy rõ hơn:

<div class="viz">
<div class="viz-chart" data-chart="line" data-chart-data='{"xLabels":["1","2","3","4","5","6","7","8","9","10"],"yUnit":" tr","series":[{"name":"Tháng 11","values":[45,70,95,120,145,170,215,260,285,310],"color":"#64748b","dashed":true,"endLabel":true},{"name":"Tháng 12","values":[25,50,75,100,145,190,215,240,265,290],"color":"#22d3ee","endLabel":true}]}'></div>
<div class="viz-caption">Doanh thu cộng dồn 10 ngày đầu tháng (số minh hoạ). Ngày 6, tháng 12 đang dẫn. Ngày 10, tháng 12 lại thua. Sức bán hai tháng như nhau.</div>
</div>

Hết ngày 6, tháng 12 đang hơn tháng 11 tới 12%. Bốn ngày sau thành kém 6%. Ai xem báo cáo ngày 6 thì ăn mừng, ai xem ngày 10 thì lo, mà cả hai đang nhìn cùng một shop bán đều như nhau.

Muốn khử chỗ lệch này, lùi đúng **28 ngày** thay vì lùi một tháng. Bốn tuần chẵn thì thứ Ba so với thứ Ba, thứ Bảy so với thứ Bảy. Từ 1/12 tới 10/12 lùi 28 ngày thành 3/11 tới 12/11, cả hai bên đều có hai ngày cuối tuần, đều 290 triệu.

Lùi kiểu này nhớ ngó xem có dính ngày sale lớn không. Khoảng 3/11 tới 12/11 ôm trọn ngày 11/11. Shop trong ví dụ không chạy sale nên không sao, shop bạn có chạy thì phải bỏ ngày đó ra khỏi cả hai bên hoặc ghi chú rõ.

## Bước 3: đơn đã "chín" chưa?

Chỗ này nhiều người làm báo cáo lâu năm vẫn dính. Nếu doanh thu của bạn chỉ tính **đơn giao thành công**, thì 10 ngày đầu tháng 11 xem vào giữa tháng 12 đã giao xong từ lâu. Còn đơn đặt ngày 8, 9, 10/12 thì phần lớn đang nằm trên xe của shipper.

Một bên là đơn đã chín, một bên còn xanh. Tháng này sẽ thua, và vài hôm sau con số tự nhích lên mà chẳng ai làm gì. Có hai cách xử lý:

- Trong tháng thì theo dõi bằng **đơn đặt**, cuối tháng chốt sổ bằng đơn giao thành công.
- Hoặc chừa lại vài ngày cuối. Nếu đơn của bạn thường giao trong 4 ngày thì ngày 11 chỉ nên so tới hết ngày 6.

Đây cũng là nguyên tắc khi đọc [cohort](/blog/cohort-analysis/): chỉ so các nhóm khách ở cùng tuổi đời.

## Đừng vội nhân lên cho đủ tháng

Có người chọn đường khác: lấy số hiện tại chia cho số ngày đã qua, nhân với số ngày trong tháng. Tiếng Anh gọi là **run rate** (tốc độ hiện tại kéo dài ra cả kỳ). Nhanh gọn, và dễ trật vào đầu tháng.

Hết ngày 4/12, shop bán được 100 triệu. Nhân lên cho 31 ngày thì ra 775 triệu. Nếu shop bán đều như cũ tới cuối tháng, con số thật sẽ là 935 triệu. Hụt 17% chỉ vì bốn ngày đầu tháng 12 đều là ngày thường, chưa có cuối tuần nào.

Muốn ước cả tháng, đếm số ngày thường và số ngày cuối tuần còn lại rồi nhân riêng từng loại. Tháng có [mùa vụ như Tết](/blog/mua-vu-tet-seasonality/) thì phải tính thêm phần mùa vụ nữa.

## Làm trong Google Sheets

Cột A là ngày bán, cột B là doanh thu. Tháng này tới hết ngày 10:

```
=SUMIFS(B:B; A:A; ">="&DATE(2026;12;1); A:A; "<"&DATE(2026;12;11))
```

Cùng khoảng đó lùi 28 ngày:

```
=SUMIFS(B:B; A:A; ">="&DATE(2026;12;1)-28; A:A; "<"&DATE(2026;12;11)-28)
```

Để ý dấu `<` với ngày 11, chứ đừng viết `<=` với ngày 10. Nếu cột ngày có kèm giờ, `<=` ngày 10 sẽ dừng ở 0 giờ sáng và bỏ rơi gần như cả ngày 10.

Cũng đừng tính ngày hôm nay. Mở báo cáo lúc 9 giờ sáng thì hôm nay mới có vài đơn, trong khi ngày tương ứng của kỳ trước đã đủ 24 tiếng.

## Semanio đang làm tới đâu

Mình đang xây Semanio, công cụ hỏi đáp dữ liệu bằng tiếng Việt, và phép so kỳ là chỗ mình phải nghĩ kỹ. Bạn chọn trọn tháng 11 thì máy so với trọn tháng 10, đủ 31 ngày. Tháng đang dở thì máy chỉ lấy phần tương ứng của tháng trước.

Hai việc nó chưa làm hộ bạn: cân số ngày cuối tuần, và bỏ ngày hôm nay ra khỏi "tháng này". Hai chỗ đó bạn vẫn phải tự để mắt.

## Tóm lại

| Trước khi tin mũi tên đỏ | Hỏi câu này |
|---|---|
| Tháng này mới đi được mấy ngày? | Kỳ trước có lấy đúng từng ấy ngày không? |
| Mỗi bên có mấy ngày cuối tuần? | Lùi 28 ngày thì chênh lệch còn không? |
| Doanh thu tính theo đơn đặt hay đơn đã giao? | Đơn mấy ngày cuối đã kịp giao chưa? |
| Hôm nay có nằm trong số không? | Tính tới hết hôm qua thì sao? |

Lần tới thấy mũi tên đỏ đầu tháng, hãy mở lịch trước khi mở nhóm Zalo.

---

*Đọc tiếp: [MoM, YoY và những cái bẫy khi đọc tăng trưởng](/blog/doc-tang-truong-mom-yoy/), hoặc [tín hiệu và nhiễu](/blog/tin-hieu-vs-nhieu/) để biết lúc nào một cú tụt đáng lo thật.*
