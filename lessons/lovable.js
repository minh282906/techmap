LESSONS["lovable"] = [
    ["Dùng Lovable", "Using Lovable", [
      ["Bắt đầu từ bản nhỏ nhất", "Starting with the smallest version",
        "Nói ai dùng, làm được gì, và phần nào chưa làm.",
        "Say who uses it, what it does and what to leave out.",
        [[`Build a booking page for a small barber shop.
Customers: pick a service, a day and a free time, leave name and phone.
Owner: log in, see bookings by day, cancel one.
Not yet: payments, reviews, several branches.`, "", "text"]]],
      ["Khóa dữ liệu theo người dùng", "Locking data to its owner",
        "Quy tắc này nằm trong database: chỉ chủ của dòng mới đọc được. Nhờ AI tạo rồi tự thử bằng tài khoản thứ hai.",
        "This rule lives in the database: only a row's owner can read it. Have the AI create it, then test with a second account.",
        [[`ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners read their bookings"
ON bookings FOR SELECT
USING (auth.uid() = user_id);`, "", "sql"]]],
      ["Chạy code trên máy mình", "Running the code yourself",
        "Sau khi nối GitHub, code là dự án React bình thường.",
        "Once GitHub is connected, it is an ordinary React project.",
        [[`git clone https://github.com/you/barber-booking.git
cd barber-booking
npm install
npm run dev`, "", "sh"]]]
    ]]
];
