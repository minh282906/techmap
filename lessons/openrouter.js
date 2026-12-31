LESSONS["openrouter"] = [
    ["Dùng OpenRouter", "Using OpenRouter", [
      ["Lời gọi đầu tiên", "Your first call",
        "Dùng thư viện OpenAI, đổi địa chỉ, khóa và tên model. Tên có dấu `~` và chữ `latest` luôn trỏ tới bản mới nhất của dòng đó, nên `response.model` cho biết bản nào đã trả lời.",
        "Use the OpenAI library with a different address, key and model name. A name with `~` and `latest` always points to the newest version in that family, so `response.model` tells you which one answered.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["OPENROUTER_API_KEY"],
    base_url="https://openrouter.ai/api/v1",
)
response = client.responses.create(
    model="~openai/gpt-sol-latest",
    input="Explain a database index in one sentence.",
)
print(response.model)
print(response.output_text)`, "", "python"]]],
      ["Thử miễn phí", "Trying it for free",
        "Model miễn phí có đuôi `:free`. Tên `openrouter/free` thì để OpenRouter tự chọn một model miễn phí. Giới hạn dưới đây lấy tháng 12/2026.",
        "Free models end in `:free`. The name `openrouter/free` lets OpenRouter pick a free model for you. The limits below are from December 2026.",
        [[`20 requests per minute
50 requests per day      under 10 credits bought
1000 requests per day    10 credits or more bought`, "", "text"]]],
      ["Chặn nơi có thể lấy dữ liệu để train", "Avoiding providers that may train on your data",
        "Thêm mục `provider` vào request. Đặt `deny` thì OpenRouter chỉ gửi tới nhà cung cấp không thu thập dữ liệu. Model nào không có nơi phù hợp thì lời gọi sẽ lỗi.",
        "Add a `provider` section to the request. With `deny`, OpenRouter only uses providers that do not collect data. If a model has no matching provider, the call fails.",
        [[`response = client.responses.create(
    model="~openai/gpt-sol-latest",
    input="Summarise this contract.",
    extra_body={"provider": {"data_collection": "deny"}},
)`, "", "python"]]]
    ]]
];
