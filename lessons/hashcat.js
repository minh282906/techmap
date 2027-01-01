LESSONS["hashcat"] = [
    ["Mật khẩu bền hay yếu", "Strong and weak passwords", [
      ["Đo tốc độ trên máy bạn", "Measuring speed on your machine",
        "Chạy thử hai kiểu băm. Số lần thử mỗi giây của MD5 cao hơn bcrypt rất nhiều, đó là lý do không dùng MD5 cho mật khẩu.",
        "Benchmark two hash types. MD5 allows vastly more guesses per second than bcrypt, which is why it must not be used for passwords.",
        [[`hashcat -b -m 0       # MD5
hashcat -b -m 3200    # bcrypt`, "", "sh"]]],
      ["Lưu mật khẩu cho đúng", "Storing passwords properly",
        "Dùng thư viện có sẵn, đừng tự viết. Argon2id tự thêm salt, nên hai người cùng mật khẩu vẫn ra hai bản băm khác nhau.",
        "Use an existing library, never your own. Argon2id adds a salt by itself, so two people with the same password get different hashes.",
        [[`from argon2 import PasswordHasher

ph = PasswordHasher()
stored = ph.hash("correct horse battery staple")
ph.verify(stored, "correct horse battery staple")`, "", "python"]]],
      ["Quy tắc đặt mật khẩu", "Password rules",
        "Cho phép mật khẩu dài, chặn mật khẩu đã lộ, không bắt đổi định kỳ vô cớ.",
        "Allow long passwords, block leaked ones and don't force regular changes for no reason.",
        [[`Good   at least 15 characters, or a passkey
Good   check against a list of leaked passwords
Avoid  "must contain 1 symbol" on an 8-character password
Avoid  forced change every 90 days`, "", "text"]]]
    ]]
];
