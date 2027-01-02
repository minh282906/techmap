LESSONS["metabase"] = [
    ["Dùng Metabase", "Using Metabase", [
      ["Chạy thử trên máy", "Trying it locally",
        "Ghi rõ số phiên bản thay vì `latest`. Mở http://localhost:3000 rồi làm theo các bước cài đặt.",
        "Name a version instead of `latest`. Open http://localhost:3000 and follow the setup.",
        [[`docker run -d -p 3000:3000 --name metabase metabase/metabase:v0.65.13
docker logs -f metabase`, "", "sh"]]],
      ["Chạy cho cả đội dùng", "Running it for a team",
        "Lưu dữ liệu của Metabase vào PostgreSQL, để cập nhật hay xóa container không mất dashboard.",
        "Keep Metabase data in PostgreSQL so updating or removing the container loses nothing.",
        [[`services:
  metabase:
    image: metabase/metabase:v0.65.13
    ports: ["3000:3000"]
    environment:
      MB_DB_TYPE: postgres
      MB_DB_HOST: db
      MB_DB_PORT: 5432
      MB_DB_DBNAME: metabase
      MB_DB_USER: metabase
      MB_DB_PASS: \${MB_DB_PASS}
    depends_on: [db]
  db:
    image: postgres:17
    environment:
      POSTGRES_DB: metabase
      POSTGRES_USER: metabase
      POSTGRES_PASSWORD: \${MB_DB_PASS}
    volumes: ["pg:/var/lib/postgresql/data"]
volumes:
  pg:`, "", "yaml"]]],
      ["Câu SQL có ô lọc", "SQL with a filter box",
        "`{{status}}` biến thành ô nhập trên dashboard. Muốn có lịch chọn ngày thì đổi biến sang kiểu Field Filter và không viết dấu bằng.",
        "`{{status}}` becomes an input on the dashboard. For a date picker, switch the variable to a Field Filter and leave out the equals sign.",
        [[`SELECT date_trunc('month', created_at) AS month,
       sum(total) AS revenue
FROM orders
WHERE status = {{status}}
  AND {{created_at}}
GROUP BY 1
ORDER BY 1;`, "", "sql"]]]
    ]]
];
