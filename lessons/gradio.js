LESSONS["gradio"] = [
    ["Dùng Gradio", "Using Gradio", [
      ["Một hàm thành một trang", "A function becomes a page",
        "Số ô nhập phải khớp số tham số của hàm.",
        "The number of inputs must match the function's parameters.",
        [[`import gradio as gr


def shout(text, times):
    return " ".join([text.upper()] * int(times))


demo = gr.Interface(
    fn=shout,
    inputs=[gr.Textbox(label="Text"), gr.Slider(1, 5, step=1, label="Times")],
    outputs="text",
)
demo.launch()`, "", "python"]]],
      ["Khung chat", "A chat page",
        "`yield` từng phần thì chữ hiện dần.",
        "Using `yield` makes the text appear gradually.",
        [[`import time

import gradio as gr


def reply(message, history):
    answer = f"You said: {message}"
    for i in range(len(answer)):
        time.sleep(0.02)
        yield answer[: i + 1]


gr.ChatInterface(reply).launch()`, "", "python"]]],
      ["Gọi như một API", "Calling it as an API",
        "App Gradio nào cũng gọi được từ code. `view_api` in ra tên hàm và tham số.",
        "Any Gradio app can be called from code. `view_api` prints its functions and parameters.",
        [[`from gradio_client import Client

client = Client("http://127.0.0.1:7860")
client.view_api()
print(client.predict("hello", 3, api_name="/shout"))`, "", "python"]]]
    ]]
];
