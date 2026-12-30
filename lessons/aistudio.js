LESSONS["aistudio"] = [
    ["Dùng Google AI Studio", "Using Google AI Studio", [
      ["Thử prompt", "Trying a prompt",
        "Mở Playground, chọn model, viết vai trò và quy tắc vào System Instructions rồi nhắn thử. Hài lòng thì bấm Get code để lấy code theo ngôn ngữ bạn dùng.",
        "Open the Playground, pick a model, put the role and rules in System Instructions and send a message. When you're happy, press Get code for a snippet in your language.",
        []],
      ["Gọi từ code", "Calling it from code",
        "Tạo key ở mục API keys rồi đặt vào biến môi trường `GEMINI_API_KEY`; SDK tự đọc biến này. Tên model đổi theo thời gian, xem danh sách trong docs.",
        "Create a key under API keys and put it in the `GEMINI_API_KEY` environment variable, which the SDK reads by itself. Model names change over time, so check the list in the docs.",
        [[`# pip install -U google-genai
from google import genai

client = genai.Client()
interaction = client.interactions.create(
    model="gemini-helium",
    input="Explain a database index in one sentence.",
)
print(interaction.output_text)`, ""]]],
      ["Dựng bản mẫu", "Building a prototype",
        "Build mode viết cả app từ mô tả: web app dùng React và Node.js, hoặc app Android bằng Kotlin. Xem code ở tab Code và đọc lại trước khi dùng thật.",
        "Build mode writes a whole app from a description: a web app with React and Node.js, or an Android app in Kotlin. Read it in the Code tab before real use.",
        []]
    ]]
];
