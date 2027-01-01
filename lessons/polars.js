LESSONS["polars"] = [
    ["Dùng Polars", "Using Polars", [
      ["Lọc và gộp nhóm", "Filtering and grouping",
        "`pl.col` nói tới một cột. Nhiều phép tính trong một lệnh chạy song song.",
        "`pl.col` refers to a column. Several calculations in one call run in parallel.",
        [[`import polars as pl

df = pl.DataFrame({"city": ["Hanoi", "Hue", "Hanoi"], "total": [50, 20, 30]})

print(
    df.filter(pl.col("total") > 10)
    .group_by("city")
    .agg(pl.col("total").sum().alias("revenue"), pl.len().alias("orders"))
    .sort("revenue", descending=True)
)`, "", "python"]]],
      ["Chế độ lazy", "Lazy mode",
        "`scan_csv` chưa đọc file. Tới `collect` Polars mới chạy, và chỉ đọc phần cần.",
        "`scan_csv` doesn't read the file yet. `collect` runs the plan and reads only what it needs.",
        [[`import polars as pl

plan = (
    pl.scan_csv("orders.csv")
    .filter(pl.col("city") == "Hanoi")
    .select("id", "total")
)
print(plan.explain())
df = plan.collect()`, "", "python"]]],
      ["Thêm cột", "Adding columns",
        "`when` / `then` / `otherwise` thay cho câu if trên cả cột.",
        "`when` / `then` / `otherwise` is an if statement for a whole column.",
        [[`import polars as pl

df = pl.DataFrame({"total": [50, 20, 300]})
df = df.with_columns(
    (pl.col("total") * 1.1).alias("with_tax"),
    pl.when(pl.col("total") > 100)
    .then(pl.lit("big"))
    .otherwise(pl.lit("small"))
    .alias("size"),
)
print(df)`, "", "python"]]]
    ]]
];
