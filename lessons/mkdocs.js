LESSONS["mkdocs"] = [
    ["Dùng MkDocs", "Using MkDocs", [
      ["Dựng trang", "Setting up",
        "Xem thử ở http://127.0.0.1:8000.",
        "Preview at http://127.0.0.1:8000.",
        [[`pip install mkdocs
mkdocs new my-docs
cd my-docs
mkdocs serve
mkdocs build`, "", "sh"]]],
      ["File cấu hình", "The config file",
        "Chỉ `site_name` là bắt buộc.",
        "Only `site_name` is required.",
        [[`site_name: My Lib
theme: readthedocs
nav:
  - Home: index.md
  - Install: install.md`, "", "yaml"]]]
    ]]
];
