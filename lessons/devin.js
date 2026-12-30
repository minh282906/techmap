LESSONS["devin"] = [
    ["Dùng Devin Desktop", "Using Devin Desktop", [
      ["Agent local và cloud", "Local and cloud agents",
        "Devin Local chạy trên máy bạn, Devin Cloud chạy trên máy ảo riêng. Agent Command Center xem cả hai trong một màn hình. Việc cần môi trường local thì chạy local, việc dài và độc lập thì đẩy lên cloud.",
        "Devin Local runs on your machine and Devin Cloud on its own VM. Agent Command Center shows both in one view. Keep work that needs your environment local, and send long independent jobs to the cloud.",
        []],
      ["Rule", "Rules",
        "Cách đơn giản nhất là `AGENTS.md`. Muốn chia theo loại file thì đặt trong `.devin/rules`. File `.windsurf/rules` cũ vẫn được đọc.",
        "The simplest option is `AGENTS.md`. To split by file type, use `.devin/rules`. Old `.windsurf/rules` files are still read.",
        [[`---
trigger: glob
globs: "**/*.test.ts"
---
Use \`describe\` and \`it\` blocks. Mock external API calls.`, ""]]],
      ["Quyền", "Permissions",
        "Có ba mức: Deny chặn hẳn, Ask hỏi trước, Allow tự chạy. Deny luôn được ưu tiên. Nên chặn đọc file khóa ngay từ đầu.",
        "There are three levels: Deny blocks, Ask prompts and Allow runs without asking. Deny always wins. Block key files from the start.",
        [[`Deny   Read(**/*.pem)
Deny   Read(**/.env)`, "", "text"]]]
    ]]
];
