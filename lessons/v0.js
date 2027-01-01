LESSONS["v0"] = [
    ["Dùng v0", "Using v0", [
      ["Viết yêu cầu tốt", "Writing a good request",
        "Nói rõ ai dùng, có gì trên trang, và lúc trống hay lỗi thì sao.",
        "Say who uses it, what is on the page, and what happens when it is empty or fails.",
        [[`A page where shop staff see today's orders.
Table: order number, customer, total, status.
Filter by status; newest first.
Empty: "No orders yet today".
Loading: skeleton rows. Error: message with a Retry button.
Use my brand colour #0F766E. Must work on a phone.`, "", "text"]]],
      ["Đưa code về dự án", "Bringing code into your project",
        "Lệnh này có sẵn trong nút Add to Codebase của từng đoạn chat.",
        "Each chat offers this command under Add to Codebase.",
        [[`npx shadcn@latest add "https://v0.app/chat/b/YOUR_BLOCK_ID"
npm run dev`, "", "sh"]]],
      ["Kiểm tra trước khi dùng thật", "Checks before real use",
        "Giao diện chạy được chưa có nghĩa là an toàn.",
        "A working interface isn't the same as a safe one.",
        [[`[ ] Secrets are in environment variables, not in client code
[ ] The server checks who the user is on every request
[ ] Forms are validated on the server
[ ] Works with the keyboard and on a small screen
[ ] Sample data is gone`, "", "text"]]]
    ]]
];
