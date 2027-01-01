LESSONS["gemini-notebook"] = [
    ["Dùng Gemini Notebook", "Using Gemini Notebook", [
      ["Hỏi trên tài liệu kỹ thuật", "Asking technical documents",
        "Tạo notebook, thêm docs hoặc đặc tả làm nguồn rồi hỏi cụ thể. Bấm số dẫn nguồn để đọc đoạn gốc.",
        "Create a notebook, add docs or a spec as sources and ask something specific. Click a citation to read the original passage.",
        [[`Using only these sources, list every breaking change between v4 and v5.
For each one: what changed, which code is affected, how to fix it.
If the sources do not say, write "not stated".`, "", "text"]]],
      ["Hỏi trên file dữ liệu", "Asking a data file",
        "Nói rõ cột nào, lọc ra sao, và bảo nó đưa cả code để bạn kiểm lại. Cần tài khoản đã mở phần chạy code.",
        "Name the columns and filters, and ask for the code so you can check it. Your account needs code execution.",
        [[`From sales.csv, total "amount" by month for 2026.
Leave out rows where status is "cancelled".
Show the code you ran and how many rows were left out.`, "", "text"]]],
      ["Chuyển sang Colab khi cần chạy lại", "Moving to Colab when you must rerun it",
        "Việc làm mỗi tháng thì nên có code của riêng bạn. Chép đoạn code sang Colab rồi chạy lại để so kết quả.",
        "For a monthly job, keep your own code. Copy it to Colab and run it again to compare results.",
        [[`import pandas as pd

sales = pd.read_csv("sales.csv", parse_dates=["date"])
sales = sales[(sales["date"].dt.year == 2026) & (sales["status"] != "cancelled")]
print(sales.groupby(sales["date"].dt.month)["amount"].sum())`, "", "python"]]]
    ]]
];
