LESSONS["ollama"] = [
    ["Dùng Ollama", "Using Ollama", [
      ["Chạy model đầu tiên", "Running a first model",
        "Chọn bản vừa với VRAM. Card 8 GB hợp với file khoảng 4 đến 6 GB, vì còn phải chừa chỗ cho context. Cột PROCESSOR của `ollama ps` ghi 100% GPU là tốt.",
        "Pick a size that fits your VRAM. An 8 GB card suits files of about 4 to 6 GB, since context needs room too. You want `ollama ps` to show 100% GPU under PROCESSOR.",
        [[`ollama run gemma4:e2b "Explain what a mutex is in two sentences"
ollama ls        # downloaded models and their size
ollama ps        # what is loaded, GPU or CPU
ollama rm gemma4:e2b`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "API giống của OpenAI nên dùng lại được thư viện sẵn có, chỉ đổi địa chỉ. `api_key` bắt buộc phải có nhưng giá trị nào cũng được.",
        "The API matches OpenAI's, so existing libraries work with a different address. `api_key` is required but its value is ignored.",
        [[`from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
reply = client.chat.completions.create(
    model="gemma4:e2b",
    messages=[{"role": "user", "content": "Give me three names for a cat"}],
)
print(reply.choices[0].message.content)`, ""]]],
      ["Tăng context", "A larger context",
        "Máy dưới 24 GB VRAM mặc định chỉ có 4k token, phần đầu cuộc trò chuyện sẽ bị cắt. Tạo bản riêng bằng Modelfile, rồi xem lại `ollama ps` để chắc nó vẫn nằm trên GPU.",
        "Below 24 GB of VRAM the default is only 4k tokens, and the start of the conversation gets cut. Make your own version with a Modelfile, then check `ollama ps` to be sure it still fits on the GPU.",
        [[`FROM gemma4:e2b
PARAMETER num_ctx 16384
PARAMETER temperature 0.2
SYSTEM You review Python code. Point out bugs first.`, ""],
        [`ollama create reviewer -f Modelfile
ollama run reviewer`, "", "sh"]]],
      ["Dùng với coding agent", "With a coding agent",
        "Agent local giữ được code trên máy, nhưng model nhỏ hay gọi sai tool. Thử với việc nhỏ trước.",
        "A local agent keeps code on your machine, but small models often misuse tools. Start with small jobs.",
        [[`OLLAMA_CONTEXT_LENGTH=64000 ollama serve
ollama launch opencode --model gemma4:12b`, "", "sh"]]]
    ]]
];
