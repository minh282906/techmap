LESSONS["antigravity-app"] = [
    ["Dùng Antigravity App", "Using the Antigravity App", [
      ["Project và worktree", "Projects and worktrees",
        "Tạo project rồi thêm thư mục, ví dụ frontend và backend chung một project. Khi mở hội thoại mới, chọn Local để agent sửa thẳng thư mục đang dùng, hoặc New worktree để nó làm trên bản riêng.",
        "Create a project and add folders, such as a frontend and a backend together. When starting a conversation, choose Local to edit your current folder or New worktree to give the agent its own copy.",
        []],
      ["Mức quyền", "Permission presets",
        "Request Review là mặc định: lệnh chạy trong sandbox, cần ra ngoài thì hỏi. Auto tự xét lệnh có an toàn không. Turbo bỏ sandbox và không hỏi, chỉ nên dùng trong máy ảo.",
        "Request Review is the default: commands run in a sandbox and ask before leaving it. Auto judges whether a command is safe. Turbo drops the sandbox and never asks, so keep it to a virtual machine.",
        []],
      ["Hẹn giờ", "Scheduling",
        "`/schedule` hẹn agent quay lại làm tiếp, một lần hoặc lặp lại. Lịch gắn với hội thoại đang mở; việc cần chạy lâu dài thì dùng `/automation`.",
        "`/schedule` has the agent come back later, once or repeatedly. A schedule belongs to its conversation; for standing jobs use `/automation`.",
        [[`/schedule in 10 minutes, check whether the deploy finished and summarize any errors
/schedule every weekday at 9am, run git fetch and list stale local branches`, ""]]]
    ]]
];
