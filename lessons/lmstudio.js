LESSONS["lmstudio"] = [
    ["Dùng LM Studio", "Using LM Studio", [
      ["Chọn bản nén", "Choosing a quantised version",
        "Tên file cho biết số bit. Q4_K_M là điểm khởi đầu tốt. Còn dư VRAM thì lên Q6 hoặc Q8. Dưới Q4 thì chất lượng giảm rõ.",
        "The file name tells you the bits. Q4_K_M is a good start. With VRAM to spare, move up to Q6 or Q8. Below Q4, quality drops noticeably.",
        [[`Q4_K_M   about 0.6 GB per billion parameters
Q6_K     about 0.8 GB
Q8_0     about 1.1 GB
F16      about 2 GB`, "", "text"]]],
      ["Dùng từ terminal", "From the terminal",
        "Mở app ít nhất một lần thì lệnh `lms` mới dùng được. `--gpu` là tỉ lệ đưa lên card đồ họa.",
        "Open the app at least once before `lms` works. `--gpu` is the share to place on the graphics card.",
        [[`lms get              # search and download
lms ls
lms load openai/gpt-oss-20b --gpu=max --context-length=16384 --identifier="local"
lms server start`, "", "sh"]]],
      ["Gọi server", "Calling the server",
        "Server nghe ở cổng 1234. Xem log để biết chính xác prompt nào được gửi vào model.",
        "The server listens on port 1234. Watch the log to see the exact prompt sent to the model.",
        [[`curl http://localhost:1234/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"local","messages":[{"role":"user","content":"Hello"}]}'
lms log stream`, "", "sh"]]]
    ]]
];
