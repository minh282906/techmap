LESSONS["hy"] = [
    ["Dùng Tencent Hy", "Using Tencent Hy", [
      ["Các bản hiện có", "Available versions",
        "Danh sách lấy tháng 12/2026.",
        "This list is from December 2026.",
        [[`Hy4.1-flash        220B total, 12B active, images
Hy4.1-flash-INT4   same model, 4-bit
Hy4-flash          Nov 2026, older
Hy-MT3-1.8B, 7B    translation, small, Apache-2.0`, "", "text"]]],
      ["Chạy trên server", "Running on a server",
        "Lệnh rút gọn từ tài liệu của Tencent, dùng image vLLM dựng sẵn và 8 GPU.",
        "A shortened command from Tencent's docs, using a prebuilt vLLM image and 8 GPUs.",
        [[`docker run --gpus all -p 8000:8000 --ipc=host \\
  -v ~/.cache/huggingface:/root/.cache/huggingface \\
  vllm/vllm-openai:hy41-flash tencent/Hy4.1-flash-INT4 \\
  --tensor-parallel-size 8 \\
  --served-model-name hy4.1-flash`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "Server ở trên nhận kiểu gọi của OpenAI, nên dùng lại thư viện đó.",
        "The server above accepts OpenAI-style calls, so reuse that library.",
        [[`# pip install openai
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:8000/v1", api_key="EMPTY")
reply = client.chat.completions.create(
    model="hy4.1-flash",
    messages=[{"role": "user", "content": "Translate to English: Xin chào"}],
    extra_body={"chat_template_kwargs": {"reasoning_effort": "no_think"}},
)
print(reply.choices[0].message.content)`, "", "python"]]]
    ]]
];
