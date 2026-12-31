LESSONS["hermes"] = [
    ["Dùng Hermes Agent", "Using Hermes Agent", [
      ["Thiết lập", "Setting up",
        "Chạy `setup` một lần, sau đó gõ `hermes` là nói chuyện được. Đổi model lúc nào cũng được mà không mất bộ nhớ.",
        "Run `setup` once, then type `hermes` to start talking. You can change models at any time and keep the memory.",
        [["hermes setup\nhermes model\nhermes", "", "sh"]]],
      ["Nhắn từ điện thoại", "Messaging from a phone",
        "Gateway nối agent với Telegram, Discord, Slack. Để nó chạy trên VPS thì tắt laptop vẫn nhắn được.",
        "The gateway connects the agent to Telegram, Discord and Slack. On a VPS it still answers when your laptop is off.",
        [["hermes gateway", "", "sh"]]],
      ["Giao việc theo lịch", "Scheduling work",
        "Nói bằng câu bình thường. Ghi rõ lúc nào chạy, gửi đi đâu và khi nào thì im lặng.",
        "Use plain language. Say when to run, where to send the result and when to stay quiet.",
        [["Every day at 7:00, check the disk and the last backup on this server.\nSend a Telegram message only if disk use is above 80%\nor the backup is older than 24 hours.", ""]]],
      ["Xem lại skill nó viết", "Reviewing its skills",
        "Skill là file văn bản nên đọc và sửa được. Xóa phần chỉ đúng một lần, giữ lại phần dùng chung.",
        "Skills are text files you can read and edit. Remove what was only true once and keep what applies again.",
        [["---\nname: check-backup\ndescription: Check that last night's database backup exists and opens\n---\n1. List /backups, newest first.\n2. Fail if the newest file is older than 24 hours.\n3. Test it with `pg_restore --list`. Never restore over a live database.", ""]]]
    ]]
];
