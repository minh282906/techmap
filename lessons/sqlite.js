LESSONS["sqlite"] = [
    ["Dùng SQLite", "Using SQLite", [
      ["Mở file và thiết lập", "Opening and settings",
        "Cả database là một file, thư viện chạy ngay trong app. WAL cho phép đọc trong lúc ghi, nhưng mỗi lúc vẫn chỉ có một nơi ghi. Khóa ngoại mặc định tắt và phải bật ở mỗi kết nối.",
        "The database is one file and the library runs inside your app. WAL allows reads during a write, but there's still one writer at a time. Foreign keys are off by default and must be enabled per connection.",
        [[`PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;

CREATE TABLE notes (
  id   INTEGER PRIMARY KEY,
  body TEXT NOT NULL,
  at   TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;`, ""]]],
      ["Dùng trong code", "From code",
        "Gom nhiều lệnh ghi vào một transaction, nhanh hơn rất nhiều vì chỉ đồng bộ đĩa một lần. Truyền giá trị bằng `?`.",
        "Group writes into one transaction: it's far faster because the disk syncs once. Pass values with `?`.",
        [[`import sqlite3

db = sqlite3.connect("notes.db")
with db:                                  # commit, or roll back on error
    db.executemany("INSERT INTO notes (body) VALUES (?)", [("a",), ("b",)])
for row in db.execute("SELECT id, body FROM notes WHERE body = ?", ("a",)):
    print(row)`, ""]]],
      ["Dòng lệnh và sao lưu", "The shell and backups",
        "Không copy file khi app đang ghi, dùng `.backup` hoặc `VACUUM INTO`. Tìm toàn văn có sẵn qua FTS5.",
        "Don't copy the file while the app is writing: use `.backup` or `VACUUM INTO`. Full-text search is built in as FTS5.",
        [[`sqlite3 notes.db ".schema"
sqlite3 -box notes.db "SELECT * FROM notes LIMIT 5"
sqlite3 notes.db ".backup notes-backup.db"`, "", "sh"],
        [`CREATE VIRTUAL TABLE docs USING fts5(title, body);
SELECT title FROM docs WHERE docs MATCH 'sqlite AND wal' ORDER BY rank;`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Cột số nhận cả chữ", "Number columns that accept text",
        "Kiểu cột trong SQLite chỉ là gợi ý. Chữ vẫn lưu được vào cột INTEGER rồi gây lỗi ở nơi khác. Thêm `STRICT` khi tạo bảng.",
        "Column types in SQLite are only hints. Text goes into an INTEGER column and breaks something elsewhere. Add `STRICT` when creating tables.",
        [[`CREATE TABLE loose(age INTEGER);
INSERT INTO loose VALUES ('abc'), ('42');
SELECT age, typeof(age) FROM loose;

CREATE TABLE tight(age INTEGER) STRICT;
INSERT INTO tight VALUES ('abc');`, `age  typeof(age)
---  -----------
abc  text
42   integer
Runtime error near line 6: cannot store TEXT value in INTEGER column tight.age (19)`]]],
      ["Thêm mà không commit", "Writes without a commit",
        "Code Python mở transaction tự động khi ghi. Quên `commit` thì dữ liệu mất khi đóng kết nối, dù trong lúc chạy vẫn đọc thấy.",
        "Python opens a transaction automatically on a write. Forget `commit` and the data is gone when the connection closes, even though it was visible while running.",
        [[`import os, sqlite3, tempfile
path = os.path.join(tempfile.mkdtemp(), "app.db")
db = sqlite3.connect(path)
db.execute("CREATE TABLE notes(body)")
db.execute("INSERT INTO notes VALUES('hello')")
print("same connection:", db.execute("SELECT count(*) FROM notes").fetchone()[0])
db.close()
print("after reopening:", sqlite3.connect(path).execute("SELECT count(*) FROM notes").fetchone()[0])`, `same connection: 1
after reopening: 0`]]],
      ["So sánh ngày dạng chữ", "Dates stored as text",
        "SQLite không có kiểu ngày. Lưu `YYYY-MM-DD` thì so sánh chữ vẫn đúng thứ tự, còn `D/M/YYYY` thì sai mà không báo gì.",
        "SQLite has no date type. Stored as `YYYY-MM-DD`, text comparison keeps the right order. With `D/M/YYYY` it's silently wrong.",
        [[`SELECT '2026-02-01' < '2026-10-01' AS iso_correct;
SELECT '1/10/2026' < '2/2/2026' AS slash_wrong;
SELECT date('2026-01-31', '+1 month') AS overflow;`, `iso_correct
-----------
1
slash_wrong
-----------
1
overflow
----------
2026-03-03`]]]
    ]]
];
