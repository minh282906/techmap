LESSONS["agy"] = [
    ["Dùng Antigravity CLI", "Using Antigravity CLI", [
      ["Cài và chạy", "Installing and starting",
        "Tải script về đọc rồi mới chạy. Trên Windows có bản `install.ps1`. Lần đầu mở, `agy` đưa bạn sang trình duyệt để đăng nhập Google; qua SSH thì nó in link.",
        "Download the script and read it before running. Windows has an `install.ps1`. On first start `agy` opens the browser for Google sign-in; over SSH it prints a link.",
        [[`curl -fsSL https://antigravity.google/cli/install.sh -o install.sh
less install.sh && bash install.sh
cd shop && agy
agy -c            # continue the latest conversation
agy update`, "", "sh"]]],
      ["Chọn mức tự chủ", "Choosing how much freedom",
        "Shift+Tab đổi giữa các chế độ. Việc lớn thì bắt đầu bằng plan để duyệt cách làm trước. Chế độ auto chỉ có khi chạy trong sandbox và không dùng được với tài khoản doanh nghiệp.",
        "Shift+Tab switches modes. For big jobs start in plan and approve the approach first. Auto needs the terminal sandbox and isn't available for business accounts.",
        [[`agy --mode plan
agy --mode accept-edits
agy --sandbox`, "", "sh"],
        [`/plan add a discount field to the cart
/diff        review what changed
/rewind      go back to an earlier message
/compact     free up context
/usage       check your quota`, "", "text"]]],
      ["Cấp quyền theo lệnh", "Allowing specific commands",
        "Ghi rule vào `~/.gemini/antigravity-cli/settings.json` hoặc dùng `/permissions`. Chỉ cho phép lệnh kiểm tra, đừng cho phép cả `git` nếu không muốn agent tự push.",
        "Add rules to `~/.gemini/antigravity-cli/settings.json` or use `/permissions`. Allow the checking commands only; allowing all of `git` lets the agent push.",
        [[`{
  "permissions": {
    "allow": [
      "command(regex:npm run (build|lint|test))",
      "write_file(/tmp/build-output)"
    ]
  }
}`, ""]]],
      ["Dùng trong script và CI", "In scripts and CI",
        "`--json-schema` ép câu trả lời theo cấu trúc bạn cần. Việc không có quyền sẽ bị bỏ qua mà exit code vẫn là 0, nên lưu stderr lại để xem.",
        "`--json-schema` forces the answer into the shape you need. Actions without permission are skipped while the exit code stays 0, so keep stderr and read it.",
        [[`agy -p "Rate the risk of the last commit from 1 to 5" \\
  --output-format json \\
  --json-schema '{"type":"object","properties":{"risk":{"type":"integer"}},"required":["risk"]}' \\
  2> agy.log | jq '.structured_output.risk'
cat agy.log`, "", "sh"]]]
    ]]
];
