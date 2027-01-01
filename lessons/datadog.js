LESSONS["datadog"] = [
    ["Dùng Datadog", "Using Datadog", [
      ["Chạy agent bằng Docker", "Running the agent in Docker",
        "Khóa lấy từ biến môi trường. `DD_SITE` tùy vùng bạn đăng ký.",
        "The key comes from the environment. `DD_SITE` depends on your region.",
        [[`docker run -d --name dd-agent \\
  -e DD_API_KEY -e DD_SITE=datadoghq.com \\
  -v /var/run/docker.sock:/var/run/docker.sock:ro \\
  -v /proc/:/host/proc/:ro \\
  -v /sys/fs/cgroup/:/host/sys/fs/cgroup:ro \\
  -p 127.0.0.1:8125:8125/udp \\
  -e DD_DOGSTATSD_NON_LOCAL_TRAFFIC=true \\
  gcr.io/datadoghq/agent:7`, "", "sh"]]],
      ["Gửi số liệu riêng", "Sending your own metric",
        "Tag chỉ nên có ít giá trị. Đừng đưa mã người dùng vào tag.",
        "Tags should have few values. Never use a user ID as a tag.",
        [[`from datadog import initialize, statsd

initialize(statsd_host="127.0.0.1", statsd_port=8125)

statsd.increment("shop.orders", tags=["env:dev", "payment:card"])
statsd.histogram("shop.order_value", 250, tags=["env:dev"])`, "", "python"]]],
      ["Theo dõi app Node.js", "Tracing a Node.js app",
        "Nạp `dd-trace` trước mọi thứ khác, không cần sửa code.",
        "Load `dd-trace` before everything else, with no code changes.",
        [[`npm install dd-trace
DD_SERVICE=shop DD_ENV=dev DD_VERSION=1.4.0 \\
  node --import dd-trace/initialize.mjs server.js`, "", "sh"]]]
    ]]
];
