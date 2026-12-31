LESSONS["toml"] = [
    ["Dùng TOML", "Using TOML", [
      ["Mục và giá trị", "Sections and values",
        "Mỗi dòng là `tên = giá trị`. Chữ phải có ngoặc kép, số và `true`, `false` thì không. `[server]` mở một mục, `[[users]]` thêm một phần tử vào danh sách.",
        "Each line is `name = value`. Text needs quotes; numbers, `true` and `false` don't. `[server]` opens a section and `[[users]]` adds an item to a list.",
        [["title = \"Shop\"\n\n[server]\nport = 8080\ndebug = false\n\n[[users]]\nname = \"An\"\n\n[[users]]\nname = \"Binh\"", ""]]],
      ["Đọc bằng Python", "Reading it in Python",
        "`tomllib` có sẵn từ Python 3.11. Phiên bản `\"3.10\"` vẫn là chữ và ngày giờ ra đúng kiểu ngày, không bị đoán nhầm như YAML.",
        "`tomllib` is built in from Python 3.11. The version `\"3.10\"` stays text and dates arrive as real dates, with none of YAML's guessing.",
        [["import tomllib\n\ntext = \"\"\"\npython = \"3.10\"\nopened = 2026-01-15\n\n[server]\nport = 8080\n\"\"\"\nconfig = tomllib.loads(text)\nprint(repr(config[\"python\"]))\nprint(config[\"opened\"].year)\nprint(config[\"server\"][\"port\"] + 1)", "'3.10'\n2026\n8081"]]],
      ["Khóa rơi nhầm mục", "A key in the wrong section",
        "Dòng trống hay thụt lề không kết thúc một mục. `debug` ở đây thuộc về `server`, dù trông như nằm riêng. Khóa chung phải viết trên mục đầu tiên.",
        "Blank lines and indentation don't end a section. Here `debug` belongs to `server` even though it looks separate. General keys must go above the first section.",
        [["import tomllib\n\ntext = \"\"\"\n[server]\nport = 8080\n\ndebug = true\n\"\"\"\nprint(tomllib.loads(text))", "{'server': {'port': 8080, 'debug': True}}"]]],
      ["File pyproject.toml", "The pyproject.toml file",
        "Dự án Python khai báo tên, phiên bản và thư viện ở đây. Mỗi công cụ có mục riêng dạng `[tool.tên]`, nên không cần nhiều file cấu hình.",
        "A Python project declares its name, version and libraries here. Each tool gets its own `[tool.name]` section, so you don't need many configuration files.",
        [["[project]\nname = \"shop\"\nversion = \"1.0.0\"\nrequires-python = \">=3.11\"\ndependencies = [\"fastapi>=0.115\"]\n\n[tool.pytest.ini_options]\ntestpaths = [\"tests\"]", ""]]]
    ]]
];
