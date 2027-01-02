LESSONS["ruff"] = [
    ["Dùng Ruff", "Using Ruff", [
      ["Chạy lần đầu", "A first run",
        "`F401` là mã của lỗi import thừa. `--fix` sửa luôn những chỗ an toàn.",
        "`F401` is the code for an unused import. `--fix` applies the safe fixes.",
        [[`uv add --dev ruff          # or: pip install ruff
uv run ruff check          # list problems
uv run ruff check --fix    # fix what it can
uv run ruff format         # tidy the layout`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "Ghi trong `pyproject.toml`. `I` sắp xếp import, `B` bắt các chỗ dễ gây bug, `UP` gợi ý cú pháp mới hơn.",
        "Goes in `pyproject.toml`. `I` sorts imports, `B` catches likely bugs and `UP` suggests newer syntax.",
        [[`[tool.ruff]
line-length = 100

[tool.ruff.lint]
extend-select = ["I", "B", "UP"]

[tool.ruff.lint.per-file-ignores]
"__init__.py" = ["F401"]`, "", "toml"]]],
      ["Chạy trong CI", "Running in CI",
        "Chỉ báo lỗi, không sửa file. Có lỗi thì bước này đỏ.",
        "Reports only and never edits files. Any problem fails the step.",
        [[`uv run ruff check --output-format=github
uv run ruff format --check`, "", "sh"]]]
    ]]
];
