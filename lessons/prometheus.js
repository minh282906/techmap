LESSONS["prometheus"] = [
    ["Dùng Prometheus", "Using Prometheus", [
      ["Thu thập số liệu", "Collecting metrics",
        "Prometheus tự kéo số liệu từ `/metrics`. Counter chỉ tăng, gauge lên xuống, histogram đo phân bố. Không dùng id người dùng làm label vì mỗi giá trị tạo một chuỗi dữ liệu mới.",
        "Prometheus pulls metrics from `/metrics`. Counters only rise, gauges go both ways and histograms measure distributions. Never use a user id as a label, since each value creates a new series.",
        [[`import client from "prom-client";
client.collectDefaultMetrics();
const seconds = new client.Histogram({
  name: "http_request_duration_seconds", help: "Request time",
  labelNames: ["method", "route", "status"], buckets: [0.05, 0.1, 0.3, 1, 3]
});
app.get("/metrics", async (_, res) => res.type(client.register.contentType).send(await client.register.metrics()));`, ""],
        [`scrape_configs:
  - job_name: api
    scrape_interval: 15s
    static_configs: [{ targets: ["api:3000"] }]`, ""]]],
      ["PromQL", "PromQL",
        "Counter phải đi qua `rate` trước khi `sum`. Xem phần trăm người dùng chậm bằng quantile, không xem trung bình.",
        "Apply `rate` to a counter before `sum`. Look at quantiles rather than averages to see slow users.",
        [[`sum by (route) (rate(http_request_duration_seconds_count[5m]))

sum(rate(http_request_duration_seconds_count{status=~"5.."}[5m]))
  / sum(rate(http_request_duration_seconds_count[5m]))

histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))`, ""]]],
      ["Cảnh báo", "Alerts",
        "Báo theo điều người dùng cảm nhận được, như tỉ lệ lỗi, thay vì CPU cao. `for` tránh báo động vì một cú nhảy ngắn. Alertmanager lo gom nhóm và gửi đi.",
        "Alert on what users feel, such as the error rate, rather than high CPU. `for` avoids firing on a brief spike. Alertmanager handles grouping and delivery.",
        [[`groups:
  - name: api
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_request_duration_seconds_count{status=~"5.."}[5m]))
            / sum(rate(http_request_duration_seconds_count[5m])) > 0.05
        for: 10m
        labels: { severity: page }
        annotations: { summary: "More than 5% of requests fail" }`, ""],
        [`promtool check config prometheus.yml
promtool check rules alerts.yml`, "", "sh"]]]
    ]]
];
