LESSONS["mistral-vibe"] = [
    ["Dùng Mistral Vibe", "Using Mistral Vibe", [
      ["Cài và mở", "Installing and opening",
        "Cài bằng uv, chạy được trên mọi hệ điều hành. Lần đầu mở, đăng nhập tài khoản Mistral hoặc nhập API key.",
        "Install with uv on any system. On first start, sign in with a Mistral account or enter an API key.",
        [[`uv tool install --python 3.14 mistral-vibe
cd my-project
vibe`, "", "sh"]]],
      ["Hỏi trước khi sửa", "Ask before editing",
        "Mặc định Vibe tự sửa file. Dùng mức ask để duyệt từng bước khi mới làm quen.",
        "Vibe edits files on its own by default. Use the ask policy to approve each step while you learn.",
        [[`vibe --approval-policy ask`, "", "sh"]]],
      ["Chạy trong script", "Running in a script",
        "Làm một việc rồi thoát. `--max-turns` giới hạn số bước để không chạy quá lâu.",
        "Does one task and exits. `--max-turns` limits the steps so it can't run on and on.",
        [[`vibe --prompt "Explain what this project does" --max-turns 5 --output json`, "", "sh"]]]
    ]]
];
