LESSONS["gpt-oss"] = [
    ["Dùng gpt-oss", "Using gpt-oss", [
      ["Chọn cỡ", "Choosing a size",
        "Máy cá nhân thì chọn 20b. Bản 120b dành cho server.",
        "Pick the 20b for a personal machine. The 120b is for servers.",
        [[`gpt-oss:20b    14 GB   16 GB of memory
gpt-oss:120b   65 GB   one 80 GB GPU`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Tải một lần khoảng 14 GB, sau đó dùng không cần mạng.",
        "A single 14 GB download, then it works offline.",
        [[`ollama run gpt-oss:20b`, "", "sh"]]],
      ["Chỉnh mức suy nghĩ", "Setting the effort",
        "Mức `low` trả lời nhanh, `high` nghĩ kỹ hơn nhưng chậm.",
        "`low` answers quickly; `high` thinks harder but slower.",
        [[`# pip install ollama
import ollama

reply = ollama.chat(
    model="gpt-oss:20b",
    think="low",
    messages=[{"role": "user", "content": "Which is larger, 9.11 or 9.9?"}],
)
print(reply["message"]["content"])`, "", "python"]]]
    ]]
];
