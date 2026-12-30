LESSONS["minimax"] = [
    ["Dùng MiniMax", "Using MiniMax", [
      ["Các dòng model", "The model lines",
        "Danh sách lấy tháng 12/2026. Hãng giới thiệu M4 là open-weight, nhưng lúc viết bài chưa thấy trọng số trên Hugging Face.",
        "This list is from December 2026. MiniMax presents M4 as open-weight, but its weights were not on Hugging Face when this was written.",
        [[`M4            Dec 2026   text, strongest
M3.1 Flash    Oct 2026   text, images and video in
M3            Jun 2026   older
H3            Jul 2026   makes video with sound
H3 Image      Nov 2026   makes images
Music3        Aug 2026   makes music`, "", "text"]]],
      ["Gọi API", "Calling the API",
        "Dùng lại thư viện OpenAI, chỉ đổi địa chỉ và khóa.",
        "Reuse the OpenAI library with a different address and key.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MINIMAX_API_KEY"],
    base_url="https://api.minimax.io/v1",
)
reply = client.chat.completions.create(
    model="MiniMax-M4",
    reasoning_effort="low",
    messages=[{"role": "user", "content": "Explain a database index in one sentence."}],
)
print(reply.choices[0].message.content)`, "", "python"]]],
      ["Thử qua Ollama", "Trying it through Ollama",
        "Đuôi `:cloud` nghĩa là model chạy trên server của Ollama, dữ liệu vẫn đi ra ngoài.",
        "The `:cloud` suffix means it runs on Ollama's servers, so data still leaves your machine.",
        [[`ollama run minimax-m3:cloud`, "", "sh"]]]
    ]]
];
