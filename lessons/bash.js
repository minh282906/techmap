LESSONS["bash"] = [
    ["Viết script Bash", "Writing Bash scripts", [
      ["Biến và dấu nháy", "Variables and quoting",
        "Luôn đặt biến trong nháy kép, nếu không tên file có dấu cách sẽ bị tách thành nhiều từ. `set -euo pipefail` cho script dừng khi có lệnh lỗi hoặc biến chưa khai báo.",
        "Always double-quote variables, or file names with spaces split into several words. `set -euo pipefail` stops the script on failed commands and unset variables.",
        [[`#!/usr/bin/env bash
set -euo pipefail

dir=\${1:?usage: backup.sh DIR}
name="$(basename "$dir")-$(date +%F).tar.gz"
tar -czf "$name" "$dir"
echo "saved $name"`, ""]]],
      ["Cắt và thay chuỗi","Cutting and replacing text","Bash cắt, thay chuỗi ngay trong `${...}`, không cần gọi `sed`. `%` cắt ở cuối, `#` cắt ở đầu, viết đôi là cắt phần dài nhất. `read` với `IFS` tách chuỗi theo dấu phẩy. `^^` cần Bash 4 trở lên, mà macOS có sẵn bản 3.2.","Bash cuts and replaces text inside `${...}` without calling `sed`. `%` cuts from the end and `#` from the start; doubled, they cut the longest match. `read` with `IFS` splits on a comma. `^^` needs Bash 4 or later, while macOS ships 3.2.",[["file=\"report-2026.tar.gz\"\n\necho \"${#file}\"            # length\necho \"${file:0:6}\"         # 6 characters from position 0\necho \"${file%.tar.gz}\"     # cut from the end\necho \"${file##*.}\"         # keep what follows the last dot\necho \"${file/2026/2027}\"   # replace\necho \"${file^^}\"           # upper case\n\nIFS=, read -r name age <<< \"An,20\"\necho \"$name is $age\"","18\nreport\nreport-2026\ngz\nreport-2027.tar.gz\nREPORT-2026.TAR.GZ\nAn is 20","bash"]]],
      ["Điều kiện và vòng lặp", "Conditions and loops",
        "Dùng `[[ ]]` thay cho `[ ]`. Lặp qua file bằng glob, không lặp qua kết quả của `ls`.",
        "Use `[[ ]]` rather than `[ ]`. Loop over files with a glob, never over the output of `ls`.",
        [[`for file in logs/*.log; do
  [[ -s "$file" ]] || continue
  lines=$(wc -l < "$file")
  if (( lines > 1000 )); then gzip "$file"; fi
done

while IFS=, read -r name email; do
  echo "$name <$email>"
done < users.csv`, ""]]],
      ["Pipe và chuyển hướng", "Pipes and redirection",
        "`>` ghi đè, `>>` ghi nối, `2>&1` gộp lỗi vào output. Pipe đưa output của lệnh trước vào lệnh sau.",
        "`>` overwrites, `>>` appends and `2>&1` merges errors into output. A pipe feeds one command's output to the next.",
        [[`cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head
make > build.log 2>&1
diff <(sort a.txt) <(sort b.txt)`, "", "sh"]]],
      ["Hàm, mảng, dọn dẹp", "Functions, arrays, cleanup",
        "`trap` chạy khi script kết thúc, kể cả lúc lỗi. Dùng mảng để ghép tham số, tránh ghép chuỗi. Kiểm tra script bằng ShellCheck.",
        "`trap` runs when the script ends, even on failure. Build arguments in an array, not a string. Check scripts with ShellCheck.",
        [[`tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

fetch() {
  local url=$1 out=$2
  local args=(--fail --silent --location)
  [[ -n "\${TOKEN:-}" ]] && args+=(--header "Authorization: Bearer $TOKEN")
  curl "\${args[@]}" --output "$out" "$url"
}
fetch https://example.com "$tmp/page.html"`, ""]]],
      ["Mảng kết hợp và đếm","Associative arrays and counting","`declare -A` tạo bảng khóa và giá trị. Thứ tự khóa không cố định nên phải qua `sort`. Bản Bash 3.2 có sẵn trên macOS chưa có tính năng này. Dữ liệu lớn thì `sort | uniq -c` hoặc `awk` nhanh hơn nhiều.","`declare -A` makes a table of keys and values. Key order isn't fixed, so pass it through `sort`. The Bash 3.2 that comes with macOS lacks this. For large data, `sort | uniq -c` or `awk` is much faster.",[["declare -A count\nfor word in to be or not to be; do\n  count[$word]=$(( ${count[$word]:-0} + 1 ))\ndone\nfor word in \"${!count[@]}\"; do\n  echo \"$word ${count[$word]}\"\ndone | sort\n\nprintf '%s\\n' to be or not to be | sort | uniq -c | sort -k1,1nr -k2 |\n  awk '{print $2\"=\"$1}' | paste -sd' '","be 2\nnot 1\nor 1\nto 2\nbe=2 to=2 not=1 or=1"]]],
      ["Đọc tham số dòng lệnh","Reading command-line options","Vòng `while` cùng `case` hiểu được cả dạng ngắn lẫn dài, không cần công cụ ngoài. `set --` ở đây chỉ để giả làm tham số khi chạy thử. `${1:?...}` báo lỗi và dừng khi thiếu giá trị.","A `while` loop with `case` handles short and long options with no extra tools. `set --` is here only to fake arguments for the demo. `${1:?...}` prints an error and stops when a value is missing.",[["set -- --width 640 -v photo.png \"my cat.png\"\n\nwidth=800 verbose=no files=()\nwhile (( $# )); do\n  case $1 in\n    -w|--width) width=${2:?--width needs a number}; shift ;;\n    -v|--verbose) verbose=yes ;;\n    -*) echo \"unknown option: $1\" >&2; exit 2 ;;\n    *) files+=(\"$1\") ;;\n  esac\n  shift\ndone\necho \"$width $verbose ${#files[@]}\"\nprintf '[%s]' \"${files[@]}\"; echo","640 yes 2\n[photo.png][my cat.png]"]]],
      ["Đọc file từng dòng","Reading a file line by line","Dùng `while IFS= read -r`: giữ nguyên khoảng trắng và dấu `\\`. Đừng dùng `for line in $(cat file)`, vì nó cắt theo khoảng trắng. Đưa dữ liệu vào bằng `<` chứ không qua pipe, nếu không biến sửa trong vòng lặp sẽ mất.","Use `while IFS= read -r`, which keeps spaces and `\\` intact. Avoid `for line in $(cat file)`, which splits on spaces. Feed the data with `<` rather than a pipe, or variables changed in the loop are lost.",[["total=0\nwhile IFS=, read -r name price; do\n  echo \"$name costs $price\"\n  (( total += price ))\ndone <<'EOF'\ngreen tea,200\nramen,900\nEOF\necho \"total $total\"\n\nlost=0\nprintf '1\\n2\\n' | while read -r n; do (( lost += n )); done\necho \"through a pipe: $lost\"","green tea costs 200\nramen costs 900\ntotal 1100\nthrough a pipe: 0"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Biến rỗng và lệnh xóa", "Empty variables and rm",
        "Biến viết sai tên hoặc rỗng thì `rm -rf \"$DIR/\"*` thành `rm -rf /*`. Dấu `:?` dừng script ngay. Khi đọc script lạ, thêm `echo` trước lệnh xóa để xem nó định xóa gì.",
        "A misspelled or empty variable turns `rm -rf \"$DIR/\"*` into `rm -rf /*`. `:?` stops the script instead. When reading an unfamiliar script, put `echo` before the delete to see what it would remove.",
        [[`BUILD_DIR=""
echo rm -rf "$BUILD_DIR/"'*'

( echo rm -rf "\${BUILD_DIR:?is empty}/"'*' ) 2>&1 | sed 's/.*BUILD_DIR/BUILD_DIR/'`, `rm -rf /*
BUILD_DIR: is empty`, "sh"]]],
      ["Lỗi bị pipe che mất", "Errors hidden by a pipe",
        "Exit code của pipe là của lệnh cuối, nên sao lưu hỏng vẫn báo thành công. `pipefail` sửa điều đó.",
        "A pipe returns the last command's exit code, so a failed backup reports success. `pipefail` fixes that.",
        [[`false | gzip > /dev/null
echo "without pipefail: $?"

set -o pipefail
false | gzip > /dev/null
echo "with pipefail: $?"`, `without pipefail: 0
with pipefail: 1`, "sh"]]],
      ["Trước khi chạy script lạ", "Before running a strange script",
        "Không dán thẳng `curl ... | bash`. Tải về, đọc, tìm các từ khóa dưới đây, rồi mới chạy. `bash -n` kiểm tra cú pháp mà không chạy gì.",
        "Don't paste `curl ... | bash` directly. Download it, read it, search for the keywords below and only then run it. `bash -n` checks syntax without running anything.",
        [[`curl -fsSL https://example.com/install.sh -o install.sh
grep -nE "sudo|rm -|curl|eval|base64|chmod|>> ~/" install.sh
bash -n install.sh
bash -x install.sh`, "", "sh"]]]
    ]]
];
