LESSONS["semgrep"] = [
    ["Dùng Semgrep", "Using Semgrep", [
      ["Cài và quét", "Installing and scanning",
        "Đứng ở thư mục gốc của dự án rồi chạy. Lần đầu nó tải bộ luật về.",
        "Run it from the project root. The first run downloads the rules.",
        [[`pipx install semgrep
semgrep scan --config auto`, "", "sh"]]],
      ["Tự viết một luật", "Writing your own rule",
        "Luật này bắt mọi chỗ gọi `subprocess` kèm `shell=True`. `...` nghĩa là tham số gì cũng được.",
        "This rule catches every `subprocess` call with `shell=True`. `...` stands for any arguments.",
        [[`rules:
  - id: no-shell-true
    languages: [python]
    severity: ERROR
    message: User input could run as a command. Pass a list instead.
    pattern: subprocess.$FUNC(..., shell=True, ...)`, "", "yaml"]]],
      ["Sửa lỗi nó tìm ra", "Fixing what it finds",
        "Truyền danh sách thay cho một chuỗi lệnh, tên file có ký tự lạ cũng không thành lệnh.",
        "Pass a list instead of one command string, and a strange file name can no longer become a command.",
        [[`# Found
subprocess.run(f"convert {name} out.png", shell=True)

# Fixed
subprocess.run(["convert", name, "out.png"], check=True)`, "", "python"]]]
    ]]
];
