LESSONS["deepseek"] = [
    ["Dùng DeepSeek", "Using DeepSeek", [
      ["Gọi API", "Calling the API",
        "Dùng lại thư viện OpenAI, chỉ đổi địa chỉ và khóa. Khóa để trong biến môi trường, đừng ghi vào code.",
        "Reuse the OpenAI library with a different address and key. Keep the key in an environment variable, not in code.",
        [[`import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["DEEPSEEK_API_KEY"], base_url="https://api.deepseek.com")
reply = client.chat.completions.create(
    model="deepseek-flash",
    messages=[{"role": "user", "content": "Find the bug: for i in range(1, len(a)): print(a[i])"}],
)
print(reply.choices[0].message.content)`, ""]]],
      ["Máy tôi chạy được không?", "Can my machine run it?",
        "Bản đầy đủ thì không. Bản 8B chạy được trên card 8 GB, nhưng đó là model nhỏ học theo cách trả lời của DeepSeek, nên yếu hơn nhiều.",
        "Not the full one. The 8B version runs on an 8 GB card, but it's a small model trained to imitate DeepSeek's answers, so it's much weaker.",
        [[`ollama run deepseek-r1:8b                 # 5.2 GB, distilled, runs locally
ollama run deepseek-v4.1-flash:cloud      # full model, runs on Ollama's servers`, "", "sh"]]],
      ["Open-weight là gì?", "What does open-weight mean?",
        "Bạn tải được trọng số để chạy và chỉnh, nhưng thường không có dữ liệu train. Giấy phép quyết định có được dùng thương mại không, nên đọc trước khi đưa vào sản phẩm.",
        "You can download the weights to run and tune, but usually not the training data. The licence decides whether commercial use is allowed, so read it before shipping.",
        [[`open source    code, weights and training details, free to reuse
open weights   weights only; check the licence
API only       nothing to download, you send your data to them`, "", "text"]]]
    ]]
];
