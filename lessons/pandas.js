LESSONS["pandas"] = [
    ["Bảng dữ liệu", "Tables", [
      ["Series và DataFrame", "Series and DataFrame",
        "`DataFrame` là bảng, mỗi cột là một `Series` có kiểu riêng, mỗi hàng có nhãn index. `head`, `info`, `describe` là ba lệnh đầu tiên khi mở dữ liệu mới.",
        "A `DataFrame` is a table, each column is a `Series` with its own type, and rows carry an index label. `head`, `info` and `describe` are the first three commands on new data.",
        [[`import pandas as pd

df = pd.DataFrame({
    "city": ["Hue", "Hanoi", "Hue", "Hanoi"],
    "month": [1, 1, 2, 2],
    "sales": [10, 25, 14, 31],
})
print(df.head(2))
print(df.shape, df.dtypes.to_dict())
print(df["sales"].describe()[["mean", "min", "max"]])`, `    city  month  sales
0    Hue      1     10
1  Hanoi      1     25
(4, 3) {'city': <StringDtype(storage='python', na_value=nan)>, 'month': dtype('int64'), 'sales': dtype('int64')}
mean    20.0
min     10.0
max     31.0
Name: sales, dtype: float64`]]],
      ["Đọc và ghi", "Reading and writing",
        "`read_csv` tự đoán kiểu; mã số có số 0 ở đầu phải khai `dtype=str` kẻo mất số 0. Parquet nhỏ hơn, nhanh hơn CSV và giữ nguyên kiểu, nhưng cần cài thêm `pyarrow`.",
        "`read_csv` guesses types; codes with leading zeros need `dtype=str` or the zeros vanish. Parquet is smaller and faster than CSV and keeps types, but needs `pyarrow`.",
        [[`import io
import pandas as pd

text = "code,date,amount\\n007,2026-01-05,12.5\\n012,2026-01-06,8\\n"
df = pd.read_csv(io.StringIO(text), dtype={"code": str}, parse_dates=["date"])
print(df)
print(df["date"].dt.day_name().tolist())
print(df.to_csv(index=False).splitlines()[1])`, `  code       date  amount
0  007 2026-01-05    12.5
1  012 2026-01-06     8.0
['Monday', 'Tuesday']
007,2026-01-05,12.5`]]],
      ["Chọn hàng và cột", "Selecting rows and columns",
        "`loc` theo nhãn hoặc điều kiện, `iloc` theo vị trí. Ghép điều kiện bằng `&`, `|` kèm ngoặc. Từ pandas 3, gán kiểu `df[\"a\"][mask] = x` không còn sửa bảng gốc, phải dùng một lệnh `loc`.",
        "`loc` selects by label or condition and `iloc` by position. Combine conditions with `&` and `|` in parentheses. Since pandas 3, chained `df[\"a\"][mask] = x` no longer changes the original; use a single `loc`.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "Binh", "Chi"], "age": [20, 35, 28]})
print(df.loc[df["age"] > 25, ["name"]])
print(df.iloc[0]["name"], df.query("20 < age < 30")["name"].tolist())
df.loc[df["name"] == "An", "age"] = 21
print(df["age"].tolist())`, `   name
1  Binh
2   Chi
An ['Chi']
[21, 35, 28]`]]]
    ]],
    ["Làm sạch và biến đổi", "Cleaning and transforming", [
      ["Cột mới", "New columns",
        "Tính trên cả cột thay vì lặp từng hàng. `assign` trả về bảng mới nên nối chuỗi được. `apply` theo hàng rất chậm, chỉ dùng khi không còn cách nào.",
        "Compute on whole columns rather than looping over rows. `assign` returns a new table and chains well. Row-wise `apply` is very slow; use it only as a last resort.",
        [[`import pandas as pd

df = pd.DataFrame({"item": ["pen", "desk"], "price": [2.0, 90.0], "qty": [10, 1]})
out = (
    df.assign(total=lambda d: d["price"] * d["qty"])
      .assign(size=lambda d: d["total"].where(d["total"] > 50, 0))
      .sort_values("total", ascending=False)
      .rename(columns={"qty": "quantity"})
)
print(out)
print(pd.cut(df["price"], [0, 10, 100], labels=["low", "high"]).tolist())`, `   item  price  quantity  total  size
1  desk   90.0         1   90.0  90.0
0   pen    2.0        10   20.0   0.0
['low', 'high']`]]],
      ["Dữ liệu thiếu và trùng", "Missing and duplicate data",
        "Đếm chỗ thiếu trước rồi mới quyết định bỏ hay điền. Giá trị thiếu là `NaN`, không so sánh được bằng `==` mà phải dùng `isna`.",
        "Count what is missing before deciding to drop or fill. A missing value is `NaN`, which can't be compared with `==`; use `isna`.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "An", "Chi"], "age": [20, 20, None], "city": ["Hue", "Hue", None]})
print(df.isna().sum().to_dict(), df.duplicated().sum())
clean = df.drop_duplicates().fillna({"age": df["age"].median(), "city": "unknown"})
print(clean)
print(pd.to_numeric(pd.Series(["1", "x"]), errors="coerce").tolist())`, `{'name': 0, 'age': 1, 'city': 1} 1
  name   age     city
0   An  20.0      Hue
2  Chi  20.0  unknown
[1.0, nan]`]]],
      ["Chuỗi và ngày tháng", "Text and dates",
        "`.str` và `.dt` áp phép xử lý cho cả cột. `resample` gộp theo khoảng thời gian khi index là ngày.",
        "`.str` and `.dt` apply operations to a whole column. `resample` groups by time period when the index holds dates.",
        [[`import pandas as pd

s = pd.Series([" An Tran ", "binh LE"])
print(s.str.strip().str.title().str.split().str[-1].tolist())

daily = pd.Series(range(1, 32), index=pd.date_range("2026-01-01", periods=31))
print(daily.resample("W").sum().head(2))
print(daily.rolling(7).mean().iloc[-1])`, `['Tran', 'Le']
2026-01-04    10
2026-01-11    56
Freq: W-SUN, dtype: int64
28.0`]]]
    ]],
    ["Gộp và ghép", "Grouping and joining", [
      ["groupby", "groupby",
        "Chia nhóm, tính trên từng nhóm, ghép lại. `agg` đặt tên cho từng cột kết quả. `transform` trả kết quả về đúng số hàng ban đầu, tiện để tính tỉ lệ trong nhóm.",
        "Split into groups, compute on each, combine. `agg` names each result column. `transform` returns as many rows as the original, handy for shares within a group.",
        [[`import pandas as pd

df = pd.DataFrame({"city": ["Hue", "Hanoi", "Hue", "Hanoi"], "sales": [10, 25, 14, 31]})
print(df.groupby("city").agg(total=("sales", "sum"), orders=("sales", "count")))
df["share"] = (df["sales"] / df.groupby("city")["sales"].transform("sum")).round(2)
print(df)`, `       total  orders
city                
Hanoi     56       2
Hue       24       2
    city  sales  share
0    Hue     10   0.42
1  Hanoi     25   0.45
2    Hue     14   0.58
3  Hanoi     31   0.55`]]],
      ["merge và concat", "merge and concat",
        "`merge` ghép theo khóa như JOIN trong SQL. Luôn đặt `validate` để phát hiện khóa bị trùng làm nhân đôi số hàng. `concat` xếp chồng các bảng.",
        "`merge` joins on a key like SQL. Set `validate` to catch duplicate keys that would multiply rows. `concat` stacks tables.",
        [[`import pandas as pd

orders = pd.DataFrame({"id": [1, 2, 3], "user": ["a", "b", "x"]})
users = pd.DataFrame({"user": ["a", "b"], "city": ["Hue", "Hanoi"]})
print(orders.merge(users, on="user", how="left", validate="many_to_one"))
print(len(pd.concat([orders, orders], ignore_index=True)))`, `   id user   city
0   1    a    Hue
1   2    b  Hanoi
2   3    x    NaN
6`]]],
      ["Bảng xoay", "Pivot tables",
        "`pivot_table` đưa giá trị một cột thành nhiều cột, `melt` làm ngược lại. Dạng dài (mỗi hàng một quan sát) thường dễ xử lý và vẽ hơn.",
        "`pivot_table` spreads one column's values into many columns and `melt` does the reverse. Long form, one observation per row, is usually easier to process and plot.",
        [[`import pandas as pd

df = pd.DataFrame({"city": ["Hue", "Hue", "Hanoi"], "month": ["Jan", "Feb", "Jan"], "sales": [10, 14, 25]})
wide = df.pivot_table(index="city", columns="month", values="sales", aggfunc="sum", fill_value=0)
print(wide)
print(wide.reset_index().melt(id_vars="city", value_name="sales").shape)`, `month  Feb  Jan
city           
Hanoi    0   25
Hue     14   10
(4, 3)`]]]
    ]],
    ["Hiệu năng", "Performance", [
      ["Dữ liệu lớn", "Large data",
        "pandas giữ hết dữ liệu trong RAM. Trước tiên chỉ đọc cột cần, đổi chữ lặp lại sang `category`, hoặc đọc theo từng phần bằng `chunksize`. Vẫn không đủ thì chuyển sang Polars hoặc DuckDB.",
        "pandas holds everything in RAM. First read only the columns you need, turn repeated text into `category`, or read in pieces with `chunksize`. If that isn't enough, move to Polars or DuckDB.",
        [[`import io
import pandas as pd

city = pd.Series(["Hanoi", "Hue"] * 50_000)
small = city.astype("category")
print(small.memory_usage(deep=True) < city.memory_usage(deep=True) / 5)

text = "a,b\\n" + "\\n".join(f"{i},{i * 2}" for i in range(1000))
total = sum(part["b"].sum() for part in pd.read_csv(io.StringIO(text), usecols=["b"], chunksize=300))
print(total)`, `True
999000`]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["merge làm tăng số dòng", "merge adds rows",
        "Bảng bên phải có khóa trùng thì mỗi dòng bên trái bị nhân lên, và tổng tiền sai. Thêm `validate` để pandas báo lỗi ngay, hoặc so `len` trước và sau.",
        "Duplicate keys on the right multiply rows on the left, and totals go wrong. Add `validate` so pandas raises at once, or compare `len` before and after.",
        [[`import pandas as pd
orders = pd.DataFrame({"user": [1, 2], "total": [100, 50]})
users = pd.DataFrame({"user": [1, 1, 2], "city": ["Hue", "Hue", "Hanoi"]})

print(orders["total"].sum(), orders.merge(users, on="user")["total"].sum())
try:
    orders.merge(users, on="user", validate="many_to_one")
except pd.errors.MergeError as e:
    print("MergeError")`, `150 250
MergeError`]]],
      ["Mất số 0 ở đầu", "Lost leading zeros",
        "Đọc CSV thì pandas tự đoán kiểu, nên mã bưu chính và số điện thoại mất số 0. Khai `dtype` cho mọi cột là mã, không phải số để tính.",
        "When reading CSV, pandas guesses types, so postcodes and phone numbers lose their zeros. Set `dtype` for every column that is a code rather than a quantity.",
        [[`import io
import pandas as pd
csv = "code,qty\\n00123,5\\n04567,2\\n"
print(pd.read_csv(io.StringIO(csv))["code"].tolist())
print(pd.read_csv(io.StringIO(csv), dtype={"code": str})["code"].tolist())`, `[123, 4567]
['00123', '04567']`]]],
      ["Dòng trống bị bỏ qua", "Silently skipped values",
        "`groupby` bỏ các dòng có khóa trống, còn `mean` bỏ ô trống khỏi mẫu số. Cả hai không báo gì. Đếm `isna` trước khi tin một con số.",
        "`groupby` drops rows with a missing key, and `mean` leaves missing cells out of the count. Neither says so. Count `isna` before trusting a number.",
        [[`import pandas as pd
df = pd.DataFrame({"city": ["Hue", "Hue", None], "total": [10, None, 30]})
print(df.isna().sum().to_dict())
print(df.groupby("city")["total"].sum().to_dict())
print(df.groupby("city", dropna=False)["total"].sum().sum())`, `{'city': 1, 'total': 1}
{'Hue': 10.0}
40.0`]]]
    ]]
];
