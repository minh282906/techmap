LESSONS["tableau"] = [
    ["Dùng Tableau", "Using Tableau", [
      ["Dựng biểu đồ đầu tiên", "Your first chart",
        "Cột xanh dương để chia nhóm, cột xanh lá để đo. Đổi loại biểu đồ bằng bảng Show Me.",
        "Blue fields split into groups and green fields measure. Switch chart types with Show Me.",
        [[`Columns:  MONTH(Order Date)
Rows:     SUM(Sales)
Color:    Region
Filters:  YEAR(Order Date) = 2026`, "", "text"]]],
      ["Trường tự tính", "Calculated fields",
        "Gộp trước rồi mới chia, nếu không tỉ lệ sẽ sai khi lên mức tổng.",
        "Aggregate before dividing, or the ratio is wrong at the total level.",
        [[`// Profit ratio
SUM([Profit]) / SUM([Sales])

// Order size
IF [Sales] >= 1000 THEN "Large" ELSE "Small" END`, "", "tableau"]]],
      ["Tính ở mức khác với biểu đồ", "Calculating at another level",
        "FIXED tính theo đúng cột bạn ghi, không theo cột đang đặt trên biểu đồ.",
        "FIXED calculates by the columns you name, whatever is on the chart.",
        [[`// Sales per region, whatever the chart shows
{ FIXED [Region] : SUM([Sales]) }

// First order date of each customer
{ FIXED [Customer ID] : MIN([Order Date]) }`, "", "tableau"]]]
    ]]
];
