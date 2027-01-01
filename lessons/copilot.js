LESSONS["copilot"] = [
    ["Dùng GitHub Copilot", "Using GitHub Copilot", [
      ["Giao việc trong app", "Delegating in the app",
        "Chọn repo, mở phiên mới ở chế độ Plan trước. Nêu kết quả cần có và cách kiểm tra, duyệt kế hoạch xong mới cho agent sửa.",
        "Choose a repository and start a session in Plan mode. State the result you need and how to check it, and approve the plan before the agent edits anything.",
        [[`Mode: Plan
Fix issue 42: the cart total ignores discounts.
Add a failing test first, then fix it.
Done when npm test passes. Stop after the plan for review.`, "", "text"]]],
      ["Gợi ý khi gõ", "Completions",
        "Copilot dựa vào code xung quanh và các tab đang mở. Tên hàm, kiểu và một dòng chú thích rõ ràng cho gợi ý tốt hơn.",
        "Copilot uses the surrounding code and open tabs. A clear name, types and a one-line comment give better suggestions.",
        [[`// Split a full name into first and last. "An" -> { first: "An", last: "" }
function splitName(full: string): { first: string; last: string } {`, ""]]],
      ["Hướng dẫn cho repo", "Repository instructions",
        "File chung là `.github/copilot-instructions.md`. Hướng dẫn riêng cho từng đường dẫn đặt trong `.github/instructions`, tên kết thúc bằng `.instructions.md`.",
        "The shared file is `.github/copilot-instructions.md`. Path-specific instructions go in `.github/instructions` with names ending in `.instructions.md`.",
        [[`---
applyTo: "src/api/**/*.ts"
---
Validate input with zod. Never log request bodies.`, ""]]],
      ["Giao issue cho agent", "Assigning issues to the agent",
        "Gán issue cho Copilot, agent làm trên nhánh riêng rồi mở pull request. Issue cần nêu kết quả mong muốn, phạm vi và cách kiểm tra. Người vẫn phải review trước khi merge.",
        "Assign an issue to Copilot and it works on its own branch and opens a pull request. State the expected result, the scope and how to verify it. A person still reviews before merging.",
        [[`Title: Return 404 for unknown products
GET /products/:id returns 500 when the id does not exist.
Expected: 404 with { "error": "Not found" }.
Only change src/api/products.ts and its test.`, "", "text"]]]
    ]]
];
