LESSONS["sqlmap"] = [
    ["Hiểu và vá SQL injection", "Understanding and fixing SQL injection", [
      ["Lỗi nằm ở đâu", "Where the bug is",
        "Chữ người dùng gõ bị ghép thẳng vào câu SQL. Gõ dấu nháy đơn là câu lệnh đổi nghĩa.",
        "User input is pasted straight into the SQL. Typing a single quote changes what the statement means.",
        [[`# Hole
cur.execute("SELECT * FROM users WHERE email = '" + email + "'")`, "", "python"]]],
      ["Cách vá", "The fix",
        "Gửi câu SQL và dữ liệu riêng nhau. Database luôn coi dữ liệu là dữ liệu, không bao giờ là lệnh.",
        "Send the SQL and the data separately. The database always treats data as data, never as commands.",
        [[`# Python, psycopg
cur.execute("SELECT * FROM users WHERE email = %s", (email,))`, "", "python"],
        [`// Node.js, pg
await pool.query('SELECT * FROM users WHERE email = $1', [email]);`, "", "js"]]],
      ["Thử lại trên máy mình", "Testing it on your own machine",
        "Chạy app với dữ liệu giả rồi cho sqlmap thử. Trước khi vá nó báo tham số có lỗi, sau khi vá thì không.",
        "Run the app with fake data and let sqlmap try. Before the fix it reports the parameter as injectable; afterwards it doesn't.",
        [[`sqlmap -u "http://localhost:3000/users?email=a@example.com" --batch`, "", "sh"]]]
    ]]
];
