LESSONS["openai-api"] = [
    ["Gọi OpenAI API", "Calling the OpenAI API", [
      ["Chọn dòng model", "Choosing a model",
        "Danh sách này lấy tháng 12/2026 và sẽ cũ dần, link trang chính thức của ga luôn có bản mới nhất. Bắt đầu với Astra, chạy tốt rồi mới thử dòng rẻ hơn.",
        "This list is from December 2026 and will age; the station's official link always has the latest. Start with Astra, and try a cheaper tier once it works.",
        [[`gpt-6.3-astra   complex reasoning and coding
gpt-6.2-sol     balance of quality and cost
gpt-6.1-terra   fast, visual tasks, computer use
gpt-6-luna      cheapest, high volume`, "", "text"]]],
      ["Lời gọi đầu tiên", "Your first call",
        "SDK tự đọc `OPENAI_API_KEY`. `instructions` là chỉ dẫn chung, `output_text` gộp sẵn phần chữ của câu trả lời.",
        "The SDK reads `OPENAI_API_KEY` itself. `instructions` holds standing instructions, and `output_text` joins the text of the reply for you.",
        [[`# pip install openai
from openai import OpenAI

client = OpenAI()
response = client.responses.create(
    model="gpt-6.3-astra",
    instructions="You answer customers of a small shoe shop. Be brief.",
    input="Do you ship on Sundays?",
)
print(response.output_text)`, "", "python"]]],
      ["Hỏi tiếp và chữ hiện dần", "Follow-ups and streaming",
        "`previous_response_id` nối với lượt trước. `stream=True` trả về từng sự kiện, phần chữ nằm ở `response.output_text.delta`.",
        "`previous_response_id` continues from the last turn. `stream=True` returns events, with text in `response.output_text.delta`.",
        [[`stream = client.responses.create(
    model="gpt-6.3-astra",
    previous_response_id=response.id,
    input="And on public holidays?",
    stream=True,
)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)`, "", "python"]]]
    ]]
];
