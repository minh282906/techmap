LESSONS["jupyter"] = [
    ["Dùng Jupyter", "Using Jupyter", [
      ["Cài và mở", "Install and open",
        "Lệnh cuối mở JupyterLab trong trình duyệt. Mỗi dự án nên có môi trường riêng.",
        "The last command opens JupyterLab in the browser. Give each project its own environment.",
        [[`python -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate
pip install jupyterlab pandas matplotlib
jupyter lab`, "", "bash"]]],
      ["Chạy từng ô", "Running cells",
        "`Shift+Enter` chạy ô và sang ô kế. Dòng cuối của ô tự hiện ra kết quả. `%timeit` đo thời gian chạy.",
        "`Shift+Enter` runs a cell and moves on. The last line of a cell is displayed automatically. `%timeit` measures run time.",
        [[`import pandas as pd

df = pd.DataFrame({"month": [1, 2, 3], "sales": [120, 150, 90]})
df.plot(x="month", y="sales", kind="bar")

%timeit df["sales"].sum()
df.describe()`, "", "python"]]],
      ["Xuất và dọn notebook", "Exporting and cleaning",
        "`nbconvert` đổi notebook thành HTML hoặc file `.py`, và xóa được output trước khi commit.",
        "`nbconvert` turns a notebook into HTML or a `.py` file, and can clear outputs before a commit.",
        [[`jupyter nbconvert --to html --execute report.ipynb
jupyter nbconvert --to script report.ipynb
jupyter nbconvert --clear-output --inplace report.ipynb`, "", "bash"]]]
    ]]
];
