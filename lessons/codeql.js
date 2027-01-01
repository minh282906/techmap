LESSONS["codeql"] = [
    ["Dùng CodeQL", "Using CodeQL", [
      ["Bật trên GitHub", "Turning it on",
        "Vào repo, mở Settings, phần bảo mật, chọn CodeQL rồi Default setup. Kết quả nằm ở tab Security.",
        "In the repo, open Settings, go to the security section, choose CodeQL and then Default setup. Results appear in the Security tab.",
        [[`Settings > Advanced Security > Code scanning
  CodeQL analysis > Set up > Default`, "", "text"]]],
      ["Chạy bằng workflow", "Running it in a workflow",
        "Cách này cho chọn ngôn ngữ, lịch chạy và bộ truy vấn.",
        "This way you choose the language, the schedule and the query set.",
        [[`name: CodeQL
on: [push, pull_request]
jobs:
  analyze:
    runs-on: ubuntu-latest
    permissions:
      security-events: write
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: github/codeql-action/init@v3
        with:
          languages: javascript-typescript
      - uses: github/codeql-action/analyze@v3`, "", "yaml"]]],
      ["Đọc một cảnh báo", "Reading an alert",
        "Cảnh báo vẽ đường đi của dữ liệu. Ở đây tên người dùng đi thẳng vào HTML, tức XSS. Dùng `textContent` là hết.",
        "An alert draws the path the data takes. Here the name goes straight into HTML, which is XSS. Using `textContent` fixes it.",
        [[`const name = new URLSearchParams(location.search).get('name');

box.innerHTML = 'Hi ' + name;     // alert
box.textContent = 'Hi ' + name;   // fixed`, "", "js"]]]
    ]]
];
