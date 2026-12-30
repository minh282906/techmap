LESSONS["clickhouse"] = [
    ["Dùng ClickHouse", "Using ClickHouse", [
      ["Tạo bảng", "Creating a table",
        "`ORDER BY` quyết định truy vấn nào nhanh. `LowCardinality` nén tốt cho cột có ít giá trị khác nhau. `TTL` tự xóa dữ liệu cũ.",
        "`ORDER BY` decides which queries are fast. `LowCardinality` compresses columns with few distinct values. `TTL` deletes old data for you.",
        [[`CREATE TABLE events (
    ts      DateTime,
    site    LowCardinality(String),
    path    String,
    user_id UInt64,
    ms      UInt32
)
ENGINE = MergeTree
PARTITION BY toYYYYMM(ts)
ORDER BY (site, ts)
TTL ts + INTERVAL 1 YEAR;`, ""]]],
      ["Truy vấn phân tích", "Analytics queries",
        "`uniq` đếm gần đúng nên nhanh, cần chính xác thì dùng `uniqExact`. `quantile` cho biết mức mà phần lớn yêu cầu không vượt qua.",
        "`uniq` counts approximately, which is fast; use `uniqExact` when you need the exact number. `quantile` shows the level most requests stay under.",
        [[`SELECT
    toStartOfHour(ts) AS hour,
    count()           AS views,
    uniq(user_id)     AS visitors,
    quantile(0.95)(ms) AS p95
FROM events
WHERE site = 'shop' AND ts >= now() - INTERVAL 1 DAY
GROUP BY hour
ORDER BY hour;`, ""]]]
    ]]
];
