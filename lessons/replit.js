LESSONS["replit"] = [
    ["Dùng Replit", "Using Replit", [
      ["Khai báo cách chạy", "Saying how to run it",
        "File `.replit` nói nút Run chạy lệnh gì.",
        "The `.replit` file says what the Run button does.",
        [[`run = "python main.py"
modules = ["python-3.12"]

[deployment]
run = ["python", "main.py"]`, "", "toml"]]],
      ["Dùng khóa bí mật", "Using a secret",
        "Thêm khóa trong mục Secrets, code đọc nó như biến môi trường.",
        "Add the key under Secrets and read it as an environment variable.",
        [[`import os

api_key = os.environ.get("WEATHER_API_KEY")
if not api_key:
    raise SystemExit("Add WEATHER_API_KEY in Secrets first")
print("Key loaded, length", len(api_key))`, "", "python"]]],
      ["Một web server nhỏ", "A small web server",
        "Phải nghe ở `0.0.0.0` thì Replit mới mở trang ra được.",
        "Listen on `0.0.0.0`, or Replit can't show the page.",
        [[`from flask import Flask

app = Flask(__name__)


@app.get("/")
def home():
    return "Hello from Replit"


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)`, "", "python"]]]
    ]]
];
