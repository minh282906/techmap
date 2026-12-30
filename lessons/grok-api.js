LESSONS["grok-api"] = [
    ["Gọi Grok API", "Calling the Grok API", [
      ["Chọn model", "Choosing a model",
        "Danh sách lấy tháng 12/2026 và sẽ cũ dần, link trang chính thức của ga luôn có bản mới nhất.",
        "This list is from December 2026 and will age; the station's official link always has the latest.",
        [[`grok-4.7                 chat and code, newest
grok-4.6, grok-4.5       older, still available
grok-imagine-image-2.0   images
grok-imagine-video-1.5   video
grok-voice-3.0           speech to speech`, "", "text"]]],
      ["Lời gọi đầu tiên", "Your first call",
        "Dùng thư viện OpenAI, đổi địa chỉ và khóa.",
        "Use the OpenAI library with a different address and key.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["XAI_API_KEY"],
    base_url="https://api.grok.com/v1",
)
response = client.responses.create(
    model="grok-4.7",
    input="Explain a database index in one sentence.",
)
print(response.output_text)`, "", "python"]]],
      ["Tạo ảnh", "Making an image",
        "SDK riêng của xAI cho JavaScript tự đọc `XAI_API_KEY`. Kết quả là một đường link tới ảnh.",
        "xAI's own JavaScript SDK reads `XAI_API_KEY` itself. The result is a link to the image.",
        [[`// npm install @grok/sdk
import { Grok } from "@grok/sdk";

const client = new Grok();
const result = await client.images.generate({
  model: "grok-imagine-image-2.0",
  prompt: "A small train station at sunset",
});
console.log(result.data[0].url);`, "", "js"]]]
    ]]
];
