LESSONS["grok"] = [
    ["Dùng Grok Build CLI", "Using Grok Build CLI", [
      ["Cài và đăng nhập", "Installing and signing in",
        "Lần đầu mở, trình duyệt hiện ra để đăng nhập. Máy ở xa thì dùng mã thiết bị. Cập nhật bằng `grok update`.",
        "The first start opens a browser to sign in. On a remote machine use a device code. Update with `grok update`.",
        [[`curl -fsSL https://x.ai/cli/unified/install.sh -o install.sh
less install.sh && bash install.sh
grok login --device-auth      # over SSH
cd shop && grok`, "", "sh"]]],
      ["Bật sandbox", "Turning the sandbox on",
        "Mặc định agent ghi được mọi nơi bạn ghi được. `workspace` chỉ cho ghi trong thư mục dự án. Repo lạ thì dùng `strict`. Sandbox dựa vào Landlock của Linux và Seatbelt của macOS.",
        "By default the agent can write wherever you can. `workspace` limits writes to the project folder. For unfamiliar repos use `strict`. The sandbox relies on Landlock on Linux and Seatbelt on macOS.",
        [[`# ~/.grok/sandbox.toml
[profiles.shop]
extends = "workspace"
restrict_network = true
deny = ["**/.env", "**/*.pem"]`, ""],
        [`grok --sandbox shop`, "", "sh"]]],
      ["Rule cho phép và cấm", "Allow and deny rules",
        "`deny` luôn thắng. Lệnh `git push` nên để cấm hoặc phải hỏi, vì nó đưa code ra ngoài.",
        "`deny` always wins. Keep `git push` denied or on ask, since it sends code out.",
        [[`# ~/.grok/config.toml
[permission]
rules = [
  { action = "allow", tool = "bash", pattern = "npm test*" },
  { action = "allow", tool = "read" },
  { action = "deny",  tool = "bash", pattern = "git push*" },
]`, ""]]],
      ["Chạy trong script", "Running in scripts",
        "`-p` gửi một yêu cầu rồi thoát. Chỉ dùng `--always-approve` trong container dùng một lần.",
        "`-p` sends one request and exits. Use `--always-approve` only in a throwaway container.",
        [[`export XAI_API_KEY="xai-..."
grok --no-auto-update -p "List TODO comments" --output-format json`, "", "sh"]]]
    ]]
];
