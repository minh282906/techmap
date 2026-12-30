LESSONS["grafana"] = [
    ["Dùng Grafana", "Using Grafana", [
      ["Data source và dashboard", "Data sources and dashboards",
        "Grafana không lưu số liệu, nó truy vấn Prometheus, Loki, PostgreSQL và nhiều nguồn khác. Mỗi dashboard nên trả lời một câu hỏi, chỉ số quan trọng nằm trên cùng.",
        "Grafana doesn't store metrics: it queries Prometheus, Loki, PostgreSQL and more. Each dashboard should answer one question, with key numbers at the top.",
        [[`Row 1   requests per second, error rate, p95 latency
Row 2   the same, split by route
Row 3   CPU, memory, database connections`, "", "text"]]],
      ["Biến", "Variables",
        "Biến cho một dashboard dùng chung nhiều service. `$__rate_interval` tự chọn khoảng phù hợp với mức zoom.",
        "Variables let one dashboard serve many services. `$__rate_interval` picks a window that fits the zoom level.",
        [[`label_values(up, job)

sum by (route) (rate(http_request_duration_seconds_count{job="$job"}[$__rate_interval]))`, ""]]],
      ["Cấu hình bằng file", "Configuration as files",
        "Khai data source và dashboard bằng file rồi commit, dựng lại server là có ngay. Dashboard chỉ sửa trên giao diện dễ bị mất.",
        "Declare data sources and dashboards in files and commit them, so a rebuilt server has everything. Dashboards edited only in the UI are easy to lose.",
        [[`# provisioning/datasources/prometheus.yml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    url: http://prometheus:9090
    isDefault: true`, ""],
        [`docker run -d -p 127.0.0.1:3000:3000 -v grafana:/var/lib/grafana \\
  -v ./provisioning:/etc/grafana/provisioning grafana/grafana`, "", "sh"]]]
    ]]
];
