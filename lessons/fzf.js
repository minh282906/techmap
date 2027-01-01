LESSONS["fzf"] = [
    ["Dùng fzf", "Using fzf", [
      ["Bật phím tắt", "Turning on shortcuts",
        "Thêm một dòng vào file cấu hình shell.",
        "Add one line to your shell's config file.",
        [[`eval "$(fzf --bash)"     # ~/.bashrc
source <(fzf --zsh)      # ~/.zshrc
fzf --fish | source      # ~/.config/fish/config.fish`, "", "sh"],
        [`CTRL-R   search command history
CTRL-T   insert a file name
ALT-C    change directory`, "", "text"]]],
      ["Ghép với lệnh khác", "Combining with other commands",
        "Dòng chọn được trả về cho lệnh đứng ngoài.",
        "The chosen line goes back to the outer command.",
        [[`vim "$(fzf)"
git switch "$(git branch --format='%(refname:short)' | fzf)"
fzf --preview 'head -n 50 {}'`, "", "sh"]]],
      ["Chọn nhiều dòng", "Picking several lines",
        "`--multi` cho chọn nhiều bằng phím Tab.",
        "`--multi` lets you mark several with Tab.",
        [[`git status --short | fzf --multi | awk '{print $2}' | xargs git add`, "", "sh"]]]
    ]]
];
