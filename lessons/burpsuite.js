LESSONS["burpsuite"] = [
    ["Dùng Burp Suite", "Using Burp Suite", [
      ["Chỉ thử nơi được phép", "Only test where you may",
        "Thử tấn công hệ thống của người khác khi chưa được phép là phạm luật ở nhiều nước, kể cả khi bạn không phá gì. Chỗ thử an toàn: app chạy trên máy bạn, Web Security Academy, hoặc hệ thống có giấy đồng ý ghi rõ phạm vi.",
        "Attacking someone else's system without permission is illegal in many countries, even if you damage nothing. Safe places: an app on your own machine, Web Security Academy, or a system with written consent that states the scope.",
        [[`Allowed   http://localhost:3000        your own app
Allowed   Web Security Academy labs    made for practice
Allowed   staging.example.com          owner agreed in writing
Never     any other site               no permission`, "", "text"]]],
      ["Xem một request", "Reading a request",
        "Mở trình duyệt có sẵn trong Burp, vào app của bạn rồi xem tab Proxy. Mỗi thao tác trên trang hiện ra thành một request như dưới.",
        "Open Burp's built-in browser, visit your app and look at the Proxy tab. Each action on the page shows up as a request like this one.",
        [[`GET /api/orders/1042 HTTP/1.1
Host: localhost:3000
Cookie: session=abc123`, "", "text"]]],
      ["Lỗi phổ biến nhất: xem được đồ của người khác", "The most common hole: seeing other people's data",
        "Gửi request sang Repeater, đổi 1042 thành 1043. Nếu hiện đơn hàng của người khác thì server quên kiểm tra quyền. Đây là nhóm đứng đầu OWASP Top 10.",
        "Send the request to Repeater and change 1042 to 1043. If someone else's order appears, the server forgot to check permissions. This category tops the OWASP Top 10.",
        [[`// Hole: anyone signed in can read any order
app.get('/api/orders/:id', async (req, res) => {
  res.json(await db.order.findById(req.params.id));
});

// Fix: ask for the order AND its owner
app.get('/api/orders/:id', async (req, res) => {
  const order = await db.order.findOne({ id: req.params.id, userId: req.user.id });
  if (!order) return res.status(404).end();
  res.json(order);
});`, "", "js"]]],
      ["Viết báo cáo lỗi", "Writing up a finding",
        "Một báo cáo tốt giúp người sửa lặp lại được lỗi, hiểu hậu quả và biết cách vá. Không kèm dữ liệu thật của người dùng.",
        "A good report lets the developer repeat the bug, understand the impact and fix it. Never include real user data.",
        [[`Title:   Any user can read other users' orders
Steps:   1. Sign in as user A  2. GET /api/orders/<id of user B>
Impact:  names, addresses and phone numbers are exposed
Fix:     check that the order belongs to the signed-in user`, "", "text"]]]
    ]]
];
