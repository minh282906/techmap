LESSONS["superset"] = [
    ["Dùng Apache Superset", "Using Apache Superset", [
      ["Chạy thử bằng Docker", "Trying it with Docker",
        "Mở http://localhost:8088, đăng nhập admin / admin. Chỉ dùng trên máy của bạn.",
        "Open http://localhost:8088 and sign in with admin / admin. Use it on your own machine only.",
        [[`git clone --depth=1 https://github.com/apache/superset.git
cd superset
export TAG=5.0.0
docker compose -f docker-compose-image-tag.yml up`, "", "sh"]]],
      ["Từ SQL tới biểu đồ", "From SQL to a chart",
        "Viết trong SQL Lab, chạy thử, rồi lưu thành dataset để dựng biểu đồ.",
        "Write it in SQL Lab, run it, then save it as a dataset for charts.",
        [[`SELECT date_trunc('week', created_at) AS week,
       country,
       count(*) AS orders,
       sum(total) AS revenue
FROM orders
GROUP BY 1, 2;`, "", "sql"]]],
      ["SQL có điều kiện bằng Jinja", "Conditional SQL with Jinja",
        "Quản trị viên phải bật tính năng này trước. Chỉ mở cho người tin được, vì nó ghép chữ thẳng vào câu SQL.",
        "An administrator must turn this on first. Open it only to people you trust, since it pastes text straight into the SQL.",
        [[`# superset_config.py
FEATURE_FLAGS = {"ENABLE_TEMPLATE_PROCESSING": True}`, "", "python"],
        [`SELECT * FROM orders
WHERE 1 = 1
{% if start_date %}
  AND order_date >= '{{ start_date }}'
{% endif %}`, "", "sql"]]]
    ]]
];
