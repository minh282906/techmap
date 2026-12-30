LESSONS["github-actions"] = [
    ["Dùng GitHub Actions", "Using GitHub Actions", [
      ["Workflow CI", "A CI workflow",
        "File trong `.github/workflows` chạy khi có sự kiện. `matrix` thử nhiều phiên bản cùng lúc. Luôn khai `permissions` ở mức thấp nhất.",
        "Files in `.github/workflows` run on events. `matrix` tests several versions at once. Always set the lowest `permissions` you need.",
        [[`name: CI
on:
  push: { branches: [main] }
  pull_request:
permissions:
  contents: read
concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: true
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    strategy:
      matrix: { node: [22, 24] }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: "\${{ matrix.node }}", cache: npm }
      - run: npm ci
      - run: npm test`, ""]]],
      ["Build và đẩy image", "Building and pushing an image",
        "`GITHUB_TOKEN` có sẵn, chỉ cần cấp thêm `packages: write`. Cache của buildx giúp lần sau nhanh hơn.",
        "`GITHUB_TOKEN` already exists; just grant `packages: write`. The buildx cache speeds up later runs.",
        [[`jobs:
  image:
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write }
    steps:
      - uses: actions/checkout@v7
      - uses: docker/setup-buildx-action@v4
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v7
        with:
          push: true
          tags: ghcr.io/\${{ github.repository }}:\${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max`, ""]]],
      ["An toàn", "Security",
        "Không chèn thẳng tiêu đề issue hay tên nhánh vào `run`, người ngoài có thể chèn lệnh, hãy đi qua `env`. Ghim action của bên thứ ba bằng SHA của commit. Lên cloud thì dùng OIDC thay cho khóa dài hạn.",
        "Never insert issue titles or branch names straight into `run`, since outsiders can inject commands; go through `env`. Pin third-party actions to a commit SHA. Use OIDC for cloud access instead of long-lived keys.",
        [[`steps:
  - env:
      TITLE: \${{ github.event.issue.title }}
    run: echo "$TITLE"`, ""],
        [`gh run list --limit 5
gh run view --log-failed
gh workflow run deploy.yml -f env=staging`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["CI xanh giả", "A fake green build",
        "`continue-on-error` và `|| true` khiến bước hỏng vẫn tính là qua. Khi AI \"sửa CI\", xem nó sửa code hay chỉ tắt kiểm tra.",
        "`continue-on-error` and `|| true` turn a failed step into a pass. When AI \"fixes CI\", check whether it fixed the code or switched the check off.",
        [[`- run: npm test || true              # always green
- run: npm test
  continue-on-error: true            # also green
- run: npm test                      # red when a test fails`, ""]]],
      ["Quyền và pull request từ fork", "Permissions and forked pull requests",
        "`pull_request_target` chạy với secret của bạn. Kết hợp với checkout code của người gửi thì người lạ chạy được mã và lấy được secret. Dùng `pull_request` cho việc test.",
        "`pull_request_target` runs with your secrets. Combined with checking out the contributor's code, a stranger can run code and take them. Use `pull_request` for tests.",
        [[`on: pull_request_target              # danger with the next step
jobs:
  test:
    steps:
      - uses: actions/checkout@v7
        with: { ref: "\${{ github.event.pull_request.head.sha }}" }
      - run: npm ci && npm test      # runs the stranger's code`, ""]]],
      ["Một workflow cần có gì", "What a workflow should have",
        "Đọc từ trên xuống theo danh sách này. Thiếu `timeout-minutes` thì job treo có thể chạy tới 6 tiếng.",
        "Read from the top with this list. Without `timeout-minutes`, a hung job can run for 6 hours.",
        [[`on              does it run when it should, and only then?
permissions     contents: read unless it must write
concurrency     old runs cancelled on a new push
timeout-minutes set on every job
uses            third-party actions pinned to a commit
secrets         only in the steps that need them`, "", "text"]]]
    ]]
];
