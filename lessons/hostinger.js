LESSONS["hostinger"] = [
    ["Dùng Hostinger", "Using Hostinger", [
      ["Chọn gói nào", "Which plan",
        "Hỏi xem web chạy bằng gì rồi hãy chọn.",
        "Decide by what your site runs on.",
        [[`WordPress, plain HTML      web hosting
Docker, n8n, your own API  VPS
No code at all             AI Builder`, "", "text"]]],
      ["Việc đầu tiên trên VPS", "First steps on a VPS",
        "Cập nhật, tạo người dùng thường, chép khóa SSH sang rồi mới tính tới cài app.",
        "Update, create an ordinary user and copy your SSH key across before installing any app.",
        [[`ssh root@YOUR_SERVER_IP
apt update && apt upgrade -y
adduser an && usermod -aG sudo an
rsync --archive --chown=an:an ~/.ssh /home/an`, "", "sh"]]],
      ["Trỏ tên miền", "Pointing a domain",
        "Bản ghi A trỏ tên miền tới địa chỉ máy. Thay đổi có thể mất vài giờ mới tới mọi nơi.",
        "An A record points the domain at the server's address. Changes can take a few hours to spread.",
        [[`Type   Name   Value
A      @      YOUR_SERVER_IP
CNAME  www    example.com`, "", "text"]]]
    ]]
];
