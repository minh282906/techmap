LESSONS["gemini-api"] = [
    ["Gọi Gemini API", "Calling the Gemini API", [
      ["Chọn dòng model", "Choosing a model",
        "Danh sách này lấy tháng 12/2026 và sẽ cũ dần, link trang chính thức của ga luôn có bản mới nhất. Google gợi ý bắt đầu với Helium. Argon đã ngừng, ghi lại để bạn nhận ra khi gặp trong bài cũ.",
        "This list is from December 2026 and will age; the station's official link always has the latest. Google suggests starting with Helium. Argon is retired and kept here so you recognise it in older posts.",
        [[`gemini-4-carbon         strongest reasoning, paid only
gemini-4-neon           hard work, finishes faster, paid only
gemini-helium           everyday work, high volume
gemini-4-hydrogen       still works, Google suggests moving to Helium
gemini-3.5-flash-lite   lightest and cheapest
gemini-4-argon          retired, calls go to Carbon since 15 Dec 2026`, "", "text"]]],
      ["Lời gọi đầu tiên", "Your first call",
        "Lấy key ở Google AI Studio, SDK tự đọc `GEMINI_API_KEY`. `output_text` là phần chữ của câu trả lời.",
        "Get a key in Google AI Studio; the SDK reads `GEMINI_API_KEY` itself. `output_text` is the text of the reply.",
        [[`# pip install google-genai
from google import genai

client = genai.Client()
interaction = client.interactions.create(
    model="gemini-helium",
    system_instruction="You answer customers of a small shoe shop. Be brief.",
    input="Do you ship on Sundays?",
)
print(interaction.output_text)`, "", "python"]]],
      ["Hỏi tiếp và chữ hiện dần", "Follow-ups and streaming",
        "`previous_interaction_id` nối với lượt trước. `stream=True` trả về từng sự kiện, chỉ in phần chữ.",
        "`previous_interaction_id` continues from the last turn. `stream=True` returns events; print only the text ones.",
        [[`stream = client.interactions.create(
    model="gemini-helium",
    previous_interaction_id=interaction.id,
    input="And on public holidays?",
    stream=True,
)
for event in stream:
    if event.event_type == "step.delta" and event.delta.type == "text":
        print(event.delta.text, end="", flush=True)`, "", "python"]]]
    ]]
];
