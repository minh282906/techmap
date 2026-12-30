LESSONS["jq"] = [
    ["Dùng jq", "Using jq", [
      ["Lấy và lọc", "Picking and filtering",
        "`.` là đầu vào, `[]` duyệt mảng, `|` nối bước. `-r` in chuỗi không có dấu nháy để dùng trong shell.",
        "`.` is the input, `[]` iterates arrays and `|` chains steps. `-r` prints strings without quotes for the shell.",
        [[`jq '.name' package.json
jq -r '.dependencies | keys[]' package.json
jq '.[] | select(.age >= 18) | {name, age}' users.json`, "", "sh"]]],
      ["Biến đổi", "Transforming",
        "`map` đổi từng phần tử, `group_by` gom nhóm, `add` cộng dồn. Bọc trong `[]` để gom kết quả lại thành mảng.",
        "`map` changes each item, `group_by` groups and `add` sums. Wrap an expression in `[]` to collect results into an array.",
        [[`jq 'group_by(.city) | map({city: .[0].city, total: map(.amount) | add})' orders.json
jq -r '.[] | [.id, .name, .email] | @csv' users.json > users.csv`, "", "sh"]]],
      ["Truyền giá trị và sửa file", "Passing values and editing",
        "Dùng `--arg` thay vì ghép chuỗi vào biểu thức. jq không sửa trực tiếp file, phải ghi ra file tạm. `-e` đặt exit code theo kết quả.",
        "Use `--arg` rather than splicing strings into the filter. jq doesn't edit in place, so write a temporary file. `-e` sets the exit code from the result.",
        [[`jq --arg v "2.0.0" '.version = $v' package.json > tmp.json && mv tmp.json package.json
curl -s https://api.example.com/health | jq -e '.status == "ok"' > /dev/null && echo up`, "", "sh"]]]
    ]]
];
