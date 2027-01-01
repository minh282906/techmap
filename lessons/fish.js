LESSONS["fish"] = [
    ["Dùng fish", "Using fish", [
      ["Những phím nên biết", "Keys worth knowing",
        "Chữ mờ là gợi ý từ lịch sử.",
        "The faded text is a suggestion from your history.",
        [[`Right arrow     accept the whole suggestion
Alt + Right     accept one word
Tab             list options for this command
Up arrow        search history for what you typed
Alt + H         open the manual page`, "", "text"]]],
      ["Biến, hàm, viết tắt", "Variables, functions, abbreviations",
        "Gán biến bằng `set`, không dùng dấu `=`. Khối lệnh đóng bằng `end`.",
        "Assign with `set`, not `=`. Blocks close with `end`.",
        [[`set -gx EDITOR nvim
fish_add_path ~/.local/bin
abbr --add gs git status

function mkcd
    mkdir -p $argv[1]; and cd $argv[1]
end
funcsave mkcd`, "", "text"]]],
      ["Khác Bash ở đâu", "Where it differs from Bash",
        "Ba chỗ hay vấp nhất khi chép lệnh.",
        "The three most common snags when copying commands.",
        [[`# Bash
export NAME=An
for f in *.txt; do echo "$f"; done

# fish
set -gx NAME An
for f in *.txt; echo $f; end

# run a Bash line as it is
bash -c 'source env.sh && ./start.sh'`, "", "text"]]]
    ]]
];
