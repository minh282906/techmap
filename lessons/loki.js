LESSONS["loki"] = [
    ["Dùng Loki", "Using Loki", [
      ["Chạy thử", "Trying it",
        "Trong Grafana, thêm Data source loại Loki với địa chỉ `http://loki:3100`.",
        "In Grafana, add a Loki data source at `http://loki:3100`.",
        [[`services:
  loki:
    image: grafana/loki:3.7.11
    ports: ["127.0.0.1:3100:3100"]
  grafana:
    image: grafana/grafana:latest
    ports: ["127.0.0.1:3000:3000"]`, "", "yaml"]]],
      ["Hỏi bằng LogQL", "Asking with LogQL",
        "Chọn nhãn trước, lọc chữ sau.",
        "Pick labels first, then filter text.",
        [[`{app="shop", env="prod"} |= "error"
{app="shop"} != "healthz"
{app="shop"} | json | status >= 500

# errors per minute, as a chart
sum(rate({app="shop"} |= "error" [1m]))`, "", "text"]]],
      ["Gửi thử một dòng", "Sending one line",
        "Cách nhanh để biết Loki đang nhận. Thời gian tính bằng nano giây.",
        "A quick way to see Loki receiving. Time is in nanoseconds.",
        [[`import json
import time
import urllib.request

body = {"streams": [{
    "stream": {"app": "shop", "env": "dev"},
    "values": [[str(time.time_ns()), "order created"]],
}]}
request = urllib.request.Request(
    "http://localhost:3100/loki/api/v1/push",
    data=json.dumps(body).encode(),
    headers={"Content-Type": "application/json"},
)
print(urllib.request.urlopen(request).status)  # 204`, "", "python"]]]
    ]]
];
