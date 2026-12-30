LESSONS["postgresql"] = [
    ["Dùng PostgreSQL", "Using PostgreSQL", [
      ["Bảng và ràng buộc", "Tables and constraints",
        "Để database giữ dữ liệu đúng bằng `NOT NULL`, `UNIQUE`, `CHECK` và khóa ngoại. Dùng `timestamptz` cho thời gian, `numeric` cho tiền, `text` cho chữ.",
        "Let the database keep data valid with `NOT NULL`, `UNIQUE`, `CHECK` and foreign keys. Use `timestamptz` for time, `numeric` for money and `text` for strings.",
        [[`CREATE TABLE users (
  id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE
);
CREATE TABLE orders (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    bigint NOT NULL REFERENCES users(id),
  total      numeric(12, 2) NOT NULL CHECK (total >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);`, ""]]],
      ["Upsert và RETURNING", "Upserts and RETURNING",
        "`ON CONFLICT` cập nhật nếu dòng đã có, không bị lỗi khi hai request tới cùng lúc. `RETURNING` trả lại dòng vừa ghi, khỏi truy vấn thêm.",
        "`ON CONFLICT` updates an existing row and stays safe when two requests race. `RETURNING` gives back the written row without another query.",
        [[`INSERT INTO users (email) VALUES ('an@example.com')
ON CONFLICT (email) DO UPDATE SET email = excluded.email
RETURNING id;`, ""]]],
      ["JSONB", "JSONB",
        "`jsonb` hợp cho phần dữ liệu có cấu trúc thay đổi. Trường hay lọc và nối bảng thì nên là cột thật.",
        "`jsonb` suits data whose shape varies. Fields you often filter or join on should be real columns.",
        [[`CREATE TABLE events (id bigserial PRIMARY KEY, data jsonb NOT NULL);
CREATE INDEX ON events USING gin (data jsonb_path_ops);

SELECT data->>'page' AS page, count(*)
FROM events
WHERE data @> '{"type": "view"}'
GROUP BY 1 ORDER BY 2 DESC;`, ""]]]
    ]],
    ["Hiệu năng và vận hành", "Performance and operations", [
      ["Index và EXPLAIN", "Indexes and EXPLAIN",
        "`EXPLAIN (ANALYZE, BUFFERS)` chạy thật truy vấn rồi cho biết từng bước tốn bao lâu. Index nhiều cột hiệu quả nhất khi điều kiện dùng cột đứng đầu. PostgreSQL không tự tạo index cho khóa ngoại.",
        "`EXPLAIN (ANALYZE, BUFFERS)` runs the query and reports the cost of each step. Multi-column indexes work best when the condition uses the leading column. PostgreSQL doesn't index foreign keys automatically.",
        [[`EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;

CREATE INDEX CONCURRENTLY orders_user_created ON orders (user_id, created_at DESC);`, ""]]],
      ["Transaction và khóa", "Transactions and locks",
        "`FOR UPDATE` khóa dòng cho tới khi commit. `SKIP LOCKED` cho nhiều worker lấy việc từ cùng một bảng mà không chờ nhau. Transaction để mở lâu cản vacuum dọn dòng cũ.",
        "`FOR UPDATE` locks rows until commit. `SKIP LOCKED` lets several workers take jobs from one table without waiting. Long-open transactions stop vacuum from cleaning up old rows.",
        [[`BEGIN;
SELECT id, payload FROM jobs
WHERE done_at IS NULL
ORDER BY id LIMIT 1
FOR UPDATE SKIP LOCKED;
-- do the work, then
UPDATE jobs SET done_at = now() WHERE id = 7;
COMMIT;`, ""]]],
      ["Sao lưu và kết nối", "Backups and connections",
        "`pg_dump` tạo bản sao lưu nhất quán khi database vẫn chạy. Mỗi kết nối là một process, nên app nhiều instance cần pooler như PgBouncer. Bản sao lưu chưa từng khôi phục thử thì chưa đáng tin.",
        "`pg_dump` takes a consistent backup while the database runs. Each connection is a process, so apps with many instances need a pooler such as PgBouncer. A backup you've never restored can't be trusted.",
        [[`pg_dump --format=custom --file=shop.dump shop
createdb shop_test
pg_restore --dbname=shop_test shop.dump
psql shop -c "SELECT pid, state, query FROM pg_stat_activity WHERE state <> 'idle'"`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["NOT IN gặp NULL", "NOT IN meets NULL",
        "Chỉ cần một giá trị NULL trong danh sách là `NOT IN` không trả về dòng nào, và không báo lỗi. `NOT EXISTS` cho kết quả đúng. Ví dụ chạy trên SQLite, PostgreSQL cho cùng kết quả.",
        "A single NULL in the list makes `NOT IN` return no rows, with no error. `NOT EXISTS` gives the right answer. This ran on SQLite; PostgreSQL behaves the same.",
        [[`CREATE TABLE users(id INTEGER); CREATE TABLE orders(user_id INTEGER);
INSERT INTO users VALUES (1), (2), (3);
INSERT INTO orders VALUES (1), (NULL);

SELECT count(*) AS not_in FROM users WHERE id NOT IN (SELECT user_id FROM orders);
SELECT count(*) AS not_exists FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);`, `not_in
------
0
not_exists
----------
2`]]],
      ["Migration khóa bảng", "Migrations that lock tables",
        "Chạy nhanh trên máy bạn không có nghĩa là nhanh với bảng 10 triệu dòng. Tạo index thường chặn ghi, đổi kiểu cột thường viết lại cả bảng. Đặt `lock_timeout` để migration tự bỏ cuộc thay vì làm treo app.",
        "Fast on your laptop doesn't mean fast on 10 million rows. A plain index build blocks writes, and changing a column type usually rewrites the table. Set `lock_timeout` so a migration gives up instead of freezing the app.",
        [[`SET lock_timeout = '3s';
CREATE INDEX CONCURRENTLY orders_status ON orders (status);

ALTER TABLE orders ADD COLUMN note text;                       -- instant
ALTER TABLE orders ADD CONSTRAINT total_ok CHECK (total >= 0) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT total_ok;               -- doesn't block writes`, ""]]],
      ["JOIN làm tổng tăng gấp đôi", "JOINs that inflate totals",
        "Nối hai bảng con vào cùng một bảng cha tạo ra mọi cặp ghép, nên `SUM` bị nhân lên. Con số nhìn vẫn hợp lý nên khó thấy. Tính tổng từng bảng trước, rồi mới nối.",
        "Joining two child tables to one parent creates every combination, so `SUM` is multiplied. The number still looks plausible, which hides it. Aggregate each table first, then join.",
        [[`CREATE TABLE payments(user_id, amount); CREATE TABLE visits(user_id);
INSERT INTO payments VALUES (1, 100);
INSERT INTO visits VALUES (1), (1), (1);

SELECT sum(p.amount) AS wrong FROM payments p JOIN visits v USING (user_id);
SELECT sum(p.amount) AS correct FROM payments p
WHERE EXISTS (SELECT 1 FROM visits v WHERE v.user_id = p.user_id);`, `wrong
-----
300
correct
-------
100`]]]
    ]]
];
