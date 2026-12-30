LESSONS["qwen"] = [
    ["Dùng Qwen", "Using Qwen", [
      ["Đọc tên model", "Reading a model name",
        "Nhìn tên là đoán được có chạy nổi không. Với model MoE, tính bộ nhớ theo số đầu, tính tốc độ theo số sau chữ A.",
        "The name tells you whether you can run it. For MoE models, count memory by the first number and speed by the one after the A.",
        [[`Qwen3.8-27B        27B dense, all used for every token
Qwen4-35B-A3B      35B stored, 3B active per token
-Instruct, -it     trained to follow requests
-Base              only continues text, for fine-tuning
-GGUF, -FP8        packaged for llama.cpp, or 8-bit for servers`, "", "text"]]],
      ["Chọn cỡ cho máy", "Choosing a size",
        "Chọn bản lớn nhất nằm gọn trong VRAM. Tràn sang RAM thì chậm đi nhiều lần. Bản 0.8B chỉ hợp phân loại và trích xuất đơn giản.",
        "Take the largest version that fits entirely in VRAM. Spilling into RAM is many times slower. The 0.8B version only suits simple sorting and extraction.",
        [[`llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF     # any machine
ollama run qwen4:35b-a3b                     # 37 GB file, large workstation`, "", "sh"]]],
      ["Tự kiểm tra trước khi tin", "Testing before trusting",
        "Bảng điểm không nói lên việc của bạn. Viết khoảng 20 câu hỏi thật có đáp án, chạy qua từng model rồi đếm số câu đúng.",
        "Leaderboards say little about your task. Write about 20 real questions with answers, run each model and count the correct ones.",
        [[`cases = [("Is 'tuyệt vời' positive or negative? One word.", "positive"),
         ("Capital of Japan? One word.", "tokyo")]

def score(ask):
    return sum(answer in ask(question).lower() for question, answer in cases) / len(cases)`, ""]]]
    ]]
];
