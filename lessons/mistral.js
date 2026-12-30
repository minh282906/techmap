LESSONS["mistral"] = [
    ["Dùng Mistral", "Using Mistral", [
      ["Đọc tên model", "Reading the names",
        "Tên cho biết cỡ và việc. Danh sách lấy tháng 12/2026.",
        "The name tells you size and purpose. This list is from December 2026.",
        [[`Ministral 3          3B, 8B, 14B, for laptops
Codestral, Devstral  made for code
Mistral 5 Nano       95B, one server GPU (preview)
Mistral Large 4      about 1T, multi-GPU servers
Mixtral 8x7B         2023, older but still seen in tutorials`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Bản 3B nặng khoảng 3 GB, bản 14B khoảng 9 GB. Chọn bản nằm gọn trong VRAM.",
        "The 3B version is about 3 GB and the 14B about 9 GB. Pick one that fits in VRAM.",
        [[`ollama run ministral-3:3b
ollama run ministral-3:14b`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "Ollama mở API ở cổng 11434 trên máy bạn, dữ liệu không ra ngoài.",
        "Ollama opens an API on port 11434 on your machine, so data stays local.",
        [[`# pip install ollama
import ollama

reply = ollama.chat(
    model="ministral-3:8b",
    messages=[{"role": "user", "content": "Translate to French: the train is late."}],
)
print(reply["message"]["content"])`, "", "python"]]]
    ]]
];
