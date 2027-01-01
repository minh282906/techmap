LESSONS["sql"] = [
    ["Truy vấn", "Querying", [
      ["Lọc và sắp xếp", "Filtering and sorting",
        "Câu lệnh đọc gần như tiếng Anh. `LIMIT` giữ cho kết quả ngắn khi đang thử.",
        "A statement reads almost like English. `LIMIT` keeps results short while you experiment.",
        [[`SELECT name, price
FROM products
WHERE price < 200000 AND stock > 0
ORDER BY price DESC
LIMIT 10;`, "", "sql"]]],
      ["Ghép bảng rồi tính tổng", "Joining tables and adding up",
        "`JOIN` ghép dòng của hai bảng theo khóa. `LEFT JOIN` giữ cả khách chưa mua gì. `HAVING` lọc sau khi đã gộp nhóm.",
        "`JOIN` matches rows of two tables by key. `LEFT JOIN` also keeps customers with no orders. `HAVING` filters after grouping.",
        [[`SELECT c.name, COUNT(o.id) AS orders, SUM(o.total) AS spent
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.created_at >= '2026-01-01'
GROUP BY c.id, c.name
HAVING SUM(o.total) > 1000000
ORDER BY spent DESC;`, "", "sql"]]],
      ["So sánh trong từng nhóm", "Comparing within each group",
        "Window function tính theo nhóm mà vẫn giữ từng dòng. Ở đây là sản phẩm đắt nhất của mỗi loại. `WITH` đặt tên cho bước trung gian.",
        "A window function works per group but keeps each row. Here it finds the dearest product in each category. `WITH` names a step in between.",
        [[`WITH ranked AS (
  SELECT name, category, price,
         ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS place
  FROM products
)
SELECT name, category, price
FROM ranked
WHERE place = 1;`, "", "sql"]]],
      ["Sửa dữ liệu an toàn", "Changing data safely",
        "Mở transaction, sửa, kiểm tra, rồi mới `COMMIT`. Thấy sai thì `ROLLBACK` là về như cũ.",
        "Open a transaction, change, check, then `COMMIT`. If something looks wrong, `ROLLBACK` undoes it.",
        [[`BEGIN;
UPDATE accounts SET balance = balance - 50000 WHERE id = 1;
UPDATE accounts SET balance = balance + 50000 WHERE id = 2;
SELECT id, balance FROM accounts WHERE id IN (1, 2);
COMMIT;`, "", "sql"]]]
    ]]
];
