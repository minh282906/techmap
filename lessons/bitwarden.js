LESSONS["bitwarden"] = [
    ["Dùng Bitwarden", "Using Bitwarden", [
      ["Dọn mật khẩu cũ", "Cleaning up old passwords",
        "Làm theo thứ tự quan trọng. Email đứng đầu vì ai vào được email là đặt lại được mọi thứ khác.",
        "Go in order of importance. Email comes first, because whoever gets in can reset everything else.",
        [[`1. Email
2. Bank, payment
3. GitHub, hosting, domain
4. Everything that reused the same password`, "", "text"]]],
      ["Dùng trong terminal", "In the terminal",
        "`unlock` in ra một khóa phiên. Khóa xong việc thì gõ `bw lock`.",
        "`unlock` prints a session key. Run `bw lock` when you're done.",
        [[`npm install -g @bitwarden/cli
bw login
export BW_SESSION="$(bw unlock --raw)"
bw get password GitHub
bw lock`, "", "bash"]]],
      ["Tạo mật khẩu mạnh", "Generating strong passwords",
        "Mỗi trang một mật khẩu riêng, dài, khỏi cần nhớ.",
        "A separate long password for each site, and none to remember.",
        [[`bw generate -ulns --length 24`, "", "sh"]]]
    ]]
];
