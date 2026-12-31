LESSONS["csv"] = [
    ["Dùng CSV", "Using CSV", [
      ["Đừng tự tách bằng dấu phẩy", "Don't split on commas yourself",
        "Ô có dấu phẩy được bọc trong ngoặc kép, nên `split` cắt sai. Thư viện `csv` hiểu đúng.",
        "A field containing a comma is wrapped in quotes, so `split` cuts it in the wrong place. The `csv` library gets it right.",
        [["import csv\n\nline = '007,\"Mouse, wireless\",250000'\nprint(line.split(\",\"))\nprint(next(csv.reader([line])))", "['007', '\"Mouse', ' wireless\"', '250000']\n['007', 'Mouse, wireless', '250000']"]]],
      ["Đọc theo tên cột", "Reading by column name",
        "`DictReader` lấy dòng đầu làm tên cột, nên đổi thứ tự cột không làm hỏng code. Mọi ô đều là chữ, muốn cộng phải đổi sang số.",
        "`DictReader` takes column names from the first line, so reordering columns doesn't break your code. Every field is text, so convert before adding.",
        [["import csv, io\n\nfile = io.StringIO(\"code,price\\n007,250000\\n008,90000\\n\")\ntotal = 0\nfor row in csv.DictReader(file):\n    print(row[\"code\"], row[\"price\"])\n    total += int(row[\"price\"])\nprint(total)", "007 250000\n008 90000\n340000"]]],
      ["Ghi file cho Excel", "Writing a file for Excel",
        "`utf-8-sig` thêm dấu nhận biết ở đầu file để Excel hiện đúng tiếng Việt. Thiếu `newline=\"\"` thì trên Windows bị thừa dòng trống.",
        "`utf-8-sig` adds a marker at the start so Excel shows accented text correctly. Without `newline=\"\"`, Windows adds blank lines.",
        [["import csv\n\nrows = [[\"code\", \"name\"], [\"007\", \"Chuột không dây\"]]\nwith open(\"products.csv\", \"w\", newline=\"\", encoding=\"utf-8-sig\") as file:\n    csv.writer(file).writerows(rows)", ""]]],
      ["Giữ số 0 đứng đầu với pandas", "Keeping leading zeros in pandas",
        "pandas tự đoán kiểu nên mã `007` thành số 7. Khai báo cột đó là chữ bằng `dtype`. Số điện thoại, mã bưu chính cũng gặp lỗi này.",
        "pandas guesses types, so the code `007` becomes the number 7. Declare that column as text with `dtype`. Phone numbers and postcodes have the same problem.",
        [["import io\nimport pandas as pd\n\ntext = \"code,price\\n007,250000\\n\"\nprint(pd.read_csv(io.StringIO(text))[\"code\"][0])\nprint(pd.read_csv(io.StringIO(text), dtype={\"code\": str})[\"code\"][0])", "7\n007"]]]
    ]]
];
