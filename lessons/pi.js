LESSONS["pi"] = [
    ["Dùng Pi", "Using Pi", [
      ["Cài và chạy", "Installing and starting",
        "Tải script về đọc rồi mới chạy. Trên Windows có bản `install.ps1`. Lần đầu mở, gõ `/login` để nối gói thuê bao hoặc API key.",
        "Download the script and read it before running. Windows has an `install.ps1`. On first start, type `/login` to connect a subscription or API key.",
        [[`curl -fsSL https://pi.dev/install.sh -o install.sh
less install.sh && sh install.sh
cd shop && pi
pi --continue      # resume the latest session here`, "", "sh"]]],
      ["Tự lo vùng an toàn", "Bring your own safety",
        "Pi không hỏi trước mỗi lệnh. Dặn trong prompt không phải là rào chắn, nên muốn chắc thì giới hạn tool, hoặc chạy cả Pi trong container.",
        "Pi doesn't ask before each command. Telling it to be careful isn't a barrier, so limit its tools or run all of Pi in a container.",
        [[`pi --tools read,grep,find,ls --print "Find risky code in this project"
git switch -c try-pi      # work on a branch you can throw away`, "", "sh"]]],
      ["Thêm đúng phần cần", "Add only what you need",
        "Bắt đầu từ cách đơn giản nhất. Quy ước ghi vào `AGENTS.md`, câu hay lặp lại thành prompt template, chỉ viết extension khi cần tool mới.",
        "Start with the simplest option. Conventions go in `AGENTS.md`, repeated prompts become templates, and extensions are for when you need a new tool.",
        [[`AGENTS.md          rules for this folder
prompt template    a prompt you reuse from the / menu
skill              instructions and files for one kind of task
extension          new tools, commands or event handlers`, "", "text"]]],
      ["Dùng trong script", "In scripts",
        "`--print` trả lời rồi thoát. `--mode json` ghi từng sự kiện ra một dòng JSON để chương trình khác đọc.",
        "`--print` answers and exits. `--mode json` writes one JSON event per line for other programs to read.",
        [[`git diff | pi --print "Review this change"
pi --mode json "Inspect this repository" > events.jsonl`, "", "sh"]]]
    ]]
];
