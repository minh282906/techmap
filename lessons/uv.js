LESSONS["uv"] = [
    ["Dùng uv", "Using uv", [
      ["Dự án", "Projects",
        "uv lo cả bản Python, môi trường ảo và lock file. `uv run` tự đồng bộ môi trường trước khi chạy, không cần activate.",
        "uv handles the Python version, virtual environment and lock file. `uv run` syncs the environment first, so there's nothing to activate.",
        [[`uv init shop && cd shop
uv add httpx
uv add --dev pytest ruff
uv run pytest
uv sync --locked              # CI: fail if the lock file is stale`, "", "sh"]]],
      ["Script một file", "Single-file scripts",
        "Khai dependency ngay trong script, uv tạo môi trường tạm khi chạy.",
        "Declare dependencies inside the script and uv builds a temporary environment to run it.",
        [[`# /// script
# requires-python = ">=3.12"
# dependencies = ["httpx"]
# ///
import httpx
print(httpx.get("https://example.com").status_code)`, ""],
        [`uv run check.py`, "", "sh"]]],
      ["Tool và Python", "Tools and Python",
        "`uvx` chạy công cụ mà không cài vào dự án. `uv pip` dùng cho dự án còn giữ `requirements.txt`.",
        "`uvx` runs a tool without adding it to the project. `uv pip` serves projects still on `requirements.txt`.",
        [[`uvx ruff check .
uv tool install httpie
uv python install 3.13
uv pip install -r requirements.txt`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đọc pyproject.toml", "Reading pyproject.toml",
        "Ba phần cần nhìn: `dependencies` là thứ app cần khi chạy, `dependency-groups` chỉ dùng khi phát triển, `requires-python` giới hạn bản Python. Phần sau dấu chấm phẩy là điều kiện, ví dụ chỉ cài trên Windows.",
        "Look at three parts: `dependencies` is what the app needs to run, `dependency-groups` is for development only and `requires-python` limits the Python version. The part after a semicolon is a condition, such as Windows only.",
        [[`[project]
requires-python = ">=3.11,<3.14"
dependencies = [
    "django>=5.2,<5.3",
    "gunicorn>=23; sys_platform != 'win32'",
    "waitress>=3; sys_platform == 'win32'",
]

[dependency-groups]
dev = ["ruff", "playwright"]`, ""]]],
      ["Máy tôi chạy được", "It works on my machine",
        "Khi code AI viết chạy ở máy này mà hỏng ở máy khác, so theo thứ tự: bản Python, lock file, biến môi trường. Đừng để AI \"sửa\" bằng cách xóa `uv.lock`, vì như vậy mọi gói đều nhảy lên bản mới.",
        "When AI-written code runs here but not there, compare in order: the Python version, the lock file, the environment variables. Don't let AI \"fix\" it by deleting `uv.lock`, since every package then jumps to a new version.",
        [[`uv python find
uv lock --check
uv tree --depth 1
uv sync --locked
uv lock --upgrade-package django      # upgrade one package only`, "", "sh"]]]
    ]]
];
