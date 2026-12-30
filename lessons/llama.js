LESSONS["llama"] = [
    ["Dùng Llama", "Using Llama", [
      ["Lịch sử các đời", "Version history",
        "Biết đời nào giúp bạn đoán bài hướng dẫn còn dùng được không.",
        "Knowing the generation helps you judge whether a tutorial still applies.",
        [[`Llama 1            2023   research only
Llama 2            2023   commercial use allowed
Llama 3, 3.1, 3.2  2024   1B to 405B, still common in tutorials
Llama 4            2025   MoE, needs a server
Muse Glimmer 1.5   2026   Meta's newer line, 30B, Apache-2.0`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Bản 1B nặng 1,3 GB, bản 3B nặng 2 GB, bản 8B nặng 4,9 GB. Máy có 24 GB VRAM thì thử được Muse Glimmer.",
        "The 1B version is 1.3 GB, the 3B is 2 GB and the 8B is 4.9 GB. With 24 GB of VRAM you can try Muse Glimmer.",
        [[`ollama run llama3.2:1b
ollama run llama3.1:8b
ollama run muse-glimmer-1.5:30b     # 19 GB`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "Đổi model chỉ là đổi tên, nên bạn so được Llama với dòng khác bằng cùng một câu hỏi.",
        "Switching models means changing a name, so you can compare Llama with others on the same question.",
        [[`# pip install ollama
import ollama

for name in ["llama3.2:3b", "ministral-3:3b"]:
    reply = ollama.chat(
        model=name,
        messages=[{"role": "user", "content": "Explain DNS in one sentence."}],
    )
    print(name, "->", reply["message"]["content"])`, "", "python"]]]
    ]]
];
