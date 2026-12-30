LESSONS["chatgpt"] = [
    ["Dùng ChatGPT Desktop", "Using ChatGPT Desktop", [
      ["Work và Codex", "Work and Codex",
        "Chế độ Work cho hỏi đáp và tài liệu, chế độ Codex cho việc trong repo. Codex dùng chung `config.toml` và `AGENTS.md` với bản CLI, nên chỉ thiết lập một lần.",
        "Work mode is for questions and documents, Codex mode for repositories. Codex shares `config.toml` and `AGENTS.md` with the CLI, so you set things up once.",
        []],
      ["Chạy nhiều việc song song", "Running tasks in parallel",
        "Cho mỗi việc một worktree để các thay đổi không lẫn vào nhau. Xem diff rồi mới gộp. Tác vụ theo lịch hợp cho việc lặp lại như tóm tắt issue mới.",
        "Give each task its own worktree so changes don't mix. Read the diff before merging. Scheduled tasks suit recurring work such as summarising new issues.",
        [[`git worktree list
git diff main...fix-cart
git worktree remove ../shop-fix-cart`, "", "sh"]]]
    ]]
];
