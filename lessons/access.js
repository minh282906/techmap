LESSONS["access"] = [
    ["Dùng Access", "Using Access", [
      ["Truy vấn bằng SQL", "Querying with SQL",
        "Mở Create > Query Design rồi chọn SQL View. Access ghi ngày giữa hai dấu #.",
        "Open Create > Query Design and choose SQL View. Access puts dates between # signs.",
        [[`SELECT c.FullName, SUM(o.Total) AS Spent
FROM Customers AS c
INNER JOIN Orders AS o ON o.CustomerID = c.ID
WHERE o.OrderDate >= #2026-01-01#
GROUP BY c.FullName
ORDER BY SUM(o.Total) DESC;`, "", "sql"]]],
      ["Đọc file Access bằng Python", "Reading an Access file with Python",
        "Chạy trên Windows đã có driver Access. Tiện khi cần chuyển dữ liệu sang database khác.",
        "Runs on Windows with the Access driver installed. Handy for moving data to another database.",
        [[`import pyodbc

conn = pyodbc.connect(
    r"Driver={Microsoft Access Driver (*.mdb, *.accdb)};"
    r"DBQ=C:\\data\\shop.accdb;"
)
for row in conn.execute("SELECT ID, FullName FROM Customers"):
    print(row.ID, row.FullName)`, "", "python"]]]
    ]]
];
