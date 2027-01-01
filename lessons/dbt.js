LESSONS["dbt"] = [
    ["Dùng dbt", "Using dbt", [
      ["Một bảng là một câu SELECT", "One table, one SELECT",
        "`source` chỉ bảng thô, `ref` chỉ bảng dbt khác. Không viết tên bảng thẳng vào câu lệnh.",
        "`source` points at raw tables and `ref` at other dbt tables. Avoid writing table names directly.",
        [[`-- models/staging/stg_orders.sql
SELECT
  id AS order_id,
  customer_id,
  total,
  CAST(created_at AS DATE) AS order_date
FROM {{ source('shop', 'orders') }}
WHERE total > 0`, "", "sql"],
        [`-- models/marts/daily_sales.sql
{{ config(materialized='table') }}

SELECT order_date, SUM(total) AS revenue
FROM {{ ref('stg_orders') }}
GROUP BY order_date`, "", "sql"]]],
      ["Khai báo nguồn và test", "Declaring sources and tests",
        "dbt tạo câu kiểm tra từ file này, sai thì báo ngay lúc build.",
        "dbt builds checks from this file and reports failures during the build.",
        [[`sources:
  - name: shop
    tables:
      - name: orders

models:
  - name: stg_orders
    columns:
      - name: order_id
        data_tests:
          - unique
          - not_null`, "", "yaml"]]],
      ["Chạy", "Running",
        "`build` vừa tạo bảng vừa test. Dấu `+` lấy thêm mọi bảng đứng trước.",
        "`build` creates tables and tests them. The `+` also takes every table upstream.",
        [[`dbt debug
dbt build
dbt build --select +daily_sales
dbt docs generate`, "", "sh"]]]
    ]]
];
