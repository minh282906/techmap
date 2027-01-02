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
      ["Xem mạng lưới bằng Graph View", "Seeing the network in Graph View",
        "Bấm Ctrl+G để mở (Mac là Cmd+G). Chấm càng to thì càng nhiều ghi chú nối tới. Gõ các dòng dưới vào ô lọc để bớt rối.",
        "Press Ctrl+G to open it (Cmd+G on a Mac). A bigger dot has more notes linking to it. Type any of these in the filter box to cut the clutter.",
        [[`path:projects
tag:#docker
-path:daily
tag:#docker -path:archive`, "", "text"]]],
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
