LESSONS["obsidian"] = [
    ["Dùng Obsidian", "Using Obsidian", [
      ["Viết và nối ghi chú", "Writing and linking notes",
        "Ngoài Markdown thường, Obsidian có thêm vài ký hiệu riêng. App khác mở file vẫn đọc được chữ.",
        "Obsidian adds a few marks to plain Markdown. Other apps can still read the text.",
        [[`---
tags: [docker, notes]
---

# Docker volumes

See also [[Docker networks]].

> [!tip]
> Name your volumes so you can find them later.

==Remember this==  %%hidden comment%%`, "", "markdown"]]],
      ["Lưu bằng Git", "Keeping notes in Git",
        "File workspace đổi liên tục theo cửa sổ đang mở, nên bỏ qua nó.",
        "The workspace file changes with every open pane, so ignore it.",
        [[`cd ~/notes
git init
printf '.obsidian/workspace*.json\\n' > .gitignore
git add .
git commit -m "Start notes"`, "", "sh"]]]
    ]]
];
