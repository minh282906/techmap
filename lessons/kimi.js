LESSONS["kimi"] = [
    ["Dùng Kimi", "Using Kimi", [
      ["Các đời Kimi", "Kimi versions",
        "Đời cũ vẫn tải được, nên bài viết trên mạng nhắc nhiều tên khác nhau. Danh sách lấy tháng 12/2026.",
        "Older versions can still be downloaded, so posts online mention many names. This list is from December 2026.",
        [[`Kimi K2          Jul 2025   first large open release
Kimi K2.5, K2.6  2026       steady updates
Kimi K3          Jul 2026   2.8T parameters
Kimi K3.1 Pro    Nov 2026   newest, stronger at code`, "", "text"]]],
      ["Gọi API", "Calling the API",
        "Dùng lại thư viện OpenAI, chỉ đổi địa chỉ và khóa. Khóa để trong biến môi trường.",
        "Reuse the OpenAI library with a different address and key. Keep the key in an environment variable.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MOONSHOT_API_KEY"],
    base_url="https://api.moonshot.ai/v1",
)
reply = client.chat.completions.create(
    model="kimi-k3.1-pro",
    reasoning_effort="low",
    messages=[{"role": "user", "content": "Explain a database index in one sentence."}],
)
print(reply.choices[0].message.content)`, "", "python"]]],
      ["Thử qua Ollama", "Trying it through Ollama",
        "Đuôi `:cloud` nghĩa là model chạy trên server của Ollama, máy bạn chỉ gửi câu hỏi. Dữ liệu vẫn đi ra ngoài.",
        "The `:cloud` suffix means it runs on Ollama's servers and your machine only sends the question. Data still leaves your machine.",
        [[`ollama run kimi-k3:cloud`, "", "sh"]]]
    ]]
];
