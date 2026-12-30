LESSONS["llamacpp"] = [
    ["Dùng llama.cpp", "Using llama.cpp", [
      ["Chạy thử", "A quick run",
        "`-hf` tải thẳng model từ Hugging Face. Bản 0.8B đủ nhỏ để chạy bằng CPU. `serve` mở API tương thích OpenAI kèm trang chat.",
        "`-hf` downloads a model straight from Hugging Face. The 0.8B one is small enough for a CPU. `serve` opens an OpenAI-compatible API with a chat page.",
        [[`llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF
llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF --port 8080`, "", "sh"]]],
      ["Ước lượng bộ nhớ", "Estimating memory",
        "Bộ nhớ cần xấp xỉ số tham số nhân số bit chia 8, cộng thêm phần cho context. Vì vậy máy 8 GB VRAM hợp với model cỡ 8B nén 4 bit, còn 284B là việc của server.",
        "Memory is roughly parameters times bits divided by 8, plus room for context. So 8 GB of VRAM suits an 8B model at 4 bits, while 284B belongs on a server.",
        [[`def gigabytes(billions, bits, overhead=1.2):
    return billions * bits / 8 * overhead

for name, billions in [("8B", 8), ("27B", 27), ("284B", 284)]:
    print(name, *(f"{bits}-bit: {gigabytes(billions, bits):.0f} GB" for bits in (16, 8, 4)), sep="  ")`, `8B  16-bit: 19 GB  8-bit: 10 GB  4-bit: 5 GB
27B  16-bit: 65 GB  8-bit: 32 GB  4-bit: 16 GB
284B  16-bit: 682 GB  8-bit: 341 GB  4-bit: 170 GB`]]],
      ["Ép câu trả lời đúng JSON", "Forcing valid JSON",
        "Model nhỏ hay trả JSON hỏng. Đưa schema vào thì engine chỉ cho phép sinh ra token hợp lệ, nên kết quả luôn parse được. Nội dung thì vẫn phải kiểm tra.",
        "Small models often return broken JSON. With a schema, the engine only allows valid tokens, so the result always parses. You still have to check the content.",
        [[`curl http://localhost:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "messages": [{"role": "user", "content": "Tokyo: country and population?"}],
    "response_format": {"type": "json_schema", "json_schema": {"name": "city", "schema": {
      "type": "object",
      "properties": {"country": {"type": "string"}, "population": {"type": "integer"}},
      "required": ["country", "population"]
    }}}
  }'`, "", "sh"]]]
    ]]
];
