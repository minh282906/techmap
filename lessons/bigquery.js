LESSONS["bigquery"] = [
    ["Dùng BigQuery", "Using BigQuery", [
      ["Hỏi dữ liệu công khai", "Querying public data",
        "Google có sẵn nhiều bảng công khai để tập. Tên bảng đặt trong dấu huyền.",
        "Google hosts many public tables to practise on. Table names go in backticks.",
        [[`SELECT name, SUM(number) AS total
FROM \`bigquery-public-data.usa_names.usa_1910_2013\`
WHERE state = 'TX'
GROUP BY name
ORDER BY total DESC
LIMIT 10;`, "", "sql"]]],
      ["Biết trước chi phí", "Knowing the cost first",
        "`--dry_run` chỉ báo sẽ đọc bao nhiêu byte, không tốn tiền. `--maximum_bytes_billed` chặn câu quá tay.",
        "`--dry_run` only reports how many bytes would be read, at no cost. `--maximum_bytes_billed` stops a runaway query.",
        [[`bq query --use_legacy_sql=false --dry_run 'SELECT name FROM shop.orders'
bq query --use_legacy_sql=false --maximum_bytes_billed=1000000000 \\
  'SELECT name FROM shop.orders'`, "", "sh"]]],
      ["Chia bảng theo ngày", "Partitioning by date",
        "Lọc theo ngày thì chỉ đọc các ngày đó. `require_partition_filter` bắt mọi người phải lọc.",
        "A date filter reads only those days. `require_partition_filter` makes everyone use one.",
        [[`CREATE TABLE shop.orders (
  id INT64,
  city STRING,
  total NUMERIC,
  created_at TIMESTAMP
)
PARTITION BY DATE(created_at)
CLUSTER BY city
OPTIONS (require_partition_filter = TRUE);`, "", "sql"]]]
    ]]
];
