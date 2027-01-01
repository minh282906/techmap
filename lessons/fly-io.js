LESSONS["fly-io"] = [
    ["Dùng Fly.io", "Using Fly.io", [
      ["Đưa lên", "Deploying",
        "`fly launch` đọc dự án, viết `fly.toml` rồi hỏi vùng đặt máy.",
        "`fly launch` reads the project, writes `fly.toml` and asks for a region.",
        [[`fly auth login
fly launch
fly deploy
fly status
fly logs`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "Không có khách thì dừng máy để khỏi tốn tiền.",
        "Machines stop when idle to save money.",
        [[`app = "my-shop"
primary_region = "sin"

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = "stop"
  auto_start_machines = true
  min_machines_running = 0

[[vm]]
  size = "shared-cpu-1x"
  memory = "512mb"`, "", "toml"]]],
      ["Secret và nhiều vùng", "Secrets and regions",
        "`secrets import` đọc từ bàn phím, khóa không nằm trong lịch sử lệnh.",
        "`secrets import` reads standard input, so keys stay out of your shell history.",
        [[`fly secrets import < .env.production
fly secrets list
fly scale count 2 --region sin,fra
fly ssh console`, "", "sh"]]]
    ]]
];
