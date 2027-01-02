LESSONS["excel"] = [
    ["Dùng Excel để phân tích dữ liệu", "Using Excel for data analysis", [
      ["Tra cứu và tính có điều kiện", "Lookups and conditional sums",
        "Ba hàm dùng nhiều nhất. `XLOOKUP` cần Excel 2021 trở lên hoặc Microsoft 365.",
        "The three most used functions. `XLOOKUP` needs Excel 2021 or later, or Microsoft 365.",
        [[`=XLOOKUP(A2, Products[Id], Products[Price], "Not found")

=SUMIFS(Sales[Amount], Sales[Region], "North", Sales[Year], 2026)

=FILTER(Sales, Sales[Amount] > 1000, "None")`, "", "excel"]]],
      ["Gộp bằng PivotTable", "Summarising with a PivotTable",
        "Dữ liệu phải có đúng một hàng tiêu đề. Nếu cột số bị đếm thay vì cộng, tức là Excel đang hiểu nó là chữ.",
        "The data needs exactly one header row. If a number column is counted instead of summed, Excel is reading it as text.",
        [[`1. Click any cell in the data
2. Insert > PivotTable > New Worksheet > OK
3. Rows:    Region
   Columns: Month
   Values:  Sum of Amount`, "", "text"]]],
      ["Làm sạch bằng Power Query", "Cleaning with Power Query",
        "Mỗi lần bấm là một bước được ghi lại bằng ngôn ngữ M. Có file mới thì bấm Refresh là chạy lại hết.",
        "Each click is saved as a step in the M language. When a new file arrives, Refresh reruns them all.",
        [[`let
  Source = Csv.Document(File.Contents("C:\\data\\sales.csv"), [Delimiter = ",", Encoding = 65001]),
  Headers = Table.PromoteHeaders(Source),
  Typed = Table.TransformColumnTypes(Headers, {{"Id", type text}, {"Amount", type number}}),
  Clean = Table.SelectRows(Typed, each [Amount] <> null)
in
  Clean`, "", "powerquery"]]]
    ]]
];
