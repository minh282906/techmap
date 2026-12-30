LESSONS["zsh"] = [
    ["Dùng Zsh", "Using Zsh", [
      ["File .zshrc", "The .zshrc file",
        "`.zshrc` chạy mỗi lần mở shell tương tác. Bật hệ thống gợi ý bằng `compinit`, và lưu lịch sử chung cho mọi cửa sổ.",
        "`.zshrc` runs for each interactive shell. Enable completion with `compinit` and share history between windows.",
        [[`autoload -Uz compinit && compinit
HISTSIZE=50000 SAVEHIST=50000 HISTFILE=~/.zsh_history
setopt SHARE_HISTORY HIST_IGNORE_ALL_DUPS AUTO_CD

alias gs='git status --short'
export EDITOR=nvim
typeset -U path
path=(~/.local/bin $path)`, ""]]],
      ["Glob mở rộng", "Extended globs",
        "`**` tìm trong mọi thư mục con. Phần trong ngoặc là bộ lọc: `.` là file, `/` là thư mục, `om` xếp theo thời gian sửa.",
        "`**` searches all subfolders. The part in parentheses filters: `.` for files, `/` for folders and `om` to sort by modification time.",
        [[`ls **/*.ts(.om[1,5])      # five most recently changed
ls -d *(/)                # folders only
ls **/*(.Lm+10)           # files over 10 MB`, "", "sh"]]],
      ["Khác Bash ở đâu", "How it differs from Bash",
        "Zsh không tách từ khi mở biến không có nháy, và mảng bắt đầu từ 1. Glob không khớp gì thì báo lỗi. Vì vậy script dùng chung nên viết cho Bash với shebang rõ ràng.",
        "Zsh doesn't split unquoted variables, and arrays start at 1. A glob with no matches is an error. For shared scripts, write Bash with an explicit shebang.",
        [[`files=(a.txt b.txt)
echo $files[1]        # a.txt
text="one two"
print -l $text        # one line; print -l \${=text} splits it`, ""]]]
    ]]
];
