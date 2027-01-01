LESSONS["goose"] = [
    ["Dùng goose", "Using goose", [
      ["Chọn model và bắt đầu", "Choosing a model and starting",
        "`configure` hỏi hãng model và API key một lần.",
        "`configure` asks for a provider and API key once.",
        [[`goose configure
cd my-project
goose session`, "", "sh"]]],
      ["Giao một việc rồi thoát", "One task, then exit",
        "`-t` là nội dung việc, `--no-session` để không lưu lại.",
        "`-t` is the task and `--no-session` keeps no history.",
        [[`goose run --no-session -t "List the TODO comments in this project by file"`, "", "sh"]]],
      ["Recipe cho việc lặp lại", "A recipe for repeated work",
        "Tham số nằm trong `{{ }}`, điền khi chạy.",
        "Parameters sit in `{{ }}` and are filled in when you run it.",
        [[`version: "1.0.0"
title: Release notes
description: Write release notes from Git history
parameters:
  - key: since
    input_type: string
    requirement: required
    description: Tag to start from
prompt: |
  Read the Git log since {{ since }} and write short release notes
  grouped into New, Fixed and Changed.`, "", "yaml"],
        [`goose run --recipe release-notes.yaml --params since=v1.2.0`, "", "sh"]]]
    ]]
];
