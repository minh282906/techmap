LESSONS["model-studio"] = [
    ["Dùng Model Studio", "Using Model Studio", [
      ["Chọn vùng và lấy khóa", "Choosing a region and getting a key",
        "Chọn vùng trước, vì khóa và địa chỉ API đi theo vùng. Mới thử thì chọn Singapore để có hạn mức miễn phí: thường 1 triệu token cho mỗi model, dùng trong 90 ngày. Sau đó tạo API key và chép mã workspace.",
        "Pick a region first, because keys and API addresses belong to it. For a first try choose Singapore, which has a free quota: usually 1 million tokens per model for 90 days. Then create an API key and copy your workspace ID.",
        []],
      ["Chọn model", "Choosing a model",
        "Danh sách lấy tháng 12/2026 và sẽ cũ dần, link trang chính thức của ga luôn có bản mới nhất.",
        "This list is from December 2026 and will age; the station's official link always has the latest.",
        [[`qwen4-max        best quality, hard reasoning and code
qwen3.7-plus     balance of quality, speed and cost
qwen3.8-flash    fast and cheap`, "", "text"]]],
      ["Lời gọi đầu tiên", "Your first call",
        "Dùng thư viện OpenAI, đổi địa chỉ, khóa và tên model. Thay `YOUR_WORKSPACE_ID` bằng mã workspace của bạn. Địa chỉ dưới đây là của vùng Singapore.",
        "Use the OpenAI library with a different address, key and model name. Replace `YOUR_WORKSPACE_ID` with your own workspace ID. The address below is for the Singapore region.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["DASHSCOPE_API_KEY"],
    base_url="https://YOUR_WORKSPACE_ID.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1",
)
response = client.responses.create(
    model="qwen4-max",
    input="Explain a database index in one sentence.",
)
print(response.output_text)`, "", "python"]]]
    ]]
];
