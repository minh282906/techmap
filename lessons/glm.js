LESSONS["glm"] = [
    ["Dùng GLM", "Using GLM", [
      ["Chọn bản nào", "Which version",
        "Danh sách lấy tháng 12/2026. Bản có chữ Flash nhỏ và rẻ hơn, hợp để thử trước.",
        "This list is from December 2026. Flash versions are smaller and cheaper, so try those first.",
        [[`GLM-5.2         Jun 2026   MIT
GLM-5.3-Flash   Aug 2026   MIT, 320B total, 18B active, images
GLM-5.3         Aug 2026   own licence
GLM-5.4         Dec 2026   own licence, strongest`, "", "text"]]],
      ["Gọi API", "Calling the API",
        "Z.ai nhận kiểu gọi của OpenAI, nên chỉ cần đổi địa chỉ, khóa và tên model.",
        "Z.ai accepts OpenAI-style calls, so change only the address, key and model name.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["ZAI_API_KEY"],
    base_url="https://api.z.ai/api/paas/v4/",
)
reply = client.chat.completions.create(
    model="glm-5.4",
    messages=[{"role": "user", "content": "Write a SQL query for the 5 newest orders."}],
)
print(reply.choices[0].message.content)`, "", "python"]]],
      ["Tự host", "Hosting it yourself",
        "vLLM chia model ra nhiều GPU và mở API kiểu OpenAI. Số GPU phải khớp với máy của bạn. Đây là việc của server, không phải laptop.",
        "vLLM splits the model across GPUs and opens an OpenAI-style API. Match the GPU count to your hardware. This is a server job, not a laptop one.",
        [[`vllm serve zai-org/GLM-5.3-Flash --tensor-parallel-size 8`, "", "sh"]]]
    ]]
];
