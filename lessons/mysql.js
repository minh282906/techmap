LESSONS["mysql"] = [
    ["Dùng MySQL", "Using MySQL", [
      ["Bảng và charset", "Tables and charset",
        "Dùng `utf8mb4`, bảng mã `utf8` cũ của MySQL chỉ chứa ba byte nên không lưu được emoji. InnoDB xếp dữ liệu theo khóa chính, vì vậy khóa ngắn và tăng dần ghi nhanh hơn.",
        "Use `utf8mb4`: MySQL's old `utf8` holds only three bytes and can't store emoji. InnoDB orders rows by primary key, so short, increasing keys write faster.",
        [[`CREATE TABLE products (
  id    BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sku   VARCHAR(32) NOT NULL UNIQUE,
  name  VARCHAR(200) NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  INDEX (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO products (sku, name, price) VALUES ('A1', 'Desk', 120) AS new
ON DUPLICATE KEY UPDATE price = new.price;`, ""]]],
      ["EXPLAIN và truy vấn chậm", "EXPLAIN and slow queries",
        "Cột `type` bằng `ALL` nghĩa là đọc cả bảng. Bọc cột trong hàm khiến index không dùng được, nên viết điều kiện theo khoảng.",
        "A `type` of `ALL` means a full table scan. Wrapping a column in a function defeats the index, so write range conditions.",
        [[`EXPLAIN ANALYZE SELECT * FROM orders WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01';
-- instead of WHERE YEAR(created_at) = 2026

SET GLOBAL slow_query_log = ON;
SET GLOBAL long_query_time = 0.5;`, ""]]],
      ["Quyền và sao lưu", "Users and backups",
        "App dùng tài khoản riêng, chỉ có quyền trên database của nó. `--single-transaction` sao lưu InnoDB mà không khóa bảng.",
        "Give the app its own account limited to its database. `--single-transaction` backs up InnoDB without locking tables.",
        [[`CREATE USER 'shop'@'10.0.0.%' IDENTIFIED BY 'change-me';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'shop'@'10.0.0.%';`, ""],
        [`mysqldump --single-transaction --routines shop > shop.sql
mysql shop_test < shop.sql`, "", "sh"]]]
    ]]
];
