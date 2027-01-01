LESSONS["bolt"] = [
    ["Dùng Bolt", "Using Bolt", [
      ["Chọn công cụ ngay từ câu đầu", "Naming your tools up front",
        "Không nói thì AI tự chọn framework.",
        "If you don't say, the AI picks a framework for you.",
        [[`Build a habit tracker with Vite, React and TypeScript.
Store data in localStorage, no login.
One page: list of habits, tick for today, streak count.
Keep components small, one per file.`, "", "text"]]],
      ["Nhờ sửa lỗi cho đúng", "Asking for a fix",
        "Tả bước làm ra lỗi và kết quả mong muốn, tốt hơn là chỉ nói \"không chạy\".",
        "Describe the steps and the result you expected; it beats \"it doesn't work\".",
        [[`Steps: tick a habit, reload the page.
Expected: it stays ticked.
Actual: the tick is gone.
Only change the storage code. Explain the cause first.`, "", "text"]]],
      ["Đưa code ra ngoài", "Taking the code out",
        "Tải file zip rồi chạy như dự án Node.js thường.",
        "Download the zip and run it like any Node.js project.",
        [[`npm install
npm run dev
git init && git add . && git commit -m "Prototype from Bolt"`, "", "sh"]]]
    ]]
];
