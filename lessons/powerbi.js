LESSONS["powerbi"] = [
    ["Dùng Power BI", "Using Power BI", [
      ["Từ file tới báo cáo đầu tiên", "From a file to your first report",
        "Làm theo đúng thứ tự này. Bỏ qua bước làm sạch thì số liệu sai ngay từ đầu.",
        "Follow this order. Skip the cleaning step and the numbers are wrong from the start.",
        [[`1. Get data          choose Excel, CSV or a database
2. Transform data    fix types, remove empty rows (Power Query)
3. Model view        link tables by their id columns
4. Report view       drag fields onto charts
5. Publish           send it to the Power BI service`, "", "text"]]],
      ["Viết measure bằng DAX", "Writing measures in DAX",
        "Measure là công thức tính lại theo bộ lọc đang chọn. Dùng `DIVIDE` để không bị lỗi khi chia cho 0.",
        "A measure recalculates for whatever filter is active. Use `DIVIDE` so dividing by zero does not fail.",
        [[`Total Sales = SUM(Sales[Amount])

Average Order =
DIVIDE([Total Sales], DISTINCTCOUNT(Sales[OrderId]))`, "", "dax"]]],
      ["So với cùng kỳ năm trước", "Comparing with last year",
        "Cần một bảng ngày riêng, nối với bảng bán hàng qua cột ngày.",
        "You need a separate date table linked to sales by its date column.",
        [[`Sales Last Year =
CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Dates[Date]))

Growth % =
DIVIDE([Total Sales] - [Sales Last Year], [Sales Last Year])`, "", "dax"]]],
      ["Đưa báo cáo lên Git", "Keeping reports in Git",
        "Lưu dạng dự án `.pbip` thay cho `.pbix`. File cache đã được loại sẵn trong .gitignore.",
        "Save as a `.pbip` project instead of `.pbix`. The cache file is already in the generated .gitignore.",
        [[`Project/
  Sales.Report/
  Sales.SemanticModel/
  .gitignore
  Sales.pbip`, "", "text"]]]
    ]]
];
