LESSONS["mariadb"] = [
    ["Dùng MariaDB", "Using MariaDB", [
      ["Tạo database và user", "Database and user",
        "Mỗi ứng dụng nên có user riêng, chỉ có quyền trên database của nó. Đừng để ứng dụng đăng nhập bằng root.",
        "Give each application its own user with rights only on its own database. Never let an app sign in as root.",
        [[`CREATE DATABASE shop CHARACTER SET utf8mb4;
CREATE USER 'shop'@'localhost' IDENTIFIED BY 'change-me';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'shop'@'localhost';`, ""]]],
      ["Bảng lưu lịch sử", "Tables with history",
        "Thêm `WITH SYSTEM VERSIONING` thì mọi bản cũ của dòng được giữ lại, xem được dữ liệu tại một thời điểm trong quá khứ. MySQL không có tính năng này.",
        "With `WITH SYSTEM VERSIONING`, old versions of each row are kept, so you can see the data as it was at a past moment. MySQL doesn't have this.",
        [[`CREATE TABLE prices (
    product_id INT PRIMARY KEY,
    price DECIMAL(10, 2) NOT NULL
) WITH SYSTEM VERSIONING;

SELECT * FROM prices
FOR SYSTEM_TIME AS OF TIMESTAMP '2026-12-01 00:00:00';`, ""]]],
      ["Backup", "Backups",
        "`--single-transaction` giúp dump nhất quán mà không khóa bảng InnoDB. Một bản backup chưa từng restore thử thì chưa thể tin.",
        "`--single-transaction` gives a consistent dump without locking InnoDB tables. A backup you have never restored can't be trusted yet.",
        [[`mariadb-dump --single-transaction shop > shop.sql
mariadb -e "CREATE DATABASE shop_test"
mariadb shop_test < shop.sql`, "", "sh"]]]
    ]]
];
