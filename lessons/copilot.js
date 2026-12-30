LESSONS["copilot"] = [
    ["Dùng GitHub Copilot", "Using GitHub Copilot", [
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
