LESSONS["qwen-code"] = [
    ["Dùng Qwen Code", "Using Qwen Code", [
      ["Cài và mở", "Installing and opening",
        "Cần Node.js 22 trở lên. Mở rồi gõ `/auth` để đăng nhập hoặc nhập API key.",
        "Needs Node.js 22 or newer. Once open, type `/auth` to sign in or enter an API key.",
        [[`npm install -g @qwen-code/qwen-code@latest
cd my-project
qwen`, "", "sh"]]],
      ["Chạy một lệnh rồi thoát", "One task, then exit",
        "Dùng trong script. `-p` nhận câu hỏi, kết quả in ra màn hình.",
        "Useful in scripts. `-p` takes the request and prints the answer.",
        [[`qwen -p "Explain what src/index.js does in three sentences"
git diff | qwen -p "Review this change for bugs"`, "", "sh"]]],
      ["Chỉ dẫn cho dự án", "Project instructions",
        "File `QWEN.md` ở thư mục gốc được đọc mỗi lần mở.",
        "`QWEN.md` in the project root is read on every start.",
        [[`# Project notes
- Run tests with \`npm test\` before finishing.
- Use TypeScript; no new dependencies without asking.
- Never edit files in \`dist/\`.`, "", "text"]]]
    ]]
];
