LESSONS["duckdb"] = [
    ["Dùng DuckDB", "Using DuckDB", [
      ["Hỏi thẳng file CSV", "Querying a CSV directly",
        "Tên file đặt ở chỗ tên bảng. Kiểu dữ liệu được tự đoán.",
        "Put the file name where a table name would go. Column types are guessed for you.",
        [[`SELECT city, COUNT(*) AS orders, SUM(total) AS revenue
FROM 'orders.csv'
GROUP BY city
ORDER BY revenue DESC;`, "", "sql"],
        [`duckdb -c "SELECT COUNT(*) FROM 'orders/*.parquet'"`, "", "sh"]]],
      ["Dùng trong Python", "In Python",
        "DuckDB thấy luôn biến DataFrame trong code. `.df()` trả kết quả về pandas.",
        "DuckDB sees DataFrame variables in your code. `.df()` returns the result to pandas.",
        [[`import duckdb
import pandas as pd

orders = pd.DataFrame({"city": ["Hanoi", "Hue", "Hanoi"], "total": [50, 20, 30]})

result = duckdb.sql("""
    SELECT city, SUM(total) AS revenue
    FROM orders
    GROUP BY city
    ORDER BY revenue DESC
""").df()
print(result)`, "", "python"]]],
      ["Đổi CSV sang Parquet", "Turning CSV into Parquet",
        "File Parquet nhỏ hơn và đọc nhanh hơn nhiều, vì lưu theo cột và có nén.",
        "Parquet files are smaller and much faster to read, since they are stored by column and compressed.",
        [[`COPY (SELECT * FROM 'orders.csv')
TO 'orders.parquet' (FORMAT parquet);`, "", "sql"]]]
    ]]
];
