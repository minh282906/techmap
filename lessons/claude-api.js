LESSONS["claude-api"] = [
    ["Gọi Claude API", "Calling the Claude API", [
      ["Chọn dòng model", "Choosing a model",
        "Danh sách này lấy tháng 12/2026 và sẽ cũ dần, link trang chính thức của ga luôn có bản mới nhất. Bắt đầu với Opus, chạy tốt rồi mới thử dòng rẻ hơn.",
        "This list is from December 2026 and will age; the station's official link always has the latest. Start with Opus, and try a cheaper tier once it works.",
        [[`claude-fable-5-2    hardest reasoning, long agent runs
claude-opus-5-6     most work, start here
claude-sonnet-5-6   balance of speed and quality
claude-haiku-5-5    fast and cheap: classify, extract`, "", "text"]]],
      ["Lời gọi đầu tiên", "Your first call",
        "SDK tự đọc `ANTHROPIC_API_KEY`. `system` là chỉ dẫn chung, `messages` là hội thoại. Câu trả lời là một danh sách khối, nên lọc lấy khối chữ.",
        "The SDK reads `ANTHROPIC_API_KEY` itself. `system` holds standing instructions and `messages` the conversation. A reply is a list of blocks, so pick out the text ones.",
        [[`# pip install anthropic
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    system="You answer customers of a small shoe shop. Be brief.",
    messages=[{"role": "user", "content": "Do you ship on Sundays?"}],
)
if reply.stop_reason == "end_turn":
    print("".join(b.text for b in reply.content if b.type == "text"))
else:
    print("Stopped early:", reply.stop_reason)
print(reply.usage.input_tokens, reply.usage.output_tokens)`, "", "python"]]],
      ["Chữ hiện dần", "Showing text as it arrives",
        "Streaming cho người dùng thấy chữ ngay thay vì chờ cả câu. Muốn hỏi tiếp thì thêm câu trả lời và câu hỏi mới vào `messages` rồi gửi lại.",
        "Streaming shows text at once instead of waiting for the full reply. To continue, add the reply and the next question to `messages` and send it all again.",
        [[`messages = [{"role": "user", "content": "Explain a database index."}]

with client.messages.stream(
    model="claude-opus-5-6", max_tokens=64000, messages=messages
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()

messages.append({"role": "assistant", "content": final.content})
messages.append({"role": "user", "content": "Give an example."})`, "", "python"]]]
    ]]
];
