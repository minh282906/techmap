// Bài học: mã ga: [[tên chương Việt, Anh, [[tên bài Việt, Anh, nội dung Việt, Anh, [[code, kết quả, loại?]…]]…]]…].
// Trong nội dung, chữ nằm giữa hai dấu ` hiện thành code. Kết quả để trống nếu ví dụ chưa được chạy thử.
// Loại: "sh" là lệnh terminal, "err" là ví dụ mà compiler báo lỗi.
const LESSONS = {
  "muse-glimmer": [
    ["Dùng Muse Glimmer", "Using Muse Glimmer", [
      ["Máy tôi chạy được không?", "Can my machine run it?",
        "Bản nén cần card khoảng 24 GB VRAM. Bản đầy đủ là việc của server.",
        "The quantized version wants a card with about 24 GB of VRAM. The full one is a server job.",
        [[`quantized, 4-bit      19 GB   one 24 GB card
full precision        65 GB   server GPU`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Ollama tải bản nén sẵn. Lần đầu phải chờ tải khoảng 19 GB.",
        "Ollama downloads the quantized version. The first run waits for about 19 GB.",
        [[`ollama run muse-glimmer-1.5:30b`, "", "sh"]]],
      ["Engine riêng của Meta", "Meta's own engine",
        "`muse-inference` mở một server trên máy để các app AI khác gọi tới.",
        "`muse-inference` opens a server on your machine for other AI apps to call.",
        [[`uv pip install muse-inference
muse-inference pull glimmer_1_5
muse-inference serve`, "", "sh"]]]
    ]]
  ],
  "gpt-oss": [
    ["Dùng gpt-oss", "Using gpt-oss", [
      ["Chọn cỡ", "Choosing a size",
        "Máy cá nhân thì chọn 20b. Bản 120b dành cho server.",
        "Pick the 20b for a personal machine. The 120b is for servers.",
        [[`gpt-oss:20b    14 GB   16 GB of memory
gpt-oss:120b   65 GB   one 80 GB GPU`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Tải một lần khoảng 14 GB, sau đó dùng không cần mạng.",
        "A single 14 GB download, then it works offline.",
        [[`ollama run gpt-oss:20b`, "", "sh"]]],
      ["Chỉnh mức suy nghĩ", "Setting the effort",
        "Mức `low` trả lời nhanh, `high` nghĩ kỹ hơn nhưng chậm.",
        "`low` answers quickly; `high` thinks harder but slower.",
        [[`# pip install ollama
import ollama

reply = ollama.chat(
    model="gpt-oss:20b",
    think="low",
    messages=[{"role": "user", "content": "Which is larger, 9.11 or 9.9?"}],
)
print(reply["message"]["content"])`, "", "python"]]]
    ]]
  ],
  "minimax": [
    ["Dùng MiniMax", "Using MiniMax", [
      ["Các dòng model", "The model lines",
        "Danh sách lấy tháng 12/2026. Hãng giới thiệu M4 là open-weight, nhưng lúc viết bài chưa thấy trọng số trên Hugging Face.",
        "This list is from December 2026. MiniMax presents M4 as open-weight, but its weights were not on Hugging Face when this was written.",
        [[`M4            Dec 2026   text, strongest
M3.1 Flash    Oct 2026   text, images and video in
M3            Jun 2026   older
H3            Jul 2026   makes video with sound
H3 Image      Nov 2026   makes images
Music3        Aug 2026   makes music`, "", "text"]]],
      ["Gọi API", "Calling the API",
        "Dùng lại thư viện OpenAI, chỉ đổi địa chỉ và khóa.",
        "Reuse the OpenAI library with a different address and key.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MINIMAX_API_KEY"],
    base_url="https://api.minimax.io/v1",
)
reply = client.chat.completions.create(
    model="MiniMax-M4",
    reasoning_effort="low",
    messages=[{"role": "user", "content": "Explain a database index in one sentence."}],
)
print(reply.choices[0].message.content)`, "", "python"]]],
      ["Thử qua Ollama", "Trying it through Ollama",
        "Đuôi `:cloud` nghĩa là model chạy trên server của Ollama, dữ liệu vẫn đi ra ngoài.",
        "The `:cloud` suffix means it runs on Ollama's servers, so data still leaves your machine.",
        [[`ollama run minimax-m3:cloud`, "", "sh"]]]
    ]]
  ],
  "hy": [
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
  ],
  "kimi": [
    ["Dùng Kimi", "Using Kimi", [
      ["Các đời Kimi", "Kimi versions",
        "Đời cũ vẫn tải được, nên bài viết trên mạng nhắc nhiều tên khác nhau. Danh sách lấy tháng 12/2026.",
        "Older versions can still be downloaded, so posts online mention many names. This list is from December 2026.",
        [[`Kimi K2          Jul 2025   first large open release
Kimi K2.5, K2.6  2026       steady updates
Kimi K3          Jul 2026   2.8T parameters
Kimi K3.1 Pro    Nov 2026   newest, stronger at code`, "", "text"]]],
      ["Gọi API", "Calling the API",
        "Dùng lại thư viện OpenAI, chỉ đổi địa chỉ và khóa. Khóa để trong biến môi trường.",
        "Reuse the OpenAI library with a different address and key. Keep the key in an environment variable.",
        [[`# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MOONSHOT_API_KEY"],
    base_url="https://api.moonshot.ai/v1",
)
reply = client.chat.completions.create(
    model="kimi-k3.1-pro",
    reasoning_effort="low",
    messages=[{"role": "user", "content": "Explain a database index in one sentence."}],
)
print(reply.choices[0].message.content)`, "", "python"]]],
      ["Thử qua Ollama", "Trying it through Ollama",
        "Đuôi `:cloud` nghĩa là model chạy trên server của Ollama, máy bạn chỉ gửi câu hỏi. Dữ liệu vẫn đi ra ngoài.",
        "The `:cloud` suffix means it runs on Ollama's servers and your machine only sends the question. Data still leaves your machine.",
        [[`ollama run kimi-k3:cloud`, "", "sh"]]]
    ]]
  ],
  "glm": [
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
  ],
  "mistral": [
    ["Dùng Mistral", "Using Mistral", [
      ["Đọc tên model", "Reading the names",
        "Tên cho biết cỡ và việc. Danh sách lấy tháng 12/2026.",
        "The name tells you size and purpose. This list is from December 2026.",
        [[`Ministral 3          3B, 8B, 14B, for laptops
Codestral, Devstral  made for code
Mistral 5 Nano       95B, one server GPU (preview)
Mistral Large 4      about 1T, multi-GPU servers
Mixtral 8x7B         2023, older but still seen in tutorials`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Bản 3B nặng khoảng 3 GB, bản 14B khoảng 9 GB. Chọn bản nằm gọn trong VRAM.",
        "The 3B version is about 3 GB and the 14B about 9 GB. Pick one that fits in VRAM.",
        [[`ollama run ministral-3:3b
ollama run ministral-3:14b`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "Ollama mở API ở cổng 11434 trên máy bạn, dữ liệu không ra ngoài.",
        "Ollama opens an API on port 11434 on your machine, so data stays local.",
        [[`# pip install ollama
import ollama

reply = ollama.chat(
    model="ministral-3:8b",
    messages=[{"role": "user", "content": "Translate to French: the train is late."}],
)
print(reply["message"]["content"])`, "", "python"]]]
    ]]
  ],
  "llama": [
    ["Dùng Llama", "Using Llama", [
      ["Lịch sử các đời", "Version history",
        "Biết đời nào giúp bạn đoán bài hướng dẫn còn dùng được không.",
        "Knowing the generation helps you judge whether a tutorial still applies.",
        [[`Llama 1            2023   research only
Llama 2            2023   commercial use allowed
Llama 3, 3.1, 3.2  2024   1B to 405B, still common in tutorials
Llama 4            2025   MoE, needs a server
Muse Glimmer 1.5   2026   Meta's newer line, 30B, Apache-2.0`, "", "text"]]],
      ["Chạy trên máy", "Running it locally",
        "Bản 1B nặng 1,3 GB, bản 3B nặng 2 GB, bản 8B nặng 4,9 GB. Máy có 24 GB VRAM thì thử được Muse Glimmer.",
        "The 1B version is 1.3 GB, the 3B is 2 GB and the 8B is 4.9 GB. With 24 GB of VRAM you can try Muse Glimmer.",
        [[`ollama run llama3.2:1b
ollama run llama3.1:8b
ollama run muse-glimmer-1.5:30b     # 19 GB`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "Đổi model chỉ là đổi tên, nên bạn so được Llama với dòng khác bằng cùng một câu hỏi.",
        "Switching models means changing a name, so you can compare Llama with others on the same question.",
        [[`# pip install ollama
import ollama

for name in ["llama3.2:3b", "ministral-3:3b"]:
    reply = ollama.chat(
        model=name,
        messages=[{"role": "user", "content": "Explain DNS in one sentence."}],
    )
    print(name, "->", reply["message"]["content"])`, "", "python"]]]
    ]]
  ],
  "grok-api": [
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
  ],
  "claude-api": [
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
  ],
  "openai-api": [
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
  ],
  "gemini-api": [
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
  ],
  "notepadpp": [
    ["Dùng Notepad++", "Using Notepad++", [
      ["Phím tắt hay dùng", "Everyday shortcuts",
        "Chọn theo cột rất tiện khi sửa bảng hoặc log: giữ `Alt` rồi kéo chuột.",
        "Column selection is handy for tables and logs: hold `Alt` and drag.",
        [[`Ctrl+D             duplicate the line
Ctrl+L             cut the line
Ctrl+Shift+Up      move the line up
Ctrl+Q             toggle comment
Ctrl+G             go to line
Ctrl+Shift+F       find in files
Alt+drag           column selection`, "", "text"]]],
      ["Thay hàng loạt bằng regex", "Bulk replace with regex",
        "Mở `Ctrl+H`, chọn Regular expression. `$1`, `$2` là phần khớp trong ngoặc. Ví dụ này đổi ngày từ `31/12/2025` sang `2025-12-31`.",
        "Open `Ctrl+H` and choose Regular expression. `$1` and `$2` are the bracketed matches. This example turns `31/12/2025` into `2025-12-31`.",
        [[`Find what:     (\\d{2})/(\\d{2})/(\\d{4})
Replace with:  $3-$2-$1`, "", "text"]]],
      ["Mở từ dòng lệnh", "Opening from the command line",
        "`-n` nhảy tới dòng, `-ro` mở chỉ đọc. Dùng được trong script hoặc đặt làm editor cho Git.",
        "`-n` jumps to a line and `-ro` opens read-only. Useful in scripts or as the editor for Git.",
        [[`& "C:\\Program Files\\Notepad++\\notepad++.exe" -n42 app.log
git config --global core.editor "'C:/Program Files/Notepad++/notepad++.exe' -multiInst -nosession"`, "", "powershell"]]]
    ]]
  ],
  "nano": [
    ["Dùng nano", "Using nano", [
      ["Lưu, thoát, tìm", "Save, quit, search",
        "Dấu `^` ở cuối màn hình nghĩa là `Ctrl`, `M-` nghĩa là `Alt`.",
        "The `^` at the bottom of the screen means `Ctrl`, and `M-` means `Alt`.",
        [[`Ctrl+O, Enter   save
Ctrl+X          quit
Ctrl+W          search
Ctrl+\\          replace
Ctrl+K          cut the line
Ctrl+U          paste
Alt+U           undo
Alt+E           redo`, "", "text"]]],
      ["Cấu hình nanorc", "The nanorc file",
        "Đặt trong `~/.nanorc`. Dòng `include` bật tô màu cho các ngôn ngữ có sẵn, đường dẫn có thể khác tùy distro.",
        "Put this in `~/.nanorc`. The `include` line turns on colouring for bundled languages; the path can differ between distros.",
        [[`set linenumbers
set autoindent
set tabsize 4
set tabstospaces
include "/usr/share/nano/*.nanorc"`, "", "text"]]],
      ["Sửa file hệ thống", "Editing system files",
        "`+20` mở thẳng dòng 20. `sudoedit` sửa trên bản tạm rồi mới ghi lại bằng quyền root.",
        "`+20` opens at line 20. `sudoedit` edits a temporary copy, then writes it back as root.",
        [[`export EDITOR=nano
nano -l +20 app.conf
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
sudoedit /etc/ssh/sshd_config
git config --global core.editor nano`, "", "bash"]]]
    ]]
  ],
  "devcpp": [
    ["Dùng Dev-C++", "Using Dev-C++", [
      ["Chương trình đầu tiên", "Your first program",
        "Tạo Source File mới, lưu đuôi `.cpp`, bấm `F11` để biên dịch và chạy.",
        "Create a new Source File, save it as `.cpp`, and press `F11` to compile and run.",
        [[`#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "n = ";
    cin >> n;
    cout << "n * n = " << n * n << endl;
    return 0;
}`, "", "cpp"]]],
      ["Phím tắt", "Shortcuts",
        "Biên dịch lỗi thì nhìn dòng đầu tiên trong bảng Compiler trước, các dòng sau thường là lỗi kéo theo.",
        "When a build fails, read the first line in the Compiler panel; later ones are often knock-on errors.",
        [[`F9     compile
F10    run
F11    compile and run
F12    rebuild all
F5     debug`, "", "text"]]],
      ["Bật chuẩn C++ mới và cảnh báo", "Newer C++ and warnings",
        "Vào Tools, Compiler Options, thêm các cờ này vào ô lệnh gọi compiler. `-Wall` báo nhiều lỗi hay gặp như biến chưa gán giá trị.",
        "Go to Tools, Compiler Options and add these flags to the compiler command box. `-Wall` catches common mistakes such as uninitialised variables.",
        [[`-std=c++17 -Wall -Wextra -g`, "", "text"]]]
    ]]
  ],
  "codeblocks": [
    ["Dùng Code::Blocks", "Using Code::Blocks", [
      ["Tạo project và chạy", "Create a project and run",
        "Chọn File, New, Project, Console application. Bấm `F9` để build rồi chạy.",
        "Choose File, New, Project, Console application. Press `F9` to build and run.",
        [[`#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 10; i++) sum += i;
    printf("sum = %d\\n", sum);
    return 0;
}`, "", "c"]]],
      ["Phím tắt build và debug", "Build and debug shortcuts",
        "Đặt breakpoint trước, rồi bấm `F8` để chạy tới đó.",
        "Set a breakpoint first, then press `F8` to run to it.",
        [[`Ctrl+F9    build
Ctrl+F10   run
F9         build and run
F5         toggle breakpoint
F8         start or continue debugging
F7         next line
Shift+F7   step into`, "", "text"]]],
      ["Build từ dòng lệnh", "Building from the command line",
        "Hữu ích khi muốn build tự động mà vẫn giữ project `.cbp`.",
        "Useful for automated builds that keep the `.cbp` project.",
        [[`codeblocks --no-splash-screen --build app.cbp --target=Release`, "", "bash"]]]
    ]]
  ],
  rstudio: [
    ["Làm việc trong RStudio", "Working in RStudio", [
      ["Bốn khung màn hình","The four panes","Trên trái là file code, dưới trái là Console chạy lệnh ngay. Trên phải liệt kê biến đang có, dưới phải hiện biểu đồ, file và trợ giúp. Chạy đoạn này rồi xem `scores` xuất hiện ở khung Environment.","Top left is your code file; bottom left is the Console, which runs commands at once. Top right lists current variables; bottom right shows plots, files and help. Run this and watch `scores` appear in the Environment pane.",[["scores <- c(An = 7, Binh = 9, Chi = 5)\nmean(scores)\nnames(scores)[scores > 6]\nbarplot(scores)   # drawn in the Plots pane","[1] 7\n[1] \"An\"   \"Binh\""]]],
      ["Phím tắt đáng nhớ","Shortcuts worth knowing","Mac thay `Ctrl` bằng `Command`, `Alt` bằng `Option`, riêng khởi động lại phiên là `Command+Shift+0`. Dùng nhiều nhất là `Ctrl+Enter`, chạy đúng dòng đang đứng.","On a Mac use `Command` for `Ctrl` and `Option` for `Alt`, except that restarting the session is `Command+Shift+0`. The one you will use most is `Ctrl+Enter`, which runs the current line.",[["Ctrl+Enter         run the current line or selection\nAlt+-              insert <-\nCtrl+Shift+M       insert the pipe\nCtrl+Shift+K       render the document\nCtrl+Shift+F10     restart the R session\nF1                 help for the function at the cursor","","text"]]],
      ["Project và đường dẫn","Projects and paths","File `.Rproj` đánh dấu thư mục gốc. Mở project thì R đứng sẵn ở đó, nên viết đường dẫn ngắn và máy khác cũng chạy được. Tránh `setwd()` với đường dẫn riêng của máy bạn.","An `.Rproj` file marks the root folder. Opening the project starts R there, so short paths work on any machine. Avoid `setwd()` with a path that exists only on your computer.",[["dir.create(\"data\", showWarnings = FALSE)\nwrite.csv(data.frame(name = c(\"An\", \"Binh\"), score = c(7, 9)),\n          \"data/scores.csv\", row.names = FALSE)\n\nstudents <- read.csv(\"data/scores.csv\")\nstudents[students$score > 8, ]","  name score\n2 Binh     9"]]]
    ]],
    ["Từ code tới báo cáo", "From code to report", [
      ["Báo cáo bằng Quarto","Reports with Quarto","File `.qmd` gồm phần đầu YAML, chữ Markdown và các ô code. Bấm Render là RStudio chạy code rồi ghép kết quả vào báo cáo. Đổi `format` thành `pdf` hoặc `docx` để ra loại file khác.","A `.qmd` file has a YAML header, Markdown text and code chunks. Click Render and RStudio runs the code and puts the results into the report. Change `format` to `pdf` or `docx` for other outputs.",[["---\ntitle: \"Scores\"\nformat: html\n---\n\n## Average\n\n```{r}\nscores <- c(7, 9, 5)\nmean(scores)\n```","","text"]]],
      ["Dừng lại để tìm lỗi","Pausing to debug","Bấm vào lề trái cạnh số dòng để đặt breakpoint, hoặc chèn `browser()` vào hàm. Khi dừng, gõ `n` để đi tiếp một dòng, `Q` để thoát. Lỗi có thể bắt bằng `tryCatch`.","Click the margin beside a line number to set a breakpoint, or put `browser()` in a function. While paused, type `n` for the next line and `Q` to quit. Errors can be caught with `tryCatch`.",[["average <- function(x) {\n  # browser()          # uncomment to pause here\n  if (length(x) == 0) stop(\"no data\")\n  sum(x) / length(x)\n}\n\naverage(c(7, 9, 5))\ntryCatch(average(c()), error = function(e) conditionMessage(e))","[1] 7\n[1] \"no data\""]]],
      ["Khóa phiên bản package","Locking package versions","`renv` cài package riêng cho từng project và ghi phiên bản vào `renv.lock`. Người khác mở project, chạy `renv::restore()` là có đúng bộ đó.","`renv` installs packages per project and records versions in `renv.lock`. Someone else opens the project, runs `renv::restore()` and gets the same set.",[["install.packages(\"renv\")\nrenv::init()        # start using renv in this project\nrenv::snapshot()    # write versions to renv.lock\nrenv::restore()     # install what renv.lock lists",""]]]
    ]]
  ],
  spyder: [
    ["Dùng Spyder", "Using Spyder", [
      ["Chạy từng đoạn code","Running code in cells","Dòng `# %%` chia file thành từng đoạn. Ctrl+Enter chạy đoạn đang đứng, F5 chạy cả file. File vẫn là .py bình thường, chạy được ở mọi nơi.","A `# %%` line splits the file into cells. Ctrl+Enter runs the current cell and F5 the whole file. It stays an ordinary .py file that runs anywhere.",[["# %% Load data\nprices = [120, 80, 200]\n\n# %% Calculate\naverage = sum(prices) / len(prices)\nprint(round(average, 2))","133.33"]]],
      ["Cài và dùng với môi trường của dự án","Installing and using a project environment","Tải bản cài từ trang chủ, hoặc cài bằng conda vào một môi trường riêng. Muốn chạy bằng môi trường khác thì cài `spyder-kernels` vào đó, rồi chọn Python của nó trong Preferences, mục Python interpreter.","Use the installer from the website, or install with conda into its own environment. To run code in another environment, install `spyder-kernels` there and choose its Python in Preferences, under Python interpreter.",[["conda create -c conda-forge -n spyder-env spyder numpy pandas matplotlib\nconda activate spyder-env\nspyder","","sh"]]]
    ]]
  ],
  thonny: [
    ["Dùng Thonny", "Using Thonny", [
      ["Xem code chạy từng bước","Watching code run","Gõ đoạn dưới, lưu lại rồi bấm Ctrl+F5 thay cho F5. Bấm F7 liên tục để thấy `factorial(3)` gọi `factorial(2)` rồi `factorial(1)`, mỗi lần gọi mở một cửa sổ riêng.","Type the code below, save it, then press Ctrl+F5 instead of F5. Keep pressing F7 to watch `factorial(3)` call `factorial(2)`, then `factorial(1)`, each in its own window.",[["def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(3))","6"]]],
      ["Nháy đèn trên Raspberry Pi Pico","Blinking a Raspberry Pi Pico","Cắm mạch vào máy, chọn MicroPython (Raspberry Pi Pico) ở góc dưới bên phải; lần đầu Thonny cho cài MicroPython vào mạch. Bấm F5 là đèn nháy. Lưu file vào mạch với tên `main.py` thì cắm điện là tự chạy.","Plug in the board and choose MicroPython (Raspberry Pi Pico) at the bottom right; the first time, Thonny offers to install MicroPython on it. Press F5 and the light blinks. Save the file on the board as `main.py` and it runs whenever it has power.",[["from machine import Pin\nfrom time import sleep\n\nled = Pin(\"LED\", Pin.OUT)\nwhile True:\n    led.toggle()\n    sleep(0.5)",""]]]
    ]]
  ],
  colab: [
    ["Dùng Google Colab", "Using Google Colab", [
      ["Mở notebook và cài thư viện","Opening a notebook and installing libraries","Vào colab.research.google.com, đăng nhập Google rồi tạo notebook mới. `Shift+Enter` chạy ô như Jupyter. `%pip` cài thư viện còn thiếu, dấu `!` chạy lệnh Linux.","Go to colab.research.google.com, sign in with Google and create a notebook. `Shift+Enter` runs a cell as in Jupyter. `%pip` installs missing libraries and `!` runs a Linux command.",[["%pip install -q polars\n!python --version\n\nimport polars as pl\npl.DataFrame({\"day\": [1, 2], \"sales\": [120, 150]})",""]]],
      ["Bật GPU","Turning on the GPU","Vào Runtime, Change runtime type, chọn một loại GPU. Máy ảo sẽ khởi động lại nên phải chạy lại các ô. Đoạn này cho biết GPU đã sẵn sàng chưa.","Go to Runtime, Change runtime type and choose a GPU. The machine restarts, so run your cells again. This snippet tells you whether the GPU is ready.",[["import torch\n\ndevice = \"cuda\" if torch.cuda.is_available() else \"cpu\"\nprint(device)",""]]],
      ["Giữ file và giấu API key","Keeping files and hiding API keys","Nối Google Drive để file không mất khi hết phiên. API key thì lưu ở mục Secrets, biểu tượng chìa khóa bên trái, rồi đọc bằng `userdata`.","Connect Google Drive so files survive the session. Store API keys in Secrets, the key icon on the left, and read them with `userdata`.",[["from google.colab import drive, userdata\n\ndrive.mount(\"/content/drive\")\nwith open(\"/content/drive/MyDrive/result.txt\", \"w\") as file:\n    file.write(\"saved\")\n\napi_key = userdata.get(\"GEMINI_API_KEY\")",""]]]
    ]]
  ],
  "jupyter": [
    ["Dùng Jupyter", "Using Jupyter", [
      ["Cài và mở", "Install and open",
        "Lệnh cuối mở JupyterLab trong trình duyệt. Mỗi dự án nên có môi trường riêng.",
        "The last command opens JupyterLab in the browser. Give each project its own environment.",
        [[`python -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate
pip install jupyterlab pandas matplotlib
jupyter lab`, "", "bash"]]],
      ["Chạy từng ô", "Running cells",
        "`Shift+Enter` chạy ô và sang ô kế. Dòng cuối của ô tự hiện ra kết quả. `%timeit` đo thời gian chạy.",
        "`Shift+Enter` runs a cell and moves on. The last line of a cell is displayed automatically. `%timeit` measures run time.",
        [[`import pandas as pd

df = pd.DataFrame({"month": [1, 2, 3], "sales": [120, 150, 90]})
df.plot(x="month", y="sales", kind="bar")

%timeit df["sales"].sum()
df.describe()`, "", "python"]]],
      ["Xuất và dọn notebook", "Exporting and cleaning",
        "`nbconvert` đổi notebook thành HTML hoặc file `.py`, và xóa được output trước khi commit.",
        "`nbconvert` turns a notebook into HTML or a `.py` file, and can clear outputs before a commit.",
        [[`jupyter nbconvert --to html --execute report.ipynb
jupyter nbconvert --to script report.ipynb
jupyter nbconvert --clear-output --inplace report.ipynb`, "", "bash"]]]
    ]]
  ],
  python: [
    ["Cú pháp, biến, kiểu dữ liệu", "Syntax, variables, types", [
      ["Chạy code Python", "Running Python",
        "Lưu code vào file `.py` rồi chạy bằng `python ten_file.py`. Gõ `python` không kèm file sẽ mở REPL, nơi từng dòng được chạy ngay. Khối lệnh được xác định bằng thụt lề (quy ước 4 dấu cách), không dùng dấu ngoặc nhọn. Dấu `#` mở đầu chú thích.",
        "Save code in a `.py` file and run it with `python file_name.py`. Typing `python` alone opens the REPL, which runs each line immediately. Blocks are defined by indentation (4 spaces by convention), not braces. `#` starts a comment.",
        [[`total = 0
for i in range(3):
    total += i      # inside the loop
print("total:", total)`, `total: 3`]]],
      ["Biến và kiểu động", "Variables and dynamic typing",
        "Không cần khai báo kiểu. Biến chỉ là một cái tên trỏ tới object, còn kiểu thuộc về object, nên một tên có thể trỏ sang object kiểu khác. Python vẫn là strong typing: cộng `str` với `int` sẽ báo `TypeError` chứ không tự ép kiểu.",
        "No type declarations. A variable is just a name pointing to an object, and the type belongs to the object, so a name can later point to another type. Python is still strongly typed: adding `str` to `int` raises `TypeError` instead of converting silently.",
        [[`x = 10
print(type(x))
x = "ten"
print(type(x))

a, b = 1, 2
a, b = b, a
print(a, b)`, `<class 'int'>
<class 'str'>
2 1`]]],
      ["Số và phép tính", "Numbers and arithmetic",
        "`int` lớn tùy ý, không bị tràn. `float` là số thực 64 bit nên có sai số làm tròn. `/` luôn trả về `float`, `//` chia lấy phần nguyên, `%` lấy dư, `**` là lũy thừa. Tính tiền thì dùng `decimal.Decimal`.",
        "`int` has arbitrary size and never overflows. `float` is 64-bit, so rounding errors exist. `/` always returns `float`, `//` floors, `%` is the remainder and `**` is power. For money use `decimal.Decimal`.",
        [[`print(7 / 2, 7 // 2, 7 % 2, 2 ** 100)
print(0.1 + 0.2)
print(round(3.14159, 2))

from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))`, `3.5 3 1 1267650600228229401496703205376
0.30000000000000004
3.14
0.3`]]],
      ["Chuỗi và f-string", "Strings and f-strings",
        "Chuỗi là Unicode và không sửa được tại chỗ: mọi phương thức đều trả về chuỗi mới. f-string chèn biểu thức vào chuỗi, phần sau dấu `:` là định dạng.",
        "Strings are Unicode and immutable: every method returns a new string. An f-string embeds expressions, and the part after `:` is the format.",
        [[`name = "  Ada Lovelace "
print(name.strip().upper())
print(name.split())
print("-".join(["a", "b", "c"]))

price = 1234.5
print(f"{price:,.2f} | {price:>10} | {0.256:.1%}")
print("Python"[0], "Python"[-1], "Python"[0:3], "Python"[::-1])`, `ADA LOVELACE
['Ada', 'Lovelace']
a-b-c
1,234.50 |     1234.5 | 25.6%
P n Pyt nohtyP`]]],
      ["bool, None và so sánh", "bool, None and comparison",
        "`==` so sánh giá trị, `is` so sánh xem có phải cùng một object. Chỉ dùng `is` với `None`. Các giá trị `0`, `\"\"`, `[]`, `{}`, `None` được coi là sai trong điều kiện.",
        "`==` compares values and `is` checks for the same object. Use `is` only with `None`. The values `0`, `\"\"`, `[]`, `{}` and `None` count as false in conditions.",
        [[`a = [1, 2]
b = [1, 2]
print(a == b, a is b)

result = None
print(result is None)
print(bool(0), bool(""), bool([]), bool("0"))
print(1 < 5 <= 10)`, `True False
True
False False False True
True`]]],
      ["Nhập dữ liệu và ép kiểu", "Input and conversion",
        "`input()` luôn trả về `str`, muốn tính toán phải ép kiểu. Chuỗi không hợp lệ gây `ValueError`.",
        "`input()` always returns `str`, so convert it before calculating. An invalid string raises `ValueError`.",
        [[`age = int(input("Age: "))
print(age + 1)`, ""],
        [`print(int("42"), float("3.5"), str(99) + "!")
print(int("ff", 16), bin(10))
print(list("abc"))`, `42 3.5 99!
255 0b1010
['a', 'b', 'c']`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if, elif, else", "if, elif, else",
        "Python kiểm tra từ trên xuống và chỉ chạy nhánh đúng đầu tiên. Nối điều kiện bằng `and`, `or`, `not`. Dạng viết gọn một dòng là `A if điều_kiện else B`.",
        "Python checks from the top and runs only the first true branch. Combine conditions with `and`, `or` and `not`. The one-line form is `A if condition else B`.",
        [[`score = 72
if score >= 80:
    grade = "A"
elif score >= 65:
    grade = "B"
else:
    grade = "C"
print(grade)

status = "pass" if score >= 50 else "fail"
print(status)`, `B
pass`]]],
      ["match, case", "match, case",
        "Có từ Python 3.10. `match` so khớp theo cấu trúc dữ liệu và lấy luôn giá trị bên trong ra biến, mạnh hơn `switch` ở nhiều ngôn ngữ. `_` khớp mọi trường hợp còn lại.",
        "Available since Python 3.10. `match` matches the shape of data and binds inner values to names, which goes beyond `switch` in many languages. `_` matches anything left.",
        [[`def handle(event):
    match event:
        case {"type": "click", "x": x, "y": y}:
            return f"click at {x},{y}"
        case ["move", *steps]:
            return f"{len(steps)} steps"
        case _:
            return "unknown"

print(handle({"type": "click", "x": 3, "y": 4}))
print(handle(["move", 1, 2, 3]))
print(handle(42))`, `click at 3,4
3 steps
unknown`]]],
      ["for và range", "for and range",
        "`for` duyệt qua từng phần tử của một iterable: list, chuỗi, dict, file. Python không có kiểu `for (int i = 0; i < n; i++)`; cần chỉ số thì dùng `range(bắt_đầu, kết_thúc, bước)`, không gồm số kết thúc.",
        "`for` walks through the items of an iterable: lists, strings, dicts, files. There is no `for (int i = 0; i < n; i++)`; when you need indices use `range(start, stop, step)`, which excludes stop.",
        [[`for i in range(3):
    print(i, end=" ")
print()

for i in range(10, 0, -3):
    print(i, end=" ")
print()

for ch in "abc":
    print(ch, end=" ")`, `0 1 2 
10 7 4 1 
a b c`]]],
      ["enumerate và zip", "enumerate and zip",
        "Cần cả chỉ số lẫn giá trị thì dùng `enumerate`, đừng viết `range(len(x))`. `zip` duyệt song song nhiều dãy và dừng ở dãy ngắn nhất; thêm `strict=True` để báo lỗi khi độ dài lệch nhau.",
        "For both index and value use `enumerate` rather than `range(len(x))`. `zip` walks several sequences together and stops at the shortest; add `strict=True` to raise an error when lengths differ.",
        [[`names = ["An", "Binh", "Chi"]
scores = [8, 9, 7]

for i, name in enumerate(names, start=1):
    print(i, name)

for name, score in zip(names, scores, strict=True):
    print(name, score)`, `1 An
2 Binh
3 Chi
An 8
Binh 9
Chi 7`]]],
      ["while, break, continue", "while, break, continue",
        "`while` lặp khi điều kiện còn đúng, hợp khi chưa biết trước số lần. `break` thoát vòng lặp, `continue` bỏ qua lượt hiện tại. Vòng lặp có thể có `else`, chỉ chạy khi không gặp `break`.",
        "`while` repeats as long as its condition holds, which suits an unknown number of rounds. `break` leaves the loop and `continue` skips the current round. A loop may have an `else` that runs only if no `break` happened.",
        [[`n = 27
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print("steps:", steps)

for d in range(2, 13):
    if 13 % d == 0:
        print("composite")
        break
else:
    print("13 is prime")`, `steps: 111
13 is prime`]]]
    ]],
    ["Cấu trúc dữ liệu", "Data structures", [
      ["list", "list",
        "Dãy có thứ tự, sửa được, chứa được nhiều kiểu. Truy cập theo chỉ số và `append` cuối dãy rất nhanh, còn chèn đầu hoặc tìm bằng `in` phải duyệt qua các phần tử. Cần thêm bớt hai đầu thì dùng `collections.deque`.",
        "An ordered, mutable sequence of any types. Indexing and `append` are fast, while inserting at the front or searching with `in` walks the items. For work at both ends use `collections.deque`.",
        [[`nums = [5, 2, 9]
nums.append(7)
nums.insert(0, 1)
nums.remove(9)
print(nums, len(nums))

print(sorted(nums), nums)
nums.sort(reverse=True)
print(nums)
last = nums.pop()
print(last, nums)`, `[1, 5, 2, 7] 4
[1, 2, 5, 7] [1, 5, 2, 7]
[7, 5, 2, 1]
1 [7, 5, 2]`]]],
      ["Slicing", "Slicing",
        "Cú pháp `[đầu:cuối:bước]` lấy ra một đoạn, không gồm vị trí cuối. Chỉ số âm đếm từ cuối. Slicing tạo list mới nên `a[:]` là một bản sao nông.",
        "`[start:stop:step]` takes a section and excludes stop. Negative indices count from the end. Slicing builds a new list, so `a[:]` is a shallow copy.",
        [[`a = [0, 1, 2, 3, 4, 5]
print(a[1:4], a[:2], a[-2:], a[::2])
a[1:3] = [10, 20, 30]
print(a)`, `[1, 2, 3] [0, 1] [4, 5] [0, 2, 4]
[0, 10, 20, 30, 3, 4, 5]`]]],
      ["tuple", "tuple",
        "Giống list nhưng không sửa được sau khi tạo, nên dùng làm khóa của dict được. Hợp với nhóm giá trị cố định như tọa độ, hoặc để hàm trả về nhiều giá trị. Tuple một phần tử phải có dấu phẩy: `(1,)`.",
        "Like a list but fixed once created, so it can be a dict key. Good for fixed groups such as coordinates, or for returning several values. A one-item tuple needs the comma: `(1,)`.",
        [[`point = (3, 4)
x, y = point
first, *rest = [1, 2, 3, 4]
print(x, y, first, rest)

try:
    point[0] = 9
except TypeError as e:
    print(e)`, `3 4 1 [2, 3, 4]
'tuple' object does not support item assignment`]]],
      ["dict", "dict",
        "Ánh xạ khóa sang giá trị bằng hash table, tra cứu trung bình O(1). Khóa phải hashable (chuỗi, số, tuple). Thứ tự chèn được giữ nguyên. Dùng `get` khi khóa có thể không tồn tại.",
        "Maps keys to values with a hash table, with O(1) average lookup. Keys must be hashable (strings, numbers, tuples). Insertion order is kept. Use `get` when a key may be missing.",
        [[`user = {"name": "An", "age": 20}
user["city"] = "Hue"
print(user["name"], user.get("email", "n/a"))

for key, value in user.items():
    print(key, "=", value)

print("age" in user, {**user, "age": 21})`, `An n/a
name = An
age = 20
city = Hue
True {'name': 'An', 'age': 21, 'city': 'Hue'}`]]],
      ["set", "set",
        "Tập hợp không trùng, không có thứ tự. Kiểm tra `in` trung bình O(1), nhanh hơn list nhiều khi dữ liệu lớn. Hỗ trợ hợp, giao, hiệu. Set rỗng là `set()`, vì `{}` là dict rỗng.",
        "An unordered collection without duplicates. `in` is O(1) on average, far faster than a list on large data. Supports union, intersection and difference. The empty set is `set()`, since `{}` is an empty dict.",
        [[`a = {1, 2, 3}
b = {3, 4}
print(a | b, a & b, a - b)
print(len(set([1, 1, 2, 2, 3])))
print(2 in a)`, `{1, 2, 3, 4} {3} {1, 2}
3
True`]]],
      ["Comprehension", "Comprehensions",
        "Tạo list, dict, set trong một biểu thức: biến đổi, rồi vòng lặp, rồi điều kiện lọc. Khi cần hơn một vòng lặp và một điều kiện thì viết `for` thường cho dễ đọc.",
        "Build a list, dict or set in one expression: transform, then loop, then filter. Beyond one loop and one condition, a plain `for` reads better.",
        [[`print([n * n for n in range(6) if n % 2 == 0])
print({w: len(w) for w in ["go", "rust"]})
print({n % 3 for n in range(10)})`, `[0, 4, 16]
{'go': 2, 'rust': 4}
{0, 1, 2}`]]],
      ["Tham chiếu và sao chép", "References and copying",
        "Gán `b = a` không sao chép: cả hai tên trỏ tới cùng object. `copy()` chỉ sao chép lớp ngoài, các list lồng bên trong vẫn dùng chung. Cần tách hẳn thì dùng `copy.deepcopy`.",
        "`b = a` copies nothing: both names point to the same object. `copy()` copies only the outer layer, so nested lists stay shared. For full separation use `copy.deepcopy`.",
        [[`import copy

a = [1, [2, 3]]
b = a
c = a.copy()
d = copy.deepcopy(a)
a[0] = 99
a[1].append(4)
print(b)
print(c)
print(d)`, `[99, [2, 3, 4]]
[1, [2, 3, 4]]
[1, [2, 3]]`]]]
    ]],
    ["Hàm", "Functions", [
      ["def, tham số, return", "def, parameters, return",
        "Tham số có thể có giá trị mặc định và gọi theo tên. Hàm không có `return` sẽ trả về `None`. Gợi ý kiểu (type hint) giúp editor và công cụ như mypy, pyright bắt lỗi, nhưng Python không kiểm tra lúc chạy.",
        "Parameters can have defaults and be passed by name. A function without `return` returns `None`. Type hints help editors and tools such as mypy and pyright find mistakes, but Python doesn't check them at runtime.",
        [[`def bmi(weight: float, height: float, digits: int = 1) -> float:
    """Body mass index."""
    return round(weight / height ** 2, digits)

print(bmi(60, 1.7))
print(bmi(height=1.7, weight=60, digits=3))`, `20.8
20.761`]]],
      ["Bẫy giá trị mặc định", "The mutable default trap",
        "Giá trị mặc định chỉ được tạo một lần, lúc định nghĩa hàm. Dùng list hay dict làm mặc định thì mọi lần gọi sẽ dùng chung nó. Cách viết đúng là đặt mặc định `None`.",
        "Defaults are created once, when the function is defined. A list or dict default is shared by every call. The right way is to default to `None`.",
        [[`def bad(item, box=[]):
    box.append(item)
    return box

def good(item, box=None):
    box = [] if box is None else box
    box.append(item)
    return box

print(bad(1), bad(2))
print(good(1), good(2))`, `[1, 2] [1, 2]
[1] [2]`]]],
      ["*args, **kwargs", "*args, **kwargs",
        "`*args` gom tham số vị trí thành tuple, `**kwargs` gom tham số theo tên thành dict. Lúc gọi hàm, `*` và `**` làm ngược lại: bung list và dict ra thành tham số.",
        "`*args` gathers positional arguments in a tuple and `**kwargs` gathers named ones in a dict. At the call site `*` and `**` do the reverse and unpack a list or dict into arguments.",
        [[`def show(*args, **kwargs):
    print(args, kwargs)

show(1, 2, color="red")

values = [3, 4]
options = {"size": "L"}
show(*values, **options)`, `(1, 2) {'color': 'red'}
(3, 4) {'size': 'L'}`]]],
      ["lambda và hàm bậc cao", "lambda and higher-order functions",
        "Hàm là object nên truyền đi được. `lambda` là hàm một biểu thức, hay dùng làm `key` khi sắp xếp. Với `map` và `filter`, comprehension thường dễ đọc hơn.",
        "Functions are objects and can be passed around. `lambda` is a one-expression function, often used as a sort `key`. Comprehensions usually read better than `map` and `filter`.",
        [[`people = [("An", 30), ("Binh", 25), ("Chi", 28)]
print(sorted(people, key=lambda p: p[1]))
print(max(people, key=lambda p: p[1]))
print(list(map(str.upper, ["a", "b"])))`, `[('Binh', 25), ('Chi', 28), ('An', 30)]
('An', 30)
['A', 'B']`]]],
      ["Generator", "Generators",
        "Hàm có `yield` trả về từng giá trị một và tạm dừng giữa các lần, nên duyệt được dữ liệu lớn mà không cần nạp hết vào RAM. Một generator chỉ duyệt được một lần.",
        "A function with `yield` hands back one value at a time and pauses in between, so it can walk large data without loading it all into RAM. A generator can be consumed only once.",
        [[`def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

for n in fib():
    if n > 50:
        break
    print(n, end=" ")
print()
print(sum(n * n for n in range(1_000_000)))`, `0 1 1 2 3 5 8 13 21 34 
333332833333500000`]]],
      ["Decorator", "Decorators",
        "Decorator là hàm nhận một hàm và trả về hàm mới bọc quanh nó, dùng để thêm log, cache, kiểm tra quyền. `@ten` phía trên hàm là cách viết gọn. `functools.wraps` giữ lại tên và docstring gốc.",
        "A decorator takes a function and returns a new one wrapped around it, for logging, caching or access checks. `@name` above a function is shorthand. `functools.wraps` keeps the original name and docstring.",
        [[`from functools import wraps, lru_cache

def log(fn):
    @wraps(fn)
    def inner(*args):
        result = fn(*args)
        print(f"{fn.__name__}{args} -> {result}")
        return result
    return inner

@log
def add(a, b):
    return a + b

add(2, 3)

@lru_cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))`, `add(2, 3) -> 5
23416728348467685`]]]
    ]],
    ["Class và module", "Classes and modules", [
      ["Class cơ bản", "Class basics",
        "`__init__` chạy khi tạo object, `self` là chính object đó. Python không có `private` thật: tên bắt đầu bằng `_` là quy ước dùng nội bộ. `@property` cho phép đọc một phương thức như thuộc tính.",
        "`__init__` runs when an object is created, and `self` is that object. Python has no true `private`: a leading `_` marks internal names by convention. `@property` lets a method be read like an attribute.",
        [[`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self._balance += amount

    @property
    def balance(self):
        return self._balance

acc = Account("An")
acc.deposit(50)
print(acc.owner, acc.balance)`, `An 50`]]],
      ["Kế thừa", "Inheritance",
        "Class con dùng lại và ghi đè phương thức của class cha, gọi bản gốc bằng `super()`. Python theo duck typing: object có đúng phương thức cần gọi là dùng được, không bắt buộc cùng class cha.",
        "A subclass reuses and overrides its parent's methods and calls the original with `super()`. Python uses duck typing: an object works if it has the method you call, whatever its parent class.",
        [[`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return f"{self.name}: woof ({super().speak()})"

for a in [Animal("Cat"), Dog("Rex")]:
    print(a.speak())
print(isinstance(Dog("Rex"), Animal))`, `...
Rex: woof (...)
True`]]],
      ["Dunder và dataclass", "Dunder methods and dataclasses",
        "Phương thức dạng `__ten__` cho object dùng được với toán tử và hàm có sẵn: `__len__`, `__eq__`, `__add__`. `@dataclass` tự sinh `__init__`, `__repr__`, `__eq__` cho class chủ yếu chứa dữ liệu.",
        "Methods named `__like_this__` make objects work with operators and built-ins: `__len__`, `__eq__`, `__add__`. `@dataclass` generates `__init__`, `__repr__` and `__eq__` for classes that mostly hold data.",
        [[`from dataclasses import dataclass

@dataclass
class Vec:
    x: float
    y: float

    def __add__(self, other):
        return Vec(self.x + other.x, self.y + other.y)

print(Vec(1, 2) + Vec(3, 4))
print(Vec(1, 2) == Vec(1, 2))`, `Vec(x=4, y=6)
True`]]],
      ["Module, package, import", "Modules, packages, import",
        "Mỗi file `.py` là một module, một thư mục chứa các module là một package. Khối `if __name__ == \"__main__\":` chỉ chạy khi file được chạy trực tiếp, không chạy khi được import. Tránh `from x import *` vì khó biết tên đến từ đâu.",
        "Each `.py` file is a module, and a folder of modules is a package. The `if __name__ == \"__main__\":` block runs only when the file is executed directly, not when imported. Avoid `from x import *`, which hides where names come from.",
        [[`import math
from collections import Counter
from datetime import date as Date

print(math.sqrt(16))
print(Counter("banana").most_common(2))
print(Date(2024, 2, 29).isoformat())

if __name__ == "__main__":
    print("run directly")`, `4.0
[('a', 3), ('n', 2)]
2024-02-29
run directly`]]]
    ]],
    ["Lỗi và file", "Errors and files", [
      ["try, except, finally", "try, except, finally",
        "Bắt đúng loại lỗi bạn xử lý được, đừng viết `except:` trống vì nó nuốt mọi lỗi. `else` chạy khi không có lỗi, `finally` luôn chạy. Dùng `raise` để báo lỗi.",
        "Catch only the errors you can handle; a bare `except:` swallows everything. `else` runs when there was no error, and `finally` always runs. Signal errors with `raise`.",
        [[`def parse(text):
    try:
        value = int(text)
    except ValueError as e:
        print("error:", e)
        return None
    else:
        return value
    finally:
        print("done", repr(text))

print(parse("12"))
print(parse("abc"))`, `done '12'
12
error: invalid literal for int() with base 10: 'abc'
done 'abc'
None`]]],
      ["Đọc ghi file với with", "Files and with",
        "`with` tự đóng file kể cả khi có lỗi. Luôn ghi rõ `encoding=\"utf-8\"`, vì trước Python 3.15 mặc định phụ thuộc hệ điều hành và dễ lỗi tiếng Việt trên Windows. `pathlib.Path` xử lý đường dẫn gọn hơn ghép chuỗi.",
        "`with` closes the file even when an error occurs. Always pass `encoding=\"utf-8\"`, because before Python 3.15 the default depended on the operating system. `pathlib.Path` handles paths better than joining strings.",
        [[`from pathlib import Path

path = Path("notes.txt")
with open(path, "w", encoding="utf-8") as f:
    f.write("line 1\\nline 2\\n")

with open(path, encoding="utf-8") as f:
    for line in f:
        print(line.rstrip())

print(path.suffix, path.exists())
path.unlink()`, `line 1
line 2
.txt True`]]],
      ["JSON và CSV", "JSON and CSV",
        "`json.dumps` chuyển object thành chuỗi, `json.loads` làm ngược lại. Đặt `ensure_ascii=False` để giữ nguyên chữ có dấu. File CSV nhỏ dùng module `csv`, lớn hoặc cần tính toán thì dùng pandas.",
        "`json.dumps` turns objects into text and `json.loads` does the reverse. Set `ensure_ascii=False` to keep accented letters. Use the `csv` module for small files and pandas for large ones or calculations.",
        [[`import csv, io, json

text = json.dumps({"city": "Huế", "tags": ["a", "b"]}, ensure_ascii=False)
print(text)
print(json.loads(text)["tags"][1])

for row in csv.DictReader(io.StringIO("name,age\\nAn,20\\nChi,28")):
    print(row["name"], int(row["age"]) + 1)`, `{"city": "Huế", "tags": ["a", "b"]}
b
An 21
Chi 29`]]]
    ]],
    ["Môi trường, test, chạy song song", "Environments, tests, concurrency", [
      ["Virtual environment", "Virtual environments",
        "Mỗi dự án nên có môi trường riêng để phiên bản thư viện không đụng nhau. Cách có sẵn là `venv` kèm `pip`. `uv` làm cả hai việc nhanh hơn và khóa phiên bản trong `uv.lock`.",
        "Give each project its own environment so library versions don't clash. The built-in way is `venv` with `pip`. `uv` does both faster and locks versions in `uv.lock`.",
        [[`python -m venv .venv
.venv\\Scripts\\activate         # Windows
source .venv/bin/activate      # macOS, Linux
pip install requests

uv init demo && cd demo
uv add requests
uv run main.py`, "", "sh"]]],
      ["Test với pytest", "Testing with pytest",
        "pytest tìm các file `test_*.py` và chạy mọi hàm `test_*`. Chỉ cần `assert` thường. `parametrize` chạy một test với nhiều bộ dữ liệu.",
        "pytest finds `test_*.py` files and runs every `test_*` function. Plain `assert` is enough. `parametrize` runs one test over several inputs.",
        [[`import pytest

def slugify(text):
    return "-".join(text.lower().split())

@pytest.mark.parametrize("raw, expected", [
    ("Hello World", "hello-world"),
    ("  a  b ", "a-b"),
])
def test_slugify(raw, expected):
    assert slugify(raw) == expected`, ""]]],
      ["GIL, thread, process", "The GIL, threads, processes",
        "Trong CPython thông thường, GIL chỉ cho một thread chạy bytecode tại một thời điểm. Thread vẫn có ích khi chờ mạng hoặc file, vì GIL được nhả lúc chờ. Việc nặng CPU thì dùng nhiều process. Từ 3.14, bản free-threaded không có GIL được hỗ trợ chính thức nhưng chưa phải mặc định.",
        "In standard CPython the GIL lets only one thread run bytecode at a time. Threads still help when waiting on network or files, since the GIL is released then. For CPU-heavy work use processes. Since 3.14 the free-threaded build without a GIL is officially supported but isn't the default.",
        [[`import time
from concurrent.futures import ThreadPoolExecutor

def fetch(n):
    time.sleep(0.2)
    return n * n

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    print(list(pool.map(fetch, range(5))))
print("under 0.6s:", time.perf_counter() - start < 0.6)`, `[0, 1, 4, 9, 16]
under 0.6s: True`]]],
      ["asyncio", "asyncio",
        "`async def` khai báo coroutine, `await` nhường quyền chạy trong lúc chờ I/O. Một thread phục vụ được hàng nghìn kết nối. Gọi hàm blocking như `time.sleep` bên trong sẽ chặn toàn bộ event loop.",
        "`async def` declares a coroutine, and `await` yields control while waiting on I/O. One thread can serve thousands of connections. Calling something blocking such as `time.sleep` inside stalls the whole event loop.",
        [[`import asyncio

async def job(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    print(await asyncio.gather(job("a", 0.2), job("b", 0.1)))

asyncio.run(main())`, `['a', 'b']`]]]
    ]],
    ["NumPy", "NumPy", [
      ["Mảng, shape, dtype", "Arrays, shape, dtype",
        "`ndarray` lưu các phần tử cùng kiểu trong một vùng nhớ, phép tính chạy bằng C nên nhanh hơn list nhiều lần. `shape` là kích thước từng chiều, `dtype` là kiểu phần tử.",
        "An `ndarray` stores items of one type in a single block of memory, and its operations run in C, many times faster than lists. `shape` is the size of each dimension and `dtype` is the item type.",
        [[`import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.shape, a.ndim, a.size)
print(np.zeros((2, 2)))
print(np.arange(0, 1, 0.25), np.linspace(0, 1, 3))
print(np.array([1, 2], dtype=np.float32).dtype)`, `(2, 3) 2 6
[[0. 0.]
 [0. 0.]]
[0.   0.25 0.5  0.75] [0.  0.5 1. ]
float32`]]],
      ["Vectorize và broadcasting", "Vectorisation and broadcasting",
        "Tính trên cả mảng thay vì viết `for`. Khi hai mảng khác shape, NumPy so từ chiều cuối: hai chiều hợp nhau nếu bằng nhau hoặc một bên bằng 1, và bên bằng 1 được kéo giãn ra.",
        "Compute on whole arrays instead of writing `for`. When shapes differ, NumPy compares from the last dimension: two sizes fit if they are equal or one is 1, and the 1 is stretched.",
        [[`import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m * 10)
print(m + np.array([100, 200, 300]))
print(m + np.array([[1], [2]]))`, `[[10 20 30]
 [40 50 60]]
[[101 202 303]
 [104 205 306]]
[[2 3 4]
 [6 7 8]]`]]],
      ["Chọn phần tử và axis", "Indexing and axes",
        "Lọc bằng mảng boolean. `axis=0` gộp theo chiều dọc (ra một giá trị mỗi cột), `axis=1` gộp theo chiều ngang (mỗi hàng). Slice là view: sửa view sẽ sửa cả mảng gốc.",
        "Filter with a boolean array. `axis=0` collapses the rows (one value per column) and `axis=1` collapses the columns (one per row). A slice is a view: changing it changes the original.",
        [[`import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m[1, 2], m[:, 0], m[m > 2])
print(m.sum(), m.sum(axis=0), m.sum(axis=1))
print(m.reshape(3, 2).tolist(), m.T.shape)

view = m[0]
view[0] = 99
print(m)`, `6 [1 4] [3 4 5 6]
21 [5 7 9] [ 6 15]
[[1, 2], [3, 4], [5, 6]] (3, 2)
[[99  2  3]
 [ 4  5  6]]`]]],
      ["Đại số tuyến tính", "Linear algebra",
        "`@` là nhân ma trận, `*` là nhân từng phần tử. Dùng `default_rng(seed)` để số ngẫu nhiên tái lập được.",
        "`@` is matrix multiplication and `*` is element by element. Use `default_rng(seed)` for reproducible random numbers.",
        [[`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([3.0, 5.0])
print(A @ b)
print(np.linalg.solve(A, b))

rng = np.random.default_rng(0)
x = rng.normal(size=10_000)
print(x.shape, abs(x.mean()) < 0.05)`, `[11. 18.]
[0.8 1.4]
(10000,) True`]]]
    ]],
    ["pandas", "pandas", [
      ["DataFrame và Series", "DataFrame and Series",
        "`DataFrame` là bảng có tên cột và index, mỗi cột là một `Series`. Đọc dữ liệu bằng `read_csv`, `read_excel`, `read_parquet`, `read_sql`. Việc đầu tiên nên làm là xem `head()`, `info()`, `describe()`.",
        "A `DataFrame` is a table with named columns and an index, and each column is a `Series`. Load data with `read_csv`, `read_excel`, `read_parquet` or `read_sql`. Start by looking at `head()`, `info()` and `describe()`.",
        [[`import io
import pandas as pd

csv = io.StringIO("name,city,score\\nAn,Hue,8\\nBinh,Hanoi,9\\nChi,Hue,7\\nDung,Hanoi,")
df = pd.read_csv(csv)
print(df)
print(df.shape, df["score"].mean())`, `   name   city  score
0    An    Hue    8.0
1  Binh  Hanoi    9.0
2   Chi    Hue    7.0
3  Dung  Hanoi    NaN
(4, 3) 8.0`]]],
      ["Chọn, lọc, thêm cột", "Selecting, filtering, adding columns",
        "`loc` chọn theo nhãn, `iloc` chọn theo vị trí. Nối điều kiện bằng `&`, `|` và phải có ngoặc quanh từng điều kiện. Gán giá trị bằng một lần `loc`, đừng viết `df[...][...] = x` vì không sửa được bảng gốc.",
        "`loc` selects by label and `iloc` by position. Combine conditions with `&` and `|`, with parentheses around each. Assign through a single `loc`; `df[...][...] = x` doesn't change the original table.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "Binh", "Chi"], "city": ["Hue", "Hanoi", "Hue"], "score": [8, 9, 7]})
print(df[(df["city"] == "Hue") & (df["score"] > 7)])

df.loc[df["name"] == "Chi", "score"] = 10
df["passed"] = df["score"] >= 9
print(df.sort_values("score", ascending=False))
print(df.iloc[0]["name"])`, `  name city  score
0   An  Hue      8
   name   city  score  passed
2   Chi    Hue     10    True
1  Binh  Hanoi      9    True
0    An    Hue      8   False
An`]]],
      ["Dữ liệu thiếu", "Missing data",
        "Ô trống thành `NaN`. Đếm bằng `isna().sum()`, rồi chọn bỏ dòng (`dropna`) hoặc điền (`fillna`). Quyết định này ảnh hưởng tới kết quả, nên ghi lại lý do.",
        "Empty cells become `NaN`. Count them with `isna().sum()`, then drop rows (`dropna`) or fill them (`fillna`). The choice affects results, so note why you made it.",
        [[`import pandas as pd

df = pd.DataFrame({"a": [1, None, 3], "b": ["x", "y", None]})
print(df.isna().sum())
print(df.dropna())
print(df["a"].fillna(df["a"].mean()).tolist())`, `a    1
b    1
dtype: int64
     a  b
0  1.0  x
[1.0, 2.0, 3.0]`]]],
      ["groupby và merge", "groupby and merge",
        "`groupby` chia bảng theo nhóm, tính từng nhóm rồi gộp lại, giống `GROUP BY` trong SQL. `merge` ghép hai bảng theo khóa, giống `JOIN`.",
        "`groupby` splits a table into groups, computes each and combines them, like SQL's `GROUP BY`. `merge` joins two tables on a key, like `JOIN`.",
        [[`import pandas as pd

orders = pd.DataFrame({"user": [1, 1, 2, 3], "total": [50, 70, 20, 90]})
users = pd.DataFrame({"user": [1, 2], "name": ["An", "Binh"]})

print(orders.groupby("user")["total"].agg(["sum", "count"]))
print(orders.merge(users, on="user", how="left"))`, `      sum  count
user            
1     120      2
2      20      1
3      90      1
   user  total  name
0     1     50    An
1     1     70    An
2     2     20  Binh
3     3     90   NaN`]]],
      ["Vẽ biểu đồ", "Plotting",
        "matplotlib là thư viện vẽ nền tảng, seaborn thêm biểu đồ thống kê đẹp sẵn, còn Plotly cho biểu đồ tương tác. Luôn đặt tên trục kèm đơn vị.",
        "matplotlib is the base plotting library, seaborn adds good-looking statistical charts, and Plotly makes interactive ones. Always label axes with units.",
        [[`import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3, 4], [30, 45, 41, 60], marker="o")
ax.set_xlabel("week")
ax.set_ylabel("orders")
fig.savefig("orders.png", dpi=150)`, ""]]]
    ]],
    ["AI với Python", "AI with Python", [
      ["Các lớp chồng lên nhau thế nào", "How the layers stack",
        "Code Python của bạn gọi framework (PyTorch, JAX, TensorFlow). Framework gọi cuDNN cho các phép như convolution, và gọi CUDA để chạy code trên GPU NVIDIA, bên dưới là driver. TensorRT nằm riêng ở khâu chạy model: nhận model đã train rồi biên dịch lại cho nhanh. Hugging Face ở lớp trên cùng, cung cấp model và dữ liệu có sẵn.",
        "Your Python code calls a framework (PyTorch, JAX, TensorFlow). The framework calls cuDNN for operations such as convolution and CUDA to run code on NVIDIA GPUs, with the driver underneath. TensorRT sits apart in the serving step: it takes a trained model and recompiles it for speed. Hugging Face is the top layer, supplying ready models and data.",
        [[`Hugging Face      models, datasets, tokenizers
PyTorch / JAX     tensors, autograd, layers
cuDNN             convolution, attention, normalization
CUDA              compiler, runtime, GPU memory
NVIDIA driver     talks to the GPU`, ""]]],
      ["Machine learning với scikit-learn", "Machine learning with scikit-learn",
        "Chia dữ liệu thành phần train và phần test, train trên phần đầu, chấm điểm trên phần sau. Đặt bước chuẩn hóa trong pipeline để thông tin của tập test không lọt vào lúc train.",
        "Split data into train and test, fit on the first and score on the second. Keep scaling inside the pipeline so information from the test set doesn't leak into training.",
        [[`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)
model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`, ""]]],
      ["PyTorch: tensor và autograd", "PyTorch: tensors and autograd",
        "Tensor giống mảng NumPy nhưng chạy được trên GPU và tự tính đạo hàm. Đặt `requires_grad=True`, tính ra kết quả, gọi `backward()` rồi đọc đạo hàm ở `.grad`.",
        "A tensor is like a NumPy array that can live on a GPU and compute derivatives. Set `requires_grad=True`, compute a result, call `backward()` and read the derivative from `.grad`.",
        [[`import torch

x = torch.tensor(3.0, requires_grad=True)
y = x ** 2 + 2 * x
y.backward()
print(y.item(), x.grad.item())

device = "cuda" if torch.cuda.is_available() else "cpu"
a = torch.ones(2, 3, device=device)
print((a @ a.T).cpu())`, `15.0 8.0
tensor([[3., 3.],
        [3., 3.]])`]]],
      ["PyTorch: vòng lặp train", "PyTorch: the training loop",
        "Mọi vòng lặp train đều có năm bước: tính dự đoán, tính loss, xóa gradient cũ, `backward`, `step`. Quên `zero_grad` thì gradient cộng dồn qua các vòng.",
        "Every training loop has five steps: predict, compute the loss, clear old gradients, `backward` and `step`. Without `zero_grad`, gradients add up across rounds.",
        [[`import torch
from torch import nn

torch.manual_seed(0)
x = torch.linspace(-1, 1, 100).unsqueeze(1)
y = 3 * x + 1

model = nn.Linear(1, 1)
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.MSELoss()

for epoch in range(300):
    loss = loss_fn(model(x), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

print(round(model.weight.item(), 2), round(model.bias.item(), 2))`, `3.0 1.0`]]],
      ["Keras", "Keras",
        "Keras cho phép ghép các lớp rồi gọi `compile`, `fit`, không phải tự viết vòng lặp. Từ bản 3, cùng một code chạy được trên TensorFlow, JAX hoặc PyTorch, chọn bằng biến môi trường `KERAS_BACKEND`.",
        "Keras lets you stack layers and call `compile` and `fit` without writing the loop. Since version 3 the same code runs on TensorFlow, JAX or PyTorch, chosen with the `KERAS_BACKEND` environment variable.",
        [[`import os
os.environ["KERAS_BACKEND"] = "torch"
import keras

(x, y), test = keras.datasets.mnist.load_data()
model = keras.Sequential([
    keras.layers.Rescaling(1 / 255),
    keras.layers.Flatten(),
    keras.layers.Dense(128, activation="relu"),
    keras.layers.Dense(10, activation="softmax"),
])
model.compile("adam", "sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(x, y, epochs=3, validation_data=test)`, ""]]],
      ["JAX", "JAX",
        "JAX có API giống NumPy cộng thêm các phép biến đổi hàm: `grad` tính đạo hàm, `jit` biên dịch bằng XLA, `vmap` chạy theo batch. Hàm phải thuần, không sửa dữ liệu bên ngoài, và mảng không sửa tại chỗ được.",
        "JAX offers a NumPy-like API plus function transformations: `grad` differentiates, `jit` compiles through XLA and `vmap` runs over batches. Functions must be pure, with no outside changes, and arrays can't be modified in place.",
        [[`import jax
import jax.numpy as jnp

def loss(w, x, y):
    return jnp.mean((x * w - y) ** 2)

step = jax.jit(jax.grad(loss))
x = jnp.array([1.0, 2.0, 3.0])
w = 0.0
for _ in range(100):
    w -= 0.1 * step(w, x, 2 * x)
print(w)`, ""]]],
      ["Dùng model có sẵn từ Hugging Face", "Ready models from Hugging Face",
        "`pipeline` tải model, tokenizer và chạy luôn trong vài dòng. Lần đầu sẽ tải file về cache nên cần mạng và dung lượng đĩa. Đọc model card để biết giấy phép và giới hạn trước khi dùng cho sản phẩm.",
        "`pipeline` downloads a model and tokenizer and runs them in a few lines. The first run downloads files to a cache, so you need a network and disk space. Read the model card for the licence and limits before using it in a product.",
        [[`from transformers import pipeline

classify = pipeline(
    "sentiment-analysis",
    model="distilbert/distilbert-base-uncased-finetuned-sst-2-english",
)
print(classify("This map is lovely"))`, ""]]],
      ["Kiểm tra GPU", "Checking the GPU",
        "`nvidia-smi` hiện driver và bản CUDA cao nhất mà driver hỗ trợ, không phải bản đang cài. Gói PyTorch cài bằng pip đã kèm sẵn thư viện CUDA và cuDNN, nên thường chỉ cần driver đủ mới. Hết bộ nhớ GPU thì giảm batch size trước.",
        "`nvidia-smi` shows the driver and the highest CUDA version it supports, not the installed one. PyTorch wheels from pip bundle the CUDA and cuDNN libraries, so a recent driver is usually enough. When GPU memory runs out, lower the batch size first.",
        [[`import torch

print(torch.cuda.is_available())
print(torch.version.cuda, torch.backends.cudnn.version())
print(torch.cuda.get_device_name(0))
print(torch.cuda.memory_allocated() / 1e6, "MB")`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["except quá rộng", "Catching too much",
        "AI hay bọc `try/except Exception` cho \"an toàn\". Ở đây `pirce` viết sai, nhưng lỗi bị nuốt nên chương trình vẫn chạy và trả về 0. Khi đọc code, tìm mọi `except` không ghi log hoặc trả về giá trị mặc định, rồi hỏi: lỗi nào thật sự được mong đợi ở đây?",
        "AI often wraps code in `try/except Exception` to be \"safe\". Here `pirce` is a typo, but the error is swallowed, so the program carries on and returns 0. When reading, find every `except` that logs nothing or returns a default and ask which error is really expected.",
        [[`def total(cart):
    try:
        return sum(item["pirce"] for item in cart)
    except Exception:
        return 0

print(total([{"price": 50}, {"price": 20}]))`, `0`]]],
      ["Quên encoding trên Windows", "Forgetting the encoding on Windows",
        "`open()` không ghi `encoding` thì dùng bảng mã của máy. Code chạy tốt trên Linux của AI nhưng lỗi trên Windows ngay khi gặp chữ Nhật hay chữ Việt. Luôn ghi `encoding=\"utf-8\"`.",
        "Without `encoding`, `open()` uses the machine's code page. The code works on Linux and fails on Windows as soon as it meets Japanese or accented text. Always pass `encoding=\"utf-8\"`.",
        [[`import os, tempfile
path = os.path.join(tempfile.mkdtemp(), "note.txt")
try:
    open(path, "w").write("東京")
except UnicodeEncodeError as e:
    print("failed:", e.encoding)

with open(path, "w", encoding="utf-8") as f:
    f.write("東京")
print(os.path.getsize(path), "bytes")`, `6 bytes`]]],
      ["Ghép chuỗi vào SQL", "Building SQL from strings",
        "Thấy f-string nằm trong câu SQL là phải dừng lại. Người dùng gõ một chuỗi đặc biệt là đọc được cả bảng. Dấu `?` tách dữ liệu khỏi câu lệnh.",
        "Stop whenever you see an f-string inside SQL. One crafted input reads the whole table. The `?` placeholder keeps data apart from the statement.",
        [[`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE users(name, secret); INSERT INTO users VALUES('an','A1'),('binh','B2');")

name = "x' OR '1'='1"
print(db.execute(f"SELECT * FROM users WHERE name = '{name}'").fetchall())
print(db.execute("SELECT * FROM users WHERE name = ?", (name,)).fetchall())`, `[('an', 'A1'), ('binh', 'B2')]
[]`]]]
    ]]
  ],
  javascript: [
    ["Cú pháp, biến, kiểu dữ liệu", "Syntax, variables, types", [
      ["Chạy JavaScript ở đâu", "Where JavaScript runs",
        "Trong trình duyệt, code nằm ở thẻ `script` hoặc file `.js`; mở DevTools (F12) để gõ thử ở tab Console. Ngoài trình duyệt, Node.js, Bun hoặc Deno chạy file bằng `node app.js`. Cùng một ngôn ngữ nhưng mỗi nơi cho API khác nhau: trình duyệt có `document`, Node.js có hệ thống file.",
        "In the browser, code lives in a `script` tag or a `.js` file; open DevTools (F12) and try things in the Console tab. Outside it, Node.js, Bun or Deno run a file with `node app.js`. The language is the same but each place offers different APIs: browsers have `document`, Node.js has the file system.",
        [[`const name = "map";
console.log("hello", name);
console.log(typeof document, typeof globalThis);`, `hello map
undefined object`]]],
      ["let, const và var", "let, const and var",
        "Mặc định dùng `const`, chỉ dùng `let` khi cần gán lại. `const` khóa cái tên chứ không khóa nội dung, nên vẫn sửa được object bên trong. Tránh `var` vì nó có phạm vi cả hàm, không theo khối `{}`.",
        "Use `const` by default and `let` only when you reassign. `const` locks the name, not the contents, so an object inside can still change. Avoid `var`: it is scoped to the whole function rather than the `{}` block.",
        [[`const user = { age: 20 };
user.age = 21;
console.log(user);

let count = 0;
count += 1;

if (true) {
  var leaked = "still here";
  let inside = "gone";
}
console.log(count, leaked, typeof inside);`, `{ age: 21 }
1 still here undefined`]]],
      ["Các kiểu dữ liệu", "Data types",
        "Có 7 kiểu nguyên thủy: `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`. Còn lại là object, kể cả mảng và hàm. `typeof null` trả về `\"object\"` là lỗi từ bản đầu tiên, giữ lại để không làm hỏng web cũ.",
        "There are 7 primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Everything else is an object, including arrays and functions. `typeof null` giving `\"object\"` is a bug from the first version, kept so old sites don't break.",
        [[`console.log(typeof "a", typeof 1, typeof 1n, typeof true);
console.log(typeof undefined, typeof null, typeof [], typeof (() => 1));
console.log(Array.isArray([]));`, `string number bigint boolean
undefined object object function
true`]]],
      ["Số", "Numbers",
        "`number` luôn là số thực 64 bit, không tách riêng số nguyên. Số nguyên chỉ chính xác tới 2^53 - 1, lớn hơn thì dùng `bigint`. Phép tính vô nghĩa cho ra `NaN`, và `NaN` không bằng chính nó nên phải kiểm tra bằng `Number.isNaN`.",
        "`number` is always a 64-bit float, with no separate integer type. Integers are exact only up to 2^53 - 1; beyond that use `bigint`. Meaningless maths gives `NaN`, which isn't equal to itself, so check with `Number.isNaN`.",
        [[`console.log(0.1 + 0.2, (0.1 + 0.2).toFixed(2));
console.log(7 / 2, Math.trunc(7 / 2), 7 % 2, 2 ** 10);
console.log(Number.MAX_SAFE_INTEGER, 2n ** 64n);
console.log(Number("42"), Number("4x"), parseInt("4x", 10));
console.log(NaN === NaN, Number.isNaN(NaN));`, `0.30000000000000004 0.30
3.5 3 1 1024
9007199254740991 18446744073709551616n
42 NaN 4
false true`]]],
      ["Chuỗi và template literal", "Strings and template literals",
        "Chuỗi không sửa được tại chỗ. Dấu huyền cho phép xuống dòng và chèn biểu thức bằng `${...}`. Định dạng số, tiền, ngày theo ngôn ngữ thì dùng `Intl`.",
        "Strings are immutable. Backticks allow line breaks and embed expressions with `${...}`. For locale-aware numbers, money and dates use `Intl`.",
        [[`const item = "Map", price = 1234.5;
console.log(\`\${item}: \${price * 2}\`);
console.log("a,b,c".split(","), "  hi ".trim().toUpperCase());
console.log("station".slice(0, 3), "station".at(-1), "station".includes("tio"));
console.log("a-b-a".replaceAll("a", "x"), "7".padStart(3, "0"));
console.log(new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price));`, `Map: 2469
[ 'a', 'b', 'c' ] HI
sta n true
x-b-x 007
$1,234.50`]]],
      ["So sánh: === và ==", "Comparison: === and ==",
        "Luôn dùng `===`, vì `==` tự ép kiểu theo những luật khó nhớ. Object và mảng so sánh theo tham chiếu, nên hai object giống hệt nhau vẫn khác nhau.",
        "Always use `===`, because `==` converts types by rules nobody remembers. Objects and arrays compare by reference, so two identical objects are still different.",
        [[`console.log(1 == "1", 1 === "1");
console.log(0 == "", null == undefined, null === undefined);
console.log({ a: 1 } === { a: 1 });
const x = [1];
const y = x;
console.log(x === y);`, `true false
true true false
false
true`]]],
      ["null, undefined, ?. và ??", "null, undefined, ?. and ??",
        "`undefined` là chưa có giá trị, `null` là cố ý để trống. `?.` dừng lại và trả về `undefined` khi phía trước trống. `??` chỉ lấy giá trị thay thế khi gặp `null` hoặc `undefined`, còn `||` thay cả `0` và chuỗi rỗng.",
        "`undefined` means no value yet and `null` means empty on purpose. `?.` stops and gives `undefined` when what comes before is empty. `??` falls back only on `null` or `undefined`, while `||` also replaces `0` and the empty string.",
        [[`const user = { name: "An", points: 0 };
console.log(user.address?.city, user.save?.());
console.log(user.points || 10, user.points ?? 10);

user.role ??= "guest";
console.log(user);`, `undefined undefined
10 0
{ name: 'An', points: 0, role: 'guest' }`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if, else và truthy", "if, else and truthiness",
        "Các giá trị được coi là sai: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`. Mọi thứ khác đều đúng, kể cả mảng rỗng và object rỗng.",
        "These count as false: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN`. Everything else is true, including empty arrays and objects.",
        [[`const score = 72;
if (score >= 80) {
  console.log("A");
} else if (score >= 65) {
  console.log("B");
} else {
  console.log("C");
}

const label = score >= 50 ? "pass" : "fail";
console.log(label, Boolean([]), Boolean(""), Boolean("0"));`, `B
pass true false true`]]],
      ["switch", "switch",
        "So sánh bằng `===`. Thiếu `break` thì chạy tiếp xuống nhánh dưới, nên trong hàm hãy dùng `return`. Khi chỉ cần tra giá trị theo khóa, một object gọn hơn `switch`.",
        "Compares with `===`. Without `break` it falls through to the next case, so inside functions use `return`. When you only look up a value by key, an object is shorter than `switch`.",
        [[`function price(size) {
  switch (size) {
    case "S":
    case "M":
      return 10;
    case "L":
      return 15;
    default:
      return 0;
  }
}
console.log(price("M"), price("L"), price("?"));

const prices = { S: 10, M: 10, L: 15 };
console.log(prices["L"] ?? 0);`, `10 15 0
15`]]],
      ["for cổ điển", "The classic for loop",
        "Ba phần: khởi tạo, điều kiện, bước nhảy. Dùng khi cần kiểm soát chỉ số, ví dụ đi lùi hoặc nhảy hai bước.",
        "Three parts: start, condition, step. Use it when you need control over the index, such as going backwards or in twos.",
        [[`for (let i = 0; i < 3; i++) console.log("i =", i);

let out = "";
for (let i = 10; i > 0; i -= 3) out += i + " ";
console.log(out);`, `i = 0
i = 1
i = 2
10 7 4 1`]]],
      ["for...of và for...in", "for...of and for...in",
        "`for...of` lấy từng giá trị của mảng, chuỗi, `Map`, `Set`. `for...in` lấy tên thuộc tính dạng chuỗi, đừng dùng cho mảng. Với object, cách rõ ràng nhất là `Object.entries`.",
        "`for...of` yields the values of arrays, strings, `Map` and `Set`. `for...in` yields property names as strings; don't use it on arrays. For objects, `Object.entries` is the clearest.",
        [[`const names = ["An", "Binh"];
for (const name of names) console.log(name);
for (const [i, name] of names.entries()) console.log(i, name);

const stock = { apple: 3, pear: 0 };
for (const [key, value] of Object.entries(stock)) console.log(key, value);`, `An
Binh
0 An
1 Binh
apple 3
pear 0`]]],
      ["while, break, continue", "while, break, continue",
        "`while` hợp khi chưa biết trước số lần lặp. `break` thoát vòng lặp, `continue` sang lượt kế tiếp. `forEach` không dừng giữa chừng được, cần dừng thì dùng `for...of`.",
        "`while` suits an unknown number of rounds. `break` leaves the loop and `continue` goes to the next round. `forEach` can't stop early; use `for...of` if you need to.",
        [[`let n = 27, steps = 0;
while (n !== 1) {
  n = n % 2 === 0 ? n / 2 : 3 * n + 1;
  steps++;
}
console.log("steps:", steps);

for (const v of [1, 2, 3, 4, 5]) {
  if (v % 2 === 0) continue;
  if (v > 4) break;
  console.log(v);
}`, `steps: 111
1
3`]]]
    ]],
    ["Mảng và object", "Arrays and objects", [
      ["Mảng cơ bản", "Array basics",
        "`push` và `pop` ở cuối mảng thì nhanh, `unshift` và `shift` ở đầu mảng phải dời mọi phần tử. `slice` trả về bản sao, `splice` sửa ngay mảng gốc, hai tên này rất dễ nhầm.",
        "`push` and `pop` at the end are fast, while `unshift` and `shift` at the front move every item. `slice` returns a copy and `splice` edits the original, and the names are easy to mix up.",
        [[`const a = [1, 2, 3];
a.push(4);
a.unshift(0);
console.log(a, a.length, a.at(-1));

console.log(a.slice(1, 3), a);
console.log(a.splice(1, 2), a);
console.log(a.includes(4), a.indexOf(99));`, `[ 0, 1, 2, 3, 4 ] 5 4
[ 1, 2 ] [ 0, 1, 2, 3, 4 ]
[ 1, 2 ] [ 0, 3, 4 ]
true -1`]]],
      ["map, filter, reduce", "map, filter, reduce",
        "`map` biến đổi từng phần tử, `filter` giữ phần tử thỏa điều kiện, `reduce` gộp về một giá trị. Cả ba không sửa mảng gốc. Tìm phần tử thì có `find`, kiểm tra thì có `some` và `every`.",
        "`map` transforms each item, `filter` keeps those that match and `reduce` combines them into one value. None changes the original. Use `find` to look one up, and `some` and `every` to check.",
        [[`const cart = [
  { name: "pen", price: 2, qty: 3 },
  { name: "book", price: 10, qty: 1 },
  { name: "bag", price: 30, qty: 0 },
];
const bought = cart.filter((i) => i.qty > 0);
console.log(bought.map((i) => i.name));
console.log(bought.reduce((sum, i) => sum + i.price * i.qty, 0));
console.log(cart.find((i) => i.price > 5).name, cart.every((i) => i.qty > 0));`, `[ 'pen', 'book' ]
16
book false`]]],
      ["Bẫy khi sort", "The sort trap",
        "`sort()` không có hàm so sánh sẽ so theo chuỗi, nên `10` đứng trước `9`. Nó còn sửa luôn mảng gốc; muốn mảng mới thì dùng `toSorted`. Chuỗi có dấu thì so bằng `localeCompare`.",
        "`sort()` without a comparator compares as strings, so `10` comes before `9`. It also changes the original; use `toSorted` for a new array. Compare accented text with `localeCompare`.",
        [[`const nums = [10, 9, 1];
console.log(nums.toSorted());
console.log(nums.toSorted((a, b) => a - b), nums);

const people = [{ n: "An", age: 30 }, { n: "Binh", age: 25 }];
console.log(people.toSorted((a, b) => a.age - b.age).map((p) => p.n));`, `[ 1, 10, 9 ]
[ 1, 9, 10 ] [ 10, 9, 1 ]
[ 'Binh', 'An' ]`]]],
      ["Object", "Objects",
        "Tập hợp cặp khóa, giá trị. Truy cập bằng dấu chấm, hoặc ngoặc vuông khi khóa nằm trong biến. `Object.keys`, `Object.values`, `Object.entries` chuyển sang mảng để dùng với `map`, `filter`.",
        "A set of key and value pairs. Access with a dot, or square brackets when the key is in a variable. `Object.keys`, `Object.values` and `Object.entries` turn it into arrays for `map` and `filter`.",
        [[`const key = "color";
const car = { brand: "Kia", [key]: "red", start() { return \`\${this.brand} on\`; } };
car.year = 2020;
delete car.color;
console.log(car.start(), car["year"], "color" in car);

const doubled = Object.fromEntries(Object.entries({ a: 1, b: 2 }).map(([k, v]) => [k, v * 2]));
console.log(doubled);`, `Kia on 2020 false
{ a: 2, b: 4 }`]]],
      ["Destructuring và spread", "Destructuring and spread",
        "Destructuring lấy giá trị ra biến, đặt được tên mới và giá trị mặc định. `...` bung mảng hoặc object ra, hay dùng để tạo bản sao có sửa vài chỗ thay vì sửa bản gốc.",
        "Destructuring pulls values into variables, with renaming and defaults. `...` spreads an array or object, often to make a changed copy instead of editing the original.",
        [[`const { name, city: town = "n/a", ...rest } = { name: "An", age: 20, job: "dev" };
console.log(name, town, rest);

const [first, , third] = [1, 2, 3];
console.log(first, third);

const base = { theme: "dark", size: 12 };
console.log({ ...base, size: 14 }, [...[1, 2], 3], Math.max(...[4, 9, 2]));`, `An n/a { age: 20, job: 'dev' }
1 3
{ theme: 'dark', size: 14 } [ 1, 2, 3 ] 9`]]],
      ["Map và Set", "Map and Set",
        "`Set` giữ các giá trị không trùng. `Map` giống object nhưng khóa là kiểu gì cũng được, có `size` và hợp với việc thêm xóa liên tục. Object vẫn tiện hơn cho dữ liệu có cấu trúc cố định và JSON.",
        "`Set` holds unique values. `Map` is like an object but takes any key type, has `size` and suits frequent adds and deletes. Objects remain handier for fixed shapes and JSON.",
        [[`console.log([...new Set([1, 1, 2, 3, 3])]);

const votes = new Map();
for (const v of ["a", "b", "a"]) votes.set(v, (votes.get(v) ?? 0) + 1);
console.log(votes, votes.size, votes.has("c"));

console.log(Object.groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even")));`, `[ 1, 2, 3 ]
Map(2) { 'a' => 2, 'b' => 1 } 2 false
[Object: null prototype] { odd: [ 1, 3 ], even: [ 2, 4 ] }`]]],
      ["Sao chép nông và sâu", "Shallow and deep copies",
        "Gán biến chỉ chép tham chiếu. `...` chép lớp ngoài, phần lồng bên trong vẫn dùng chung. Chép sâu thì dùng `structuredClone`.",
        "Assignment copies only the reference. `...` copies the outer layer and nested parts stay shared. For a deep copy use `structuredClone`.",
        [[`const a = { n: 1, tags: ["x"] };
const same = a;
const shallow = { ...a };
const deep = structuredClone(a);

a.n = 2;
a.tags.push("y");
console.log(same);
console.log(shallow);
console.log(deep);`, `{ n: 2, tags: [ 'x', 'y' ] }
{ n: 1, tags: [ 'x', 'y' ] }
{ n: 1, tags: [ 'x' ] }`]]]
    ]],
    ["Hàm", "Functions", [
      ["Khai báo hàm và arrow function", "Declarations and arrow functions",
        "Hàm khai báo bằng `function` gọi được trước dòng định nghĩa. Arrow function ngắn gọn, một biểu thức thì tự trả về. Trả về object trong arrow phải bọc ngoặc tròn.",
        "Functions declared with `function` can be called before their definition. Arrow functions are short, and a single expression returns itself. Returning an object from an arrow needs parentheses.",
        [[`console.log(area(2, 3));
function area(w, h) {
  return w * h;
}

const square = (x) => x * x;
const point = (x, y) => ({ x, y });
console.log(square(5), point(1, 2));`, `6
25 { x: 1, y: 2 }`]]],
      ["Tham số mặc định và rest", "Default and rest parameters",
        "Giá trị mặc định dùng khi tham số là `undefined`, và được tính lại mỗi lần gọi nên không có bẫy như Python. `...` gom phần còn lại thành mảng. Nhiều tùy chọn thì nhận một object rồi destructuring.",
        "Defaults apply when the argument is `undefined` and are evaluated on every call, so there is no Python-style trap. `...` gathers the rest into an array. For many options take one object and destructure it.",
        [[`function add(item, box = []) {
  box.push(item);
  return box;
}
console.log(add(1), add(2));

const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3));

function open({ url, retries = 3 } = {}) {
  return \`\${url} x\${retries}\`;
}
console.log(open({ url: "/api" }));`, `[ 1 ] [ 2 ]
6
/api x3`]]],
      ["Closure", "Closures",
        "Hàm nhớ các biến ở nơi nó được tạo, kể cả khi hàm bên ngoài đã chạy xong. Closure dùng để giữ trạng thái riêng và là cơ chế phía sau hook của React.",
        "A function remembers the variables where it was created, even after the outer function has finished. Closures keep private state and are the mechanism behind React hooks.",
        [[`function counter() {
  let n = 0;
  return () => ++n;
}
const a = counter();
const b = counter();
console.log(a(), a(), b());`, `1 2 1`]]],
      ["this", "this",
        "`this` phụ thuộc vào cách gọi hàm, không phải nơi viết hàm. Tách phương thức ra khỏi object thì mất `this`. Arrow function không có `this` riêng mà lấy của bên ngoài, nên hợp làm callback.",
        "`this` depends on how a function is called, not where it is written. Detach a method from its object and `this` is lost. Arrow functions have no `this` of their own and use the outer one, which suits callbacks.",
        [[`const player = {
  name: "An",
  hello() { return \`hi \${this?.name}\`; },
  later() { return [1, 2].map((n) => \`\${this.name}\${n}\`); },
};
console.log(player.hello(), player.later());

const loose = player.hello;
console.log(loose());
console.log(loose.bind(player)());`, `hi An [ 'An1', 'An2' ]
hi undefined
hi An`]]],
      ["Hàm nhận và trả về hàm", "Functions that take or return functions",
        "Hàm là giá trị nên truyền đi được. `debounce` là ví dụ hay gặp: chờ người dùng ngừng gõ rồi mới gọi API.",
        "Functions are values and can be passed around. `debounce` is a common example: wait until the user stops typing before calling an API.",
        [[`function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
const search = debounce((q) => console.log("search:", q), 50);
search("t");
search("to");
search("tokyo");`, `search: tokyo`]]],
      ["Generator", "Generators",
        "`function*` trả về từng giá trị qua `yield` và tạm dừng giữa các lần. Hợp với dãy vô hạn hoặc dữ liệu đọc dần. Object có `Symbol.iterator` thì dùng được với `for...of` và `...`.",
        "`function*` hands out values with `yield` and pauses in between. Good for infinite sequences or data read bit by bit. Objects with `Symbol.iterator` work with `for...of` and `...`.",
        [[`function* ids(prefix) {
  let n = 1;
  while (true) yield \`\${prefix}-\${n++}\`;
}
const next = ids("N");
console.log(next.next().value, next.next().value);
console.log(ids("T").take(3).toArray());`, `N-1 N-2
[ 'T-1', 'T-2', 'T-3' ]`]]]
    ]],
    ["Class và module", "Classes and modules", [
      ["Class", "Classes",
        "`constructor` chạy khi gọi `new`. Trường bắt đầu bằng `#` là private thật, bên ngoài không đọc được. `get` cho phép đọc như thuộc tính, `static` thuộc về class chứ không thuộc từng object.",
        "`constructor` runs on `new`. Fields starting with `#` are truly private and unreadable from outside. `get` reads like a property, and `static` belongs to the class rather than each object.",
        [[`class Account {
  static bank = "JR Bank";
  #balance = 0;

  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount <= 0) throw new RangeError("amount must be positive");
    this.#balance += amount;
    return this;
  }
  get balance() {
    return this.#balance;
  }
}
const acc = new Account("An").deposit(50).deposit(20);
console.log(acc.owner, acc.balance, Account.bank);`, `An 70 JR Bank`]]],
      ["Kế thừa và prototype", "Inheritance and prototypes",
        "`extends` và `super` nhìn giống Java, nhưng bên dưới JavaScript dùng prototype: khi không thấy thuộc tính ở object, nó tìm tiếp ở object phía trên trong chuỗi prototype.",
        "`extends` and `super` look like Java, but underneath JavaScript uses prototypes: if a property isn't on an object, lookup continues up the prototype chain.",
        [[`class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name}: ...\`; }
}
class Dog extends Animal {
  speak() { return super.speak() + " woof"; }
}
const rex = new Dog("Rex");
console.log(rex.speak(), rex instanceof Animal);
console.log(Object.getPrototypeOf(rex) === Dog.prototype, Object.hasOwn(rex, "speak"));`, `Rex: ... woof true
true false`]]],
      ["Module: import và export", "Modules: import and export",
        "ES module (ESM) là chuẩn hiện nay: mỗi file là một module, có phạm vi riêng và luôn ở strict mode. Code Node.js cũ dùng CommonJS với `require`. Trong Node.js, đặt `\"type\": \"module\"` ở `package.json` để dùng ESM.",
        "ES modules (ESM) are the standard: each file is a module with its own scope and always in strict mode. Older Node.js code uses CommonJS with `require`. In Node.js, set `\"type\": \"module\"` in `package.json` to use ESM.",
        [[`// math.js
export const PI = 3.14159;
export function area(r) { return PI * r ** 2; }
export default area;

// app.js
import area, { PI } from "./math.js";
import * as math from "./math.js";

const { area: lazy } = await import("./math.js");   // load on demand`, ""]]],
      ["Ngày giờ", "Dates and times",
        "`Date` lưu mili giây tính từ 1/1/1970 UTC, tháng đếm từ 0. Lưu và gửi thời gian ở dạng ISO UTC, chỉ đổi múi giờ khi hiển thị. API mới `Temporal` rõ ràng hơn, nhưng kiểm tra trình duyệt hỗ trợ trước khi dùng.",
        "`Date` stores milliseconds since 1 January 1970 UTC, and months count from 0. Store and send times as ISO UTC and convert time zones only for display. The newer `Temporal` API is clearer, but check browser support first.",
        [[`const d = new Date("2026-04-01T02:30:00Z");
console.log(d.toISOString(), d.getTime(), d.getUTCMonth());
console.log(new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tokyo",
}).format(d));`, `2026-04-01T02:30:00.000Z 1775010600000 3
1 Apr 2026, 11:30`]]]
    ]],
    ["Bất đồng bộ", "Asynchronous code", [
      ["Event loop", "The event loop",
        "JavaScript chạy code của bạn trên một thread. Việc chờ (mạng, hẹn giờ) giao cho môi trường, xong thì callback được xếp hàng. Code đồng bộ chạy hết trước, tới microtask (promise), rồi mới tới `setTimeout`. Vòng lặp nặng sẽ làm đứng cả trang.",
        "JavaScript runs your code on one thread. Waiting (network, timers) is handed to the environment, and callbacks queue up when it is done. Synchronous code finishes first, then microtasks (promises), then `setTimeout`. A heavy loop freezes the whole page.",
        [[`console.log("1 sync");
setTimeout(() => console.log("4 timeout"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
console.log("2 sync");`, `1 sync
2 sync
3 microtask
4 timeout`]]],
      ["Promise", "Promises",
        "Promise đại diện cho kết quả sẽ có sau, ở một trong ba trạng thái: pending, fulfilled, rejected. `then` nhận kết quả, `catch` nhận lỗi, `finally` luôn chạy.",
        "A promise stands for a future result, in one of three states: pending, fulfilled or rejected. `then` gets the result, `catch` the error, and `finally` always runs.",
        [[`const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

wait(20, 5)
  .then((n) => n * 2)
  .then((n) => { throw new Error(\`stopped at \${n}\`); })
  .catch((e) => console.log("caught:", e.message))
  .finally(() => console.log("done"));`, `caught: stopped at 10
done`]]],
      ["async và await", "async and await",
        "Cách viết promise trông như code đồng bộ. Hàm `async` luôn trả về promise. Quên `await` là lỗi hay gặp nhất: bạn nhận được promise thay vì giá trị. Bắt lỗi bằng `try/catch`.",
        "A way to write promises that reads like synchronous code. An `async` function always returns a promise. Forgetting `await` is the most common mistake: you get a promise instead of the value. Catch errors with `try/catch`.",
        [[`const wait = (ms, value) => new Promise((r) => setTimeout(r, ms, value));

async function load(id) {
  if (id < 0) throw new Error("bad id");
  return wait(10, \`user \${id}\`);
}

console.log(load(1) instanceof Promise);
console.log(await load(1));
try {
  await load(-1);
} catch (e) {
  console.log("error:", e.message);
}`, `true
user 1
error: bad id`]]],
      ["Chạy song song", "Running in parallel",
        "`await` từng việc trong vòng lặp là chạy lần lượt. Các việc độc lập thì khởi động cùng lúc rồi chờ bằng `Promise.all`, chỉ cần một việc lỗi là lỗi cả. `Promise.allSettled` chờ hết và báo kết quả từng việc.",
        "Awaiting inside a loop runs things one by one. Start independent work together and wait with `Promise.all`, which fails if any one fails. `Promise.allSettled` waits for all and reports each result.",
        [[`const job = (name, ms) => new Promise((r) => setTimeout(r, ms, name));

const start = performance.now();
console.log(await Promise.all([job("a", 100), job("b", 100), job("c", 100)]));
console.log("under 250ms:", performance.now() - start < 250);

const results = await Promise.allSettled([job("ok", 5), Promise.reject(new Error("no"))]);
console.log(results.map((r) => r.status));`, `[ 'a', 'b', 'c' ]
under 250ms: true
[ 'fulfilled', 'rejected' ]`]]],
      ["fetch", "fetch",
        "Gọi HTTP, có sẵn trong trình duyệt và Node.js. `fetch` chỉ báo lỗi khi hỏng mạng; mã 404 hay 500 vẫn coi là thành công, nên phải tự kiểm tra `res.ok`. Dùng `AbortSignal.timeout` để giới hạn thời gian chờ.",
        "Makes HTTP calls, built into browsers and Node.js. `fetch` rejects only on network failure; a 404 or 500 still counts as success, so check `res.ok` yourself. Limit waiting with `AbortSignal.timeout`.",
        [[`async function createUser(user) {
  const res = await fetch("https://api.example.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}`, ""]]]
    ]],
    ["Lỗi và JSON", "Errors and JSON", [
      ["try, catch, finally", "try, catch, finally",
        "Ném `Error` chứ đừng ném chuỗi, để có stack trace. Gắn lỗi gốc vào `cause` khi bọc lại. Lỗi trong callback của `setTimeout` không rơi vào `try` bên ngoài.",
        "Throw an `Error`, never a string, so you get a stack trace. Attach the original as `cause` when wrapping. An error inside a `setTimeout` callback isn't caught by the outer `try`.",
        [[`class ConfigError extends Error {
  name = "ConfigError";
}

function readPort(text) {
  try {
    return JSON.parse(text).port;
  } catch (cause) {
    throw new ConfigError("invalid config", { cause });
  } finally {
    console.log("checked");
  }
}

console.log(readPort('{"port": 80}'));
try {
  readPort("{oops");
} catch (e) {
  console.log(e.name, "|", e.message, "|", e.cause.name);
}`, `checked
80
checked
ConfigError | invalid config | SyntaxError`]]],
      ["JSON", "JSON",
        "`JSON.stringify` bỏ qua hàm và `undefined`, đổi `Date` thành chuỗi. `JSON.parse` ném lỗi khi chuỗi hỏng. Tham số thứ ba của `stringify` là số dấu cách để in cho dễ đọc.",
        "`JSON.stringify` drops functions and `undefined` and turns a `Date` into a string. `JSON.parse` throws on broken text. The third `stringify` argument is the indentation for readable output.",
        [[`const data = { id: 1, at: new Date(0), skip: undefined, run() {}, tags: ["a"] };
const text = JSON.stringify(data);
console.log(text);
console.log(typeof JSON.parse(text).at);
console.log(JSON.stringify({ a: 1 }, null, 2));`, `{"id":1,"at":"1970-01-01T00:00:00.000Z","tags":["a"]}
string
{
  "a": 1
}`]]]
    ]],
    ["Trình duyệt và DOM", "The browser and the DOM", [
      ["Tìm và sửa phần tử", "Finding and changing elements",
        "DOM là cây object mô tả trang HTML. `querySelector` nhận CSS selector. Đưa dữ liệu người dùng vào trang bằng `textContent`; `innerHTML` chạy được mã độc (XSS) nếu dữ liệu không tin cậy.",
        "The DOM is a tree of objects describing the page. `querySelector` takes a CSS selector. Put user data in with `textContent`; `innerHTML` can run malicious code (XSS) if the data isn't trusted.",
        [[`const title = document.querySelector("h1");
title.textContent = "New title";
title.classList.toggle("active");
title.dataset.id = "42";

const li = document.createElement("li");
li.textContent = userInput;                 // safe
document.querySelector("#list").append(li);`, ""]]],
      ["Sự kiện", "Events",
        "Gắn hàm bằng `addEventListener`. Sự kiện nổi từ phần tử con lên cha, nên chỉ cần gắn một listener ở cha cho cả danh sách, kể cả phần tử thêm sau. `preventDefault` chặn hành vi mặc định như tải lại trang khi gửi form.",
        "Attach functions with `addEventListener`. Events bubble from child to parent, so one listener on the parent covers a whole list, including items added later. `preventDefault` stops default behaviour such as reloading on form submit.",
        [[`document.querySelector("#list").addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) item.classList.toggle("done");
});

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  console.log(data);
});`, ""]]],
      ["Lưu dữ liệu phía client", "Client-side storage",
        "`localStorage` giữ chuỗi qua các lần mở trình duyệt, `sessionStorage` mất khi đóng tab, IndexedDB cho dữ liệu lớn. Đừng để token đăng nhập trong `localStorage` vì script nào trên trang cũng đọc được; cookie `HttpOnly` an toàn hơn.",
        "`localStorage` keeps strings between visits, `sessionStorage` is lost when the tab closes, and IndexedDB holds large data. Don't keep login tokens in `localStorage`, since any script on the page can read it; an `HttpOnly` cookie is safer.",
        [[`localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme") ?? "light";

localStorage.setItem("cart", JSON.stringify([{ id: 1, qty: 2 }]));
const cart = JSON.parse(localStorage.getItem("cart") ?? "[]");`, ""]]]
    ]],
    ["Node.js", "Node.js", [
      ["File và đường dẫn", "Files and paths",
        "Module có sẵn mang tiền tố `node:`. Dùng bản `fs/promises` để không chặn event loop. `path.join` tự chọn dấu phân cách theo hệ điều hành.",
        "Built-in modules have the `node:` prefix. Use `fs/promises` so the event loop isn't blocked. `path.join` picks the separator for the operating system.",
        [[`import { readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const file = path.join(import.meta.dirname, "notes.txt");
await writeFile(file, "line 1\\nline 2\\n");
const text = await readFile(file, "utf8");
console.log(text.trim().split("\\n"));
console.log(path.basename(file), path.extname(file));
await rm(file);`, `[ 'line 1', 'line 2' ]
notes.txt .txt`]]],
      ["HTTP server", "An HTTP server",
        "Node.js dựng server không cần thư viện. Dự án thật thường dùng Express, Fastify, Hono hoặc NestJS để có routing và middleware.",
        "Node.js can serve HTTP without libraries. Real projects usually use Express, Fastify, Hono or NestJS for routing and middleware.",
        [[`import { createServer } from "node:http";

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "application/json");
  if (pathname === "/ping") return res.end(JSON.stringify({ ok: true }));
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "not found" }));
});

await new Promise((r) => server.listen(0, r));
const base = \`http://localhost:\${server.address().port}\`;
console.log(await (await fetch(base + "/ping")).json());
console.log((await fetch(base + "/nope")).status);
server.close();
server.closeAllConnections();`, `{ ok: true }
404`]]],
      ["package.json và npm", "package.json and npm",
        "`package.json` khai báo thư viện và script. `dependencies` cần khi chạy, `devDependencies` chỉ cần khi phát triển. `^1.2.0` cho phép lên bản 1.x mới hơn; lockfile ghi phiên bản chính xác nên phải commit. CI dùng `npm ci`.",
        "`package.json` declares libraries and scripts. `dependencies` are needed at runtime and `devDependencies` only for development. `^1.2.0` allows newer 1.x versions; the lockfile records exact ones, so commit it. In CI use `npm ci`.",
        [[`npm init -y
npm install express
npm install -D vitest
npm run dev
npm ci          # exact versions from package-lock.json
npx cowsay hi   # run a package without installing it`, "", "sh"]]],
      ["Test có sẵn", "The built-in test runner",
        "Node.js có test runner riêng, chạy bằng `node --test`. Dự án dùng Vite thì Vitest tiện hơn, giao diện web thì thêm Playwright.",
        "Node.js ships its own test runner, started with `node --test`. With Vite projects Vitest is handier, and for web interfaces add Playwright.",
        [[`import test from "node:test";
import assert from "node:assert/strict";

const slugify = (s) => s.trim().toLowerCase().split(/\\s+/).join("-");

test("joins words with dashes", () => {
  assert.equal(slugify("  Hello  World "), "hello-world");
});`, ""]]]
    ]],
    ["Từ JavaScript tới framework", "From JavaScript to frameworks", [
      ["Vì sao cần framework", "Why frameworks exist",
        "Sửa DOM bằng tay thì phải nhớ cập nhật mọi chỗ khi dữ liệu đổi. Framework đảo lại: bạn mô tả giao diện theo state, còn nó lo cập nhật DOM. Đoạn dưới là ý tưởng đó thu gọn trong vài dòng.",
        "Editing the DOM by hand means remembering every place to update when data changes. Frameworks flip this: you describe the interface from state and they update the DOM. The snippet below is that idea in a few lines.",
        [[`function createStore(state, render) {
  render(state);
  return (patch) => {
    state = { ...state, ...patch };
    render(state);
  };
}
const setState = createStore({ count: 0 }, (s) => console.log(\`<button>\${s.count}</button>\`));
setState({ count: 1 });
setState({ count: 2 });`, `<button>0</button>
<button>1</button>
<button>2</button>`]]],
      ["Một component React", "A React component",
        "Component là hàm trả về JSX. `useState` giữ state qua các lần render; gọi hàm set sẽ render lại. Không sửa state trực tiếp mà tạo giá trị mới. Danh sách cần `key` ổn định.",
        "A component is a function returning JSX. `useState` keeps state between renders, and calling the setter renders again. Never edit state directly; create a new value. Lists need a stable `key`.",
        [[`import { useState } from "react";

export function Todo() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  function add(event) {
    event.preventDefault();
    setItems([...items, { id: crypto.randomUUID(), text }]);
    setText("");
  }

  return (
    <form onSubmit={add}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ul>{items.map((i) => <li key={i.id}>{i.text}</li>)}</ul>
    </form>
  );
}`, ""]]],
      ["API với Express", "An API with Express",
        "Express gắn hàm xử lý theo phương thức và đường dẫn. Middleware chạy lần lượt trước khi tới handler. Luôn kiểm tra dữ liệu client gửi lên trước khi dùng.",
        "Express attaches handlers by method and path. Middleware runs in order before the handler. Always validate what the client sends before using it.",
        [[`import express from "express";

const app = express();
const users = [];
app.use(express.json());

app.get("/users", (req, res) => res.json(users));
app.post("/users", (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== "string" || !name) return res.status(400).json({ error: "name required" });
  users.push({ id: users.length + 1, name });
  res.status(201).json(users.at(-1));
});

app.listen(3000);`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["forEach không chờ async", "forEach doesn't wait",
        "`forEach` bỏ qua Promise mà callback trả về, nên \"done\" in ra trước khi việc xong. Cần chờ thì dùng `for...of` để chạy lần lượt, hoặc `Promise.all` để chạy cùng lúc.",
        "`forEach` ignores the Promise its callback returns, so \"done\" prints before the work finishes. Use `for...of` to run in order or `Promise.all` to run together.",
        [[`const save = async (n) => { await null; console.log("saved", n); };

[1, 2].forEach(async (n) => { await save(n); });
console.log("done?");

await new Promise((r) => setTimeout(r, 10));
for (const n of [3, 4]) await save(n);
console.log("done");`, `done?
saved 1
saved 2
saved 3
saved 4
done`]]],
      ["Thiếu await trong try", "A missing await inside try",
        "`return load()` trả Promise ra ngoài trước khi nó lỗi, nên `catch` ở đây không bao giờ chạy. Thêm `await` thì lỗi mới rơi vào đúng chỗ. Rất dễ bỏ sót vì code trông vẫn đúng.",
        "`return load()` hands the Promise out before it fails, so this `catch` never runs. With `await` the error lands where you expect. It's easy to miss because the code looks right.",
        [[`const load = async () => { throw new Error("offline"); };

const wrong = async () => { try { return load(); } catch { return "cached"; } };
const right = async () => { try { return await load(); } catch { return "cached"; } };

console.log(await wrong().catch((e) => "leaked: " + e.message));
console.log(await right());`, `leaked: offline
cached`]]],
      ["|| nuốt mất số 0", "|| swallows zero",
        "`||` coi 0 và chuỗi rỗng là không có giá trị. `??` chỉ thay khi là `null` hoặc `undefined`. Cũng để ý `sort()` không có hàm so sánh, vì nó sắp số theo thứ tự chữ.",
        "`||` treats 0 and the empty string as missing. `??` replaces only `null` and `undefined`. Watch for `sort()` with no comparator too, since it orders numbers as text.",
        [[`const settings = { volume: 0 };
console.log(settings.volume || 50, settings.volume ?? 50);

console.log([10, 9, 1].sort());
console.log([10, 9, 1].sort((a, b) => a - b));`, `50 0
[ 1, 10, 9 ]
[ 1, 9, 10 ]`]]],
      ["innerHTML với dữ liệu", "innerHTML with data",
        "Tìm mọi `innerHTML` và hỏi dữ liệu trong đó từ đâu ra. Tên người dùng chứa thẻ `img` như dưới đây là đủ để chạy mã. Chỉ có chữ thì dùng `textContent`.",
        "Find every `innerHTML` and ask where its data comes from. A user name containing an `img` tag like this one is enough to run code. For plain text use `textContent`.",
        [[`const name = \`<img src=x onerror="alert(document.cookie)">\`;
card.innerHTML = \`<b>\${name}</b>\`;      // runs the attacker's code

const b = document.createElement("b");
b.textContent = name;                   // shows the text as it is
card.replaceChildren(b);`, ""]]],
      ["Bấm hai lần", "Double clicks",
        "Form gửi mà không khóa nút thì bấm nhanh hai lần tạo hai đơn. Để ý cả nhánh lỗi: nút có bật lại không, người dùng có thấy thông báo không?",
        "A form that doesn't lock its button creates two orders on a fast double click. Check the failure path too: does the button come back, and does the user see a message?",
        [[`form.addEventListener("submit", async (e) => {
  e.preventDefault();
  button.disabled = true;
  try {
    const res = await fetch("/orders", { method: "POST", body: new FormData(form) });
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    location.href = "/thanks";
  } catch {
    message.textContent = "Could not send. Please try again.";
    button.disabled = false;
  }
});`, ""]]]
    ]]
  ],
  typescript: [
    ["Bắt đầu với TypeScript", "Getting started", [
      ["TypeScript là gì", "What TypeScript is",
        "TypeScript là JavaScript cộng thêm kiểu. Compiler `tsc` kiểm tra kiểu trước khi chạy rồi xóa hết phần kiểu, còn lại JavaScript thường. Vì vậy kiểu không tồn tại lúc chạy và không làm chương trình nhanh hơn. Mọi kiến thức JavaScript đều dùng lại được, nên học JavaScript trước.",
        "TypeScript is JavaScript plus types. The `tsc` compiler checks types before running, then strips them, leaving plain JavaScript. So types don't exist at runtime and don't make programs faster. Everything you know about JavaScript carries over, so learn that first.",
        [[`function greet(name: string): string {
  return \`hello \${name}\`;
}
console.log(greet("An"));`, `hello An`],
        [`function greet(name: string): string {
  return \`hello \${name}\`;
}
greet(42);`, `line 4: error TS2345
Argument of type 'number' is not assignable to parameter of type 'string'.`, "err"]]],
      ["Chạy file .ts", "Running .ts files",
        "Node.js 24 trở lên, Bun và Deno chạy thẳng file `.ts` bằng cách bỏ phần kiểu, nhưng không kiểm tra kiểu. Hãy chạy `tsc --noEmit` riêng trong editor và CI. Vite cũng vậy: build vẫn thành công dù kiểu sai.",
        "Node.js 24 and later, Bun and Deno run `.ts` files directly by stripping types, without checking them. Run `tsc --noEmit` separately in your editor and CI. Vite is the same: a build succeeds even when types are wrong.",
        [[`npm install -D typescript
npx tsc --init        # create tsconfig.json
npx tsc --noEmit      # check types only
node app.ts           # run, no type checking`, "", "sh"]]],
      ["tsconfig.json", "tsconfig.json",
        "`strict` bật nhóm kiểm tra quan trọng nhất, luôn nên bật. `noUncheckedIndexedAccess` nhắc rằng `arr[i]` có thể là `undefined`. `skipLibCheck` bỏ qua kiểm tra bên trong thư viện để chạy nhanh hơn.",
        "`strict` turns on the most important checks and should always be on. `noUncheckedIndexedAccess` reminds you that `arr[i]` may be `undefined`. `skipLibCheck` skips checking inside libraries for speed.",
        [[`{
  "compilerOptions": {
    "target": "es2024",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true,
    "outDir": "dist"
  },
  "include": ["src"]
}`, ""]]],
      ["Suy luận kiểu", "Type inference",
        "Compiler tự đoán kiểu từ giá trị, nên không cần ghi kiểu cho mọi biến. Nên ghi ở tham số hàm, kiểu trả về của hàm public, và biến khởi tạo rỗng.",
        "The compiler works out types from values, so you needn't annotate every variable. Do annotate function parameters, the return types of public functions, and variables that start empty.",
        [[`let count = 1;
const names = ["An", "Binh"];
const scores: Record<string, number> = {};

scores.an = 9;
names.push("Chi");
count = "two";`, `line 7: error TS2322
Type 'string' is not assignable to type 'number'.`, "err"]]]
    ]],
    ["Các kiểu cơ bản", "Basic types", [
      ["Nguyên thủy, mảng, tuple", "Primitives, arrays, tuples",
        "Viết thường: `string`, `number`, `boolean`; đừng dùng `String`, `Number`. Mảng là `T[]`. Tuple là mảng có số phần tử và kiểu từng vị trí cố định. `readonly` chặn việc sửa mảng.",
        "Write them in lower case: `string`, `number`, `boolean`, not `String` or `Number`. Arrays are `T[]`. A tuple fixes the length and the type at each position. `readonly` blocks changes to an array.",
        [[`const tags: string[] = ["a", "b"];
const point: [x: number, y: number] = [3, 4];
const [x, y] = point;
const days: readonly string[] = ["Mon", "Tue"];
console.log(tags.length, x + y, days[0]);`, `2 7 Mon`],
        [`const days: readonly string[] = ["Mon", "Tue"];
days.push("Wed");
const point: [number, number] = [1, 2, 3];`, `line 2: error TS2339
Property 'push' does not exist on type 'readonly string[]'.
line 3: error TS2322
Type '[number, number, number]' is not assignable to type '[number, number]'.
  Source has 3 element(s) but target allows only 2.`, "err"]]],
      ["Kiểu object: type và interface", "Object types: type and interface",
        "Cả hai đều mô tả hình dạng object. `interface` mở rộng bằng `extends` và khai báo trùng tên thì tự gộp lại; `type` còn đặt tên được cho union, tuple. Chọn một kiểu và dùng nhất quán. `?` là thuộc tính có thể thiếu.",
        "Both describe the shape of an object. An `interface` extends with `extends` and merges repeated declarations; a `type` can also name unions and tuples. Pick one and stay consistent. `?` marks a property that may be missing.",
        [[`interface User {
  readonly id: number;
  name: string;
  email?: string;
}
type Admin = User & { level: number };

const root: Admin = { id: 1, name: "An", level: 9 };
console.log(root.name, root.email?.toLowerCase() ?? "no email");`, `An no email`],
        [`interface User { readonly id: number; name: string }
const u: User = { id: 1, name: "An", age: 20 };
u.id = 2;`, `line 2: error TS2353
Object literal may only specify known properties, and 'age' does not exist in type 'User'.
line 3: error TS2540
Cannot assign to 'id' because it is a read-only property.`, "err"]]],
      ["Union và literal", "Unions and literals",
        "`A | B` nghĩa là một trong các kiểu. Kết hợp với giá trị cụ thể (literal) sẽ cho một danh sách lựa chọn, editor gợi ý được và gõ sai là báo lỗi.",
        "`A | B` means one of several types. Combined with exact values (literals) it gives a list of choices that editors can complete, and typos become errors.",
        [[`type Status = "draft" | "published";
type Id = string | number;

function show(id: Id, status: Status = "draft") {
  return \`\${id}: \${status}\`;
}
console.log(show(7), show("a1", "published"));`, `7: draft a1: published`],
        [`type Status = "draft" | "published";
const s: Status = "publish";`, `line 2: error TS2820
Type '"publish"' is not assignable to type 'Status'. Did you mean '"published"'?`, "err"]]],
      ["enum hay as const", "enum or as const",
        "`enum` sinh ra code lúc chạy nên Node.js không chạy trực tiếp được bằng cách bỏ kiểu. Cách phổ biến hơn hiện nay là object `as const`: vừa có giá trị để duyệt, vừa lấy được kiểu.",
        "`enum` generates runtime code, so Node.js can't run it by stripping types alone. The more common approach now is an `as const` object: you get values to iterate and a type from the same place.",
        [[`const Role = { Admin: "admin", Guest: "guest" } as const;
type Role = (typeof Role)[keyof typeof Role];

const check = (role: Role) => role === Role.Admin;
console.log(check("admin"), check(Role.Guest), Object.values(Role));`, `true false [ 'admin', 'guest' ]`]]],
      ["any, unknown, never", "any, unknown, never",
        "`any` tắt kiểm tra kiểu và lan sang mọi nơi nó đi qua, nên tránh. `unknown` cũng nhận mọi giá trị nhưng bắt bạn kiểm tra trước khi dùng. `never` là kiểu không có giá trị nào, dùng để phát hiện nhánh còn sót.",
        "`any` turns checking off and spreads wherever it goes, so avoid it. `unknown` also accepts everything but makes you check before use. `never` has no values and helps catch missing branches.",
        [[`const a: any = "text";
a.foo.bar();            // no error, crashes at runtime

const b: unknown = "text";
b.toUpperCase();
if (typeof b === "string") b.toUpperCase();`, `line 5: error TS18046
'b' is of type 'unknown'.`, "err"]]],
      ["null và undefined", "null and undefined",
        "Khi bật `strict`, `null` và `undefined` phải khai báo rõ trong kiểu. Đây là phần bắt được nhiều lỗi thật nhất. Dấu `!` ép compiler tin rằng giá trị không trống, chỉ dùng khi chắc chắn.",
        "With `strict` on, `null` and `undefined` must appear in the type. This catches more real bugs than anything else. The `!` mark forces the compiler to trust a value isn't empty; use it only when you are certain.",
        [[`const users = [{ name: "An" }];
const found = users.find((u) => u.name === "Binh");
console.log(found.name);
console.log(found?.name);`, `line 3: error TS18048
'found' is possibly 'undefined'.`, "err"]]]
    ]],
    ["Thu hẹp kiểu", "Narrowing", [
      ["typeof, in, instanceof", "typeof, in, instanceof",
        "Sau một phép kiểm tra, compiler hiểu kiểu đã hẹp lại trong nhánh đó. Dùng `typeof` cho kiểu nguyên thủy, `instanceof` cho class, `in` để xem object có thuộc tính nào, `Array.isArray` cho mảng.",
        "After a check, the compiler knows the type is narrower in that branch. Use `typeof` for primitives, `instanceof` for classes, `in` to see whether a property exists and `Array.isArray` for arrays.",
        [[`function describe(value: string | number[] | Date | null) {
  if (value === null) return "empty";
  if (typeof value === "string") return value.toUpperCase();
  if (Array.isArray(value)) return \`\${value.length} items\`;
  return value.toISOString().slice(0, 10);
}
console.log(describe("hi"), describe([1, 2]), describe(new Date(0)), describe(null));`, `HI 2 items 1970-01-01 empty`]]],
      ["Discriminated union", "Discriminated unions",
        "Mỗi dạng dữ liệu mang một trường chung có giá trị riêng, ví dụ `kind`. Kiểm tra trường đó là biết chính xác các trường còn lại. Mẫu này mô tả trạng thái tải dữ liệu, sự kiện, kết quả API rất gọn và tránh được trạng thái vô lý.",
        "Each variant carries a shared field with its own value, such as `kind`. Check that field and the others are known exactly. This pattern neatly models loading states, events and API results, and rules out impossible states.",
        [[`type Result =
  | { kind: "loading" }
  | { kind: "ok"; data: string[] }
  | { kind: "error"; message: string };

function render(r: Result): string {
  switch (r.kind) {
    case "loading": return "...";
    case "ok": return r.data.join(", ");
    case "error": return \`failed: \${r.message}\`;
  }
}
console.log(render({ kind: "ok", data: ["a", "b"] }));
console.log(render({ kind: "error", message: "timeout" }));`, `a, b
failed: timeout`]]],
      ["Bắt buộc xử lý đủ mọi trường hợp", "Exhaustiveness checks",
        "Gán giá trị còn lại vào biến kiểu `never`. Khi ai đó thêm một dạng mới mà quên xử lý, compiler báo lỗi ngay tại chỗ này.",
        "Assign what remains to a `never` variable. When someone adds a variant and forgets to handle it, the compiler reports it right here.",
        [[`type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; side: number }
  | { kind: "line"; length: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;
    case "square": return s.side ** 2;
    default: {
      const missing: never = s;
      return missing;
    }
  }
}`, `line 11: error TS2322
Type '{ kind: "line"; length: number; }' is not assignable to type 'never'.`, "err"]]],
      ["Type predicate", "Type predicates",
        "Hàm trả về `value is T` dạy compiler cách nhận ra kiểu của riêng bạn. Compiler tin lời bạn chứ không kiểm tra phần thân hàm có đúng không, nên viết sai là sai âm thầm.",
        "A function returning `value is T` teaches the compiler to recognise your own type. The compiler takes your word for it and doesn't verify the body, so a wrong check fails silently.",
        [[`interface User { name: string }

function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null
    && "name" in value && typeof value.name === "string";
}

const data: unknown = JSON.parse('{"name":"An"}');
if (isUser(data)) console.log(data.name);
console.log(isUser({ name: 1 }));`, `An
false`]]]
    ]],
    ["Hàm và generic", "Functions and generics", [
      ["Kiểu của hàm", "Function types",
        "Kiểu hàm viết giống arrow function. Tham số tùy chọn có `?`, tham số có mặc định thì tự suy ra. `void` là không quan tâm giá trị trả về. Callback thường không cần ghi kiểu vì compiler suy ra từ ngữ cảnh.",
        "Function types look like arrow functions. Optional parameters take `?`, and those with defaults are inferred. `void` means the return value doesn't matter. Callbacks usually need no annotations, since the compiler infers them from context.",
        [[`type Compare = (a: number, b: number) => number;

const desc: Compare = (a, b) => b - a;

function each(list: string[], fn: (item: string, i: number) => void, prefix = "") {
  list.forEach((item, i) => fn(prefix + item, i));
}
console.log([1, 3, 2].sort(desc));
each(["a", "b"], (item, i) => console.log(i, item), "#");`, `[ 3, 2, 1 ]
0 #a
1 #b`]]],
      ["Generic", "Generics",
        "Tham số kiểu `T` nối kiểu đầu vào với kiểu đầu ra, để một hàm dùng cho nhiều kiểu mà không mất thông tin. Thường không phải ghi `T` khi gọi. Nếu `T` chỉ xuất hiện một lần thì không cần generic.",
        "A type parameter `T` links input types to output types, so one function serves many types without losing information. You rarely write `T` at the call. If `T` appears only once, you don't need a generic.",
        [[`function first<T>(list: readonly T[]): T | undefined {
  return list[0];
}
console.log(first([1, 2])?.toFixed(1), first(["a"])?.toUpperCase());

class Cache<K, V> {
  #items = new Map<K, V>();
  get(key: K, make: () => V): V {
    if (!this.#items.has(key)) this.#items.set(key, make());
    return this.#items.get(key)!;
  }
}
const cache = new Cache<string, number>();
console.log(cache.get("a", () => 1), cache.get("a", () => 2));`, `1.0 A
1 1`]]],
      ["Ràng buộc và keyof", "Constraints and keyof",
        "`extends` giới hạn `T` phải có gì. `keyof T` là union các tên thuộc tính, `T[K]` là kiểu của thuộc tính đó. Ba thứ này kết hợp lại cho hàm lấy thuộc tính không thể gõ sai tên.",
        "`extends` limits what `T` must have. `keyof T` is the union of property names and `T[K]` is that property's type. Together they give a property getter where names can't be mistyped.",
        [[`function pluck<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((item) => item[key]);
}
const users = [{ name: "An", age: 20 }, { name: "Binh", age: 25 }];
console.log(pluck(users, "name"), pluck(users, "age"));

const longest = <T extends { length: number }>(a: T, b: T) => (a.length >= b.length ? a : b);
console.log(longest("tokyo", "osaka!"), longest([1], [1, 2]));`, `[ 'An', 'Binh' ] [ 20, 25 ]
osaka! [ 1, 2 ]`],
        [`function pluck<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((item) => item[key]);
}
pluck([{ name: "An" }], "nmae");`, `line 4: error TS2345
Argument of type '"nmae"' is not assignable to parameter of type '"name"'.`, "err"]]],
      ["Hàm async", "Async functions",
        "Kiểu trả về là `Promise<T>`, còn `await` lấy ra `T`. Biến trong `catch` có kiểu `unknown`, phải kiểm tra trước khi đọc `message`.",
        "The return type is `Promise<T>`, and `await` unwraps `T`. The variable in `catch` is `unknown`, so check it before reading `message`.",
        [[`async function load(id: number): Promise<{ id: number; name: string }> {
  if (id < 0) throw new RangeError("bad id");
  return { id, name: \`user \${id}\` };
}

const [a, b] = await Promise.all([load(1), load(2)]);
console.log(a.name, b.name);

try {
  await load(-1);
} catch (e) {
  console.log(e instanceof Error ? e.message : String(e));
}`, `user 1 user 2
bad id`]]]
    ]],
    ["Biến đổi kiểu", "Transforming types", [
      ["Structural typing", "Structural typing",
        "TypeScript so kiểu theo hình dạng, không theo tên. Object có đủ thuộc tính là dùng được. Riêng object viết trực tiếp tại chỗ thì bị kiểm tra thêm thuộc tính thừa để bắt lỗi gõ sai.",
        "TypeScript compares types by shape, not by name. An object with the right properties fits. Object literals written in place also get an excess-property check, which catches typos.",
        [[`interface Named { name: string }
const hello = (x: Named) => \`hi \${x.name}\`;

class Dog { name = "Rex"; bark() {} }
const station = { name: "Ueno", line: "G" };
console.log(hello(new Dog()), hello(station));`, `hi Rex hi Ueno`]]],
      ["Utility type có sẵn", "Built-in utility types",
        "`Partial` cho mọi trường thành tùy chọn, `Required` ngược lại. `Pick` và `Omit` lấy hoặc bỏ bớt trường. `Record` là object với khóa và giá trị cho trước. `ReturnType`, `Awaited` lấy kiểu từ hàm và promise. Nhờ vậy chỉ cần khai báo kiểu gốc một lần.",
        "`Partial` makes every field optional and `Required` does the reverse. `Pick` and `Omit` keep or drop fields. `Record` is an object with given key and value types. `ReturnType` and `Awaited` extract types from functions and promises. That way the base type is declared once.",
        [[`interface Post { id: number; title: string; body: string }

type NewPost = Omit<Post, "id">;
type Preview = Pick<Post, "id" | "title">;

function update(post: Post, patch: Partial<NewPost>): Post {
  return { ...post, ...patch };
}
const post: Post = { id: 1, title: "Old", body: "..." };
const preview: Preview = update(post, { title: "New" });
const counts: Record<"open" | "closed", number> = { open: 3, closed: 1 };
console.log(preview.title, counts.open);`, `New 3`]]],
      ["Mapped và conditional type", "Mapped and conditional types",
        "Mapped type duyệt qua từng khóa để tạo kiểu mới. Conditional type là `if` ở tầng kiểu, `infer` lấy ra một phần của kiểu. Chủ yếu dùng khi viết thư viện; code ứng dụng dùng nhiều sẽ khó đọc.",
        "A mapped type walks over keys to build a new type. A conditional type is an `if` at the type level, and `infer` pulls out part of a type. They are mainly for libraries; heavy use makes app code hard to read.",
        [[`type Getters<T> = {
  [K in keyof T & string as \`get\${Capitalize<K>}\`]: () => T[K];
};
type Item<T> = T extends readonly (infer U)[] ? U : T;

const car: Getters<{ brand: string; year: number }> = {
  getBrand: () => "Kia",
  getYear: () => 2020,
};
const n: Item<number[]> = 5;
console.log(car.getBrand(), car.getYear(), n);`, `Kia 2020 5`]]],
      ["satisfies và as", "satisfies and as",
        "`satisfies` kiểm tra giá trị khớp với kiểu mà vẫn giữ kiểu chi tiết đã suy ra. `as` thì ép compiler tin bạn và có thể che lỗi, chỉ nên dùng khi bạn biết nhiều hơn compiler, như với phần tử DOM.",
        "`satisfies` checks that a value fits a type while keeping the detailed inferred type. `as` forces the compiler to trust you and can hide mistakes, so use it only when you know more than it does, as with DOM elements.",
        [[`type Color = string | [number, number, number];

const palette = {
  sky: "#54aed2",
  lime: [176, 204, 102],
} satisfies Record<string, Color>;

console.log(palette.sky.toUpperCase(), palette.lime[0]);`, `#54AED2 176`]]]
    ]],
    ["Class và module", "Classes and modules", [
      ["Class trong TypeScript", "Classes in TypeScript",
        "Phải khai báo kiểu của trường. `private` chỉ được kiểm tra lúc biên dịch, còn `#name` của JavaScript là private thật lúc chạy. `implements` kiểm tra class có đủ phương thức của interface. `abstract` là class chỉ để kế thừa.",
        "Fields need declared types. `private` is checked only at compile time, while JavaScript's `#name` is truly private at runtime. `implements` checks that a class has an interface's methods. An `abstract` class exists only to be extended.",
        [[`interface Store {
  get(key: string): string | undefined;
  set(key: string, value: string): void;
}

class MemoryStore implements Store {
  readonly name = "memory";
  #data = new Map<string, string>();

  get(key: string) { return this.#data.get(key); }
  set(key: string, value: string) { this.#data.set(key, value); }
}

const store: Store = new MemoryStore();
store.set("lang", "vi");
console.log(store.get("lang"), store.get("none"));`, `vi undefined`]]],
      ["import type và file .d.ts", "import type and .d.ts files",
        "`import type` bị xóa hoàn toàn khi biên dịch, tránh kéo theo code không cần. File `.d.ts` chỉ chứa kiểu, mô tả thư viện viết bằng JavaScript. Thư viện không kèm kiểu thì thử cài `@types/tên-thư-viện`.",
        "`import type` disappears completely when compiled, so no unneeded code comes along. A `.d.ts` file holds only types and describes a JavaScript library. If a library ships no types, try installing `@types/library-name`.",
        [[`import type { User } from "./types.ts";
import { save, type Options } from "./store.ts";

// legacy.d.ts: describe an untyped library
declare module "legacy-lib" {
  export function run(input: string): number;
}

// env.d.ts: extend a global type
declare global {
  interface Window { appVersion: string }
}
export {};`, ""]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Kiểm tra dữ liệu lúc chạy", "Validating data at runtime",
        "Kiểu biến mất khi chạy, nên dữ liệu từ API, form, file không được đảm bảo dù bạn khai báo kiểu. Dùng thư viện schema như Zod hoặc Valibot ở biên hệ thống: khai báo một lần, có cả kiểm tra lẫn kiểu.",
        "Types vanish at runtime, so data from APIs, forms and files isn't guaranteed whatever you declare. Use a schema library such as Zod or Valibot at the edges: declare once and get both validation and the type.",
        [[`import { z } from "zod";

const User = z.object({
  id: z.number(),
  name: z.string().min(1),
  email: z.string().optional(),
});
type User = z.infer<typeof User>;

async function getUser(id: number): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return User.parse(await res.json());   // throws if the shape is wrong
}`, ""]]],
      ["React với TypeScript", "React with TypeScript",
        "Khai báo props bằng một kiểu. State thường tự suy ra, chỉ ghi kiểu khi khởi tạo bằng `null` hoặc mảng rỗng. Kiểu sự kiện suy ra được khi viết hàm ngay trong JSX.",
        "Declare props with a type. State is usually inferred; annotate only when it starts as `null` or an empty array. Event types are inferred when the handler is written inline in JSX.",
        [[`import { useState, type ReactNode } from "react";

type Props = {
  title: string;
  onSelect?: (id: number) => void;
  children: ReactNode;
};

export function Panel({ title, onSelect, children }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <section>
      <h2>{title} {picked}</h2>
      <button onClick={() => { setPicked(1); onSelect?.(1); }}>Pick</button>
      {children}
    </section>
  );
}`, ""]]],
      ["Chuyển dự án JavaScript sang", "Migrating from JavaScript",
        "Đi từng bước: bật `allowJs` để hai loại file sống chung, đổi đuôi từng file từ phần ít phụ thuộc nhất, cuối cùng mới bật `strict`. Chỗ chưa kịp sửa thì dùng `@ts-expect-error` thay cho `@ts-ignore`, vì nó báo khi lỗi đã hết.",
        "Go step by step: enable `allowJs` so both kinds of files coexist, rename files starting with those with the fewest dependencies, and turn on `strict` last. For spots you can't fix yet use `@ts-expect-error` rather than `@ts-ignore`, since it tells you once the error is gone.",
        [[`/** @param {number} n */
const half = (n: number) => n / 2;

// @ts-expect-error: legacy call passes a string
console.log(half("10"));`, `5`]]],
      ["Đọc thông báo lỗi", "Reading error messages",
        "Lỗi dài thì đọc dòng cuối trước, đó thường là nguyên nhân cụ thể nhất. Mã như `TS2345` tra được trên mạng. Rê chuột lên biến trong editor để xem compiler đang hiểu nó là kiểu gì.",
        "With long errors read the last line first: it is usually the most specific cause. Codes such as `TS2345` are searchable. Hover a variable in your editor to see which type the compiler thinks it has.",
        [[`interface Config { server: { port: number; host: string } }
function start(config: Config) {}

const config = { server: { port: "80", host: "localhost" } };
start(config);`, `line 5: error TS2345
Argument of type '{ server: { port: string; host: string; }; }' is not assignable to parameter of type 'Config'.
  The types of 'server.port' are incompatible between these types.
    Type 'string' is not assignable to type 'number'.`, "err"]]]
    ]]
  ],
  java: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Mọi code Java nằm trong class, chương trình bắt đầu ở phương thức `main`. `javac` biên dịch ra bytecode `.class`, JVM chạy bytecode đó trên mọi hệ điều hành. Từ Java 11 có thể chạy thẳng `java Main.java`. Từ Java 25 được phép viết gọn chỉ còn `void main()`. Các ví dụ sau bỏ phần khung class và `import` cho ngắn.",
        "All Java code lives in classes and a program starts at the `main` method. `javac` compiles to `.class` bytecode, which the JVM runs on any operating system. Since Java 11 you can run `java Main.java` directly, and since Java 25 a bare `void main()` is allowed. Later examples leave out the class wrapper and `import` lines.",
        [[`public class Main {
    public static void main(String[] args) {
        String name = "Java";
        System.out.println("Hello " + name);
    }
}`, `Hello Java`]]],
      ["Biến và kiểu nguyên thủy", "Variables and primitives",
        "Có 8 kiểu nguyên thủy, hay dùng nhất là `int`, `long`, `double`, `boolean`, `char`. Còn lại là object, biến chỉ giữ tham chiếu. `var` để compiler tự suy ra kiểu, `final` cấm gán lại. `int` tràn số một cách im lặng, dùng `Math.addExact` nếu cần báo lỗi.",
        "There are 8 primitives, most often `int`, `long`, `double`, `boolean` and `char`. Everything else is an object and variables hold a reference. `var` lets the compiler infer the type and `final` forbids reassignment. `int` overflows silently; use `Math.addExact` to get an error instead.",
        [[`int age = 20;
long big = 3_000_000_000L;
final double PI = 3.14159;
var list = new ArrayList<String>();   // inferred type

System.out.println(7 / 2 + " " + 7 / 2.0 + " " + 7 % 2);
System.out.println(Integer.MAX_VALUE + 1);
System.out.println((int) 3.99 + " " + Integer.parseInt("42"));`, `3 3.5 1
-2147483648
3 42`]]],
      ["String", "Strings",
        "Chuỗi không sửa được, mỗi phép biến đổi tạo chuỗi mới. So sánh nội dung bằng `equals`, vì `==` chỉ so tham chiếu. Ghép nhiều lần trong vòng lặp thì dùng `StringBuilder`. Ba dấu nháy kép tạo chuỗi nhiều dòng.",
        "Strings are immutable, so every change makes a new one. Compare contents with `equals`, because `==` compares references only. Use `StringBuilder` for repeated joins in a loop. Triple quotes make multi-line text.",
        [[`String a = "tokyo", b = new String("tokyo");
System.out.println((a == b) + " " + a.equals(b));
System.out.println(a.toUpperCase() + " " + a.substring(0, 3) + " " + a.contains("ky"));
System.out.println(String.join("-", "a", "b") + " " + " x ".strip() + "!");
System.out.println("%s: %.2f".formatted("total", 12.5));

var sb = new StringBuilder();
for (int i = 0; i < 3; i++) sb.append(i).append(',');
System.out.println(sb);`, `false true
TOKYO tok true
a-b x!
total: 12.50
0,1,2,`]]],
      ["null và Optional", "null and Optional",
        "Mọi biến kiểu object đều có thể là `null`, gọi phương thức trên đó sẽ ném `NullPointerException`. Dùng `Optional` làm kiểu trả về khi kết quả có thể không có, đừng dùng cho trường hay tham số.",
        "Any object variable may be `null`, and calling a method on it throws `NullPointerException`. Return `Optional` when a result may be missing; don't use it for fields or parameters.",
        [[`Map<String, Integer> ages = Map.of("An", 20);
Optional<Integer> found = Optional.ofNullable(ages.get("Binh"));

System.out.println(found.isPresent() + " " + found.orElse(0));
System.out.println(Optional.of("an").map(String::toUpperCase).get());`, `false 0
AN`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và switch", "if and switch",
        "Điều kiện phải là `boolean`, không tự ép từ số. Từ Java 14, `switch` dùng mũi tên thì trả về được giá trị và không bị rơi xuống nhánh dưới.",
        "Conditions must be `boolean`; numbers aren't converted. Since Java 14, a `switch` with arrows returns a value and never falls through.",
        [[`int score = 72;
if (score >= 80) System.out.println("A");
else if (score >= 65) System.out.println("B");
else System.out.println("C");

String day = "SAT";
int hours = switch (day) {
    case "SAT", "SUN" -> 0;
    case "FRI" -> 6;
    default -> 8;
};
System.out.println(hours);`, `B
0`]]],
      ["for, for-each, while", "for, for-each, while",
        "Dùng for-each khi chỉ cần giá trị, `for` thường khi cần chỉ số. Không được xóa phần tử khỏi danh sách trong lúc for-each, hãy dùng `removeIf`. Nhãn cho phép `break` thoát khỏi vòng ngoài.",
        "Use for-each when you only need values and a plain `for` when you need the index. Don't remove items from a list during for-each; use `removeIf`. A label lets `break` leave an outer loop.",
        [[`for (int i = 0; i < 3; i++) System.out.print(i + " ");
for (String s : List.of("a", "b")) System.out.print(s + " ");

int n = 27, steps = 0;
while (n != 1) { n = n % 2 == 0 ? n / 2 : 3 * n + 1; steps++; }
System.out.println(steps);

outer:
for (int i = 1; i < 5; i++)
    for (int j = 1; j < 5; j++)
        if (i * j == 6) { System.out.println(i + "x" + j); break outer; }`, `0 1 2 a b 111
2x3`]]],
      ["Pattern matching", "Pattern matching",
        "`instanceof` kiểm tra kiểu và tạo luôn biến đã ép. Từ Java 21, `switch` khớp được theo kiểu và tách record ra từng phần, thêm điều kiện bằng `when`.",
        "`instanceof` checks the type and gives you a cast variable. Since Java 21, `switch` matches on types and takes records apart, with extra conditions through `when`.",
        [[`record Point(int x, int y) {}

for (Object o : new Object[]{42, "hi", new Point(0, 5), 3.5}) {
    String text = switch (o) {
        case Integer i when i > 40 -> "big " + i;
        case Integer i -> "int " + i;
        case String s -> "text " + s.length();
        case Point(int x, int y) -> "point " + (x + y);
        default -> "other";
    };
    System.out.println(text);
}`, `big 42
text 2
point 5
other`]]]
    ]],
    ["Collection và Stream", "Collections and streams", [
      ["Mảng và List", "Arrays and lists",
        "Mảng có độ dài cố định. `ArrayList` co giãn được và là lựa chọn mặc định. `List.of` tạo danh sách không sửa được. Generic chỉ nhận object nên phải viết `List<Integer>`, không phải `List<int>`.",
        "Arrays have a fixed length. `ArrayList` grows and is the default choice. `List.of` makes an unmodifiable list. Generics take only objects, so write `List<Integer>`, not `List<int>`.",
        [[`int[] nums = {3, 1, 2};
Arrays.sort(nums);
System.out.println(Arrays.toString(nums) + " " + nums.length);

List<String> names = new ArrayList<>(List.of("Binh", "An"));
names.add("Chi");
names.sort(Comparator.naturalOrder());
names.removeIf(s -> s.startsWith("B"));
System.out.println(names + " " + names.get(0) + " " + names.size());`, `[1, 2, 3] 3
[An, Chi] An 2`]]],
      ["Map và Set", "Maps and sets",
        "`HashMap`, `HashSet` nhanh nhưng không giữ thứ tự. `LinkedHashMap` giữ thứ tự thêm vào, `TreeMap` sắp theo khóa. Class tự viết muốn làm khóa phải có `equals` và `hashCode`, `record` có sẵn cả hai.",
        "`HashMap` and `HashSet` are fast but unordered. `LinkedHashMap` keeps insertion order and `TreeMap` sorts by key. Your own classes need `equals` and `hashCode` to act as keys; a `record` has both.",
        [[`Map<String, Integer> count = new TreeMap<>();
for (String w : "to be or not to be".split(" ")) count.merge(w, 1, Integer::sum);
System.out.println(count + " " + count.getOrDefault("xyz", 0));

for (var e : count.entrySet()) System.out.print(e.getKey() + "=" + e.getValue() + ";");
System.out.println(new HashSet<>(List.of(1, 2, 3)).contains(2));`, `{be=2, not=1, or=1, to=2} 0
be=2;not=1;or=1;to=2;true`]]],
      ["Stream", "Streams",
        "Chuỗi thao tác khai báo trên dữ liệu: `filter`, `map` chưa chạy gì cho tới khi gặp thao tác kết thúc như `toList`, `sum`. Mỗi stream chỉ dùng một lần. Đừng sửa biến bên ngoài trong stream.",
        "A declarative pipeline over data: `filter` and `map` do nothing until a final step such as `toList` or `sum`. Each stream works once. Don't modify outside variables inside it.",
        [[`record Item(String name, String type, double price) {}
var items = List.of(new Item("pen", "office", 2), new Item("lamp", "home", 30), new Item("desk", "office", 90));

System.out.println(items.stream().filter(i -> i.price() > 10).map(Item::name).toList());
System.out.println(items.stream().mapToDouble(Item::price).sum());
System.out.println(new TreeMap<>(items.stream().collect(
    Collectors.groupingBy(Item::type, Collectors.counting()))));`, `[lamp, desk]
122.0
{home=1, office=2}`]]]
    ]],
    ["Hướng đối tượng", "Object-oriented programming", [
      ["Class và đóng gói", "Classes and encapsulation",
        "Trường nên để `private`, chỉ mở phương thức cần thiết. `static` thuộc về class chứ không thuộc object. Một file chỉ có một class `public` và tên file phải trùng tên class.",
        "Keep fields `private` and expose only the methods needed. `static` belongs to the class, not to an object. A file holds one `public` class and must share its name.",
        [[`static class Account {
    private static int created = 0;
    private final String owner;
    private long balance;

    Account(String owner) { this.owner = owner; created++; }

    void deposit(long amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
        balance += amount;
    }
    long balance() { return balance; }

    @Override public String toString() { return owner + ": " + balance; }
}

public static void main(String[] args) {
    var acc = new Account("An");
    acc.deposit(50);
    System.out.println(acc + " " + acc.balance() + " " + Account.created);
}`, `An: 50 50 1`]]],
      ["Kế thừa, interface", "Inheritance and interfaces",
        "Một class kế thừa một class nhưng cài đặt được nhiều `interface`. Ưu tiên interface và ghép object hơn là kế thừa nhiều tầng. `abstract` là class chưa hoàn chỉnh, không tạo object được.",
        "A class extends one class but can implement many `interface`s. Prefer interfaces and composition over deep inheritance. An `abstract` class is incomplete and can't be instantiated.",
        [[`interface Shape {
    double area();
    default String info() { return getClass().getSimpleName() + " " + area(); }
}
static class Square implements Shape {
    final double side;
    Square(double side) { this.side = side; }
    public double area() { return side * side; }
}
static class Room extends Square {
    Room(double side) { super(side); }
    @Override public String info() { return "Room: " + super.info(); }
}

public static void main(String[] args) {
    for (Shape s : List.of(new Square(2), new Room(3))) System.out.println(s.info());
}`, `Square 4.0
Room: Room 9.0`]]],
      ["record, enum, sealed", "record, enum, sealed",
        "`record` là class dữ liệu bất biến, tự sinh constructor, `equals`, `toString`. `enum` là tập giá trị cố định, có thể kèm dữ liệu. `sealed` giới hạn ai được cài đặt interface, nhờ đó `switch` kiểm tra được đã xử lý đủ.",
        "A `record` is an immutable data class with a generated constructor, `equals` and `toString`. An `enum` is a fixed set of values that can carry data. `sealed` limits who may implement an interface, so `switch` can check that every case is handled.",
        [[`enum Level { LOW(1), HIGH(5); final int weight; Level(int w) { weight = w; } }

sealed interface Result permits Ok, Err {}
record Ok(String data) implements Result {}
record Err(int code) implements Result {}

static String show(Result r) {
    return switch (r) {              // no default needed
        case Ok ok -> "ok " + ok.data();
        case Err err -> "error " + err.code();
    };
}

public static void main(String[] args) {
    System.out.println(show(new Ok("map")) + ", " + show(new Err(404)));
    System.out.println(new Ok("a").equals(new Ok("a")) + " " + new Ok("a") + " " + Level.HIGH.weight);
}`, `ok map, error 404
true Ok[data=a] 5`]]],
      ["Generic và lambda", "Generics and lambdas",
        "Generic cho phép một class hay phương thức dùng với nhiều kiểu mà vẫn kiểm tra lúc biên dịch; kiểu bị xóa khi chạy (type erasure). Lambda là cách viết ngắn của interface có đúng một phương thức, như `Function`, `Predicate`, `Supplier`.",
        "Generics let one class or method work with many types while still being checked at compile time; the types are erased at runtime. A lambda is shorthand for an interface with exactly one method, such as `Function`, `Predicate` or `Supplier`.",
        [[`static <T extends Comparable<T>> T max(List<T> list) {
    T best = list.get(0);
    for (T x : list) if (x.compareTo(best) > 0) best = x;
    return best;
}

public static void main(String[] args) {
    System.out.println(max(List.of(3, 9, 4)) + " " + max(List.of("a", "c", "b")));

    Function<Integer, Integer> twice = x -> x * 2;
    Predicate<String> empty = String::isEmpty;
    System.out.println(twice.andThen(x -> x + 1).apply(5) + " " + empty.negate().test("x"));
}`, `9 c
11 true`]]]
    ]],
    ["Lỗi, file, đa luồng", "Errors, files, threads", [
      ["Exception", "Exceptions",
        "Checked exception như `IOException` bắt buộc phải bắt hoặc khai báo `throws`. Unchecked như `IllegalArgumentException` thì không. `try` có ngoặc tự đóng tài nguyên khi xong, kể cả khi lỗi. Đừng bắt `Exception` rồi bỏ trống.",
        "Checked exceptions such as `IOException` must be caught or declared with `throws`; unchecked ones such as `IllegalArgumentException` needn't be. `try` with parentheses closes resources afterwards, even on failure. Never catch `Exception` and ignore it.",
        [[`static class Conn implements AutoCloseable {
    void send(String s) { if (s.isEmpty()) throw new IllegalStateException("empty"); System.out.println("sent " + s); }
    public void close() { System.out.println("closed"); }
}

public static void main(String[] args) {
    try (var c = new Conn()) {
        c.send("a");
        c.send("");
    } catch (IllegalStateException e) {
        System.out.println("error: " + e.getMessage());
    } finally {
        System.out.println("done");
    }
}`, `sent a
closed
error: empty
done`]]],
      ["Đọc và ghi file", "Reading and writing files",
        "Dùng `Path` và `Files` trong `java.nio.file`, mặc định UTF-8. File lớn thì đọc từng dòng bằng `Files.lines` trong `try` để tự đóng.",
        "Use `Path` and `Files` from `java.nio.file`; the default is UTF-8. For large files stream lines with `Files.lines` inside a `try` so it closes.",
        [[`Path file = Files.createTempFile("notes", ".txt");
Files.writeString(file, "line 1\\nline 2\\n");
Files.writeString(file, "line 3\\n", StandardOpenOption.APPEND);

try (var lines = Files.lines(file)) {
    System.out.println(lines.filter(l -> !l.endsWith("2")).toList());
}
Files.delete(file);
System.out.println(Files.exists(file));`, `[line 1, line 3]
false`]]],
      ["Thread và virtual thread", "Threads and virtual threads",
        "Đừng tạo thread bằng tay mà giao việc cho `ExecutorService`. Virtual thread (Java 21) rất nhẹ, tạo hàng trăm nghìn cũng được, hợp với việc chờ I/O. Dữ liệu dùng chung phải bảo vệ bằng `synchronized`, `AtomicInteger` hoặc collection trong `java.util.concurrent`.",
        "Don't create threads by hand; give work to an `ExecutorService`. Virtual threads (Java 21) are light enough to create by the hundred thousand and suit I/O waits. Protect shared data with `synchronized`, `AtomicInteger` or the collections in `java.util.concurrent`.",
        [[`var total = new java.util.concurrent.atomic.AtomicInteger();
try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
    Future<String> f = pool.submit(() -> { Thread.sleep(50); return "loaded"; });
    for (int i = 0; i < 1000; i++) pool.submit(total::incrementAndGet);
    System.out.println(f.get());
}
System.out.println(total.get());

System.out.println(CompletableFuture.supplyAsync(() -> 20).thenApply(x -> x + 1).join());`, `loaded
1000
21`]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Maven và Gradle", "Maven and Gradle",
        "Hai công cụ build phổ biến: tải thư viện từ Maven Central, biên dịch, test, đóng gói `.jar`. Maven khai báo bằng XML, Gradle bằng Kotlin hoặc Groovy và build nhanh hơn. Luôn chạy qua wrapper `./mvnw` hoặc `./gradlew` để cả nhóm dùng cùng phiên bản.",
        "The two main build tools fetch libraries from Maven Central, compile, test and package a `.jar`. Maven uses XML; Gradle uses Kotlin or Groovy and builds faster. Always run the `./mvnw` or `./gradlew` wrapper so the whole team uses one version.",
        [[`./gradlew build         # compile, test, package
./gradlew test
./mvnw package
java -jar target/app.jar`, "", "sh"]]],
      ["API với Spring Boot", "An API with Spring Boot",
        "Spring Boot là lựa chọn phổ biến nhất cho backend Java. Annotation khai báo đường dẫn, Spring tự tạo object và truyền phụ thuộc qua constructor.",
        "Spring Boot is the most common choice for Java backends. Annotations declare routes, and Spring creates objects and passes dependencies through the constructor.",
        [[`record NewUser(@NotBlank String name) {}

@RestController
@RequestMapping("/users")
class UserController {
    private final UserRepository users;

    UserController(UserRepository users) { this.users = users; }

    @GetMapping("/{id}")
    User one(@PathVariable long id) {
        return users.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    User create(@Valid @RequestBody NewUser body) {
        return users.save(new User(body.name()));
    }
}`, ""]]],
      ["Test với JUnit", "Testing with JUnit",
        "Mỗi phương thức có `@Test` là một bài test độc lập. Dùng Mockito để giả lập phụ thuộc và Testcontainers khi cần database thật.",
        "Each method marked `@Test` is an independent test. Use Mockito to fake dependencies and Testcontainers when you need a real database.",
        [[`class CartTest {
    @Test
    void addsUpPrices() {
        var cart = new Cart();
        cart.add("pen", 2);
        cart.add("book", 10);
        assertEquals(12, cart.total());
    }

    @Test
    void rejectsNegativePrice() {
        assertThrows(IllegalArgumentException.class, () -> new Cart().add("x", -1));
    }
}`, ""]]]
    ]]
  ],
  csharp: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "C# biên dịch ra mã trung gian IL, runtime .NET dịch tiếp sang mã máy khi chạy. Từ C# 9 có thể viết lệnh ngay trong file, không cần class `Program`. Từ .NET 10 chạy được một file lẻ bằng `dotnet run app.cs`.",
        "C# compiles to intermediate language (IL), which the .NET runtime turns into machine code. Since C# 9 you can write statements directly in a file without a `Program` class. Since .NET 10, a single file runs with `dotnet run app.cs`.",
        [[`var name = "C#";
Console.WriteLine($"Hello {name}");`, `Hello C#`],
        [`dotnet new console -o MyApp
cd MyApp
dotnet run`, "", "sh"]]],
      ["Kiểu giá trị và kiểu tham chiếu", "Value and reference types",
        "`int`, `double`, `bool`, `struct`, `enum` là kiểu giá trị: gán là chép cả dữ liệu. `class`, `string`, mảng là kiểu tham chiếu: gán chỉ chép tham chiếu. Tính tiền thì dùng `decimal`, vì `double` có sai số nhị phân.",
        "`int`, `double`, `bool`, `struct` and `enum` are value types: assignment copies the data. `class`, `string` and arrays are reference types: assignment copies the reference. Use `decimal` for money, since `double` has binary rounding errors.",
        [[`int a = 5; int b = a; b++;
int[] x = [1, 2]; int[] y = x; y[0] = 9;
Console.WriteLine($"{a} {b} {x[0]}");

Console.WriteLine($"{7 / 2} {7 / 2.0} {0.1 + 0.2 == 0.3} {0.1m + 0.2m == 0.3m}");
Console.WriteLine(int.TryParse("4x", out var n) ? n : -1);`, `5 6 9
3 3.5 False True
-1`]]],
      ["Chuỗi", "Strings",
        "`$\"...\"` chèn biểu thức kèm định dạng. `==` so sánh nội dung chuỗi. `\"\"\"` cho chuỗi nhiều dòng không cần escape. Nối nhiều lần thì dùng `StringBuilder`.",
        "`$\"...\"` embeds expressions with formatting. `==` compares string contents. `\"\"\"` makes multi-line text without escaping. Use `StringBuilder` for repeated joins.",
        [[`string city = "tokyo";
Console.WriteLine($"{city.ToUpper()} {city[..3]} {city[^1]} {city.Contains("ky")}");
Console.WriteLine($"{1234.5:N2} | {5:D3} | {0.256:P0}");
Console.WriteLine(string.Join("-", "a,b,c".Split(',')));
Console.WriteLine("""
    {"name": "An"}
    """);`, `TOKYO tok o True
1,234.50 | 005 | 26 %
a-b-c
{"name": "An"}`]]],
      ["null và nullable", "null and nullable types",
        "Khi bật nullable, `string` nghĩa là không được null còn `string?` thì được, compiler cảnh báo chỗ có thể lỗi. `?.` dừng khi gặp null, `??` cho giá trị thay thế, `??=` gán nếu đang null.",
        "With nullable enabled, `string` means never null and `string?` may be, and the compiler warns where things could fail. `?.` stops at null, `??` gives a fallback and `??=` assigns if null.",
        [[`#nullable enable
string? nick = null;
Console.WriteLine(nick?.Length ?? 0);
nick ??= "guest";
Console.WriteLine(nick);

int? age = null;
Console.WriteLine($"{age.HasValue} {age.GetValueOrDefault(18)}");`, `0
guest
False 18`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if, switch, pattern matching", "if, switch, pattern matching",
        "`switch` dạng biểu thức trả về giá trị, khớp được theo kiểu, khoảng giá trị và thuộc tính. `_` là nhánh còn lại. `is` vừa kiểm tra vừa lấy biến.",
        "The `switch` expression returns a value and matches on types, ranges and properties. `_` catches the rest. `is` checks and extracts a variable at once.",
        [[`int score = 72;
string grade = score switch { >= 80 => "A", >= 65 => "B", _ => "C" };
Console.WriteLine(grade);

foreach (object o in new object[] { 42, "hi", new Point(0, 5), new int[] { 1, 2, 3 } })
    Console.WriteLine(o switch
    {
        int i when i > 40 => $"big {i}",
        string { Length: 2 } s => $"short {s}",
        Point(0, var y) => $"on axis {y}",
        int[] and [var first, ..] => $"starts with {first}",
        _ => "other"
    });

if ("text" is string t && t.Length > 3) Console.WriteLine(t);

record Point(int X, int Y);`, `B
big 42
short hi
on axis 5
starts with 1
text`]]],
      ["Vòng lặp", "Loops",
        "`foreach` duyệt mọi thứ cài `IEnumerable`. Không sửa danh sách trong lúc `foreach`, hãy dùng `RemoveAll`.",
        "`foreach` walks anything implementing `IEnumerable`. Don't modify a list during `foreach`; use `RemoveAll`.",
        [[`for (int i = 0; i < 3; i++) Console.Write($"{i} ");
foreach (var (item, i) in new[] { "a", "b" }.Select((v, i) => (v, i))) Console.Write($"{i}{item} ");

int n = 27, steps = 0;
while (n != 1) { n = n % 2 == 0 ? n / 2 : 3 * n + 1; steps++; }
Console.WriteLine(steps);

for (int i = 1; i <= 5; i++)
{
    if (i % 2 == 0) continue;
    if (i > 4) break;
    Console.WriteLine(i);
}`, `0 1 2 0a 1b 111
1
3`]]]
    ]],
    ["Collection và LINQ", "Collections and LINQ", [
      ["List, Dictionary, HashSet", "List, Dictionary, HashSet",
        "`List<T>` là mảng co giãn. `Dictionary` tra theo khóa, đọc khóa không có sẽ ném lỗi nên dùng `TryGetValue`. Cú pháp `[1, 2, ..other]` tạo được nhiều loại collection.",
        "`List<T>` is a growing array. `Dictionary` looks up by key; reading a missing key throws, so use `TryGetValue`. The `[1, 2, ..other]` syntax builds many collection types.",
        [[`List<int> nums = [3, 1, 2];
nums.Add(5);
nums.Sort();
nums.RemoveAll(x => x == 1);
int[] more = [0, .. nums];
Console.WriteLine($"{string.Join(",", more)} {nums.Count}");

var count = new Dictionary<string, int>();
foreach (var w in "to be or not to be".Split(' ')) count[w] = count.GetValueOrDefault(w) + 1;
Console.WriteLine(count["to"] + " " + count.TryGetValue("xyz", out _));

Console.WriteLine(new HashSet<int> { 1, 1, 2 }.Count);`, `0,2,3,5 3
2 False
2`]]],
      ["LINQ", "LINQ",
        "Truy vấn mọi collection bằng cùng một bộ phương thức. Truy vấn chỉ chạy khi duyệt tới, nên gọi `ToList` nếu cần giữ kết quả. Entity Framework dịch LINQ thành SQL.",
        "Queries any collection with the same set of methods. A query runs only when enumerated, so call `ToList` to keep results. Entity Framework translates LINQ into SQL.",
        [[`Item[] items = [new("pen", "office", 2), new("lamp", "home", 30), new("desk", "office", 90)];

Console.WriteLine(string.Join(", ", items.Where(i => i.Price > 10).OrderByDescending(i => i.Price).Select(i => i.Name)));
Console.WriteLine($"{items.Sum(i => i.Price)} {items.Any(i => i.Price > 50)} {items.MaxBy(i => i.Price)!.Name}");

foreach (var g in items.GroupBy(i => i.Type))
    Console.WriteLine($"{g.Key}: {g.Count()}");

record Item(string Name, string Type, decimal Price);`, `desk, lamp
122 True desk
office: 2
home: 1`]]]
    ]],
    ["Hàm và kiểu tự định nghĩa", "Functions and custom types", [
      ["Phương thức và delegate", "Methods and delegates",
        "Tham số có thể có giá trị mặc định và gọi theo tên. Tuple trả về nhiều giá trị. `Func` là kiểu hàm có trả về, `Action` là hàm không trả về. Extension method thêm phương thức cho kiểu có sẵn.",
        "Parameters can have defaults and be passed by name. Tuples return several values. `Func` is a function type with a result and `Action` one without. Extension methods add methods to existing types.",
        [[`static (int Min, int Max) Range(params int[] v) => (v.Min(), v.Max());
static string Greet(string name, string prefix = "Hi") => $"{prefix} {name}";

var (min, max) = Range(3, 9, 4);
Console.WriteLine($"{min} {max} {Greet(prefix: "Yo", name: "An")}");

Func<int, int> twice = x => x * 2;
Action<string> log = m => Console.WriteLine($"[{m}]");
log(twice(21).ToString());
Console.WriteLine("hello world".WordCount());

static class Ext { public static int WordCount(this string s) => s.Split(' ').Length; }`, `3 9 Yo An
[42]
2`]]],
      ["Class và property", "Classes and properties",
        "Property trông như trường nhưng đứng sau là `get` và `set`. `init` chỉ cho gán lúc khởi tạo, `required` bắt buộc phải gán. Constructor có thể khai báo ngay sau tên class.",
        "A property looks like a field but is backed by `get` and `set`. `init` allows assignment only at creation, and `required` forces it. A constructor can be declared right after the class name.",
        [[`var acc = new Account("An") { Currency = "USD" };
acc.Deposit(50);
Console.WriteLine($"{acc.Owner} {acc.Balance} {acc.Currency}");

class Account(string owner)
{
    public string Owner { get; } = owner;
    public decimal Balance { get; private set; }
    public required string Currency { get; init; }

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        Balance += amount;
    }
}`, `An 50 USD`]]],
      ["Interface, kế thừa", "Interfaces and inheritance",
        "Chỉ phương thức `virtual` hoặc `abstract` mới ghi đè được bằng `override`. Kế thừa một class, cài nhiều interface. Tên interface bắt đầu bằng `I` theo quy ước.",
        "Only `virtual` or `abstract` methods can be overridden with `override`. A class extends one class and implements many interfaces. By convention interface names start with `I`.",
        [[`List<IShape> shapes = [new Square(2), new Room(3)];
foreach (var s in shapes) Console.WriteLine($"{s.Name} {s.Area()}");

interface IShape { double Area(); string Name { get; } }

class Square(double side) : IShape
{
    public double Area() => side * side;
    public virtual string Name => "Square";
}
class Room(double side) : Square(side)
{
    public override string Name => "Room, a " + base.Name;
}`, `Square 4
Room, a Square 9`]]],
      ["record, struct, enum", "record, struct, enum",
        "`record` so sánh theo giá trị, in ra đẹp, và tạo bản sao có sửa bằng `with`. `record struct` là bản kiểu giá trị, không cấp phát trên heap. `enum` đặt tên cho tập hằng số.",
        "A `record` compares by value, prints nicely and makes a changed copy using `with`. A `record struct` is the value-type version with no heap allocation. An `enum` names a set of constants.",
        [[`var a = new User("An", 20);
var b = a with { Age = 21 };
Console.WriteLine($"{b} {a == new User("An", 20)}");

var p = new Vec(1, 2);
Console.WriteLine($"{p + new Vec(3, 4)} {Level.High} {(int)Level.High}");

record User(string Name, int Age);
readonly record struct Vec(int X, int Y)
{
    public static Vec operator +(Vec l, Vec r) => new(l.X + r.X, l.Y + r.Y);
}
enum Level { Low = 1, High = 5 }`, `User { Name = An, Age = 21 } True
Vec { X = 4, Y = 6 } High 5`]]],
      ["Generic", "Generics",
        "Khác Java, kiểu generic của C# còn nguyên lúc chạy, nên `List<int>` không phải bọc số thành object. `where` ràng buộc kiểu phải có gì.",
        "Unlike Java, C# keeps generic types at runtime, so `List<int>` doesn't box numbers into objects. `where` constrains what a type must provide.",
        [[`static T Largest<T>(IEnumerable<T> list) where T : IComparable<T>
{
    using var e = list.GetEnumerator();
    e.MoveNext();
    T best = e.Current;
    while (e.MoveNext()) if (e.Current.CompareTo(best) > 0) best = e.Current;
    return best;
}
Console.WriteLine($"{Largest([3, 9, 4])} {Largest(["a", "c", "b"])}");
Console.WriteLine(typeof(List<int>).GetGenericArguments()[0]);`, `9 c
System.Int32`]]]
    ]],
    ["Lỗi, tài nguyên, bất đồng bộ", "Errors, resources, async", [
      ["Exception và using", "Exceptions and using",
        "C# không có checked exception. `using` gọi `Dispose` khi ra khỏi phạm vi, dùng cho file, kết nối. Ném lại lỗi bằng `throw;` để giữ stack trace, đừng viết `throw e;`.",
        "C# has no checked exceptions. `using` calls `Dispose` on leaving the scope, for files and connections. Rethrow with `throw;` to keep the stack trace, not `throw e;`.",
        [[`try
{
    using var c = new Conn();
    c.Send("a");
    c.Send("");
}
catch (InvalidOperationException e) when (e.Message == "empty")
{
    Console.WriteLine($"error: {e.Message}");
}
finally { Console.WriteLine("done"); }

class Conn : IDisposable
{
    public void Send(string s) => Console.WriteLine(s == "" ? throw new InvalidOperationException("empty") : $"sent {s}");
    public void Dispose() => Console.WriteLine("closed");
}`, `sent a
closed
error: empty
done`]]],
      ["async và await", "async and await",
        "Phương thức bất đồng bộ trả về `Task` hoặc `Task<T>`. `await` nhả thread trong lúc chờ. Chạy song song bằng `Task.WhenAll`. Đừng gọi `.Result` hay `.Wait()` vì có thể deadlock, và tránh `async void` ngoài hàm xử lý sự kiện.",
        "Asynchronous methods return `Task` or `Task<T>`. `await` frees the thread while waiting. Run things together with `Task.WhenAll`. Avoid `.Result` and `.Wait()`, which can deadlock, and avoid `async void` outside event handlers.",
        [[`async Task<string> Load(string name, int ms, CancellationToken ct = default)
{
    await Task.Delay(ms, ct);
    return name;
}

var all = await Task.WhenAll(Load("a", 60), Load("b", 30));
Console.WriteLine(string.Join(",", all));

using var cts = new CancellationTokenSource(20);
try { await Load("slow", 5000, cts.Token); }
catch (OperationCanceledException) { Console.WriteLine("timed out"); }`, `a,b
timed out`]]],
      ["File và JSON", "Files and JSON",
        "`File` có sẵn các hàm đọc ghi cả file, bản `Async` không chặn thread. `System.Text.Json` chuyển qua lại giữa object và JSON.",
        "`File` has helpers that read and write whole files, with non-blocking `Async` versions. `System.Text.Json` converts between objects and JSON.",
        [[`using System.Text.Json;

var path = Path.GetTempFileName();
await File.WriteAllTextAsync(path, JsonSerializer.Serialize(new User("An", 20)));
var text = await File.ReadAllTextAsync(path);
Console.WriteLine(text);

var user = JsonSerializer.Deserialize<User>(text)!;
Console.WriteLine(user.Name);
File.Delete(path);

record User(string Name, int Age);`, `{"Name":"An","Age":20}
An`]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Dự án và NuGet", "Projects and NuGet",
        "File `.csproj` khai báo phiên bản .NET và thư viện, thư viện tải từ NuGet. File `.sln` gom nhiều dự án. `dotnet publish` có thể đóng gói cả runtime để chạy trên máy không cài .NET.",
        "The `.csproj` file declares the .NET version and libraries, which come from NuGet. A `.sln` groups projects. `dotnet publish` can bundle the runtime so it runs without .NET installed.",
        [[`dotnet add package Dapper
dotnet build
dotnet test
dotnet watch run        # reload on save
dotnet publish -c Release -r linux-x64 --self-contained`, "", "sh"]]],
      ["API với ASP.NET Core", "An API with ASP.NET Core",
        "Minimal API khai báo endpoint ngay trong `Program.cs`. Dịch vụ đăng ký vào container rồi được truyền vào handler qua tham số.",
        "Minimal APIs declare endpoints right in `Program.cs`. Services are registered in a container and passed to handlers as parameters.",
        [[`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Db")));
var app = builder.Build();

app.MapGet("/users/{id:int}", async (int id, AppDb db) =>
    await db.Users.FindAsync(id) is { } user ? Results.Ok(user) : Results.NotFound());

app.MapPost("/users", async (NewUser body, AppDb db) =>
{
    var user = new User { Name = body.Name };
    db.Users.Add(user);
    await db.SaveChangesAsync();
    return Results.Created($"/users/{user.Id}", user);
});

app.Run();

record NewUser(string Name);`, ""]]],
      ["Script trong Unity", "Scripts in Unity",
        "Unity dùng C# cho logic game. Class kế thừa `MonoBehaviour` và gắn vào object. `Update` chạy mỗi khung hình, nên nhân với `Time.deltaTime` để tốc độ không phụ thuộc FPS.",
        "Unity uses C# for game logic. A class extends `MonoBehaviour` and is attached to an object. `Update` runs every frame, so multiply by `Time.deltaTime` to keep speed independent of FPS.",
        [[`using UnityEngine;

public class Player : MonoBehaviour
{
    [SerializeField] float speed = 5f;
    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();

    void Update()
    {
        float x = Input.GetAxis("Horizontal");
        transform.Translate(x * speed * Time.deltaTime, 0, 0);
    }

    void OnCollisionEnter(Collision hit)
    {
        if (hit.gameObject.CompareTag("Enemy")) Destroy(gameObject);
    }
}`, ""]]]
    ]]
  ],
  go: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "File thuộc một `package`, chương trình chạy từ hàm `main` trong `package main`. `go run` chạy thử, `go build` ra một file chạy duy nhất, không cần cài gì thêm trên server. Import hay biến không dùng tới là lỗi biên dịch. Các ví dụ sau bỏ dòng `package` và `import` cho ngắn.",
        "Files belong to a `package`, and a program starts at `main` in `package main`. `go run` tries it out and `go build` produces a single executable that needs nothing else on the server. Unused imports and variables are compile errors. Later examples leave out the `package` and `import` lines.",
        [[`package main

import "fmt"

func main() {
	name := "Go"
	fmt.Println("Hello", name)
}`, `Hello Go`]]],
      ["Biến và kiểu", "Variables and types",
        "`:=` khai báo và suy ra kiểu, chỉ dùng trong hàm. Biến chưa gán có giá trị không: `0`, `\"\"`, `false`, `nil`. Go không tự ép kiểu, kể cả giữa `int` và `float64`.",
        "`:=` declares and infers the type, inside functions only. Unassigned variables hold a zero value: `0`, `\"\"`, `false` or `nil`. Go never converts types for you, not even between `int` and `float64`.",
        [[`const Max = 100

func main() {
	var count int
	var name string
	x, y := 7, 2
	fmt.Println(count, name == "", x/y, float64(x)/float64(y), x%y)

	x, y = y, x
	fmt.Printf("%d %d %T %v\\n", x, y, 3.5, Max)
}`, `0 true 3 3.5 1
2 7 float64 100`]]],
      ["Chuỗi, byte, rune", "Strings, bytes, runes",
        "Chuỗi là dãy byte UTF-8 không sửa được. `len` đếm byte chứ không đếm ký tự. Duyệt bằng `range` cho ra từng `rune`, tức một ký tự Unicode. Gói `strings` có các hàm xử lý, `strconv` chuyển đổi số.",
        "A string is an immutable run of UTF-8 bytes. `len` counts bytes, not characters. `range` yields `rune`s, each a Unicode code point. The `strings` package has helpers and `strconv` converts numbers.",
        [[`func main() {
	s := "Hà Nội"
	fmt.Println(len(s), len([]rune(s)), s[:1])
	fmt.Println(strings.ToUpper(s), strings.Split("a,b,c", ","), strings.Contains(s, "Nội"))

	n, err := strconv.Atoi("4x")
	fmt.Println(n, err)

	var b strings.Builder
	for i := range 3 {
		fmt.Fprintf(&b, "%d;", i)
	}
	fmt.Println(b.String())
}`, `9 6 H
HÀ NỘI [a b c] true
0 strconv.Atoi: parsing "4x": invalid syntax
0;1;2;`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và switch", "if and switch",
        "Không có ngoặc tròn quanh điều kiện, ngoặc nhọn là bắt buộc. `if` có thể kèm câu lệnh khai báo, biến chỉ sống trong khối đó. `switch` không rơi xuống nhánh dưới và có thể bỏ trống giá trị để thay chuỗi if-else.",
        "No parentheses around conditions, and braces are required. `if` can include a short statement whose variable lives only in that block. `switch` doesn't fall through, and with no value it replaces an if-else chain.",
        [[`func grade(score int) string {
	switch {
	case score >= 80:
		return "A"
	case score >= 65:
		return "B"
	default:
		return "C"
	}
}

func main() {
	if g := grade(72); g != "C" {
		fmt.Println("pass", g)
	}
	switch day := "SAT"; day {
	case "SAT", "SUN":
		fmt.Println("rest")
	}
}`, `pass B
rest`]]],
      ["for", "for",
        "Go chỉ có một từ khóa lặp là `for`: dạng đầy đủ, dạng chỉ có điều kiện như `while`, dạng vô hạn, và `range`. Từ Go 1.22 có `range` trên số nguyên, và mỗi lượt lặp có biến riêng.",
        "Go has a single loop keyword, `for`: the full form, a condition-only form like `while`, an infinite one, and `range`. Since Go 1.22 you can `range` over an integer, and each iteration gets its own variable.",
        [[`func main() {
	for i := 0; i < 3; i++ {
		fmt.Print(i, " ")
	}
	for i, v := range []string{"a", "b"} {
		fmt.Print(i, v, " ")
	}
	n, steps := 27, 0
	for n != 1 {
		if n%2 == 0 {
			n /= 2
		} else {
			n = 3*n + 1
		}
		steps++
	}
	fmt.Println(steps)
}`, `0 1 2 0a 1b 111`]]]
    ]],
    ["Dữ liệu", "Data", [
      ["Slice", "Slices",
        "Slice là cửa sổ nhìn vào một mảng: gồm con trỏ, độ dài, sức chứa. `append` trả về slice mới nên phải gán lại. Cắt slice không chép dữ liệu, sửa phần cắt là sửa cả bản gốc; cần bản riêng thì dùng `slices.Clone`.",
        "A slice is a window onto an array: a pointer, a length and a capacity. `append` returns a new slice, so assign it back. Slicing copies nothing, so editing the part edits the original; use `slices.Clone` for a separate copy.",
        [[`func main() {
	nums := []int{3, 1, 2}
	nums = append(nums, 5)
	part := nums[1:3]
	part[0] = 99
	fmt.Println(nums, part, len(part), cap(part))

	own := slices.Clone(nums)
	slices.Sort(own)
	fmt.Println(own, nums[0], slices.Contains(own, 5))

	buf := make([]int, 0, 10) // length 0, capacity 10
	fmt.Println(len(buf), cap(buf))
}`, `[3 99 2 5] [99 2] 2 5
[2 3 5 99] 3 true
0 10`]]],
      ["Map", "Maps",
        "Tra khóa không có sẽ trả về giá trị không, dùng dạng hai biến để biết có thật hay không. Thứ tự duyệt map là ngẫu nhiên, muốn cố định thì sắp xếp khóa. Ghi vào map `nil` sẽ panic.",
        "A missing key returns the zero value; use the two-variable form to know whether it exists. Map iteration order is random, so sort the keys if you need it fixed. Writing to a `nil` map panics.",
        [[`func main() {
	count := map[string]int{}
	for _, w := range strings.Fields("to be or not to be") {
		count[w]++
	}
	v, ok := count["xyz"]
	fmt.Println(count["to"], v, ok, len(count))

	delete(count, "or")
	for _, k := range slices.Sorted(maps.Keys(count)) {
		fmt.Print(k, "=", count[k], " ")
	}
}`, `2 0 false 4
be=2 not=1 to=2`]]],
      ["Struct và phương thức", "Structs and methods",
        "Go không có class. Phương thức là hàm gắn với một kiểu qua receiver. Receiver con trỏ `*T` mới sửa được dữ liệu gốc. Tên viết hoa thì package khác dùng được, viết thường thì không. Nhúng struct để dùng lại thay cho kế thừa.",
        "Go has no classes. A method is a function attached to a type through a receiver. Only a pointer receiver `*T` can change the original. Capitalised names are visible to other packages, lower-case ones aren't. Embed structs to reuse code instead of inheriting.",
        [[`type Account struct {
	Owner   string
	balance int
}

func (a *Account) Deposit(n int) { a.balance += n }
func (a Account) Balance() int   { return a.balance }

type Premium struct {
	Account
	Level int
}

func main() {
	p := Premium{Account{Owner: "An"}, 3}
	p.Deposit(50)
	fmt.Println(p.Owner, p.Balance())
	fmt.Printf("%+v\\n", p)
}`, `An 50
{Account:{Owner:An balance:50} Level:3}`]]],
      ["Con trỏ", "Pointers",
        "`&` lấy địa chỉ, `*` đọc giá trị tại địa chỉ. Tham số luôn được chép, nên muốn hàm sửa biến của bạn thì truyền con trỏ. Không có phép cộng con trỏ như C, bộ nhớ do garbage collector dọn.",
        "`&` takes an address and `*` reads the value there. Arguments are always copied, so pass a pointer if a function should change your variable. There is no pointer arithmetic as in C, and the garbage collector frees memory.",
        [[`func byValue(n int)    { n++ }
func byPointer(n *int) { *n++ }

func main() {
	x := 1
	byValue(x)
	fmt.Println(x)
	byPointer(&x)
	fmt.Println(x)

	var p *int
	fmt.Println(p == nil)
}`, `1
2
true`]]]
    ]],
    ["Hàm, interface, lỗi", "Functions, interfaces, errors", [
      ["Hàm và defer", "Functions and defer",
        "Hàm trả về được nhiều giá trị và là giá trị truyền đi được. `defer` hoãn lời gọi tới khi hàm kết thúc, theo thứ tự ngược, thường để đóng file hoặc mở khóa.",
        "Functions can return several values and can be passed around. `defer` postpones a call until the function ends, in reverse order, usually to close a file or release a lock.",
        [[`func divmod(a, b int) (int, int) { return a / b, a % b }

func sum(nums ...int) (total int) {
	for _, n := range nums {
		total += n
	}
	return
}

func counter() func() int {
	n := 0
	return func() int { n++; return n }
}

func main() {
	defer fmt.Println("last")
	defer fmt.Println("second to last")

	q, r := divmod(7, 2)
	next := counter()
	fmt.Println(q, r, sum(1, 2, 3), next(), next())
}`, `3 1 6 1 2
second to last
last`]]],
      ["Interface", "Interfaces",
        "Một kiểu tự động thỏa interface khi có đủ phương thức, không cần khai báo. Interface nên nhỏ, một hai phương thức. Lấy lại kiểu cụ thể bằng type switch. `any` nhận mọi giá trị.",
        "A type satisfies an interface automatically when it has the methods; nothing is declared. Keep interfaces small, one or two methods. Recover the concrete type with a type switch. `any` accepts every value.",
        [[`type Shape interface{ Area() float64 }

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

func (s Square) Area() float64 { return s.Side * s.Side }
func (r Rect) Area() float64   { return r.W * r.H }
func (r Rect) String() string  { return fmt.Sprintf("%vx%v", r.W, r.H) }

func main() {
	for _, s := range []Shape{Square{2}, Rect{2, 3}} {
		switch v := s.(type) {
		case Square:
			fmt.Println("square", v.Side, s.Area())
		case fmt.Stringer:
			fmt.Println("printable", v, s.Area())
		}
	}
}`, `square 2 4
printable 2x3 6`]]],
      ["Xử lý lỗi", "Error handling",
        "Lỗi là giá trị trả về bình thường, kiểm tra ngay sau lời gọi. `%w` bọc lỗi gốc kèm ngữ cảnh. `errors.Is` so với một lỗi biết trước, `errors.As` lấy ra kiểu lỗi cụ thể. `panic` chỉ dành cho lỗi lập trình.",
        "Errors are ordinary return values, checked right after the call. `%w` wraps the cause with context. `errors.Is` compares with a known error and `errors.As` extracts a specific type. `panic` is only for programming mistakes.",
        [[`var ErrNotFound = errors.New("not found")

func find(id int) (string, error) {
	if id != 1 {
		return "", fmt.Errorf("find user %d: %w", id, ErrNotFound)
	}
	return "An", nil
}

func main() {
	if name, err := find(1); err == nil {
		fmt.Println(name)
	}
	_, err := find(7)
	fmt.Println(err)
	fmt.Println(errors.Is(err, ErrNotFound))
}`, `An
find user 7: not found
true`]]],
      ["Generic", "Generics",
        "Có từ Go 1.18. Tham số kiểu đặt trong ngoặc vuông, ràng buộc là một interface. Dùng cho hàm xử lý collection hoặc cấu trúc dữ liệu; phần lớn code Go vẫn không cần tới.",
        "Available since Go 1.18. Type parameters go in square brackets and constraints are interfaces. Use them for collection helpers and data structures; most Go code doesn't need them.",
        [[`func Map[T, U any](list []T, f func(T) U) []U {
	out := make([]U, 0, len(list))
	for _, v := range list {
		out = append(out, f(v))
	}
	return out
}

func Largest[T cmp.Ordered](first T, rest ...T) T {
	for _, v := range rest {
		first = max(first, v)
	}
	return first
}

func main() {
	fmt.Println(Map([]int{1, 2}, func(n int) string { return fmt.Sprint(n * 10) }))
	fmt.Println(Largest(3, 9, 4), Largest("a", "c"))
}`, `[10 20]
9 c`]]]
    ]],
    ["Chạy đồng thời", "Concurrency", [
      ["Goroutine và channel", "Goroutines and channels",
        "`go f()` chạy hàm trong một goroutine, nhẹ hơn thread nhiều. Channel chuyển dữ liệu giữa các goroutine: gửi sẽ chờ tới khi có người nhận, trừ khi channel có bộ đệm. Bên gửi đóng channel để báo hết dữ liệu.",
        "`go f()` runs a function in a goroutine, far lighter than a thread. Channels move data between goroutines: a send waits for a receiver unless the channel is buffered. The sender closes the channel to signal the end.",
        [[`func produce(n int, out chan<- int) {
	for i := range n {
		out <- i * i
	}
	close(out)
}

func main() {
	ch := make(chan int)
	go produce(4, ch)
	for v := range ch {
		fmt.Print(v, " ")
	}
	v, ok := <-ch
	fmt.Println(v, ok)
}`, `0 1 4 9 0 false`]]],
      ["WaitGroup và Mutex", "WaitGroup and Mutex",
        "`WaitGroup` chờ một nhóm goroutine xong; từ Go 1.25 có `wg.Go` cho gọn. `Mutex` bảo vệ dữ liệu dùng chung. Chạy test với `go test -race` để phát hiện hai goroutine tranh nhau một biến.",
        "`WaitGroup` waits for a group of goroutines; since Go 1.25 there is the shorter `wg.Go`. `Mutex` protects shared data. Run tests with `go test -race` to detect goroutines racing on a variable.",
        [[`func main() {
	var wg sync.WaitGroup
	var mu sync.Mutex
	total := 0
	for i := range 100 {
		wg.Go(func() {
			mu.Lock()
			defer mu.Unlock()
			total += i
		})
	}
	wg.Wait()
	fmt.Println(total)
}`, `4950`]]],
      ["select và context", "select and context",
        "`select` chờ nhiều channel, cái nào tới trước thì chạy nhánh đó. `context` truyền tín hiệu hủy và hạn thời gian qua các lớp hàm; luôn là tham số đầu tiên. Goroutine không có đường thoát sẽ bị rò rỉ.",
        "`select` waits on several channels and runs whichever is ready first. `context` carries cancellation and deadlines through your functions, always as the first parameter. A goroutine with no way out leaks.",
        [[`func slow(ctx context.Context) error {
	select {
	case <-time.After(5 * time.Second):
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Millisecond)
	defer cancel()
	fmt.Println(slow(ctx))
}`, `context deadline exceeded`]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Module và lệnh go", "Modules and the go command",
        "`go.mod` khai báo tên module và thư viện, `go.sum` ghi mã kiểm tra, cả hai đều commit. Mọi công cụ có sẵn trong lệnh `go`, gồm cả format và test. Thư mục `internal` chỉ module của bạn import được.",
        "`go.mod` declares the module name and libraries, `go.sum` records checksums, and both are committed. Every tool is part of the `go` command, including formatting and tests. Only your own module can import from an `internal` directory.",
        [[`go mod init example.com/app
go get github.com/jackc/pgx/v5
go mod tidy
gofmt -w .
go vet ./...
GOOS=linux GOARCH=arm64 go build -o app ./cmd/app`, "", "sh"]]],
      ["JSON", "JSON",
        "Chỉ trường viết hoa mới được xuất ra JSON. Tag đặt tên khóa, `omitempty` bỏ qua giá trị rỗng.",
        "Only capitalised fields are exported to JSON. Tags set the key name, and `omitempty` skips empty values.",
        [[`type User struct {
	Name  string \`json:"name"\`
	Email string \`json:"email,omitempty"\`
	age   int
}

func main() {
	out, _ := json.Marshal(User{Name: "An", age: 20})
	fmt.Println(string(out))

	var u User
	err := json.Unmarshal([]byte(\`{"name":"Binh","email":"b@example.com"}\`), &u)
	fmt.Println(u.Name, u.Email, err)
}`, `{"name":"An"}
Binh b@example.com <nil>`]]],
      ["HTTP server", "An HTTP server",
        "Thư viện chuẩn đủ để làm API: từ Go 1.22 router hiểu phương thức và tham số đường dẫn. Mỗi request chạy trong goroutine riêng. Ví dụ dùng `httptest` để gọi thử mà không mở cổng thật.",
        "The standard library is enough for an API: since Go 1.22 the router understands methods and path parameters. Each request runs in its own goroutine. The example uses `httptest` to call it without opening a real port.",
        [[`func routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"id": r.PathValue("id")})
	})
	return mux
}

func main() {
	// real server: http.ListenAndServe(":8080", routes())
	rec := httptest.NewRecorder()
	routes().ServeHTTP(rec, httptest.NewRequest("GET", "/users/7", nil))
	fmt.Print(rec.Code, " ", rec.Body)

	rec = httptest.NewRecorder()
	routes().ServeHTTP(rec, httptest.NewRequest("POST", "/users/7", nil))
	fmt.Println(rec.Code)
}`, `200 {"id":"7"}
405`]]],
      ["Test", "Testing",
        "File kết thúc bằng `_test.go`, hàm bắt đầu bằng `Test`. Kiểu viết quen thuộc là table test: một danh sách ca, chạy từng ca bằng `t.Run`.",
        "Files end in `_test.go` and functions start with `Test`. The usual style is a table test: a list of cases, each run with `t.Run`.",
        [[`func TestSlug(t *testing.T) {
	cases := map[string]string{
		"Hello World": "hello-world",
		"  a  b ":     "a-b",
	}
	for in, want := range cases {
		t.Run(in, func(t *testing.T) {
			if got := Slug(in); got != want {
				t.Errorf("Slug(%q) = %q, want %q", in, got, want)
			}
		})
	}
}`, ""]]]
    ]]
  ],
  c: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Preprocessor chép nội dung `#include` vào, compiler dịch từng file `.c` thành file object, linker ghép lại thành file chạy. `main` trả về `0` là thành công. Luôn bật cảnh báo vì compiler C cho qua rất nhiều code sai.",
        "The preprocessor pastes in `#include` files, the compiler turns each `.c` file into an object file, and the linker joins them into an executable. `main` returning `0` means success. Always enable warnings, because C compilers accept a lot of broken code.",
        [[`#include <stdio.h>

int main(void) {
    printf("Hello %s\\n", "C");
    return 0;
}`, `Hello C`],
        [`gcc -std=c17 -Wall -Wextra -g main.c -o main
./main`, "", "sh"]]],
      ["Biến và kiểu số", "Variables and number types",
        "Kích thước `int`, `long` tùy hệ thống; cần chắc chắn thì dùng `int32_t`, `uint64_t` trong `stdint.h`. Biến cục bộ chưa gán chứa giá trị rác. Số có dấu bị tràn là hành vi không xác định, số không dấu thì quay vòng.",
        "The size of `int` and `long` depends on the system; for certainty use `int32_t` and `uint64_t` from `stdint.h`. Uninitialised local variables hold garbage. Signed overflow is undefined behaviour, while unsigned wraps around.",
        [[`#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

int main(void) {
    int a = 7, b = 2;
    double half = a / (double)b;
    uint8_t byte = 255;
    byte++;
    bool ok = a > b;
    printf("%d %.1f %d %u %d\\n", a / b, half, a % b, byte, ok);
    printf("%zu %zu %zu\\n", sizeof(char), sizeof(int32_t), sizeof(double));
}`, `3 3.5 1 0 1
1 4 8`]]],
      ["printf và scanf", "printf and scanf",
        "Ký hiệu phải khớp kiểu: `%d` int, `%ld` long, `%f` double, `%c` ký tự, `%s` chuỗi, `%p` con trỏ, `%zu` cho `size_t`. Đừng dùng `%s` không giới hạn khi nhập, vì sẽ ghi tràn bộ nhớ; đọc cả dòng bằng `fgets` an toàn hơn.",
        "Format codes must match the types: `%d` int, `%ld` long, `%f` double, `%c` char, `%s` string, `%p` pointer and `%zu` for `size_t`. Never read with an unlimited `%s`, which can overflow memory; reading a line with `fgets` is safer.",
        [[`#include <stdio.h>

int main(void) {
    int day, month;
    if (sscanf("24/12", "%d/%d", &day, &month) == 2)
        printf("[%5d] [%-5d] [%05.1f] [%x]\\n", day, month, 3.14159, 255);
}`, `[   24] [12   ] [003.1] [ff]`]]],
      ["Phép tính, ép kiểu, math.h","Arithmetic, casts, math.h","Chia hai số nguyên sẽ bỏ phần lẻ, muốn giữ thì ép một số sang `double`. `%` lấy phần dư, với số âm thì kết quả cũng âm. `^` không phải lũy thừa, hãy dùng `pow`. Trên Linux cần thêm `-lm` khi biên dịch.","Dividing two integers drops the fraction; cast one to `double` to keep it. `%` gives the remainder, and it is negative for negative numbers. `^` is not a power, use `pow`. On Linux add `-lm` when compiling.",[["#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int sum = 17, count = 4;\n    printf(\"%d %.2f\\n\", sum / count, (double)sum / count);\n    printf(\"%d %d\\n\", 17 % 5, -17 % 5);\n\n    double x = 3, y = 4;\n    printf(\"%.1f %.1f\\n\", sqrt(x * x + y * y), pow(2, 10));\n    printf(\"%.0f %.0f %ld\\n\", floor(2.7), ceil(2.1), lround(2.5));\n\n    int n = 5;\n    n += 3;\n    n++;\n    printf(\"%d %d\\n\", n, n > 5 && n % 2 == 1);\n}","4 4.25\n2 -2\n5.0 1024.0\n2 3 3\n9 1"],["gcc -std=c17 main.c -o main -lm","","bash"]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và switch", "if and switch",
        "Số `0` là sai, khác `0` là đúng. Viết nhầm `=` thay cho `==` vẫn biên dịch được, cảnh báo `-Wall` sẽ bắt lỗi này. `switch` cần `break` ở mỗi nhánh.",
        "`0` is false and anything else is true. Writing `=` instead of `==` still compiles, but `-Wall` catches it. Each `switch` branch needs a `break`.",
        [[`#include <stdio.h>

int main(void) {
    int score = 72;
    char grade;
    if (score >= 80) grade = 'A';
    else if (score >= 65) grade = 'B';
    else grade = 'C';

    switch (grade) {
        case 'A':
        case 'B': puts("pass"); break;
        default: puts("retry");
    }
    puts(score % 2 ? "odd" : "even");
}`, `pass
even`]]],
      ["Vòng lặp", "Loops",
        "Có `for`, `while` và `do while`, dạng cuối luôn chạy ít nhất một lần. C không kiểm tra giới hạn mảng, vòng lặp đi quá một phần tử là lỗi rất hay gặp.",
        "There are `for`, `while` and `do while`, the last of which always runs at least once. C doesn't check array bounds, and looping one element too far is a classic bug.",
        [[`#include <stdio.h>

int main(void) {
    int nums[] = {3, 1, 2};
    size_t len = sizeof nums / sizeof nums[0];
    int sum = 0;
    for (size_t i = 0; i < len; i++) sum += nums[i];

    int n = 27, steps = 0;
    while (n != 1) { n = n % 2 ? 3 * n + 1 : n / 2; steps++; }
    printf("%d %d\\n", sum, steps);
}`, `6 111`]]],
      ["Vòng lặp lồng nhau","Nested loops","Vòng ngoài đi từng dòng, vòng trong in từng cột của dòng đó. Vẽ hình bằng dấu sao là cách luyện quen nhất: với mỗi dòng, hãy tính cần mấy dấu cách và mấy dấu sao.","The outer loop goes through rows and the inner loop prints the columns of that row. Drawing with stars is the classic practice: for each row, work out how many spaces and how many stars.",[["#include <stdio.h>\n\nint main(void) {\n    int n = 4;\n    for (int row = 1; row <= n; row++) {\n        for (int i = 0; i < n - row; i++) printf(\" \");\n        for (int i = 0; i < 2 * row - 1; i++) printf(\"*\");\n        printf(\"\\n\");\n    }\n\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 5; j++) printf(\"%4d\", i * j);\n        printf(\"\\n\");\n    }\n}","   *\n  ***\n *****\n*******\n   1   2   3   4   5\n   2   4   6   8  10\n   3   6   9  12  15"]]],
      ["Hàm và file header", "Functions and header files",
        "Hàm phải được khai báo trước khi gọi. File `.h` chứa khai báo, file `.c` chứa phần thân, và `#pragma once` tránh chép trùng. Tham số luôn được chép. `static` giới hạn hàm trong một file.",
        "A function must be declared before it is called. A `.h` file holds declarations and a `.c` file the bodies, with `#pragma once` preventing double inclusion. Arguments are always copied. `static` limits a function to one file.",
        [[`#include <stdio.h>

int gcd(int a, int b);            // declaration, usually in a .h file

static int square(int x) { return x * x; }

int main(void) {
    printf("%d %d\\n", gcd(48, 18), square(5));
}

int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`, `6 25`]]],
      ["Đệ quy","Recursion","Hàm đệ quy tự gọi lại chính nó với bài toán nhỏ hơn. Luôn cần điều kiện dừng, thiếu là chạy mãi tới khi hết stack. Tháp Hà Nội là ví dụ mà đệ quy ngắn gọn hơn vòng lặp nhiều.","A recursive function calls itself on a smaller problem. It always needs a stopping condition, or it runs until the stack is full. In the Tower of Hanoi, recursion is far shorter than loops.",[["#include <stdio.h>\n\nlong long factorial(int n) {\n    if (n <= 1) return 1;            // stop here\n    return n * factorial(n - 1);     // a smaller problem\n}\n\nint digits(int n) { return n < 10 ? 1 : 1 + digits(n / 10); }\n\nvoid hanoi(int n, char from, char to, char spare) {\n    if (n == 0) return;\n    hanoi(n - 1, from, spare, to);\n    printf(\"%d: %c -> %c\\n\", n, from, to);\n    hanoi(n - 1, spare, to, from);\n}\n\nint main(void) {\n    printf(\"%lld %d\\n\", factorial(10), digits(2026));\n    hanoi(2, 'A', 'C', 'B');\n}","3628800 4\n1: A -> B\n2: A -> C\n1: B -> C"]]]
    ]],
    ["Mảng", "Arrays", [
      ["Mảng một chiều","One-dimensional arrays","Mảng chứa nhiều giá trị cùng kiểu, đánh số từ `0` tới `n - 1`. Hai bài hay gặp nhất: tìm số lớn nhất và lớn thứ hai chỉ với một lượt duyệt, và đảo ngược mảng bằng cách đổi chỗ hai đầu.","An array holds many values of one type, numbered from `0` to `n - 1`. Two common tasks: finding the largest and second largest in a single pass, and reversing by swapping the two ends.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {7, 2, 9, 9, 4};\n    int n = sizeof a / sizeof a[0];\n\n    int max = a[0], second = -1;     // -1: none yet, numbers are >= 0\n    for (int i = 1; i < n; i++) {\n        if (a[i] > max) { second = max; max = a[i]; }\n        else if (a[i] < max && a[i] > second) second = a[i];\n    }\n    printf(\"max %d, second %d\\n\", max, second);\n\n    for (int i = 0; i < n / 2; i++) {\n        int t = a[i];\n        a[i] = a[n - 1 - i];\n        a[n - 1 - i] = t;\n    }\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n}","max 9, second 7\n4 9 9 2 7"]]],
      ["Đếm số lần xuất hiện","Counting occurrences","Dùng chính giá trị làm chỉ số của mảng đếm: gặp số 5 thì tăng `count[5]`. Nhanh hơn nhiều so với so từng cặp. Chỉ dùng được khi giá trị không âm và không quá lớn.","Use the value itself as an index into a counting array: on seeing 5, increase `count[5]`. Much faster than comparing every pair. It only works when values are non-negative and not too large.",[["#include <stdio.h>\n\n#define MAX 100\n\nint main(void) {\n    int a[] = {5, 3, 5, 9, 3, 5};\n    int n = sizeof a / sizeof a[0];\n    int count[MAX + 1] = {0};        // every slot starts at 0\n\n    for (int i = 0; i < n; i++) count[a[i]]++;\n\n    int best = 0;\n    for (int v = 0; v <= MAX; v++) {\n        if (count[v]) printf(\"%d appears %d times\\n\", v, count[v]);\n        if (count[v] > count[best]) best = v;\n    }\n    printf(\"most common: %d\\n\", best);\n}","3 appears 2 times\n5 appears 3 times\n9 appears 1 times\nmost common: 5"]]],
      ["Mảng hai chiều và ma trận","Two-dimensional arrays and matrices","`m[i][j]` là dòng `i`, cột `j`. Đường chéo chính có `i == j`, đường chéo phụ có `i + j == N - 1`. Đổi chỗ `m[i][j]` với `m[j][i]` sẽ biến dòng thành cột, gọi là chuyển vị.","`m[i][j]` is row `i`, column `j`. On the main diagonal `i == j`; on the other one `i + j == N - 1`. Swapping `m[i][j]` with `m[j][i]` turns rows into columns, called a transpose.",[["#include <stdio.h>\n\n#define N 3\n\nint main(void) {\n    int m[N][N] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 10}};\n    int main_sum = 0, anti_sum = 0;\n\n    for (int i = 0; i < N; i++) {\n        main_sum += m[i][i];\n        anti_sum += m[i][N - 1 - i];\n    }\n    printf(\"diagonals: %d %d\\n\", main_sum, anti_sum);\n\n    for (int i = 0; i < N; i++)\n        for (int j = i + 1; j < N; j++) {\n            int t = m[i][j];\n            m[i][j] = m[j][i];\n            m[j][i] = t;\n        }\n\n    for (int i = 0; i < N; i++) {\n        for (int j = 0; j < N; j++) printf(\"%d \", m[i][j]);\n        printf(\"\\n\");\n    }\n}","diagonals: 16 15\n1 4 7\n2 5 8\n3 6 10"]]],
      ["Ma trận xoáy ốc","A spiral matrix","Giữ bốn biên trên, dưới, trái, phải. Đi hết một cạnh thì thu biên đó vào một ô, lặp lại tới khi các biên gặp nhau. Bài này luyện cách kiểm soát chỉ số rất tốt.","Keep four borders: top, bottom, left, right. After finishing a side, move that border in by one, and repeat until they meet. Good practice for controlling indexes.",[["#include <stdio.h>\n\n#define N 4\n\nint main(void) {\n    int m[N][N], value = 1;\n    int top = 0, bottom = N - 1, left = 0, right = N - 1;\n\n    while (top <= bottom && left <= right) {\n        for (int j = left; j <= right; j++) m[top][j] = value++;\n        top++;\n        for (int i = top; i <= bottom; i++) m[i][right] = value++;\n        right--;\n        for (int j = right; j >= left && top <= bottom; j--) m[bottom][j] = value++;\n        bottom--;\n        for (int i = bottom; i >= top && left <= right; i--) m[i][left] = value++;\n        left++;\n    }\n\n    for (int i = 0; i < N; i++) {\n        for (int j = 0; j < N; j++) printf(\"%3d\", m[i][j]);\n        printf(\"\\n\");\n    }\n}","  1  2  3  4\n 12 13 14  5\n 11 16 15  6\n 10  9  8  7"]]]
    ]],
    ["Số học", "Number theory", [
      ["Tách chữ số, số đối xứng","Digits and palindromes","`n % 10` lấy chữ số cuối, `n / 10` bỏ chữ số cuối. Lặp tới khi hết là đi qua mọi chữ số. Từ đó tính được tổng chữ số, đảo số, kiểm tra số đọc xuôi ngược như nhau.","`n % 10` takes the last digit and `n / 10` removes it. Repeat until nothing is left to visit every digit. That gives digit sums, reversed numbers and palindrome checks.",[["#include <stdio.h>\n\nint main(void) {\n    int n = 12321, sum = 0, reversed = 0;\n\n    for (int rest = n; rest > 0; rest /= 10) {\n        int digit = rest % 10;\n        sum += digit;\n        reversed = reversed * 10 + digit;\n    }\n    printf(\"sum %d, reversed %d\\n\", sum, reversed);\n    printf(\"%s\\n\", reversed == n ? \"palindrome\" : \"not a palindrome\");\n}","sum 9, reversed 12321\npalindrome"]]],
      ["Số nguyên tố và sàng","Primes and the sieve","Kiểm tra một số thì chỉ cần thử chia tới căn bậc hai của nó. Cần tất cả số nguyên tố trong một khoảng thì dùng sàng Eratosthenes: gặp số nguyên tố nào thì gạch hết các bội của nó.","To test one number, try divisors only up to its square root. To get every prime in a range, use the sieve of Eratosthenes: for each prime, cross out its multiples.",[["#include <stdio.h>\n#include <stdbool.h>\n\n#define MAX 50\n\nbool is_prime(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d <= n / d; d++)\n        if (n % d == 0) return false;\n    return true;\n}\n\nint main(void) {\n    printf(\"%d %d\\n\", is_prime(97), is_prime(91));\n\n    bool composite[MAX + 1] = {false};\n    for (int p = 2; p * p <= MAX; p++)\n        if (!composite[p])\n            for (int k = p * p; k <= MAX; k += p) composite[k] = true;\n\n    for (int i = 2; i <= MAX; i++) if (!composite[i]) printf(\"%d \", i);\n    printf(\"\\n\");\n}","1 0\n2 3 5 7 11 13 17 19 23 29 31 37 41 43 47"]]],
      ["Ước chung lớn nhất, thừa số nguyên tố","GCD and prime factors","Thuật toán Euclid thay `(a, b)` bằng `(b, a % b)` tới khi `b` bằng 0. Bội chung nhỏ nhất tính từ ước chung; chia trước rồi mới nhân để tránh tràn số. Phân tích thừa số thì chia dần cho 2, 3, 4...","Euclid's algorithm replaces `(a, b)` with `(b, a % b)` until `b` is 0. The least common multiple comes from the GCD; divide before multiplying to avoid overflow. To factorise, keep dividing by 2, 3, 4 and so on.",[["#include <stdio.h>\n\nlong long gcd(long long a, long long b) {\n    while (b != 0) {\n        long long r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint main(void) {\n    long long a = 48, b = 180;\n    printf(\"gcd %lld, lcm %lld\\n\", gcd(a, b), a / gcd(a, b) * b);\n\n    int n = 360;\n    printf(\"%d =\", n);\n    for (int p = 2; p <= n / p; p++)\n        while (n % p == 0) { printf(\" %d\", p); n /= p; }\n    if (n > 1) printf(\" %d\", n);\n    printf(\"\\n\");\n}","gcd 12, lcm 720\n360 = 2 2 2 3 3 5"]]],
      ["Lũy thừa nhanh","Fast exponentiation","Tính 3 mũ 1 tỷ mà chỉ cần khoảng 30 bước: mỗi bước bình phương cơ số và chia đôi số mũ. Lấy phần dư sau mỗi phép nhân để số không bị tràn. Mã hóa RSA dựa trên phép tính này.","3 to the power of one billion takes only about 30 steps: each one squares the base and halves the exponent. Taking the remainder after each multiplication prevents overflow. RSA encryption relies on this.",[["#include <stdio.h>\n\nlong long power(long long base, long long exp, long long mod) {\n    long long result = 1;\n    base %= mod;\n    while (exp > 0) {\n        if (exp % 2 == 1) result = result * base % mod;\n        base = base * base % mod;\n        exp /= 2;\n    }\n    return result;\n}\n\nint main(void) {\n    const long long MOD = 1000000007;\n    printf(\"%lld\\n\", power(2, 10, MOD));\n    printf(\"%lld\\n\", power(3, 1000000000, MOD));\n}","1024\n235939645"]]]
    ]],
    ["Con trỏ và bộ nhớ", "Pointers and memory", [
      ["Con trỏ", "Pointers",
        "Con trỏ là biến chứa địa chỉ. `&x` lấy địa chỉ, `*p` đọc hoặc ghi tại địa chỉ đó. Muốn hàm sửa được biến của nơi gọi thì truyền con trỏ. Đọc qua con trỏ `NULL` hoặc con trỏ đã giải phóng sẽ hỏng chương trình.",
        "A pointer is a variable holding an address. `&x` takes an address and `*p` reads or writes there. To let a function change the caller's variable, pass a pointer. Reading through `NULL` or a freed pointer breaks the program.",
        [[`#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 1, y = 2;
    int *p = &x;
    *p = 10;
    swap(&x, &y);
    printf("%d %d %d\\n", x, y, *p);
}`, `2 10 2`]]],
      ["Mảng và con trỏ", "Arrays and pointers",
        "Khi truyền vào hàm, mảng biến thành con trỏ tới phần tử đầu và mất thông tin độ dài, nên phải truyền độ dài kèm theo. `a[i]` chính là `*(a + i)`.",
        "Passed to a function, an array becomes a pointer to its first element and loses its length, so pass the length too. `a[i]` is exactly `*(a + i)`.",
        [[`#include <stdio.h>

int max(const int *a, size_t len) {
    int best = a[0];
    for (size_t i = 1; i < len; i++) if (a[i] > best) best = a[i];
    return best;
}

int main(void) {
    int a[4] = {3, 9, 4, 1};
    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d %d %d %d\\n", max(a, 4), *(a + 2), (int)(&a[3] - a), grid[1][2]);
}`, `9 4 3 6`]]],
      ["malloc và free", "malloc and free",
        "Biến cục bộ nằm trên stack và mất khi hàm kết thúc. Dữ liệu sống lâu hơn hoặc kích thước chưa biết thì xin trên heap bằng `malloc`, xong phải `free` đúng một lần. Quên là rò rỉ, dùng sau khi free là lỗ hổng bảo mật.",
        "Local variables live on the stack and vanish when the function ends. For data that outlives it or has an unknown size, ask the heap with `malloc` and `free` it exactly once. Forgetting leaks memory; using it after freeing is a security hole.",
        [[`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t len = 0, cap = 2;
    int *list = malloc(cap * sizeof *list);
    if (!list) return 1;

    for (int i = 0; i < 5; i++) {
        if (len == cap) {
            int *bigger = realloc(list, (cap *= 2) * sizeof *list);
            if (!bigger) { free(list); return 1; }
            list = bigger;
        }
        list[len++] = i * i;
    }
    printf("%zu %zu %d\\n", len, cap, list[4]);
    free(list);
}`, `5 8 16`]]],
      ["Tìm lỗi bộ nhớ", "Finding memory errors",
        "Nhiều lỗi bộ nhớ vẫn chạy bình thường trên máy bạn rồi hỏng ở máy khác. Biên dịch với AddressSanitizer và UBSan khi phát triển để chương trình dừng ngay tại dòng sai. Valgrind làm việc tương tự mà không cần biên dịch lại.",
        "Many memory bugs run fine on your machine and fail on another. During development, compile with AddressSanitizer and UBSan so the program stops at the faulty line. Valgrind does something similar without recompiling.",
        [[`gcc -g -fsanitize=address,undefined main.c -o main && ./main
valgrind --leak-check=full ./main
gdb ./main`, "", "sh"]]]
    ]],
    ["Ký tự và chuỗi", "Characters and strings", [
      ["Ký tự và mã ASCII","Characters and ASCII codes","`char` thật ra là một số nhỏ: chữ `'a'` được lưu là 97. Vì vậy cộng trừ được, `'7' - '0'` cho ra số 7. Nháy đơn là một ký tự, nháy kép là chuỗi. Các hàm trong `ctype.h` cần `unsigned char`.","A `char` is really a small number: `'a'` is stored as 97. So you can do arithmetic, and `'7' - '0'` gives 7. Single quotes hold one character, double quotes a string. Functions in `ctype.h` need an `unsigned char`.",[["#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char c = 'a';\n    printf(\"%c %d %c\\n\", c, c, c + 1);\n    printf(\"%d\\n\", '7' - '0');\n\n    unsigned char k = 'q';\n    printf(\"%c %d %d\\n\", toupper(k), isalpha(k) != 0, isdigit(k) != 0);\n}","a 97 b\n7\nQ 1 0"]]],
      ["Chuỗi là mảng char","A string is a char array","C không có kiểu chuỗi riêng. Chuỗi là mảng `char` kết thúc bằng ký tự `'\\0'`, nên \"tokyo\" dài 5 nhưng chiếm 6 ô. Khai báo `char a[]` là bản sao sửa được, còn `const char *` trỏ tới chuỗi gốc, không được sửa.","C has no string type of its own. A string is a `char` array ending in `'\\0'`, so \"tokyo\" has length 5 but takes 6 slots. `char a[]` is a copy you can change; `const char *` points at the original text, which you must not change.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[] = \"tokyo\";          // a copy you can change\n    const char *b = \"tokyo\";     // points at read-only text\n    a[0] = 'T';\n\n    printf(\"%s %s\\n\", a, b);\n    printf(\"%zu %zu\\n\", strlen(a), sizeof a);\n    printf(\"%d\\n\", a[5] == '\\0');\n}","Tokyo tokyo\n5 6\n1"]]],
      ["Nhập chuỗi từ bàn phím","Reading a string from the keyboard","`scanf(\"%s\")` dừng ở dấu cách và có thể ghi tràn bộ nhớ. Dùng `fgets` để đọc cả dòng và giới hạn độ dài. Nó giữ lại dấu xuống dòng, nên dùng `strcspn` để bỏ đi. Ví dụ này nhập Minh Anh.","`scanf(\"%s\")` stops at a space and can write past the end of memory. `fgets` reads the whole line with a length limit. It keeps the newline, so remove it with `strcspn`. This example types Minh Anh.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[32];\n    printf(\"Name: \");\n    if (!fgets(name, sizeof name, stdin)) return 1;\n    name[strcspn(name, \"\\n\")] = '\\0';\n    printf(\"Hello, %s!\\n\", name);\n}","Name: Hello, Minh Anh!"]]],
      ["Duyệt, đếm, đảo ngược","Looping, counting, reversing","Đi từng ký tự cho tới khi gặp `'\\0'`. Hàm nhận `char *` sẽ sửa thẳng vào chuỗi gốc. Đảo chuỗi bằng cách đổi chỗ ký tự đầu với ký tự cuối, rồi tiến dần vào giữa.","Walk through the characters until `'\\0'`. A function taking `char *` changes the original string. Reverse by swapping the first and last characters and moving towards the middle.",[["#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nvoid upper(char *s) {\n    for (; *s; s++) *s = (char)toupper((unsigned char)*s);\n}\n\nvoid reverse(char *s) {\n    size_t n = strlen(s);\n    for (size_t i = 0; i < n / 2; i++) {\n        char t = s[i];\n        s[i] = s[n - 1 - i];\n        s[n - 1 - i] = t;\n    }\n}\n\nint main(void) {\n    char s[] = \"hello world\";\n    int count = 0;\n    for (int i = 0; s[i] != '\\0'; i++)\n        if (s[i] == 'o') count++;\n\n    upper(s);\n    printf(\"%s %d\\n\", s, count);\n    reverse(s);\n    printf(\"%s\\n\", s);\n}","HELLO WORLD 2\nDLROW OLLEH"]]],
      ["Chép, nối, so sánh","Copying, joining, comparing","Không gán hay so sánh chuỗi bằng `=` và `==` được, vì `==` chỉ so địa chỉ. So sánh bằng `strcmp`, trả về `0` là bằng nhau. `strcpy` và `strcat` không kiểm tra độ dài, hãy dùng `snprintf`: nó cắt bớt cho vừa và cho biết độ dài cần có.","You can't assign or compare strings with `=` and `==`, since `==` only compares addresses. Use `strcmp`, where `0` means equal. `strcpy` and `strcat` don't check length, so use `snprintf`: it cuts the text to fit and tells you the length it needed.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[] = \"tokyo\";\n    char buf[8];\n    int need = snprintf(buf, sizeof buf, \"%s-%d\", name, 2026);\n    printf(\"%s %d\\n\", buf, need);\n    if (need >= (int)sizeof buf) puts(\"cut off\");\n\n    printf(\"%d %d\\n\", strcmp(name, \"tokyo\") == 0, strcmp(\"an\", \"binh\") < 0);\n}","tokyo-2 10\ncut off\n1 1"]]],
      ["Tìm và tách chuỗi","Searching and splitting","`strchr` tìm một ký tự, `strstr` tìm một đoạn, không thấy thì trả về `NULL`. `strtok` tách theo dấu phân cách nhưng ghi `'\\0'` thẳng vào chuỗi gốc, và bỏ qua phần rỗng như trong \"a,,b\".","`strchr` finds a character and `strstr` finds a piece of text; both return `NULL` if there is none. `strtok` splits on separators, but it writes `'\\0'` into the original string and skips empty parts, as in \"a,,b\".",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[] = \"An,20,Hanoi\";\n    printf(\"%s\\n\", strstr(line, \"20\"));\n    printf(\"%td\\n\", strchr(line, ',') - line);\n\n    for (char *part = strtok(line, \",\"); part; part = strtok(NULL, \",\"))\n        printf(\"[%s]\\n\", part);\n}","20,Hanoi\n2\n[An]\n[20]\n[Hanoi]"]]],
      ["Đổi chuỗi thành số","Turning a string into a number","`atoi` trả về 0 khi gặp chuỗi sai nên không phân biệt được với số 0 thật. `strtol` cho biết nó dừng ở đâu, nhờ vậy bắt được chuỗi thừa chữ, chuỗi rỗng và số quá lớn.","`atoi` returns 0 for bad text, so you can't tell it from a real 0. `strtol` reports where it stopped, which lets you catch extra letters, empty text and numbers that are too large.",[["#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n\nint parse(const char *s, long *out) {\n    char *end;\n    errno = 0;\n    *out = strtol(s, &end, 10);\n    return end != s && *end == '\\0' && errno == 0;\n}\n\nint main(void) {\n    const char *tests[] = {\"42\", \"42px\", \"\", \"99999999999999999999\"};\n    for (int i = 0; i < 4; i++) {\n        long n;\n        if (parse(tests[i], &n)) printf(\"%ld\\n\", n);\n        else printf(\"\\\"%s\\\" is not a valid number\\n\", tests[i]);\n    }\n}","42\n\"42px\" is not a valid number\n\"\" is not a valid number\n\"99999999999999999999\" is not a valid number"]]],
      ["Chuỗi tiếng Việt và UTF-8","Vietnamese text and UTF-8","Trong UTF-8, chữ có dấu chiếm 2 đến 3 byte, mà `strlen` đếm byte chứ không đếm chữ. Đảo hay cắt chuỗi theo từng `char` sẽ làm hỏng chữ có dấu. Đếm chữ thì bỏ qua các byte nối tiếp. Lưu file code bằng UTF-8, và nếu Windows hiện sai chữ thì gõ `chcp 65001`.","In UTF-8, accented letters take 2 to 3 bytes, and `strlen` counts bytes, not letters. Reversing or cutting char by char breaks them. To count letters, skip the continuation bytes. Save the source as UTF-8, and if Windows shows garbled text, run `chcp 65001`.",[["#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *s = \"Hà Nội\";\n    int letters = 0;\n    for (const char *p = s; *p; p++)\n        if ((*p & 0xC0) != 0x80) letters++;\n    printf(\"%zu %d\\n\", strlen(s), letters);\n}","9 6"]]]
    ]],
    ["Dữ liệu và file", "Data and files", [
      ["struct, enum, typedef", "struct, enum, typedef",
        "`struct` gom nhiều trường. Gán struct là chép toàn bộ, nên với struct lớn hãy truyền `const` con trỏ. `->` truy cập trường qua con trỏ. `enum` đặt tên cho hằng số nguyên.",
        "A `struct` groups fields. Assigning one copies all of it, so pass large ones by `const` pointer. `->` reaches a field through a pointer. An `enum` names integer constants.",
        [[`#include <stdio.h>

typedef enum { LOW, MID = 5, HIGH } Level;
typedef struct {
    const char *name;
    Level level;
} User;

void promote(User *u) { u->level = HIGH; }

int main(void) {
    User a = {.name = "An", .level = LOW};
    User b = a;
    promote(&b);
    printf("%s %d %d\\n", b.name, a.level, b.level);
}`, `An 0 6`]]],
      ["union","union","Các trường của `struct` nằm cạnh nhau, còn các trường của `union` nằm chung một chỗ, nên mỗi lúc chỉ giữ được một giá trị. Kích thước ít nhất bằng trường lớn nhất. `union` không nhớ đang giữ trường nào, vì vậy thường kèm một `enum` để đánh dấu. Hay gặp trong driver, vi điều khiển, giao thức mạng, trình thông dịch. C++ hiện đại thường dùng `std::variant` thay thế.","Fields of a `struct` sit side by side; fields of a `union` share the same place, so it holds only one value at a time. It is at least as large as its largest field. A `union` doesn't remember which field is in use, so it usually comes with an `enum` tag. Common in drivers, microcontrollers, network protocols and interpreters. Modern C++ usually uses `std::variant` instead.",[["#include <stdio.h>\n\ntypedef struct {\n    enum { INT, REAL, TEXT } type;   // says which field is in use\n    union {\n        int i;\n        double d;\n        const char *s;\n    };\n} Value;\n\nvoid show(Value v) {\n    switch (v.type) {\n        case INT:  printf(\"int %d\\n\", v.i); break;\n        case REAL: printf(\"real %.1f\\n\", v.d); break;\n        case TEXT: printf(\"text %s\\n\", v.s); break;\n    }\n}\n\nint main(void) {\n    Value list[] = {{INT, .i = 42}, {REAL, .d = 3.5}, {TEXT, .s = \"tokyo\"}};\n    for (int k = 0; k < 3; k++) show(list[k]);\n\n    union { int i; double d; char c[8]; } u;\n    printf(\"%zu\\n\", sizeof u);\n}","int 42\nreal 3.5\ntext tokyo\n8"]]],
      ["Mảng struct và sắp xếp","Arrays of structs and sorting","Mảng `struct` giống một bảng: mỗi phần tử là một dòng, mỗi trường là một cột. `qsort` sắp xếp được mọi kiểu, bạn chỉ cần đưa hàm so sánh hai phần tử. C không có class nên dữ liệu nằm trong `struct`, còn hàm viết riêng bên ngoài.","An array of `struct` is like a table: each element is a row, each field a column. `qsort` sorts any type; you supply a function that compares two elements. C has no classes, so data lives in a `struct` and functions are written separately.",[["#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char name[16];\n    double score;\n} Student;\n\nint by_score(const void *a, const void *b) {\n    double x = ((const Student *)a)->score, y = ((const Student *)b)->score;\n    return (x < y) - (x > y);        // highest first\n}\n\nint main(void) {\n    Student list[] = {{\"An\", 7.5}, {\"Binh\", 9.0}, {\"Chi\", 8.2}};\n    size_t n = sizeof list / sizeof list[0];\n\n    qsort(list, n, sizeof list[0], by_score);\n    for (size_t i = 0; i < n; i++)\n        printf(\"%-5s %.1f\\n\", list[i].name, list[i].score);\n}","Binh  9.0\nChi   8.2\nAn    7.5"]]],
      ["Danh sách liên kết", "A linked list",
        "Bài tập kinh điển để hiểu con trỏ: mỗi nút giữ dữ liệu và địa chỉ nút kế tiếp. Khi xóa phải lưu con trỏ kế tiếp trước khi `free`.",
        "The classic exercise for understanding pointers: each node holds data and the address of the next. When deleting, save the next pointer before calling `free`.",
        [[`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int value; struct Node *next; } Node;

Node *push(Node *head, int value) {
    Node *n = malloc(sizeof *n);
    if (!n) abort();
    *n = (Node){value, head};
    return n;
}

int main(void) {
    Node *head = NULL;
    for (int i = 1; i <= 3; i++) head = push(head, i);
    for (Node *n = head; n; n = n->next) printf("%d ", n->value);
    while (head) { Node *next = head->next; free(head); head = next; }
}`, `3 2 1`]]],
      ["Đọc và ghi file", "Reading and writing files",
        "`fopen` trả về `NULL` khi thất bại, lý do nằm trong `errno`. Luôn `fclose` để dữ liệu được ghi hết xuống đĩa. Thêm `b` vào chế độ mở khi làm việc với file nhị phân.",
        "`fopen` returns `NULL` on failure with the reason in `errno`. Always `fclose` so data reaches the disk. Add `b` to the mode for binary files.",
        [[`#include <stdio.h>
#include <string.h>
#include <errno.h>

int main(void) {
    FILE *f = tmpfile();              // or fopen("notes.txt", "w+")
    if (!f) return 1;
    fputs("line 1\\nline 2\\n", f);
    rewind(f);

    char line[64];
    while (fgets(line, sizeof line, f)) printf("> %s", line);
    fclose(f);

    if (!fopen("missing.txt", "r")) printf("%s\\n", strerror(errno));
}`, `> line 1
> line 2
No such file or directory`]]],
      ["File nhị phân","Binary files","`fwrite` ghi thẳng dữ liệu trong bộ nhớ xuống file, `fseek` nhảy tới đúng bản ghi mà không cần đọc từ đầu. Compiler có thể chèn byte đệm vào `struct`: ở đây 4 + 8 byte thành 16. Vì vậy file kiểu này chỉ nên đọc lại trên cùng loại máy.","`fwrite` writes memory straight to a file, and `fseek` jumps to a record without reading from the start. The compiler may add padding bytes to a `struct`: here 4 + 8 bytes become 16. So read such files back only on the same kind of machine.",[["#include <stdio.h>\n#include <stdint.h>\n\ntypedef struct { int32_t id; double score; } Record;\n\nint main(void) {\n    Record out[] = {{1, 7.5}, {2, 9.0}, {3, 8.2}};\n    FILE *f = fopen(\"data.bin\", \"wb+\");\n    if (!f) return 1;\n    if (fwrite(out, sizeof out[0], 3, f) != 3) return 1;\n\n    Record r;\n    fseek(f, (long)(1 * sizeof r), SEEK_SET);    // jump to the second record\n    if (fread(&r, sizeof r, 1, f) == 1) printf(\"%d %.1f\\n\", (int)r.id, r.score);\n\n    fseek(f, 0, SEEK_END);\n    printf(\"%ld bytes, %zu each\\n\", ftell(f), sizeof r);\n    fclose(f);\n}","2 9.0\n48 bytes, 16 each"]]],
      ["Con trỏ hàm và macro", "Function pointers and macros",
        "Con trỏ hàm cho phép truyền hành vi, như hàm so sánh của `qsort`. Macro chỉ thay thế văn bản trước khi biên dịch, nên phải bọc ngoặc mọi tham số; khi có thể hãy dùng `static inline` hoặc `enum`.",
        "Function pointers let you pass behaviour, such as the comparator for `qsort`. Macros are plain text replacement before compiling, so wrap every parameter in parentheses; prefer `static inline` or `enum` where possible.",
        [[`#include <stdio.h>
#include <stdlib.h>

#define BAD(x) x * 2
#define GOOD(x) ((x) * 2)

int ascending(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int nums[] = {30, 4, 12};
    qsort(nums, 3, sizeof *nums, ascending);
    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);
    printf("%d %d\\n", BAD(1 + 2), GOOD(1 + 2));
}`, `4 12 30
5 6`]]],
      ["Dự án nhiều file với CMake", "Multi-file projects with CMake",
        "CMake sinh ra file build cho Ninja, Make hoặc Visual Studio. C không có trình quản lý thư viện chính thức, thường dùng vcpkg hoặc Conan.",
        "CMake generates build files for Ninja, Make or Visual Studio. C has no official package manager; vcpkg and Conan are common choices.",
        [[`cmake_minimum_required(VERSION 3.20)
project(app C)
set(CMAKE_C_STANDARD 17)

add_executable(app src/main.c src/list.c)
target_include_directories(app PRIVATE include)
target_compile_options(app PRIVATE -Wall -Wextra)`, ""]]]
    ]],
    ["Thuật toán", "Algorithms", [
      ["Sắp xếp","Sorting","Sắp xếp chèn dễ viết và đủ nhanh với vài chục phần tử. Quicksort chọn một mốc, dồn số nhỏ sang trái, số lớn sang phải rồi làm tiếp từng bên, nên nhanh hơn hẳn với mảng lớn. Khi làm thật hãy dùng `qsort` có sẵn.","Insertion sort is easy to write and fast enough for a few dozen items. Quicksort picks a pivot, moves smaller values left and larger ones right, then repeats on each side, so it is far faster on large arrays. In real code use the built-in `qsort`.",[["#include <stdio.h>\n\nvoid insertion_sort(int *a, int n) {\n    for (int i = 1; i < n; i++) {\n        int x = a[i], j = i - 1;\n        while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = x;\n    }\n}\n\nvoid quick_sort(int *a, int left, int right) {\n    if (left >= right) return;\n    int pivot = a[left + (right - left) / 2], i = left, j = right;\n    while (i <= j) {\n        while (a[i] < pivot) i++;\n        while (a[j] > pivot) j--;\n        if (i <= j) { int t = a[i]; a[i++] = a[j]; a[j--] = t; }\n    }\n    quick_sort(a, left, j);\n    quick_sort(a, i, right);\n}\n\nvoid print(const int *a, int n) {\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n}\n\nint main(void) {\n    int a[] = {5, 2, 8, 1, 9}, b[] = {40, 10, 30, 10, 20, 50};\n    insertion_sort(a, 5);\n    quick_sort(b, 0, 5);\n    print(a, 5);\n    print(b, 6);\n}","1 2 5 8 9\n10 10 20 30 40 50"]]],
      ["Tìm kiếm nhị phân","Binary search","Mảng đã sắp xếp thì mỗi lần so với phần tử giữa sẽ bỏ được một nửa: một triệu phần tử chỉ mất khoảng 20 lần so. Hàm này trả về vị trí đầu tiên có giá trị từ `x` trở lên, nên đếm được cả số lần xuất hiện.","In a sorted array, each comparison with the middle item discards half: a million items take about 20 comparisons. This function returns the first position with a value of at least `x`, so it can also count occurrences.",[["#include <stdio.h>\n\n// First position whose value is >= x, or n if there is none.\nint lower_bound(const int *a, int n, int x) {\n    int left = 0, right = n;\n    while (left < right) {\n        int mid = left + (right - left) / 2;\n        if (a[mid] < x) left = mid + 1;\n        else right = mid;\n    }\n    return left;\n}\n\nint main(void) {\n    int a[] = {1, 3, 3, 3, 7, 9};\n    int n = sizeof a / sizeof a[0];\n\n    int i = lower_bound(a, n, 7);\n    printf(\"7 %s\\n\", i < n && a[i] == 7 ? \"found\" : \"missing\");\n    printf(\"first 3 at %d\\n\", lower_bound(a, n, 3));\n    printf(\"3 appears %d times\\n\", lower_bound(a, n, 4) - lower_bound(a, n, 3));\n}","7 found\nfirst 3 at 1\n3 appears 3 times"]]],
      ["Mảng cộng dồn","Prefix sums","Tính sẵn tổng từ đầu tới từng vị trí. Sau đó tổng của một đoạn bất kỳ chỉ là một phép trừ, dù đoạn dài bao nhiêu. Hợp khi mảng không đổi mà phải hỏi tổng nhiều lần.","Compute the running total up to each position once. After that, the sum of any range is a single subtraction, however long it is. Good when the array doesn't change but you ask for many sums.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {4, 2, 7, 1, 5};\n    int n = sizeof a / sizeof a[0];\n    long long prefix[6] = {0};       // prefix[i] = sum of the first i numbers\n\n    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];\n\n    int queries[][2] = {{0, 2}, {1, 3}, {0, 4}};\n    for (int q = 0; q < 3; q++) {\n        int l = queries[q][0], r = queries[q][1];\n        printf(\"sum %d..%d = %lld\\n\", l, r, prefix[r + 1] - prefix[l]);\n    }\n}","sum 0..2 = 13\nsum 1..3 = 10\nsum 0..4 = 19"]]],
      ["Cửa sổ trượt và hai con trỏ","Sliding window and two pointers","Cửa sổ trượt giữ tổng của `k` số liền nhau: tiến một bước thì cộng số mới, trừ số cũ. Hai con trỏ đi từ hai đầu mảng đã sắp xếp để tìm cặp có tổng cho trước. Cả hai chỉ cần duyệt mảng một lượt.","A sliding window keeps the sum of `k` neighbours: each step adds the new number and subtracts the old one. Two pointers move in from both ends of a sorted array to find a pair with a given sum. Both need only one pass.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {2, 1, 5, 1, 3, 2};\n    int n = sizeof a / sizeof a[0], k = 3;\n\n    int sum = 0;\n    for (int i = 0; i < k; i++) sum += a[i];\n    int best = sum;\n    for (int i = k; i < n; i++) {\n        sum += a[i] - a[i - k];      // one in, one out\n        if (sum > best) best = sum;\n    }\n    printf(\"best sum of %d in a row: %d\\n\", k, best);\n\n    int sorted[] = {1, 3, 4, 6, 8, 11}, left = 0, right = 5, target = 10;\n    while (left < right) {\n        int s = sorted[left] + sorted[right];\n        if (s == target) break;\n        if (s < target) left++;\n        else right--;\n    }\n    if (left < right) printf(\"%d + %d = %d\\n\", sorted[left], sorted[right], target);\n}","best sum of 3 in a row: 9\n4 + 6 = 10"]]],
      ["Đoạn con có tổng lớn nhất","The largest subarray sum","Thuật toán Kadane: tại mỗi vị trí, nếu tổng đang có là số dương thì nối tiếp, không thì bắt đầu lại từ đây. Nhớ lại giá trị lớn nhất từng gặp. Duyệt đúng một lượt.","Kadane's algorithm: at each position, extend the current sum if it is positive, otherwise start again here. Remember the largest value seen. It takes exactly one pass.",[["#include <stdio.h>\n\nint main(void) {\n    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};\n    int n = sizeof a / sizeof a[0];\n\n    int current = a[0], best = a[0];\n    for (int i = 1; i < n; i++) {\n        current = current > 0 ? current + a[i] : a[i];\n        if (current > best) best = current;\n    }\n    printf(\"%d\\n\", best);            // 4 - 1 + 2 + 1\n}","6"]]],
      ["Quy hoạch động","Dynamic programming","Chia bài toán lớn thành các bài nhỏ và lưu lại đáp án để dùng tiếp. Ví dụ đổi 10 đồng bằng các đồng 1, 5, 8: cứ lấy đồng to nhất trước thì mất 3 đồng (8 + 1 + 1), cách này tìm ra 2 đồng (5 + 5).","Split a big problem into smaller ones and store their answers for reuse. To make 10 from coins 1, 5 and 8, taking the largest first needs 3 coins (8 + 1 + 1); this method finds 2 (5 + 5).",[["#include <stdio.h>\n\nint main(void) {\n    int coins[] = {1, 5, 8}, amount = 10;\n    int least[11];                   // least[x] = fewest coins that make x\n\n    least[0] = 0;\n    for (int x = 1; x <= amount; x++) {\n        least[x] = x;                // worst case: all ones\n        for (int i = 0; i < 3; i++)\n            if (coins[i] <= x && least[x - coins[i]] + 1 < least[x])\n                least[x] = least[x - coins[i]] + 1;\n    }\n    printf(\"%d coins\\n\", least[amount]);\n}","2 coins"]]]
    ]],
    ["Cấu trúc dữ liệu tự viết", "Data structures by hand", [
      ["Ngăn xếp","Stacks","Vào sau ra trước, như chồng đĩa. Ứng dụng kinh điển là kiểm tra ngoặc: gặp ngoặc mở thì cất ngoặc đóng tương ứng, gặp ngoặc đóng thì lấy ra so. Lời gọi hàm và nút Undo cũng hoạt động theo kiểu này.","Last in, first out, like a pile of plates. The classic use is checking brackets: on an opening one, store its closing partner; on a closing one, take it out and compare. Function calls and Undo work this way too.",[["#include <stdio.h>\n#include <stdbool.h>\n\n#define MAX 100\n\ntypedef struct { char data[MAX]; int size; } Stack;\n\nbool push(Stack *s, char c) {\n    if (s->size == MAX) return false;\n    s->data[s->size++] = c;\n    return true;\n}\n\nchar pop(Stack *s) { return s->size ? s->data[--s->size] : '\\0'; }\n\nbool balanced(const char *text) {\n    Stack s = {.size = 0};\n    for (; *text; text++) {\n        if (*text == '(' && !push(&s, ')')) return false;\n        if (*text == '[' && !push(&s, ']')) return false;\n        if ((*text == ')' || *text == ']') && pop(&s) != *text) return false;\n    }\n    return s.size == 0;\n}\n\nint main(void) {\n    printf(\"%d %d %d\\n\", balanced(\"a[i] + (b)\"), balanced(\"([)]\"), balanced(\"((\"));\n}","1 0 0"]]],
      ["Hàng đợi vòng","Circular queues","Vào trước ra trước, như xếp hàng mua vé. Dùng `%` để quay về đầu mảng, nên không phải dồn phần tử mỗi lần lấy ra. Vi điều khiển hay dùng cấu trúc này để đệm dữ liệu nhận được.","First in, first out, like a ticket queue. `%` wraps back to the start of the array, so nothing has to shift on removal. Microcontrollers often buffer incoming data this way.",[["#include <stdio.h>\n#include <stdbool.h>\n\n#define CAP 3\n\ntypedef struct { int data[CAP]; int head, size; } Queue;\n\nbool enqueue(Queue *q, int x) {\n    if (q->size == CAP) return false;\n    q->data[(q->head + q->size++) % CAP] = x;\n    return true;\n}\n\nbool dequeue(Queue *q, int *out) {\n    if (q->size == 0) return false;\n    *out = q->data[q->head];\n    q->head = (q->head + 1) % CAP;\n    q->size--;\n    return true;\n}\n\nint main(void) {\n    Queue q = {.size = 0};\n    for (int i = 1; i <= 4; i++) printf(\"add %d: %d\\n\", i, enqueue(&q, i));\n\n    int x;\n    dequeue(&q, &x);\n    enqueue(&q, 5);\n    while (dequeue(&q, &x)) printf(\"%d \", x);\n    printf(\"\\n\");\n}","add 1: 1\nadd 2: 1\nadd 3: 1\nadd 4: 0\n2 3 5"]]],
      ["Cây nhị phân tìm kiếm","Binary search trees","Nút bên trái nhỏ hơn, nút bên phải lớn hơn, nên đi từ trái qua phải là ra thứ tự tăng dần. Chèn dữ liệu đã sắp sẵn sẽ làm cây lệch thành một đường dài và chậm đi; cây đỏ đen sinh ra để tránh việc đó.","Left children are smaller and right children larger, so walking left to right gives sorted order. Inserting already sorted data turns the tree into one long, slow line; red-black trees exist to prevent that.",[["#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int key; struct Node *left, *right; } Node;\n\nNode *insert(Node *root, int key) {\n    if (!root) {\n        Node *n = malloc(sizeof *n);\n        if (!n) abort();\n        *n = (Node){key, NULL, NULL};\n        return n;\n    }\n    if (key < root->key) root->left = insert(root->left, key);\n    else if (key > root->key) root->right = insert(root->right, key);\n    return root;\n}\n\nconst Node *find(const Node *n, int key) {\n    while (n && n->key != key) n = key < n->key ? n->left : n->right;\n    return n;\n}\n\nvoid print(const Node *n) {\n    if (!n) return;\n    print(n->left);\n    printf(\"%d \", n->key);\n    print(n->right);\n}\n\nvoid destroy(Node *n) {\n    if (!n) return;\n    destroy(n->left);\n    destroy(n->right);\n    free(n);\n}\n\nint main(void) {\n    int keys[] = {5, 2, 8, 1, 9, 2};\n    Node *root = NULL;\n    for (int i = 0; i < 6; i++) root = insert(root, keys[i]);\n    print(root);\n    printf(\"\\n%d %d\\n\", find(root, 8) != NULL, find(root, 7) != NULL);\n    destroy(root);\n}","1 2 5 8 9\n1 0"]]],
      ["Bảng băm","Hash tables","Biến khóa thành một số rồi dùng số đó làm vị trí, nên tìm gần như ngay lập tức. Hai khóa trùng chỗ thì dò sang ô kế tiếp. Bảng phải luôn còn ô trống, bản thật sẽ tự mở rộng. `dict` của Python cũng là bảng băm.","Turn a key into a number and use it as a position, so lookup is almost instant. If two keys collide, try the next slot. The table must always keep empty slots; real ones grow by themselves. Python's `dict` is a hash table too.",[["#include <stdio.h>\n#include <string.h>\n\n#define SIZE 64                      // a power of two, never let it fill up\n\ntypedef struct { const char *key; int value; } Slot;\n\nunsigned hash(const char *s) {\n    unsigned h = 2166136261u;        // FNV-1a\n    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;\n    return h;\n}\n\nint *get(Slot *table, const char *key) {\n    unsigned i = hash(key) % SIZE;\n    while (table[i].key && strcmp(table[i].key, key) != 0) i = (i + 1) % SIZE;\n    table[i].key = key;\n    return &table[i].value;\n}\n\nint main(void) {\n    Slot table[SIZE] = {0};\n    const char *words[] = {\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"};\n    for (int i = 0; i < 6; i++) ++*get(table, words[i]);\n    printf(\"to %d, or %d\\n\", *get(table, \"to\"), *get(table, \"or\"));\n}","to 2, or 1"]]]
    ]],
    ["C nâng cao", "Advanced C", [
      ["Toán tử bit","Bitwise operators","`&` giữ lại, `|` bật, `^` đảo, `~` lật hết, `<<` và `>>` dịch bit. Nhiều cờ bật tắt gói gọn trong một số, như quyền đọc, ghi, chạy của file. Mẹo hay: `x & (x - 1)` xóa bit 1 cuối cùng, và `a ^ a` luôn bằng 0.","`&` keeps, `|` turns on, `^` toggles, `~` flips everything, `<<` and `>>` shift. Many on/off flags fit in one number, like a file's read, write and execute permissions. Handy tricks: `x & (x - 1)` clears the lowest 1 bit, and `a ^ a` is always 0.",[["#include <stdio.h>\n\nenum { READ = 1 << 0, WRITE = 1 << 1, EXEC = 1 << 2 };\n\nint main(void) {\n    unsigned p = READ | WRITE;       // turn on\n    p |= EXEC;\n    p &= ~WRITE;                     // turn off\n    printf(\"%u %d %d\\n\", p, (p & READ) != 0, (p & WRITE) != 0);\n\n    unsigned n = 44;\n    int ones = 0;\n    for (unsigned x = n; x; x &= x - 1) ones++;\n    for (int i = 7; i >= 0; i--) printf(\"%u\", n >> i & 1);\n    printf(\" = 0x%X, %d ones\\n\", n, ones);\n\n    int a[] = {4, 7, 4, 9, 7}, single = 0;\n    for (int i = 0; i < 5; i++) single ^= a[i];\n    printf(\"only once: %d\\n\", single);\n}","5 1 0\n00101100 = 0x2C, 3 ones\nonly once: 9"]]],
      ["Tham số dòng lệnh","Command-line arguments","`argc` là số tham số, `argv` là mảng chuỗi, trong đó `argv[0]` thường là tên chương trình. In lỗi ra `stderr` và trả về số khác 0 để chương trình gọi nó biết là hỏng.","`argc` is the number of arguments and `argv` an array of strings, where `argv[0]` is usually the program name. Print errors to `stderr` and return a non-zero number so the caller knows it failed.",[["#include <stdio.h>\n#include <stdlib.h>\n\nint main(int argc, char *argv[]) {\n    if (argc < 2) {\n        fprintf(stderr, \"usage: %s number...\\n\", argv[0]);\n        return 1;\n    }\n    double sum = 0;\n    for (int i = 1; i < argc; i++) sum += strtod(argv[i], NULL);\n    printf(\"%d numbers, sum %g\\n\", argc - 1, sum);\n}","3 numbers, sum 17.5"],["gcc -std=c17 main.c -o main\n./main 3 4.5 10","","bash"]]],
      ["Hàm nhận số tham số tùy ý","Functions with any number of arguments","`printf` làm được vậy nhờ `stdarg.h`. Hàm không tự biết có bao nhiêu tham số hay kiểu gì, nên phải truyền số lượng hoặc chuỗi định dạng. Lấy sai kiểu là lỗi mà compiler thường không báo.","`printf` does this with `stdarg.h`. The function can't tell how many arguments there are or their types, so pass a count or a format string. Reading the wrong type is a bug the compiler usually misses.",[["#include <stdio.h>\n#include <stdarg.h>\n\nint sum(int count, ...) {\n    va_list args;\n    va_start(args, count);\n    int total = 0;\n    for (int i = 0; i < count; i++) total += va_arg(args, int);\n    va_end(args);\n    return total;\n}\n\nvoid log_info(const char *format, ...) {\n    va_list args;\n    va_start(args, format);\n    printf(\"[info] \");\n    vprintf(format, args);\n    printf(\"\\n\");\n    va_end(args);\n}\n\nint main(void) {\n    printf(\"%d\\n\", sum(3, 10, 20, 30));\n    log_info(\"%s has %d stations\", \"C\", 1);\n}","60\n[info] C has 1 stations"]]],
      ["Thread và mutex","Threads and mutexes","Bốn luồng cùng tăng một biến. Không có khóa thì hai luồng có thể đọc cùng giá trị cũ và mất lượt cộng. Mutex cho từng luồng vào một. Biên dịch thêm `-pthread`; Visual Studio không có sẵn thư viện này.","Four threads increase the same variable. Without a lock, two may read the same old value and lose an addition. A mutex lets them in one at a time. Compile with `-pthread`; Visual Studio doesn't include this library.",[["#include <stdio.h>\n#include <pthread.h>\n\nstatic long total = 0;\nstatic pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\n\nstatic void *work(void *arg) {\n    int times = *(const int *)arg;\n    for (int i = 0; i < times; i++) {\n        pthread_mutex_lock(&lock);\n        total++;\n        pthread_mutex_unlock(&lock);\n    }\n    return NULL;\n}\n\nint main(void) {\n    pthread_t threads[4];\n    int times = 10000, started = 0;\n    while (started < 4 &&\n           pthread_create(&threads[started], NULL, work, &times) == 0) started++;\n    for (int i = 0; i < started; i++) pthread_join(threads[i], NULL);\n    printf(\"%ld\\n\", total);\n}","40000"]]]
    ]]
  ],
  cpp: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "C++ gần như chứa trọn C và thêm class, template, thư viện chuẩn. Nên học thẳng C++ hiện đại (C++17 trở lên) thay vì kiểu C có con trỏ thô. `std::` là namespace của thư viện chuẩn; đừng viết `using namespace std;` trong header.",
        "C++ contains nearly all of C and adds classes, templates and a standard library. Learn modern C++ (C++17 and later) directly rather than C style with raw pointers. `std::` is the standard library namespace; never put `using namespace std;` in a header.",
        [[`#include <iostream>
#include <string>

int main() {
    std::string name = "C++";
    std::cout << "Hello " << name << '\\n';
}`, `Hello C++`],
        [`g++ -std=c++23 -Wall -Wextra -g main.cpp -o main && ./main`, "", "sh"]]],
      ["Biến, auto, const", "Variables, auto, const",
        "`auto` để compiler suy ra kiểu. Khởi tạo bằng `{}` chặn việc làm mất dữ liệu khi ép kiểu. `const` là không sửa được, `constexpr` là tính xong từ lúc biên dịch.",
        "`auto` lets the compiler infer the type. Initialising with `{}` blocks lossy conversions. `const` can't be modified, and `constexpr` is computed at compile time.",
        [[`#include <iostream>

constexpr int square(int x) { return x * x; }

int main() {
    auto count = 3;
    const double pi{3.14159};
    static_assert(square(4) == 16);       // checked while compiling
    std::cout << 7 / 2 << ' ' << 7 / 2.0 << ' ' << count * pi << '\\n';
}`, `3 3.5 9.42477`]]],
      ["Tham chiếu", "References",
        "`T&` là tên khác của một biến, không null và không đổi được đích. Truyền object lớn bằng `const T&` để khỏi chép. Đừng trả về tham chiếu tới biến cục bộ.",
        "`T&` is another name for a variable; it is never null and can't be redirected. Pass large objects as `const T&` to avoid copying. Never return a reference to a local variable.",
        [[`#include <iostream>
#include <string>

void shout(std::string& s) { s += "!"; }
std::size_t length(const std::string& s) { return s.size(); }

int main() {
    std::string text = "go";
    std::string& alias = text;
    shout(alias);
    std::cout << text << ' ' << length(text) << '\\n';
}`, `go! 3`]]],
      ["Chuỗi", "Strings",
        "`std::string` tự quản lý bộ nhớ. `std::string_view` là cửa sổ nhìn vào chuỗi có sẵn, không chép, nên không được sống lâu hơn chuỗi gốc. `std::format` (C++20) định dạng giống Python.",
        "`std::string` manages its own memory. `std::string_view` is a window onto existing text with no copy, so it must not outlive the original. `std::format` (C++20) formats much like Python.",
        [[`#include <format>
#include <iostream>
#include <string>
#include <string_view>

bool isPath(std::string_view s) { return s.starts_with('/'); }

int main() {
    std::string s = "tokyo";
    s[0] = 'T';
    std::cout << s.substr(0, 3) << ' ' << s.find("ky") << ' ' << isPath("/api") << '\\n';
    std::cout << std::format("{:>6}|{:.2f}|{:03}\\n", s, 3.14159, 7);
    std::cout << std::stoi("42") + 1 << ' ' << std::to_string(5) + "x" << '\\n';
}`, `Tok 2 1
 Tokyo|3.14|007
43 5x`]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và switch", "if and switch",
        "Giống C, thêm khả năng khai báo biến ngay trong `if`. `switch` chỉ nhận số nguyên và enum. `enum class` không lẫn với số và không làm bẩn tên bên ngoài.",
        "Same as C, plus the ability to declare a variable inside `if`. `switch` takes only integers and enums. An `enum class` doesn't mix with numbers or leak names.",
        [[`#include <iostream>
#include <map>

enum class Light { Red, Green };

int main() {
    std::map<std::string, int> ages{{"An", 20}};
    if (auto it = ages.find("An"); it != ages.end())
        std::cout << it->first << ' ' << it->second << '\\n';

    Light light = Light::Green;
    switch (light) {
        case Light::Red: std::cout << "stop\\n"; break;
        case Light::Green: std::cout << "go\\n"; break;
    }
}`, `An 20
go`]]],
      ["Vòng lặp", "Loops",
        "Vòng lặp theo phần tử dùng `const auto&` để đọc, `auto&` để sửa. Structured binding tách cặp giá trị ra hai tên.",
        "In range-based loops use `const auto&` to read and `auto&` to modify. Structured bindings split a pair into two names.",
        [[`#include <iostream>
#include <map>
#include <vector>

int main() {
    std::vector<int> nums{1, 2, 3};
    for (auto& n : nums) n *= 10;
    for (const auto& n : nums) std::cout << n << ' ';

    for (const auto& [name, age] : std::map<std::string, int>{{"An", 20}, {"Binh", 25}})
        std::cout << name << '=' << age << ' ';

    for (int i = 0; i < 10; i += 3) std::cout << i << ' ';
}`, `10 20 30 An=20 Binh=25 0 3 6 9`]]],
      ["Hàm và lambda", "Functions and lambdas",
        "Hàm nạp chồng được theo kiểu tham số. Lambda có phần bắt biến: `[&]` bắt bằng tham chiếu, `[=]` bằng bản sao, hoặc ghi rõ từng biến. Bắt bằng tham chiếu rồi dùng sau khi biến đã mất là lỗi nặng.",
        "Functions can be overloaded by parameter type. Lambdas have a capture list: `[&]` by reference, `[=]` by copy, or named variables. Capturing by reference and using it after the variable is gone is a serious bug.",
        [[`#include <functional>
#include <iostream>
#include <string>

int twice(int x) { return x * 2; }
std::string twice(const std::string& s) { return s + s; }

std::function<int()> counter() {
    return [n = 0]() mutable { return ++n; };
}

int main() {
    std::cout << twice(21) << ' ' << twice(std::string("ab")) << '\\n';
    auto next = counter();
    next();
    int base = 100;
    auto add = [base](int x) { return base + x; };
    std::cout << next() << ' ' << add(5) << '\\n';
}`, `42 abab
2 105`]]]
    ]],
    ["Thư viện chuẩn", "The standard library", [
      ["vector và array", "vector and array",
        "`std::vector` là lựa chọn mặc định cho danh sách, dữ liệu nằm liền nhau nên rất nhanh. `[]` không kiểm tra giới hạn, `at()` thì có. Khi vector lớn lên, mọi con trỏ và iterator cũ có thể hết hiệu lực.",
        "`std::vector` is the default list; its data is contiguous and therefore fast. `[]` checks no bounds, `at()` does. When a vector grows, old pointers and iterators may become invalid.",
        [[`#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> v{3, 1};
    v.reserve(10);
    v.push_back(2);
    std::erase_if(v, [](int x) { return x == 1; });
    std::cout << v.size() << ' ' << v.front() << ' ' << v.back() << '\\n';
    try { std::cout << v.at(9); }
    catch (const std::out_of_range&) { std::cout << "out of range\\n"; }
}`, `2 3 2
out of range`]]],
      ["map, unordered_map, set", "map, unordered_map, set",
        "`map` sắp theo khóa, `unordered_map` dùng bảng băm nên nhanh hơn. `m[key]` tự tạo phần tử nếu chưa có, muốn chỉ kiểm tra thì dùng `contains`.",
        "`map` is sorted by key, and `unordered_map` uses hashing and is faster. `m[key]` creates the entry if missing; to only check, use `contains`.",
        [[`#include <iostream>
#include <map>
#include <set>
#include <sstream>

int main() {
    std::map<std::string, int> count;
    std::istringstream text("to be or not to be");
    for (std::string w; text >> w;) count[w]++;

    for (const auto& [w, n] : count) std::cout << w << n << ' ';
    std::cout << count.contains("xyz") << ' ' << std::set{3, 1, 1}.size() << '\\n';
}`, `be2 not1 or1 to2 0 2`]]],
      ["Thuật toán và ranges", "Algorithms and ranges",
        "`<algorithm>` có sẵn sắp xếp, tìm kiếm, đếm. Bản `std::ranges` (C++20) nhận thẳng container. View như `filter`, `transform` ghép bằng `|` và chỉ tính khi duyệt.",
        "`<algorithm>` provides sorting, searching and counting. The `std::ranges` versions (C++20) take containers directly. Views such as `filter` and `transform` chain with `|` and compute only when iterated.",
        [[`#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> v{5, 2, 8, 1};
    std::ranges::sort(v, std::greater{});
    std::cout << v[0] << ' ' << std::ranges::count_if(v, [](int x) { return x > 1; })
              << ' ' << std::accumulate(v.begin(), v.end(), 0) << '\\n';

    for (int x : v | std::views::filter([](int x) { return x % 2 == 0; })
                   | std::views::transform([](int x) { return x * x; }))
        std::cout << x << ' ';
}`, `8 3 16
64 4`]]],
      ["optional và variant", "optional and variant",
        "`std::optional` là có thể không có giá trị. `std::variant` là một trong vài kiểu, an toàn hơn `union`. `std::expected` (C++23) mang kết quả hoặc lỗi mà không cần exception.",
        "`std::optional` may hold no value. `std::variant` is one of several types, safer than a `union`. `std::expected` (C++23) carries a result or an error without exceptions.",
        [[`#include <expected>
#include <iostream>
#include <optional>
#include <string>
#include <variant>

std::optional<int> findAge(const std::string& name) {
    if (name == "An") return 20;
    return std::nullopt;
}
std::expected<int, std::string> divide(int a, int b) {
    if (b == 0) return std::unexpected("divide by zero");
    return a / b;
}

int main() {
    std::cout << findAge("Binh").value_or(-1) << ' ' << divide(1, 0).error() << '\\n';
    std::variant<int, std::string> v = "text";
    std::visit([](const auto& x) { std::cout << x << '\\n'; }, v);
}`, `-1 divide by zero
text`]]]
    ]],
    ["Class và bộ nhớ", "Classes and memory", [
      ["struct và class","struct and class","Trong C++, `struct` cũng có hàm và kế thừa như `class`. Khác nhau ở mặc định: `struct` là `public`, `class` là `private`. Thói quen chung: dữ liệu đơn giản thì dùng `struct`; cần giữ dữ liệu luôn hợp lệ thì dùng `class`, chỉ cho sửa qua hàm. Đó là tính đóng gói trong OOP.","In C++ a `struct` can have functions and inheritance just like a `class`. The difference is the default: `struct` is `public`, `class` is `private`. The usual habit: `struct` for plain data, `class` when data must stay valid and only change through functions. That is encapsulation in OOP.",[["#include <iostream>\n#include <stdexcept>\n\nstruct Point {               // public by default\n    int x = 0, y = 0;\n};\n\nclass Account {              // private by default\n    long balance = 0;\npublic:\n    void deposit(long amount) {\n        if (amount <= 0) throw std::invalid_argument(\"amount must be positive\");\n        balance += amount;\n    }\n    long total() const { return balance; }\n};\n\nint main() {\n    Point p{3, 4};\n    p.x = 10;\n    Account a;\n    a.deposit(500);\n    // a.balance = 999;      // error: 'balance' is private\n    std::cout << p.x << ' ' << p.y << ' ' << a.total() << '\\n';\n}","10 4 500","cpp"]]],
      ["Class và RAII", "Classes and RAII",
        "Destructor `~T` chạy tự động khi object ra khỏi phạm vi, kể cả khi có exception. RAII là nguyên tắc gắn tài nguyên với vòng đời object: mở trong constructor, đóng trong destructor. Đây là ý tưởng quan trọng nhất của C++.",
        "The destructor `~T` runs automatically when an object leaves scope, even during an exception. RAII ties a resource to an object's lifetime: acquire in the constructor, release in the destructor. It is the most important idea in C++.",
        [[`#include <iostream>
#include <string>
#include <utility>

class Conn {
public:
    explicit Conn(std::string host) : host_(std::move(host)) { std::cout << "open " << host_ << '\\n'; }
    ~Conn() { std::cout << "close " << host_ << '\\n'; }
    Conn(const Conn&) = delete;
    Conn& operator=(const Conn&) = delete;
    void send() const { std::cout << "send\\n"; }
private:
    std::string host_;
};

int main() {
    Conn a("a");
    { Conn b("b"); b.send(); }
    std::cout << "end\\n";
}`, `open a
open b
send
close b
end
close a`]]],
      ["Smart pointer", "Smart pointers",
        "Tránh `new` và `delete` trực tiếp. `unique_ptr` có đúng một chủ, tự giải phóng. `shared_ptr` đếm số chủ, chỉ dùng khi thật sự cần chia sẻ. Con trỏ thô vẫn dùng được với nghĩa mượn tạm.",
        "Avoid raw `new` and `delete`. `unique_ptr` has exactly one owner and frees itself. `shared_ptr` counts owners; use it only when sharing is really needed. Raw pointers are still fine for borrowing.",
        [[`#include <iostream>
#include <memory>

struct Node {
    int value;
    std::unique_ptr<Node> next;
};

int main() {
    auto head = std::make_unique<Node>(1, std::make_unique<Node>(2, nullptr));
    std::cout << head->next->value << '\\n';

    auto moved = std::move(head);
    std::cout << (head == nullptr) << ' ' << moved->value << '\\n';

    auto shared = std::make_shared<int>(5);
    auto other = shared;
    std::cout << shared.use_count() << '\\n';
}`, `2
1 1
2`]]],
      ["Move", "Move semantics",
        "`std::move` cho phép lấy luôn ruột của object thay vì chép, rất nhanh với vector hay chuỗi lớn. Object đã bị move vẫn hợp lệ nhưng không nên đọc giá trị của nó nữa. Trả về biến cục bộ thì compiler tự tối ưu, đừng `std::move`.",
        "`std::move` allows an object's contents to be taken instead of copied, which is fast for large vectors and strings. A moved-from object stays valid but don't read its value. When returning a local variable the compiler optimises it for you; don't use `std::move`.",
        [[`#include <iostream>
#include <string>
#include <utility>
#include <vector>

struct Tracker {
    Tracker() = default;
    Tracker(const Tracker&) { std::cout << "copy "; }
    Tracker(Tracker&&) noexcept { std::cout << "move "; }
};

int main() {
    Tracker t;
    Tracker a = t;
    Tracker b = std::move(t);

    std::vector<std::string> list;
    std::string big(1000, 'x');
    list.push_back(std::move(big));
    std::cout << list[0].size() << '\\n';
}`, `copy move 1000`]]],
      ["Kế thừa và virtual", "Inheritance and virtual",
        "Phương thức `virtual` được chọn theo kiểu thật lúc chạy. Class cha phải có destructor `virtual`. Luôn ghi `override` để compiler bắt lỗi sai tên. Lưu object con qua con trỏ hoặc tham chiếu, chép vào biến kiểu cha sẽ bị cắt mất phần con.",
        "`virtual` methods are chosen by the real type at runtime. A base class needs a `virtual` destructor. Always write `override` so the compiler catches misspellings. Hold derived objects through pointers or references; copying into a base variable slices off the derived part.",
        [[`#include <iostream>
#include <memory>
#include <vector>

struct Shape {
    virtual ~Shape() = default;
    virtual double area() const = 0;
};
struct Square : Shape {
    double side;
    explicit Square(double s) : side(s) {}
    double area() const override { return side * side; }
};
struct Circle : Shape {
    double r;
    explicit Circle(double r) : r(r) {}
    double area() const override { return 3.14 * r * r; }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Square>(2));
    shapes.push_back(std::make_unique<Circle>(1));
    for (const auto& s : shapes) std::cout << s->area() << ' ';
}`, `4 3.14`]]],
      ["Template và concept", "Templates and concepts",
        "Compiler sinh ra một bản code riêng cho từng kiểu, nên không tốn chi phí lúc chạy. Concept (C++20) ghi rõ kiểu cần có gì và cho thông báo lỗi dễ hiểu hơn. Template thường phải nằm trong header.",
        "The compiler generates separate code for each type, so there is no runtime cost. Concepts (C++20) state what a type needs and give clearer errors. Templates usually have to live in headers.",
        [[`#include <concepts>
#include <iostream>
#include <string>

template <typename T>
concept Addable = requires(T a, T b) { { a + b } -> std::convertible_to<T>; };

template <Addable T>
T sum(T a, T b) { return a + b; }

template <typename T, int N>
struct Buffer {
    T data[N]{};
    constexpr int size() const { return N; }
};

int main() {
    std::cout << sum(1, 2) << ' ' << sum(std::string("a"), std::string("b")) << ' ' << Buffer<int, 8>{}.size() << '\\n';
}`, `3 ab 8`]]]
    ]],
    ["Đa luồng và dự án", "Threads and projects", [
      ["Thread và mutex", "Threads and mutexes",
        "`std::jthread` tự chờ thread xong khi hủy. Hai thread cùng ghi một biến không khóa là hành vi không xác định. Khóa bằng `scoped_lock` để tự mở, hoặc dùng `std::atomic` cho biến đơn.",
        "`std::jthread` waits for its thread when destroyed. Two threads writing one variable without a lock is undefined behaviour. Lock with `scoped_lock` so it releases itself, or use `std::atomic` for single variables.",
        [[`#include <atomic>
#include <future>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int main() {
    std::mutex m;
    int total = 0;
    std::atomic<int> hits = 0;
    {
        std::vector<std::jthread> pool;
        for (int i = 0; i < 4; i++)
            pool.emplace_back([&] {
                for (int k = 0; k < 1000; k++) { hits++; std::scoped_lock lock(m); total++; }
            });
    }
    auto f = std::async([] { return 42; });
    std::cout << total << ' ' << hits << ' ' << f.get() << '\\n';
}`, `4000 4000 42`]]],
      ["CMake và thư viện", "CMake and libraries",
        "CMake là chuẩn chung để build. vcpkg hoặc Conan quản lý thư viện. Bật AddressSanitizer khi phát triển và dùng clang-tidy để bắt lỗi thường gặp.",
        "CMake is the common build standard. vcpkg or Conan manage libraries. Enable AddressSanitizer in development and use clang-tidy to catch common mistakes.",
        [[`cmake_minimum_required(VERSION 3.25)
project(app LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 23)

find_package(fmt CONFIG REQUIRED)
add_executable(app src/main.cpp)
target_link_libraries(app PRIVATE fmt::fmt)

enable_testing()
add_subdirectory(tests)`, ""]]]
    ]]
  ],
  rust: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "`cargo` lo mọi việc: tạo dự án, tải thư viện, build, test. `println!` có dấu chấm than vì là macro, sinh code lúc biên dịch. Bản debug build nhanh nhưng chạy chậm, đo tốc độ phải dùng `--release`.",
        "`cargo` handles everything: creating projects, fetching libraries, building and testing. `println!` has an exclamation mark because it is a macro that generates code at compile time. Debug builds compile fast but run slowly; measure speed with `--release`.",
        [[`fn main() {
    let name = "Rust";
    println!("Hello {name}");
}`, `Hello Rust`],
        [`cargo new app && cd app
cargo run
cargo build --release`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "Biến mặc định không sửa được, thêm `mut` để sửa. Khai báo lại cùng tên (shadowing) được phép và có thể đổi kiểu. Số ghi rõ kích thước: `i32`, `u8`, `f64`, `usize`. Tràn số gây panic ở bản debug.",
        "Variables are immutable unless marked `mut`. Redeclaring a name (shadowing) is allowed and may change its type. Numbers state their size: `i32`, `u8`, `f64`, `usize`. Overflow panics in debug builds.",
        [[`const MAX: u32 = 100;

fn main() {
    let mut count = 1;
    count += 1;
    let text = "42";
    let text: i32 = text.parse().unwrap();

    println!("{count} {} {} {}", text + 1, 7 / 2, 7.0 / 2.0);
    println!("{} {:?} {}", 3.99_f64 as i32, 250_u8.checked_add(10), MAX);

    let (x, y) = (1, 'a');
    println!("{x} {y}");
}`, `2 43 3 3.5
3 None 100
1 a`]]],
      ["String và &str", "String and &str",
        "`String` sở hữu dữ liệu trên heap và sửa được. `&str` là tham chiếu tới một đoạn chuỗi. Tham số hàm nên nhận `&str` để dùng được cả hai. Chuỗi là UTF-8 nên không lấy `s[0]` được, hãy dùng `chars()`.",
        "`String` owns heap data and can change. `&str` is a reference to a piece of text. Functions should take `&str` so both work. Strings are UTF-8, so `s[0]` isn't allowed; use `chars()`.",
        [[`fn shout(s: &str) -> String {
    s.to_uppercase() + "!"
}

fn main() {
    let mut s = String::from("Hà");
    s.push_str(" Nội");
    println!("{} {} {}", s.len(), s.chars().count(), shout(&s));
    println!("{:?} {:?}", s.chars().next(), s.split(' ').collect::<Vec<_>>());
    println!("{:>6}|{:.2}|{:03}", "ab", 3.14159, 7);
}`, `9 6 HÀ NỘI!
Some('H') ["Hà", "Nội"]
    ab|3.14|007`]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và match", "if and match",
        "`if` là biểu thức nên trả về giá trị. `match` phải xử lý đủ mọi trường hợp, thiếu là lỗi biên dịch. Mẫu có thể là khoảng, nhiều giá trị, hoặc kèm điều kiện.",
        "`if` is an expression and returns a value. `match` must cover every case or it won't compile. Patterns can be ranges, alternatives or carry a condition.",
        [[`fn main() {
    let score = 72;
    let grade = match score {
        80.. => "A",
        65..80 => "B",
        n if n < 0 => "invalid",
        _ => "C",
    };
    let result = if score >= 50 { "pass" } else { "fail" };
    println!("{grade} {result}");

    let point = (0, 5);
    match point {
        (0, 0) => println!("origin"),
        (0, y) | (y, 0) => println!("on axis {y}"),
        _ => println!("elsewhere"),
    }
}`, `B pass
on axis 5`]]],
      ["Vòng lặp", "Loops",
        "`for` duyệt mọi iterator. `loop` lặp vô hạn và trả được giá trị qua `break`. `1..5` không gồm 5, `1..=5` có gồm.",
        "`for` walks any iterator. `loop` runs forever and can return a value through `break`. `1..5` excludes 5 and `1..=5` includes it.",
        [[`fn main() {
    for i in 1..=3 {
        print!("{i} ");
    }
    for (i, name) in ["a", "b"].iter().enumerate() {
        print!("{i}{name} ");
    }
    let (mut n, mut steps) = (27, 0);
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        steps += 1;
    }
    let mut x = 1;
    let power = loop {
        x *= 2;
        if x > 100 { break x; }
    };
    println!("{steps} {power}");
}`, `1 2 3 0a 1b 111 128`]]]
    ]],
    ["Ownership", "Ownership", [
      ["Sở hữu và move", "Ownership and moves",
        "Mỗi giá trị có đúng một chủ, chủ hết phạm vi thì giá trị được giải phóng. Gán `String` hay truyền vào hàm là chuyển quyền sở hữu, biến cũ không dùng được nữa. Kiểu nhỏ như số cài `Copy` nên được chép.",
        "Every value has exactly one owner and is freed when the owner goes out of scope. Assigning a `String` or passing it to a function moves ownership, and the old variable can't be used. Small types such as numbers implement `Copy` and are copied.",
        [[`fn consume(s: String) -> usize { s.len() }

fn main() {
    let a = String::from("hi");
    let b = a.clone();      // explicit deep copy
    println!("{} {b}", consume(a));

    let x = 5;
    let y = x;              // i32 is Copy
    println!("{x} {y}");
}`, `2 hi
5 5`],
        [`fn main() {
    let a = String::from("hi");
    let b = a;
    println!("{a} {b}");
}`, `error[E0382]: borrow of moved value: \`a\`
 --> src/main.rs:4:16
  |
2 |     let a = String::from("hi");
  |         - move occurs because \`a\` has type \`String\`, which does not implement the \`Copy\` trait
3 |     let b = a;
  |             - value moved here
4 |     println!("{a} {b}");
  |                ^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
  |
3 |     let b = a.clone();
  |              ++++++++`, "err"]]],
      ["Mượn", "Borrowing",
        "`&T` là mượn để đọc, `&mut T` là mượn để sửa. Tại một thời điểm chỉ được có nhiều `&T` hoặc đúng một `&mut T`. Luật này loại bỏ data race và con trỏ treo ngay lúc biên dịch.",
        "`&T` borrows for reading and `&mut T` for writing. At any moment you may have many `&T` or exactly one `&mut T`. This rule removes data races and dangling pointers at compile time.",
        [[`fn total(list: &[i32]) -> i32 { list.iter().sum() }
fn add(list: &mut Vec<i32>, n: i32) { list.push(n); }

fn main() {
    let mut nums = vec![1, 2];
    add(&mut nums, 3);
    println!("{} {nums:?} {:?}", total(&nums), &nums[1..]);
}`, `6 [1, 2, 3] [2, 3]`],
        [`fn main() {
    let mut nums = vec![1, 2];
    let first = &nums[0];
    nums.push(3);
    println!("{first}");
}`, `error[E0502]: cannot borrow \`nums\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:5
  |
3 |     let first = &nums[0];
  |                  ---- immutable borrow occurs here
4 |     nums.push(3);
  |     ^^^^^^^^^^^^ mutable borrow occurs here
5 |     println!("{first}");
  |                ----- immutable borrow later used here`, "err"]]],
      ["Lifetime", "Lifetimes",
        "Lifetime `'a` nói tham chiếu trả về sống theo tham số nào. Nó không kéo dài đời dữ liệu, chỉ mô tả để compiler kiểm tra. Đa số trường hợp compiler tự suy ra; struct giữ tham chiếu thì phải ghi.",
        "A lifetime `'a` says which argument a returned reference depends on. It extends nothing; it only describes things so the compiler can check. Usually it is inferred, but structs holding references must state it.",
        [[`fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

struct Parser<'a> { text: &'a str }

impl<'a> Parser<'a> {
    fn first_word(&self) -> &'a str {
        self.text.split(' ').next().unwrap_or("")
    }
}

fn main() {
    println!("{}", longest("tokyo", "osaka!"));
    println!("{}", Parser { text: "hello world" }.first_word());
}`, `osaka!
hello`]]]
    ]],
    ["Kiểu dữ liệu và trait", "Data types and traits", [
      ["Struct và impl", "Structs and impl",
        "Phương thức nằm trong khối `impl`. `&self` để đọc, `&mut self` để sửa, `self` để tiêu thụ. Hàm không có `self` gọi bằng `Type::new`. `derive` tự sinh các khả năng thường dùng.",
        "Methods live in an `impl` block. `&self` reads, `&mut self` modifies and `self` consumes. Functions without `self` are called as `Type::new`. `derive` generates common abilities.",
        [[`#[derive(Debug, Clone, PartialEq)]
struct Account { owner: String, balance: u32 }

impl Account {
    fn new(owner: &str) -> Self {
        Self { owner: owner.to_string(), balance: 0 }
    }
    fn deposit(&mut self, amount: u32) -> &mut Self {
        self.balance += amount;
        self
    }
}

fn main() {
    let mut acc = Account::new("An");
    acc.deposit(50).deposit(20);
    let copy = Account { owner: "Binh".into(), ..acc.clone() };
    println!("{acc:?} {} {}", copy.balance, acc == copy);
}`, `Account { owner: "An", balance: 70 } 70 false`]]],
      ["Enum và Option", "Enums and Option",
        "Mỗi nhánh enum mang được dữ liệu riêng. Rust không có null: giá trị có thể thiếu là `Option<T>`, gồm `Some` hoặc `None`, và bạn buộc phải xử lý. `if let` và `let else` dùng khi chỉ quan tâm một nhánh.",
        "Each enum variant can carry its own data. Rust has no null: a possibly missing value is `Option<T>`, either `Some` or `None`, and you must handle it. Use `if let` and `let else` when only one variant matters.",
        [[`enum Shape {
    Circle { r: f64 },
    Rect(f64, f64),
}

fn area(s: &Shape) -> f64 {
    match s {
        Shape::Circle { r } => 3.14 * r * r,
        Shape::Rect(w, h) => w * h,
    }
}

fn first_even(list: &[i32]) -> Option<&i32> { list.iter().find(|n| *n % 2 == 0) }

fn main() {
    println!("{} {}", area(&Shape::Circle { r: 1.0 }), area(&Shape::Rect(2.0, 3.0)));
    if let Some(n) = first_even(&[1, 4, 6]) { println!("{n}"); }
    println!("{:?} {}", first_even(&[1]), first_even(&[1]).copied().unwrap_or(0));
}`, `3.14 6
4
None 0`]]],
      ["Trait và generic", "Traits and generics",
        "Trait giống interface và cài được cho cả kiểu có sẵn. Generic kèm ràng buộc được sinh code riêng cho từng kiểu, không tốn chi phí. `dyn Trait` chọn phương thức lúc chạy, dùng khi cần danh sách nhiều kiểu.",
        "A trait is like an interface and can be implemented even for existing types. Bounded generics generate code per type at no cost. `dyn Trait` picks the method at runtime, for lists of mixed types.",
        [[`trait Describe {
    fn name(&self) -> String;
    fn intro(&self) -> String { format!("I am {}", self.name()) }
}
struct Dog;
impl Describe for Dog { fn name(&self) -> String { "Dog".into() } }
impl Describe for i32 { fn name(&self) -> String { format!("number {self}") } }

fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    let mut best = list[0];
    for &x in list { if x > best { best = x; } }
    best
}

fn main() {
    let all: Vec<Box<dyn Describe>> = vec![Box::new(Dog), Box::new(7)];
    for d in &all { println!("{}", d.intro()); }
    println!("{} {}", largest(&[3, 9, 4]), largest(&['a', 'c']));
}`, `I am Dog
I am number 7
9 c`]]]
    ]],
    ["Collection và lỗi", "Collections and errors", [
      ["Vec, HashMap, HashSet", "Vec, HashMap, HashSet",
        "`Vec` là mảng co giãn. `v[i]` panic khi vượt giới hạn, `v.get(i)` trả về `Option`. `entry` cập nhật map gọn, không tra hai lần. `BTreeMap` giữ thứ tự khóa.",
        "`Vec` is a growing array. `v[i]` panics out of bounds and `v.get(i)` returns an `Option`. `entry` updates a map neatly without a double lookup. `BTreeMap` keeps keys sorted.",
        [[`use std::collections::{BTreeMap, HashSet};

fn main() {
    let mut v = vec![3, 1, 2];
    v.sort();
    v.retain(|n| *n != 1);
    println!("{v:?} {:?} {}", v.get(9), v.contains(&3));

    let mut count = BTreeMap::new();
    for w in "to be or not to be".split(' ') {
        *count.entry(w).or_insert(0) += 1;
    }
    println!("{count:?} {}", HashSet::from([1, 1, 2]).len());
}`, `[2, 3] None true
{"be": 2, "not": 1, "or": 1, "to": 2} 2`]]],
      ["Iterator và closure", "Iterators and closures",
        "Chuỗi iterator chỉ chạy khi gặp `collect`, `sum`, `for`, và nhanh ngang vòng lặp viết tay. `iter()` mượn phần tử, `into_iter()` lấy hẳn. Closure bắt biến bên ngoài, `move` để chuyển quyền sở hữu vào trong.",
        "Iterator chains run only on `collect`, `sum` or `for`, and are as fast as hand-written loops. `iter()` borrows items and `into_iter()` takes them. Closures capture outside variables; `move` transfers ownership inside.",
        [[`fn main() {
    let nums = [1, 2, 3, 4, 5, 6];
    let squares: Vec<i32> = nums.iter().filter(|n| *n % 2 == 0).map(|n| n * n).collect();
    println!("{squares:?} {} {:?}", nums.iter().sum::<i32>(), nums.iter().max());

    let base = 10;
    let add = move |x: i32| x + base;
    println!("{}", add(5));

    let pairs: Vec<_> = ["a", "b"].into_iter().zip(1..).collect();
    println!("{pairs:?} {}", nums.chunks(4).count());
}`, `[4, 16, 36] 21 Some(6)
15
[("a", 1), ("b", 2)] 2`]]],
      ["Result và dấu ?", "Result and the ? operator",
        "Lỗi có thể xử lý thì trả về `Result<T, E>`. Dấu `?` trả lỗi ra ngoài ngay nếu có. `unwrap` sẽ panic khi lỗi, chỉ dùng khi thử nghiệm. Ứng dụng hay dùng crate `anyhow`, thư viện dùng `thiserror`.",
        "Recoverable errors are returned as `Result<T, E>`. `?` returns the error immediately if there is one. `unwrap` panics on error and suits experiments only. Applications often use the `anyhow` crate and libraries `thiserror`.",
        [[`use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ConfigError { Parse(ParseIntError), Range(i64) }

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Self::Parse(e) => write!(f, "not a number: {e}"),
            Self::Range(n) => write!(f, "{n} is out of range"),
        }
    }
}
impl From<ParseIntError> for ConfigError { fn from(e: ParseIntError) -> Self { Self::Parse(e) } }

fn port(text: &str) -> Result<u16, ConfigError> {
    let n: i64 = text.parse()?;
    u16::try_from(n).map_err(|_| ConfigError::Range(n))
}

fn main() {
    for t in ["80", "x", "99999"] {
        match port(t) {
            Ok(p) => println!("port {p}"),
            Err(e) => println!("error: {e}"),
        }
    }
}`, `port 80
error: not a number: invalid digit found in string
error: 99999 is out of range`]]]
    ]],
    ["Đồng thời và dự án", "Concurrency and projects", [
      ["Thread, Arc, Mutex", "Threads, Arc, Mutex",
        "Compiler không cho chia sẻ dữ liệu sai cách giữa các thread. `Arc` đếm tham chiếu để nhiều thread cùng giữ, `Mutex` bọc dữ liệu nên phải khóa mới chạm vào được. Channel chuyển dữ liệu mà không chia sẻ.",
        "The compiler won't let you share data between threads incorrectly. `Arc` counts references so several threads can hold a value, and `Mutex` wraps the data so you must lock to touch it. Channels pass data without sharing.",
        [[`use std::sync::{Arc, Mutex, mpsc};
use std::thread;

fn main() {
    let total = Arc::new(Mutex::new(0));
    let handles: Vec<_> = (0..4).map(|i| {
        let total = Arc::clone(&total);
        thread::spawn(move || *total.lock().unwrap() += i)
    }).collect();
    for h in handles { h.join().unwrap(); }
    println!("{}", total.lock().unwrap());

    let (tx, rx) = mpsc::channel();
    thread::spawn(move || for i in 0..3 { tx.send(i * i).unwrap(); });
    println!("{:?}", rx.iter().collect::<Vec<_>>());
}`, `6
[0, 1, 4]`]]],
      ["async với Tokio", "async with Tokio",
        "Hàm `async` trả về future, chỉ chạy khi được `await`. Rust không kèm runtime, phổ biến nhất là Tokio. `join!` chờ nhiều việc cùng lúc. Đừng gọi hàm chặn trong code async.",
        "An `async` function returns a future that runs only when awaited. Rust ships no runtime; Tokio is the most common. `join!` waits on several tasks at once. Don't call blocking functions in async code.",
        [[`use tokio::time::{sleep, timeout, Duration};

async fn load(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;
    format!("{name} done")
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(load("a", 50), load("b", 30));
    println!("{a}, {b}");
    println!("{}", timeout(Duration::from_millis(20), load("slow", 5000)).await.is_err());
}`, `a done, b done
true`]]],
      ["Cargo, module, test", "Cargo, modules, tests",
        "`Cargo.toml` khai báo thư viện (crate) từ crates.io. `mod` chia code thành module, `pub` mở ra ngoài. Test đơn vị nằm ngay trong file. `clippy` gợi ý cách viết tốt hơn.",
        "`Cargo.toml` declares libraries (crates) from crates.io. `mod` splits code into modules and `pub` exposes items. Unit tests live in the same file. `clippy` suggests better code.",
        [[`pub fn slug(s: &str) -> String {
    s.split_whitespace().collect::<Vec<_>>().join("-").to_lowercase()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn joins_words() {
        assert_eq!(slug(" Hello  World "), "hello-world");
    }
}`, ""],
        [`cargo add serde --features derive
cargo test
cargo clippy
cargo fmt`, "", "sh"]]]
    ]]
  ],
  assembly: [
    ["Đọc hiểu Assembly", "Reading assembly", [
      ["Thanh ghi và lệnh","Registers and instructions","Ví dụ ở đây dùng x86-64 với cú pháp NASM: đích viết trước, nguồn viết sau. `rax` là thanh ghi 64 bit, `eax` là 32 bit thấp của nó. Mỗi lệnh chỉ làm một việc nhỏ.","Examples here use x86-64 with NASM syntax: destination first, source second. `rax` is a 64-bit register and `eax` is its lower 32 bits. Each instruction does one small thing.",[["mov eax, 7        ; eax = 7\nadd eax, 5        ; eax = 12\nsub eax, 2        ; eax = 10\nimul eax, 3       ; eax = 30\nxor ecx, ecx      ; ecx = 0",""]]],
      ["Vòng lặp là so sánh rồi nhảy","Loops are compare and jump","`cmp` so hai số và ghi kết quả vào cờ, `jle` nhảy nếu nhỏ hơn hoặc bằng. Không có `for` hay `if`. Chương trình này cộng từ 1 tới 10 và trả tổng qua exit code.","`cmp` compares two numbers and sets flags; `jle` jumps if less or equal. There is no `for` or `if`. This program adds 1 to 10 and returns the total as its exit code.",[["section .text\nglobal _start\n_start:\n    mov eax, 0          ; total\n    mov ecx, 1          ; i\nagain:\n    add eax, ecx\n    inc ecx\n    cmp ecx, 10\n    jle again           ; i <= 10\n    mov edi, eax        ; exit code = 55\n    mov eax, 60\n    syscall",""],["nasm -f elf64 loop.asm -o loop.o && ld loop.o -o loop\n./loop; echo $?","55","sh"]]],
      ["Bộ nhớ và stack","Memory and the stack","Ngoặc vuông nghĩa là đọc ở địa chỉ đó: `[rdi + rcx*4]` là phần tử thứ `rcx` của mảng int. Stack vào sau ra trước, `call` cất địa chỉ quay về lên stack còn `ret` lấy ra. Số lần `push` và `pop` phải khớp nhau.","Square brackets read memory at that address: `[rdi + rcx*4]` is element `rcx` of an int array. The stack is last in, first out; `call` saves the return address there and `ret` takes it back. Every `push` needs a matching `pop`.",[["push rax\npush rbx\npop rax           ; rax takes the old rbx\npop rbx           ; rbx takes the old rax\n\nmov eax, [rdi + rcx*4]",""]]]
    ]],
    ["Viết và chạy", "Writing and running", [
      ["Chương trình đầu tiên trên Linux","A first program on Linux","Muốn in chữ phải nhờ kernel qua `syscall`: `rax` là số hiệu lệnh, tham số nằm ở `rdi`, `rsi`, `rdx`. Các số này chỉ đúng trên Linux x86-64. Dùng Windows thì chạy trong WSL.","Printing means asking the kernel through `syscall`: `rax` holds the call number and the arguments go in `rdi`, `rsi` and `rdx`. These numbers are only valid on Linux x86-64. On Windows, use WSL.",[["section .data\n    text db \"Hello\", 10\n    size equ $ - text\n\nsection .text\nglobal _start\n_start:\n    mov rax, 1          ; write\n    mov rdi, 1          ; stdout\n    mov rsi, text\n    mov rdx, size\n    syscall\n    mov rax, 60         ; exit\n    xor rdi, rdi\n    syscall",""],["nasm -f elf64 hello.asm -o hello.o && ld hello.o -o hello\n./hello","Hello","sh"]]],
      ["Gọi từ C","Calling from C","Trên Linux và macOS x86-64, hai tham số đầu nằm ở `rdi`, `rsi`, kết quả trả ở `eax` hoặc `rax`. Windows dùng `rcx`, `rdx`, nên cùng đoạn code này sẽ sai trên Windows.","On x86-64 Linux and macOS the first two arguments arrive in `rdi` and `rsi`, and the result goes in `eax` or `rax`. Windows uses `rcx` and `rdx`, so this same code would be wrong there.",[["section .text\nglobal sum\nsum:                        ; int sum(const int *data, long count)\n    xor eax, eax            ; total = 0\n    xor ecx, ecx            ; i = 0\n.next:\n    cmp rcx, rsi\n    jge .done\n    add eax, [rdi + rcx*4]  ; total += data[i]\n    inc rcx\n    jmp .next\n.done:\n    ret",""],["#include <stdio.h>\n\nint sum(const int *data, long count);\n\nint main(void) {\n    int data[] = {3, 4, 5};\n    printf(\"%d\\n\", sum(data, 3));\n}","12"],["nasm -f elf64 sum.asm -o sum.o\ngcc main.c sum.o -o app && ./app","","sh"]]],
      ["Cùng việc đó trên ARM64","The same job on ARM64","ARM64 tách riêng việc đọc bộ nhớ và tính toán: `ldr` nạp số, `add` mới cộng. Tham số nằm ở `x0`, `x1`. Khác hẳn x86-64 nên phải viết lại từ đầu.","ARM64 separates memory access from arithmetic: `ldr` loads a number, then `add` adds it. Arguments arrive in `x0` and `x1`. It differs enough from x86-64 that you start over.",[["sum:\n    mov w2, #0          // total = 0\nnext:\n    cbz x1, done        // stop when count is 0\n    ldr w3, [x0], #4    // load, then move to the next int\n    add w2, w2, w3\n    sub x1, x1, #1\n    b next\ndone:\n    mov w0, w2\n    ret",""]]]
    ]],
    ["Dùng trong thực tế", "In practice", [
      ["Xem compiler sinh ra gì","Seeing compiler output","Đây là cách dùng assembly nhiều nhất: đọc chứ không viết. GCC đổi phép nhân 3 thành một lệnh `lea` nhanh hơn. Trang Compiler Explorer (godbolt.org) cho xem ngay trên trình duyệt.","This is how most people use assembly: reading, not writing. GCC turns a multiplication by 3 into one faster `lea`. Compiler Explorer (godbolt.org) shows this in the browser.",[["int triple(int x) {\n    return x * 3;\n}",""],["gcc -O2 -S -masm=intel triple.c -o -","triple:\n        lea     eax, [rdi+rdi*2]\n        ret","sh"]]],
      ["Đi từng lệnh bằng gdb","Stepping with gdb","`layout asm` hiện mã đang chạy, `si` chạy đúng một lệnh, `info registers` xem thanh ghi. Đây là cách học nhanh nhất vì thấy từng số thay đổi.","`layout asm` shows the running code, `si` executes a single instruction and `info registers` prints registers. It is the quickest way to learn, since you see every value change.",[["gdb ./loop\n(gdb) break _start\n(gdb) run\n(gdb) layout asm\n(gdb) si\n(gdb) info registers eax ecx","","sh"]]],
      ["Thử intrinsics trước","Try intrinsics first","Intrinsics là hàm C ứng gần như một-một với lệnh CPU, ở đây là SIMD nhân bốn số cùng lúc. Compiler vẫn lo thanh ghi cho bạn, nên dễ bảo trì hơn viết `.asm` riêng.","Intrinsics are C functions that map almost one-to-one to CPU instructions, here SIMD multiplying four numbers at once. The compiler still manages registers, so it is easier to maintain than a separate `.asm` file.",[["#include <stdio.h>\n#include <immintrin.h>\n\nint main(void) {\n    __m128 a = _mm_setr_ps(1, 2, 3, 4);\n    __m128 b = _mm_set1_ps(10);\n    float out[4];\n    _mm_storeu_ps(out, _mm_mul_ps(a, b));\n    printf(\"%g %g %g %g\\n\", out[0], out[1], out[2], out[3]);\n}","10 20 30 40"]]]
    ]]
  ],
  wasm: [
    ["Đưa WebAssembly vào trang web", "Using WebAssembly on a page", [
      ["Bên trong một module","Inside a module","File `.wasm` là dạng nhị phân, còn `.wat` là dạng chữ của cùng nội dung để người đọc được. Máy ảo dùng stack: đẩy hai số vào, lệnh `i32.add` lấy ra cộng rồi đẩy kết quả lại.","A `.wasm` file is binary; `.wat` is the same content as readable text. The machine is stack-based: push two numbers, and `i32.add` pops them and pushes the sum.",[["(module\n  (func (export \"add\") (param i32 i32) (result i32)\n    local.get 0\n    local.get 1\n    i32.add))","","text"],["wat2wasm add.wat -o add.wasm","","sh"]]],
      ["Nạp và gọi từ JavaScript","Loading and calling from JavaScript","`instantiateStreaming` vừa tải vừa biên dịch. Server phải trả `Content-Type: application/wasm`, sai kiểu là lỗi hay gặp nhất. Tham số thứ hai là các hàm JavaScript cho module gọi ngược lại.","`instantiateStreaming` compiles while downloading. The server must send `Content-Type: application/wasm`; a wrong type is the most common error. The second argument holds JavaScript functions the module may call.",[["const { instance } = await WebAssembly.instantiateStreaming(fetch(\"add.wasm\"), {});\nconsole.log(instance.exports.add(2, 3));","5"]]],
      ["Truyền mảng và chuỗi","Passing arrays and strings","Hàm của module nhận số. Mảng hay chuỗi phải chép vào bộ nhớ của module rồi đưa vị trí bắt đầu và độ dài. Bộ nhớ nở ra thì view cũ mất tác dụng, nên tạo view mới ngay trước khi dùng.","Module functions take numbers. Arrays and strings are copied into the module's memory, then you pass the start position and length. When memory grows, old views stop working, so create a new view right before use.",[["const { memory, alloc, sum } = instance.exports;\nconst data = [1.5, 2.5, 4];\nconst at = alloc(data.length * 4);\nnew Float32Array(memory.buffer, at, data.length).set(data);\nconsole.log(sum(at, data.length));","8"]]]
    ]],
    ["Biên dịch sang WebAssembly", "Compiling to WebAssembly", [
      ["Từ Rust","From Rust","`#[wasm_bindgen]` đánh dấu hàm cho JavaScript gọi, và tự lo việc chép chuỗi, mảng. `wasm-pack` build ra một thư mục `pkg` import được như module thường.","`#[wasm_bindgen]` marks functions JavaScript can call and handles copying strings and arrays. `wasm-pack` builds a `pkg` folder you import like any module.",[["use wasm_bindgen::prelude::*;\n\n#[wasm_bindgen]\npub fn greet(name: &str) -> String {\n    format!(\"Hello {name}\")\n}",""],["wasm-pack build --target web","","sh"],["import init, { greet } from \"./pkg/app.js\";\n\nawait init();\nconsole.log(greet(\"An\"));","Hello An"]]],
      ["Từ C và C++","From C and C++","Emscripten thay cho GCC, Clang và giả lập luôn file, bàn phím, OpenGL. Build ra `.html` thì có sẵn trang để thử. Phải mở qua một web server, không mở thẳng từ ổ đĩa.","Emscripten replaces GCC or Clang and also emulates files, input and OpenGL. An `.html` output gives you a ready test page. Open it through a web server, not straight from disk.",[["emcc main.cpp -O2 -o index.html\npython -m http.server","","sh"]]],
      ["Chạy ngoài trình duyệt","Outside the browser","WASI cho module dùng file, đồng hồ, mạng, nhưng chỉ những gì bạn cho phép. Nhờ vậy nó hợp để chạy plugin của người khác.","WASI lets modules use files, clocks and networking, but only what you allow. That makes it a good way to run other people's plugins.",[["rustup target add wasm32-wasip2\ncargo build --release --target wasm32-wasip2\nwasmtime run --dir=./data target/wasm32-wasip2/release/app.wasm","","sh"]]]
    ]]
  ],
  zig: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Zig là ngôn ngữ hệ thống nhỏ gọn, nhắm thay C: không có macro, không cấp phát bộ nhớ ngầm, không có luồng điều khiển ẩn. Zig chưa ra bản 1.0 nên cú pháp và thư viện chuẩn còn đổi giữa các phiên bản; các ví dụ ở đây chạy với Zig 0.17.",
        "Zig is a small systems language aiming to replace C: no macros, no hidden allocations and no hidden control flow. It has not reached 1.0, so syntax and the standard library still change between versions; these examples run on Zig 0.17.",
        [[`const std = @import("std");

pub fn main() void {
    std.debug.print("Hello {s}\\n", .{"Zig"});
}`, `Hello Zig`],
        [`zig run main.zig
zig build-exe main.zig -O ReleaseFast
zig cc main.c -o main      # Zig also compiles C`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "`const` không đổi, `var` đổi được và bắt buộc phải có thay đổi. Số ghi rõ số bit, kể cả lạ như `u7`. Tràn số bị bắt ở bản debug; muốn quay vòng thì viết `+%`. Ép kiểu phải tường minh.",
        "`const` never changes; `var` may change and must actually be modified. Integers state their bit width, even odd ones like `u7`. Overflow is caught in debug builds; write `+%` to wrap. Conversions are explicit.",
        [[`const std = @import("std");

pub fn main() void {
    const a: i32 = 7;
    var count: u8 = 255;
    count +%= 1;
    const half = @as(f64, @floatFromInt(a)) / 2.0;
    const small: u8 = @intCast(a);
    std.debug.print("{d} {d} {d:.1} {d}\\n", .{ @divTrunc(a, 2), count, half, small });
}`, `3 0 3.5 7`]]],
      ["Mảng, slice, chuỗi", "Arrays, slices, strings",
        "Mảng `[3]u8` có độ dài cố định thuộc về kiểu. Slice `[]const u8` là con trỏ kèm độ dài và được kiểm tra giới hạn. Chuỗi chỉ là slice byte UTF-8, so sánh bằng `std.mem.eql`.",
        "An array `[3]u8` has its length in the type. A slice `[]const u8` is a pointer plus a length and is bounds-checked. Strings are just UTF-8 byte slices, compared with `std.mem.eql`.",
        [[`const std = @import("std");

pub fn main() void {
    const nums = [_]i32{ 3, 1, 2 };
    const part = nums[1..];
    const name: []const u8 = "tokyo";
    std.debug.print("{d} {any} {s}\\n", .{ nums.len, part, name[0..3] });
    std.debug.print("{}\\n", .{std.mem.eql(u8, name, "tokyo")});
}`, `3 { 1, 2 } tok
true`]]]
    ]],
    ["Điều khiển và hàm", "Control flow and functions", [
      ["if và switch", "if and switch",
        "Cả hai đều là biểu thức. `switch` phải xử lý đủ trường hợp và nhận được khoảng giá trị.",
        "Both are expressions. `switch` must be exhaustive and accepts ranges.",
        [[`const std = @import("std");

fn grade(score: u8) u8 {
    return switch (score) {
        80...100 => 'A',
        65...79 => 'B',
        else => 'C',
    };
}

pub fn main() void {
    const s: u8 = 72;
    const result = if (s >= 50) "pass" else "fail";
    std.debug.print("{c} {s}\\n", .{ grade(s), result });
}`, `B pass`]]],
      ["Vòng lặp", "Loops",
        "`for` duyệt slice và khoảng số, đi song song nhiều dãy được. `while` có phần tăng đặt sau dấu hai chấm.",
        "`for` walks slices and ranges, several in parallel. `while` can have a continue expression after a colon.",
        [[`const std = @import("std");

pub fn main() void {
    for ([_][]const u8{ "a", "b" }, 0..) |item, i| {
        std.debug.print("{d}{s} ", .{ i, item });
    }
    var i: u32 = 0;
    var sum: u32 = 0;
    while (i < 5) : (i += 1) {
        if (i == 2) continue;
        sum += i;
    }
    std.debug.print("{d}\\n", .{sum});
}`, `0a 1b 8`]]],
      ["Optional", "Optionals",
        "`?T` là có thể `null`. `orelse` cho giá trị thay thế, `if (x) |v|` lấy giá trị ra. Con trỏ thường không bao giờ null.",
        "`?T` may be `null`. `orelse` gives a fallback and `if (x) |v|` unwraps. Ordinary pointers are never null.",
        [[`const std = @import("std");

fn indexOf(list: []const i32, want: i32) ?usize {
    for (list, 0..) |v, i| if (v == want) return i;
    return null;
}

pub fn main() void {
    const list = [_]i32{ 4, 8 };
    if (indexOf(&list, 8)) |i| std.debug.print("found {d}\\n", .{i});
    std.debug.print("{d}\\n", .{indexOf(&list, 5) orelse 99});
}`, `found 1
99`]]],
      ["Lỗi", "Errors",
        "Lỗi là giá trị thuộc một tập lỗi. `!T` là kết quả hoặc lỗi. `try` trả lỗi ra ngoài, `catch` xử lý tại chỗ. Bỏ qua lỗi là lỗi biên dịch.",
        "Errors are values in an error set. `!T` is a result or an error. `try` passes the error up and `catch` handles it on the spot. Ignoring an error doesn't compile.",
        [[`const std = @import("std");

const PortError = error{ Empty, TooBig };

fn port(text: []const u8) !u16 {
    if (text.len == 0) return PortError.Empty;
    const n = try std.fmt.parseInt(u32, text, 10);
    if (n > 65535) return PortError.TooBig;
    return @intCast(n);
}

pub fn main() void {
    for ([_][]const u8{ "80", "", "x", "99999" }) |t| {
        const p = port(t) catch |err| {
            std.debug.print("error: {s}\\n", .{@errorName(err)});
            continue;
        };
        std.debug.print("port {d}\\n", .{p});
    }
}`, `port 80
error: Empty
error: InvalidCharacter
error: TooBig`]]]
    ]],
    ["Dữ liệu và bộ nhớ", "Data and memory", [
      ["Struct, enum, union", "Structs, enums, unions",
        "Struct có thể chứa hàm, hàm nhận chính nó ở tham số đầu thì gọi được bằng dấu chấm. `union(enum)` là một trong nhiều dạng kèm dữ liệu.",
        "Structs can hold functions, and those taking the struct first can be called with a dot. A `union(enum)` is one of several forms with data attached.",
        [[`const std = @import("std");

const Account = struct {
    owner: []const u8,
    balance: u32 = 0,

    fn deposit(self: *Account, n: u32) void {
        self.balance += n;
    }
};

const Shape = union(enum) {
    square: f32,
    rect: struct { w: f32, h: f32 },

    fn area(self: Shape) f32 {
        return switch (self) {
            .square => |s| s * s,
            .rect => |r| r.w * r.h,
        };
    }
};

pub fn main() void {
    var acc = Account{ .owner = "An" };
    acc.deposit(50);
    const s = Shape{ .rect = .{ .w = 2, .h = 3 } };
    std.debug.print("{s} {d} {d}\\n", .{ acc.owner, acc.balance, s.area() });
}`, `An 50 6`]]],
      ["Allocator và defer", "Allocators and defer",
        "Hàm cần bộ nhớ heap phải nhận allocator qua tham số, nên bạn luôn biết chỗ nào cấp phát. `defer` chạy khi ra khỏi khối, đặt ngay sau chỗ cấp phát để khỏi quên giải phóng. `errdefer` chỉ chạy khi có lỗi.",
        "Functions needing heap memory take an allocator as a parameter, so you always see where allocation happens. `defer` runs on leaving the block; put it right after allocating so freeing isn't forgotten. `errdefer` runs only on error.",
        [[`const std = @import("std");

fn squares(gpa: std.mem.Allocator, n: usize) ![]usize {
    const out = try gpa.alloc(usize, n);
    for (out, 0..) |*slot, i| slot.* = i * i;
    return out;
}

pub fn main() !void {
    var arena = std.heap.ArenaAllocator.init(std.heap.page_allocator);
    defer arena.deinit();
    const gpa = arena.allocator();

    const list = try squares(gpa, 5);
    const text = try std.fmt.allocPrint(gpa, "last={d}", .{list[4]});
    std.debug.print("{any} {s}\\n", .{ list, text });
}`, `{ 0, 1, 4, 9, 16 } last=16`]]],
      ["comptime", "comptime",
        "Zig dùng chính ngôn ngữ của nó để chạy code lúc biên dịch, thay cho macro và template. Generic là hàm nhận kiểu làm tham số `comptime` và có thể trả về kiểu mới.",
        "Zig runs its own language at compile time instead of using macros and templates. Generics are functions taking a type as a `comptime` parameter, and they can return a new type.",
        [[`const std = @import("std");

fn largest(comptime T: type, list: []const T) T {
    var best = list[0];
    for (list) |v| best = @max(best, v);
    return best;
}

fn Pair(comptime T: type) type {
    return struct { a: T, b: T };
}

const table = blk: {
    var t: [5]u32 = undefined;
    for (&t, 0..) |*slot, i| slot.* = i * i;
    break :blk t;
};

pub fn main() void {
    const p = Pair(u8){ .a = 1, .b = 2 };
    std.debug.print("{d} {d} {any}\\n", .{ largest(i32, &.{ 3, 9, 4 }), p.a + p.b, table });
}`, `9 3 { 0, 1, 4, 9, 16 }`]]],
      ["Test và build", "Tests and builds",
        "Khối `test` nằm cạnh code và chạy bằng `zig test`. `std.testing.allocator` báo lỗi nếu rò rỉ bộ nhớ. Zig biên dịch chéo sang hệ khác mà không cần cài thêm gì.",
        "`test` blocks sit beside the code and run with `zig test`. `std.testing.allocator` fails on leaks. Zig cross-compiles to other systems with nothing extra to install.",
        [[`fn add(a: i32, b: i32) i32 {
    return a + b;
}

test "adds numbers" {
    try std.testing.expectEqual(5, add(2, 3));
}`, ""],
        [`zig test main.zig
zig init && zig build run
zig build-exe main.zig -target aarch64-linux`, "", "sh"]]]
    ]]
  ],
  php: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy PHP", "Running PHP",
        "Code PHP nằm sau thẻ `<?php`, có thể trộn với HTML. Trên server, mỗi request chạy script từ đầu rồi xóa sạch, nên không có trạng thái giữ lại giữa các request. Thử nhanh bằng `php -S`. Các ví dụ sau bỏ thẻ mở `<?php`.",
        "PHP code follows a `<?php` tag and can be mixed with HTML. On a server each request runs the script from scratch and discards everything, so no state survives between requests. Try things quickly with `php -S`. Later examples leave out the `<?php` tag.",
        [[`$name = "PHP";
echo "Hello $name\\n";`, `Hello PHP`],
        [`php app.php
php -S localhost:8000 -t public`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "Biến bắt đầu bằng `$`, kiểu đi theo giá trị. PHP hay tự ép kiểu; đặt `declare(strict_types=1)` ở đầu file để tham số sai kiểu báo lỗi. Dùng `===` thay cho `==`.",
        "Variables start with `$` and the type follows the value. PHP converts types freely; put `declare(strict_types=1)` at the top of a file so wrong argument types raise errors. Use `===` rather than `==`.",
        [[`$count = 3;
$price = 9.5;
$ok = true;
$none = null;
var_dump($count * $price, "5" + 3, "5" == 5, "5" === 5, 7 / 2, intdiv(7, 2));
echo $none ?? "default", " ", gettype($ok), "\\n";`, `float(28.5)
int(8)
bool(true)
bool(false)
float(3.5)
int(3)
default boolean`]]],
      ["Chuỗi", "Strings",
        "Nháy kép thay biến vào chuỗi, nháy đơn thì không. Nối chuỗi bằng dấu chấm. Chữ có dấu phải dùng hàm `mb_`, vì hàm thường đếm byte.",
        "Double quotes expand variables and single quotes don't. Join with a dot. Accented text needs the `mb_` functions, since the plain ones count bytes.",
        [[`$city = "tokyo";
$user = ["name" => "An"];
echo "Hi {$user['name']}", ' $city', " " . strtoupper($city), "\\n";
echo substr($city, 0, 3), " ", str_contains($city, "ky") ? "yes" : "no", " ", str_replace("o", "0", $city), "\\n";
echo strlen("Hà"), " ", sprintf("%05.1f|%03d", 3.14159, 7), "\\n";
echo implode("-", explode(",", "a,b,c")), "\\n";`, `Hi An $city TOKYO
tok yes t0ky0
3 003.1|007
a-b-c`],
        [`mb_strlen("Hà");          // 2, needs the mbstring extension
mb_strtoupper("hà nội");  // HÀ NỘI`, ""]]]
    ]],
    ["Điều kiện và vòng lặp", "Conditions and loops", [
      ["if và match", "if and match",
        "Giá trị coi là sai: `false`, `0`, `\"\"`, `\"0\"`, `[]`, `null`. `match` (PHP 8) so sánh bằng `===`, trả về giá trị và báo lỗi khi không nhánh nào khớp, an toàn hơn `switch`.",
        "Falsy values are `false`, `0`, `\"\"`, `\"0\"`, `[]` and `null`. `match` (PHP 8) compares with `===`, returns a value and throws if nothing matches, which makes it safer than `switch`.",
        [[`$score = 72;
$grade = match (true) {
    $score >= 80 => "A",
    $score >= 65 => "B",
    default => "C",
};
echo $grade, "\\n";

if ($score >= 50 && !empty($grade)) {
    echo "pass\\n";
} elseif ($score > 40) {
    echo "retry\\n";
}
echo match ("SUN") { "SAT", "SUN" => "rest", "MON" => "work" }, "\\n";`, `B
pass
rest`]]],
      ["Vòng lặp", "Loops",
        "`foreach` là vòng lặp dùng nhiều nhất, lấy được cả khóa. Khi lặp bằng tham chiếu `&$x`, nhớ `unset($x)` sau vòng lặp vì biến vẫn trỏ vào phần tử cuối.",
        "`foreach` is the workhorse and can yield keys too. When looping by reference with `&$x`, call `unset($x)` afterwards, because the variable still points at the last element.",
        [[`foreach (["An" => 20, "Binh" => 25] as $name => $age) {
    echo "$name=$age ";
}
for ($i = 0; $i < 3; $i++) echo $i;

$n = 27;
$steps = 0;
while ($n !== 1) {
    $n = $n % 2 === 0 ? intdiv($n, 2) : 3 * $n + 1;
    $steps++;
}
echo " $steps\\n";

$nums = [1, 2, 3];
foreach ($nums as &$x) $x *= 10;
unset($x);
echo implode(",", $nums), "\\n";`, `An=20 Binh=25 012 111
10,20,30`]]]
    ]],
    ["Mảng và hàm", "Arrays and functions", [
      ["Mảng", "Arrays",
        "Một kiểu `array` duy nhất vừa là danh sách vừa là map có thứ tự. Gán mảng là chép. Truy cập khóa không có chỉ cảnh báo, dùng `??` để đặt mặc định.",
        "A single `array` type is both a list and an ordered map. Assigning copies. Reading a missing key only warns; use `??` for a default.",
        [[`$list = [3, 1, 2];
$list[] = 5;
sort($list);
echo implode(",", $list), " ", count($list), " ", in_array(5, $list) ? "has 5" : "", "\\n";

$user = ["name" => "An", "age" => 20];
$user["city"] = "Hue";
unset($user["age"]);
["name" => $name] = $user;
echo $name, " ", $user["phone"] ?? "none", " ", json_encode([...$user, "vip" => true]), "\\n";`, `1,2,3,5 4 has 5
An none {"name":"An","city":"Hue","vip":true}`]]],
      ["array_map, array_filter", "array_map, array_filter",
        "Thứ tự tham số không thống nhất: `array_map` nhận hàm trước, `array_filter` nhận mảng trước. `array_filter` giữ nguyên khóa cũ, gọi `array_values` để đánh số lại.",
        "Argument order is inconsistent: `array_map` takes the function first and `array_filter` the array first. `array_filter` keeps the old keys; call `array_values` to renumber.",
        [[`$items = [
    ["name" => "pen", "price" => 2],
    ["name" => "lamp", "price" => 30],
    ["name" => "desk", "price" => 90],
];
$big = array_values(array_filter($items, fn($i) => $i["price"] > 10));
echo implode(",", array_column($big, "name")), "\\n";
echo array_sum(array_map(fn($i) => $i["price"], $items)), "\\n";

usort($items, fn($a, $b) => $b["price"] <=> $a["price"]);
echo $items[0]["name"], "\\n";`, `lamp,desk
122
desk`]]],
      ["Hàm", "Functions",
        "Nên khai báo kiểu tham số và kiểu trả về. Gọi được bằng tên tham số. Closure thường phải `use` biến bên ngoài, arrow function `fn` tự thấy.",
        "Declare parameter and return types. Arguments can be passed by name. Regular closures need `use` for outside variables, while `fn` arrow functions see them automatically.",
        [[`function greet(string $name, string $prefix = "Hi", string ...$tags): string {
    return "$prefix $name" . ($tags ? " #" . implode(" #", $tags) : "");
}
echo greet(prefix: "Yo", name: "An"), " | ", greet("Binh", "Hi", "a", "b"), "\\n";

function find(int $id): ?string { return $id === 1 ? "An" : null; }
echo find(2) ?? "not found", "\\n";

$rate = 1.1;
$tax = function (float $x) use ($rate) { return round($x * $rate, 2); };
$twice = fn($x) => $x * 2;
echo $tax(10), " ", $twice(21), " ", implode(",", array_map(strtoupper(...), ["a", "b"])), "\\n";`, `Yo An | Hi Binh #a #b
not found
11 42 A,B`]]]
    ]],
    ["Hướng đối tượng và lỗi", "Objects and errors", [
      ["Class", "Classes",
        "Khai báo thuộc tính ngay trong constructor cho gọn. `readonly` chỉ gán được một lần. `->` cho object, `::` cho static và hằng số.",
        "Declare properties right in the constructor for brevity. `readonly` can be set only once. Use `->` for objects and `::` for static members and constants.",
        [[`class Account {
    const CURRENCY = "VND";
    private int $balance = 0;

    public function __construct(public readonly string $owner) {}

    public function deposit(int $amount): static {
        if ($amount <= 0) throw new InvalidArgumentException("amount must be positive");
        $this->balance += $amount;
        return $this;
    }
    public function balance(): int { return $this->balance; }
}

$acc = (new Account("An"))->deposit(50)->deposit(20);
echo $acc->owner, " ", $acc->balance(), " ", Account::CURRENCY, "\\n";`, `An 70 VND`]]],
      ["Interface, trait, enum", "Interfaces, traits, enums",
        "Kế thừa một class, cài nhiều interface. `trait` chép phương thức vào nhiều class. `enum` (PHP 8.1) có thể gắn giá trị để lưu database.",
        "Extend one class and implement many interfaces. A `trait` copies methods into several classes. An `enum` (PHP 8.1) can carry a value for storing in a database.",
        [[`enum Status: string {
    case Draft = "draft";
    case Live = "live";
    public function label(): string { return ucfirst($this->value); }
}
interface HasArea { public function area(): float; }
trait Describes {
    public function describe(): string { return static::class . " " . $this->area(); }
}
class Square implements HasArea {
    use Describes;
    public function __construct(private float $side) {}
    public function area(): float { return $this->side ** 2; }
}
echo (new Square(3))->describe(), " ", Status::from("live")->label(), " ", Status::tryFrom("x")?->label() ?? "unknown", "\\n";`, `Square 9 Live unknown`]]],
      ["Exception", "Exceptions",
        "`Throwable` là gốc chung của `Exception` và `Error`. Bắt được nhiều loại trong một `catch`.",
        "`Throwable` is the common root of `Exception` and `Error`. One `catch` can take several types.",
        [[`function parse(string $json): array {
    return json_decode($json, true, flags: JSON_THROW_ON_ERROR);
}
try {
    echo parse('{"port": 80}')["port"], "\\n";
    parse("{oops");
} catch (JsonException | TypeError $e) {
    echo $e::class, ": ", $e->getMessage(), "\\n";
} finally {
    echo "done\\n";
}`, `80
JsonException: Syntax error
done`]]]
    ]],
    ["Web và dự án", "Web and projects", [
      ["Form và bảo mật", "Forms and security",
        "Dữ liệu gửi lên nằm trong `$_GET`, `$_POST`. Luôn escape khi in ra bằng `htmlspecialchars` để chặn XSS. Mật khẩu phải qua `password_hash`, không bao giờ lưu thẳng.",
        "Submitted data arrives in `$_GET` and `$_POST`. Always escape output with `htmlspecialchars` to block XSS. Passwords go through `password_hash` and are never stored as is.",
        [[`$input = '<script>alert(1)</script>';
echo htmlspecialchars($input), "\\n";

$hash = password_hash("secret", PASSWORD_DEFAULT);
var_dump(password_verify("secret", $hash), password_verify("wrong", $hash));
var_dump(filter_var("a@example.com", FILTER_VALIDATE_EMAIL), filter_var("x", FILTER_VALIDATE_INT));`, `&lt;script&gt;alert(1)&lt;/script&gt;
bool(true)
bool(false)
string(13) "a@example.com"
bool(false)`]]],
      ["Database với PDO", "Databases with PDO",
        "PDO nói chuyện với nhiều loại database. Luôn dùng prepared statement với tham số, không nối chuỗi vào SQL, để chặn SQL injection.",
        "PDO talks to many databases. Always use prepared statements with parameters and never concatenate into SQL, which prevents SQL injection.",
        [[`$db = new PDO("mysql:host=localhost;dbname=app;charset=utf8mb4", $user, $password, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);

$stmt = $db->prepare("SELECT id, name FROM users WHERE age > ? AND city = ?");
$stmt->execute([18, $city]);
foreach ($stmt as $row) {
    echo htmlspecialchars($row["name"]);
}`, ""]]],
      ["Composer và Laravel", "Composer and Laravel",
        "Composer quản lý thư viện và tự nạp class theo namespace (PSR-4). Laravel là framework phổ biến nhất, có sẵn routing, ORM Eloquent, queue.",
        "Composer manages libraries and autoloads classes by namespace (PSR-4). Laravel is the most popular framework, with routing, the Eloquent ORM and queues built in.",
        [[`composer require guzzlehttp/guzzle
composer create-project laravel/laravel shop
php artisan make:model Product -mc
php artisan migrate`, "", "sh"],
        [`Route::post('/products', function (Request $request) {
    $data = $request->validate([
        'name'  => 'required|string|max:100',
        'price' => 'required|integer|min:0',
    ]);
    return Product::create($data);
});`, ""]]]
    ]]
  ],
  ruby: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Ruby", "Running Ruby",
        "Ruby đề cao code đọc như câu văn. Mọi thứ đều là object, kể cả số. Ngoặc tròn khi gọi phương thức thường bỏ được. `irb` mở chế độ gõ thử từng dòng.",
        "Ruby aims for code that reads like prose. Everything is an object, numbers included. Parentheses on method calls are usually optional. `irb` opens an interactive prompt.",
        [[`name = "Ruby"
puts "Hello #{name}"
puts 5.even?, 3.7.round, -4.abs`, `Hello Ruby
false
4
4`]]],
      ["Chuỗi và symbol", "Strings and symbols",
        "Nháy kép chèn được `#{}`, nháy đơn thì không. Symbol `:name` là tên bất biến, dùng làm khóa. Phương thức kết thúc bằng `!` thường sửa tại chỗ, bằng `?` trả về đúng sai.",
        "Double quotes allow `#{}` and single quotes don't. A symbol `:name` is an immutable name used for keys. Methods ending in `!` usually modify in place and those ending in `?` return true or false.",
        [[`city = +"tokyo"
puts city.upcase, city[0, 3], city[-1], city.include?("ky")
city << "!"
city.capitalize!
puts city, city.length
puts "a,b,c".split(",").join("-"), "ab" * 2, format("%05.1f|%03d", 3.14159, 7)
puts :name.class, "42".to_i + 1, 7 / 2, 7.fdiv(2)`, `TOKYO
tok
o
true
Tokyo!
6
a-b-c
abab
003.1|007
Symbol
43
3
3.5`]]],
      ["nil và truthy", "nil and truthiness",
        "Chỉ `nil` và `false` là sai; `0` và chuỗi rỗng đều đúng. `&.` gọi an toàn khi có thể là `nil`, `||=` gán nếu đang trống.",
        "Only `nil` and `false` are falsy; `0` and the empty string are true. `&.` calls safely when something may be `nil`, and `||=` assigns if empty.",
        [[`user = nil
puts user&.name.inspect
title = user || "guest"
count ||= 10
puts title, count
puts "zero is true" if 0`, `nil
guest
10
zero is true`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if, unless, case", "if, unless, case",
        "Điều kiện đặt được sau câu lệnh. `unless` là `if not`. `case ... in` khớp theo cấu trúc dữ liệu.",
        "A condition can follow the statement. `unless` means `if not`. `case ... in` matches the structure of data.",
        [[`score = 72
grade = case score
        when 80.. then "A"
        when 65...80 then "B"
        else "C"
        end
puts grade
puts "pass" unless score < 50

config = { db: { user: "an", port: 5432 } }
case config
in { db: { user: String => user, port: Integer => port } } if port > 1000
  puts "#{user} #{port}"
end`, `B
pass
an 5432`]]],
      ["Vòng lặp và block", "Loops and blocks",
        "Ruby ít dùng `for`, thay vào đó gọi phương thức kèm block. Block là đoạn code trong `do ... end` hoặc `{ }`, nhận tham số giữa hai dấu gạch đứng.",
        "Ruby rarely uses `for`; you call methods with a block instead. A block is code in `do ... end` or `{ }`, taking parameters between vertical bars.",
        [[`3.times { |i| print i, " " }
1.step(10, 3) { |i| print i, " " }
%w[a b].each_with_index { |s, i| print i, s, " " }

n, steps = 27, 0
until n == 1
  n = n.even? ? n / 2 : 3 * n + 1
  steps += 1
end
puts steps`, `0 1 2 1 4 7 10 0a 1b 111`]]],
      ["Array", "Arrays",
        "Mảng chứa được mọi kiểu. `map`, `select`, `reject`, `sum`, `sort_by` có sẵn. `&:name` là viết gọn cho block chỉ gọi một phương thức.",
        "Arrays hold any type. `map`, `select`, `reject`, `sum` and `sort_by` are built in. `&:name` is shorthand for a block calling one method.",
        [[`nums = [3, 1, 2]
nums << 5
p nums.sort, nums.first, nums[1..], nums.include?(5)
p nums.select(&:odd?).map { |n| n * n }, nums.sum, nums.max
p nums.partition { |n| n > 2 }, nums.each_slice(2).to_a
first, *rest = nums
p first, rest`, `[1, 2, 3, 5]
3
[1, 2, 5]
true
[9, 1, 25]
11
5
[[3, 5], [1, 2]]
[[3, 1], [2, 5]]
3
[1, 2, 5]`]]],
      ["Hash", "Hashes",
        "Hash giữ thứ tự thêm vào. `fetch` báo lỗi khi thiếu khóa, `[]` trả về `nil`. `Hash.new(0)` đặt giá trị mặc định.",
        "Hashes keep insertion order. `fetch` raises when a key is missing, `[]` returns `nil`. `Hash.new(0)` sets a default value.",
        [[`user = { name: "An", age: 20 }
user[:city] = "Hue"
p user[:phone], user.fetch(:phone, "none"), user.keys
user.each { |key, value| print key, "=", value, " " }
puts

count = Hash.new(0)
"to be or not to be".split.each { |w| count[w] += 1 }
p count, count.max_by { |_, n| n }, user.transform_values(&:to_s)
p %w[a b a].tally, (1..4).group_by(&:even?)`, `nil
"none"
[:name, :age, :city]
name=An age=20 city=Hue 
{"to" => 2, "be" => 2, "or" => 1, "not" => 1}
["to", 2]
{name: "An", age: "20", city: "Hue"}
{"a" => 2, "b" => 1}
{false => [1, 3], true => [2, 4]}`]]]
    ]],
    ["Phương thức và object", "Methods and objects", [
      ["Phương thức", "Methods",
        "Giá trị của dòng cuối được trả về tự động. Tham số có tên giúp lời gọi rõ ràng. `yield` chạy block được truyền vào.",
        "The last line's value is returned automatically. Keyword arguments make calls clear. `yield` runs the block passed in.",
        [[`def greet(name, prefix: "Hi", **extra)
  "#{prefix} #{name} #{extra.size}"
end
puts greet("An"), greet("Binh", prefix: "Yo", vip: true)

def timed(label)
  result = yield 10
  "#{label}: #{result}"
end
puts timed("sum") { |n| (1..n).sum }

square = ->(x) { x * x }
puts square.call(5), square.(6), [1, 2].map(&square).inspect`, `Hi An 0
Yo Binh 1
sum: 55
25
36
[1, 4]`]]],
      ["Class", "Classes",
        "Biến bắt đầu bằng `@` thuộc về object và luôn kín. `attr_reader`, `attr_accessor` sinh phương thức đọc ghi. `self.` khai báo phương thức của class.",
        "Variables starting with `@` belong to the object and are always private. `attr_reader` and `attr_accessor` generate accessors. `self.` defines a class method.",
        [[`class Account
  attr_reader :owner, :balance

  def initialize(owner)
    @owner = owner
    @balance = 0
  end

  def self.open(owner) = new(owner)

  def deposit(amount)
    raise ArgumentError, "amount must be positive" unless amount.positive?
    @balance += amount
    self
  end

  def to_s = "#{owner}: #{balance}"
end

puts Account.open("An").deposit(50).deposit(20)`, `An: 70`]]],
      ["Kế thừa và module", "Inheritance and modules",
        "Mỗi class kế thừa một class, nhưng `include` được nhiều module (mixin). `Comparable`, `Enumerable` cho rất nhiều phương thức chỉ từ một phương thức bạn viết. `Data.define` tạo class dữ liệu bất biến.",
        "A class inherits from one class but can `include` many modules (mixins). `Comparable` and `Enumerable` give many methods from the single one you write. `Data.define` creates an immutable data class.",
        [[`module Greets
  def hello = "I am #{name}"
end

class Animal
  include Greets
  include Comparable
  attr_reader :name, :size
  def initialize(name, size) = (@name, @size = name, size)
  def <=>(other) = size <=> other.size
end

class Dog < Animal
  def hello = super + ", woof"
end

rex = Dog.new("Rex", 5)
puts rex.hello, rex > Animal.new("Cat", 3)

Point = Data.define(:x, :y)
p Point.new(x: 1, y: 2).with(y: 9), Point.new(1, 2) == Point.new(1, 2)`, `I am Rex, woof
true
#<data Point x=1, y=9>
true`]]],
      ["Lỗi", "Errors",
        "`begin ... rescue ... ensure`. Trong phương thức có thể viết thẳng `rescue`. Nên kế thừa `StandardError` khi tạo lỗi riêng; `rescue` trống chỉ bắt nhóm này.",
        "Use `begin ... rescue ... ensure`; inside a method you can write `rescue` directly. Inherit from `StandardError` for your own errors, which is what a bare `rescue` catches.",
        [[`class ConfigError < StandardError; end

def port(text)
  n = Integer(text)
  raise ConfigError, "#{n} is out of range" unless (1..65535).cover?(n)
  n
rescue ArgumentError
  "not a number"
ensure
  print "checked "
end

puts port("80"), port("x")
begin
  port("99999")
rescue ConfigError => e
  puts "error: #{e.message}"
end`, `checked checked 80
not a number
checked error: 99999 is out of range`]]],
      ["Metaprogramming", "Metaprogramming",
        "Class vẫn mở, có thể thêm phương thức cho cả kiểu có sẵn. `define_method` sinh phương thức lúc chạy. Rails dựa nhiều vào cơ chế này; trong code thường hãy dùng ít thôi vì khó tìm nguồn gốc.",
        "Classes stay open, so you can add methods even to built-in types. `define_method` creates methods at runtime. Rails relies on this heavily; use it sparingly in ordinary code because origins become hard to trace.",
        [[`class Integer
  def minutes = self * 60
end
puts 5.minutes

class Settings
  %w[host port].each do |key|
    define_method("#{key}=") { |v| (@data ||= {})[key] = v }
    define_method(key) { @data&.fetch(key, nil) }
  end
end
s = Settings.new
s.host = "localhost"
puts s.host, s.respond_to?(:port), s.public_send(:host)`, `300
localhost
true
localhost`]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Gem và Bundler", "Gems and Bundler",
        "Thư viện gọi là gem. `Gemfile` khai báo, `Gemfile.lock` ghi phiên bản chính xác và phải commit. Chạy lệnh qua `bundle exec` để dùng đúng phiên bản.",
        "Libraries are called gems. The `Gemfile` declares them and `Gemfile.lock` records exact versions, so commit it. Run commands through `bundle exec` to use the right versions.",
        [[`bundle init
bundle add rspec
bundle install
bundle exec rspec`, "", "sh"]]],
      ["Ruby on Rails", "Ruby on Rails",
        "Rails theo nguyên tắc quy ước thay cho cấu hình: đặt tên đúng thì các phần tự nối với nhau. Active Record biến mỗi bảng thành một class.",
        "Rails favours convention over configuration: name things right and the parts connect themselves. Active Record turns each table into a class.",
        [[`# app/models/post.rb
class Post < ApplicationRecord
  belongs_to :user
  has_many :comments, dependent: :destroy
  validates :title, presence: true, length: { maximum: 100 }
  scope :recent, -> { order(created_at: :desc).limit(10) }
end

# app/controllers/posts_controller.rb
class PostsController < ApplicationController
  def create
    @post = current_user.posts.build(params.expect(post: [:title, :body]))
    if @post.save
      redirect_to @post
    else
      render :new, status: :unprocessable_entity
    end
  end
end`, ""]]]
    ]]
  ],
  lua: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Lua", "Running Lua",
        "Lua nhỏ, nhanh, sinh ra để nhúng vào chương trình khác: Roblox, Neovim, Nginx, nhiều game engine. Bản chuẩn viết bằng C, LuaJIT nhanh hơn nhiều nhưng dừng ở cú pháp gần Lua 5.1. Chú thích bắt đầu bằng `--`.",
        "Lua is small, fast and made for embedding in other programs: Roblox, Neovim, Nginx and many game engines. The standard version is written in C; LuaJIT is far faster but stays close to Lua 5.1 syntax. Comments start with `--`.",
        [[`local name = "Lua"
print("Hello " .. name)
print(_VERSION)`, `Hello Lua
Lua 5.4`]]],
      ["Biến và kiểu", "Variables and types",
        "Luôn viết `local`, quên thì biến thành toàn cục và rất khó tìm lỗi. Có 8 kiểu: `nil`, `boolean`, `number`, `string`, `table`, `function`, `userdata`, `thread`. Chỉ `nil` và `false` là sai, `0` là đúng.",
        "Always write `local`; without it a variable is global and bugs get hard to trace. There are 8 types: `nil`, `boolean`, `number`, `string`, `table`, `function`, `userdata` and `thread`. Only `nil` and `false` are falsy, so `0` is true.",
        [[`local a, b = 7, 2
print(a / b, a // b, a % b, a ^ b)
print(type(nil), type(3.5), type({}), type(print))
print(0 and "zero is true", nil or "default", not nil)
print(a ~= b, tonumber("42") + 1, tostring(5) .. "x")`, `3.5	3	1	49.0
nil	number	table	function
zero is true	default	true
true	43	5x`]]],
      ["Chuỗi", "Strings",
        "Chuỗi bất biến, nối bằng `..`, độ dài lấy bằng `#`. Vị trí đếm từ 1. Lua dùng pattern riêng, đơn giản hơn regex, với `%` làm ký tự escape.",
        "Strings are immutable, joined with `..`, and their length is `#`. Positions start at 1. Lua has its own patterns, simpler than regex, with `%` as the escape character.",
        [[`local s = "tokyo"
print(#s, s:upper(), s:sub(1, 3), s:sub(-1))
print(s:find("ky"), s:rep(2, "-"))
print(string.format("%05.1f|%03d", 3.14159, 7))
print(("2026-12-30"):match("(%d+)-(%d+)"))
print((("a b c"):gsub(" ", "_")))`, `5	TOKYO	tok	o
3	tokyo-tokyo
003.1|007
2026	12
a_b_c`]]]
    ]],
    ["Điều kiện, vòng lặp, hàm", "Conditions, loops, functions", [
      ["if và vòng lặp", "if and loops",
        "Khối kết thúc bằng `end`. `for` số gồm cả giá trị cuối. Lua không có `continue`, thường thay bằng `goto continue`. `repeat ... until` chạy ít nhất một lần.",
        "Blocks finish with `end`. A numeric `for` includes its final value. Lua has no `continue`; `goto continue` is the usual substitute. `repeat ... until` runs at least once.",
        [[`local score = 72
if score >= 80 then
  print("A")
elseif score >= 65 then
  print("B")
else
  print("C")
end

for i = 1, 5 do
  if i % 2 == 0 then goto continue end
  io.write(i, " ")
  ::continue::
end
for i = 10, 1, -4 do io.write(i, " ") end

local n, steps = 27, 0
while n ~= 1 do
  n = n % 2 == 0 and n // 2 or 3 * n + 1
  steps = steps + 1
end
print(steps)`, `B
1 3 5 10 6 2 111`]]],
      ["Hàm", "Functions",
        "Hàm là giá trị, trả về được nhiều kết quả. Thiếu tham số thì nhận `nil`, thừa thì bỏ qua. `...` gom tham số tùy ý.",
        "Functions are values and can return several results. Missing arguments become `nil` and extras are dropped. `...` collects any number of arguments.",
        [[`local function minmax(first, ...)
  local lo, hi = first, first
  for _, v in ipairs({...}) do
    lo, hi = math.min(lo, v), math.max(hi, v)
  end
  return lo, hi
end
print(minmax(3, 9, 4))

local function counter()
  local n = 0
  return function() n = n + 1; return n end
end
local next_id = counter()
next_id()
print(next_id())

local function greet(name, prefix)
  prefix = prefix or "Hi"
  return prefix .. " " .. name
end
print(greet("An"), greet("Binh", "Yo"))`, `3	9
2
Hi An	Yo Binh`]]]
    ]],
    ["Table", "Tables", [
      ["Table làm mảng", "Tables as arrays",
        "`table` là cấu trúc dữ liệu duy nhất. Dùng làm mảng thì chỉ số bắt đầu từ 1. Đừng để `nil` ở giữa mảng vì `#` sẽ cho kết quả không chắc chắn.",
        "`table` is the only data structure. As an array it starts at index 1. Don't leave `nil` in the middle, because `#` becomes unreliable.",
        [[`local list = {3, 1, 2}
table.insert(list, 5)
table.insert(list, 1, 0)
table.remove(list, 2)
table.sort(list, function(a, b) return a > b end)
print(#list, list[1], table.concat(list, ","))
for i, v in ipairs(list) do io.write(i, ":", v, " ") end
print()
print(table.unpack(list, 1, 2))`, `4	5	5,2,1,0
1:5 2:2 3:1 4:0 
5	2`]]],
      ["Table làm map", "Tables as maps",
        "`t.name` là viết gọn của `t[\"name\"]`. Gán `nil` để xóa khóa. `pairs` duyệt mọi khóa nhưng không theo thứ tự nào. Gán table là chép tham chiếu.",
        "`t.name` is short for `t[\"name\"]`. Assign `nil` to delete a key. `pairs` walks every key in no particular order. Assigning a table copies the reference.",
        [[`local user = {name = "An", age = 20, ["home city"] = "Hue"}
user.age = nil
user.tags = {"dev"}
print(user.name, user["home city"], user.phone, user.tags[1])

local same = user
same.name = "Binh"
print(user.name)

local count, words = {}, {}
for w in ("to be or not to be"):gmatch("%a+") do
  if not count[w] then words[#words + 1] = w end
  count[w] = (count[w] or 0) + 1
end
for _, w in ipairs(words) do io.write(w, "=", count[w], " ") end
print()`, `An	Hue	nil	dev
Binh
to=2 be=2 or=1 not=1`]]],
      ["Metatable", "Metatables",
        "Metatable thay đổi cách table phản ứng với phép cộng, so sánh, in ra, hay đọc khóa không có. `__index` là nơi tìm tiếp khi thiếu khóa, và là nền tảng của class.",
        "A metatable changes how a table reacts to addition, comparison, printing or a missing key. `__index` is where lookup continues when a key is absent, and it is the basis of classes.",
        [[`local Vec = {}
Vec.__index = Vec
Vec.__add = function(a, b) return Vec.new(a.x + b.x, a.y + b.y) end
Vec.__eq = function(a, b) return a.x == b.x and a.y == b.y end
Vec.__tostring = function(v) return "(" .. v.x .. ", " .. v.y .. ")" end
function Vec.new(x, y) return setmetatable({x = x, y = y}, Vec) end

print(tostring(Vec.new(1, 2) + Vec.new(3, 4)), Vec.new(1, 1) == Vec.new(1, 1))

local defaults = setmetatable({}, {__index = function(_, key) return "no " .. key end})
print(defaults.color)`, `(4, 6)	true
no color`]]],
      ["Class và kế thừa", "Classes and inheritance",
        "Lua không có từ khóa class, dựng bằng table và metatable. Dấu hai chấm `obj:method()` tự truyền `self`; viết nhầm thành dấu chấm là lỗi rất hay gặp.",
        "Lua has no class keyword; you build classes from tables and metatables. The colon in `obj:method()` passes `self` automatically, and writing a dot by mistake is a very common bug.",
        [[`local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name = name}, Animal) end
function Animal:speak() return self.name .. ": ..." end

local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable(Animal.new(name), Dog) end
function Dog:speak() return Animal.speak(self) .. " woof" end

print(Animal.new("Cat"):speak())
print(Dog.new("Rex"):speak())`, `Cat: ...
Rex: ... woof`]]]
    ]],
    ["Lỗi, coroutine, module", "Errors, coroutines, modules", [
      ["Xử lý lỗi", "Error handling",
        "Quy ước là trả về `nil` kèm thông báo khi thất bại. `error` ném lỗi, `pcall` gọi hàm và bắt lỗi. `assert` ném lỗi khi giá trị là sai.",
        "The convention is to return `nil` plus a message on failure. `error` raises, and `pcall` calls a function and catches. `assert` raises when its value is falsy.",
        [[`local function port(text)
  local n = tonumber(text)
  if not n then return nil, "not a number: " .. text end
  if n > 65535 then error({code = "RANGE", value = n}) end
  return n
end
print(port("80"))
print(port("x"))

local ok, err = pcall(port, "99999")
print(ok, err.code, err.value)
print(select(2, pcall(function() error("boom", 0) end)))`, `80
nil	not a number: x
false	RANGE	99999
boom`]]],
      ["Coroutine", "Coroutines",
        "Coroutine là hàm tạm dừng được bằng `yield` và chạy tiếp bằng `resume`. Chúng chạy luân phiên trên một thread, không song song. Game dùng chúng để viết kịch bản kéo dài qua nhiều khung hình.",
        "A coroutine is a function that pauses with `yield` and continues with `resume`. They take turns on one thread and don't run in parallel. Games use them for scripts that span many frames.",
        [[`local function range(n)
  return coroutine.wrap(function()
    for i = 1, n do coroutine.yield(i * i) end
  end)
end
for v in range(4) do io.write(v, " ") end
print()

local co = coroutine.create(function(a)
  local b = coroutine.yield(a + 1)
  return a + b
end)
print(coroutine.resume(co, 10))
print(coroutine.resume(co, 5))
print(coroutine.status(co))`, `1 4 9 16 
true	11
true	15
dead`]]],
      ["Module", "Modules",
        "Module là file trả về một table, nạp bằng `require` và chỉ chạy một lần. LuaRocks là trình quản lý thư viện.",
        "A module is a file returning a table; `require` loads it and runs it only once. LuaRocks is the package manager.",
        [[`-- geometry.lua
local M = {}
local function check(n) assert(n > 0, "must be positive") end   -- private

function M.area(w, h)
  check(w)
  return w * h
end
return M

-- main.lua
local geometry = require("geometry")
print(geometry.area(2, 3))`, ""]]],
      ["Script Roblox", "A Roblox script",
        "Roblox dùng Luau, biến thể của Lua có thêm kiểu. Code chạy theo sự kiện. Việc quan trọng như cộng điểm phải làm ở server, vì client có thể bị can thiệp.",
        "Roblox uses Luau, a Lua variant with types. Code reacts to events. Important actions such as awarding points must run on the server, because clients can be tampered with.",
        [[`local Players = game:GetService("Players")
local coin = script.Parent

coin.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player then return end
    player.leaderstats.Coins.Value += 1
    coin:Destroy()
end)`, ""]]],
      ["Cấu hình Neovim", "Configuring Neovim",
        "Neovim đọc cấu hình từ `init.lua`. API nằm trong bảng `vim`.",
        "Neovim reads its configuration from `init.lua`. The API lives in the `vim` table.",
        [[`vim.opt.number = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2
vim.g.mapleader = " "

vim.keymap.set("n", "<leader>w", "<cmd>write<cr>", { desc = "Save file" })

vim.api.nvim_create_autocmd("TextYankPost", {
  callback = function() vim.hl.on_yank() end,
})`, ""]]]
    ]]
  ],
  kotlin: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Kotlin chạy trên JVM và dùng chung thư viện với Java, là ngôn ngữ chính để viết app Android. Kotlin Multiplatform chia sẻ code với iOS, web, desktop. Hàm không cần nằm trong class, không cần dấu chấm phẩy.",
        "Kotlin runs on the JVM and shares Java's libraries, and it is the main language for Android apps. Kotlin Multiplatform shares code with iOS, web and desktop. Functions needn't live in a class and semicolons aren't needed.",
        [[`fun main() {
    val name = "Kotlin"
    println("Hello $name")
}`, `Hello Kotlin`]]],
      ["val, var và kiểu", "val, var and types",
        "`val` không gán lại được, `var` thì được; ưu tiên `val`. Kiểu tự suy ra. Không có ép kiểu ngầm, phải gọi `toLong`, `toDouble`.",
        "`val` can't be reassigned and `var` can; prefer `val`. Types are inferred. There is no implicit conversion, so call `toLong` or `toDouble`.",
        [[`fun main() {
    val a = 7
    var count: Int = 0
    count += a
    println("\${a / 2} \${a / 2.0} \${a.toLong()} $count")
    println("42".toInt() + 1)
    println("4x".toIntOrNull())
    println("%.2f".format(3.14159))
}`, `3 3.5 7 7
43
null
3.14`]]],
      ["Null safety", "Null safety",
        "`String` không bao giờ null, `String?` thì có thể. `?.` gọi an toàn, `?:` cho giá trị thay thế, `!!` ép và ném lỗi nếu null nên hạn chế dùng. `?.let` chạy khối lệnh khi có giá trị.",
        "`String` is never null and `String?` may be. `?.` calls safely, `?:` gives a fallback, and `!!` forces and throws on null, so avoid it. `?.let` runs a block when there is a value.",
        [[`fun find(id: Int): String? = if (id == 1) "An" else null

fun main() {
    println(find(2)?.length ?: 0)
    find(1)?.let { println("found $it") }

    val name = find(1)
    if (name != null) println(name.uppercase())   // smart cast
}`, `0
found An
AN`],
        [`fun main() {
    val name: String? = null
    println(name.length)
}`, `line 3: Only safe (?.) or non-null asserted (!!.) calls are allowed on a nullable receiver of type 'String?'.`, "err"]]],
      ["Chuỗi", "Strings",
        "`\"$x\"` và `\"${...}\"` chèn giá trị. `==` so sánh nội dung, `===` so tham chiếu. Ba dấu nháy kép cho chuỗi nhiều dòng.",
        "`\"$x\"` and `\"${...}\"` insert values. `==` compares contents and `===` references. Triple quotes make multi-line text.",
        [[`fun main() {
    val city = "tokyo"
    println("\${city.replaceFirstChar { it.uppercase() }} \${city.take(3)} \${city.last()} \${"ky" in city}")
    println("a,b,c".split(",").joinToString("-") { it.uppercase() })
    println("""
        |name: $city
        |size: \${city.length}
    """.trimMargin())
}`, `Tokyo tok o true
A-B-C
name: tokyo
size: 5`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if và when", "if and when",
        "Cả hai đều trả về giá trị nên không cần toán tử ba ngôi. `when` khớp theo giá trị, khoảng, kiểu hoặc điều kiện.",
        "Both return values, so there is no ternary operator. `when` matches values, ranges, types or conditions.",
        [[`fun describe(x: Any) = when (x) {
    in 1..9 -> "digit"
    is String -> "text \${x.length}"
    42, 43 -> "special"
    else -> "other"
}

fun main() {
    val score = 72
    val grade = when {
        score >= 80 -> "A"
        score >= 65 -> "B"
        else -> "C"
    }
    println(grade + " " + if (score >= 50) "pass" else "fail")
    println(listOf(5, "hi", 42, 3.5).map(::describe))
}`, `B pass
[digit, text 2, special, other]`]]],
      ["Vòng lặp", "Loops",
        "`1..5` gồm cả 5, `0..<5` thì không. Có `step`, `downTo`, `withIndex`.",
        "`1..5` includes 5 and `0..<5` doesn't. There are also `step`, `downTo` and `withIndex`.",
        [[`fun main() {
    for (i in 0..<3) print("$i ")
    for (i in 10 downTo 1 step 4) print("$i ")
    for ((i, s) in listOf("a", "b").withIndex()) print("$i$s ")

    var n = 27
    var steps = 0
    while (n != 1) {
        n = if (n % 2 == 0) n / 2 else 3 * n + 1
        steps++
    }
    println(steps)
}`, `0 1 2 10 6 2 0a 1b 111`]]],
      ["Collection", "Collections",
        "`listOf`, `mapOf` chỉ đọc; `mutableListOf`, `mutableMapOf` sửa được. Có sẵn rất nhiều phép biến đổi. Dữ liệu lớn nhiều bước thì gọi `asSequence` để tính lười.",
        "`listOf` and `mapOf` are read-only; `mutableListOf` and `mutableMapOf` can change. Many transformations are built in. For large data with many steps call `asSequence` to compute lazily.",
        [[`data class Item(val name: String, val type: String, val price: Int)

fun main() {
    val items = listOf(Item("pen", "office", 2), Item("lamp", "home", 30), Item("desk", "office", 90))
    println(items.filter { it.price > 10 }.sortedByDescending { it.price }.map { it.name })
    println("\${items.sumOf { it.price }} \${items.maxBy { it.price }.name} \${items.any { it.price > 50 }}")
    println(items.groupBy { it.type }.mapValues { (_, v) -> v.size })

    val count = mutableMapOf<String, Int>()
    for (w in "to be or not to be".split(" ")) count[w] = (count[w] ?: 0) + 1
    println(count)
    println(setOf(1, 1, 2) + 5)
}`, `[desk, lamp]
122 desk true
{office=2, home=1}
{to=2, be=2, or=1, not=1}
[1, 2, 5]`]]]
    ]],
    ["Hàm và class", "Functions and classes", [
      ["Hàm và lambda", "Functions and lambdas",
        "Hàm một biểu thức viết bằng `=`. Tham số có mặc định và gọi theo tên. Lambda cuối cùng đặt được ngoài ngoặc, `it` là tham số duy nhất. Extension function thêm phương thức cho kiểu có sẵn.",
        "Single-expression functions use `=`. Parameters have defaults and can be named. A trailing lambda goes outside the parentheses, and `it` is the single parameter. Extension functions add methods to existing types.",
        [[`fun greet(name: String, prefix: String = "Hi") = "$prefix $name"
fun String.shout() = uppercase() + "!"

fun <T> repeatTo(n: Int, make: (Int) -> T): List<T> {
    val out = mutableListOf<T>()
    for (i in 0..<n) out += make(i)
    return out
}

fun main() {
    println(greet(prefix = "Yo", name = "An") + " " + "go".shout())
    println(repeatTo(3) { it * it })
    val add: (Int, Int) -> Int = { a, b -> a + b }
    println(add(2, 3))
}`, `Yo An GO!
[0, 1, 4]
5`]]],
      ["Class và data class", "Classes and data classes",
        "Constructor chính đặt ngay sau tên class. Class mặc định không kế thừa được, cần `open`. `data class` tự có `equals`, `toString`, `copy`. `object` là singleton.",
        "The primary constructor follows the class name. Classes are closed by default and need `open` to be extended. A `data class` gets `equals`, `toString` and `copy`. `object` is a singleton.",
        [[`class Account(val owner: String) {
    var balance = 0
        private set

    fun deposit(amount: Int) = apply {
        require(amount > 0) { "amount must be positive" }
        balance += amount
    }
    companion object { const val CURRENCY = "VND" }
}

data class User(val name: String, val age: Int = 18)
object Registry { val names = mutableListOf<String>() }

fun main() {
    println(Account("An").deposit(50).deposit(20).balance)
    val a = User("An")
    val (name, age) = a
    println("\${a.copy(age = 21)} \${a == User("An")} $name $age \${Account.CURRENCY}")
    Registry.names += "x"
    println(Registry.names)
}`, `70
User(name=An, age=21) true An 18 VND
[x]`]]],
      ["Interface và sealed class", "Interfaces and sealed classes",
        "`sealed` giới hạn các class con trong cùng module, nên `when` kiểm tra đủ mọi trường hợp mà không cần `else`. Mẫu này rất hay dùng cho trạng thái màn hình Android.",
        "`sealed` limits subclasses to the same module, so `when` checks every case with no `else`. It is a common pattern for Android screen state.",
        [[`sealed interface UiState {
    data object Loading : UiState
    data class Ready(val items: List<String>) : UiState
    data class Failed(val reason: String) : UiState
}

fun render(s: UiState) = when (s) {
    UiState.Loading -> "..."
    is UiState.Ready -> s.items.joinToString()
    is UiState.Failed -> "error: \${s.reason}"
}

interface Shape { val name: String; fun area(): Double; fun info() = "$name \${area()}" }
class Square(private val side: Double) : Shape {
    override val name = "Square"
    override fun area() = side * side
}

fun main() {
    println(render(UiState.Ready(listOf("a", "b"))) + " | " + render(UiState.Failed("timeout")))
    println(Square(3.0).info())
}`, `a, b | error: timeout
Square 9.0`]]],
      ["Scope function", "Scope functions",
        "`let` để xử lý giá trị và trả kết quả khác, `apply` để cấu hình object rồi trả lại chính nó, `also` để làm thêm việc phụ, `run` và `with` để gọi nhiều phương thức. Lồng nhiều tầng sẽ khó đọc.",
        "`let` transforms a value, `apply` configures an object and returns it, `also` adds a side effect, and `run` and `with` call several methods. Nesting them makes code hard to read.",
        [[`fun main() {
    val text = StringBuilder().apply {
        append("a")
        append("b")
    }.toString()
    val size = text.let { it.length * 10 }
    val list = mutableListOf(3, 1, 2).also { println("before $it") }.apply { sort() }
    println("$text $size $list \${with(list) { first() + last() }}")
}`, `before [3, 1, 2]
ab 20 [1, 2, 3] 4`]]],
      ["Lỗi", "Errors",
        "Không có checked exception. `try` là biểu thức. `use` tự đóng tài nguyên. `runCatching` gói kết quả hoặc lỗi vào `Result`.",
        "There are no checked exceptions. `try` is an expression. `use` closes resources. `runCatching` wraps a result or an error in a `Result`.",
        [[`fun port(text: String): Int {
    val n = text.toInt()
    require(n in 1..65535) { "$n is out of range" }
    return n
}

fun main() {
    val p = try { port("x") } catch (e: NumberFormatException) { 8080 }
    println(p)
    println(runCatching { port("99999") }.getOrElse { "error: \${it.message}" })
    println("a\\nb".reader().buffered().use { it.readLine() })
}`, `8080
error: 99999 is out of range
a`]]]
    ]],
    ["Coroutine và dự án", "Coroutines and projects", [
      ["Coroutine", "Coroutines",
        "Hàm `suspend` tạm dừng được mà không chặn thread. `launch` chạy không lấy kết quả, `async` trả về `Deferred` để `await`. Coroutine luôn thuộc một scope, scope bị hủy thì mọi việc bên trong dừng theo.",
        "A `suspend` function can pause without blocking its thread. `launch` runs without a result and `async` returns a `Deferred` to `await`. A coroutine always belongs to a scope, and cancelling the scope stops everything inside.",
        [[`import kotlinx.coroutines.*

suspend fun load(name: String, ms: Long): String {
    delay(ms)
    return "$name done"
}

fun main() = runBlocking {
    val a = async { load("a", 60) }
    val b = async { load("b", 30) }
    println("\${a.await()}, \${b.await()}")
    println(withTimeoutOrNull(20) { load("slow", 5000) })
    launch { println("launched") }
    println("first")
}`, `a done, b done
null
first
launched`]]],
      ["Flow", "Flow",
        "Flow là dòng dữ liệu bất đồng bộ, chỉ chạy khi có người `collect`. `StateFlow` giữ giá trị mới nhất, thường nối dữ liệu từ ViewModel ra giao diện.",
        "A Flow is an asynchronous stream that runs only when collected. `StateFlow` holds the latest value and typically links a ViewModel to the interface.",
        [[`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun ticks() = flow {
    for (i in 1..5) {
        delay(5)
        emit(i)
    }
}

fun main() = runBlocking {
    ticks().filter { it % 2 == 1 }.map { it * 10 }.collect { print("$it ") }
    val state = MutableStateFlow(0)
    state.update { it + 1 }
    println(state.value)
}`, `10 30 50 1`]]],
      ["Màn hình Compose", "A Compose screen",
        "Jetpack Compose dựng giao diện Android bằng hàm `@Composable`. State đổi thì phần liên quan tự vẽ lại. `remember` giữ giá trị qua các lần vẽ.",
        "Jetpack Compose builds Android interfaces from `@Composable` functions. When state changes, the affected parts redraw. `remember` keeps a value between redraws.",
        [[`@Composable
fun Counter(modifier: Modifier = Modifier) {
    var count by rememberSaveable { mutableIntStateOf(0) }

    Column(modifier.padding(16.dp)) {
        Text("Count: $count", style = MaterialTheme.typography.titleLarge)
        Button(onClick = { count++ }) {
            Text("Add")
        }
    }
}`, ""]]],
      ["Gradle", "Gradle",
        "Dự án Kotlin build bằng Gradle, file cấu hình cũng viết bằng Kotlin.",
        "Kotlin projects build with Gradle, whose configuration is also Kotlin.",
        [[`plugins {
    kotlin("jvm") version "2.4.21"
    application
}

repositories { mavenCentral() }

dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
    testImplementation(kotlin("test"))
}

application { mainClass = "MainKt" }`, ""]]]
    ]]
  ],
  swift: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Swift là ngôn ngữ chính cho iOS, macOS và các hệ Apple khác, cũng chạy trên Linux và Windows. Code trong `main.swift` chạy thẳng từ trên xuống. Không cần dấu chấm phẩy.",
        "Swift is the main language for iOS, macOS and other Apple systems, and also runs on Linux and Windows. Code in `main.swift` runs from top to bottom. Semicolons aren't needed.",
        [[`let name = "Swift"
print("Hello \\(name)")`, `Hello Swift`]]],
      ["let, var và kiểu", "let, var and types",
        "`let` là hằng, `var` là biến; ưu tiên `let`. Kiểu tự suy ra và không tự ép: cộng `Int` với `Double` phải chuyển tường minh. Tràn số làm chương trình dừng, muốn quay vòng thì dùng `&+`.",
        "`let` is constant and `var` is variable; prefer `let`. Types are inferred and never converted for you: adding an `Int` and a `Double` needs an explicit conversion. Overflow stops the program; use `&+` to wrap.",
        [[`let a = 7
var total: Double = 0
total += Double(a) / 2
let byte: UInt8 = 255
let (x, y) = (1, "two")
print(a / 2, total, a % 2, byte &+ 1, x, y)
print(Int("42")! + 1, Int("4x") as Any)`, `3 3.5 1 0 1 two
43 nil`]]],
      ["Optional", "Optionals",
        "`String?` có thể là `nil`, `String` thì không. Lấy giá trị ra bằng `if let` hoặc `guard let`, đặt mặc định bằng `??`, gọi chuỗi bằng `?.`. Dấu `!` ép lấy ra và làm sập app nếu là `nil`.",
        "`String?` may be `nil` and `String` can't. Unwrap with `if let` or `guard let`, give a default with `??` and chain with `?.`. `!` forces it and crashes the app on `nil`.",
        [[`func find(_ id: Int) -> String? { id == 1 ? "An" : nil }

if let name = find(1) { print("found \\(name)") }
print(find(2)?.count ?? 0)

func greet(_ id: Int) -> String {
    guard let name = find(id) else { return "nobody" }
    return "Hi \\(name)"
}
print(greet(1), greet(2))`, `found An
0
Hi An nobody`],
        [`let name: String? = "An"
print(name.count)`, `<source>:2:7: error: value of optional type 'String?' must be unwrapped to refer to member 'count' of wrapped base type 'String'
1 | let name: String? = "An"
2 | print(name.count)
  |       |- error: value of optional type 'String?' must be unwrapped to refer to member 'count' of wrapped base type 'String'
  |       |- note: chain the optional using '?' to access member 'count' only for non-'nil' base values
  |       \`- note: force-unwrap using '!' to abort execution if the optional value contains 'nil'`, "err"]]],
      ["Chuỗi", "Strings",
        "Chuỗi là dãy ký tự Unicode thật, nên `count` đúng cả với chữ có dấu và emoji. Đổi lại không lấy `s[0]` được, phải dùng `prefix`, `suffix` hoặc `Array(s)`.",
        "A string is a sequence of real Unicode characters, so `count` is right even for accents and emoji. In exchange `s[0]` isn't allowed; use `prefix`, `suffix` or `Array(s)`.",
        [[`let city = "Hà Nội"
print(city.count, city.uppercased(), city.prefix(2), city.contains("Nội"), Array(city)[1])
print("a,b,c".split(separator: ",").joined(separator: "-"), String(repeating: "ab", count: 2))
print("""
    name: \\(city)
    done
    """)`, `6 HÀ NỘI Hà true à
a-b-c abab
name: Hà Nội
done`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if, switch", "if and switch",
        "`switch` phải đủ mọi trường hợp, không rơi xuống nhánh dưới, khớp được khoảng, tuple và điều kiện `where`. `if` và `switch` trả về được giá trị.",
        "`switch` must be exhaustive, doesn't fall through, and matches ranges, tuples and `where` conditions. Both `if` and `switch` can return a value.",
        [[`let score = 72
let grade = switch score {
    case 80...: "A"
    case 65..<80: "B"
    default: "C"
}
print(grade, score >= 50 ? "pass" : "fail")

switch (0, 5) {
case (0, 0): print("origin")
case (0, let y) where y > 3: print("high on axis, \\(y)")
default: print("elsewhere")
}`, `B pass
high on axis, 5`]]],
      ["Vòng lặp", "Loops",
        "`for ... in` duyệt khoảng và collection. `0..<3` không gồm 3, `1...3` có gồm. `where` lọc ngay trong vòng lặp.",
        "`for ... in` walks ranges and collections. `0..<3` excludes 3 and `1...3` includes it. `where` filters inside the loop.",
        [[`var out = ""
for i in 1...6 where i % 2 == 0 { out += "\\(i) " }
for (i, s) in ["a", "b"].enumerated() { out += "\\(i)\\(s) " }
for i in stride(from: 10, to: 0, by: -4) { out += "\\(i) " }

var n = 27, steps = 0
while n != 1 {
    n = n % 2 == 0 ? n / 2 : 3 * n + 1
    steps += 1
}
print(out, steps)`, `2 4 6 0a 1b 10 6 2  111`]]],
      ["Array, Dictionary, Set", "Arrays, dictionaries, sets",
        "Đều là kiểu giá trị: gán là chép (chỉ chép thật khi có sửa). Đọc quá giới hạn mảng làm sập app. Tra dictionary trả về optional.",
        "All are value types: assigning copies them (the actual copy happens only on a change). Reading past the end of an array crashes. A dictionary lookup returns an optional.",
        [[`var nums = [3, 1, 2]
let copy = nums
nums.append(5)
nums.sort()
print(nums, copy, nums.first!, nums.contains(5))

var ages = ["An": 20]
ages["Binh"] = 25
print(ages["Chi"] ?? 0, ages.count)

var count: [String: Int] = [:]
for w in "to be or not to be".split(separator: " ") { count[String(w), default: 0] += 1 }
print(count.sorted { $0.key < $1.key }.map { "\\($0.key)=\\($0.value)" }, Set([1, 1, 2]).count)`, `[1, 2, 3, 5] [3, 1, 2] 1 true
0 2
["be=2", "not=1", "or=1", "to=2"] 2`]]],
      ["Closure và map, filter", "Closures, map and filter",
        "Closure cuối cùng đặt ngoài ngoặc. `$0` là tham số đầu. Closure giữ lâu mà nhắc tới `self` nên ghi `[weak self]` để tránh hai bên giữ nhau và rò rỉ bộ nhớ.",
        "A trailing closure goes outside the parentheses. `$0` is the first parameter. A long-lived closure that mentions `self` should use `[weak self]`, so the two don't keep each other alive and leak.",
        [[`let prices = ["pen": 2, "lamp": 30, "desk": 90]
print(prices.filter { $0.value > 10 }.keys.sorted())
print(prices.values.reduce(0, +), [1, 2, 3].map { $0 * $0 })
print(["1", "x", "3"].compactMap { Int($0) })

func makeCounter() -> () -> Int {
    var n = 0
    return { n += 1; return n }
}
let next = makeCounter()
_ = next()
print(next())`, `["desk", "lamp"]
122 [1, 4, 9]
[1, 3]
2`]]]
    ]],
    ["Kiểu tự định nghĩa", "Custom types", [
      ["Hàm", "Functions",
        "Tham số có nhãn bên ngoài và tên bên trong, `_` bỏ nhãn. `inout` cho hàm sửa biến của nơi gọi, lúc gọi phải ghi `&`.",
        "Parameters have an outer label and an inner name; `_` drops the label. `inout` lets a function modify the caller's variable, marked with `&` at the call.",
        [[`func move(from start: Int, by step: Int = 1) -> Int { start + step }
func double(_ n: inout Int) { n *= 2 }
func stats(_ nums: Int...) -> (min: Int, max: Int) { (nums.min()!, nums.max()!) }

var x = move(from: 5, by: 3)
double(&x)
print(x, move(from: 1), stats(3, 9, 4).max)`, `16 2 9`]]],
      ["Struct và class", "Structs and classes",
        "`struct` là kiểu giá trị, `class` là kiểu tham chiếu. Mặc định chọn struct; dùng class khi cần chia sẻ một object hoặc kế thừa. Phương thức của struct muốn sửa trường phải có `mutating`.",
        "A `struct` is a value type and a `class` is a reference type. Choose structs by default and classes when an object must be shared or inherited. A struct method that changes fields needs `mutating`.",
        [[`struct Point {
    var x = 0, y = 0
    var sum: Int { x + y }
    mutating func shift(_ dx: Int) { x += dx }
}
class Account {
    let owner: String
    private(set) var balance = 0 { didSet { print("\\(oldValue) -> \\(balance)") } }
    init(owner: String) { self.owner = owner }
    func deposit(_ n: Int) { balance += n }
}

var a = Point(x: 3, y: 4), b = a
b.shift(10)
print(a.x, b.x, b.sum)

let acc = Account(owner: "An"), same = acc
same.deposit(50)
print(acc.balance, acc === same)`, `3 13 17
0 -> 50
50 true`]]],
      ["Enum", "Enums",
        "Mỗi case mang được dữ liệu riêng, rất hợp để mô tả trạng thái. Enum có phương thức và giá trị gốc.",
        "Each case can carry its own data, which suits describing states. Enums can have methods and raw values.",
        [[`enum LoadState {
    case loading
    case ready([String])
    case failed(code: Int)

    var text: String {
        switch self {
        case .loading: "..."
        case .ready(let items): items.joined(separator: ",")
        case .failed(let code): "error \\(code)"
        }
    }
}
enum Level: Int, CaseIterable { case low = 1, high = 5 }

print(LoadState.ready(["a", "b"]).text, LoadState.failed(code: 404).text)
print(Level(rawValue: 5)!, Level.allCases.count)`, `a,b error 404
high 2`]]],
      ["Protocol, extension, generic", "Protocols, extensions, generics",
        "Protocol mô tả khả năng, extension thêm phương thức cho kiểu có sẵn và cho protocol. `some P` là một kiểu cụ thể được giấu, `any P` là hộp chứa được mọi kiểu thỏa protocol.",
        "A protocol describes an ability, and an extension adds methods to existing types and protocols. `some P` is one hidden concrete type; `any P` is a box holding any conforming type.",
        [[`protocol Shape {
    var name: String { get }
    func area() -> Double
}
extension Shape {
    func info() -> String { "\\(name) \\(area())" }
}
struct Square: Shape, Equatable {
    let name = "Square"
    let side: Double
    func area() -> Double { side * side }
}
extension Int { var isEven: Bool { self % 2 == 0 } }

func largest<T: Comparable>(_ list: [T]) -> T? { list.max() }

let shapes: [any Shape] = [Square(side: 2), Square(side: 3)]
for s in shapes { print(s.info()) }
print(4.isEven, largest([3, 9, 4])!, Square(side: 2) == Square(side: 2))`, `Square 4.0
Square 9.0
true 9 true`]]]
    ]],
    ["Lỗi, đồng thời, ứng dụng", "Errors, concurrency, apps", [
      ["Lỗi", "Errors",
        "Hàm có thể ném lỗi phải ghi `throws` và gọi bằng `try`. `try?` đổi lỗi thành `nil`. `defer` chạy khi ra khỏi phạm vi.",
        "A function that can fail is marked `throws` and called with `try`. `try?` turns an error into `nil`. `defer` runs on leaving the scope.",
        [[`enum PortError: Error { case notANumber(String), outOfRange(Int) }

func port(_ text: String) throws -> Int {
    defer { print("checked \\(text)") }
    guard let n = Int(text) else { throw PortError.notANumber(text) }
    guard (1...65535).contains(n) else { throw PortError.outOfRange(n) }
    return n
}

do {
    print(try port("80"))
    print(try port("99999"))
} catch PortError.outOfRange(let n) {
    print("\\(n) is out of range")
} catch {
    print("other: \\(error)")
}
print((try? port("x")) ?? 8080)`, `checked 80
80
checked 99999
99999 is out of range
checked x
8080`]]],
      ["async, await, actor", "async, await, actor",
        "`async let` chạy song song. `actor` bảo vệ dữ liệu của nó: bên ngoài phải `await` mới chạm vào được. Từ Swift 6, compiler báo lỗi khi có nguy cơ data race. Giao diện phải cập nhật trên `@MainActor`.",
        "`async let` runs things in parallel. An `actor` protects its data, so outsiders must `await` to touch it. Since Swift 6 the compiler rejects possible data races. Interface updates belong on `@MainActor`.",
        [[`func load(_ name: String, _ ms: Int) async throws -> String {
    try await Task.sleep(for: .milliseconds(ms))
    return "\\(name) done"
}
actor Counter {
    private var value = 0
    func add() { value += 1 }
    func current() -> Int { value }
}

async let a = load("a", 50)
async let b = load("b", 20)
print(try await a, try await b)

let counter = Counter()
await withTaskGroup(of: Void.self) { group in
    for _ in 0..<100 { group.addTask { await counter.add() } }
}
print(await counter.current())`, `a done b done
100`]]],
      ["Màn hình SwiftUI", "A SwiftUI screen",
        "SwiftUI mô tả giao diện theo state: `@State` đổi thì `body` tính lại. Dữ liệu dùng chung giữa nhiều màn hình đặt trong class có `@Observable`.",
        "SwiftUI describes the interface from state: when `@State` changes, `body` is recomputed. Data shared between screens goes in a class marked `@Observable`.",
        [[`import SwiftUI

struct TodoView: View {
    @State private var items = ["Buy milk"]
    @State private var draft = ""

    var body: some View {
        NavigationStack {
            List {
                TextField("New item", text: $draft)
                    .onSubmit {
                        items.append(draft)
                        draft = ""
                    }
                ForEach(items, id: \\.self) { Text($0) }
                    .onDelete { items.remove(atOffsets: $0) }
            }
            .navigationTitle("Todo")
        }
    }
}`, ""]]],
      ["Swift Package Manager", "Swift Package Manager",
        "Công cụ có sẵn để khai báo thư viện, build và test. Trong Xcode thêm thư viện bằng URL kho Git.",
        "The built-in tool for declaring libraries, building and testing. In Xcode you add libraries by Git repository URL.",
        [[`swift package init --type executable
swift run
swift test
swift build -c release`, "", "sh"]]]
    ]]
  ],
  dart: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Dart là ngôn ngữ của Flutter. Khi phát triển nó chạy trên máy ảo để hot reload, khi phát hành thì biên dịch ra mã máy hoặc JavaScript. Chương trình bắt đầu ở `main`.",
        "Dart is the language of Flutter. During development it runs on a virtual machine for hot reload; for release it compiles to machine code or JavaScript. A program starts at `main`.",
        [[`void main() {
  final name = 'Dart';
  print('Hello $name');
}`, `Hello Dart`],
        [`dart create app
dart run
dart compile exe bin/app.dart`, "", "sh"]]],
      ["Biến và kiểu", "Variables and types",
        "`var` suy ra kiểu, `final` gán một lần, `const` là hằng lúc biên dịch. `int` và `double` cùng thuộc `num`; `/` luôn ra `double`, `~/` chia lấy nguyên. Mọi thứ đều là object.",
        "`var` infers the type, `final` is assigned once and `const` is a compile-time constant. `int` and `double` are both `num`; `/` always gives a `double` and `~/` divides to an integer. Everything is an object.",
        [[`void main() {
  var count = 3;
  final price = 9.5;
  const max = 100;
  print('\${7 / 2} \${7 ~/ 2} \${7 % 2} \${count * price} $max');
  print(int.parse('42') + 1);
  print(int.tryParse('4x'));
  print(3.14159.toStringAsFixed(2));
}`, `3.5 3 1 28.5 100
43
null
3.14`]]],
      ["Null safety", "Null safety",
        "`String` không nhận null, `String?` thì có. `?.`, `??`, `??=` xử lý giá trị thiếu. `late` hứa sẽ gán trước khi dùng, sai lời hứa thì lỗi lúc chạy.",
        "`String` can't be null and `String?` can. `?.`, `??` and `??=` deal with missing values. `late` promises a value before use, and breaking the promise is a runtime error.",
        [[`String? find(int id) => id == 1 ? 'An' : null;

void main() {
  print(find(2)?.length ?? 0);
  final name = find(1);
  if (name != null) print(name.toUpperCase()); // promoted to String

  String? title;
  title ??= 'guest';
  late final int size;
  size = title.length;
  print('$title $size');
}`, `0
AN
guest 5`]]],
      ["Chuỗi", "Strings",
        "Nháy đơn hay kép như nhau, chèn biểu thức bằng `${}`. `==` so sánh nội dung. Ba dấu nháy cho chuỗi nhiều dòng, `r'...'` không xử lý escape.",
        "Single and double quotes are the same, and `${}` embeds expressions. `==` compares contents. Triple quotes make multi-line text and `r'...'` ignores escapes.",
        [[`void main() {
  final city = 'tokyo';
  print('\${city.toUpperCase()} \${city.substring(0, 3)} \${city.contains('ky')} \${city.length}');
  print('a,b,c'.split(',').join('-') + 'ab' * 2);
  print(r'C:\\new' + ' ' + '7'.padLeft(3, '0'));
}`, `TOKYO tok true 5
a-b-cabab
C:\\new 007`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if và switch", "if and switch",
        "Từ Dart 3, `switch` là biểu thức, khớp được khoảng, kiểu và cấu trúc, thêm điều kiện bằng `when`.",
        "Since Dart 3, `switch` can be an expression and matches ranges, types and structure, with conditions through `when`.",
        [[`String describe(Object o) => switch (o) {
      int n when n > 40 => 'big $n',
      int n => 'int $n',
      String(length: 2) => 'short text',
      [int first, ...] => 'list from $first',
      {'name': String name} => 'map of $name',
      _ => 'other',
    };

void main() {
  final score = 72;
  final grade = switch (score) { >= 80 => 'A', >= 65 => 'B', _ => 'C' };
  print('$grade \${score >= 50 ? 'pass' : 'fail'}');
  for (final o in [42, 7, 'hi', [1, 2], {'name': 'An'}]) print(describe(o));
}`, `B pass
big 42
int 7
short text
list from 1
map of An`]]],
      ["Vòng lặp", "Loops",
        "Có `for`, `for-in`, `while`, `do while`. `indexed` cho cả chỉ số lẫn giá trị.",
        "There are `for`, `for-in`, `while` and `do while`. `indexed` gives both index and value.",
        [[`import 'dart:io';

void main() {
  for (var i = 0; i < 3; i++) stdout.write('$i ');
  for (final (i, s) in ['a', 'b'].indexed) stdout.write('$i$s ');

  var n = 27, steps = 0;
  while (n != 1) {
    n = n.isEven ? n ~/ 2 : 3 * n + 1;
    steps++;
  }
  print(steps);
}`, `0 1 2 0a 1b 111`]]],
      ["List, Map, Set", "Lists, maps, sets",
        "Viết được `if`, `for` và `...` ngay trong collection, rất tiện khi dựng widget Flutter. `map`, `where` tính lười nên thường kết thúc bằng `toList`.",
        "You can put `if`, `for` and `...` inside a collection literal, which is handy for Flutter widgets. `map` and `where` are lazy, so usually finish with `toList`.",
        [[`void main() {
  final nums = [3, 1, 2]..add(5)..sort();
  final admin = true;
  final menu = ['home', if (admin) 'users', for (final n in nums.take(2)) 'p$n'];
  print('$nums $menu');
  print(nums.where((n) => n > 1).map((n) => n * n).toList());
  print('\${nums.reduce((a, b) => a + b)} \${nums.first} \${nums.any((n) => n > 4)}');

  final count = <String, int>{};
  for (final w in 'to be or not to be'.split(' ')) {
    count.update(w, (n) => n + 1, ifAbsent: () => 1);
  }
  print('$count \${{1, 1, 2}.length} \${count['xyz']}');
}`, `[1, 2, 3, 5] [home, users, p1, p2]
[4, 9, 25]
11 1 true
{to: 2, be: 2, or: 1, not: 1} 2 null`]]]
    ]],
    ["Hàm và class", "Functions and classes", [
      ["Hàm", "Functions",
        "Tham số trong `{}` gọi theo tên, thêm `required` nếu bắt buộc; trong `[]` là tùy chọn theo vị trí. Record trả về nhiều giá trị.",
        "Parameters in `{}` are named, with `required` when mandatory; those in `[]` are optional by position. Records return several values.",
        [[`String greet(String name, {String prefix = 'Hi', required int age}) => '$prefix $name $age';
(int, int) range(List<int> v) => (v.reduce((a, b) => a < b ? a : b), v.reduce((a, b) => a > b ? a : b));

Function counter() {
  var n = 0;
  return () => ++n;
}

void main() {
  print(greet('An', age: 20, prefix: 'Yo'));
  final (lo, hi) = range([3, 9, 4]);
  final next = counter();
  next();
  print('$lo $hi \${next()}');
}`, `Yo An 20
3 9 2`]]],
      ["Class", "Classes",
        "Constructor gán thẳng bằng `this.x`. Có constructor đặt tên và `factory`. Tên bắt đầu bằng `_` là riêng trong file. `..` gọi nhiều phương thức trên cùng object.",
        "Constructors assign directly with `this.x`. There are named constructors and `factory`. A leading `_` makes a name private to its file. `..` calls several methods on one object.",
        [[`class Account {
  final String owner;
  int _balance = 0;

  Account(this.owner);
  Account.guest() : owner = 'guest';
  factory Account.fromJson(Map<String, dynamic> json) => Account(json['owner'] as String);

  int get balance => _balance;
  void deposit(int amount) {
    if (amount <= 0) throw ArgumentError.value(amount, 'amount', 'must be positive');
    _balance += amount;
  }
}

void main() {
  final acc = Account.fromJson({'owner': 'An'})..deposit(50)..deposit(20);
  print('\${acc.owner} \${acc.balance} \${Account.guest().owner}');
}`, `An 70 guest`]]],
      ["Kế thừa, mixin, extension", "Inheritance, mixins, extensions",
        "`extends` một class, `implements` nhiều class (class nào cũng là interface), `with` trộn thêm mixin. Extension thêm phương thức cho kiểu có sẵn.",
        "`extends` one class, `implements` many (every class is an interface) and `with` mixes in a mixin. Extensions add methods to existing types.",
        [[`mixin Loud {
  String get name;
  String shout() => '\${name.toUpperCase()}!';
}
abstract class Animal {
  String get name;
  String speak() => '$name: ...';
}
class Dog extends Animal with Loud {
  @override
  final name = 'Rex';
  @override
  String speak() => '\${super.speak()} woof';
}
extension on int {
  Duration get seconds => Duration(seconds: this);
}

void main() {
  final dog = Dog();
  print('\${dog.speak()} \${dog.shout()} \${90.seconds.inMinutes}');
}`, `Rex: ... woof REX! 1`]]],
      ["Enum và sealed class", "Enums and sealed classes",
        "Enum có trường và phương thức. `sealed` để `switch` kiểm tra đủ mọi lớp con, hợp để mô tả trạng thái màn hình.",
        "Enums can have fields and methods. `sealed` lets `switch` check that every subclass is handled, which suits screen states.",
        [[`enum Level {
  low(1), high(5);
  const Level(this.weight);
  final int weight;
}

sealed class LoadState {}
class Loading extends LoadState {}
class Ready extends LoadState { final List<String> items; Ready(this.items); }
class Failed extends LoadState { final int code; Failed(this.code); }

String render(LoadState s) => switch (s) {
      Loading() => '...',
      Ready(:final items) => items.join(','),
      Failed(:final code) => 'error $code',
    };

void main() {
  print('\${render(Ready(['a', 'b']))} | \${render(Failed(404))}');
  print('\${Level.high.name} \${Level.high.weight} \${Level.values.byName('low').index}');
}`, `a,b | error 404
high 5 0`]]],
      ["Lỗi", "Errors",
        "`on` bắt theo kiểu, `catch` lấy object lỗi, `rethrow` ném tiếp. `Exception` là lỗi dự kiến được, `Error` là lỗi lập trình nên thường không bắt.",
        "`on` catches by type, `catch` captures the object and `rethrow` passes it on. An `Exception` is expected; an `Error` is a programming mistake and usually isn't caught.",
        [[`class PortException implements Exception {
  final int value;
  PortException(this.value);
  @override
  String toString() => '$value is out of range';
}

int port(String text) {
  final n = int.parse(text);
  if (n < 1 || n > 65535) throw PortException(n);
  return n;
}

void main() {
  for (final t in ['80', 'x', '99999']) {
    try {
      print(port(t));
    } on FormatException {
      print('not a number: $t');
    } on PortException catch (e) {
      print(e);
    } finally {
      if (t == '80') print('checked');
    }
  }
}`, `80
checked
not a number: x
99999 is out of range`]]]
    ]],
    ["Bất đồng bộ và Flutter", "Async and Flutter", [
      ["Future và Stream", "Futures and Streams",
        "`Future` là một kết quả tới sau, `Stream` là nhiều kết quả theo thời gian. Dart chạy một luồng với event loop; việc tính nặng đưa sang `Isolate.run` để giao diện không giật.",
        "A `Future` is one later result and a `Stream` is many over time. Dart runs a single thread with an event loop; move heavy work to `Isolate.run` so the interface doesn't stutter.",
        [[`import 'dart:isolate';

Future<String> load(String name, int ms) async {
  await Future.delayed(Duration(milliseconds: ms));
  return '$name done';
}

Stream<int> ticks(int n) async* {
  for (var i = 1; i <= n; i++) {
    await Future.delayed(const Duration(milliseconds: 5));
    yield i * i;
  }
}

Future<void> main() async {
  print(await Future.wait([load('a', 40), load('b', 20)]));
  await for (final t in ticks(3)) print(t);
  print(await load('slow', 5000).timeout(const Duration(milliseconds: 20), onTimeout: () => 'timed out'));
  print(await Isolate.run(() => List.generate(1000, (i) => i).fold<int>(0, (a, b) => a + b)));
}`, `[a done, b done]
1
4
9
timed out
499500`]]],
      ["Widget Flutter", "A Flutter widget",
        "Giao diện là cây widget. `StatelessWidget` không có trạng thái, `StatefulWidget` có; gọi `setState` để vẽ lại. Luôn `dispose` controller.",
        "The interface is a tree of widgets. A `StatelessWidget` has no state and a `StatefulWidget` does; call `setState` to redraw. Always `dispose` controllers.",
        [[`class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Counter')),
      body: Center(child: Text('$count')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => count++),
        child: const Icon(Icons.add),
      ),
    );
  }
}`, ""]]],
      ["pub", "pub",
        "`pubspec.yaml` khai báo thư viện từ pub.dev. Có sẵn công cụ format, phân tích và test.",
        "`pubspec.yaml` declares libraries from pub.dev. Formatting, analysis and testing are built in.",
        [[`dart pub add http
dart format .
dart analyze
dart test`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Dấu ! là một lời hứa", "The ! is a promise",
        "`!` nói với compiler rằng giá trị chắc chắn không null. AI hay thêm nó để hết lỗi đỏ. Sai thì app sập lúc chạy. Hỏi xem khi nào giá trị có thể null, rồi xử lý bằng `??` hoặc `if`.",
        "`!` tells the compiler a value is never null. AI often adds it to silence an error. If that's wrong the app crashes at runtime. Ask when the value could be null and handle it with `??` or `if`.",
        [[`void main() {
  final ages = {'An': 30};
  print(ages['Binh'] ?? 'unknown');
  try {
    print(ages['Binh']! + 1);
  } catch (e) {
    print(e);
  }
}`, `unknown
Null check operator used on a null value`]]],
      ["Future không được chờ", "A Future nobody waits for",
        "Quên `await` thì hàm đi tiếp và lỗi bên trong không rơi vào `try`. Bật lint `unawaited_futures` để analyzer báo giúp.",
        "Without `await` the function moves on and errors inside skip the `try`. Enable the `unawaited_futures` lint so the analyzer reports it.",
        [[`Future<void> save(String name) async {
  await Future.delayed(Duration(milliseconds: 5));
  print('saved $name');
}

Future<void> main() async {
  save('draft');
  print('closed the screen');
  await save('final');
}`, `closed the screen
saved draft
saved final`]]],
      ["So sánh object", "Comparing objects",
        "Hai object cùng dữ liệu vẫn khác nhau nếu class không định nghĩa `==`. Vì vậy `contains` và so sánh state trong Riverpod hay Bloc cho kết quả lạ. Record có sẵn so sánh theo giá trị, class thì dùng freezed hoặc tự viết.",
        "Two objects with the same data differ unless the class defines `==`. That makes `contains` and state comparison in Riverpod or Bloc behave oddly. Records compare by value; for classes use freezed or write it yourself.",
        [[`class Point {
  final int x, y;
  Point(this.x, this.y);
}

void main() {
  print(Point(1, 2) == Point(1, 2));
  print((1, 2) == (1, 2));
  print([Point(1, 2)].contains(Point(1, 2)));
}`, `false
true
false`]]]
    ]]
  ],
  scala: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Scala chạy trên JVM, kết hợp hướng đối tượng với lập trình hàm, là ngôn ngữ của Apache Spark và Akka. Scala 3 cho phép dùng thụt lề thay ngoặc nhọn. Các ví dụ dùng Scala 3; nhiều dự án Spark vẫn ở Scala 2.",
        "Scala runs on the JVM and combines object-oriented with functional programming; Apache Spark and Akka are written in it. Scala 3 allows indentation instead of braces. These examples use Scala 3; many Spark projects are still on Scala 2.",
        [[`@main def hello(): Unit =
  val name = "Scala"
  println(s"Hello $name")`, `Hello Scala`],
        [`scala run hello.scala
sbt new scala/scala3.g8`, "", "sh"]]],
      ["val, var, chuỗi", "val, var, strings",
        "`val` không gán lại được và là mặc định, `var` ít dùng. Kiểu tự suy ra. `s\"...\"` chèn biểu thức, `f\"...\"` có định dạng. `==` so sánh nội dung.",
        "`val` can't be reassigned and is the default; `var` is rare. Types are inferred. `s\"...\"` embeds expressions and `f\"...\"` formats. `==` compares contents.",
        [[`@main def run(): Unit =
  val a = 7
  var total = 0.0
  total += a / 2.0
  val city = "tokyo"
  println(s"\${a / 2} $total \${city.capitalize} \${city.take(3)} \${city.reverse}")
  println(f"\${3.14159}%.2f \${7}%03d")
  println("a,b,c".split(",").mkString("-") + " " + "42".toInt + " " + "4x".toIntOption)`, `3 3.5 Tokyo tok oykot
3.14 007
a-b-c 42 None`]]],
      ["if, match, vòng lặp", "if, match, loops",
        "Gần như mọi thứ là biểu thức có giá trị. `match` tách được cấu trúc dữ liệu. `for ... yield` tạo collection mới, viết gọn cho `map` và `flatMap`.",
        "Nearly everything is an expression with a value. `match` takes data structures apart. `for ... yield` builds a new collection and is shorthand for `map` and `flatMap`.",
        [[`def describe(x: Any): String = x match
  case n: Int if n > 40 => s"big $n"
  case n: Int => s"int $n"
  case first :: _ => s"list from $first"
  case (a, b) => s"pair $a $b"
  case _ => "other"

@main def run(): Unit =
  val score = 72
  println(if score >= 80 then "A" else if score >= 65 then "B" else "C")
  println(List(42, 7, List(1, 2), (1, "x"), "text").map(describe))

  val pairs = for
    x <- 1 to 3
    y <- 1 to 3
    if x < y
  yield (x, y)
  println(pairs)
  for i <- 0 until 3 do print(s"$i ")`, `B
List(big 42, int 7, list from 1, pair 1 x, other)
Vector((1,2), (1,3), (2,3))
0 1 2`]]]
    ]],
    ["Lập trình hàm", "Functional programming", [
      ["Hàm", "Functions",
        "Hàm là giá trị. `_` là tham số ngắn gọn. Hàm nhiều nhóm tham số có thể gọi từng phần. Đệ quy đuôi ghi `@tailrec` để compiler bảo đảm không tràn stack.",
        "Functions are values. `_` is a short parameter. A function with several parameter lists can be applied in parts. Mark tail recursion with `@tailrec` so the compiler guarantees no stack overflow.",
        [[`import scala.annotation.tailrec

def greet(name: String, prefix: String = "Hi") = s"$prefix $name"
def scale(factor: Int)(x: Int) = x * factor

@tailrec
def gcd(a: Int, b: Int): Int = if b == 0 then a else gcd(b, a % b)

@main def run(): Unit =
  val triple = scale(3)
  val addThenTriple = ((x: Int) => x + 1).andThen(triple)
  println(greet(prefix = "Yo", name = "An"))
  println(s"\${triple(5)} \${addThenTriple(1)} \${gcd(48, 18)}")`, `Yo An
15 6 6`]]],
      ["Collection", "Collections",
        "Mặc định bất biến: mỗi phép biến đổi trả về collection mới. `List` nhanh ở đầu, `Vector` truy cập ngẫu nhiên tốt. `LazyList` tính khi cần.",
        "Collections are immutable by default, so every operation returns a new one. `List` is fast at the front and `Vector` is good for random access. `LazyList` computes on demand.",
        [[`case class Item(name: String, kind: String, price: Int)

@main def run(): Unit =
  val items = List(Item("pen", "office", 2), Item("lamp", "home", 30), Item("desk", "office", 90))
  println(items.filter(_.price > 10).sortBy(-_.price).map(_.name))
  println(s"\${items.map(_.price).sum} \${items.maxBy(_.price).name} \${items.exists(_.price > 50)}")
  println(items.groupMapReduce(_.kind)(_ => 1)(_ + _))

  val ages = Map("An" -> 20) + ("Binh" -> 25)
  println(s"\${ages.getOrElse("Chi", 0)} \${0 :: List(1, 2)} \${Vector(1, 2) :+ 3} \${Set(1, 1, 2)}")
  println(LazyList.iterate(1)(_ * 2).takeWhile(_ < 50).toList)`, `List(desk, lamp)
122 desk true
Map(office -> 2, home -> 1)
0 List(0, 1, 2) Vector(1, 2, 3) Set(1, 2)
List(1, 2, 4, 8, 16, 32)`]]],
      ["Option, Either, Try", "Option, Either, Try",
        "Scala tránh `null` và exception: `Option` là có hoặc không, `Either` mang lỗi bên trái và kết quả bên phải, `Try` bọc code có thể ném lỗi. Nối các bước bằng `for`.",
        "Scala avoids `null` and exceptions: `Option` is present or absent, `Either` holds an error on the left and a result on the right, and `Try` wraps code that may throw. Chain steps with `for`.",
        [[`import scala.util.Try

def number(text: String): Either[String, Int] =
  Try(text.toInt).toOption.toRight(s"not a number: $text")

def port(text: String): Either[String, Int] =
  for
    n <- number(text)
    ok <- Either.cond(n > 0 && n < 65536, n, s"$n is out of range")
  yield ok

@main def run(): Unit =
  println(List("80", "x", "99999").map(port))
  println(Map("a" -> 1).get("b").map(_ * 2).getOrElse(0))
  port("443") match
    case Right(p) => println(s"port $p")
    case Left(error) => println(error)`, `List(Right(80), Left(not a number: x), Left(99999 is out of range))
0
port 443`]]]
    ]],
    ["Kiểu dữ liệu", "Types", [
      ["Class, case class, object", "Classes, case classes, objects",
        "`case class` là dữ liệu bất biến, tự có so sánh, `copy` và tách được trong `match`. `object` là singleton, thường đặt cùng tên với class để chứa hàm tạo.",
        "A `case class` is immutable data with equality, `copy` and pattern matching. `object` is a singleton, often named after a class to hold its constructors.",
        [[`class Account(val owner: String):
  private var _balance = 0
  def balance = _balance
  def deposit(amount: Int): this.type =
    require(amount > 0, "amount must be positive")
    _balance += amount
    this

object Account:
  def apply(owner: String) = new Account(owner)

case class User(name: String, age: Int = 18)

@main def run(): Unit =
  println(Account("An").deposit(50).deposit(20).balance)
  val a = User("An")
  val User(name, age) = a
  println(s"\${a.copy(age = 21)} \${a == User("An")} $name $age")`, `70
User(An,21) true An 18`]]],
      ["Trait và enum", "Traits and enums",
        "Trait giống interface nhưng có sẵn code và trộn được nhiều cái. `enum` trong Scala 3 mô tả gọn kiểu dữ liệu gồm nhiều dạng, `match` cảnh báo khi thiếu dạng nào.",
        "A trait is like an interface that can contain code, and several can be mixed in. `enum` in Scala 3 neatly describes a type with several forms, and `match` warns when one is missing.",
        [[`enum Shape:
  case Circle(r: Double)
  case Rect(w: Double, h: Double)

  def area: Double = this match
    case Circle(r) => 3.14 * r * r
    case Rect(w, h) => w * h

trait Named { def name: String; def hello = s"I am $name" }
trait Loud extends Named { override def hello = super.hello.toUpperCase + "!" }
class Dog(val name: String) extends Named, Loud

@main def run(): Unit =
  println(List(Shape.Circle(1), Shape.Rect(2, 3)).map(_.area))
  println(Dog("Rex").hello)`, `List(3.14, 6.0)
I AM REX!`]]],
      ["given, using, extension", "given, using, extension",
        "Compiler tự tìm và truyền giá trị `given` vào tham số `using`. Đây là cách làm type class: thêm khả năng cho kiểu có sẵn mà không sửa nó. Trong Scala 2 là `implicit`.",
        "The compiler finds a `given` value and passes it to a `using` parameter. This is how type classes work: adding an ability to an existing type without changing it. In Scala 2 the keyword is `implicit`.",
        [[`trait Json[T]:
  def write(value: T): String

given Json[Int] with
  def write(value: Int) = value.toString
given Json[String] with
  def write(value: String) = "\\"" + value + "\\""
given [T](using j: Json[T]): Json[List[T]] with
  def write(value: List[T]) = value.map(j.write).mkString("[", ",", "]")

extension [T](value: T)(using j: Json[T]) def toJson = j.write(value)

@main def run(): Unit =
  println(List("a", "b").toJson)
  println(42.toJson)`, `["a","b"]
42`]]]
    ]],
    ["Đồng thời và dữ liệu lớn", "Concurrency and big data", [
      ["Future", "Futures",
        "`Future` bắt đầu chạy ngay khi tạo, trên một `ExecutionContext`. Muốn chạy song song thì tạo trước rồi mới ghép bằng `for`. Dự án lớn hay dùng Cats Effect hoặc ZIO.",
        "A `Future` starts as soon as it is created, on an `ExecutionContext`. For parallel work create them first and combine with `for` afterwards. Large projects often use Cats Effect or ZIO.",
        [[`import scala.concurrent.*
import scala.concurrent.duration.*
import ExecutionContext.Implicits.global

def load(name: String, ms: Int) = Future { Thread.sleep(ms); s"$name done" }

@main def run(): Unit =
  val a = load("a", 40)
  val b = load("b", 20)
  val both = for x <- a; y <- b yield s"$x, $y"
  println(Await.result(both, 2.seconds))
  println(Await.result(Future(1 / 0).recover { case e => e.getMessage }, 1.second))`, `a done, b done
/ by zero`]]],
      ["Spark", "Spark",
        "Spark xử lý dữ liệu trên nhiều máy. Phép biến đổi chỉ lập kế hoạch, tới khi có hành động như `show` hay `write` mới chạy.",
        "Spark processes data across many machines. Transformations only build a plan; an action such as `show` or `write` runs it.",
        [[`import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder.appName("sales").getOrCreate()
import spark.implicits._

spark.read.option("header", "true").csv("s3://bucket/sales.csv")
  .withColumn("amount", $"amount".cast("double"))
  .where($"amount" > 0)
  .groupBy($"city")
  .agg(sum($"amount").as("total"), count("*").as("orders"))
  .orderBy($"total".desc)
  .write.parquet("s3://bucket/report")`, ""]]],
      ["sbt", "sbt",
        "Công cụ build phổ biến nhất của Scala. `%%` tự thêm phiên bản Scala vào tên thư viện.",
        "The most common Scala build tool. `%%` appends the Scala version to the library name.",
        [[`ThisBuild / scalaVersion := "3.9.0"

lazy val root = (project in file("."))
  .settings(
    name := "app",
    libraryDependencies += "org.scalameta" %% "munit" % "1.1.0" % Test
  )`, ""]]]
    ]]
  ],
  elixir: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Elixir", "Running Elixir",
        "Elixir chạy trên BEAM, máy ảo của Erlang vốn làm cho tổng đài điện thoại: chịu được hàng triệu process nhẹ và tự phục hồi khi lỗi. `iex` mở chế độ gõ thử. File `.exs` chạy thẳng, `.ex` thì biên dịch.",
        "Elixir runs on BEAM, the Erlang virtual machine built for telephone switches: it handles millions of light processes and recovers from failures. `iex` opens an interactive prompt. `.exs` files run directly and `.ex` files are compiled.",
        [[`name = "Elixir"
IO.puts("Hello #{name}")
IO.inspect([7 / 2, div(7, 2), rem(7, 2), 1_000_000])`, `Hello Elixir
[3.5, 3, 1, 1000000]`]]],
      ["Kiểu dữ liệu", "Data types",
        "Mọi dữ liệu đều bất biến. Atom `:ok` là hằng số mang tên chính nó. Tuple `{}` có kích thước cố định, list `[]` là danh sách liên kết, map `%{}` tra theo khóa. Chỉ `nil` và `false` là sai.",
        "All data is immutable. An atom `:ok` is a constant named after itself. Tuples `{}` have a fixed size, lists `[]` are linked and maps `%{}` look up by key. Only `nil` and `false` are falsy.",
        [[`user = %{name: "An", age: 20}
older = %{user | age: 21}
IO.inspect({user.age, older.age, user[:phone], Map.put(user, :city, "Hue")})

list = [1, 2, 3]
IO.inspect([0 | list] ++ [4])
IO.inspect({hd(list), tl(list), length(list), elem({:ok, 5}, 1)})
IO.inspect(String.upcase("hà nội") <> "!")
IO.inspect(String.split("a,b", ","))`, `{20, 21, nil, %{name: "An", age: 20, city: "Hue"}}
[0, 1, 2, 3, 4]
{1, [2, 3], 3, 5}
"HÀ NỘI!"
["a", "b"]`]]],
      ["Pattern matching", "Pattern matching",
        "Dấu `=` là khớp mẫu chứ không phải gán: hai bên phải khớp, và biến bên trái nhận giá trị tương ứng. `^x` dùng giá trị cũ của `x` thay vì gán lại.",
        "`=` matches a pattern rather than assigning: both sides must fit and variables on the left take the matching values. `^x` uses the existing value of `x` instead of rebinding.",
        [[`{:ok, value} = {:ok, 42}
[first | rest] = [1, 2, 3]
%{name: name} = %{name: "An", age: 20}
IO.inspect({value, first, rest, name})

x = 1
result =
  case {1, 5} do
    {^x, y} when y > 3 -> "matched #{y}"
    _ -> "no"
  end
IO.puts(result)

try do
  {:ok, _} = {:error, :timeout}
rescue
  e in MatchError -> IO.puts(Exception.message(e))
end`, `{42, 1, [2, 3], "An"}
matched 5
no match of right hand side value:

    {:error, :timeout}`]]]
    ]],
    ["Hàm và dữ liệu", "Functions and data", [
      ["Module và hàm", "Modules and functions",
        "Hàm nằm trong module, có thể có nhiều mệnh đề chọn theo mẫu. `def` công khai, `defp` riêng tư. Tên hàm luôn đi kèm số tham số, như `area/1`.",
        "Functions live in modules and can have several clauses chosen by pattern. `def` is public and `defp` private. A function is always named with its arity, such as `area/1`.",
        [[`defmodule Geometry do
  @pi 3.14

  def area({:circle, r}), do: @pi * r * r
  def area({:rect, w, h}) when w > 0 and h > 0, do: w * h
  def area(_), do: {:error, :unknown_shape}

  def greet(name, prefix \\\\ "Hi"), do: join(prefix, name)
  defp join(a, b), do: "#{a} #{b}"
end

IO.inspect(Enum.map([{:circle, 1}, {:rect, 2, 3}, :line], &Geometry.area/1))
IO.puts(Geometry.greet("An"))`, `[3.14, 6, {:error, :unknown_shape}]
Hi An`]]],
      ["Pipe và Enum", "Pipes and Enum",
        "`|>` đưa kết quả bên trái vào tham số đầu của hàm bên phải, đọc từ trên xuống. `Enum` xử lý ngay, `Stream` tính lười cho dữ liệu lớn.",
        "`|>` passes the left result as the first argument of the function on the right, reading top to bottom. `Enum` works eagerly and `Stream` lazily for large data.",
        [[`"to be or not to be"
|> String.split()
|> Enum.frequencies()
|> Enum.sort_by(fn {word, n} -> {-n, word} end)
|> IO.inspect()

items = [%{name: "pen", price: 2}, %{name: "lamp", price: 30}, %{name: "desk", price: 90}]
items |> Enum.filter(&(&1.price > 10)) |> Enum.map(& &1.name) |> IO.inspect()
IO.inspect(Enum.reduce(items, 0, fn i, sum -> i.price + sum end))

IO.inspect(for x <- 1..3, y <- 1..3, x < y, do: {x, y})
1 |> Stream.iterate(&(&1 * 2)) |> Enum.take(6) |> IO.inspect()`, `[{"be", 2}, {"to", 2}, {"not", 1}, {"or", 1}]
["lamp", "desk"]
122
[{1, 2}, {1, 3}, {2, 3}]
[1, 2, 4, 8, 16, 32]`]]],
      ["Đệ quy", "Recursion",
        "Không có vòng lặp kiểu `while`; lặp bằng đệ quy hoặc `Enum`. Đệ quy đuôi với biến tích lũy không tốn stack.",
        "There is no `while` loop; repeat with recursion or `Enum`. Tail recursion with an accumulator uses no extra stack.",
        [[`defmodule Collatz do
  def steps(n, count \\\\ 0)
  def steps(1, count), do: count
  def steps(n, count) when rem(n, 2) == 0, do: steps(div(n, 2), count + 1)
  def steps(n, count), do: steps(3 * n + 1, count + 1)
end

IO.puts(Collatz.steps(27))`, `111`]]],
      ["if, cond, with", "if, cond, with",
        "`cond` thay chuỗi if-else. `with` nối nhiều bước có thể thất bại: bước nào không khớp thì trả về ngay giá trị đó.",
        "`cond` replaces an if-else chain. `with` joins several steps that may fail: the first that doesn't match is returned at once.",
        [[`defmodule Settings do
  def port(params) do
    with {:ok, text} <- Map.fetch(params, "port"),
         {n, ""} <- Integer.parse(text),
         true <- n in 1..65_535 do
      {:ok, n}
    else
      :error -> {:error, :invalid}
      false -> {:error, :out_of_range}
      {_, rest} -> {:error, {:extra, rest}}
    end
  end
end

for p <- [%{"port" => "80"}, %{}, %{"port" => "99999"}, %{"port" => "80x"}] do
  IO.inspect(Settings.port(p))
end

score = 72
IO.puts(cond do
  score >= 80 -> "A"
  score >= 65 -> "B"
  true -> "C"
end)`, `{:ok, 80}
{:error, :invalid}
{:error, :out_of_range}
{:error, {:extra, "x"}}
B`]]],
      ["Struct và protocol", "Structs and protocols",
        "Struct là map có khóa cố định, thuộc một module. Protocol cho phép cùng một hàm hoạt động khác nhau theo kiểu.",
        "A struct is a map with fixed keys belonging to a module. A protocol lets one function behave differently per type.",
        [[`defmodule User do
  @enforce_keys [:name]
  defstruct [:name, age: 18]
end

defprotocol Describe do
  def text(value)
end
defimpl Describe, for: User do
  def text(u), do: "#{u.name} (#{u.age})"
end
defimpl Describe, for: Integer do
  def text(n), do: "number #{n}"
end

defmodule Main do
  def run do
    user = %User{name: "An"}
    IO.inspect(%{user | age: 21})
    IO.puts(Describe.text(user) <> ", " <> Describe.text(7))
  end
end
Main.run()`, `%User{name: "An", age: 21}
An (18), number 7`]]]
    ]],
    ["Process và dự án", "Processes and projects", [
      ["Process", "Processes",
        "Process của BEAM nhẹ hơn thread rất nhiều, không chia sẻ bộ nhớ, chỉ gửi tin nhắn cho nhau. `Task` chạy việc song song và lấy kết quả.",
        "BEAM processes are far lighter than threads, share no memory and only send messages. `Task` runs work in parallel and collects results.",
        [[`parent = self()
spawn(fn -> send(parent, {:result, Enum.sum(1..100)}) end)

receive do
  {:result, n} -> IO.puts("got #{n}")
after
  1000 -> IO.puts("timed out")
end

1..4
|> Task.async_stream(fn n -> Process.sleep(10); n * n end)
|> Enum.map(fn {:ok, n} -> n end)
|> IO.inspect()`, `got 5050
[1, 4, 9, 16]`]]],
      ["GenServer", "GenServer",
        "Khuôn mẫu cho process giữ trạng thái. `call` chờ trả lời, `cast` thì không. Tin nhắn được xử lý lần lượt nên không cần khóa.",
        "The template for a process that keeps state. `call` waits for a reply and `cast` doesn't. Messages are handled one at a time, so no locks are needed.",
        [[`defmodule Counter do
  use GenServer

  def start_link(n), do: GenServer.start_link(__MODULE__, n, name: __MODULE__)
  def add(n), do: GenServer.cast(__MODULE__, {:add, n})
  def value, do: GenServer.call(__MODULE__, :value)

  @impl true
  def init(n), do: {:ok, n}
  @impl true
  def handle_cast({:add, n}, state), do: {:noreply, state + n}
  @impl true
  def handle_call(:value, _from, state), do: {:reply, state, state}
end

{:ok, _pid} = Counter.start_link(10)
Counter.add(5)
Counter.add(1)
IO.puts(Counter.value())`, `16`]]],
      ["Supervisor", "Supervisors",
        "Triết lý là cứ để lỗi xảy ra: process hỏng thì supervisor khởi động lại từ trạng thái sạch, thay vì viết code phòng thủ khắp nơi.",
        "The philosophy is to let it crash: when a process fails, its supervisor restarts it from a clean state instead of defensive code everywhere.",
        [[`defmodule Worker do
  use Agent
  def start_link(_), do: Agent.start_link(fn -> 0 end, name: __MODULE__)
end

{:ok, _} = Supervisor.start_link([Worker], strategy: :one_for_one)
Agent.update(Worker, &(&1 + 5))
old = Process.whereis(Worker)
IO.puts(Agent.get(Worker, & &1))

Process.exit(old, :kill)
Process.sleep(50)
IO.puts("restarted: #{Process.whereis(Worker) != old}, state: #{Agent.get(Worker, & &1)}")`, `5
restarted: true, state: 0`]]],
      ["Mix và Phoenix", "Mix and Phoenix",
        "Mix tạo dự án, tải thư viện từ Hex, chạy test. Phoenix là web framework chính; LiveView làm giao diện thời gian thực mà gần như không viết JavaScript.",
        "Mix creates projects, fetches libraries from Hex and runs tests. Phoenix is the main web framework; LiveView builds real-time interfaces with almost no JavaScript.",
        [[`mix new app
mix deps.get
mix test
mix phx.new shop
mix phx.server`, "", "sh"],
        [`defmodule ShopWeb.CounterLive do
  use ShopWeb, :live_view

  def mount(_params, _session, socket), do: {:ok, assign(socket, count: 0)}

  def handle_event("add", _params, socket) do
    {:noreply, update(socket, :count, &(&1 + 1))}
  end

  def render(assigns) do
    ~H"""
    <p>Count: {@count}</p>
    <button phx-click="add">Add</button>
    """
  end
end`, ""]]]
    ]]
  ],
  pascal: [
    ["Cú pháp cơ bản", "Basic syntax", [
      ["Chương trình đầu tiên","A first program","Biến khai báo trong khối `var`, lệnh nằm giữa `begin` và `end.` có dấu chấm. Gán bằng `:=`, so sánh bằng `=`. Pascal không phân biệt hoa thường.","Variables go in a `var` block and statements between `begin` and `end.` with a full stop. `:=` assigns, `=` compares. Pascal ignores letter case.",[["program Hello;\nvar\n  name: string;\n  year: integer;\nbegin\n  name := 'An';\n  year := 1970;\n  writeln('Hello ', name, ', ', year + 1);\nend.","Hello An, 1971"],["fpc hello.pas\n./hello","","sh"]]],
      ["Điều kiện, vòng lặp, mảng","Conditions, loops, arrays","Mảng tự chọn chỉ số đầu, ở đây là 1. Chia `/` luôn ra số thực, chia nguyên dùng `div`, lấy dư dùng `mod`. Không đặt dấu chấm phẩy ngay trước `else`.","You choose where array indexes start, here 1. `/` always gives a real number; use `div` for whole division and `mod` for the remainder. Never put a semicolon right before `else`.",[["program Loops;\nvar\n  i, total: integer;\n  scores: array[1..3] of integer = (7, 9, 5);\nbegin\n  total := 0;\n  for i := 1 to 3 do\n    total := total + scores[i];\n  if total > 20 then\n    writeln('high ', total)\n  else\n    writeln('low ', total);\n  writeln(total / 3:0:2);\n  writeln(total div 3, ' ', total mod 2);\nend.","high 21\n7.00\n7 1"]]],
      ["Hàm và thủ tục","Functions and procedures","`function` trả giá trị bằng cách gán vào tên của nó, `procedure` thì không trả gì. Tham số có `var` sẽ sửa thẳng biến bên ngoài.","A `function` returns a value by assigning to its own name; a `procedure` returns nothing. A `var` parameter changes the caller's variable directly.",[["program Subs;\n\nfunction Square(x: integer): integer;\nbegin\n  Square := x * x;\nend;\n\nprocedure Swap(var a, b: integer);\nvar\n  temp: integer;\nbegin\n  temp := a;\n  a := b;\n  b := temp;\nend;\n\nvar\n  x, y: integer;\nbegin\n  x := 3;\n  y := 8;\n  Swap(x, y);\n  writeln(x, ' ', y, ' ', Square(x));\nend.","8 3 64"]]]
    ]],
    ["Dữ liệu và object", "Data and objects", [
      ["Record và con trỏ","Records and pointers","`record` gom nhiều trường, giống `struct` của C. `^` là con trỏ: xin bộ nhớ bằng `new`, trả lại bằng `dispose`.","A `record` groups fields, like a C `struct`. `^` marks a pointer: request memory with `new` and give it back with `dispose`.",[["program Records;\ntype\n  TStudent = record\n    name: string;\n    score: real;\n  end;\nvar\n  s: TStudent;\n  p: ^integer;\nbegin\n  s.name := 'An';\n  s.score := 8.5;\n  writeln(s.name, ' ', s.score:0:1);\n  new(p);\n  p^ := 42;\n  writeln(p^);\n  dispose(p);\nend.","An 8.5\n42"]]],
      ["Đọc ghi file","Reading and writing files","`assign` gắn biến với tên file, `rewrite` mở để ghi mới, `reset` mở để đọc. Dạng bài đọc từ file rồi ghi ra file rất quen với ai từng thi tin học.","`assign` links a variable to a file name, `rewrite` opens it for new output and `reset` opens it for reading. Anyone who has done programming contests will recognise this.",[["program Files;\nvar\n  f: text;\n  line: string;\nbegin\n  assign(f, 'notes.txt');\n  rewrite(f);\n  writeln(f, 'first');\n  writeln(f, 'second');\n  close(f);\n\n  reset(f);\n  while not eof(f) do\n  begin\n    readln(f, line);\n    writeln('> ', line);\n  end;\n  close(f);\nend.","> first\n> second"]]],
      ["Class trong Object Pascal","Classes in Object Pascal","Delphi và Free Pascal có class, kế thừa, property. Phương thức `virtual` được lớp con viết lại bằng `override`. Object phải tự gọi `Free`, nên đặt trong `finally`.","Delphi and Free Pascal have classes, inheritance and properties. A `virtual` method is replaced in a subclass with `override`. Objects must be released with `Free`, so put it in `finally`.",[["program Classes;\n{$mode objfpc}{$H+}\nuses SysUtils;\ntype\n  TAnimal = class\n  private\n    FName: string;\n  public\n    constructor Create(const AName: string);\n    function Speak: string; virtual;\n    property Name: string read FName;\n  end;\n  TDog = class(TAnimal)\n    function Speak: string; override;\n  end;\n\nconstructor TAnimal.Create(const AName: string);\nbegin\n  FName := AName;\nend;\n\nfunction TAnimal.Speak: string;\nbegin\n  Result := '...';\nend;\n\nfunction TDog.Speak: string;\nbegin\n  Result := Name + ' says woof';\nend;\n\nvar\n  pet: TAnimal;\nbegin\n  pet := TDog.Create('Rex');\n  try\n    writeln(pet.Speak);\n  finally\n    pet.Free;\n  end;\nend.","Rex says woof"]]]
    ]]
  ],
  haskell: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Haskell là ngôn ngữ hàm thuần: hàm chỉ phụ thuộc tham số, tác dụng phụ như in ra màn hình phải ghi rõ trong kiểu `IO`. Giá trị chỉ được tính khi cần. GHC là compiler, `ghci` để gõ thử.",
        "Haskell is a purely functional language: a function depends only on its arguments, and side effects such as printing are marked with the `IO` type. Values are computed only when needed. GHC is the compiler and `ghci` the interactive prompt.",
        [[`main :: IO ()
main = do
  let name = "Haskell"
  putStrLn ("Hello " ++ name)`, `Hello Haskell`],
        [`runghc Main.hs
ghc -O2 Main.hs -o main`, "", "sh"]]],
      ["Kiểu và biểu thức", "Types and expressions",
        "Dòng `::` khai báo kiểu, compiler tự suy ra được nhưng nên viết cho hàm chính. Không có biến gán lại. Gọi hàm không cần ngoặc. `$` thay cho cặp ngoặc tới cuối dòng.",
        "A `::` line declares a type; the compiler can infer it, but write it for top-level functions. There is no reassignment. Function calls need no parentheses. `$` replaces parentheses up to the end of the line.",
        [[`square :: Int -> Int
square x = x * x

average :: Double -> Double -> Double
average a b = (a + b) / 2

main :: IO ()
main = do
  print (7 \`div\` 2, 7 \`mod\` 2, 7 / 2, 2 ^ 10)
  print $ square 5 + 1
  print $ average 3 (fromIntegral (square 2))
  print (if square 3 > 8 then "big" else "small", 'a' < 'b', not True)`, `(3,1,3.5,1024)
26
3.5
("big",True,False)`]]],
      ["List và chuỗi", "Lists and strings",
        "List là danh sách liên kết cùng kiểu. `:` thêm vào đầu, `++` nối. `String` là list ký tự, chương trình thật nên dùng `Data.Text`. List comprehension giống ký hiệu tập hợp trong toán.",
        "A list is linked and holds one type. `:` adds to the front and `++` joins. `String` is a list of characters; real programs should use `Data.Text`. List comprehensions resemble set notation in maths.",
        [[`import Data.Char (toUpper)

main :: IO ()
main = do
  let nums = [3, 1, 2]
  print (0 : nums ++ [9], length nums, sum nums, maximum nums)
  print [(x, y) | x <- [1 .. 3], y <- [1 .. 3], x < y]
  print (map toUpper "tokyo", take 3 "tokyo", reverse "tokyo", words "a b c")
  print (take 5 (iterate (* 2) 1), takeWhile (< 20) [x * x | x <- [1 ..]])`, `([0,3,1,2,9],3,6,3)
[(1,2),(1,3),(2,3)]
("TOKYO","tok","oykot",["a","b","c"])
([1,2,4,8,16],[1,4,9,16])`]]]
    ]],
    ["Hàm và dữ liệu", "Functions and data", [
      ["Khớp mẫu và guard", "Pattern matching and guards",
        "Định nghĩa hàm bằng nhiều dòng, mỗi dòng một mẫu. Guard `|` chọn theo điều kiện. Thay vì vòng lặp thì dùng đệ quy hoặc hàm có sẵn. `where` đặt tên cho phần phụ.",
        "Define a function with several lines, one pattern each. A guard `|` chooses by condition. Instead of loops use recursion or library functions. `where` names helper parts.",
        [[`grade :: Int -> Char
grade s
  | s >= 80 = 'A'
  | s >= 65 = 'B'
  | otherwise = 'C'

total :: [Int] -> Int
total [] = 0
total (x : xs) = x + total xs

collatz :: Int -> Int
collatz n = go n 0
  where
    go 1 steps = steps
    go m steps
      | even m = go (m \`div\` 2) (steps + 1)
      | otherwise = go (3 * m + 1) (steps + 1)

main :: IO ()
main = print (grade 72, total [1, 2, 3], collatz 27)`, `('B',6,111)`]]],
      ["Hàm bậc cao", "Higher-order functions",
        "Mọi hàm thật ra nhận một tham số, nên truyền thiếu sẽ được hàm mới. Dấu chấm ghép hai hàm. `foldr`, `foldl'` gộp list thành một giá trị.",
        "Every function really takes one parameter, so passing fewer gives a new function. The dot composes two functions. `foldr` and `foldl'` reduce a list to a value.",
        [[`import Data.List (sortBy, foldl')
import Data.Ord (comparing, Down (..))
import qualified Data.Map as Map

main :: IO ()
main = do
  let addTen = (+ 10)
      shout = (++ "!") . concatMap (replicate 2)
  print (map addTen [1, 2], filter even [1 .. 6], shout "ab")
  print (foldr (\\x acc -> x * 10 + acc) 0 [1, 2, 3])

  let count = foldl' (\\m w -> Map.insertWith (+) w (1 :: Int) m) Map.empty (words "to be or not to be")
  print (Map.toList count)
  print (sortBy (comparing (Down . snd)) (Map.toList count) !! 0, Map.lookup "xyz" count)`, `([11,12],[2,4,6],"aabb!")
60
[("be",2),("not",1),("or",1),("to",2)]
(("be",2),Nothing)`]]],
      ["Kiểu dữ liệu riêng", "Custom data types",
        "`data` mô tả các dạng mà giá trị có thể có. Cú pháp record đặt tên cho trường và tạo bản sao có sửa. `deriving` tự sinh so sánh, in ra. `newtype` bọc một kiểu mà không tốn gì khi chạy.",
        "`data` lists the forms a value can take. Record syntax names the fields and makes changed copies. `deriving` generates comparison and printing. `newtype` wraps a type at no runtime cost.",
        [[`data Shape = Circle Double | Rect Double Double deriving (Show, Eq)

data User = User {name :: String, age :: Int} deriving (Show, Eq)

data Tree a = Leaf | Node (Tree a) a (Tree a)

insert :: Ord a => a -> Tree a -> Tree a
insert x Leaf = Node Leaf x Leaf
insert x t@(Node l v r)
  | x < v = Node (insert x l) v r
  | x > v = Node l v (insert x r)
  | otherwise = t

toList :: Tree a -> [a]
toList Leaf = []
toList (Node l v r) = toList l ++ [v] ++ toList r

area :: Shape -> Double
area (Circle r) = 3.14 * r * r
area (Rect w h) = w * h

main :: IO ()
main = do
  print (map area [Circle 1, Rect 2 3])
  let an = User {name = "An", age = 20}
  print (an {age = 21})
  print (toList (foldr insert Leaf [3, 1, 2, 3 :: Int]))`, `[3.14,6.0]
User {name = "An", age = 21}
[1,2,3]`]]],
      ["Type class", "Type classes",
        "Type class là nhóm hàm mà một kiểu cam kết có, giống interface nhưng cài được cho kiểu có sẵn. `Eq`, `Ord`, `Show`, `Num` đều là type class.",
        "A type class is a set of functions a type promises to have, like an interface that can be added to existing types. `Eq`, `Ord`, `Show` and `Num` are all type classes.",
        [[`class Describe a where
  describe :: a -> String
  describe _ = "something"
  shout :: a -> String
  shout x = describe x ++ "!"

instance Describe Bool where
  describe True = "yes"
  describe False = "no"

instance Describe Int

instance Describe a => Describe [a] where
  describe xs = concatMap describe xs

largest :: Ord a => [a] -> a
largest = foldr1 max

main :: IO ()
main = do
  putStrLn (shout True ++ " " ++ describe (1 :: Int) ++ " " ++ describe [True, False])
  print (largest [3, 9, 4 :: Int], largest "tokyo")`, `yes! something yesno
(9,'y')`]]]
    ]],
    ["Maybe, monad, IO", "Maybe, monads, IO", [
      ["Maybe và Either", "Maybe and Either",
        "Không có null: `Maybe` là `Just x` hoặc `Nothing`. `Either` mang lý do lỗi ở `Left`. Khối `do` nối nhiều bước, gặp lỗi đầu tiên là dừng.",
        "There is no null: `Maybe` is `Just x` or `Nothing`. `Either` carries the failure reason in `Left`. A `do` block chains steps and stops at the first failure.",
        [[`import Text.Read (readMaybe)

port :: String -> Either String Int
port text = do
  n <- maybe (Left ("not a number: " ++ text)) Right (readMaybe text)
  if n > 0 && n < 65536 then Right n else Left (show n ++ " is out of range")

main :: IO ()
main = do
  mapM_ (print . port) ["80", "x", "99999"]
  print (fmap (* 2) (Just 4), (+) <$> Just 1 <*> Nothing)
  print (lookup "a" [("a", 1), ("b", 2)] >>= \\x -> if x > 0 then Just (x + 1) else Nothing)`, `Right 80
Left "not a number: x"
Left "99999 is out of range"
(Just 8,Nothing)
Just 2`]]],
      ["Functor, Applicative, Monad", "Functor, Applicative, Monad",
        "`fmap` áp hàm vào giá trị trong hộp. Applicative áp hàm khi cả hai đều ở trong hộp. Monad (`>>=`) cho bước sau phụ thuộc kết quả bước trước. List, `Maybe`, `IO` đều theo cùng luật này.",
        "`fmap` applies a function to a value in a box. Applicative applies a function when both are boxed. Monad (`>>=`) lets the next step depend on the previous result. Lists, `Maybe` and `IO` all follow the same laws.",
        [[`safeDiv :: Int -> Int -> Maybe Int
safeDiv _ 0 = Nothing
safeDiv a b = Just (a \`div\` b)

main :: IO ()
main = do
  print (Just 100 >>= (\`safeDiv\` 5) >>= (\`safeDiv\` 2))
  print (Just 100 >>= (\`safeDiv\` 0) >>= (\`safeDiv\` 2))
  print (do x <- [1, 2]; y <- "ab"; pure (x, y))
  print (traverse (safeDiv 60) [2, 3], traverse (safeDiv 60) [2, 0])`, `Just 10
Nothing
[(1,'a'),(1,'b'),(2,'a'),(2,'b')]
(Just [30,20],Nothing)`]]],
      ["IO", "IO",
        "`<-` lấy kết quả ra khỏi hành động IO, `let` cho giá trị thuần. Nên giữ phần tính toán là hàm thuần, chỉ vỏ ngoài mới dùng IO. Biến đổi được có `IORef`, đồng thời an toàn có `STM`.",
        "`<-` takes a result out of an IO action and `let` names pure values. Keep the computation in pure functions and only the outer shell in IO. `IORef` gives mutable variables and `STM` safe concurrency.",
        [[`import Control.Exception (evaluate, try, ArithException)
import Control.Monad (forM_, when)
import Data.IORef

main :: IO ()
main = do
  counter <- newIORef (0 :: Int)
  forM_ [1 .. 10] $ \\i -> when (even i) (modifyIORef counter (+ i))
  readIORef counter >>= print

  result <- try (evaluate (1 \`div\` (0 :: Int))) :: IO (Either ArithException Int)
  putStrLn (either (\\e -> "error: " ++ show e) show result)`, `30
error: divide by zero`]]],
      ["Cabal và Stack", "Cabal and Stack",
        "Thư viện nằm trên Hackage. GHCup cài GHC, Cabal, Stack và language server. Một cách dùng phổ biến là viết công cụ xử lý ngôn ngữ, như Pandoc và ShellCheck.",
        "Libraries live on Hackage. GHCup installs GHC, Cabal, Stack and the language server. A common use is language-processing tools such as Pandoc and ShellCheck.",
        [[`ghcup tui
cabal init
cabal build
cabal run
cabal test`, "", "sh"]]]
    ]]
  ],
  r: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy R", "Running R",
        "R là ngôn ngữ cho thống kê và vẽ biểu đồ, thường dùng trong RStudio. Gán bằng `<-`. Chỉ số đếm từ 1. Mọi số đơn thực ra là vector dài 1.",
        "R is a language for statistics and plotting, usually used in RStudio. Assign with `<-`. Indexes start at 1. A single number is really a vector of length 1.",
        [[`name <- "R"
cat("Hello", name, "\\n")
print(7 %/% 2)
print(c(7 / 2, 7 %% 2, 2^10, length(name)))`, `Hello R 
[1] 3
[1]    3.5    1.0 1024.0    1.0`]]],
      ["Vector", "Vectors",
        "Phép toán áp cho cả vector, không cần vòng lặp. Lọc bằng điều kiện trong ngoặc vuông. Chỉ số âm là bỏ phần tử đó. Vector ngắn được lặp lại cho đủ độ dài, đôi khi gây lỗi khó thấy.",
        "Operations apply to whole vectors, so no loop is needed. Filter with a condition in square brackets. A negative index drops that element. A shorter vector is recycled to fit, which can hide bugs.",
        [[`x <- c(3, 9, 4, 1)
x * 2
x[x > 3]
x[-1]
c(sum = sum(x), mean = mean(x), sd = sd(x))
sort(x, decreasing = TRUE)
seq(0, 1, by = 0.25)
which.max(x)`, `[1]  6 18  8  2
[1] 9 4
[1] 9 4 1
     sum     mean       sd 
17.00000  4.25000  3.40343 
[1] 9 4 3 1
[1] 0.00 0.25 0.50 0.75 1.00
[1] 2`]]],
      ["Kiểu và giá trị thiếu", "Types and missing values",
        "Kiểu cơ bản: numeric, integer (`5L`), character, logical. `NA` là thiếu dữ liệu và lan ra mọi phép tính, nên phải có `na.rm = TRUE`. `NULL` là không có gì.",
        "Basic types are numeric, integer (`5L`), character and logical. `NA` means missing data and spreads through every calculation, hence `na.rm = TRUE`. `NULL` is nothing at all.",
        [[`sapply(list(3.5, 5L, "a", TRUE, NULL), class)
v <- c(1, NA, 3)
mean(v)
mean(v, na.rm = TRUE)
is.na(v)
c(1, "a", TRUE)
as.numeric("42") + 1`, `[1] "numeric"   "integer"   "character" "logical"   "NULL"     
[1] NA
[1] 2
[1] FALSE  TRUE FALSE
[1] "1"    "a"    "TRUE"
[1] 43`]]],
      ["Chuỗi và factor", "Strings and factors",
        "`paste0` nối chuỗi, áp được cho cả vector. Factor lưu dữ liệu phân loại với các mức có thứ tự, ảnh hưởng tới thứ tự trên biểu đồ.",
        "`paste0` joins text and works on whole vectors. A factor stores categories with ordered levels, which controls the order on charts.",
        [[`paste0("item_", 1:3)
toupper("tokyo")
substr("tokyo", 1, 3)
strsplit("a,b,c", ",")[[1]]
sprintf("%.2f and %03d", 3.14159, 7L)
gsub("[aeiou]", "*", "tokyo")

size <- factor(c("L", "S", "M", "S"), levels = c("S", "M", "L"))
table(size)`, `[1] "item_1" "item_2" "item_3"
[1] "TOKYO"
[1] "tok"
[1] "a" "b" "c"
[1] "3.14 and 007"
[1] "t*ky*"
size
S M L 
2 1 1`]]]
    ]],
    ["Điều khiển và hàm", "Control flow and functions", [
      ["if và vòng lặp", "if and loops",
        "`if` chỉ nhận một giá trị; với cả vector dùng `ifelse`. Có `for`, `while`, nhưng thường thay bằng phép toán vector vì nhanh và gọn hơn.",
        "`if` takes a single value; for a whole vector use `ifelse`. There are `for` and `while`, but vector operations are usually faster and shorter.",
        [[`score <- 72
grade <- if (score >= 80) "A" else if (score >= 65) "B" else "C"
grade
ifelse(c(80, 40, 65) >= 50, "pass", "fail")

for (s in c("a", "b")) cat(s, "")
n <- 27; steps <- 0
while (n != 1) {
  n <- if (n %% 2 == 0) n / 2 else 3 * n + 1
  steps <- steps + 1
}
cat(steps, "\\n")`, `[1] "B"
[1] "pass" "fail" "pass"
a b 111`]]],
      ["Hàm và apply", "Functions and apply",
        "Biểu thức cuối là giá trị trả về. `sapply`, `lapply` áp hàm lên từng phần tử. `|>` đưa kết quả sang hàm tiếp theo. `\\(x)` là hàm viết gọn.",
        "The last expression is the return value. `sapply` and `lapply` apply a function to each element. `|>` passes a result to the next function. `\\(x)` is a short function.",
        [[`bmi <- function(weight, height = 1.7) {
  stopifnot(weight > 0)
  round(weight / height^2, 1)
}
bmi(60)
bmi(height = 1.8, weight = 75)

sapply(1:4, \\(x) x^2)
c(5, 2, 8) |> sort() |> rev() |> head(2)

result <- tryCatch(bmi(-1), error = function(e) "invalid weight")
result`, `[1] 20.8
[1] 23.1
[1]  1  4  9 16
[1] 8 5
[1] "invalid weight"`]]],
      ["List", "Lists",
        "List chứa được nhiều kiểu khác nhau. `$tên` và `[[\"tên\"]]` lấy phần tử, `[\"tên\"]` trả về list con.",
        "A list holds mixed types. `$name` and `[[\"name\"]]` fetch an element, while `[\"name\"]` returns a smaller list.",
        [[`user <- list(name = "An", age = 20, tags = c("dev", "data"))
user$name
user[["tags"]][2]
user$city <- "Hue"
names(user)
str(user)`, `[1] "An"
[1] "data"
[1] "name" "age"  "tags" "city"
List of 4
 $ name: chr "An"
 $ age : num 20
 $ tags: chr [1:2] "dev" "data"
 $ city: chr "Hue"`]]]
    ]],
    ["Phân tích dữ liệu", "Data analysis", [
      ["Data frame", "Data frames",
        "Bảng dữ liệu, mỗi cột là một vector cùng độ dài. Truy cập dạng `df[hàng, cột]`. `summary` cho cái nhìn đầu tiên. Đọc file bằng `read.csv`.",
        "A table where each column is a vector of equal length. Access it as `df[rows, columns]`. `summary` gives a first look. Read files with `read.csv`.",
        [[`df <- data.frame(
  city = c("Hue", "Hanoi", "Hue", "Hanoi"),
  month = c(1, 1, 2, 2),
  sales = c(10, 25, 14, 31)
)
df[df$sales > 12, c("city", "sales")]
df$tax <- df$sales * 0.1
nrow(df)
aggregate(sales ~ city, data = df, FUN = sum)
df[order(-df$sales), ][1:2, ]
summary(df$sales)`, `   city sales
2 Hanoi    25
3   Hue    14
4 Hanoi    31
[1] 4
   city sales
1 Hanoi    56
2   Hue    24
   city month sales tax
4 Hanoi     2    31 3.1
2 Hanoi     1    25 2.5
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
   10.0    13.0    19.5    20.0    26.5    31.0`]]],
      ["dplyr", "dplyr",
        "Bộ tidyverse là cách làm phổ biến hiện nay: mỗi động từ một việc, nối bằng `|>`. Tên cột viết thẳng, không cần nháy.",
        "The tidyverse is today's common approach: one verb per job, joined with `|>`. Column names are written directly without quotes.",
        [[`library(dplyr)

sales |>
  filter(year == 2026, amount > 0) |>
  mutate(tax = amount * 0.1) |>
  group_by(city) |>
  summarise(total = sum(amount), orders = n()) |>
  arrange(desc(total)) |>
  left_join(regions, by = "city")`, ""]]],
      ["Biểu đồ với ggplot2", "Charts with ggplot2",
        "Ghép biểu đồ từ nhiều lớp: dữ liệu, ánh xạ cột vào trục và màu (`aes`), rồi hình vẽ (`geom_`). Các lớp nối bằng dấu `+`.",
        "Build a chart from layers: data, a mapping of columns to axes and colours (`aes`), then shapes (`geom_`). Layers join with `+`.",
        [[`library(ggplot2)

ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  geom_smooth(method = "lm", se = FALSE) +
  labs(x = "Weight", y = "Miles per gallon", colour = "Cylinders") +
  theme_minimal()

ggsave("cars.png", width = 7, height = 4)`, ""]]],
      ["Thống kê", "Statistics",
        "R có sẵn kiểm định và hồi quy. Công thức `y ~ x` đọc là y phụ thuộc x. `mtcars` là bộ dữ liệu có sẵn để tập.",
        "Tests and regression are built in. The formula `y ~ x` reads as y depends on x. `mtcars` is a built-in practice dataset.",
        [[`model <- lm(mpg ~ wt, data = mtcars)
round(coef(model), 2)
round(summary(model)$r.squared, 3)
round(predict(model, data.frame(wt = 3)), 1)

test <- t.test(mpg ~ am, data = mtcars)
test$p.value < 0.05
round(cor(mtcars$mpg, mtcars$wt), 2)

set.seed(1)
round(quantile(rnorm(1000), c(0.025, 0.975)), 1)`, `(Intercept)          wt 
      37.29       -5.34 
[1] 0.753
   1 
21.3 
[1] TRUE
[1] -0.87
 2.5% 97.5% 
 -2.1   2.0`]]],
      ["Gói và báo cáo", "Packages and reports",
        "Gói tải từ CRAN. `renv` khóa phiên bản cho từng dự án. Quarto trộn chữ, code và biểu đồ thành báo cáo HTML, PDF. Shiny làm ứng dụng web từ R.",
        "Packages come from CRAN. `renv` pins versions per project. Quarto mixes text, code and charts into HTML or PDF reports. Shiny builds web apps from R.",
        [[`install.packages("tidyverse")

install.packages("renv")
renv::init()
renv::snapshot()

library(shiny)
ui <- fluidPage(
  sliderInput("n", "Samples", 10, 500, 100),
  plotOutput("hist")
)
server <- function(input, output) {
  output$hist <- renderPlot(hist(rnorm(input$n)))
}
shinyApp(ui, server)`, ""]]]
    ]]
  ],
  julia: [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Julia", "Running Julia",
        "Julia dành cho tính toán khoa học: viết ngắn như Python nhưng biên dịch ra mã máy lúc chạy, tốc độ gần C. Lần gọi hàm đầu tiên chậm hơn vì phải biên dịch. Chỉ số đếm từ 1.",
        "Julia targets scientific computing: as concise as Python but compiled to machine code at runtime, with speed near C. The first call to a function is slower because it compiles. Indexes start at 1.",
        [[`name = "Julia"
println("Hello $name")
println(7 / 2, " ", 7 ÷ 2, " ", 7 % 2, " ", 2^10, " ", 1 // 3 + 1 // 6)`, `Hello Julia
3.5 3 1 1024 1//2`]]],
      ["Kiểu và chuỗi", "Types and strings",
        "Kiểu là tùy chọn và chủ yếu để chọn phương thức. Hỗ trợ sẵn phân số, số phức, số lớn tùy ý. Chuỗi nối bằng `*`. Viết được `2x` thay cho `2 * x`.",
        "Types are optional and mainly used to choose methods. Fractions, complex numbers and big integers are built in. Strings join with `*`. You can write `2x` for `2 * x`.",
        [[`x = 3
println(typeof(x), " ", typeof(2.5), " ", typeof("a"), " ", typeof('a'))
println(2x + 1, " ", big(2)^70, " ", (1 + 2im) * im)
println("to" * "kyo", " ", uppercase("tokyo"), " ", "tokyo"[1:3], " ", parse(Int, "42") + 1)
println(join(split("a,b,c", ","), "-"), " ", round(3.14159, digits = 2))
println(something(nothing, "default"))`, `Int64 Float64 String Char
7 1180591620717411303424 -2 + 1im
tokyo TOKYO tok 43
a-b-c 3.14
default`]]],
      ["if và vòng lặp", "if and loops",
        "Khối kết thúc bằng `end`. Vòng lặp nhanh ngang phép toán trên mảng, không cần né như Python. Điều kiện phải là `Bool`.",
        "Blocks finish with `end`. Loops are as fast as array operations, so there's no need to avoid them as in Python. Conditions must be `Bool`.",
        [[`score = 72
grade = score >= 80 ? "A" : score >= 65 ? "B" : "C"
println(grade)

for i in 1:3, j in 1:3
    i < j && print((i, j), " ")
end
for (i, s) in enumerate(["a", "b"])
    print(i, s, " ")
end

function collatz(n)
    steps = 0
    while n != 1
        n = iseven(n) ? n ÷ 2 : 3n + 1
        steps += 1
    end
    steps
end
println(collatz(27))`, `B
(1, 2) (1, 3) (2, 3) 1a 2b 111`]]]
    ]],
    ["Hàm và kiểu", "Functions and types", [
      ["Hàm", "Functions",
        "Hàm ngắn viết trên một dòng. Tham số sau dấu `;` gọi theo tên. Dấu chấm áp hàm bất kỳ lên từng phần tử. Tên kết thúc bằng `!` là hàm sửa tham số.",
        "Short functions fit on one line. Parameters after `;` are named. A dot applies any function element by element. A name ending in `!` means the function modifies its argument.",
        [[`square(x) = x^2
greet(name; prefix = "Hi") = "$prefix $name"

println(square(5), " ", square.([1, 2, 3]), " ", greet("An", prefix = "Yo"))
println(map(x -> x + 1, [1, 2]), " ", filter(isodd, 1:6), " ", sum(square, 1:3))

v = [3, 1, 2]
sort!(v)
lo, hi = extrema(v)
println(v, " ", lo, " ", hi)
[1, 2, 3, 4] |> sum |> sqrt |> println`, `25 [1, 4, 9] Yo An
[2, 3] [1, 3, 5] 14
[1, 2, 3] 1 3
3.1622776601683795`]]],
      ["Multiple dispatch", "Multiple dispatch",
        "Ý tưởng trung tâm của Julia: một hàm có nhiều phương thức, được chọn theo kiểu của mọi tham số chứ không chỉ object đầu tiên. Nhờ vậy các thư viện viết riêng rẽ vẫn ghép với nhau được.",
        "Julia's central idea: one function has many methods, chosen by the types of all arguments rather than just the first object. This lets independently written libraries work together.",
        [[`abstract type Shape end
struct Circle <: Shape
    r::Float64
end
struct Rect <: Shape
    w::Float64
    h::Float64
end

area(c::Circle) = 3.14 * c.r^2
area(r::Rect) = r.w * r.h
info(s::Shape) = "$(nameof(typeof(s))) $(area(s))"

meet(a::Shape, b::Shape) = "generic"
meet(a::Circle, b::Rect) = "circle and rect"

println(info.([Circle(1), Rect(2, 3)]))
println(meet(Circle(1), Rect(1, 1)), ", ", meet(Rect(1, 1), Rect(1, 1)))

Base.:+(a::Rect, b::Rect) = Rect(a.w + b.w, a.h + b.h)
println(Rect(1, 2) + Rect(3, 4))`, `["Circle 3.14", "Rect 6.0"]
circle and rect, generic
Rect(4.0, 6.0)`]]],
      ["Lỗi", "Errors",
        "`try ... catch ... finally`, ném bằng `throw` hoặc `error`. Hàm có thể không tìm thấy thường trả về `nothing`.",
        "Use `try ... catch ... finally` and raise with `throw` or `error`. Functions that may find nothing usually return `nothing`.",
        [[`function port(text)
    n = tryparse(Int, text)
    n === nothing && error("not a number: $text")
    1 <= n <= 65535 || throw(DomainError(n, "out of range"))
    n
end

for t in ["80", "x", "99999"]
    try
        println(port(t))
    catch e
        println(e isa ErrorException ? e.msg : "bad value $(e.val)")
    end
end
println(findfirst(==(5), [1, 2]) === nothing)`, `80
not a number: x
bad value 99999
true`]]]
    ]],
    ["Mảng và khoa học", "Arrays and science", [
      ["Mảng và ma trận", "Arrays and matrices",
        "Mảng nhiều chiều có sẵn trong ngôn ngữ. Phép có dấu chấm (`.*`) làm trên từng phần tử, `*` là nhân ma trận. Cắt mảng tạo bản sao, dùng `@view` để tránh.",
        "Multidimensional arrays are part of the language. Dotted operators (`.*`) work element by element and `*` is matrix multiplication. Slicing copies; use `@view` to avoid it.",
        [[`using LinearAlgebra

A = [2 1; 1 3]
b = [3, 5]
println(A * A, " ", A .* A)
println(A \\ b, " ", det(A), " ", A')
println(size(A), " ", A[1, :], " ", A[A .> 1])

v = collect(1:5)
push!(v, 6)
println(v[end], " ", v[2:3], " ", [x^2 for x in v if iseven(x)])
println(sum(A, dims = 1), " ", zeros(2))`, `[5 5; 5 10] [4 1; 1 9]
[0.8, 1.4] 5.0 [2 1; 1 3]
(2, 2) [2, 1] [2, 3]
6 [2, 3] [4, 16, 36]
[3 4] [0.0, 0.0]`]]],
      ["Dict, Set, tuple", "Dicts, sets, tuples",
        "`Dict` tra theo khóa, không giữ thứ tự. Named tuple gọn như một struct nhỏ. Tuple không sửa được.",
        "A `Dict` looks up by key and keeps no order. A named tuple is like a tiny struct. Tuples can't be changed.",
        [[`count = Dict{String,Int}()
for w in split("to be or not to be")
    count[w] = get(count, w, 0) + 1
end
println(sort(collect(count)))
println(haskey(count, "xyz"), " ", length(Set([1, 1, 2])))

user = (name = "An", age = 20)
println(user.name, " ", merge(user, (age = 21,)))`, `["be" => 2, "not" => 1, "or" => 1, "to" => 2]
false 2
An (name = "An", age = 21)`]]],
      ["Thống kê và tốc độ", "Statistics and speed",
        "Đặt code trong hàm vì biến toàn cục làm chậm. Hàm nên trả về cùng một kiểu trong mọi nhánh. Đo bằng `@time` hoặc gói BenchmarkTools, kiểm tra kiểu bằng `@code_warntype`.",
        "Put code in functions, because globals slow it down. A function should return one type on every branch. Measure with `@time` or BenchmarkTools and check types with `@code_warntype`.",
        [[`using Statistics, Random

function estimate_pi(n)
    hits = 0
    for _ in 1:n
        hits += rand()^2 + rand()^2 <= 1
    end
    4hits / n
end

Random.seed!(1)
println(abs(estimate_pi(10^7) - pi) < 0.01)
data = [2, 4, 4, 5, 9]
println(mean(data), " ", median(data), " ", round(std(data), digits = 2))
println(round(cor([1, 2, 3], [2, 4, 7]), digits = 3))`, `true
4.8 4.0 2.59
0.993`]]],
      ["Song song", "Parallelism",
        "`Threads.@threads` chia vòng lặp ra nhiều thread, phải khởi động bằng `julia -t auto`. Nhiều thread cùng ghi thì dùng `Atomic` hoặc khóa. `@async` hợp với việc chờ I/O.",
        "`Threads.@threads` splits a loop across threads; start with `julia -t auto`. For shared writes use `Atomic` or a lock. `@async` suits waiting on I/O.",
        [[`total = Threads.Atomic{Int}(0)
Threads.@threads for i in 1:1000
    Threads.atomic_add!(total, i)
end
println(total[])

tasks = [@async (sleep(0.02); i^2) for i in 1:4]
println(fetch.(tasks))`, `500500
[1, 4, 9, 16]`]]],
      ["Gói và môi trường", "Packages and environments",
        "Trình quản lý gói có sẵn, mỗi dự án có `Project.toml` và `Manifest.toml` riêng. Hay dùng: DataFrames, Plots, DifferentialEquations, JuMP, Flux.",
        "The package manager is built in, and each project has its own `Project.toml` and `Manifest.toml`. Popular packages are DataFrames, Plots, DifferentialEquations, JuMP and Flux.",
        [[`using Pkg
Pkg.activate(".")
Pkg.add(["DataFrames", "Plots"])

using DataFrames, Plots
df = DataFrame(city = ["Hue", "Hanoi", "Hue"], sales = [10, 25, 14])
combine(groupby(df, :city), :sales => sum => :total)

x = range(0, 2pi, length = 100)
plot(x, sin.(x), label = "sin", xlabel = "x")
savefig("sin.png")`, ""]]]
    ]]
  ],
  markdown: [
    ["Viết tài liệu", "Writing documents", [
      ["Cú pháp cơ bản", "Basic syntax",
        "Dấu `#` là tiêu đề, `**` là chữ đậm, `-` là danh sách. Nhớ để một dòng trống giữa các khối. Muốn xuống dòng trong cùng một đoạn thì kết thúc dòng bằng dấu `\\`.",
        "`#` makes a heading, `**` makes bold and `-` makes a list. Leave a blank line between blocks. To break a line inside a paragraph, end it with `\\`.",
        [[`# Shop

A small online shop built with **Django**.

## Run it locally

1. Install the dependencies
2. Start the server

- Docs: [setup guide](docs/setup.md)
- Screenshot: ![Home page](docs/home.png)

> Needs Python 3.12 or newer.`, "", "text"]]],
      ["Bảng, checklist, code", "Tables, checklists, code",
        "Phần này thuộc bản mở rộng của GitHub (GFM), nhiều nơi khác cũng hỗ trợ. Ghi tên ngôn ngữ sau ba dấu backtick để code được tô màu.",
        "These come from GitHub's extended version (GFM), which many other tools support too. Put the language name after the three backticks to get highlighting.",
        [[`| Command | What it does |
| --- | --- |
| \`uv sync\` | Install packages |
| \`uv run pytest\` | Run the tests |

- [x] Cart
- [ ] Payment

\`\`\`python
print("Hello")
\`\`\``, "", "text"]]],
      ["Sơ đồ, công thức", "Diagrams, formulas",
        "GitHub vẽ được sơ đồ Mermaid và công thức viết theo cú pháp LaTeX ngay trong Markdown. Nơi khác có thể chỉ hiện chữ thô, nên thử trước ở chỗ bạn sẽ đăng.",
        "GitHub draws Mermaid diagrams and LaTeX-style formulas inside Markdown. Other tools may show only the raw text, so test where you plan to publish.",
        [[`\`\`\`mermaid
flowchart LR
  Browser --> Caddy --> Django --> PostgreSQL
\`\`\`

Total: $\\sum_{i=1}^{n} p_i q_i$`, "", "text"]]]
    ]]
  ],
  json: [
    ["Viết JSON đúng", "Writing valid JSON", [
      ["Sáu kiểu giá trị","Six kinds of value","Chỉ có object, array, chuỗi, số, boolean và `null`, lồng nhau tùy ý. Tên khóa và chuỗi luôn dùng ngoặc kép. Ngày giờ phải ghi thành chuỗi.","There are only objects, arrays, strings, numbers, booleans and `null`, nested as you like. Keys and strings always use double quotes. Dates are written as strings.",[["{\n  \"id\": 7,\n  \"name\": \"An\",\n  \"score\": 8.5,\n  \"active\": true,\n  \"tags\": [\"admin\", \"dev\"],\n  \"manager\": null,\n  \"joined\": \"2026-01-15T09:00:00Z\"\n}",""]]],
      ["Lỗi hay gặp","Common mistakes","JSON chặt hơn object của JavaScript: không comment, không dấu phẩy cuối, không ngoặc đơn, không `NaN`. File `tsconfig.json` viết được comment vì nó là JSONC, một biến thể riêng.","JSON is stricter than a JavaScript object: no comments, trailing commas, single quotes or `NaN`. `tsconfig.json` allows comments because it is JSONC, a separate variant.",[["for (const text of ['{\"a\":1,}', \"{a:1}\", '{\"a\":NaN}', '{\"a\":1}']) {\n  try {\n    JSON.parse(text);\n    console.log(\"ok   \", text);\n  } catch {\n    console.log(\"error\", text);\n  }\n}","error {\"a\":1,}\nerror {a:1}\nerror {\"a\":NaN}\nok    {\"a\":1}"]]],
      ["Số lớn và khóa trùng","Big numbers and duplicate keys","JSON không giới hạn độ lớn của số, nhưng JavaScript làm tròn số nguyên trên 2^53. ID dài nên gửi dạng chuỗi. Khóa trùng thì phần lớn thư viện lấy cái sau, đừng dựa vào điều đó.","JSON sets no limit on numbers, but JavaScript rounds integers above 2^53, so send long IDs as strings. With duplicate keys most libraries keep the last one; don't rely on it.",[["console.log(JSON.parse(\"9007199254740993\"));\nconsole.log(JSON.parse('{\"a\":1,\"a\":2}').a);","9007199254740992\n2"]]]
    ]],
    ["Dùng JSON", "Using JSON", [
      ["Đọc và ghi bằng Python","Reading and writing in Python","`json.loads` đọc chuỗi thành dict, `json.dumps` làm ngược lại. Đặt `ensure_ascii=False` để giữ nguyên tiếng Việt.","`json.loads` turns text into a dict and `json.dumps` does the reverse. Set `ensure_ascii=False` to keep accented letters readable.",[["import json\n\nuser = json.loads('{\"name\": \"Bình\", \"tags\": [\"dev\"]}')\nuser[\"tags\"].append(\"admin\")\nprint(json.dumps(user, ensure_ascii=False))\nprint(json.dumps(user))","{\"name\": \"Bình\", \"tags\": [\"dev\", \"admin\"]}\n{\"name\": \"B\\u00ecnh\", \"tags\": [\"dev\", \"admin\"]}"]]],
      ["Mỗi dòng một JSON","One JSON per line","JSON Lines (`.jsonl`) ghi mỗi dòng một object. Thêm dòng mới không phải sửa cả file, đọc từng dòng nên không tốn bộ nhớ. Log và dữ liệu huấn luyện AI hay dùng kiểu này.","JSON Lines (`.jsonl`) puts one object on each line. Appending never rewrites the file, and reading line by line saves memory. Logs and AI training data often use it.",[["const file = `{\"level\":\"info\",\"ms\":12}\n{\"level\":\"error\",\"ms\":340}`;\n\nfor (const line of file.split(\"\\n\")) {\n  const { level, ms } = JSON.parse(line);\n  console.log(level, ms);\n}","info 12\nerror 340"]]],
      ["Kiểm tra bằng JSON Schema","Validating with JSON Schema","Schema mô tả dữ liệu phải có trường nào, kiểu gì, và bản thân nó cũng là JSON. Editor dựa vào đó để gợi ý khi bạn sửa file cấu hình. API kiểm tra dữ liệu gửi lên cũng dùng nó.","A schema says which fields the data must have and their types, and is itself JSON. Editors use it for suggestions in settings files, and APIs use it to check requests.",[["{\n  \"$schema\": \"https://json-schema.org/draft/2020-12/schema\",\n  \"type\": \"object\",\n  \"required\": [\"name\"],\n  \"properties\": {\n    \"name\": { \"type\": \"string\", \"minLength\": 1 },\n    \"age\": { \"type\": \"integer\", \"minimum\": 0 }\n  }\n}",""]]]
    ]]
  ],
  yaml: [
    ["Viết YAML đúng", "Writing valid YAML", [
      ["Thụt lề và danh sách","Indentation and lists","Mục con thụt vào bằng dấu cách, thường là 2, và cấm dùng tab. Danh sách bắt đầu bằng dấu gạch ngang. Sau dấu hai chấm phải có khoảng trắng.","Children are indented with spaces, usually 2; tabs are not allowed. List items start with a dash. A colon must be followed by a space.",[["name: web          # comment\nports:\n  - 80\n  - 443\nenv:\n  DEBUG: false",""],["{\"name\": \"web\", \"ports\": [80, 443], \"env\": {\"DEBUG\": false}}",""]]],
      ["Bẫy tự đoán kiểu","The type-guessing trap","Giá trị không có ngoặc kép bị đoán kiểu. PyYAML theo bản 1.1 nên `no` thành `False`, `012` thành số bát phân, `22:30` thành số. Phiên bản, mã, giờ phút thì bọc ngoặc kép.","Unquoted values have their type guessed. PyYAML follows version 1.1, so `no` becomes `False`, `012` is read as octal and `22:30` becomes a number. Quote versions, codes and times.",[["import yaml\n\ntext = \"\"\"\ncountry: no\nversion: 3.10\ncode: 012\ntime: 22:30\nsafe: \"no\"\n\"\"\"\nfor key, value in yaml.safe_load(text).items():\n    print(key, repr(value))","country False\nversion 3.1\ncode 10\ntime 1350\nsafe 'no'"]]],
      ["Chuỗi nhiều dòng","Multi-line strings","Dấu `|` giữ nguyên xuống dòng, hợp để viết script. Dấu `>` gộp các dòng thành một câu dài.","`|` keeps line breaks, good for scripts. `>` joins the lines into one long sentence.",[["run: |\n  npm ci\n  npm test\nnote: >\n  one long\n  sentence",""],["{\"run\": \"npm ci\\nnpm test\\n\", \"note\": \"one long sentence\\n\"}",""]]]
    ]],
    ["Dùng YAML", "Using YAML", [
      ["Dùng lại một đoạn","Reusing a section","`&base` đặt tên cho một đoạn, `*base` lấy lại, `<<` trộn vào rồi ghi đè vài trường. `<<` là phần mở rộng, không phải công cụ nào cũng hiểu, nên thử trước khi dùng.","`&base` names a section, `*base` reuses it, and `<<` merges it so you can override fields. `<<` is an extension that not every tool understands, so test it first.",[["base: &base\n  image: node:24\n  retries: 2\ntest:\n  <<: *base\n  retries: 5",""],["{\"base\": {\"image\": \"node:24\", \"retries\": 2},\n \"test\": {\"image\": \"node:24\", \"retries\": 5}}",""]]],
      ["Nhiều tài liệu trong một file","Several documents in one file","Dòng `---` ngăn hai tài liệu. Kubernetes dùng cách này để khai báo nhiều tài nguyên trong một file, và `safe_load_all` đọc lần lượt từng cái.","A `---` line separates two documents. Kubernetes uses this to declare several resources in one file, and `safe_load_all` reads them one by one.",[["import yaml\n\ntext = \"\"\"\nkind: Service\n---\nkind: Deployment\n\"\"\"\nfor doc in yaml.safe_load_all(text):\n    print(doc[\"kind\"])","Service\nDeployment"]]],
      ["Đọc file lạ cho an toàn","Reading untrusted files safely","YAML có tag để tạo object của ngôn ngữ, nên đọc bằng hàm không an toàn có thể chạy code lạ. `safe_load` chỉ nhận kiểu dữ liệu thường và báo lỗi khi gặp tag đó.","YAML tags can create language objects, so an unsafe loader may run foreign code. `safe_load` accepts plain data types only and raises an error on such tags.",[["import yaml\n\ntry:\n    yaml.safe_load(\"!!python/object/apply:os.getcwd []\")\nexcept yaml.YAMLError as error:\n    print(\"blocked:\", type(error).__name__)","blocked: ConstructorError"]]]
    ]]
  ],
  latex: [
    ["Cơ bản", "Basics", [
      ["Tài liệu đầu tiên", "A first document",
        "Phần trước `\\begin{document}` khai báo loại tài liệu và gói cần dùng, phần sau là nội dung. Có tiếng Việt thì compile bằng LuaLaTeX hoặc XeLaTeX với gói `fontspec` là gọn nhất.",
        "Everything before `\\begin{document}` sets the document type and packages; the content comes after. For Vietnamese text, the simplest route is LuaLaTeX or XeLaTeX with the `fontspec` package.",
        [[`\\documentclass[12pt]{article}
\\usepackage{fontspec}   % Unicode fonts, needs LuaLaTeX or XeLaTeX

\\title{Báo cáo thực tập}
\\author{Nguyễn An}

\\begin{document}
\\maketitle
\\tableofcontents

\\section{Giới thiệu}
Chữ \\textbf{đậm} và \\emph{nghiêng}.
\\end{document}`, "", "text"],
        [`latexmk -lualatex report.tex   # runs as many passes as needed
latexmk -c                     # remove temporary files`, "", "sh"]]],
      ["Công thức toán", "Maths",
        "Công thức trong dòng đặt giữa hai dấu `$`. Công thức đứng riêng dùng môi trường `equation` để có số thứ tự. Cú pháp này cũng dùng được ở KaTeX, MathJax trên web và công thức trong Markdown của GitHub.",
        "Inline maths goes between `$` signs. For a numbered formula on its own line, use the `equation` environment. The same syntax works in KaTeX and MathJax on the web, and in GitHub Markdown.",
        [[`The mean is $\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i$.

\\begin{equation}
  \\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}
  \\label{eq:std}
\\end{equation}

Equation~\\ref{eq:std} gives the standard deviation.`, "", "text"]]],
      ["Hình, bảng, trích dẫn", "Figures, tables, citations",
        "Đặt `\\label` ngay sau `\\caption` rồi gọi bằng `\\ref`, số sẽ tự đúng khi bạn thêm bớt hình. Dấu `??` trong PDF nghĩa là cần compile thêm lần nữa hoặc sai tên nhãn. `\\includegraphics` cần gói `graphicx`.",
        "Put `\\label` right after `\\caption` and refer to it with `\\ref`, and numbers stay right as you add or remove figures. `??` in the PDF means you need another pass or the label is misspelt. `\\includegraphics` needs the `graphicx` package.",
        [[`\\begin{figure}[ht]
  \\centering
  \\includegraphics[width=0.8\\linewidth]{loss.pdf}
  \\caption{Training loss}
  \\label{fig:loss}
\\end{figure}

Figure~\\ref{fig:loss} follows the method of~\\cite{vaswani2017}.

\\bibliographystyle{plain}
\\bibliography{refs}   % reads refs.bib`, "", "text"]]]
    ]]
  ],
  neo4j: [
    ["Dùng Neo4j", "Using Neo4j", [
      ["Node và relationship", "Nodes and relationships",
        "Ngoặc tròn là node, mũi tên là relationship. `MERGE` tìm trước, chưa có mới tạo, nên chạy lại không bị trùng.",
        "Round brackets are nodes and arrows are relationships. `MERGE` looks first and creates only if missing, so running it again makes no duplicates.",
        [[`CREATE CONSTRAINT person_id IF NOT EXISTS
FOR (p:Person) REQUIRE p.id IS UNIQUE;

MERGE (an:Person {id: 1}) SET an.name = 'An'
MERGE (binh:Person {id: 2}) SET binh.name = 'Binh'
MERGE (an)-[:FOLLOWS {since: 2026}]->(binh);`, ""]]],
      ["Truy vấn quan hệ", "Querying relationships",
        "Vẽ ra hình dạng cần tìm rồi lấy kết quả. Ví dụ này gợi ý người mà bạn bè của An theo dõi nhưng An chưa theo dõi.",
        "Draw the shape you want, then return the parts you need. This one suggests people followed by those An follows, but not yet by An.",
        [[`MATCH (me:Person {id: $id})-[:FOLLOWS]->()-[:FOLLOWS]->(other)
WHERE other <> me AND NOT (me)-[:FOLLOWS]->(other)
RETURN other.name AS name, count(*) AS mutual
ORDER BY mutual DESC
LIMIT 10;`, ""]]],
      ["Đường đi", "Paths",
        "`{1,4}` nghĩa là đi từ một tới bốn bước. Luôn đặt giới hạn trên, vì số đường tăng rất nhanh theo mỗi bước.",
        "`{1,4}` means one to four steps. Always set an upper limit, since the number of paths grows quickly with each step.",
        [[`MATCH p = SHORTEST 1 (a:Person {id: 1})-[:FOLLOWS]->{1,4}(b:Person {id: 9})
RETURN [n IN nodes(p) | n.name] AS route;`, ""]]]
    ]]
  ],
  clickhouse: [
    ["Dùng ClickHouse", "Using ClickHouse", [
      ["Tạo bảng", "Creating a table",
        "`ORDER BY` quyết định truy vấn nào nhanh. `LowCardinality` nén tốt cho cột có ít giá trị khác nhau. `TTL` tự xóa dữ liệu cũ.",
        "`ORDER BY` decides which queries are fast. `LowCardinality` compresses columns with few distinct values. `TTL` deletes old data for you.",
        [[`CREATE TABLE events (
    ts      DateTime,
    site    LowCardinality(String),
    path    String,
    user_id UInt64,
    ms      UInt32
)
ENGINE = MergeTree
PARTITION BY toYYYYMM(ts)
ORDER BY (site, ts)
TTL ts + INTERVAL 1 YEAR;`, ""]]],
      ["Truy vấn phân tích", "Analytics queries",
        "`uniq` đếm gần đúng nên nhanh, cần chính xác thì dùng `uniqExact`. `quantile` cho biết mức mà phần lớn yêu cầu không vượt qua.",
        "`uniq` counts approximately, which is fast; use `uniqExact` when you need the exact number. `quantile` shows the level most requests stay under.",
        [[`SELECT
    toStartOfHour(ts) AS hour,
    count()           AS views,
    uniq(user_id)     AS visitors,
    quantile(0.95)(ms) AS p95
FROM events
WHERE site = 'shop' AND ts >= now() - INTERVAL 1 DAY
GROUP BY hour
ORDER BY hour;`, ""]]]
    ]]
  ],
  mariadb: [
    ["Dùng MariaDB", "Using MariaDB", [
      ["Tạo database và user", "Database and user",
        "Mỗi ứng dụng nên có user riêng, chỉ có quyền trên database của nó. Đừng để ứng dụng đăng nhập bằng root.",
        "Give each application its own user with rights only on its own database. Never let an app sign in as root.",
        [[`CREATE DATABASE shop CHARACTER SET utf8mb4;
CREATE USER 'shop'@'localhost' IDENTIFIED BY 'change-me';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'shop'@'localhost';`, ""]]],
      ["Bảng lưu lịch sử", "Tables with history",
        "Thêm `WITH SYSTEM VERSIONING` thì mọi bản cũ của dòng được giữ lại, xem được dữ liệu tại một thời điểm trong quá khứ. MySQL không có tính năng này.",
        "With `WITH SYSTEM VERSIONING`, old versions of each row are kept, so you can see the data as it was at a past moment. MySQL doesn't have this.",
        [[`CREATE TABLE prices (
    product_id INT PRIMARY KEY,
    price DECIMAL(10, 2) NOT NULL
) WITH SYSTEM VERSIONING;

SELECT * FROM prices
FOR SYSTEM_TIME AS OF TIMESTAMP '2026-12-01 00:00:00';`, ""]]],
      ["Backup", "Backups",
        "`--single-transaction` giúp dump nhất quán mà không khóa bảng InnoDB. Một bản backup chưa từng restore thử thì chưa thể tin.",
        "`--single-transaction` gives a consistent dump without locking InnoDB tables. A backup you have never restored can't be trusted yet.",
        [[`mariadb-dump --single-transaction shop > shop.sql
mariadb -e "CREATE DATABASE shop_test"
mariadb shop_test < shop.sql`, "", "sh"]]]
    ]]
  ],
  shadcn: [
    ["Dùng shadcn/ui", "Using shadcn/ui", [
      ["Thêm component", "Adding components",
        "`init` chạy một lần cho mỗi dự án. File được ghi vào `components/ui`, mở ra sửa như code của bạn.",
        "Run `init` once per project. Files go into `components/ui`; open and edit them like your own code.",
        [[`npx shadcn@latest init
npx shadcn@latest add button dialog`, "", "sh"]]],
      ["Dùng trong trang", "Using them in a page",
        "`variant` đổi kiểu, `className` thêm class Tailwind. Muốn có kiểu nút mới thì thêm variant ngay trong `button.tsx`.",
        "`variant` switches style and `className` adds Tailwind classes. For a new button style, add a variant in `button.tsx`.",
        [[`import { Button } from "@/components/ui/button";

export function CartActions({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex gap-2">
      <Button type="submit">Checkout</Button>
      <Button variant="outline" onClick={onClear}>Clear cart</Button>
    </div>
  );
}`, ""]]]
    ]]
  ],
  expo: [
    ["Dùng Expo", "Using Expo", [
      ["Tạo và chạy", "Create and run",
        "Quét mã QR bằng app Expo Go để xem trên điện thoại cùng mạng Wi-Fi. Khác mạng thì thêm `--tunnel`.",
        "Scan the QR code with the Expo Go app to see it on a phone on the same Wi-Fi. On another network, add `--tunnel`.",
        [[`npx create-expo-app@latest shop
cd shop
npx expo start
npx expo install expo-camera   # picks the version that fits your SDK`, "", "sh"]]],
      ["Màn hình theo file", "Screens from files",
        "Với Expo Router, mỗi file trong `app` là một màn hình. File này là `app/product/[id].tsx`, mở bằng đường dẫn `/product/42`.",
        "With Expo Router, each file in `app` is a screen. This one is `app/product/[id].tsx`, opened with the path `/product/42`.",
        [[`import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Product() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Product {id}</Text>
      <Link href="/">Back to shop</Link>
    </View>
  );
}`, ""]]],
      ["Build và cập nhật", "Build and update",
        "`build` tạo file cài đặt trên cloud, `submit` gửi lên store, `update` đẩy riêng phần JavaScript tới app đã cài.",
        "`build` makes the installable file in the cloud, `submit` sends it to the store, and `update` pushes only the JavaScript to installed apps.",
        [[`npm install --global eas-cli
eas login
eas build --platform all
eas submit --platform android
eas update --channel production --message "Fix cart total"`, "", "sh"]]]
    ]]
  ],
  aistudio: [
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
  ],
  llamaindex: [
    ["Dùng LlamaIndex", "Using LlamaIndex", [
      ["Hỏi đáp trên thư mục tài liệu","Q&A over a folder","Đọc cả thư mục, tạo index rồi hỏi. Mặc định dùng model của OpenAI nên cần đặt `OPENAI_API_KEY`. In `source_nodes` để biết câu trả lời lấy từ file nào.","Read a folder, build an index, then ask. It uses OpenAI models by default, so set `OPENAI_API_KEY`. Print `source_nodes` to see which files the answer came from.",[["# pip install llama-index\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex\n\ndocuments = SimpleDirectoryReader(\"docs\").load_data()\nindex = VectorStoreIndex.from_documents(documents)\n\nanswer = index.as_query_engine().query(\"How long do I have to return an item?\")\nprint(answer)\nfor source in answer.source_nodes:\n    print(source.node.metadata[\"file_name\"], source.score)",""]]],
      ["Lưu index lại","Saving the index","Tạo index phải gọi model embedding cho mọi đoạn, vừa chậm vừa tốn tiền. Lưu xuống đĩa, lần sau chỉ cần mở lên.","Building an index calls an embedding model for every passage, which is slow and costs money. Save it to disk and just open it next time.",[["from llama_index.core import StorageContext, load_index_from_storage\n\nindex.storage_context.persist(persist_dir=\"storage\")\n\nstorage = StorageContext.from_defaults(persist_dir=\"storage\")\nindex = load_index_from_storage(storage)",""]]],
      ["Chạy hoàn toàn trên máy","Running fully on your machine","Đổi LLM sang Ollama và embedding sang model Hugging Face, tài liệu không ra khỏi máy. Đặt `Settings` trước khi tạo index. Đổi model embedding thì phải tạo lại index.","Switch the LLM to Ollama and embeddings to a Hugging Face model, and documents never leave your machine. Set `Settings` before building the index. Changing the embedding model means rebuilding it.",[["# pip install llama-index-llms-ollama llama-index-embeddings-huggingface\nfrom llama_index.core import Settings\nfrom llama_index.embeddings.huggingface import HuggingFaceEmbedding\nfrom llama_index.llms.ollama import Ollama\n\nSettings.llm = Ollama(model=\"qwen3:8b\", request_timeout=360)\nSettings.embed_model = HuggingFaceEmbedding(model_name=\"BAAI/bge-m3\")",""]]]
    ]]
  ],
  langchain: [
    ["Dùng LangChain", "Using LangChain", [
      ["Gọi model", "Calling a model",
        "Tên model viết dạng `hãng:model`. API key đọc từ biến môi trường, đừng ghi vào code.",
        "Model names use `provider:model`. API keys are read from environment variables, so keep them out of the code.",
        [[`# pip install langchain langchain-anthropic
from langchain.chat_models import init_chat_model

model = init_chat_model("anthropic:claude-sonnet-5-6")
reply = model.invoke("Explain a database index in one sentence.")
print(reply.text)`, ""]]],
      ["Agent có tool", "An agent with a tool",
        "Docstring nói cho model biết khi nào nên dùng tool, nên viết rõ. Hàm chạy trên máy bạn, vì vậy phải tự kiểm tra tham số.",
        "The docstring tells the model when to use the tool, so write it clearly. The function runs on your machine, so check its arguments yourself.",
        [[`from langchain.agents import create_agent

STOCK = {"mouse": 12, "keyboard": 0}

def check_stock(product: str) -> str:
    """Return how many units of a product are in stock."""
    if product not in STOCK:
        return "Unknown product"
    return str(STOCK[product])

agent = create_agent("anthropic:claude-sonnet-5-6", tools=[check_stock])
result = agent.invoke({"messages": [{"role": "user", "content": "Any keyboards left?"}]})
print(result["messages"][-1].text)`, ""]]]
    ]]
  ],
  onnx: [
    ["Dùng ONNX", "Using ONNX", [
      ["Xuất từ PyTorch", "Exporting from PyTorch",
        "Đưa một đầu vào mẫu để PyTorch ghi lại graph. `dynamic_shapes` cho phép batch thay đổi khi chạy. Cần cài thêm `onnx` và `onnxscript`.",
        "Give PyTorch a sample input so it can record the graph. `dynamic_shapes` lets the batch size vary at run time. You also need the `onnx` and `onnxscript` packages.",
        [[`import torch

model = torch.nn.Linear(4, 2).eval()
sample = torch.randn(2, 4)

torch.onnx.export(
    model, (sample,), "model.onnx",
    input_names=["x"], output_names=["y"],
    dynamic_shapes=({0: torch.export.Dim("batch")},),
    dynamo=True,
)`, ""]]],
      ["Chạy bằng ONNX Runtime", "Running it",
        "Máy chạy chỉ cần `onnxruntime` và NumPy. Các provider được thử theo thứ tự bạn ghi, không có CUDA thì dùng CPU.",
        "The target machine only needs `onnxruntime` and NumPy. Providers are tried in the order given, falling back to the CPU without CUDA.",
        [[`import numpy as np
import onnxruntime as ort

wanted = ["CUDAExecutionProvider", "CPUExecutionProvider"]
usable = [p for p in wanted if p in ort.get_available_providers()]
session = ort.InferenceSession("model.onnx", providers=usable)

x = np.random.rand(3, 4).astype(np.float32)
(y,) = session.run(["y"], {"x": x})
print(y.shape)   # (3, 2)`, ""]]]
    ]]
  ],
  pytest: [
    ["Dùng pytest", "Using pytest", [
      ["Test đầu tiên", "A first test",
        "File tên `test_*.py`, hàm tên `test_*`. `parametrize` biến một hàm thành nhiều test, mỗi bộ dữ liệu báo kết quả riêng.",
        "Files are named `test_*.py` and functions `test_*`. `parametrize` turns one function into several tests, each reported separately.",
        [[`import pytest

def total(prices, discount=0):
    if not 0 <= discount <= 1:
        raise ValueError("discount must be between 0 and 1")
    return sum(prices) * (1 - discount)

@pytest.mark.parametrize("prices, discount, expected", [
    ([], 0, 0),
    ([10, 20], 0, 30),
    ([100], 0.25, 75),
])
def test_total(prices, discount, expected):
    assert total(prices, discount) == pytest.approx(expected)

def test_rejects_bad_discount():
    with pytest.raises(ValueError, match="between 0 and 1"):
        total([10], 2)`, ""]]],
      ["Fixture", "Fixtures",
        "Test nhận fixture qua tên tham số. `tmp_path` có sẵn, cho một thư mục tạm riêng cho mỗi test.",
        "A test receives fixtures by parameter name. `tmp_path` is built in and gives each test its own temporary folder.",
        [[`import json
import pytest

@pytest.fixture
def cart_file(tmp_path):
    path = tmp_path / "cart.json"
    path.write_text(json.dumps({"items": ["mouse"]}))
    yield path
    # code here runs after the test, even if it failed

def test_reads_cart(cart_file):
    assert json.loads(cart_file.read_text())["items"] == ["mouse"]`, ""]]],
      ["Chạy chọn lọc", "Running a selection",
        "Khi sửa lỗi, `--lf` chỉ chạy lại những test vừa hỏng nên đỡ phải chờ.",
        "While fixing things, `--lf` reruns only the tests that just failed, which saves waiting.",
        [[`pytest                   # everything
pytest -k discount       # names containing "discount"
pytest --lf              # only the last failures
pytest -x                # stop at the first failure`, "", "sh"]]]
    ]]
  ],
  eslint: [
    ["Dùng ESLint", "Using ESLint", [
      ["Cấu hình", "Configuration",
        "Mỗi mục trong mảng áp dụng cho các file khớp với nó. `ignores` đứng riêng một mục thì bỏ qua cả thư mục.",
        "Each entry in the array applies to the files it matches. An entry with only `ignores` skips whole folders.",
        [[`// eslint.config.js
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { ignores: ["dist/"] },
  {
    files: ["**/*.js"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: { eqeqeq: "error", "prefer-const": "warn" },
  },
]);`, ""]]],
      ["Chạy", "Running it",
        "`--max-warnings 0` khiến CI thất bại cả khi chỉ có cảnh báo, để cảnh báo không dồn lại.",
        "`--max-warnings 0` makes CI fail on warnings too, so they don't pile up.",
        [[`npm install --save-dev eslint @eslint/js globals
npx eslint .
npx eslint . --fix
npx eslint . --max-warnings 0`, "", "sh"]]]
    ]]
  ],
  prettier: [
    ["Dùng Prettier", "Using Prettier", [
      ["Cài và chạy", "Install and run",
        "`--write` sửa file, `--check` chỉ báo file nào chưa đúng nên hợp với CI.",
        "`--write` changes files; `--check` only reports which ones are off, which suits CI.",
        [[`npm install --save-dev --save-exact prettier
npx prettier . --write
npx prettier . --check`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "Để file `.prettierrc` ở gốc dự án, editor và CI sẽ dùng chung. Chỉ ghi những gì khác mặc định.",
        "Put `.prettierrc` in the project root so the editor and CI share it. List only what differs from the defaults.",
        [[`{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    { "files": "*.md", "options": { "proseWrap": "preserve" } }
  ]
}`, ""]]]
    ]]
  ],
  helm: [
    ["Dùng Helm", "Using Helm", [
      ["Cài một chart", "Installing a chart",
        "`upgrade --install` chạy được cả lần đầu lẫn các lần sau, nên hợp với script và CI.",
        "`upgrade --install` works the first time and every time after, so it suits scripts and CI.",
        [[`helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm upgrade --install monitoring prometheus-community/kube-prometheus-stack \\
  --namespace monitoring --create-namespace -f values.yaml

helm history monitoring -n monitoring
helm rollback monitoring 1 -n monitoring`, "", "sh"]]],
      ["Viết chart", "Writing a chart",
        "`helm create shop` tạo sẵn khung. Chỗ trong ngoặc nhọn lấy giá trị từ `values.yaml`, `quote` giúp chuỗi không bị YAML hiểu nhầm.",
        "`helm create shop` makes a starting layout. Values in braces come from `values.yaml`, and `quote` stops YAML misreading strings.",
        [[`# templates/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}-web
spec:
  replicas: {{ .Values.replicas }}
  selector:
    matchLabels: { app: {{ .Release.Name }} }
  template:
    metadata:
      labels: { app: {{ .Release.Name }} }
    spec:
      containers:
        - name: web
          image: "{{ .Values.image }}:{{ .Values.tag }}"
          env:
            - name: LOG_LEVEL
              value: {{ .Values.logLevel | quote }}`, ""]]]
    ]]
  ],
  opentelemetry: [
    ["Dùng OpenTelemetry", "Using OpenTelemetry", [
      ["Không cần sửa code", "Without changing code",
        "Công cụ này tự gắn vào các thư viện đã cài như Flask, Django, requests. In ra màn hình trước để xem dữ liệu có gì.",
        "This tool hooks into installed libraries such as Flask, Django and requests. Print to the screen first to see what the data looks like.",
        [[`pip install opentelemetry-distro opentelemetry-exporter-otlp
opentelemetry-bootstrap -a install

opentelemetry-instrument \\
  --service_name shop \\
  --traces_exporter console \\
  --metrics_exporter none \\
  python app.py`, "", "sh"]]],
      ["Tự tạo span", "Your own spans",
        "Bọc đoạn quan trọng trong một span và gắn vài thông tin để tìm lại. Span lồng nhau tự thành quan hệ cha con.",
        "Wrap an important section in a span and attach a few details so you can find it later. Nested spans become parent and child.",
        [[`from opentelemetry import trace

tracer = trace.get_tracer("shop.checkout")

def checkout(order_id: int, items: list[str]) -> None:
    with tracer.start_as_current_span("checkout") as span:
        span.set_attribute("order.id", order_id)
        span.set_attribute("order.items", len(items))
        with tracer.start_as_current_span("charge-card"):
            ...  # call the payment service`, ""]]]
    ]]
  ],
  solidity: [
    ["Cơ bản", "Basics", [
      ["Hợp đồng đầu tiên", "A first contract",
        "Solidity viết smart contract chạy trên EVM: Ethereum và các chuỗi tương thích như Base, Arbitrum, Polygon. Contract đã triển khai thì không sửa được, và mỗi lệnh ghi đều tốn phí gas. Cách học nhanh nhất là Remix, chạy ngay trên trình duyệt.",
        "Solidity writes smart contracts for the EVM: Ethereum and compatible chains such as Base, Arbitrum and Polygon. A deployed contract can't be edited, and every write costs gas. The quickest way to learn is Remix, which runs in the browser.",
        [[`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;

    function increment() external {
        count += 1;
    }
}`, ""]]],
      ["Kiểu dữ liệu", "Data types",
        "Không có số thực: tiền tính bằng đơn vị nhỏ nhất, `1 ether` là `10^18` wei. Biến chưa gán có giá trị 0. Từ bản 0.8, tràn số tự làm giao dịch thất bại.",
        "There are no floating-point numbers: money is counted in the smallest unit, and `1 ether` is `10^18` wei. Unassigned variables are 0. Since 0.8, overflow makes the transaction fail.",
        [[`contract Types {
    uint256 public total = 100;       // 0 to 2^256 - 1
    int256 public delta = -5;
    bool public open = true;
    address public owner = msg.sender;
    bytes32 public id = keccak256("order-1");
    string public name = "Shop";

    uint256 public constant FEE = 0.01 ether;
    uint256 public immutable startedAt = block.timestamp;

    enum Status { Pending, Paid, Shipped }
    Status public status = Status.Paid;
}`, ""]]],
      ["Struct, mapping, mảng", "Structs, mappings, arrays",
        "`mapping` tra theo khóa, không duyệt được và không biết có bao nhiêu khóa. Tránh lặp qua mảng dài không giới hạn vì có thể hết gas và kẹt vĩnh viễn.",
        "A `mapping` looks up by key, but can't be iterated or counted. Avoid looping over an unbounded array, since it may run out of gas and get stuck forever.",
        [[`contract Orders {
    struct Order {
        address buyer;
        uint96 amount;
        bool paid;
    }

    Order[] public orders;
    mapping(address => uint256) public spent;
    mapping(address => mapping(address => bool)) public trusted;

    function add(uint96 amount) external returns (uint256 id) {
        id = orders.length;
        orders.push(Order({buyer: msg.sender, amount: amount, paid: false}));
        spent[msg.sender] += amount;
    }
}`, ""]]],
      ["storage, memory, calldata", "storage, memory, calldata",
        "`storage` nằm trên blockchain, ghi rất đắt. `memory` là bộ nhớ tạm trong lúc gọi. `calldata` là tham số chỉ đọc, rẻ nhất cho hàm `external`.",
        "`storage` lives on the blockchain and is very expensive to write. `memory` is temporary for the call. `calldata` is read-only input and the cheapest for `external` functions.",
        [[`contract Locations {
    uint256[] private items;

    function sum(uint256[] calldata input) external pure returns (uint256 total) {
        for (uint256 i = 0; i < input.length; i++) total += input[i];
    }

    function firstToZero() external {
        uint256[] storage ref = items;    // points at the real data
        ref[0] = 0;
    }

    function copyFirst() external view returns (uint256) {
        uint256[] memory copy = items;    // full copy, changes are lost
        copy[0] = 0;
        return items[0];
    }
}`, ""]]]
    ]],
    ["Hàm và quyền", "Functions and permissions", [
      ["Hàm và visibility", "Functions and visibility",
        "`external` gọi từ ngoài, `public` cả hai, `internal` cho contract con, `private` chỉ trong contract. `view` chỉ đọc, `pure` không đụng tới state. `private` không giấu được dữ liệu: ai cũng đọc được storage trên chuỗi.",
        "`external` is called from outside, `public` from both, `internal` includes derived contracts and `private` only this one. `view` only reads and `pure` touches no state. `private` hides nothing: anyone can read storage on the chain.",
        [[`contract Pricing {
    uint256 private base = 100;

    function price(uint256 qty) public view returns (uint256) {
        return _discount(base * qty, qty);
    }

    function _discount(uint256 total, uint256 qty) internal pure returns (uint256) {
        return qty >= 10 ? (total * 90) / 100 : total;   // multiply before dividing
    }
}`, ""]]],
      ["Kiểm tra và báo lỗi", "Checks and errors",
        "`require` và `revert` hủy toàn bộ giao dịch, trả lại mọi thay đổi. Lỗi tự định nghĩa rẻ gas hơn chuỗi thông báo. `modifier` dùng lại điều kiện cho nhiều hàm.",
        "`require` and `revert` cancel the whole transaction and undo every change. Custom errors use less gas than text messages. A `modifier` reuses a condition across functions.",
        [[`contract Vault {
    error NotOwner(address caller);
    error TooMuch(uint256 asked, uint256 available);

    address public immutable owner = msg.sender;
    uint256 public limit = 10 ether;

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner(msg.sender);
        _;
    }

    function setLimit(uint256 value) external onlyOwner {
        require(value > 0, "limit is zero");
        if (value > 100 ether) revert TooMuch(value, 100 ether);
        limit = value;
    }
}`, ""]]],
      ["Event", "Events",
        "Event ghi log để ứng dụng bên ngoài theo dõi, rẻ hơn storage nhiều nhưng contract không đọc lại được. Tham số `indexed` lọc được khi tìm, tối đa ba.",
        "Events write logs for outside applications to follow. They cost far less than storage, but contracts can't read them back. `indexed` parameters can be filtered, up to three.",
        [[`contract Shop {
    event Purchased(address indexed buyer, uint256 indexed itemId, uint256 price);

    function buy(uint256 itemId) external payable {
        emit Purchased(msg.sender, itemId, msg.value);
    }
}`, ""]]],
      ["Kế thừa và interface", "Inheritance and interfaces",
        "Kế thừa bằng `is`, hàm muốn ghi đè được phải có `virtual`. Interface dùng để gọi contract khác. Đừng tự viết token hay phân quyền từ đầu, hãy kế thừa OpenZeppelin đã được kiểm tra kỹ.",
        "Inherit with `is`; only `virtual` functions can be overridden. Interfaces are used to call other contracts. Don't write tokens or access control from scratch; inherit from the well-reviewed OpenZeppelin.",
        [[`import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract Points is ERC20, Ownable {
    constructor() ERC20("Points", "PTS") Ownable(msg.sender) {
        _mint(msg.sender, 1_000 * 10 ** decimals());
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}

interface IPrice {
    function latest() external view returns (uint256);
}`, ""]]]
    ]],
    ["Tiền và bảo mật", "Money and security", [
      ["Nhận và gửi ETH", "Receiving and sending ETH",
        "Hàm nhận tiền phải có `payable`, số tiền nằm trong `msg.value`. Gửi bằng `call` và luôn kiểm tra kết quả. Nên để người dùng tự rút thay vì tự động gửi cho nhiều người.",
        "Functions that take money must be `payable`, with the amount in `msg.value`. Send with `call` and always check the result. Let users withdraw for themselves instead of pushing payments to many people.",
        [[`contract Bank {
    mapping(address => uint256) public balances;

    receive() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "not enough");
        balances[msg.sender] -= amount;                      // update first
        (bool ok, ) = msg.sender.call{value: amount}("");    // then send
        require(ok, "send failed");
    }
}`, ""]]],
      ["Reentrancy", "Reentrancy",
        "Khi bạn gửi tiền cho một contract, nó có thể gọi ngược lại hàm của bạn trước khi hàm chạy xong. Nếu số dư chưa trừ, nó rút được nhiều lần. Thứ tự đúng: kiểm tra, cập nhật state, rồi mới gọi ra ngoài; thêm `ReentrancyGuard` cho chắc.",
        "When you send money to a contract, it can call back into your function before it finishes. If the balance hasn't been reduced yet, it withdraws repeatedly. The right order is check, update state, then call out; add `ReentrancyGuard` for safety.",
        [[`// WRONG: sends before updating the balance
function withdrawAll() external {
    uint256 amount = balances[msg.sender];
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok);
    balances[msg.sender] = 0;
}

// RIGHT
function withdrawAllSafe() external nonReentrant {
    uint256 amount = balances[msg.sender];
    balances[msg.sender] = 0;
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok, "send failed");
}`, ""]]],
      ["Lỗi bảo mật hay gặp", "Common security mistakes",
        "Contract giữ tiền thật nên phải được kiểm tra độc lập trước khi chạy. Các lỗi thường gặp: quên phân quyền, dùng `tx.origin` để xác thực, lấy số ngẫu nhiên từ dữ liệu block, tin vào giá từ một sàn duy nhất.",
        "Contracts hold real money, so get an independent audit before launch. Common mistakes are missing access control, authenticating with `tx.origin`, taking randomness from block data and trusting the price from a single exchange.",
        [[`// WRONG: a malicious contract in the middle passes this check
require(tx.origin == owner);

// RIGHT
require(msg.sender == owner);

// WRONG: block producers can influence this
uint256 winner = uint256(keccak256(abi.encode(block.timestamp))) % players.length;

// RIGHT: use a verifiable random function such as Chainlink VRF`, ""]]]
    ]],
    ["Công cụ", "Tools", [
      ["Test với Foundry", "Testing with Foundry",
        "Foundry viết test bằng chính Solidity và chạy rất nhanh. Hàm test có tham số sẽ được thử với nhiều giá trị ngẫu nhiên. Hardhat là lựa chọn nếu muốn viết test bằng TypeScript.",
        "Foundry writes tests in Solidity itself and runs fast. A test function with parameters is tried with many random values. Hardhat is the choice if you prefer tests in TypeScript.",
        [[`import {Test} from "forge-std/Test.sol";
import {Bank} from "../src/Bank.sol";

contract BankTest is Test {
    Bank bank = new Bank();
    address user = makeAddr("user");

    function testFuzz_DepositThenWithdraw(uint96 amount) public {
        vm.deal(user, amount);
        vm.startPrank(user);
        (bool ok, ) = address(bank).call{value: amount}("");
        assertTrue(ok);
        bank.withdraw(amount);
        assertEq(user.balance, amount);
    }

    function test_RevertWhen_NotEnough() public {
        vm.expectRevert("not enough");
        bank.withdraw(1);
    }
}`, ""],
        [`forge init shop
forge test -vvv
anvil                    # local test chain`, "", "sh"]]],
      ["Gọi từ web", "Calling from the web",
        "Giao diện web nói chuyện với contract qua địa chỉ và ABI. Thư viện hay dùng là viem và ethers. Đọc thì miễn phí, ghi thì người dùng phải ký bằng ví. Thử trên testnet như Sepolia trước.",
        "A web page talks to a contract through its address and ABI. The common libraries are viem and ethers. Reads are free, while writes must be signed in the user's wallet. Try a testnet such as Sepolia first.",
        [[`import { createPublicClient, createWalletClient, custom, http, parseEther } from "viem";
import { sepolia } from "viem/chains";

const reader = createPublicClient({ chain: sepolia, transport: http() });
const balance = await reader.readContract({
  address, abi, functionName: "balances", args: [user],
});

const wallet = createWalletClient({ chain: sepolia, transport: custom(window.ethereum) });
const [account] = await wallet.requestAddresses();
const hash = await wallet.writeContract({
  address, abi, functionName: "withdraw", args: [parseEther("0.1")], account,
});
await reader.waitForTransactionReceipt({ hash });`, ""]]]
    ]]
  ],
  numpy: [
    ["Mảng", "Arrays", [
      ["Vì sao dùng NumPy", "Why NumPy",
        "`ndarray` lưu các số cùng kiểu nằm liền nhau trong bộ nhớ, phép toán chạy bằng code C nên nhanh hơn vòng lặp Python hàng chục lần. pandas, scikit-learn, OpenCV đều dùng mảng NumPy, còn tensor của PyTorch chuyển qua lại được.",
        "An `ndarray` stores numbers of one type side by side in memory, and operations run in C, tens of times faster than Python loops. pandas, scikit-learn and OpenCV all use NumPy arrays, and PyTorch tensors convert to and from them.",
        [[`import numpy as np

prices = np.array([10, 20, 30])
print(prices * 1.1)
print(prices + prices, prices > 15)`, `[11. 22. 33.]
[20 40 60] [False  True  True]`]]],
      ["Tạo mảng", "Creating arrays",
        "`arange` tạo dãy theo bước, `linspace` tạo số điểm cho trước. Số ngẫu nhiên nên lấy từ `default_rng` có seed để chạy lại ra cùng kết quả.",
        "`arange` makes a sequence by step and `linspace` a given number of points. Take random numbers from a seeded `default_rng` so reruns give the same result.",
        [[`import numpy as np

print(np.zeros((2, 3)))
print(np.arange(0, 10, 3), np.linspace(0, 1, 5))
print(np.eye(2, dtype=int))
rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5), rng.normal(size=2).round(2))`, `[[0. 0. 0.]
 [0. 0. 0.]]
[0 3 6 9] [0.   0.25 0.5  0.75 1.  ]
[[1 0]
 [0 1]]
[1 5 4 3 3] [ 0.94 -1.95]`]]],
      ["shape và dtype", "shape and dtype",
        "`shape` là kích thước từng chiều, `dtype` là kiểu số. Mảng số nguyên nhỏ như `uint8` (ảnh) tràn số trong im lặng, nên đổi kiểu trước khi cộng.",
        "`shape` is the size of each dimension and `dtype` the number type. Small integer arrays such as `uint8` images overflow silently, so convert before adding.",
        [[`import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.shape, a.ndim, a.size, a.dtype)
pixels = np.array([250, 10], dtype=np.uint8)
print(pixels + pixels, pixels.astype(int) + pixels)
print(a.astype(np.float32).nbytes)`, `(2, 3) 2 6 int64
[244  20] [500  20]
24`]]]
    ]],
    ["Lấy và biến đổi dữ liệu", "Selecting and reshaping", [
      ["Chỉ số và slice", "Indexing and slicing",
        "Viết `a[hàng, cột]`. Slice là view, sửa slice là sửa mảng gốc; cần bản riêng thì gọi `copy()`.",
        "Write `a[row, column]`. A slice is a view, so changing it changes the original; call `copy()` for a separate array.",
        [[`import numpy as np

a = np.arange(12).reshape(3, 4)
print(a[1, 2], a[-1], a[:, 0])
print(a[:2, 1:3])
view = a[0]
view[0] = 99
print(a[0, 0], a[0].copy() is a)`, `6 [ 8  9 10 11] [0 4 8]
[[1 2]
 [5 6]]
99 False`]]],
      ["Lọc bằng điều kiện", "Boolean masks",
        "Mảng `True/False` chọn ra phần tử thỏa điều kiện. Ghép điều kiện bằng `&`, `|` và phải có ngoặc. `np.where` chọn một trong hai giá trị.",
        "An array of `True/False` picks matching elements. Combine conditions with `&` and `|`, in parentheses. `np.where` chooses between two values.",
        [[`import numpy as np

t = np.array([18, 25, 31, 22])
print(t[t > 20], t[(t > 20) & (t < 30)])
print(np.where(t > 24, "hot", "ok"))
t[t > 30] = 30
print(t, np.argmax(t), np.argsort(t))`, `[25 31 22] [25 22]
['ok' 'hot' 'hot' 'ok']
[18 25 30 22] 2 [0 3 1 2]`]]],
      ["Đổi hình dạng, ghép mảng", "Reshaping and joining",
        "`reshape` không chép dữ liệu, `-1` để NumPy tự tính chiều đó. `T` chuyển vị. `concatenate` nối theo chiều có sẵn, `stack` tạo chiều mới.",
        "`reshape` doesn't copy, and `-1` lets NumPy work out that dimension. `T` transposes. `concatenate` joins along an existing axis and `stack` creates a new one.",
        [[`import numpy as np

a = np.arange(6)
m = a.reshape(2, -1)
print(m.T.shape, m.ravel())
print(np.concatenate([m, m], axis=0).shape, np.stack([m, m]).shape)
print(a[:, None].shape)`, `(3, 2) [0 1 2 3 4 5]
(4, 3) (2, 2, 3)
(6, 1)`]]]
    ]],
    ["Tính toán", "Computing", [
      ["Gộp theo trục", "Aggregating along axes",
        "`axis=0` gộp theo hàng, cho một kết quả mỗi cột. `axis=1` cho một kết quả mỗi hàng. `keepdims=True` giữ số chiều để tính tiếp.",
        "`axis=0` collapses the rows, giving one result per column. `axis=1` gives one per row. `keepdims=True` keeps the dimensions for later steps.",
        [[`import numpy as np

s = np.array([[7, 8, 9], [4, 6, 5]])
print(s.sum(), s.mean(axis=0), s.max(axis=1))
print((s - s.mean(axis=1, keepdims=True)).round(1))
print(np.cumsum(s[0]), np.percentile(s, 50))`, `39 [5.5 7.  7. ] [9 6]
[[-1.  0.  1.]
 [-1.  1.  0.]]
[ 7 15 24] 6.5`]]],
      ["Broadcasting", "Broadcasting",
        "Hai mảng khác hình dạng vẫn tính được với nhau nếu so từ chiều cuối, mỗi cặp chiều bằng nhau hoặc một bên bằng 1. Đây là nguồn lỗi hay gặp: kết quả ra sai hình dạng mà không báo lỗi.",
        "Arrays of different shapes work together if, compared from the last dimension, each pair is equal or one of them is 1. It is a common source of bugs: a wrongly shaped result with no error.",
        [[`import numpy as np

x = np.array([[1, 2, 3], [4, 5, 6]], dtype=float)
print((x - x.mean(axis=0)) / x.std(axis=0))

row, col = np.arange(3), np.arange(3)[:, None]
print((row + col).shape)
try:
    x + np.arange(2)
except ValueError as e:
    print(e)`, `[[-1. -1. -1.]
 [ 1.  1.  1.]]
(3, 3)
operands could not be broadcast together with shapes (2,3) (2,)`]]],
      ["Đại số tuyến tính", "Linear algebra",
        "`@` là nhân ma trận, `*` là nhân từng phần tử. Giải hệ phương trình bằng `solve`, đừng tính ma trận nghịch đảo vì chậm và kém chính xác hơn.",
        "`@` is matrix multiplication and `*` is element by element. Solve equations with `solve` instead of inverting the matrix, which is slower and less accurate.",
        [[`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([3.0, 5.0])
x = np.linalg.solve(A, b)
print(x, A @ x, np.allclose(A @ x, b))
print(np.linalg.norm([3, 4]), np.linalg.det(A).round(2))`, `[0.8 1.4] [3. 5.] True
5.0 5.0`]]],
      ["Ví dụ: hồi quy tuyến tính", "Example: linear regression",
        "Gradient descent viết bằng NumPy: đoán, tính sai số, chỉnh tham số ngược hướng gradient. PyTorch làm đúng việc này nhưng tự tính gradient.",
        "Gradient descent in NumPy: predict, measure the error, move the parameters against the gradient. PyTorch does the same but computes gradients for you.",
        [[`import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 1, 200)
y = 3 * x + 2 + rng.normal(0, 0.05, 200)

w = b = 0.0
for _ in range(2000):
    error = w * x + b - y
    w -= 0.1 * 2 * (error * x).mean()
    b -= 0.1 * 2 * error.mean()
print(round(w, 1), round(b, 1))`, `3.0 2.0`]]],
      ["Lưu và đọc", "Saving and loading",
        "`.npy` lưu một mảng, `.npz` lưu nhiều mảng. Giữ `allow_pickle=False` (mặc định) khi mở file từ nguồn lạ. Mảng lớn hơn RAM thì mở bằng `mmap_mode`.",
        "`.npy` stores one array and `.npz` several. Keep `allow_pickle=False`, the default, for files from unknown sources. For arrays larger than RAM use `mmap_mode`.",
        [[`import numpy as np, tempfile, os

path = os.path.join(tempfile.mkdtemp(), "data.npz")
np.savez_compressed(path, x=np.arange(3), y=np.eye(2))
data = np.load(path)
print(data.files, data["x"])`, `['x', 'y'] [0 1 2]`]]]
    ]]
  ],
  matplotlib: [
    ["Dùng Matplotlib", "Using Matplotlib", [
      ["Biểu đồ đầu tiên","A first chart","`fig` là cả hình, `ax` là khung biểu đồ. Đặt tiêu đề, tên trục, chú thích rồi lưu. Trong file .py thì gọi thêm `plt.show()` để mở cửa sổ xem.","`fig` is the whole figure and `ax` the chart area. Add a title, axis labels and a legend, then save. In a .py file, call `plt.show()` to open a window.",[["import matplotlib.pyplot as plt\n\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\"]\nsales = [120, 150, 90, 180]\n\nfig, ax = plt.subplots(figsize=(6, 4), layout=\"constrained\")\nax.plot(months, sales, marker=\"o\", label=\"Shop A\")\nax.set(title=\"Sales\", xlabel=\"Month\", ylabel=\"Orders\")\nax.legend()\nfig.savefig(\"sales.png\", dpi=200)",""]]],
      ["Nhiều biểu đồ trong một hình","Several charts in one figure","`subplots(1, 2)` tạo một hàng hai khung. Histogram cho thấy dữ liệu phân bố ra sao, scatter cho thấy hai đại lượng có liên quan không.","`subplots(1, 2)` makes one row of two charts. A histogram shows how data is spread, and a scatter plot whether two quantities are related.",[["import matplotlib.pyplot as plt\nimport numpy as np\n\nrng = np.random.default_rng(0)\ndata = rng.normal(size=500)\n\nfig, (left, right) = plt.subplots(1, 2, figsize=(8, 3), layout=\"constrained\")\nleft.hist(data, bins=30)\nright.scatter(data[:-1], data[1:], s=8, alpha=0.5)\nfig.savefig(\"two.svg\")",""]]]
    ]]
  ],
  seaborn: [
    ["Dùng Seaborn", "Using Seaborn", [
      ["Biểu đồ đầu tiên","A first chart","Seaborn nhận thẳng bảng pandas, chỉ cần nói cột nào là x, cột nào là y. Nó trả về một `ax` của Matplotlib, nên vẫn chỉnh tiếp được bằng lệnh Matplotlib. Biểu đồ hộp cho thấy trung vị và khoảng dữ liệu của từng ngày.","Seaborn takes a pandas table directly: just say which column is x and which is y. It returns a Matplotlib `ax`, so you can keep adjusting it with Matplotlib. A box plot shows the median and spread for each day.",[["import pandas as pd\nimport seaborn as sns\n\norders = pd.DataFrame({\n    \"day\": [\"Sat\", \"Sat\", \"Sun\", \"Sun\", \"Sun\"],\n    \"total\": [20, 35, 18, 40, 27],\n})\n\nsns.set_theme()\nax = sns.boxplot(data=orders, x=\"day\", y=\"total\")\nax.set_title(\"Order total by day\")\nax.figure.savefig(\"orders.png\")",""]]],
      ["Chia màu và chia khung theo cột","Splitting colours and panels by column","`hue` tô màu theo một cột, `col` tách mỗi giá trị thành một khung. `lmplot` vẽ thêm đường xu hướng, vùng mờ quanh đường là khoảng tin cậy: càng ít điểm càng rộng.","`hue` colours by a column and `col` gives each value its own panel. `lmplot` adds a trend line; the shaded area is its confidence interval, wider when there are few points.",[["import pandas as pd\nimport seaborn as sns\n\norders = pd.DataFrame({\n    \"hour\": [8, 9, 12, 13, 18, 19, 8, 12, 18, 19],\n    \"total\": [20, 24, 45, 50, 62, 70, 30, 38, 55, 52],\n    \"day\": [\"Sat\"] * 6 + [\"Sun\"] * 4,\n})\n\nax = sns.scatterplot(data=orders, x=\"hour\", y=\"total\", hue=\"day\")\nax.figure.savefig(\"scatter.png\")\n\ngrid = sns.lmplot(data=orders, x=\"hour\", y=\"total\", col=\"day\", height=3)\ngrid.savefig(\"lines.png\")",""]]],
      ["Bản đồ nhiệt cho tương quan","A heatmap of correlations","`corr` tính hai cột tăng giảm cùng nhau tới đâu: gần 1 là cùng chiều, gần -1 là ngược chiều. Tương quan không có nghĩa cái này gây ra cái kia.","`corr` measures how two columns move together: near 1 means the same direction, near -1 the opposite. Correlation doesn't mean one causes the other.",[["import pandas as pd\nimport seaborn as sns\n\nshops = pd.DataFrame({\n    \"ads\": [1, 2, 3, 4, 5],\n    \"visits\": [10, 19, 32, 41, 48],\n    \"returns\": [9, 7, 6, 3, 2],\n})\n\ntable = shops.corr().round(2)\nprint(table)\n\nax = sns.heatmap(table, annot=True, cmap=\"vlag\", vmin=-1, vmax=1)\nax.figure.savefig(\"corr.png\")","          ads  visits  returns\nads      1.00    1.00    -0.99\nvisits   1.00    1.00    -0.98\nreturns -0.99   -0.98     1.00"]]]
    ]]
  ],
  scipy: [
    ["Dùng SciPy", "Using SciPy", [
      ["Tìm điểm nhỏ nhất và nghiệm","Finding minimums and roots","`minimize_scalar` tìm x làm hàm nhỏ nhất. `brentq` tìm nghiệm trong một khoảng, với điều kiện hàm đổi dấu ở hai đầu.","`minimize_scalar` finds the x that makes a function smallest. `brentq` finds a root inside an interval, provided the function changes sign between its ends.",[["from scipy.optimize import brentq, minimize_scalar\n\ndef cost(x):\n    return (x - 3) ** 2 + 5\n\nresult = minimize_scalar(cost)\nprint(round(result.x, 3), round(result.fun, 3))\n\nroot = brentq(lambda x: x ** 2 - 2, 0, 2)\nprint(round(root, 6))","3.0 5.0\n1.414214"]]],
      ["Hai nhóm số liệu có khác nhau thật không","Do two groups really differ","Kiểm định t so hai nhóm. `pvalue` nhỏ nghĩa là khó mà chênh lệch như vậy chỉ do ngẫu nhiên. Nó không cho biết chênh lệch đó có đáng kể trong thực tế không.","A t-test compares two groups. A small `pvalue` means such a gap would rarely arise by chance alone. It doesn't say whether the gap matters in practice.",[["from scipy import stats\n\nold = [12.1, 11.8, 12.5, 12.0, 12.3]\nnew = [11.2, 11.5, 11.0, 11.6, 11.3]\n\nresult = stats.ttest_ind(old, new, equal_var=False)\nprint(round(result.pvalue, 5))","0.00099"]]],
      ["Tích phân và phương trình vi phân","Integrals and differential equations","`quad` tính diện tích dưới đường cong. `solve_ivp` mô phỏng thứ thay đổi theo thời gian, ở đây là ly cà phê 90 độ nguội dần trong phòng 25 độ.","`quad` computes the area under a curve. `solve_ivp` simulates change over time, here a 90-degree coffee cooling in a 25-degree room.",[["import numpy as np\nfrom scipy.integrate import quad, solve_ivp\n\narea, error = quad(np.sin, 0, np.pi)\nprint(round(area, 6))\n\ncooling = solve_ivp(lambda t, temp: -0.1 * (temp - 25), (0, 30), [90], t_eval=[0, 10, 30])\nprint(cooling.y[0].round(1))","2.0\n[90.  48.9 28.2]"]]]
    ]]
  ],
  pandas: [
    ["Bảng dữ liệu", "Tables", [
      ["Series và DataFrame", "Series and DataFrame",
        "`DataFrame` là bảng, mỗi cột là một `Series` có kiểu riêng, mỗi hàng có nhãn index. `head`, `info`, `describe` là ba lệnh đầu tiên khi mở dữ liệu mới.",
        "A `DataFrame` is a table, each column is a `Series` with its own type, and rows carry an index label. `head`, `info` and `describe` are the first three commands on new data.",
        [[`import pandas as pd

df = pd.DataFrame({
    "city": ["Hue", "Hanoi", "Hue", "Hanoi"],
    "month": [1, 1, 2, 2],
    "sales": [10, 25, 14, 31],
})
print(df.head(2))
print(df.shape, df.dtypes.to_dict())
print(df["sales"].describe()[["mean", "min", "max"]])`, `    city  month  sales
0    Hue      1     10
1  Hanoi      1     25
(4, 3) {'city': <StringDtype(storage='python', na_value=nan)>, 'month': dtype('int64'), 'sales': dtype('int64')}
mean    20.0
min     10.0
max     31.0
Name: sales, dtype: float64`]]],
      ["Đọc và ghi", "Reading and writing",
        "`read_csv` tự đoán kiểu; mã số có số 0 ở đầu phải khai `dtype=str` kẻo mất số 0. Parquet nhỏ hơn, nhanh hơn CSV và giữ nguyên kiểu, nhưng cần cài thêm `pyarrow`.",
        "`read_csv` guesses types; codes with leading zeros need `dtype=str` or the zeros vanish. Parquet is smaller and faster than CSV and keeps types, but needs `pyarrow`.",
        [[`import io
import pandas as pd

text = "code,date,amount\\n007,2026-01-05,12.5\\n012,2026-01-06,8\\n"
df = pd.read_csv(io.StringIO(text), dtype={"code": str}, parse_dates=["date"])
print(df)
print(df["date"].dt.day_name().tolist())
print(df.to_csv(index=False).splitlines()[1])`, `  code       date  amount
0  007 2026-01-05    12.5
1  012 2026-01-06     8.0
['Monday', 'Tuesday']
007,2026-01-05,12.5`]]],
      ["Chọn hàng và cột", "Selecting rows and columns",
        "`loc` theo nhãn hoặc điều kiện, `iloc` theo vị trí. Ghép điều kiện bằng `&`, `|` kèm ngoặc. Từ pandas 3, gán kiểu `df[\"a\"][mask] = x` không còn sửa bảng gốc, phải dùng một lệnh `loc`.",
        "`loc` selects by label or condition and `iloc` by position. Combine conditions with `&` and `|` in parentheses. Since pandas 3, chained `df[\"a\"][mask] = x` no longer changes the original; use a single `loc`.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "Binh", "Chi"], "age": [20, 35, 28]})
print(df.loc[df["age"] > 25, ["name"]])
print(df.iloc[0]["name"], df.query("20 < age < 30")["name"].tolist())
df.loc[df["name"] == "An", "age"] = 21
print(df["age"].tolist())`, `   name
1  Binh
2   Chi
An ['Chi']
[21, 35, 28]`]]]
    ]],
    ["Làm sạch và biến đổi", "Cleaning and transforming", [
      ["Cột mới", "New columns",
        "Tính trên cả cột thay vì lặp từng hàng. `assign` trả về bảng mới nên nối chuỗi được. `apply` theo hàng rất chậm, chỉ dùng khi không còn cách nào.",
        "Compute on whole columns rather than looping over rows. `assign` returns a new table and chains well. Row-wise `apply` is very slow; use it only as a last resort.",
        [[`import pandas as pd

df = pd.DataFrame({"item": ["pen", "desk"], "price": [2.0, 90.0], "qty": [10, 1]})
out = (
    df.assign(total=lambda d: d["price"] * d["qty"])
      .assign(size=lambda d: d["total"].where(d["total"] > 50, 0))
      .sort_values("total", ascending=False)
      .rename(columns={"qty": "quantity"})
)
print(out)
print(pd.cut(df["price"], [0, 10, 100], labels=["low", "high"]).tolist())`, `   item  price  quantity  total  size
1  desk   90.0         1   90.0  90.0
0   pen    2.0        10   20.0   0.0
['low', 'high']`]]],
      ["Dữ liệu thiếu và trùng", "Missing and duplicate data",
        "Đếm chỗ thiếu trước rồi mới quyết định bỏ hay điền. Giá trị thiếu là `NaN`, không so sánh được bằng `==` mà phải dùng `isna`.",
        "Count what is missing before deciding to drop or fill. A missing value is `NaN`, which can't be compared with `==`; use `isna`.",
        [[`import pandas as pd

df = pd.DataFrame({"name": ["An", "An", "Chi"], "age": [20, 20, None], "city": ["Hue", "Hue", None]})
print(df.isna().sum().to_dict(), df.duplicated().sum())
clean = df.drop_duplicates().fillna({"age": df["age"].median(), "city": "unknown"})
print(clean)
print(pd.to_numeric(pd.Series(["1", "x"]), errors="coerce").tolist())`, `{'name': 0, 'age': 1, 'city': 1} 1
  name   age     city
0   An  20.0      Hue
2  Chi  20.0  unknown
[1.0, nan]`]]],
      ["Chuỗi và ngày tháng", "Text and dates",
        "`.str` và `.dt` áp phép xử lý cho cả cột. `resample` gộp theo khoảng thời gian khi index là ngày.",
        "`.str` and `.dt` apply operations to a whole column. `resample` groups by time period when the index holds dates.",
        [[`import pandas as pd

s = pd.Series([" An Tran ", "binh LE"])
print(s.str.strip().str.title().str.split().str[-1].tolist())

daily = pd.Series(range(1, 32), index=pd.date_range("2026-01-01", periods=31))
print(daily.resample("W").sum().head(2))
print(daily.rolling(7).mean().iloc[-1])`, `['Tran', 'Le']
2026-01-04    10
2026-01-11    56
Freq: W-SUN, dtype: int64
28.0`]]]
    ]],
    ["Gộp và ghép", "Grouping and joining", [
      ["groupby", "groupby",
        "Chia nhóm, tính trên từng nhóm, ghép lại. `agg` đặt tên cho từng cột kết quả. `transform` trả kết quả về đúng số hàng ban đầu, tiện để tính tỉ lệ trong nhóm.",
        "Split into groups, compute on each, combine. `agg` names each result column. `transform` returns as many rows as the original, handy for shares within a group.",
        [[`import pandas as pd

df = pd.DataFrame({"city": ["Hue", "Hanoi", "Hue", "Hanoi"], "sales": [10, 25, 14, 31]})
print(df.groupby("city").agg(total=("sales", "sum"), orders=("sales", "count")))
df["share"] = (df["sales"] / df.groupby("city")["sales"].transform("sum")).round(2)
print(df)`, `       total  orders
city                
Hanoi     56       2
Hue       24       2
    city  sales  share
0    Hue     10   0.42
1  Hanoi     25   0.45
2    Hue     14   0.58
3  Hanoi     31   0.55`]]],
      ["merge và concat", "merge and concat",
        "`merge` ghép theo khóa như JOIN trong SQL. Luôn đặt `validate` để phát hiện khóa bị trùng làm nhân đôi số hàng. `concat` xếp chồng các bảng.",
        "`merge` joins on a key like SQL. Set `validate` to catch duplicate keys that would multiply rows. `concat` stacks tables.",
        [[`import pandas as pd

orders = pd.DataFrame({"id": [1, 2, 3], "user": ["a", "b", "x"]})
users = pd.DataFrame({"user": ["a", "b"], "city": ["Hue", "Hanoi"]})
print(orders.merge(users, on="user", how="left", validate="many_to_one"))
print(len(pd.concat([orders, orders], ignore_index=True)))`, `   id user   city
0   1    a    Hue
1   2    b  Hanoi
2   3    x    NaN
6`]]],
      ["Bảng xoay", "Pivot tables",
        "`pivot_table` đưa giá trị một cột thành nhiều cột, `melt` làm ngược lại. Dạng dài (mỗi hàng một quan sát) thường dễ xử lý và vẽ hơn.",
        "`pivot_table` spreads one column's values into many columns and `melt` does the reverse. Long form, one observation per row, is usually easier to process and plot.",
        [[`import pandas as pd

df = pd.DataFrame({"city": ["Hue", "Hue", "Hanoi"], "month": ["Jan", "Feb", "Jan"], "sales": [10, 14, 25]})
wide = df.pivot_table(index="city", columns="month", values="sales", aggfunc="sum", fill_value=0)
print(wide)
print(wide.reset_index().melt(id_vars="city", value_name="sales").shape)`, `month  Feb  Jan
city           
Hanoi    0   25
Hue     14   10
(4, 3)`]]]
    ]],
    ["Hiệu năng", "Performance", [
      ["Dữ liệu lớn", "Large data",
        "pandas giữ hết dữ liệu trong RAM. Trước tiên chỉ đọc cột cần, đổi chữ lặp lại sang `category`, hoặc đọc theo từng phần bằng `chunksize`. Vẫn không đủ thì chuyển sang Polars hoặc DuckDB.",
        "pandas holds everything in RAM. First read only the columns you need, turn repeated text into `category`, or read in pieces with `chunksize`. If that isn't enough, move to Polars or DuckDB.",
        [[`import io
import pandas as pd

city = pd.Series(["Hanoi", "Hue"] * 50_000)
small = city.astype("category")
print(small.memory_usage(deep=True) < city.memory_usage(deep=True) / 5)

text = "a,b\\n" + "\\n".join(f"{i},{i * 2}" for i in range(1000))
total = sum(part["b"].sum() for part in pd.read_csv(io.StringIO(text), usecols=["b"], chunksize=300))
print(total)`, `True
999000`]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["merge làm tăng số dòng", "merge adds rows",
        "Bảng bên phải có khóa trùng thì mỗi dòng bên trái bị nhân lên, và tổng tiền sai. Thêm `validate` để pandas báo lỗi ngay, hoặc so `len` trước và sau.",
        "Duplicate keys on the right multiply rows on the left, and totals go wrong. Add `validate` so pandas raises at once, or compare `len` before and after.",
        [[`import pandas as pd
orders = pd.DataFrame({"user": [1, 2], "total": [100, 50]})
users = pd.DataFrame({"user": [1, 1, 2], "city": ["Hue", "Hue", "Hanoi"]})

print(orders["total"].sum(), orders.merge(users, on="user")["total"].sum())
try:
    orders.merge(users, on="user", validate="many_to_one")
except pd.errors.MergeError as e:
    print("MergeError")`, `150 250
MergeError`]]],
      ["Mất số 0 ở đầu", "Lost leading zeros",
        "Đọc CSV thì pandas tự đoán kiểu, nên mã bưu chính và số điện thoại mất số 0. Khai `dtype` cho mọi cột là mã, không phải số để tính.",
        "When reading CSV, pandas guesses types, so postcodes and phone numbers lose their zeros. Set `dtype` for every column that is a code rather than a quantity.",
        [[`import io
import pandas as pd
csv = "code,qty\\n00123,5\\n04567,2\\n"
print(pd.read_csv(io.StringIO(csv))["code"].tolist())
print(pd.read_csv(io.StringIO(csv), dtype={"code": str})["code"].tolist())`, `[123, 4567]
['00123', '04567']`]]],
      ["Dòng trống bị bỏ qua", "Silently skipped values",
        "`groupby` bỏ các dòng có khóa trống, còn `mean` bỏ ô trống khỏi mẫu số. Cả hai không báo gì. Đếm `isna` trước khi tin một con số.",
        "`groupby` drops rows with a missing key, and `mean` leaves missing cells out of the count. Neither says so. Count `isna` before trusting a number.",
        [[`import pandas as pd
df = pd.DataFrame({"city": ["Hue", "Hue", None], "total": [10, None, 30]})
print(df.isna().sum().to_dict())
print(df.groupby("city")["total"].sum().to_dict())
print(df.groupby("city", dropna=False)["total"].sum().sum())`, `{'city': 1, 'total': 1}
{'Hue': 10.0}
40.0`]]]
    ]]
  ],
  pytorch: [
    ["Tensor và gradient", "Tensors and gradients", [
      ["Tensor", "Tensors",
        "Tensor giống mảng NumPy nhưng chạy được trên GPU và tính được gradient. Số thực mặc định là `float32`. Hai tensor phải cùng thiết bị và cùng kiểu mới tính chung được, đây là lỗi gặp nhiều nhất khi mới học.",
        "A tensor is like a NumPy array that can run on a GPU and compute gradients. Floats default to `float32`. Two tensors must share a device and a type to be combined, which is the most common beginner error.",
        [[`import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
print(x.shape, x.dtype, x.device)

device = "cuda" if torch.cuda.is_available() else "cpu"
x = x.to(device)
y = torch.randn(2, 2, device=device)     # create on the device directly
print((x @ y).cpu().numpy())`, ""]]],
      ["Hình dạng", "Shapes",
        "Phần lớn lỗi là sai hình dạng, nên in `shape` thường xuyên. Quy ước: chiều đầu là batch, ảnh là `(N, C, H, W)`, văn bản là `(N, độ dài, số chiều)`.",
        "Most bugs are shape mismatches, so print `shape` often. By convention the first dimension is the batch: images are `(N, C, H, W)` and text is `(N, length, features)`.",
        [[`x = torch.arange(24)
a = x.view(2, 3, 4)          # no copy, needs contiguous memory
b = a.permute(0, 2, 1)       # (2, 4, 3)
c = b.reshape(2, -1)         # (2, 12)
d = c.unsqueeze(1)           # (2, 1, 12)
e = torch.cat([d, d], dim=1) # (2, 2, 12)`, ""]]],
      ["Autograd", "Autograd",
        "Với `requires_grad=True`, PyTorch ghi lại phép toán. `backward()` tính đạo hàm của kết quả theo từng tham số và cộng dồn vào `.grad`. Vì cộng dồn nên phải xóa gradient trước mỗi bước.",
        "With `requires_grad=True`, PyTorch records operations. `backward()` computes the derivative of the result for each parameter and adds it to `.grad`. Because it adds, clear gradients before every step.",
        [[`w = torch.tensor(3.0, requires_grad=True)
loss = (w * 2 - 10) ** 2     # d(loss)/dw = 2 * (2w - 10) * 2 = -16
loss.backward()
print(w.grad)

with torch.no_grad():        # update without recording
    w -= 0.1 * w.grad
w.grad = None`, ""]]]
    ]],
    ["Xây model", "Building a model", [
      ["nn.Module", "nn.Module",
        "Khai báo layer trong `__init__`, nối chúng trong `forward`. Gọi `model(x)` chứ không gọi thẳng `forward`. Layer để trong list thường sẽ không được đăng ký, phải dùng `nn.ModuleList`.",
        "Declare layers in `__init__` and connect them in `forward`. Call `model(x)`, not `forward` directly. Layers in a plain list aren't registered; use `nn.ModuleList`.",
        [[`from torch import nn

class Classifier(nn.Module):
    def __init__(self, inputs: int, classes: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(inputs, 128),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(128, classes),
        )

    def forward(self, x):
        return self.net(x)       # raw scores, no softmax

model = Classifier(784, 10).to(device)
print(sum(p.numel() for p in model.parameters()))`, ""]]],
      ["Loss và optimizer", "Loss and optimiser",
        "Phân loại nhiều lớp dùng `CrossEntropyLoss`, nhận điểm thô nên đừng thêm softmax. Hồi quy dùng `MSELoss`. Bắt đầu với `AdamW`; learning rate là tham số quan trọng nhất cần chỉnh.",
        "Use `CrossEntropyLoss` for multi-class problems; it takes raw scores, so don't add softmax. Use `MSELoss` for regression. Start with `AdamW`; the learning rate is the most important setting to tune.",
        [[`loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=10)`, ""]]],
      ["Dataset và DataLoader", "Dataset and DataLoader",
        "`Dataset` trả về một mẫu, `DataLoader` gom thành batch, xáo trộn và nạp bằng nhiều process. Trên Windows, `num_workers` lớn hơn 0 cần đặt code chạy trong `if __name__ == \"__main__\":`.",
        "A `Dataset` returns one sample; a `DataLoader` batches, shuffles and loads with several processes. On Windows, `num_workers` above 0 requires the running code inside `if __name__ == \"__main__\":`.",
        [[`from torch.utils.data import Dataset, DataLoader

class TableData(Dataset):
    def __init__(self, features, labels):
        self.x = torch.as_tensor(features, dtype=torch.float32)
        self.y = torch.as_tensor(labels, dtype=torch.long)

    def __len__(self):
        return len(self.x)

    def __getitem__(self, i):
        return self.x[i], self.y[i]

train = DataLoader(TableData(x_train, y_train), batch_size=64, shuffle=True,
                   num_workers=4, pin_memory=True)`, ""]]]
    ]],
    ["Huấn luyện", "Training", [
      ["Vòng lặp huấn luyện", "The training loop",
        "Luôn là năm bước: dự đoán, tính loss, xóa gradient, `backward`, `step`. PyTorch để bạn tự viết vòng lặp nên dễ sửa và debug.",
        "It is always five steps: predict, compute the loss, clear gradients, `backward`, `step`. PyTorch leaves the loop to you, which makes it easy to change and debug.",
        [[`def train_epoch(model, loader):
    model.train()                       # dropout on
    total = 0.0
    for x, y in loader:
        x, y = x.to(device), y.to(device)
        loss = loss_fn(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        optimizer.step()
        total += loss.item() * len(x)   # item() drops the graph
    return total / len(loader.dataset)`, ""]]],
      ["Đánh giá", "Evaluation",
        "`model.eval()` tắt dropout và cố định batch norm, `inference_mode` bỏ ghi gradient cho nhanh và đỡ tốn bộ nhớ. Loss tập huấn luyện giảm mà tập kiểm tra tăng là dấu hiệu overfitting.",
        "`model.eval()` turns off dropout and freezes batch norm; `inference_mode` skips gradient recording to save time and memory. Training loss falling while validation loss rises means overfitting.",
        [[`@torch.inference_mode()
def accuracy(model, loader):
    model.eval()
    right = 0
    for x, y in loader:
        pred = model(x.to(device)).argmax(dim=1)
        right += (pred == y.to(device)).sum().item()
    return right / len(loader.dataset)

for epoch in range(10):
    loss = train_epoch(model, train)
    scheduler.step()
    print(epoch, round(loss, 4), round(accuracy(model, val), 3))`, ""]]],
      ["Lưu và nạp", "Saving and loading",
        "Lưu `state_dict` thay vì cả object. Muốn huấn luyện tiếp thì lưu cả optimizer. `torch.load` mặc định `weights_only=True` để file lạ không chạy được code.",
        "Save the `state_dict` rather than the whole object. To resume training, save the optimiser too. `torch.load` defaults to `weights_only=True` so an unknown file can't run code.",
        [[`torch.save({"model": model.state_dict(), "optimizer": optimizer.state_dict(), "epoch": epoch}, "last.pt")

state = torch.load("last.pt", map_location=device)
model.load_state_dict(state["model"])
optimizer.load_state_dict(state["optimizer"])`, ""]]]
    ]],
    ["Kiến trúc hay gặp", "Common architectures", [
      ["CNN cho ảnh", "CNNs for images",
        "Lớp tích chập quét bộ lọc nhỏ khắp ảnh để tìm cạnh, họa tiết rồi tới hình khối. Ít dữ liệu thì lấy model đã huấn luyện sẵn và chỉ thay lớp cuối (transfer learning), kết quả tốt hơn nhiều so với huấn luyện từ đầu.",
        "Convolutions slide small filters over an image to find edges, textures and then shapes. With little data, take a pretrained model and replace only the last layer (transfer learning), which beats training from scratch.",
        [[`from torchvision import models

weights = models.ResNet18_Weights.DEFAULT
model = models.resnet18(weights=weights)
for p in model.parameters():
    p.requires_grad = False                      # keep what it learned
model.fc = nn.Linear(model.fc.in_features, 5)    # 5 new classes
prepare = weights.transforms()                   # same preprocessing as training`, ""]]],
      ["Attention và Transformer", "Attention and Transformers",
        "Mỗi token so query của nó với key của mọi token để biết nên lấy thông tin từ đâu, rồi cộng các value theo trọng số đó. LLM là nhiều khối như vậy xếp chồng. `is_causal=True` không cho nhìn token phía sau.",
        "Each token compares its query with every token's key to decide where to take information from, then sums the values with those weights. LLMs stack many such blocks. `is_causal=True` hides later tokens.",
        [[`import torch.nn.functional as F

class SelfAttention(nn.Module):
    def __init__(self, dim: int, heads: int):
        super().__init__()
        self.heads = heads
        self.qkv = nn.Linear(dim, dim * 3)
        self.out = nn.Linear(dim, dim)

    def forward(self, x):                                  # (batch, length, dim)
        n, t, d = x.shape
        q, k, v = self.qkv(x).view(n, t, 3, self.heads, d // self.heads).permute(2, 0, 3, 1, 4)
        y = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        return self.out(y.transpose(1, 2).reshape(n, t, d))`, ""]]]
    ]],
    ["Chạy nhanh và triển khai", "Speed and deployment", [
      ["Mixed precision và compile", "Mixed precision and compile",
        "`autocast` tính phần lớn bằng số 16 bit, nhanh hơn và đỡ VRAM. GPU hỗ trợ `bfloat16` thì không cần `GradScaler`. `torch.compile` biên dịch model, lần chạy đầu chậm.",
        "`autocast` does most work in 16-bit numbers, which is faster and uses less VRAM. GPUs with `bfloat16` don't need a `GradScaler`. `torch.compile` compiles the model; the first run is slow.",
        [[`model = torch.compile(model)

for x, y in train:
    x, y = x.to(device), y.to(device)
    with torch.autocast(device_type="cuda", dtype=torch.bfloat16):
        loss = loss_fn(model(x), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()`, ""]]],
      ["Hết VRAM", "Running out of VRAM",
        "Thử theo thứ tự: giảm batch size, dùng mixed precision, tích lũy gradient qua nhiều batch nhỏ, rồi gradient checkpointing. Cộng dồn `loss` mà quên `.item()` sẽ giữ cả graph và làm VRAM tăng dần.",
        "Try in this order: smaller batches, mixed precision, gradient accumulation over small batches, then gradient checkpointing. Summing `loss` without `.item()` keeps the whole graph and VRAM slowly fills.",
        [[`steps = 4                                 # acts like a batch 4 times larger
for i, (x, y) in enumerate(train):
    loss = loss_fn(model(x.to(device)), y.to(device)) / steps
    loss.backward()
    if (i + 1) % steps == 0:
        optimizer.step()
        optimizer.zero_grad()

print(torch.cuda.max_memory_allocated() / 1e9, "GB")`, ""]]],
      ["Nhiều GPU", "Multiple GPUs",
        "`DistributedDataParallel` chạy một process cho mỗi GPU và đồng bộ gradient. Model quá lớn cho một GPU thì dùng FSDP. Đừng dùng `DataParallel` cũ.",
        "`DistributedDataParallel` runs one process per GPU and synchronises gradients. If the model doesn't fit on one GPU use FSDP. Avoid the old `DataParallel`.",
        [[`torchrun --nproc_per_node=4 train.py`, "", "sh"]]],
      ["Xuất ONNX", "Exporting to ONNX",
        "ONNX là định dạng trung gian để chạy model ngoài Python: ONNX Runtime, TensorRT, OpenVINO, trình duyệt. Luôn so kết quả với model gốc sau khi xuất.",
        "ONNX is an exchange format for running models outside Python: ONNX Runtime, TensorRT, OpenVINO or a browser. Always compare results with the original after exporting.",
        [[`model.eval()
example = torch.randn(1, 3, 224, 224)
torch.onnx.export(model.cpu(), (example,), "model.onnx", dynamo=True)

import onnxruntime as ort
session = ort.InferenceSession("model.onnx")
name = session.get_inputs()[0].name
print(session.run(None, {name: example.numpy()})[0].shape)`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Quên model.eval()", "Forgetting model.eval()",
        "Dropout vẫn tắt ngẫu nhiên các giá trị nếu còn ở chế độ train, nên cùng một ảnh cho hai kết quả khác nhau. Khi dự đoán phải có `eval()` và `inference_mode()`.",
        "Dropout keeps zeroing values at random in training mode, so one image gives two different results. Prediction needs both `eval()` and `inference_mode()`.",
        [[`import torch
from torch import nn
torch.manual_seed(0)
model = nn.Sequential(nn.Linear(8, 64), nn.Dropout(0.5), nn.Linear(64, 1))
x = torch.ones(1, 8)

with torch.inference_mode():
    print("train mode, same answer:", torch.equal(model(x), model(x)))
    model.eval()
    print("eval mode, same answer:", torch.equal(model(x), model(x)))`, `train mode, same answer: False
eval mode, same answer: True`]]],
      ["Quên zero_grad", "Forgetting zero_grad",
        "Gradient cộng dồn qua mỗi lần `backward`. Thiếu `zero_grad` thì model vẫn học nhưng bước nhảy ngày càng sai, loss lên xuống thất thường.",
        "Gradients add up on every `backward`. Without `zero_grad` the model still learns, but with increasingly wrong steps and an erratic loss.",
        [[`import torch
w = torch.tensor(1.0, requires_grad=True)
for step in range(3):
    (w * 2).backward()
    print(step, w.grad.item())

w.grad = None
(w * 2).backward()
print("after reset", w.grad.item())`, `0 2.0
1 4.0
2 6.0
after reset 2.0`]]],
      ["Sai kích thước mà không báo lỗi", "Wrong shapes with no error",
        "Hai tensor `[4, 1]` và `[4]` trừ nhau thành ma trận `[4, 4]` nhờ broadcasting, nên loss sai mà code vẫn chạy. In `shape` ở mỗi bước khi đọc code train.",
        "Subtracting `[4]` from `[4, 1]` broadcasts to a `[4, 4]` matrix, so the loss is wrong while the code runs. Print shapes at each step when reading training code.",
        [[`import torch
predicted = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
target = torch.tensor([1.0, 2.0, 3.0, 4.0])

print((predicted - target).shape, ((predicted - target) ** 2).mean().item())
print(((predicted.squeeze(1) - target) ** 2).mean().item())`, `torch.Size([4, 4]) 2.5
0.0`]]]
    ]]
  ],
  tensorflow: [
    ["Cơ bản", "Basics", [
      ["Tensor và Variable", "Tensors and variables",
        "`tf.Tensor` không sửa được, `tf.Variable` thì được và dùng để giữ tham số model. TensorFlow 2 chạy từng lệnh ngay như PyTorch. Trên Windows, bản mới chỉ dùng được GPU qua WSL2.",
        "A `tf.Tensor` can't be changed; a `tf.Variable` can and holds model parameters. TensorFlow 2 runs operations immediately, like PyTorch. On Windows, recent versions use the GPU only through WSL2.",
        [[`import tensorflow as tf

x = tf.constant([[1.0, 2.0], [3.0, 4.0]])
w = tf.Variable(tf.random.normal((2, 1)))
print(x @ w, x.shape, x.dtype)
print(tf.config.list_physical_devices("GPU"))`, ""]]],
      ["GradientTape", "GradientTape",
        "Ghi lại phép toán để tính gradient. Dùng khi cần vòng lặp huấn luyện riêng; bình thường `model.fit` là đủ.",
        "Records operations to compute gradients. Use it for custom training loops; otherwise `model.fit` is enough.",
        [[`w = tf.Variable(3.0)
with tf.GradientTape() as tape:
    loss = (w * 2 - 10) ** 2
grad = tape.gradient(loss, w)      # -16
w.assign_sub(0.1 * grad)`, ""]]],
      ["tf.function", "tf.function",
        "Biên dịch hàm Python thành graph để chạy nhanh và xuất đi nơi khác. Code Python như `print` chỉ chạy một lần lúc dựng graph, muốn in mỗi lần thì dùng `tf.print`.",
        "Compiles a Python function into a graph for speed and export. Python code such as `print` runs only once while the graph is built; use `tf.print` to print every time.",
        [[`@tf.function
def step(x, y):
    with tf.GradientTape() as tape:
        loss = loss_fn(y, model(x, training=True))
    grads = tape.gradient(loss, model.trainable_variables)
    optimizer.apply_gradients(zip(grads, model.trainable_variables))
    return loss`, ""]]]
    ]],
    ["Dữ liệu và triển khai", "Data and deployment", [
      ["tf.data", "tf.data",
        "Đường ống nạp dữ liệu. `prefetch` chuẩn bị batch sau trong khi GPU đang tính batch trước. Đặt `cache` trước bước tăng cường ngẫu nhiên, nếu không mọi epoch sẽ giống nhau.",
        "A data loading pipeline. `prefetch` prepares the next batch while the GPU works on the current one. Put `cache` before random augmentation, or every epoch will be identical.",
        [[`def load(path, label):
    img = tf.io.decode_jpeg(tf.io.read_file(path), channels=3)
    return tf.image.resize(img, (224, 224)) / 255.0, label

data = (
    tf.data.Dataset.from_tensor_slices((paths, labels))
    .shuffle(1000)
    .map(load, num_parallel_calls=tf.data.AUTOTUNE)
    .batch(32)
    .prefetch(tf.data.AUTOTUNE)
)`, ""]]],
      ["Huấn luyện bằng Keras", "Training with Keras",
        "Từ TensorFlow 2.16, `tf.keras` là Keras 3. Xem ga Keras để biết chi tiết cách dựng model.",
        "Since TensorFlow 2.16, `tf.keras` is Keras 3. See the Keras station for details on building models.",
        [[`model = tf.keras.Sequential([
    tf.keras.layers.Input((224, 224, 3)),
    tf.keras.layers.Conv2D(32, 3, activation="relu"),
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(5),
])
model.compile("adam", tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True), metrics=["accuracy"])
model.fit(data, epochs=5)`, ""]]],
      ["SavedModel và TF Serving", "SavedModel and TF Serving",
        "`export` tạo thư mục SavedModel chứa cả graph lẫn trọng số, chạy được mà không cần code Python gốc. TF Serving phục vụ nó qua REST và gRPC.",
        "`export` creates a SavedModel folder with graph and weights that runs without the original Python code. TF Serving exposes it over REST and gRPC.",
        [[`model.export("models/flowers/1")`, ""],
        [`docker run -p 8501:8501 -v "$PWD/models/flowers:/models/flowers" -e MODEL_NAME=flowers tensorflow/serving
curl http://localhost:8501/v1/models/flowers`, "", "sh"]]],
      ["Điện thoại và trình duyệt", "Phones and browsers",
        "TensorFlow Lite nay mang tên LiteRT, chạy trên Android, iOS và vi điều khiển. TensorFlow.js chạy trong trình duyệt. Lượng tử hóa về 8 bit làm file nhỏ đi khoảng 4 lần.",
        "TensorFlow Lite is now called LiteRT and runs on Android, iOS and microcontrollers. TensorFlow.js runs in the browser. 8-bit quantisation makes files about 4 times smaller.",
        [[`converter = tf.lite.TFLiteConverter.from_saved_model("models/flowers/1")
converter.optimizations = [tf.lite.Optimize.DEFAULT]
with open("flowers.tflite", "wb") as f:
    f.write(converter.convert())`, ""]]]
    ]]
  ],
  keras: [
    ["Dựng model", "Building models", [
      ["Chọn backend", "Choosing a backend",
        "Keras 3 chạy trên TensorFlow, JAX hoặc PyTorch với cùng một code. Phải đặt `KERAS_BACKEND` trước khi `import keras`.",
        "Keras 3 runs on TensorFlow, JAX or PyTorch with the same code. Set `KERAS_BACKEND` before `import keras`.",
        [[`import os
os.environ["KERAS_BACKEND"] = "torch"     # or "tensorflow", "jax"

import keras
print(keras.backend.backend())`, ""]]],
      ["Sequential", "Sequential",
        "Các layer xếp thẳng hàng, đủ cho nhiều bài đơn giản. `summary` cho xem hình dạng đầu ra và số tham số từng layer.",
        "Layers in a straight line, enough for many simple problems. `summary` shows each layer's output shape and parameter count.",
        [[`from keras import layers

model = keras.Sequential([
    keras.Input((28, 28)),
    layers.Rescaling(1 / 255),
    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.2),
    layers.Dense(10, activation="softmax"),
])
model.summary()`, ""]]],
      ["Functional API", "Functional API",
        "Gọi layer như hàm để nối tự do: nhiều đầu vào, nhiều đầu ra, đường tắt. Cần logic riêng trong lúc chạy thì kế thừa `keras.Model`.",
        "Call layers like functions to connect them freely: several inputs, several outputs, skip connections. For custom runtime logic, subclass `keras.Model`.",
        [[`photo = keras.Input((64, 64, 3), name="photo")
info = keras.Input((4,), name="info")

x = layers.Conv2D(32, 3, activation="relu")(photo)
x = layers.GlobalAveragePooling2D()(x)
x = layers.concatenate([x, info])
price = layers.Dense(1, name="price")(x)

model = keras.Model([photo, info], price)`, ""]]]
    ]],
    ["Huấn luyện và dùng", "Training and using", [
      ["compile và fit", "compile and fit",
        "`compile` chọn optimizer, loss, thước đo. Nhãn là số nguyên thì dùng `sparse_categorical_crossentropy`, nhãn one-hot thì bỏ chữ `sparse`.",
        "`compile` picks the optimiser, loss and metrics. Integer labels use `sparse_categorical_crossentropy`; one-hot labels drop the `sparse`.",
        [[`(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()

model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
history = model.fit(x_train, y_train, epochs=5, batch_size=128, validation_split=0.1)
print(model.evaluate(x_test, y_test))
print(model.predict(x_test[:3]).argmax(axis=1))`, ""]]],
      ["Callback", "Callbacks",
        "Can thiệp trong lúc huấn luyện: dừng sớm khi hết tiến bộ, lưu bản tốt nhất, giảm learning rate.",
        "Act during training: stop early when progress ends, save the best version, lower the learning rate.",
        [[`callbacks = [
    keras.callbacks.EarlyStopping(patience=3, restore_best_weights=True),
    keras.callbacks.ModelCheckpoint("best.keras", save_best_only=True),
    keras.callbacks.ReduceLROnPlateau(factor=0.5, patience=2),
]
model.fit(x_train, y_train, epochs=50, validation_split=0.1, callbacks=callbacks)`, ""]]],
      ["Transfer learning", "Transfer learning",
        "Dùng lại model đã học trên ImageNet. Huấn luyện lớp cuối trước, sau đó mở khóa phần trên với learning rate rất nhỏ.",
        "Reuse a model trained on ImageNet. Train the final layer first, then unfreeze the upper part with a very small learning rate.",
        [[`base = keras.applications.EfficientNetV2B0(include_top=False, pooling="avg", input_shape=(224, 224, 3))
base.trainable = False

inputs = keras.Input((224, 224, 3))
x = layers.RandomFlip("horizontal")(inputs)
x = base(x, training=False)
model = keras.Model(inputs, layers.Dense(5, activation="softmax")(x))`, ""]]],
      ["Lưu model", "Saving",
        "File `.keras` chứa cả kiến trúc lẫn trọng số. Đừng tắt `safe_mode` khi mở file lạ.",
        "A `.keras` file holds architecture and weights. Don't turn off `safe_mode` for files from unknown sources.",
        [[`model.save("digits.keras")
same = keras.models.load_model("digits.keras")
model.save_weights("digits.weights.h5")`, ""]]]
    ]]
  ],
  jax: [
    ["Biến đổi hàm", "Function transformations", [
      ["NumPy trên GPU và TPU", "NumPy on GPU and TPU",
        "`jax.numpy` gần giống NumPy nhưng mảng không sửa được: thay `x[0] = 1` bằng `x.at[0].set(1)`. Số thực mặc định là `float32`. JAX không có GPU trên Windows, phải dùng WSL2 hoặc Linux.",
        "`jax.numpy` closely follows NumPy, but arrays can't be changed: write `x.at[0].set(1)` instead of `x[0] = 1`. Floats default to `float32`. JAX has no GPU support on Windows itself; use WSL2 or Linux.",
        [[`import jax
import jax.numpy as jnp

x = jnp.arange(5.0)
y = x.at[0].set(10.0)
print(x, y, jax.devices())`, ""]]],
      ["grad", "grad",
        "Biến một hàm thành hàm tính đạo hàm của nó. Hàm phải thuần: chỉ phụ thuộc tham số, không sửa gì bên ngoài. `value_and_grad` trả về cả hai.",
        "Turns a function into one computing its derivative. The function must be pure: it depends only on its arguments and changes nothing outside. `value_and_grad` returns both.",
        [[`def loss(w, x, y):
    return jnp.mean((x @ w - y) ** 2)

gradient = jax.grad(loss)              # with respect to the first argument
value, g = jax.value_and_grad(loss)(w, x, y)`, ""]]],
      ["jit", "jit",
        "Biên dịch hàm bằng XLA. Lần đầu chậm vì phải biên dịch, và biên dịch lại khi hình dạng đầu vào đổi. Không rẽ nhánh `if` theo giá trị của mảng được, dùng `jnp.where` hoặc `lax.cond`. Đo thời gian phải gọi `block_until_ready`.",
        "Compiles a function with XLA. The first call is slow, and it recompiles when input shapes change. You can't branch with `if` on array values; use `jnp.where` or `lax.cond`. Call `block_until_ready` when timing.",
        [[`@jax.jit
def step(w, x, y):
    return w - 0.1 * jax.grad(loss)(w, x, y)

for _ in range(100):
    w = step(w, x, y)
w.block_until_ready()`, ""]]],
      ["vmap", "vmap",
        "Viết hàm cho một mẫu, `vmap` cho phiên bản chạy cả batch. `in_axes` nói tham số nào có chiều batch.",
        "Write a function for one sample and `vmap` gives a version for a whole batch. `in_axes` says which arguments have a batch dimension.",
        [[`def predict(w, sample):
    return jnp.dot(w, sample)

batch_predict = jax.vmap(predict, in_axes=(None, 0))
per_sample_grads = jax.vmap(jax.grad(loss_one), in_axes=(None, 0, 0))(w, xs, ys)`, ""]]]
    ]],
    ["Dùng thật", "In practice", [
      ["Số ngẫu nhiên", "Random numbers",
        "Không có seed toàn cục. Bạn cầm một `key` và tách ra cho mỗi lần dùng; dùng lại key cũ sẽ ra đúng số cũ.",
        "There is no global seed. You hold a `key` and split it for each use; reusing a key gives the same numbers.",
        [[`key = jax.random.key(42)
key, sub = jax.random.split(key)
w = jax.random.normal(sub, (3,))`, ""]]],
      ["Mạng nơ-ron với Flax và Optax", "Neural networks with Flax and Optax",
        "JAX chỉ lo phần tính toán. Flax NNX cho layer, Optax cho optimizer, Orbax để lưu.",
        "JAX only does the computing. Flax NNX supplies layers, Optax optimisers and Orbax checkpoints.",
        [[`import optax
from flax import nnx

class MLP(nnx.Module):
    def __init__(self, rngs: nnx.Rngs):
        self.a = nnx.Linear(784, 128, rngs=rngs)
        self.b = nnx.Linear(128, 10, rngs=rngs)

    def __call__(self, x):
        return self.b(nnx.relu(self.a(x)))

model = MLP(nnx.Rngs(0))
optimizer = nnx.Optimizer(model, optax.adamw(1e-3), wrt=nnx.Param)

@nnx.jit
def train_step(model, optimizer, x, y):
    def loss_fn(m):
        return optax.softmax_cross_entropy_with_integer_labels(m(x), y).mean()
    loss, grads = nnx.value_and_grad(loss_fn)(model)
    optimizer.update(model, grads)
    return loss`, ""]]],
      ["Nhiều thiết bị", "Several devices",
        "Khai báo cách chia mảng trên các GPU hoặc TPU, `jit` tự sinh phần trao đổi dữ liệu.",
        "Declare how arrays are split across GPUs or TPUs, and `jit` generates the communication.",
        [[`from jax.sharding import NamedSharding, PartitionSpec

mesh = jax.make_mesh((jax.device_count(),), ("batch",))
x = jax.device_put(x, NamedSharding(mesh, PartitionSpec("batch")))
w = step(w, x, y)`, ""]]]
    ]]
  ],
  huggingface: [
    ["Hub", "The Hub", [
      ["Tìm và tải model", "Finding and downloading models",
        "Hub là kho Git chứa model, dataset và demo (Spaces). Đọc model card trước: giấy phép, dữ liệu huấn luyện, giới hạn. File tải về nằm trong cache `~/.cache/huggingface`. Model bị khóa (gated) phải chấp nhận điều khoản trên web trước.",
        "The Hub hosts Git repositories of models, datasets and demos (Spaces). Read the model card first: licence, training data and limits. Downloads are cached in `~/.cache/huggingface`. Gated models require accepting terms on the website first.",
        [[`pip install -U transformers datasets accelerate
hf auth login
hf download openai/whisper-tiny
hf cache ls`, "", "sh"]]],
      ["Đọc tên model", "Reading a model name",
        "Dạng `tổ-chức/tên`. `7B` là 7 tỉ tham số. `Instruct` hoặc `it` đã được dạy làm theo yêu cầu, `base` thì chỉ viết tiếp chữ. `GGUF` dành cho llama.cpp và Ollama, `AWQ`, `GPTQ` là bản đã lượng tử hóa. VRAM cần khoảng 2 GB cho mỗi tỉ tham số ở 16 bit, khoảng 0,6 GB ở 4 bit.",
        "The form is `organisation/name`. `7B` means 7 billion parameters. `Instruct` or `it` is trained to follow requests, while `base` only continues text. `GGUF` is for llama.cpp and Ollama; `AWQ` and `GPTQ` are quantised. Expect about 2 GB of VRAM per billion parameters at 16 bits and about 0.6 GB at 4 bits.",
        [[`from huggingface_hub import HfApi, hf_hub_download

for m in HfApi().list_models(filter="text-classification", sort="downloads", limit=3):
    print(m.id, m.downloads)

path = hf_hub_download("openai/whisper-tiny", "config.json", revision="main")`, ""]]]
    ]],
    ["Transformers", "Transformers", [
      ["pipeline", "pipeline",
        "Cách nhanh nhất để dùng model: chọn việc, chọn model, đưa dữ liệu vào. Luôn ghi rõ tên model, vì bản mặc định có thể thay đổi.",
        "The quickest way to use a model: choose a task and a model, then pass data. Always name the model, because the default may change.",
        [[`from transformers import pipeline

mood = pipeline("sentiment-analysis", model="distilbert/distilbert-base-uncased-finetuned-sst-2-english")
print(mood(["I love this", "This is broken"]))

listen = pipeline("automatic-speech-recognition", model="openai/whisper-tiny")
print(listen("meeting.wav")["text"])`, ""]]],
      ["Tokenizer", "Tokenisers",
        "Model không đọc chữ mà đọc số. Tokenizer cắt văn bản thành token, thường là mẩu từ, rồi đổi thành id. Phải dùng đúng tokenizer của model. Tiếng Việt thường tốn nhiều token hơn tiếng Anh.",
        "Models read numbers, not text. A tokeniser cuts text into tokens, often word pieces, and maps them to ids. Always use the model's own tokeniser. Vietnamese usually takes more tokens than English.",
        [[`from transformers import AutoTokenizer

tok = AutoTokenizer.from_pretrained("distilbert/distilbert-base-uncased")
batch = tok(["Hello world", "Hi"], padding=True, truncation=True, return_tensors="pt")
print(batch["input_ids"].shape)
print(batch["attention_mask"])            # 0 marks padding
print(tok.convert_ids_to_tokens(batch["input_ids"][0]))`, ""]]],
      ["AutoModel", "AutoModel",
        "Khi cần kiểm soát nhiều hơn `pipeline`. Đuôi của tên class cho biết đầu ra: `ForSequenceClassification` ra điểm từng nhãn, `ForCausalLM` ra token tiếp theo.",
        "For more control than `pipeline`. The class suffix tells the output: `ForSequenceClassification` gives label scores and `ForCausalLM` the next token.",
        [[`import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer

name = "distilbert/distilbert-base-uncased-finetuned-sst-2-english"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSequenceClassification.from_pretrained(name).eval()

with torch.inference_mode():
    logits = model(**tok("Great work", return_tensors="pt")).logits
probs = logits.softmax(dim=-1)[0]
print(model.config.id2label[probs.argmax().item()], probs.max().item())`, ""]]],
      ["Chạy LLM", "Running an LLM",
        "Model chat cần đúng khuôn hội thoại, `apply_chat_template` lo việc đó. `device_map=\"auto\"` tự chia model lên GPU và RAM. `temperature` càng cao câu trả lời càng đa dạng; `do_sample=False` cho kết quả ổn định.",
        "Chat models need the right conversation format, which `apply_chat_template` handles. `device_map=\"auto\"` spreads the model over GPU and RAM. Higher `temperature` gives more varied answers; `do_sample=False` gives stable ones.",
        [[`from transformers import AutoModelForCausalLM, AutoTokenizer

name = "Qwen/Qwen2.5-0.5B-Instruct"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForCausalLM.from_pretrained(name, dtype="auto", device_map="auto")

messages = [
    {"role": "system", "content": "Answer in one sentence."},
    {"role": "user", "content": "What is a tensor?"},
]
inputs = tok.apply_chat_template(messages, add_generation_prompt=True,
                                 return_dict=True, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=80, do_sample=False)
print(tok.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))`, ""]]],
      ["Embedding và tìm kiếm", "Embeddings and search",
        "Embedding biến câu thành vector, câu gần nghĩa thì vector gần nhau. Đây là nền của tìm kiếm theo nghĩa và RAG. Lưu vector vào pgvector, Qdrant hoặc FAISS khi có nhiều.",
        "An embedding turns a sentence into a vector, and similar meanings give nearby vectors. It underlies semantic search and RAG. For many vectors use pgvector, Qdrant or FAISS.",
        [[`from sentence_transformers import SentenceTransformer

model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
docs = ["Cách đổi mật khẩu", "Giờ mở cửa cửa hàng", "Chính sách hoàn tiền"]
scores = model.similarity(model.encode("quên password"), model.encode(docs))[0]
print(docs[scores.argmax().item()])`, ""]]]
    ]],
    ["Huấn luyện", "Training", [
      ["Datasets", "Datasets",
        "Đọc dữ liệu từ Hub, CSV, JSON hoặc Parquet mà không nạp hết vào RAM. `map` xử lý theo batch và lưu cache. `streaming=True` đọc dần bộ dữ liệu khổng lồ.",
        "Reads data from the Hub, CSV, JSON or Parquet without loading everything into RAM. `map` processes in batches and caches results. `streaming=True` reads huge datasets gradually.",
        [[`from datasets import load_dataset

data = load_dataset("csv", data_files="reviews.csv")["train"].train_test_split(test_size=0.1, seed=42)
data = data.map(lambda rows: tok(rows["text"], truncation=True, max_length=256), batched=True)
print(data["train"][0].keys())`, ""]]],
      ["Fine-tune với Trainer", "Fine-tuning with Trainer",
        "Bắt đầu từ model đã huấn luyện, dạy thêm trên dữ liệu của bạn với learning rate nhỏ. Vài nghìn mẫu sạch thường đủ cho bài phân loại.",
        "Start from a pretrained model and teach it your data with a small learning rate. A few thousand clean samples are often enough for classification.",
        [[`from transformers import AutoModelForSequenceClassification, DataCollatorWithPadding, Trainer, TrainingArguments

model = AutoModelForSequenceClassification.from_pretrained("distilbert/distilbert-base-uncased", num_labels=3)
args = TrainingArguments(
    output_dir="out",
    learning_rate=2e-5,
    per_device_train_batch_size=16,
    num_train_epochs=3,
    eval_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
)
trainer = Trainer(model=model, args=args, train_dataset=data["train"], eval_dataset=data["test"],
                  processing_class=tok, data_collator=DataCollatorWithPadding(tok))
trainer.train()`, ""]]],
      ["LoRA và QLoRA", "LoRA and QLoRA",
        "LoRA giữ nguyên model gốc, chỉ huấn luyện vài ma trận nhỏ gắn thêm, nên file kết quả chỉ vài chục MB. QLoRA nạp model gốc ở 4 bit để fine-tune được trên một GPU phổ thông. Nên thử viết prompt tốt và RAG trước khi fine-tune.",
        "LoRA leaves the base model untouched and trains a few small added matrices, so the result is only tens of MB. QLoRA loads the base in 4 bits so a single consumer GPU can fine-tune it. Try better prompts and RAG before fine-tuning.",
        [[`import torch
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

quant = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.bfloat16)
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen2.5-0.5B-Instruct", quantization_config=quant, device_map="auto")
model = prepare_model_for_kbit_training(model)
model = get_peft_model(model, LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                                         target_modules=["q_proj", "v_proj"], task_type="CAUSAL_LM"))
model.print_trainable_parameters()`, ""]]]
    ]],
    ["Ảnh và triển khai", "Images and deployment", [
      ["Tạo ảnh với Diffusers", "Generating images with Diffusers",
        "Model diffusion bắt đầu từ nhiễu rồi khử dần theo mô tả. Nhiều bước hơn thì chi tiết hơn nhưng chậm hơn. Cố định seed để ra lại cùng một ảnh.",
        "A diffusion model starts from noise and removes it step by step following the description. More steps give more detail but take longer. Fix the seed to get the same image again.",
        [[`import torch
from diffusers import AutoPipelineForText2Image

pipe = AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo", torch_dtype=torch.float16, variant="fp16")
pipe.enable_model_cpu_offload()           # for GPUs with little VRAM
seed = torch.Generator("cpu").manual_seed(7)
image = pipe("a small train station in the snow", num_inference_steps=2, guidance_scale=0.0, generator=seed).images[0]
image.save("station.png")`, ""]]],
      ["Phục vụ nhiều người dùng", "Serving many users",
        "`generate` của Transformers hợp để thử. Lên production thì dùng vLLM hoặc SGLang, chúng gộp nhiều yêu cầu để tận dụng GPU và có API kiểu OpenAI. Chạy trên máy cá nhân thì llama.cpp hoặc Ollama tiện hơn.",
        "Transformers' `generate` is fine for trying things. In production use vLLM or SGLang, which batch requests to use the GPU fully and expose an OpenAI-style API. On a personal machine llama.cpp or Ollama is easier.",
        [[`pip install vllm
vllm serve Qwen/Qwen2.5-0.5B-Instruct --port 8000
curl http://localhost:8000/v1/models`, "", "sh"]]],
      ["Demo với Gradio và Spaces", "Demos with Gradio and Spaces",
        "Gradio dựng giao diện thử model bằng vài dòng Python. Đẩy lên Spaces để có đường link công khai. Khóa API để trong Secrets, không ghi vào code.",
        "Gradio builds a test interface in a few lines of Python. Push it to Spaces for a public link. Keep API keys in Secrets, not in the code.",
        [[`import gradio as gr
from transformers import pipeline

mood = pipeline("sentiment-analysis", model="distilbert/distilbert-base-uncased-finetuned-sst-2-english")

def predict(text):
    return {r["label"]: r["score"] for r in mood(text, top_k=None)}

gr.Interface(predict, gr.Textbox(lines=3), gr.Label()).launch()`, ""]]]
    ]]
  ],
  sklearn: [
    ["Quy trình", "The workflow", [
      ["fit, predict, score", "fit, predict, score",
        "Mọi model có chung cách gọi: `fit` để học, `predict` để đoán. Đặc trưng là bảng `X` (hàng là mẫu, cột là đặc trưng), nhãn là `y`. Luôn để riêng tập test và chỉ dùng nó một lần ở cuối.",
        "Every model shares one interface: `fit` learns and `predict` guesses. Features are a table `X` (rows are samples, columns are features) and labels are `y`. Always hold out a test set and use it only once, at the end.",
        [[`from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

model = RandomForestClassifier(n_estimators=300, random_state=42)
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`, ""]]],
      ["Tiền xử lý và Pipeline", "Preprocessing and Pipeline",
        "Model tuyến tính, SVM, kNN cần đưa các cột về cùng thang đo; model dạng cây thì không. Đặt mọi bước vào `Pipeline` để thông tin tập test không lọt vào lúc huấn luyện (data leakage).",
        "Linear models, SVMs and kNN need columns on the same scale; tree models don't. Put every step in a `Pipeline` so nothing from the test set leaks into training.",
        [[`from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

prepare = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["age", "income"]),
    ("text", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = make_pipeline(prepare, LogisticRegression(max_iter=1000))
model.fit(train_df, train_df["bought"])`, ""]]],
      ["Cross-validation và chọn tham số", "Cross-validation and tuning",
        "Chia dữ liệu thành k phần, lần lượt lấy một phần để kiểm tra, cho kết quả đáng tin hơn một lần chia. `RandomizedSearchCV` thử tham số ngẫu nhiên, nhanh hơn thử hết mọi tổ hợp.",
        "Splitting data into k parts and testing on each in turn is more reliable than a single split. `RandomizedSearchCV` tries random settings and is faster than trying every combination.",
        [[`from scipy.stats import randint
from sklearn.model_selection import RandomizedSearchCV, cross_val_score

print(cross_val_score(model, X_train, y_train, cv=5, scoring="f1").mean())

search = RandomizedSearchCV(
    RandomForestClassifier(random_state=42),
    {"max_depth": randint(3, 20), "min_samples_leaf": randint(1, 10)},
    n_iter=20, cv=5, scoring="f1", n_jobs=-1, random_state=42,
)
search.fit(X_train, y_train)
print(search.best_params_, search.best_score_)`, ""]]]
    ]],
    ["Chọn model", "Choosing a model", [
      ["Phân loại và hồi quy", "Classification and regression",
        "Bắt đầu bằng model đơn giản làm mốc so sánh. Với dữ liệu bảng, gradient boosting thường tốt nhất và nhận luôn giá trị thiếu.",
        "Begin with a simple model as a baseline. On tabular data gradient boosting is usually best, and it accepts missing values directly.",
        [[`from sklearn.dummy import DummyClassifier
from sklearn.ensemble import HistGradientBoostingClassifier, HistGradientBoostingRegressor
from sklearn.linear_model import LogisticRegression, Ridge

candidates = {
    "always the most common": DummyClassifier(),
    "linear": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "boosting": HistGradientBoostingClassifier(),
}
for name, m in candidates.items():
    print(name, cross_val_score(m, X_train, y_train, cv=5).mean())`, ""]]],
      ["Đo kết quả", "Measuring results",
        "Accuracy gây hiểu lầm khi dữ liệu lệch: 99% mẫu âm thì đoán toàn âm cũng đạt 99%. Precision trả lời \"báo dương thì đúng bao nhiêu\", recall trả lời \"tìm được bao nhiêu mẫu dương\". Chọn ngưỡng theo cái giá của từng loại sai.",
        "Accuracy misleads on unbalanced data: with 99% negatives, always guessing negative scores 99%. Precision asks how many positive calls are right, and recall how many positives are found. Choose the threshold by the cost of each mistake.",
        [[`from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score

pred = model.predict(X_test)
print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))

prob = model.predict_proba(X_test)[:, 1]
print(roc_auc_score(y_test, prob))
strict = prob > 0.8                   # fewer false alarms, more misses`, ""]]],
      ["Không có nhãn", "Without labels",
        "`KMeans` chia nhóm khi biết trước số nhóm, `HDBSCAN` tự tìm số nhóm. `PCA` rút bớt số cột mà giữ phần lớn thông tin. Nhớ chuẩn hóa thang đo trước.",
        "`KMeans` groups data when you know the number of groups, and `HDBSCAN` finds it. `PCA` reduces columns while keeping most of the information. Scale the data first.",
        [[`from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

Z = StandardScaler().fit_transform(X)
flat = PCA(n_components=2).fit(Z)
print(flat.explained_variance_ratio_)
labels = KMeans(n_clusters=3, random_state=42).fit_predict(Z)`, ""]]]
    ]],
    ["Dùng thật", "In production", [
      ["Hiểu model", "Understanding the model",
        "`permutation_importance` xáo trộn từng cột rồi xem điểm giảm bao nhiêu. Cột quan trọng bất thường thường là dấu hiệu rò rỉ đáp án vào dữ liệu.",
        "`permutation_importance` shuffles each column and measures the drop in score. A suspiciously important column often means the answer leaked into the data.",
        [[`from sklearn.inspection import permutation_importance

r = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=42)
for i in r.importances_mean.argsort()[::-1][:5]:
    print(i, r.importances_mean[i])`, ""]]],
      ["Lưu và triển khai", "Saving and deploying",
        "Lưu cả pipeline chứ không chỉ model. File joblib chạy được code khi mở, nên chỉ mở file của mình, và phải dùng đúng phiên bản scikit-learn lúc lưu.",
        "Save the whole pipeline, not only the model. A joblib file can run code when opened, so load only your own, with the same scikit-learn version that saved it.",
        [[`import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel

model = joblib.load("model.joblib")       # saved with joblib.dump(model, "model.joblib")
app = FastAPI()

class Customer(BaseModel):
    age: int
    income: float
    city: str

@app.post("/predict")
def predict(c: Customer):
    return {"probability": float(model.predict_proba(pd.DataFrame([c.model_dump()]))[0, 1])}`, ""]]]
    ]]
  ],
  opencv: [
    ["Ảnh", "Images", [
      ["Ảnh là mảng NumPy", "Images are NumPy arrays",
        "Ảnh màu là mảng `(cao, rộng, 3)` kiểu `uint8`. OpenCV xếp kênh theo thứ tự BGR, còn matplotlib, PIL và model thường dùng RGB, quên đổi là màu bị sai. Tọa độ mảng là `[y, x]` nhưng hàm vẽ nhận `(x, y)`.",
        "A colour image is a `(height, width, 3)` array of `uint8`. OpenCV orders channels as BGR while matplotlib, PIL and most models use RGB; forget to convert and colours come out wrong. Arrays index as `[y, x]` but drawing functions take `(x, y)`.",
        [[`import cv2
import numpy as np

img = np.zeros((100, 200, 3), dtype=np.uint8)
cv2.rectangle(img, (20, 30), (80, 70), (0, 0, 255), thickness=-1)
print(img.shape, img[50, 40], img[5, 5])
print(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)[50, 40])
print(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)[50, 40])`, `(100, 200, 3) [  0   0 255] [0 0 0]
[255   0   0]
76`]]],
      ["Đọc, ghi, đổi kích thước", "Reading, writing, resizing",
        "`imread` trả về `None` khi sai đường dẫn chứ không báo lỗi, nên phải kiểm tra. Thu nhỏ dùng `INTER_AREA`, phóng to dùng `INTER_CUBIC`. Trên Windows, đường dẫn có dấu có thể đọc không được.",
        "`imread` returns `None` for a bad path rather than raising, so check it. Shrink with `INTER_AREA` and enlarge with `INTER_CUBIC`. On Windows, paths with accents may fail to load.",
        [[`import cv2, os, tempfile
import numpy as np

path = os.path.join(tempfile.mkdtemp(), "a.png")
cv2.imwrite(path, np.full((60, 120, 3), 200, np.uint8))
img = cv2.imread(path)
if img is None:
    raise FileNotFoundError(path)
small = cv2.resize(img, (60, 30), interpolation=cv2.INTER_AREA)   # (width, height)
print(img.shape, small.shape, img[10:20, 30:50].shape)
ok, data = cv2.imencode(".jpg", img)
print(ok, data.dtype)`, `(60, 120, 3) (30, 60, 3) (10, 20, 3)
True uint8`]]],
      ["Không gian màu", "Colour spaces",
        "Muốn tìm theo màu thì đổi sang HSV, vì tông màu (H) tách khỏi độ sáng. Trong OpenCV, H chạy từ 0 đến 179. Màu đỏ nằm ở cả hai đầu thang.",
        "To find things by colour convert to HSV, where hue (H) is separate from brightness. In OpenCV, H runs from 0 to 179. Red sits at both ends of the scale.",
        [[`import cv2
import numpy as np

img = np.zeros((50, 100, 3), np.uint8)
img[:, :50] = (0, 200, 0)
img[:, 50:] = (200, 0, 0)
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
mask = cv2.inRange(hsv, (40, 80, 80), (80, 255, 255))
print(hsv[0, 0], cv2.countNonZero(mask))`, `[ 60 255 200] 2500`]]]
    ]],
    ["Xử lý ảnh", "Processing", [
      ["Lọc và phân ngưỡng", "Filtering and thresholding",
        "Làm mờ để giảm nhiễu trước khi phân ngưỡng. Otsu tự chọn ngưỡng, `adaptiveThreshold` hợp khi ánh sáng không đều.",
        "Blur to reduce noise before thresholding. Otsu picks the threshold itself, and `adaptiveThreshold` suits uneven lighting.",
        [[`import cv2
import numpy as np

rng = np.random.default_rng(0)
gray = np.full((100, 100), 60, np.uint8)
gray[30:70, 30:70] = 180
noisy = cv2.add(gray, rng.integers(0, 40, gray.shape, dtype=np.uint8))
blur = cv2.GaussianBlur(noisy, (5, 5), 0)
level, binary = cv2.threshold(blur, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
print(80 < level < 200, np.unique(binary), binary[50, 50], binary[5, 5])`, `True [  0 255] 255 0`]]],
      ["Cạnh và đường bao", "Edges and contours",
        "`Canny` tìm cạnh. `findContours` lấy đường bao của vùng trắng trên ảnh nhị phân, từ đó có diện tích, khung bao và hình dạng.",
        "`Canny` finds edges. `findContours` traces white regions in a binary image, giving area, bounding box and shape.",
        [[`import cv2
import numpy as np

img = np.zeros((200, 300), np.uint8)
cv2.rectangle(img, (20, 20), (80, 100), 255, -1)
cv2.circle(img, (200, 100), 40, 255, -1)
contours, _ = cv2.findContours(img, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
for c in sorted(contours, key=lambda c: cv2.boundingRect(c)[0]):
    corners = cv2.approxPolyDP(c, 0.03 * cv2.arcLength(c, True), True)
    print(cv2.boundingRect(c), "rectangle" if len(corners) == 4 else "round")
print(cv2.Canny(img, 50, 150).any())`, `(20, 20, 61, 81) rectangle
(160, 60, 81, 81) round
True`]]],
      ["Phép hình thái", "Morphology",
        "Làm việc trên ảnh nhị phân: `OPEN` xóa đốm nhỏ, `CLOSE` lấp lỗ nhỏ.",
        "These work on binary images: `OPEN` removes small specks and `CLOSE` fills small holes.",
        [[`import cv2
import numpy as np

m = np.zeros((60, 60), np.uint8)
m[15:45, 15:45] = 255
m[30, 30] = 0
m[5, 5] = 255
k = np.ones((3, 3), np.uint8)
clean = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_OPEN, k), cv2.MORPH_CLOSE, k)
print(m[30, 30], m[5, 5], "->", clean[30, 30], clean[5, 5])`, `0 255 -> 255 0`]]],
      ["Xoay và nắn phối cảnh", "Rotation and perspective",
        "Phép affine giữ các đường song song. Phép phối cảnh cần bốn cặp điểm, dùng để nắn thẳng ảnh chụp tài liệu.",
        "Affine transforms keep parallel lines parallel. A perspective transform needs four point pairs and is used to straighten photographed documents.",
        [[`import cv2
import numpy as np

img = np.zeros((200, 200), np.uint8)
cv2.fillPoly(img, [np.array([[60, 40], [150, 50], [170, 170], [30, 160]])], 255)
src = np.float32([[60, 40], [150, 50], [170, 170], [30, 160]])
dst = np.float32([[0, 0], [100, 0], [100, 140], [0, 140]])
flat = cv2.warpPerspective(img, cv2.getPerspectiveTransform(src, dst), (100, 140))
print(flat.shape, (flat > 0).mean() > 0.95)

M = cv2.getRotationMatrix2D((100, 100), 90, 1.0)
print(cv2.warpAffine(img, M, (200, 200)).shape)`, `(140, 100) True
(200, 200)`]]]
    ]],
    ["Video và nhận diện", "Video and detection", [
      ["Webcam và video", "Webcam and video",
        "`VideoCapture` nhận số camera, file hoặc địa chỉ RTSP. Luôn kiểm tra `ok`, và `release` khi xong. Bản `opencv-python-headless` không có `imshow`, hợp với server.",
        "`VideoCapture` takes a camera number, a file or an RTSP address. Always check `ok` and `release` when done. The `opencv-python-headless` build has no `imshow` and suits servers.",
        [[`import cv2

cap = cv2.VideoCapture(0)
while True:
    ok, frame = cap.read()
    if not ok:
        break
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    cv2.imshow("camera", gray)
    if cv2.waitKey(1) == ord("q"):
        break
cap.release()
cv2.destroyAllWindows()`, ""]]],
      ["So khớp đặc trưng", "Matching features",
        "ORB tìm các điểm nổi bật và mô tả chúng, nên nhận ra cùng một vật dù bị xoay hay đổi cỡ. Dùng để ghép ảnh toàn cảnh, định vị vật.",
        "ORB finds distinctive points and describes them, so the same object is recognised even when rotated or scaled. It is used for panoramas and locating objects.",
        [[`import cv2
import numpy as np

rng = np.random.default_rng(1)
img = cv2.resize(rng.integers(0, 255, (30, 30), np.uint8), (300, 300), interpolation=cv2.INTER_NEAREST)
turned = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)
orb = cv2.ORB_create(500)
k1, d1 = orb.detectAndCompute(img, None)
k2, d2 = orb.detectAndCompute(turned, None)
matches = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)
print(len(matches) > 100)`, `True`]]],
      ["Chạy model deep learning", "Running deep learning models",
        "Module `dnn` chạy model ONNX mà không cần cài PyTorch. Ảnh phải được đổi kích thước, chia tỉ lệ và đổi sang RGB đúng như lúc huấn luyện. Nhận diện vật thể hiện nay thường dùng họ YOLO.",
        "The `dnn` module runs ONNX models without PyTorch. Images must be resized, scaled and converted to RGB exactly as in training. Object detection today usually relies on the YOLO family.",
        [[`import cv2

net = cv2.dnn.readNetFromONNX("classifier.onnx")
img = cv2.imread("cat.jpg")
blob = cv2.dnn.blobFromImage(img, scalefactor=1 / 255, size=(224, 224), swapRB=True)
net.setInput(blob)
scores = net.forward()[0]
print(scores.argmax())`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["BGR và RGB", "BGR and RGB",
        "OpenCV đọc ảnh theo thứ tự xanh dương, xanh lá, đỏ. Đưa thẳng vào Pillow, matplotlib hay model thì đỏ thành xanh, model đoán kém đi mà không báo lỗi.",
        "OpenCV reads images as blue, green, red. Passed straight to Pillow, matplotlib or a model, red turns blue and the model gets worse with no error.",
        [[`import cv2
import numpy as np
red = np.zeros((1, 1, 3), np.uint8)
red[..., 2] = 255
print("OpenCV:", red[0, 0].tolist())
print("RGB:   ", cv2.cvtColor(red, cv2.COLOR_BGR2RGB)[0, 0].tolist())`, `OpenCV: [0, 0, 255]
RGB:    [255, 0, 0]`]]],
      ["Phép cộng bị tràn", "Additions that wrap around",
        "Ảnh là số 8 bit. Cộng bằng NumPy thì quá 255 sẽ quay về 0, vùng sáng hóa đen. `cv2.add` dừng ở 255.",
        "Images are 8-bit numbers. Adding with NumPy wraps past 255 back to 0, turning bright areas dark. `cv2.add` stops at 255.",
        [[`import cv2
import numpy as np
pixel = np.array([[200]], np.uint8)
extra = np.array([[100]], np.uint8)
print("numpy:", (pixel + extra)[0, 0], " cv2.add:", cv2.add(pixel, extra)[0, 0])`, `numpy: 44  cv2.add: 255`]]],
      ["imread không báo lỗi", "imread doesn't raise",
        "Sai đường dẫn thì `imread` trả về `None`, lỗi hiện ra ở dòng khác nên khó tìm. Kiểm tra ngay sau khi đọc. Với đường dẫn có chữ Nhật hay chữ Việt trên Windows, đọc byte bằng Python rồi giải mã là cách chắc chắn.",
        "With a wrong path `imread` returns `None`, and the error shows up on a later line. Check right after reading. For paths with Japanese or accented characters on Windows, reading bytes in Python and decoding them always works.",
        [[`import cv2
import numpy as np

def read(path):
    try:
        data = np.fromfile(path, np.uint8)
    except FileNotFoundError:
        raise SystemExit(f"no such image: {path}")
    return cv2.imdecode(data, cv2.IMREAD_COLOR)

print(cv2.imread("missing.png"))
read("missing.png")`, `None
no such image: missing.png`]]]
    ]]
  ],
  cuda: [
    ["Khái niệm", "Concepts", [
      ["GPU khác CPU ở đâu", "How a GPU differs from a CPU",
        "CPU có ít nhân mạnh, GPU có hàng nghìn nhân yếu chạy cùng một lệnh trên nhiều dữ liệu. GPU thắng khi việc lặp lại đều đặn trên lượng dữ liệu lớn, thua khi rẽ nhánh nhiều hoặc dữ liệu nhỏ, vì chép qua lại giữa RAM và VRAM tốn thời gian.",
        "A CPU has a few strong cores; a GPU has thousands of weak ones running the same instruction on many data items. GPUs win on regular work over large data and lose on heavy branching or small data, since copying between RAM and VRAM takes time.",
        [[`nvidia-smi                    # driver, VRAM in use, running processes
nvidia-smi dmon               # live utilisation
nvcc --version                # CUDA Toolkit version, if installed`, "", "sh"]]],
      ["Driver, Toolkit, phiên bản", "Driver, Toolkit, versions",
        "Số \"CUDA Version\" trong `nvidia-smi` là bản cao nhất driver hỗ trợ, không phải bản đã cài. Driver mới chạy được chương trình build bằng CUDA cũ hơn. Dùng PyTorch thì chỉ cần driver, vì gói pip đã kèm thư viện CUDA.",
        "The \"CUDA Version\" in `nvidia-smi` is the highest the driver supports, not what is installed. Newer drivers run programs built with older CUDA. For PyTorch you need only the driver, since the pip package includes the CUDA libraries.",
        [[`import torch

print(torch.cuda.is_available(), torch.version.cuda)
print(torch.cuda.get_device_name(0))
print(torch.cuda.get_device_properties(0).total_memory / 1e9, "GB")`, ""]]],
      ["Thread, block, grid", "Threads, blocks, grids",
        "Kernel là hàm chạy trên GPU. Mỗi thread xử lý một phần dữ liệu, gom thành block, các block hợp thành grid. Thread trong cùng block chia sẻ bộ nhớ nhanh và chờ nhau được; giữa các block thì không.",
        "A kernel is a function that runs on the GPU. Each thread handles a piece of data; threads form blocks and blocks form a grid. Threads in one block share fast memory and can wait for each other; different blocks can't.",
        [[`// index of this thread across the whole grid
int i = blockIdx.x * blockDim.x + threadIdx.x;`, ""]]]
    ]],
    ["Viết kernel", "Writing kernels", [
      ["Kernel đầu tiên", "A first kernel",
        "Bốn bước: cấp phát VRAM, chép dữ liệu xuống, gọi kernel bằng `<<<số block, thread mỗi block>>>`, chép kết quả về. Phải chặn chỉ số vượt quá mảng, vì số thread thường được làm tròn lên.",
        "Four steps: allocate VRAM, copy data down, launch the kernel with `<<<blocks, threads per block>>>`, copy results back. Guard against indexes past the array, because thread counts are usually rounded up.",
        [[`#include <cstdio>
#include <vector>

__global__ void add(const float* a, const float* b, float* out, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) out[i] = a[i] + b[i];
}

int main() {
    const int n = 1000, threads = 256;
    std::vector<float> a(n, 1.0f), b(n, 2.0f), out(n);
    float *da, *db, *dout;
    cudaMalloc(&da, n * sizeof(float));
    cudaMalloc(&db, n * sizeof(float));
    cudaMalloc(&dout, n * sizeof(float));
    cudaMemcpy(da, a.data(), n * sizeof(float), cudaMemcpyHostToDevice);
    cudaMemcpy(db, b.data(), n * sizeof(float), cudaMemcpyHostToDevice);

    add<<<(n + threads - 1) / threads, threads>>>(da, db, dout, n);

    cudaMemcpy(out.data(), dout, n * sizeof(float), cudaMemcpyDeviceToHost);
    std::printf("%f\\n", out[999]);
    cudaFree(da); cudaFree(db); cudaFree(dout);
}`, ""],
        [`nvcc -O3 add.cu -o add && ./add`, "", "sh"]]],
      ["Kiểm tra lỗi", "Checking errors",
        "Hàm CUDA trả về mã lỗi chứ không ném exception. Kernel chạy bất đồng bộ nên lỗi bên trong chỉ hiện ở lời gọi sau. `CUDA_LAUNCH_BLOCKING=1` giúp tìm đúng chỗ khi debug, kể cả với PyTorch.",
        "CUDA functions return error codes rather than throwing. Kernels run asynchronously, so their errors surface at a later call. `CUDA_LAUNCH_BLOCKING=1` helps locate them while debugging, in PyTorch too.",
        [[`#include <cstdio>
#include <cstdlib>

#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \\
    std::fprintf(stderr, "%s:%d %s\\n", __FILE__, __LINE__, cudaGetErrorString(e)); \\
    std::exit(1); } } while (0)

int main() {
    float* p;
    CHECK(cudaMalloc(&p, 1024));
    CHECK(cudaDeviceSynchronize());
    CHECK(cudaFree(p));
}`, ""]]],
      ["Bộ nhớ dùng chung và atomic", "Shared memory and atomics",
        "`__shared__` là vùng nhớ nhanh của một block. `__syncthreads` bắt cả block chờ nhau. Nhiều thread cùng ghi một ô phải dùng phép atomic.",
        "`__shared__` is a block's fast memory. `__syncthreads` makes the whole block wait. When many threads write one location, use atomic operations.",
        [[`#define BINS 256

__global__ void histogram(const unsigned char* data, int n, int* bins) {
    __shared__ int local[BINS];
    if (threadIdx.x < BINS) local[threadIdx.x] = 0;     // launch with 256 threads per block
    __syncthreads();

    for (int i = blockIdx.x * blockDim.x + threadIdx.x; i < n; i += gridDim.x * blockDim.x)
        atomicAdd(&local[data[i]], 1);
    __syncthreads();

    if (threadIdx.x < BINS) atomicAdd(&bins[threadIdx.x], local[threadIdx.x]);
}`, ""]]],
      ["Dùng thư viện trước", "Use libraries first",
        "Nhân ma trận, sắp xếp, FFT đã có thư viện tối ưu sẵn: cuBLAS, Thrust, cuFFT, cuDNN. Tự viết kernel chỉ khi không có hàm phù hợp.",
        "Matrix multiplication, sorting and FFTs already have tuned libraries: cuBLAS, Thrust, cuFFT and cuDNN. Write your own kernel only when nothing fits.",
        [[`#include <cstdio>
#include <thrust/device_vector.h>
#include <thrust/reduce.h>
#include <thrust/sort.h>

int main() {
    thrust::device_vector<int> v(3);
    v[0] = 30; v[1] = 4; v[2] = 12;
    thrust::sort(v.begin(), v.end());
    int sum = thrust::reduce(v.begin(), v.end());
    std::printf("%d %d\\n", static_cast<int>(v[0]), sum);
}`, ""]]]
    ]],
    ["CUDA từ Python", "CUDA from Python", [
      ["CuPy và Numba", "CuPy and Numba",
        "CuPy có API như NumPy nhưng chạy trên GPU. Numba biên dịch hàm Python thành kernel. Cả hai không cần viết C++.",
        "CuPy mirrors the NumPy API on the GPU. Numba compiles Python functions into kernels. Neither needs C++.",
        [[`import cupy as cp

x = cp.random.rand(10_000, 1_000)
y = cp.linalg.norm(x, axis=1)
print(cp.asnumpy(y[:3]))          # copy back to the CPU`, ""]]],
      ["Đo tốc độ đúng cách", "Timing correctly",
        "Lệnh GPU trả về trước khi tính xong, nên phải `synchronize` trước khi bấm giờ. Bỏ qua lần chạy đầu vì còn khởi tạo. Nsight Systems cho biết GPU đang bận hay đang chờ dữ liệu.",
        "GPU calls return before the work is done, so `synchronize` before reading the clock. Skip the first run because of start-up cost. Nsight Systems shows whether the GPU is busy or waiting for data.",
        [[`import time
import torch

x = torch.randn(4096, 4096, device="cuda")
x @ x                              # warm up
torch.cuda.synchronize()
start = time.perf_counter()
for _ in range(10):
    x @ x
torch.cuda.synchronize()
print((time.perf_counter() - start) / 10)`, ""]]],
      ["Lỗi hay gặp", "Common errors",
        "`out of memory`: giảm batch, dùng số 16 bit, xem có process khác đang giữ VRAM. `no kernel image is available`: bản PyTorch không hỗ trợ đời GPU này. `device-side assert triggered`: thường do nhãn vượt quá số lớp, chạy lại trên CPU để thấy thông báo rõ.",
        "`out of memory`: use smaller batches or 16-bit numbers, and check for other processes holding VRAM. `no kernel image is available`: this PyTorch build doesn't support the GPU generation. `device-side assert triggered`: usually a label beyond the number of classes; rerun on the CPU for a clear message.",
        [[`CUDA_LAUNCH_BLOCKING=1 python train.py
CUDA_VISIBLE_DEVICES=1 python train.py      # use only the second GPU`, "", "sh"]]]
    ]]
  ],
  cudnn: [
    ["Dùng cuDNN", "Using cuDNN", [
      ["cuDNN nằm ở đâu", "Where cuDNN fits",
        "PyTorch gọi cuDNN cho convolution và một số phép khác, còn nhân ma trận thì dùng cuBLAS. Bạn gần như không gọi trực tiếp. Gói pip của PyTorch đã kèm sẵn, không cần cài riêng.",
        "PyTorch calls cuDNN for convolutions and some other operations, and cuBLAS for matrix multiplication. You almost never call it directly. PyTorch's pip package includes it, so nothing extra to install.",
        [[`import torch

print(torch.backends.cudnn.is_available())
print(torch.backends.cudnn.version())`, ""]]],
      ["benchmark", "benchmark",
        "Với `benchmark = True`, lần đầu gặp một kích thước đầu vào, cuDNN thử nhiều thuật toán rồi nhớ cái nhanh nhất. Có lợi khi kích thước ảnh cố định; kích thước đổi liên tục thì lại chậm đi.",
        "With `benchmark = True`, the first time cuDNN sees an input size it tries several algorithms and remembers the fastest. It helps with fixed image sizes and hurts when sizes keep changing.",
        [[`torch.backends.cudnn.benchmark = True      # fixed input size

model = model.to(memory_format=torch.channels_last)
x = x.to(memory_format=torch.channels_last)   # often faster for convolutions`, ""]]],
      ["Kết quả lặp lại được", "Reproducible results",
        "Hai lần chạy có thể lệch nhau chút ít vì thứ tự cộng số thực khác nhau. Bật chế độ xác định khi cần so sánh thí nghiệm, đổi lại chậm hơn. Khác đời GPU hoặc phiên bản thì vẫn có thể lệch.",
        "Two runs may differ slightly because floats are added in different orders. Turn on deterministic mode to compare experiments, at some cost in speed. Results may still differ between GPU generations or versions.",
        [[`import os
os.environ["CUBLAS_WORKSPACE_CONFIG"] = ":4096:8"

import torch
torch.manual_seed(42)
torch.backends.cudnn.benchmark = False
torch.use_deterministic_algorithms(True)`, ""]]],
      ["Lỗi cuDNN", "cuDNN errors",
        "`CUDNN_STATUS_NOT_INITIALIZED` hay `Unable to find a valid cuDNN algorithm` thường do hết VRAM hoặc lẫn phiên bản cuDNN trong hệ thống. Thử tắt cuDNN để biết lỗi có phải ở nó không, rồi kiểm tra `LD_LIBRARY_PATH`.",
        "`CUDNN_STATUS_NOT_INITIALIZED` or `Unable to find a valid cuDNN algorithm` usually means no VRAM left or mixed cuDNN versions on the system. Disable cuDNN to see whether it is the cause, then check `LD_LIBRARY_PATH`.",
        [[`with torch.backends.cudnn.flags(enabled=False):
    out = model(x)`, ""]]]
    ]]
  ],
  rocm: [
    ["Dùng ROCm", "Using ROCm", [
      ["Kiểm tra GPU","Checking the GPU","Đối chiếu tên GPU với bảng hỗ trợ của AMD trước, vì card không có trong bảng có thể không chạy. `amd-smi` cho xem GPU, driver và VRAM đang dùng, giống `nvidia-smi`.","First check your GPU against AMD's support table, since unlisted cards may not work. `amd-smi` shows the GPU, driver and VRAM in use, much like `nvidia-smi`.",[["amd-smi list          # detected GPUs\namd-smi monitor       # live load, VRAM, temperature\nrocminfo              # architecture name, such as gfx1201","","sh"]]],
      ["PyTorch trên GPU AMD","PyTorch on an AMD GPU","Chọn ROCm trên trang cài đặt của PyTorch để lấy đúng lệnh pip. Code vẫn viết `cuda` như cũ. `torch.version.hip` có giá trị nghĩa là đang dùng bản ROCm.","Pick ROCm on PyTorch's install page to get the right pip command. Code still says `cuda`. If `torch.version.hip` has a value, you are on the ROCm build.",[["import torch\n\nprint(torch.cuda.is_available(), torch.version.hip)\n\ndevice = \"cuda\" if torch.cuda.is_available() else \"cpu\"\nx = torch.rand(1000, 1000, device=device)\nprint((x @ x).shape)",""]]],
      ["Kernel HIP đầu tiên","A first HIP kernel","Ai biết CUDA sẽ thấy quen: chỉ khác thư viện và tiền tố `hip`. `<<<1, n>>>` nghĩa là 1 block có `n` thread, mỗi thread cộng một phần tử.","It looks familiar if you know CUDA: only the header and the `hip` prefix differ. `<<<1, n>>>` means 1 block of `n` threads, each adding one element.",[["#include <hip/hip_runtime.h>\n#include <cstdio>\n\n__global__ void add(const float* a, const float* b, float* out) {\n    int i = threadIdx.x;\n    out[i] = a[i] + b[i];\n}\n\nint main() {\n    const int n = 4;\n    float a[n] = {1, 2, 3, 4}, b[n] = {10, 20, 30, 40}, out[n];\n    float *da, *db, *dout;\n    hipMalloc((void**)&da, sizeof(a));\n    hipMalloc((void**)&db, sizeof(b));\n    hipMalloc((void**)&dout, sizeof(out));\n    hipMemcpy(da, a, sizeof(a), hipMemcpyHostToDevice);\n    hipMemcpy(db, b, sizeof(b), hipMemcpyHostToDevice);\n\n    add<<<1, n>>>(da, db, dout);\n\n    hipMemcpy(out, dout, sizeof(out), hipMemcpyDeviceToHost);\n    for (float v : out) printf(\"%g \", v);\n    hipFree(da); hipFree(db); hipFree(dout);\n}","11 22 33 44"],["hipcc add.cpp -o add && ./add","","sh"]]],
      ["Chuyển code từ CUDA","Porting from CUDA","`hipify-perl` thay tên hàm bằng cách tìm và thay chữ, hợp với file đơn giản. `hipify-clang` phân tích code thật nên chính xác hơn. Phần dùng thư viện riêng của NVIDIA phải sửa tay.","`hipify-perl` swaps names by text replacement, fine for simple files. `hipify-clang` parses the code, so it is more accurate. Parts that rely on NVIDIA-only libraries need manual work.",[["hipify-perl add.cu > add.cpp\nhipcc add.cpp -o add","","sh"]]]
    ]]
  ],
  openvino: [
    ["Dùng OpenVINO", "Using OpenVINO", [
      ["Xem máy có chip nào","Listing devices","Cài bằng pip là chạy được ngay trên CPU. GPU và NPU cần thêm driver của Intel. Danh sách in ra tùy từng máy.","A pip install runs on the CPU right away. GPU and NPU need Intel's drivers. The list printed depends on the machine.",[["pip install openvino","","sh"],["import openvino as ov\n\ncore = ov.Core()\nfor name in core.available_devices:\n    print(name, core.get_property(name, \"FULL_DEVICE_NAME\"))",""]]],
      ["Chuyển và chạy model","Converting and running a model","`convert_model` nhận thẳng model PyTorch kèm một đầu vào mẫu. Lưu lại bằng `save_model`, lần sau chỉ cần đọc file. Đổi `\"CPU\"` thành `\"GPU\"`, `\"NPU\"` hoặc `\"AUTO\"` là đổi chip.","`convert_model` takes a PyTorch model plus a sample input. Store it with `save_model` and read the file next time. Change `\"CPU\"` to `\"GPU\"`, `\"NPU\"` or `\"AUTO\"` to switch chips.",[["import openvino as ov\nimport torch\n\nnet = torch.nn.Sequential(torch.nn.Linear(4, 8), torch.nn.ReLU(), torch.nn.Linear(8, 2)).eval()\nsample = torch.randn(1, 4)\n\nmodel = ov.convert_model(net, example_input=sample)\nov.save_model(model, \"net.xml\")\n\ncompiled = ov.Core().compile_model(\"net.xml\", \"CPU\")\nprint(compiled(sample.numpy())[0].shape)","(1, 2)"]]],
      ["Chạy LLM trên laptop","Running an LLM on a laptop","Optimum tải model từ Hugging Face và nén trọng số xuống INT4, rồi OpenVINO GenAI chạy nó. Tham số cuối chọn chip.","Optimum downloads a model from Hugging Face and shrinks its weights to INT4, then OpenVINO GenAI runs it. The last argument picks the chip.",[["pip install openvino-genai \"optimum-intel[openvino]\"\noptimum-cli export openvino --model TinyLlama/TinyLlama-1.1B-Chat-v1.0 --weight-format int4 tinyllama","","sh"],["import openvino_genai as ov_genai\n\npipe = ov_genai.LLMPipeline(\"tinyllama\", \"CPU\")\nprint(pipe.generate(\"What is OpenVINO?\", max_new_tokens=100))",""]]]
    ]]
  ],
  tensorrt: [
    ["Từ model tới engine", "From model to engine", [
      ["Quy trình", "The workflow",
        "Huấn luyện bằng PyTorch, xuất ONNX, build thành engine cho đúng loại GPU, rồi chạy engine. TensorRT chỉ dùng để suy luận. Với LLM thì dùng TensorRT-LLM, là dự án riêng.",
        "Train in PyTorch, export to ONNX, build an engine for that GPU type, then run it. TensorRT is for inference only. For LLMs use TensorRT-LLM, a separate project.",
        [[`trtexec --onnx=model.onnx --saveEngine=model.engine --fp16
trtexec --loadEngine=model.engine        # measure latency and throughput`, "", "sh"]]],
      ["Độ chính xác số", "Numeric precision",
        "FP16 gần như không mất độ chính xác và là lựa chọn đầu tiên. INT8 nhanh hơn nữa nhưng cần dữ liệu hiệu chuẩn, và phải đo lại kết quả trên tập kiểm tra.",
        "FP16 loses almost no accuracy and is the first choice. INT8 is faster still but needs calibration data, and results must be measured again on a test set.",
        [[`import modelopt.torch.quantization as mtq

def calibrate(m):
    for x, _ in calibration_loader:
        m(x.cuda())

model = mtq.quantize(model, mtq.INT8_DEFAULT_CFG, calibrate)
torch.onnx.export(model, (example,), "model_int8.onnx")`, ""]]],
      ["Batch và kích thước động", "Dynamic batches and shapes",
        "Mặc định engine cố định kích thước đầu vào. Muốn thay đổi thì khai khoảng nhỏ nhất, hay dùng nhất, lớn nhất. Khoảng càng rộng càng khó tối ưu.",
        "By default an engine has a fixed input size. To vary it, declare minimum, typical and maximum shapes. The wider the range, the harder it is to optimise.",
        [[`trtexec --onnx=model.onnx --saveEngine=model.engine --fp16 --minShapes=input:1x3x224x224 --optShapes=input:8x3x224x224 --maxShapes=input:32x3x224x224`, "", "sh"]]],
      ["Cách dễ hơn", "Easier routes",
        "Torch-TensorRT dùng ngay trong PyTorch và để lại phần không hỗ trợ cho PyTorch chạy. ONNX Runtime có sẵn TensorRT làm một lựa chọn tăng tốc. Hãy thử hai cách này trước khi dùng API gốc.",
        "Torch-TensorRT works inside PyTorch and leaves unsupported parts to PyTorch. ONNX Runtime offers TensorRT as an execution provider. Try these before the native API.",
        [[`import torch
import torch_tensorrt

fast = torch.compile(model.eval().cuda(), backend="tensorrt")

import onnxruntime as ort
session = ort.InferenceSession("model.onnx", providers=[
    "TensorrtExecutionProvider", "CUDAExecutionProvider", "CPUExecutionProvider",
])`, ""]]],
      ["Lỗi hay gặp", "Common problems",
        "Engine gắn với đời GPU và phiên bản TensorRT, đổi một trong hai thì phải build lại. Operator không được hỗ trợ thì đổi opset, viết lại đoạn đó bằng phép có sẵn, hoặc để PyTorch chạy phần ấy. Dùng Polygraphy để so kết quả với bản gốc.",
        "An engine is tied to the GPU generation and TensorRT version; change either and rebuild. For unsupported operators try another opset, rewrite the part with supported operations, or let PyTorch run it. Polygraphy compares results with the original.",
        [[`polygraphy run model.onnx --trt --onnxrt`, "", "sh"]]]
    ]]
  ],
  miniconda: [
    ["Dùng Miniconda", "Using Miniconda", [
      ["Cài và giữ base sạch","Installing and keeping base clean","Trên Windows tải file cài từ trang chủ, còn Linux chạy script. Tắt tự bật `base` để terminal mở ra như bình thường.","On Windows, download the installer from the website; on Linux, run the script. Turn off automatic `base` activation so your terminal opens as usual.",[["curl -O https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh\nbash Miniconda3-latest-Linux-x86_64.sh\nconda config --set auto_activate_base false","","sh"]]],
      ["Môi trường cho từng dự án","One environment per project","Chọn luôn phiên bản Python lúc tạo. Đây là điều venv không làm được.","Choose the Python version as you create it, which venv can't do.",[["conda create -n shop python=3.12\nconda activate shop\nconda install pandas\nconda deactivate","","sh"]]],
      ["Dọn đĩa","Freeing disk space","conda giữ lại mọi gói đã tải. Lâu lâu dọn cache và xóa môi trường không dùng nữa.","conda keeps every package it downloads. Now and then, clear the cache and remove environments you no longer use.",[["conda env list\nconda env remove -n shop\nconda clean --all","","sh"]]]
    ]]
  ],
  anaconda: [
    ["Môi trường", "Environments", [
      ["conda, Miniconda, Miniforge", "conda, Miniconda, Miniforge",
        "Anaconda cài sẵn hàng trăm gói, Miniconda chỉ có conda, Miniforge giống Miniconda nhưng lấy gói từ conda-forge. Kho mặc định của Anaconda thu phí với tổ chức trên 200 người, còn conda-forge thì miễn phí.",
        "Anaconda ships hundreds of packages, Miniconda only conda, and Miniforge is like Miniconda but uses conda-forge. Anaconda's default repository charges organisations of more than 200 people; conda-forge is free.",
        [[`conda --version
conda config --add channels conda-forge
conda config --set channel_priority strict`, "", "sh"]]],
      ["Tạo và dùng môi trường", "Creating and using environments",
        "Mỗi dự án một môi trường riêng để phiên bản không đụng nhau. Đừng cài gì vào `base`. Khác với venv, conda cài được cả phiên bản Python và thư viện C như CUDA, GDAL.",
        "Give each project its own environment so versions don't clash. Don't install into `base`. Unlike venv, conda also installs Python versions and C libraries such as CUDA and GDAL.",
        [[`conda create -n vision python=3.12 numpy pandas
conda activate vision
conda install scikit-learn
conda env list
conda env remove -n vision`, "", "sh"]]],
      ["environment.yml", "environment.yml",
        "Ghi lại môi trường để người khác dựng lại. `--from-history` chỉ ghi gói bạn chủ động cài, nên dùng được trên hệ điều hành khác.",
        "Records an environment so others can recreate it. `--from-history` lists only packages you asked for, so it works on other operating systems.",
        [[`conda env export --from-history > environment.yml
conda env create -f environment.yml
conda env update -f environment.yml --prune`, "", "sh"]]],
      ["Dùng chung với pip", "Using pip alongside",
        "Cài bằng conda trước, pip sau cùng, vì conda không biết pip đã thay đổi gì. PyTorch từ bản 2.6 không còn phát hành qua kênh conda chính thức, nên cài bằng pip trong môi trường conda.",
        "Install with conda first and pip last, because conda doesn't know what pip changed. Since version 2.6 PyTorch no longer publishes to its official conda channel, so install it with pip inside the conda environment.",
        [[`conda activate vision
python -m pip install torch torchvision
conda list | grep pypi`, "", "sh"]]],
      ["Dùng Navigator thay cho gõ lệnh","Using Navigator instead of commands","Mở Anaconda Navigator từ menu Start. Trang Home có các app, bấm Launch để mở hoặc Install để cài. Trang Environments để tạo môi trường và cài gói. Nhớ chọn đúng môi trường ở trang Home trước khi mở app. Với Miniconda thì cài thêm bằng lệnh dưới.","Open Anaconda Navigator from the Start menu. The Home page lists apps: press Launch to open or Install to add one. Use the Environments page to create environments and install packages. Pick the right environment on Home before opening an app. With Miniconda, add it with the command below.",[["conda install -n base anaconda-navigator\nanaconda-navigator","","sh"]]],
      ["Có cần conda không", "Do you need conda",
        "Chỉ dùng gói Python thì `uv` hoặc venv nhẹ và nhanh hơn. Chọn conda khi cần thư viện ngoài Python, nhất là trong khoa học và địa lý. Pixi là lựa chọn mới dùng cùng kho conda-forge và có lock file.",
        "For Python packages only, `uv` or venv is lighter and faster. Choose conda when you need non-Python libraries, especially in science and geography. Pixi is a newer option using conda-forge with a lock file.",
        [[`uv venv && uv pip install numpy pandas
pixi init && pixi add python numpy gdal`, "", "sh"]]]
    ]]
  ],
  html: [
    ["Cấu trúc trang", "Page structure", [
      ["Khung của một trang", "The page skeleton",
        "`head` chứa thông tin về trang, `body` chứa phần người xem thấy. Thiếu `meta viewport` thì điện thoại thu nhỏ cả trang như màn hình máy tính. `lang` giúp trình đọc màn hình đọc đúng giọng.",
        "`head` holds information about the page and `body` holds what people see. Without `meta viewport`, phones shrink the page as if it were a desktop screen. `lang` lets screen readers pick the right voice.",
        [[`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello</h1>
  <script src="app.js" defer></script>
</body>
</html>`, ""]]],
      ["HTML có ngữ nghĩa", "Semantic HTML",
        "Chọn thẻ theo ý nghĩa, không theo hình dáng. `button`, `nav`, `main` tự có hành vi bàn phím hoặc vai trò cho trình đọc màn hình, còn `div` thì không.",
        "Pick tags for meaning, not looks. `button`, `nav` and `main` come with keyboard behaviour or screen reader roles; a `div` has neither.",
        [[`<header>
  <nav aria-label="Main"><a href="/">Home</a> <a href="/about">About</a></nav>
</header>
<main>
  <article>
    <h1>Trains in Japan</h1>
    <p>Most lines have a letter and a colour.</p>
  </article>
</main>
<footer>Contact us</footer>`, ""]]],
      ["Link và ảnh", "Links and images",
        "`a` dẫn sang trang khác, `button` làm một việc ngay tại trang. `alt` mô tả ảnh cho người không thấy ảnh; ảnh chỉ để trang trí thì để `alt` rỗng. Ghi `width` và `height` để trang không giật khi ảnh tải xong.",
        "Use `a` to go to another page and `button` to do something on this one. `alt` describes the image to people who can't see it; leave it empty for pure decoration. Set `width` and `height` so the page doesn't jump when the image arrives.",
        [[`<a href="/lines/yamanote">Yamanote line</a>

<img src="map.webp" alt="Map of the Yamanote line"
     width="800" height="450" loading="lazy">`, ""]]]
    ]],
    ["Form và bảng", "Forms and tables", [
      ["Form", "Forms",
        "Mỗi `input` cần một `label`, bấm vào chữ là con trỏ nhảy vào ô. `name` là tên gửi lên server, thiếu nó thì ô đó không được gửi. `type` đúng giúp điện thoại hiện đúng bàn phím. Server vẫn phải kiểm tra lại dữ liệu.",
        "Every `input` needs a `label`; clicking the text focuses the field. `name` is the key sent to the server, and a field without it isn't sent. The right `type` brings up the right phone keyboard. The server must still check the data.",
        [[`<form action="/contact" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label for="message">Message</label>
  <textarea id="message" name="message" maxlength="500"></textarea>

  <button>Send</button>
</form>`, ""]]],
      ["Bảng", "Tables",
        "Dùng `table` cho dữ liệu có hàng và cột, đừng dùng để chia bố cục trang. `th` với `scope` cho biết ô tiêu đề thuộc về cột hay hàng.",
        "Use `table` for data with rows and columns, never for page layout. `th` with `scope` says whether a heading belongs to a column or a row.",
        [[`<table>
  <caption>Ticket prices</caption>
  <thead>
    <tr><th scope="col">Type</th><th scope="col">Price</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Adult</th><td>200</td></tr>
    <tr><th scope="row">Child</th><td>100</td></tr>
  </tbody>
</table>`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["div giả làm nút", "A div posing as a button",
        "`div` gắn `onclick` vẫn bấm được bằng chuột nên dễ tưởng là ổn. Nhưng phím Tab không tới được, Enter không chạy, trình đọc màn hình không biết đó là nút. Đổi sang `button` là có đủ.",
        "A `div` with `onclick` works with a mouse, so it looks fine. But Tab skips it, Enter does nothing and screen readers don't know it's a button. Switching to `button` gives you all of that.",
        [[`<!-- mouse only -->
<div class="btn" onclick="save()">Save</div>

<!-- mouse, keyboard and screen reader -->
<button type="button" class="btn" onclick="save()">Save</button>`, ""]]],
      ["id trùng nhau", "Duplicate ids",
        "AI hay chép một khối thành nhiều bản mà quên đổi `id`. Trình duyệt không báo lỗi, nhưng `label` và `querySelector` chỉ nhắm tới phần tử đầu tiên. Dùng chung thì để `class`.",
        "AI often copies a block several times and forgets to change the `id`. The browser reports nothing, but `label` and `querySelector` only reach the first one. Use a `class` for anything shared.",
        [[`<!-- both labels focus the first field -->
<label for="qty">Apples</label>  <input id="qty" name="apples">
<label for="qty">Oranges</label> <input id="qty" name="oranges">

<!-- fixed -->
<label for="qty-apples">Apples</label>   <input id="qty-apples" name="apples">
<label for="qty-oranges">Oranges</label> <input id="qty-oranges" name="oranges">`, ""]]]
    ]]
  ],
  css: [
    ["Nền tảng", "Basics", [
      ["Selector", "Selectors",
        "Selector chọn phần tử, phần trong ngoặc nhọn nói nó trông ra sao. Ưu tiên `class`: dùng lại được và dễ ghi đè. `:hover` và `:focus-visible` là trạng thái khi rê chuột và khi đi bằng bàn phím.",
        "A selector picks elements, and the braces say how they look. Prefer classes: they're reusable and easy to override. `:hover` and `:focus-visible` cover the mouse and the keyboard.",
        [[`h1 { font-size: 2rem; }              /* every h1 */
.card { padding: 16px; }             /* class="card" */
.card > a { color: teal; }           /* links directly inside a card */

button:hover { background: #eee; }
button:focus-visible { outline: 3px solid teal; }`, ""]]],
      ["Box model", "The box model",
        "Mỗi phần tử là một cái hộp: nội dung, `padding`, `border`, rồi `margin` bên ngoài. Mặc định `width` chỉ tính nội dung, nên thêm `padding` là hộp phình ra. `border-box` tính gộp cả `padding` và `border`.",
        "Every element is a box: content, `padding`, `border`, then `margin` outside. By default `width` covers only the content, so adding `padding` makes the box bigger. `border-box` includes `padding` and `border`.",
        [[`.a { width: 200px; padding: 20px; }                          /* 240px wide */
.b { width: 200px; padding: 20px; box-sizing: border-box; }  /* 200px wide */

/* most projects start with this */
*, *::before, *::after { box-sizing: border-box; }`, ""]]],
      ["Cascade và biến CSS", "The cascade and variables",
        "Khi nhiều rule cùng nhắm một phần tử, trình duyệt xét layer, rồi specificity, rồi thứ tự. Giữ selector đơn giản để khỏi cần `!important`. Biến CSS kế thừa theo cây DOM nên đổi theme chỉ cần đổi ở gốc.",
        "When several rules hit one element, the browser compares layers, then specificity, then order. Keep selectors simple and you won't need `!important`. CSS variables inherit through the DOM, so a theme changes at the root.",
        [[`:root { --bg: #fff; --text: #111; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #0a0a0b; --text: #eee; }
}
body { background: var(--bg); color: var(--text); }`, ""]]]
    ]],
    ["Bố cục", "Layout", [
      ["Flexbox và Grid", "Flexbox and Grid",
        "Flexbox xếp theo một chiều: thanh menu, hàng nút. Grid xếp theo hai chiều: khung trang, lưới thẻ. `auto-fit` với `minmax` cho lưới tự đổi số cột mà không cần media query.",
        "Flexbox lays out one dimension, such as menus and button rows. Grid handles two, such as page frames and card grids. `auto-fit` with `minmax` changes the column count without media queries.",
        [[`.menu { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}`, ""]]],
      ["Màn hình lớn nhỏ", "Large and small screens",
        "Viết cho điện thoại trước, rồi thêm media query cho màn hình rộng. `rem` theo cỡ chữ người dùng đặt, `px` thì không. Container query xét bề rộng của khối cha thay vì cả màn hình, hợp với thẻ đặt ở nhiều chỗ.",
        "Write for phones first, then add media queries for wide screens. `rem` follows the user's font size and `px` doesn't. A container query looks at the parent's width instead of the screen, which suits cards used in several places.",
        [[`.page { padding: 1rem; }
@media (min-width: 48rem) {
  .page { display: grid; grid-template-columns: 16rem 1fr; gap: 2rem; }
}

.slot { container-type: inline-size; }
@container (min-width: 25rem) {
  .card { display: flex; gap: 1rem; }
}`, ""]]],
      ["Chuyển động", "Motion",
        "`transition` làm mượt lúc đổi trạng thái. Nên chuyển động bằng `transform` và `opacity` vì trình duyệt không phải tính lại bố cục. Tôn trọng người đã tắt hiệu ứng trong hệ điều hành.",
        "`transition` smooths a change of state. Animate `transform` and `opacity`, since the browser doesn't have to redo the layout. Respect people who turned motion off in their system.",
        [[`.card { transition: transform 150ms ease-out; }
.card:hover { transform: translateY(-4px); }

@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Layout vỡ khi chữ dài", "Layouts that break on long text",
        "AI thường thử với chữ ngắn. Phần tử con của flex mặc định không co nhỏ hơn nội dung, nên một tên file dài đẩy tràn cả trang. Thử với tên thật dài, danh sách rỗng và màn hình 375px.",
        "AI usually tries short text. A flex child won't shrink below its content by default, so one long file name overflows the page. Test with a very long name, an empty list and a 375px screen.",
        [[`.row { display: flex; gap: 12px; }
.row .name {
  flex: 1;
  min-width: 0;                /* the missing line */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}`, ""]]],
      ["!important chồng nhau", "Stacked !important",
        "Thấy style không ăn, AI hay thêm `!important`. Lần sau muốn đổi lại phải thêm một cái nữa. Mở DevTools xem rule nào đang thắng, rồi hạ specificity của rule đó xuống.",
        "When a style doesn't apply, AI tends to add `!important`, and the next change needs another one. Open DevTools to see which rule wins, then lower that rule's specificity.",
        [[`/* an id beats any class, so the fix was forced */
#sidebar .link { color: gray; }
.link.active { color: teal !important; }

/* same weight or higher, no force needed */
.link { color: gray; }
.link.active { color: teal; }`, ""]]]
    ]]
  ],
  "tailwind": [
    ["Dùng Tailwind", "Using Tailwind", [
      ["Utility và biến thể", "Utilities and variants",
        "Mỗi class là một khai báo CSS. Tiền tố như `hover:`, `md:`, `dark:` đặt điều kiện. Viết cho điện thoại trước, `md:` nghĩa là từ 768px trở lên.",
        "Each class is one CSS declaration. Prefixes such as `hover:`, `md:` and `dark:` add conditions. Write for phones first: `md:` means 768px and wider.",
        [[`<div class="grid gap-4 p-4 md:grid-cols-3">
  <a class="rounded border p-4 hover:bg-gray-100 dark:hover:bg-gray-800" href="/docs">Docs</a>
</div>`, ""]]],
      ["Cấu hình bằng CSS", "Configuring in CSS",
        "Từ bản 4, cấu hình nằm ngay trong file CSS. Biến khai báo trong `@theme` sinh ra class tương ứng, ví dụ `--color-brand` cho ra `bg-brand`, `text-brand`.",
        "Since version 4, configuration lives in the CSS file. Variables in `@theme` generate matching classes: `--color-brand` gives you `bg-brand` and `text-brand`.",
        [[`@import "tailwindcss";

@theme {
  --color-brand: #5a8f3c;
  --font-sans: "Inter", sans-serif;
}`, ""]]],
      ["Tên class phải viết đủ", "Write class names in full",
        "Tailwind quét mã nguồn dưới dạng text, nên tên class ghép chuỗi sẽ không được sinh ra. Dùng bảng ánh xạ. Đoạn lặp nhiều thì tách thành component thay vì gom bằng `@apply`.",
        "Tailwind scans source as plain text, so concatenated class names are never generated. Use a lookup table. Extract repeated markup into components rather than reaching for `@apply`.",
        [[`// not generated: \`bg-\${color}-500\`
const tone = { ok: "bg-green-500", error: "bg-red-500" };
const Badge = ({ kind, children }) => <span className={\`px-2 \${tone[kind]}\`}>{children}</span>;`, ""]]]
    ]]
  ],
  "sass": [
    ["Dùng Sass", "Using Sass", [
      ["Biến, lồng nhau, mixin", "Variables, nesting, mixins",
        "Biến Sass được thay lúc biên dịch, còn biến CSS đổi được lúc chạy. Lồng tối đa hai, ba tầng, sâu hơn sẽ làm specificity tăng và khó ghi đè.",
        "Sass variables are resolved at compile time, while CSS variables can change at runtime. Nest two or three levels at most; deeper nesting raises specificity and is hard to override.",
        [[`$gap: 16px;

@mixin card($padding: $gap) {
  padding: $padding;
  border: 1px solid #ddd;
}

.post {
  @include card;
  &:hover { border-color: #333; }
  .title { font-weight: 700; }
}`, ""]]],
      ["Module với @use", "Modules with @use",
        "`@use` nạp file theo namespace và chỉ nạp một lần. `@import` cũ đưa mọi thứ vào phạm vi toàn cục và đã bị Sass đánh dấu deprecated.",
        "`@use` loads a file once under a namespace. The old `@import` puts everything in the global scope and is deprecated by Sass.",
        [[`// _tokens.scss
$brand: #5a8f3c;

// main.scss
@use "tokens";
@use "sass:color";
.button { background: tokens.$brand; }
.button:hover { background: color.adjust(tokens.$brand, $lightness: -10%); }`, ""]]],
      ["Vòng lặp sinh class", "Generating classes",
        "`@each` duyệt map để sinh nhiều class cùng dạng. Kiểm tra kích thước file CSS đầu ra vì vòng lặp lồng nhau phình rất nhanh.",
        "`@each` walks a map to produce similar classes. Check the size of the compiled CSS, since nested loops grow quickly.",
        [[`$tones: (ok: #2e7d32, error: #c62828);

@each $name, $value in $tones {
  .badge-#{$name} { background: $value; }
}`, ""],
        [`sass --watch src/main.scss dist/main.css --style=compressed`, "", "sh"]]]
    ]]
  ],
  "bootstrap": [
    ["Dùng Bootstrap", "Using Bootstrap", [
      ["Lưới 12 cột", "The 12-column grid",
        "`row` chia 12 phần, `col-md-4` chiếm 4 phần từ breakpoint `md`. Dưới mức đó cột tự xếp dọc.",
        "A `row` has 12 parts and `col-md-4` takes 4 of them from the `md` breakpoint up. Below that, columns stack.",
        [[`<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-8">Content</div>
    <div class="col-12 col-md-4">Sidebar</div>
  </div>
</div>`, ""]]],
      ["Component có JavaScript", "Components with JavaScript",
        "Modal, dropdown, collapse điều khiển bằng thuộc tính `data-bs-*`, không cần viết JavaScript. Nhớ nạp `bootstrap.bundle.min.js`, bản này đã gồm Popper.",
        "Modals, dropdowns and collapses are driven by `data-bs-*` attributes with no JavaScript of your own. Load `bootstrap.bundle.min.js`, which already includes Popper.",
        [[`<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#confirm">Delete</button>
<div class="modal fade" id="confirm" tabindex="-1">
  <div class="modal-dialog"><div class="modal-content p-3">Are you sure?</div></div>
</div>`, ""]]],
      ["Đổi giao diện qua biến Sass", "Theming through Sass variables",
        "Ghi đè biến trước khi nạp Bootstrap. Chỉ nạp phần cần dùng để giảm CSS.",
        "Override variables before loading Bootstrap. Import only the parts you use to cut the CSS size.",
        [[`$primary: #5a8f3c;
$border-radius: 0;
@import "bootstrap/scss/bootstrap";`, ""]]]
    ]]
  ],
  "mui": [
    ["Dùng Material UI", "Using Material UI", [
      ["Component và prop sx", "Components and the sx prop",
        "`sx` nhận CSS kèm token của theme: `p: 2` là 16px, `color: \"primary.main\"` lấy màu từ theme. Hợp cho chỉnh lẻ, style dùng lại thì viết bằng `styled`.",
        "`sx` takes CSS plus theme tokens: `p: 2` is 16px and `color: \"primary.main\"` reads the theme. It suits one-off tweaks; use `styled` for reusable styles.",
        [[`import { Button, Stack, TextField } from "@mui/material";

export function Login() {
  return (
    <Stack spacing={2} sx={{ maxWidth: 360, p: 2 }}>
      <TextField label="Email" type="email" />
      <Button variant="contained">Sign in</Button>
    </Stack>
  );
}`, ""]]],
      ["Theme tập trung", "A central theme",
        "Khai báo màu, chữ, mặc định của component một nơi rồi bọc app bằng `ThemeProvider`. Sửa ở `components` để khỏi lặp lại `sx` khắp nơi.",
        "Declare colours, type and component defaults in one place and wrap the app in `ThemeProvider`. Edit `components` instead of repeating `sx` everywhere.",
        [[`const theme = createTheme({
  palette: { mode: "dark", primary: { main: "#8bc34a" } },
  shape: { borderRadius: 0 },
  components: { MuiButton: { defaultProps: { disableElevation: true } } }
});`, ""]]]
    ]]
  ],
  "react": [
    ["Component và state", "Components and state", [
      ["Component, props, danh sách", "Components, props, lists",
        "Component là hàm nhận props và trả về JSX. Danh sách cần `key` ổn định, thường là id. Dùng index làm key sẽ khiến state gắn nhầm dòng khi thêm, xóa hoặc sắp xếp lại.",
        "A component is a function from props to JSX. Lists need stable `key`s, usually an id. Using the index attaches state to the wrong row when items are added, removed or reordered.",
        [[`function Todo({ title, done }) {
  return <li className={done ? "done" : ""}>{title}</li>;
}

function TodoList({ items }) {
  if (items.length === 0) return <p>Nothing to do.</p>;
  return <ul>{items.map((t) => <Todo key={t.id} {...t} />)}</ul>;
}`, ""]]],
      ["useState", "useState",
        "Không sửa trực tiếp state, luôn tạo giá trị mới. Khi giá trị mới phụ thuộc giá trị cũ thì truyền một hàm, vì React gộp nhiều lần cập nhật lại.",
        "Never mutate state; create a new value. When the new value depends on the old one, pass a function, because React batches updates.",
        [[`const [items, setItems] = useState([]);

const add = (title) => setItems((old) => [...old, { id: crypto.randomUUID(), title }]);
const toggle = (id) => setItems((old) => old.map((t) => t.id === id ? { ...t, done: !t.done } : t));
const left = items.filter((t) => !t.done).length;   // derive it, don't store it`, ""]]],
      ["useEffect", "useEffect",
        "Effect dùng để đồng bộ với thứ nằm ngoài React: mạng, timer, DOM API. Trả về hàm dọn dẹp. Giá trị tính được từ props và state thì tính luôn khi render, không cần effect.",
        "Effects synchronise with things outside React: network, timers, DOM APIs. Return a cleanup function. Values you can compute from props and state belong in render, not an effect.",
        [[`useEffect(() => {
  const control = new AbortController();
  fetch(\`/api/users/\${id}\`, { signal: control.signal })
    .then((r) => r.json()).then(setUser)
    .catch((e) => { if (e.name !== "AbortError") setError(e); });
  return () => control.abort();
}, [id]);`, ""]]]
    ]],
    ["Tổ chức app", "Structuring an app", [
      ["Hook riêng", "Custom hooks",
        "Tách logic dùng lại vào hàm bắt đầu bằng `use`. Hook chỉ được gọi ở cấp cao nhất của component, không gọi trong `if` hay vòng lặp.",
        "Move reusable logic into functions that start with `use`. Call hooks only at the top level of a component, never inside an `if` or a loop.",
        [[`function useDebounced(value, delay = 300) {
  const [slow, setSlow] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setSlow(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return slow;
}`, ""]]],
      ["Context", "Context",
        "Context truyền giá trị xuống sâu mà không qua từng tầng props: theme, ngôn ngữ, người dùng. Mọi component đọc context đều render lại khi giá trị đổi, nên không để state đổi liên tục vào đó.",
        "Context passes values deep without threading props: theme, language, user. Every reader re-renders when the value changes, so keep fast-changing state out of it.",
        [[`const Theme = createContext("dark");

function App() {
  return <Theme value="light"><Toolbar /></Theme>;   // React 19
}
function Toolbar() {
  const theme = useContext(Theme);
  return <div data-theme={theme}>...</div>;
}`, ""]]],
      ["Hiệu năng", "Performance",
        "Đo bằng React DevTools Profiler trước khi tối ưu. Cách rẻ nhất là hạ state xuống gần nơi dùng. React Compiler tự memo hóa, nên dự án có bật nó ít khi cần `useMemo` và `memo` viết tay.",
        "Measure with the React DevTools Profiler first. The cheapest fix is moving state closer to where it's used. React Compiler memoises automatically, so projects using it rarely need manual `useMemo` or `memo`.",
        [[`const Row = memo(function Row({ item, onPick }) {
  return <li onClick={() => onPick(item.id)}>{item.name}</li>;
});

const sorted = useMemo(() => items.toSorted(byName), [items]);
const Chart = lazy(() => import("./Chart"));   // loaded only when rendered`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Effect thừa", "Unneeded effects",
        "Đây là lỗi AI viết React hay mắc nhất: lưu một giá trị tính được vào state rồi đồng bộ bằng effect. Kết quả là render hai lần và có lúc hiện số cũ. Tính thẳng khi render.",
        "This is the most common flaw in AI-written React: storing a computable value in state and syncing it with an effect. It renders twice and briefly shows the old number. Compute it during render.",
        [[`// before
const [total, setTotal] = useState(0);
useEffect(() => { setTotal(items.reduce((s, i) => s + i.price, 0)); }, [items]);

// after
const total = items.reduce((s, i) => s + i.price, 0);`, ""]]],
      ["Giá trị cũ trong closure", "Stale values in closures",
        "Timer giữ `count` của lần render đầu, nên số đứng ở 1. Dòng `eslint-disable` cạnh mảng dependency gần như luôn che một lỗi kiểu này.",
        "The timer keeps `count` from the first render, so the number stops at 1. An `eslint-disable` next to a dependency array almost always hides a bug like this.",
        [[`useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000);      // always 0 + 1
  return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

const id = setInterval(() => setCount((c) => c + 1), 1000);     // correct`, ""]]],
      ["Vòng lặp gọi API", "Endless requests",
        "Object tạo trong component là object mới ở mỗi lần render, nên effect phụ thuộc vào nó chạy mãi. Mở tab Network: thấy cùng một request lặp lại không ngừng là gặp lỗi này.",
        "An object created in a component is new on every render, so an effect depending on it runs forever. Open the Network tab: the same request repeating nonstop is this bug.",
        [[`const filter = { status };                                  // new object each render
useEffect(() => { load(filter).then(setRows); }, [filter]); // loops

useEffect(() => { load({ status }).then(setRows); }, [status]);`, ""]]]
    ]]
  ],
  "vue": [
    ["Dùng Vue", "Using Vue", [
      ["ref và computed", "ref and computed",
        "`ref` bọc một giá trị để Vue theo dõi, trong script đọc qua `.value`, trong template thì không cần. `computed` cache lại tới khi dữ liệu nguồn đổi.",
        "`ref` wraps a value so Vue can track it; read `.value` in script but not in templates. `computed` caches until its sources change.",
        [[`<script setup>
import { ref, computed } from "vue";
const items = ref([]);
const left = computed(() => items.value.filter((t) => !t.done).length);
const add = (title) => items.value.push({ id: Date.now(), title, done: false });
</script>

<template>
  <li v-for="t in items" :key="t.id">
    <input type="checkbox" v-model="t.done"> {{ t.title }}
  </li>
  <p v-if="left === 0">All done.</p>
</template>`, ""]]],
      ["Props và emit", "Props and emits",
        "Dữ liệu đi xuống bằng props, sự kiện đi lên bằng emit. `defineModel` gộp cả hai để component hỗ trợ `v-model`.",
        "Data flows down through props and events go up through emits. `defineModel` combines both so a component supports `v-model`.",
        [[`<script setup>
const props = defineProps({ label: { type: String, required: true } });
const emit = defineEmits(["submit"]);
const text = defineModel();
</script>

<template>
  <label>{{ props.label }} <input v-model="text" @keyup.enter="emit('submit')"></label>
</template>`, ""]]],
      ["Composable và watch", "Composables and watch",
        "Composable là hàm dùng lại logic có state, tương đương hook của React nhưng chỉ chạy một lần khi setup. `watch` dùng cho side effect, đừng dùng để tính giá trị.",
        "A composable is a function that reuses stateful logic, like a React hook but run once at setup. Use `watch` for side effects, not to compute values.",
        [[`export function useUser(id) {
  const user = ref(null);
  watch(id, async (value, _, onCleanup) => {
    const control = new AbortController();
    onCleanup(() => control.abort());
    user.value = await (await fetch(\`/api/users/\${value}\`, { signal: control.signal })).json();
  }, { immediate: true });
  return { user };
}`, ""]]]
    ]]
  ],
  "angular": [
    ["Dùng Angular", "Using Angular", [
      ["Component và signal", "Components and signals",
        "`signal` giữ state, `computed` suy ra giá trị. Template dùng `@if`, `@for` có sẵn. Component standalone là mặc định, không cần NgModule.",
        "`signal` holds state and `computed` derives values. Templates use built-in `@if` and `@for`. Components are standalone by default, with no NgModule.",
        [[`@Component({
  selector: "app-cart",
  template: \`
    @for (item of items(); track item.id) { <li>{{ item.name }}</li> }
    @empty { <p>Cart is empty</p> }
    <b>{{ total() }}</b>\`
})
export class Cart {
  items = signal<Item[]>([]);
  total = computed(() => this.items().reduce((s, i) => s + i.price, 0));
  add(item: Item) { this.items.update((old) => [...old, item]); }
}`, ""]]],
      ["Service và dependency injection", "Services and dependency injection",
        "Service chứa logic dùng chung. `providedIn: \"root\"` tạo một instance cho cả app. `inject()` lấy ra ở nơi cần, khi test thì thay bằng bản giả.",
        "Services hold shared logic. `providedIn: \"root\"` creates one instance per app. `inject()` retrieves it where needed, and tests can swap in a fake.",
        [[`@Injectable({ providedIn: "root" })
export class UserService {
  private http = inject(HttpClient);
  find(id: string) { return this.http.get<User>(\`/api/users/\${id}\`); }
}`, ""]]],
      ["RxJS và signal", "RxJS and signals",
        "HTTP trả về Observable, chỉ chạy khi có người subscribe. `toSignal` tự subscribe và tự hủy theo component. `switchMap` bỏ request cũ khi có giá trị mới.",
        "HTTP returns Observables, which run only when subscribed. `toSignal` subscribes and cleans up with the component. `switchMap` drops the old request when a new value arrives.",
        [[`query = new FormControl("", { nonNullable: true });
results = toSignal(this.query.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap((q) => this.api.search(q))
), { initialValue: [] });`, ""]]]
    ]]
  ],
  "svelte": [
    ["Dùng Svelte", "Using Svelte", [
      ["Rune", "Runes",
        "Svelte 5 dùng rune để đánh dấu state. `$state` theo dõi cả thao tác sửa object và mảng, `$derived` tự tính lại, `$effect` cho side effect.",
        "Svelte 5 marks state with runes. `$state` tracks object and array mutations too, `$derived` recomputes, and `$effect` handles side effects.",
        [[`<script>
  let items = $state([]);
  let left = $derived(items.filter((t) => !t.done).length);
  const add = (title) => items.push({ id: crypto.randomUUID(), title, done: false });
</script>

{#each items as t (t.id)}
  <label><input type="checkbox" bind:checked={t.done}> {t.title}</label>
{:else}
  <p>Nothing to do.</p>
{/each}
<p>{left} left</p>`, ""]]],
      ["Props và snippet", "Props and snippets",
        "`$props` nhận giá trị từ cha, sự kiện chỉ là props dạng hàm. Snippet thay cho slot, truyền được tham số.",
        "`$props` receives values from the parent, and events are just function props. Snippets replace slots and can take arguments.",
        [[`<script>
  let { title, onclose, children } = $props();
</script>

<section>
  <h2>{title}</h2>
  {@render children()}
  <button onclick={onclose}>Close</button>
</section>`, ""]]],
      ["SvelteKit", "SvelteKit",
        "Thư mục trong `src/routes` là URL. `load` trong `+page.server.js` chạy ở server, `actions` xử lý form và vẫn chạy khi tắt JavaScript.",
        "Folders in `src/routes` are URLs. `load` in `+page.server.js` runs on the server, and `actions` handle forms even without JavaScript.",
        [[`// src/routes/todos/+page.server.js
export const load = async ({ locals }) => ({ todos: await locals.db.todos() });

export const actions = {
  default: async ({ request, locals }) => {
    const form = await request.formData();
    await locals.db.add(form.get("title"));
  }
};`, ""]]]
    ]]
  ],
  "solidjs": [
    ["Dùng SolidJS", "Using SolidJS", [
      ["Signal", "Signals",
        "Component chỉ chạy một lần. Đọc signal bằng cách gọi hàm, nơi nào gọi thì chỉ nơi đó cập nhật. Đọc ngoài JSX hoặc effect thì giá trị không được theo dõi.",
        "A component runs once. Read a signal by calling it, and only the places that call it update. Reads outside JSX or effects aren't tracked.",
        [[`function Counter() {
  const [count, setCount] = createSignal(0);
  const double = () => count() * 2;
  createEffect(() => console.log("count is", count()));
  return <button onClick={() => setCount((c) => c + 1)}>{count()} / {double()}</button>;
}`, ""]]],
      ["Danh sách và điều kiện", "Lists and conditions",
        "Dùng `For` và `Show` thay cho `map` và `&&` để DOM được giữ lại. Không destructure props vì sẽ mất tính phản ứng.",
        "Use `For` and `Show` instead of `map` and `&&` so DOM nodes are kept. Don't destructure props, or they lose reactivity.",
        [[`function List(props) {
  return (
    <Show when={props.items.length} fallback={<p>Empty</p>}>
      <ul><For each={props.items}>{(item) => <li>{item.name}</li>}</For></ul>
    </Show>
  );
}`, ""]]],
      ["Store", "Stores",
        "Store dành cho object lồng nhau, cập nhật đúng một trường mà không render lại cả danh sách.",
        "Stores suit nested objects: updating one field doesn't touch the rest of the list.",
        [[`const [state, setState] = createStore({ todos: [{ id: 1, done: false }] });
setState("todos", (t) => t.id === 1, "done", true);
setState("todos", state.todos.length, { id: 2, done: false });`, ""]]]
    ]]
  ],
  "alpinejs": [
    ["Dùng Alpine.js", "Using Alpine.js", [
      ["x-data và sự kiện", "x-data and events",
        "`x-data` khai báo state cho một vùng HTML. `@click` gắn sự kiện, `x-show` ẩn hiện, `:class` gắn thuộc tính theo state.",
        "`x-data` declares state for a piece of HTML. `@click` attaches events, `x-show` toggles visibility and `:class` binds attributes to state.",
        [[`<div x-data="{ open: false }" @keydown.escape="open = false">
  <button @click="open = !open" :aria-expanded="open">Menu</button>
  <ul x-show="open" @click.outside="open = false" x-cloak>
    <li><a href="/profile">Profile</a></li>
  </ul>
</div>`, ""]]],
      ["Danh sách và form", "Lists and forms",
        "`x-model` nối ô nhập với state, `x-for` đặt trên thẻ `template`. Thêm rule `[x-cloak] { display: none }` để không nháy lúc tải.",
        "`x-model` binds an input to state, and `x-for` goes on a `template` tag. Add `[x-cloak] { display: none }` to avoid a flash while loading.",
        [[`<div x-data="{ q: '', names: ['An', 'Binh', 'Chi'] }">
  <input x-model="q" placeholder="Filter">
  <template x-for="n in names.filter(n => n.toLowerCase().includes(q.toLowerCase()))" :key="n">
    <p x-text="n"></p>
  </template>
</div>`, ""]]],
      ["Tách component", "Extracting components",
        "Khi `x-data` dài hơn vài dòng thì chuyển vào `Alpine.data`. `Alpine.store` giữ state dùng chung toàn trang.",
        "When `x-data` grows past a few lines, move it to `Alpine.data`. `Alpine.store` holds state shared across the page.",
        [[`document.addEventListener("alpine:init", () => {
  Alpine.store("cart", { count: 0 });
  Alpine.data("addButton", (id) => ({
    busy: false,
    async add() {
      this.busy = true;
      await fetch(\`/cart/\${id}\`, { method: "POST" });
      this.$store.cart.count++;
      this.busy = false;
    }
  }));
});`, ""]]]
    ]]
  ],
  "htmx": [
    ["Dùng htmx", "Using htmx", [
      ["Gửi request bằng thuộc tính", "Requests from attributes",
        "`hx-post` gửi request, `hx-target` chọn nơi nhận, `hx-swap` chọn cách chèn. Server trả về một mảnh HTML, không phải JSON.",
        "`hx-post` sends a request, `hx-target` picks where the result goes and `hx-swap` how it's inserted. The server returns an HTML fragment, not JSON.",
        [[`<form hx-post="/todos" hx-target="#todos" hx-swap="beforeend" hx-on::after-request="this.reset()">
  <input name="title" required>
  <button>Add</button>
</form>
<ul id="todos"></ul>`, ""]]],
      ["Trigger và chỉ báo tải", "Triggers and loading state",
        "`hx-trigger` đổi sự kiện kích hoạt, kèm `delay` để chờ người dùng gõ xong. `hx-indicator` hiện phần tử trong lúc chờ.",
        "`hx-trigger` changes what fires the request, with `delay` waiting for typing to pause. `hx-indicator` shows an element meanwhile.",
        [[`<input type="search" name="q" hx-get="/search" hx-target="#results"
       hx-trigger="input changed delay:300ms, keyup[key=='Enter']" hx-indicator="#spin">
<span id="spin" class="htmx-indicator">Loading</span>
<div id="results"></div>`, ""]]],
      ["Phía server", "The server side",
        "Header `HX-Request` cho biết request đến từ htmx, nên trả mảnh hoặc cả trang tùy trường hợp. Luôn escape dữ liệu người dùng và giữ kiểm tra CSRF như form thường.",
        "The `HX-Request` header tells you htmx sent the request, so return a fragment or a full page accordingly. Escape user data and keep CSRF checks as with normal forms.",
        [[`@app.get("/search")
def search():
    rows = find(request.args.get("q", ""))
    template = "_rows.html" if request.headers.get("HX-Request") else "search.html"
    return render_template(template, rows=rows)`, ""]]]
    ]]
  ],
  "jquery": [
    ["Đọc và thay code jQuery", "Reading and replacing jQuery", [
      ["Chọn và sửa phần tử", "Selecting and changing elements",
        "`$()` trả về một tập phần tử và mọi lệnh áp dụng cho cả tập. Lệnh nối chuỗi được vì trả lại chính tập đó.",
        "`$()` returns a set and every method applies to the whole set. Methods chain because they return that set.",
        [[`$("#todos li.done").addClass("faded").find("button").prop("disabled", true);
$("#title").text(userInput);          // safe
$("#todos").append($("<li>").text(userInput));`, ""]]],
      ["Sự kiện và AJAX", "Events and AJAX",
        "Truyền selector vào `on` để bắt sự kiện của phần tử thêm sau. `$.ajax` trả về Promise nên dùng được với `await`.",
        "Pass a selector to `on` to catch events from elements added later. `$.ajax` returns a thenable, so `await` works.",
        [[`$("#todos").on("click", ".remove", function () {
  $(this).closest("li").remove();
});
const user = await $.getJSON("/api/users/1");`, ""]]],
      ["Chuyển sang DOM API", "Moving to the DOM API",
        "Trình duyệt hiện nay đã có sẵn hầu hết tính năng của jQuery. Khi bỏ jQuery thì đổi từng file, kiểm tra plugin còn phụ thuộc trước.",
        "Browsers now include most of what jQuery offers. When removing it, convert one file at a time and check which plugins still depend on it.",
        [[`// $(".tab").hide()
document.querySelectorAll(".tab").forEach((el) => { el.hidden = true; });
// $(el).toggleClass("on")
el.classList.toggle("on");
// $(form).serialize()
new URLSearchParams(new FormData(form)).toString();`, ""]]]
    ]]
  ],
  "nextjs": [
    ["App Router", "The App Router", [
      ["File và route", "Files and routes",
        "Thư mục trong `app/` là URL, `page.tsx` là trang, `layout.tsx` bọc các trang con và giữ nguyên khi chuyển trang. `[id]` là tham số, và `params` là Promise nên phải `await`.",
        "Folders in `app/` are URLs, `page.tsx` is the page and `layout.tsx` wraps children and persists across navigation. `[id]` is a parameter, and `params` is a Promise you must `await`.",
        [[`// app/posts/[id]/page.tsx
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await db.post.findUnique({ where: { id } });
  if (!post) notFound();
  return <article><h1>{post.title}</h1>{post.body}</article>;
}`, ""]]],
      ["Server và Client Component", "Server and Client Components",
        "Component mặc định chạy ở server: đọc database được, không gửi JavaScript xuống. Cần state, sự kiện hoặc API trình duyệt thì thêm `\"use client\"`. Đặt ranh giới này càng gần lá càng tốt.",
        "Components run on the server by default: they can read the database and ship no JavaScript. Add `\"use client\"` for state, events or browser APIs. Push that boundary as close to the leaves as possible.",
        [[`"use client";
import { useState } from "react";

export function LikeButton({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial);
  return <button onClick={() => setLikes(likes + 1)}>{likes}</button>;
}`, ""]]],
      ["Server Action và cache", "Server Actions and caching",
        "Server Action là hàm server gọi được từ form. Nó là một endpoint công khai, nên phải kiểm tra đăng nhập và dữ liệu ngay trong hàm. Sửa xong thì `revalidatePath` để trang lấy dữ liệu mới.",
        "A Server Action is a server function called from a form. It's a public endpoint, so check the session and the input inside it. Call `revalidatePath` afterwards so the page fetches fresh data.",
        [[`"use server";
import { revalidatePath } from "next/cache";

export async function addPost(form: FormData) {
  const user = await requireUser();
  const title = String(form.get("title") ?? "").trim();
  if (!title) return { error: "Title is required" };
  await db.post.create({ data: { title, authorId: user.id } });
  revalidatePath("/posts");
}`, ""]]]
    ]]
  ],
  "nuxt": [
    ["Dùng Nuxt", "Using Nuxt", [
      ["Trang và auto-import", "Pages and auto-imports",
        "File trong `pages/` thành route, component và composable tự được import. Trong Nuxt 4 các thư mục này nằm trong `app/`.",
        "Files in `pages/` become routes, and components and composables are imported automatically. In Nuxt 4 these folders live inside `app/`.",
        [[`<!-- app/pages/posts/[id].vue -->
<script setup>
const route = useRoute();
const { data: post, error } = await useFetch(\`/api/posts/\${route.params.id}\`);
if (error.value) throw createError({ statusCode: 404 });
</script>

<template><h1>{{ post.title }}</h1></template>`, ""]]],
      ["Lấy dữ liệu", "Fetching data",
        "`useFetch` chạy ở server rồi chuyển kết quả xuống client, tránh gọi hai lần. `$fetch` trần chỉ nên dùng trong xử lý sự kiện.",
        "`useFetch` runs on the server and passes the result to the client, avoiding a double request. Use bare `$fetch` only in event handlers.",
        [[`const page = ref(1);
const { data, status, refresh } = await useFetch("/api/posts", { query: { page } });

async function remove(id) {
  await $fetch(\`/api/posts/\${id}\`, { method: "DELETE" });
  refresh();
}`, ""]]],
      ["Server route", "Server routes",
        "File trong `server/api` là endpoint chạy trên Nitro. Biến bí mật để trong `runtimeConfig`, chỉ phần `public` mới lộ ra client.",
        "Files in `server/api` are endpoints on Nitro. Put secrets in `runtimeConfig`; only the `public` part reaches the client.",
        [[`// server/api/posts/index.post.ts
export default defineEventHandler(async (event) => {
  const { title } = await readBody(event);
  if (!title) throw createError({ statusCode: 400, statusMessage: "Title is required" });
  const { dbUrl } = useRuntimeConfig(event);
  return savePost(dbUrl, title);
});`, ""]]]
    ]]
  ],
  "remix": [
    ["React Router ở framework mode", "React Router in framework mode", [
      ["Loader và action", "Loaders and actions",
        "`loader` lấy dữ liệu trước khi render, `action` xử lý form. Action chạy xong thì mọi loader đang dùng tự chạy lại, nên giao diện luôn khớp với server.",
        "`loader` fetches data before rendering and `action` handles forms. After an action, active loaders re-run, so the UI stays in step with the server.",
        [[`// app/routes/todos.tsx
export async function loader() { return { todos: await db.todos() }; }

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  await db.add(String(form.get("title")));
  return { ok: true };
}

export default function Todos({ loaderData }: Route.ComponentProps) {
  return <Form method="post"><input name="title" />{loaderData.todos.length} items</Form>;
}`, ""]]],
      ["Route lồng nhau", "Nested routes",
        "Route con render vào `Outlet` của route cha. Các loader trong cùng nhánh chạy song song, và mỗi route có `ErrorBoundary` riêng nên lỗi một phần không làm sập cả trang.",
        "Child routes render into the parent's `Outlet`. Loaders in a branch run in parallel, and each route has its own `ErrorBoundary`, so one failure doesn't take down the page.",
        [[`// app/routes.ts
import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  layout("routes/dashboard.tsx", [route("todos", "routes/todos.tsx")])
] satisfies RouteConfig;`, ""]]]
    ]]
  ],
  "astro": [
    ["Dùng Astro", "Using Astro", [
      ["Trang tĩnh", "Static pages",
        "Phần giữa hai dấu `---` chạy lúc build, không gửi xuống trình duyệt. Trang mặc định không có JavaScript.",
        "Code between the `---` fences runs at build time and never reaches the browser. Pages ship no JavaScript by default.",
        [[`---
import Layout from "../layouts/Layout.astro";
const posts = await fetch("https://api.example.com/posts").then((r) => r.json());
---
<Layout title="Blog">
  {posts.map((p) => <a href={\`/blog/\${p.slug}\`}>{p.title}</a>)}
</Layout>`, ""]]],
      ["Content collection", "Content collections",
        "Bài viết Markdown được kiểm tra theo schema lúc build, sai kiểu hoặc thiếu trường là báo lỗi ngay.",
        "Markdown posts are validated against a schema at build time, so a wrong type or missing field fails at once.",
        [[`// src/content.config.ts
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), draft: z.boolean().default(false) })
});
export const collections = { blog };`, ""]]],
      ["Island", "Islands",
        "Component React, Vue, Svelte chỉ được hydrate khi có chỉ thị `client:*`. `client:visible` đợi tới lúc cuộn tới, hợp cho biểu đồ nằm cuối trang.",
        "React, Vue and Svelte components hydrate only with a `client:*` directive. `client:visible` waits until the component scrolls into view, which suits charts far down a page.",
        [[`---
import Search from "../components/Search.jsx";
import Chart from "../components/Chart.svelte";
---
<Search client:load />
<Chart client:visible data={points} />`, ""]]]
    ]]
  ],
  "redux": [
    ["Redux Toolkit", "Redux Toolkit", [
      ["Slice và store", "Slices and the store",
        "`createSlice` gộp state, reducer và action. Trong reducer được viết như sửa trực tiếp vì Immer tạo bản sao phía dưới. Chỉ đưa vào Redux state dùng chung nhiều nơi.",
        "`createSlice` bundles state, reducers and actions. Reducers can be written as mutations because Immer makes copies underneath. Keep only widely shared state in Redux.",
        [[`const cart = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    added: (state, action) => { state.items.push(action.payload); },
    removed: (state, action) => { state.items = state.items.filter((i) => i.id !== action.payload); }
  }
});
export const { added, removed } = cart.actions;
export const store = configureStore({ reducer: { cart: cart.reducer } });`, ""]]],
      ["Đọc và gửi action", "Reading and dispatching",
        "`useSelector` chỉ render lại khi giá trị trả về đổi theo `===`. Selector tạo mảng hoặc object mới mỗi lần thì bọc bằng `createSelector`.",
        "`useSelector` re-renders only when its result changes by `===`. Wrap selectors that build new arrays or objects in `createSelector`.",
        [[`const selectTotal = createSelector(
  (s) => s.cart.items,
  (items) => items.reduce((sum, i) => sum + i.price, 0)
);

function Cart() {
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(added({ id: 1, price: 50 }))}>{total}</button>;
}`, ""]]],
      ["RTK Query", "RTK Query",
        "Dữ liệu từ server nên để RTK Query lo cache, trạng thái tải và gọi lại. Tag nối truy vấn với thao tác ghi: ghi xong thì truy vấn liên quan tự chạy lại.",
        "Let RTK Query handle caching, loading states and refetching for server data. Tags link queries to writes: after a mutation, related queries run again.",
        [[`const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Post"],
  endpoints: (build) => ({
    posts: build.query({ query: () => "posts", providesTags: ["Post"] }),
    addPost: build.mutation({ query: (body) => ({ url: "posts", method: "POST", body }), invalidatesTags: ["Post"] })
  })
});
export const { usePostsQuery, useAddPostMutation } = api;`, ""]]]
    ]]
  ],
  "threejs": [
    ["Dùng Three.js", "Using Three.js", [
      ["Cảnh, camera, renderer", "Scene, camera, renderer",
        "Ba thứ bắt buộc: scene chứa vật thể, camera chọn góc nhìn, renderer vẽ ra canvas. Giới hạn pixel ratio ở 2 để màn hình mật độ cao không quá tải.",
        "Three things are required: a scene for objects, a camera for the view and a renderer that draws to a canvas. Cap the pixel ratio at 2 so dense screens don't overload the GPU.",
        [[`const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 4;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.append(renderer.domElement);

const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: "tomato" }));
scene.add(cube, new THREE.HemisphereLight("white", "gray", 2));
renderer.setAnimationLoop((time) => {
  cube.rotation.y = time / 1000;
  renderer.render(scene, camera);
});`, ""]]],
      ["Nạp model", "Loading models",
        "Dùng định dạng glTF hoặc GLB. Nén bằng Draco hoặc Meshopt và giảm texture trước khi đưa lên web.",
        "Use glTF or GLB files. Compress with Draco or Meshopt and shrink textures before shipping them.",
        [[`import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const { scene: model } = await new GLTFLoader().loadAsync("/chair.glb");
scene.add(model);
new OrbitControls(camera, renderer.domElement);`, ""]]],
      ["Hiệu năng và bộ nhớ", "Performance and memory",
        "Số draw call quan trọng hơn số đa giác. Vẽ nhiều vật giống nhau bằng `InstancedMesh`. Geometry, material, texture không tự giải phóng, phải gọi `dispose`.",
        "Draw calls matter more than polygon count. Draw many identical objects with `InstancedMesh`. Geometries, materials and textures aren't freed automatically: call `dispose`.",
        [[`const trees = new THREE.InstancedMesh(geometry, material, 1000);
const matrix = new THREE.Matrix4();
for (let i = 0; i < 1000; i++) {
  matrix.setPosition(Math.random() * 50, 0, Math.random() * 50);
  trees.setMatrixAt(i, matrix);
}
scene.add(trees);
console.log(renderer.info.render.calls);
geometry.dispose(); material.dispose();`, ""]]]
    ]]
  ],
  "d3": [
    ["Dùng D3", "Using D3", [
      ["Scale và trục", "Scales and axes",
        "Scale đổi dữ liệu thành toạ độ. Trục y trên màn hình đi xuống nên range viết ngược.",
        "Scales turn data into coordinates. Screen y grows downwards, so its range is reversed.",
        [[`const x = d3.scaleBand().domain(data.map((d) => d.name)).range([40, 600]).padding(0.2);
const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d.value)]).nice().range([280, 20]);

svg.append("g").attr("transform", "translate(0,280)").call(d3.axisBottom(x));
svg.append("g").attr("transform", "translate(40,0)").call(d3.axisLeft(y));`, ""]]],
      ["Data join", "The data join",
        "`join` tạo, cập nhật và xóa phần tử cho khớp dữ liệu. Truyền hàm khóa để D3 nhận ra cùng một dòng khi dữ liệu đổi thứ tự.",
        "`join` creates, updates and removes elements to match the data. Pass a key function so D3 recognises the same row when the order changes.",
        [[`svg.selectAll("rect").data(data, (d) => d.name).join("rect")
  .attr("x", (d) => x(d.name))
  .attr("width", x.bandwidth())
  .transition().duration(400)
  .attr("y", (d) => y(d.value))
  .attr("height", (d) => y(0) - y(d.value));`, ""]]],
      ["Dùng chung với React", "Together with React",
        "Để React vẽ SVG, D3 chỉ lo tính toán. Cách này tránh hai thư viện cùng sửa một phần DOM.",
        "Let React render the SVG and D3 do the maths. That avoids two libraries editing the same DOM.",
        [[`function Line({ data, width = 600, height = 200 }) {
  const x = d3.scaleUtc(d3.extent(data, (d) => d.date), [0, width]);
  const y = d3.scaleLinear([0, d3.max(data, (d) => d.value)], [height, 0]);
  const path = d3.line((d) => x(d.date), (d) => y(d.value));
  return <svg viewBox={\`0 0 \${width} \${height}\`}><path d={path(data)} fill="none" stroke="currentColor" /></svg>;
}`, ""]]]
    ]]
  ],
  "wordpress": [
    ["Phát triển với WordPress", "Developing with WordPress", [
      ["Hook", "Hooks",
        "Plugin gắn vào WordPress qua hook. Action chạy thêm việc, filter sửa một giá trị rồi trả lại. Không bao giờ sửa file lõi vì lần cập nhật sau sẽ mất.",
        "Plugins attach to WordPress through hooks. Actions do extra work; filters change a value and return it. Never edit core files, since the next update overwrites them.",
        [[`<?php
/* Plugin Name: Reading time */
add_filter('the_content', function ($content) {
    if (!is_singular('post')) return $content;
    $minutes = max(1, round(str_word_count(wp_strip_all_tags($content)) / 200));
    return '<p>' . esc_html($minutes) . ' min read</p>' . $content;
});`, ""]]],
      ["Loại nội dung riêng và REST", "Custom post types and REST",
        "Đăng ký post type cho nội dung khác bài viết, ví dụ sản phẩm. `show_in_rest` bật cả editor khối lẫn REST API.",
        "Register a post type for content that isn't a post, such as products. `show_in_rest` enables both the block editor and the REST API.",
        [[`<?php
add_action('init', function () {
    register_post_type('book', [
        'label' => 'Books', 'public' => true, 'has_archive' => true,
        'show_in_rest' => true, 'supports' => ['title', 'editor', 'thumbnail'],
    ]);
});
// GET /wp-json/wp/v2/book?per_page=5`, ""]]],
      ["An toàn", "Security",
        "Ba việc bắt buộc với form: kiểm tra quyền, kiểm tra nonce, làm sạch dữ liệu vào. Khi in ra thì escape, khi truy vấn thì dùng `prepare`.",
        "Every form handler needs three things: a capability check, a nonce check and sanitised input. Escape on output and use `prepare` for queries.",
        [[`<?php
if (!current_user_can('edit_posts')) wp_die('Forbidden');
check_admin_referer('save_note');
$note = sanitize_text_field(wp_unslash($_POST['note'] ?? ''));
$row = $wpdb->get_row($wpdb->prepare("SELECT * FROM {$wpdb->prefix}notes WHERE id = %d", $id));
echo esc_html($row->note);`, ""]]]
    ]]
  ],
  "webflow": [
    ["Dùng Webflow", "Using Webflow", [
      ["Class và khối", "Classes and boxes",
        "Webflow là giao diện trực quan của HTML và CSS. Style gắn theo class, nên sửa class dùng chung là đổi mọi nơi. Combo class ghi đè một phần, giống `.button.is-small`.",
        "Webflow is a visual interface to HTML and CSS. Styles belong to classes, so editing a shared class changes it everywhere. A combo class overrides part of it, like `.button.is-small`.",
        []],
      ["CMS Collection", "CMS Collections",
        "Collection là một bảng có các trường. Collection Page sinh một trang cho mỗi mục, Collection List hiện danh sách ở trang khác. Kiểm tra giới hạn số mục theo gói trước khi chọn cho blog lớn.",
        "A Collection is a table with fields. A Collection Page generates one page per item, and a Collection List shows items elsewhere. Check your plan's item limit before using it for a large blog.",
        []],
      ["Code riêng và xuất site", "Custom code and export",
        "Chèn script trong phần cài đặt trang hoặc khối Embed. Xuất code được HTML, CSS, JS nhưng CMS và form không chạy ngoài Webflow. Đẩy dữ liệu tự động thì dùng Data API.",
        "Add scripts in page settings or an Embed block. Code export gives you HTML, CSS and JS, but the CMS and forms don't work outside Webflow. Automate content through the Data API.",
        [[`curl -X POST "https://api.webflow.com/v2/collections/$COLLECTION/items" \\
  -H "Authorization: Bearer $WEBFLOW_TOKEN" -H "Content-Type: application/json" \\
  -d '{"fieldData": {"name": "Hello", "slug": "hello"}}'`, "", "sh"]]]
    ]]
  ],
  "flutter": [
    ["Dùng Flutter", "Using Flutter", [
      ["Widget và setState", "Widgets and setState",
        "Giao diện là cây widget bất biến. State nằm trong lớp `State`, gọi `setState` thì Flutter dựng lại phần cây đó. Thêm `const` cho widget không đổi để bỏ qua việc dựng lại.",
        "The UI is a tree of immutable widgets. State lives in a `State` class, and `setState` rebuilds that part of the tree. Mark unchanging widgets `const` to skip rebuilding them.",
        [[`class Counter extends StatefulWidget {
  const Counter({super.key});
  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;
  @override
  Widget build(BuildContext context) => Column(children: [
        Text('$count'),
        FilledButton(onPressed: () => setState(() => count++), child: const Text('Add')),
      ]);
}`, ""]]],
      ["Layout", "Layout",
        "Quy tắc: cha đưa giới hạn xuống, con chọn kích thước, cha đặt vị trí. Lỗi tràn vạch vàng đen thường sửa bằng `Expanded` trong `Row`, `Column`. Danh sách dài dùng `ListView.builder` để chỉ dựng dòng đang thấy.",
        "The rule: constraints go down, sizes go up, the parent sets the position. The yellow and black overflow stripes are usually fixed with `Expanded` in a `Row` or `Column`. Use `ListView.builder` for long lists so only visible rows are built.",
        [[`Row(children: [
  const Icon(Icons.person),
  Expanded(child: Text(user.name, overflow: TextOverflow.ellipsis)),
]);
ListView.builder(itemCount: users.length, itemBuilder: (context, i) => UserTile(users[i]));`, ""]]],
      ["Dữ liệu bất đồng bộ", "Async data",
        "Tạo `Future` trong `initState`, không tạo trong `build`, nếu không mỗi lần dựng lại sẽ gọi API một lần nữa. Kiểm tra `mounted` trước khi dùng `context` sau `await`.",
        "Create the `Future` in `initState`, not in `build`, or every rebuild calls the API again. Check `mounted` before using `context` after an `await`.",
        [[`late final Future<List<User>> users = api.fetchUsers();

@override
Widget build(BuildContext context) => FutureBuilder(
      future: users,
      builder: (context, snap) => switch (snap) {
        AsyncSnapshot(hasError: true) => Text('\${snap.error}'),
        AsyncSnapshot(hasData: true) => UserList(snap.data!),
        _ => const CircularProgressIndicator(),
      },
    );`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Dùng context sau await", "Using context after await",
        "Trong lúc chờ mạng, người dùng có thể đã thoát màn hình. Dùng `context` hay `setState` lúc đó sẽ gây lỗi. Sau mỗi `await` trong State phải có `if (!mounted) return`.",
        "While the network call runs, the user may have left the screen. Using `context` or `setState` then throws. After every `await` in a State, add `if (!mounted) return`.",
        [[`Future<void> submit() async {
  setState(() => busy = true);
  final ok = await api.save(form);
  if (!mounted) return;
  setState(() => busy = false);
  if (ok) Navigator.of(context).pop();
}`, ""]]],
      ["Tạo mà không dọn", "Created but never disposed",
        "Controller, animation, subscription tạo trong State phải được hủy trong `dispose`. Đọc code thì đếm: có bao nhiêu thứ được tạo thì phải có bấy nhiêu dòng dọn. Tạo controller ngay trong `build` còn tệ hơn, vì chữ đang gõ mất mỗi lần vẽ lại.",
        "Controllers, animations and subscriptions made in a State must be released in `dispose`. When reading, count them: each thing created needs a matching cleanup. Creating a controller inside `build` is worse, since typed text vanishes on every rebuild.",
        [[`class _SearchState extends State<Search> {
  final query = TextEditingController();
  late final StreamSubscription sub = events.listen(onEvent);

  @override
  void dispose() {
    query.dispose();
    sub.cancel();
    super.dispose();
  }
}`, ""]]],
      ["Khóa API trong app", "API keys in the app",
        "File cài đặt giải nén được, nên mọi khóa nằm trong Dart hay `.env` đóng gói kèm đều bị đọc ra. `--dart-define` cũng không giấu được. Khóa bí mật phải ở server, app chỉ gọi server của mình.",
        "Anyone can unpack an app, so every key in Dart code or a bundled `.env` can be read. `--dart-define` doesn't hide it either. Keep secret keys on a server and let the app call that.",
        [[`grep -rnE "(api|secret)_?key" lib/ assets/ --include=*.dart --include=*.env -i
flutter analyze
flutter test`, "", "sh"]]]
    ]]
  ],
  "react-native": [
    ["Dùng React Native", "Using React Native", [
      ["Component gốc", "Core components",
        "Không có HTML: dùng `View`, `Text`, `Pressable`. Chữ phải nằm trong `Text`. Style là object, flexbox mặc định xếp theo cột.",
        "There's no HTML: use `View`, `Text` and `Pressable`. Text must sit inside `Text`. Styles are objects, and flexbox defaults to a column.",
        [[`import { Pressable, StyleSheet, Text, View } from "react-native";

export function Row({ name, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}>
      <Text style={styles.name}>{name}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({ row: { padding: 16 }, name: { fontSize: 16 } });`, ""]]],
      ["Expo", "Expo",
        "Tài liệu React Native khuyên bắt đầu bằng Expo. Expo Router dùng file làm màn hình, EAS build app iOS trên cloud nên không bắt buộc có máy Mac.",
        "React Native's docs recommend starting with Expo. Expo Router turns files into screens, and EAS builds iOS apps in the cloud, so a Mac isn't required.",
        [[`npx create-expo-app@latest shop
cd shop && npx expo start
npx expo install expo-camera      # picks a compatible version
npx eas-cli build --platform ios`, "", "sh"]]],
      ["Danh sách và nền tảng", "Lists and platforms",
        "`FlatList` chỉ render phần gần màn hình, đừng `map` hàng trăm phần tử trong `ScrollView`. Khác biệt giữa hai hệ xử lý bằng `Platform` hoặc đuôi file `.ios.tsx`, `.android.tsx`.",
        "`FlatList` renders only rows near the screen; don't `map` hundreds of items in a `ScrollView`. Handle platform differences with `Platform` or `.ios.tsx` and `.android.tsx` files.",
        [[`<FlatList
  data={users}
  keyExtractor={(u) => u.id}
  renderItem={({ item }) => <Row name={item.name} />}
  onEndReached={loadMore}
/>
const shadow = Platform.select({ ios: { shadowOpacity: 0.2 }, android: { elevation: 4 } });`, ""]]]
    ]]
  ],
  "swiftui": [
    ["Dùng SwiftUI", "Using SwiftUI", [
      ["View và state", "Views and state",
        "View là struct mô tả giao diện. `@State` giữ dữ liệu riêng của view, `@Binding` cho view con sửa dữ liệu của cha qua dấu `$`.",
        "A view is a struct describing UI. `@State` holds a view's own data, and `@Binding` lets a child edit the parent's data through `$`.",
        [[`struct TodoRow: View {
    @Binding var todo: Todo
    var body: some View {
        Toggle(todo.title, isOn: $todo.done)
    }
}

struct TodoList: View {
    @State private var todos = [Todo(title: "Buy milk")]
    var body: some View {
        List($todos) { $todo in TodoRow(todo: $todo) }
    }
}`, ""]]],
      ["Model với @Observable", "Models with @Observable",
        "Từ iOS 17, macro `@Observable` thay cho `ObservableObject`. View chỉ vẽ lại khi thuộc tính nó đọc thay đổi.",
        "From iOS 17 the `@Observable` macro replaces `ObservableObject`. A view redraws only when a property it reads changes.",
        [[`@Observable @MainActor
final class Store {
    var users: [User] = []
    var error: String?
    func load() async {
        do { users = try await api.users() } catch { self.error = error.localizedDescription }
    }
}

struct UsersView: View {
    @State private var store = Store()
    var body: some View {
        List(store.users) { Text($0.name) }
            .task { await store.load() }     // cancelled when the view goes away
    }
}`, ""]]],
      ["Điều hướng", "Navigation",
        "`NavigationStack` điều hướng theo dữ liệu: đẩy một giá trị, khai báo màn hình cho kiểu của giá trị đó. Thứ tự modifier có ảnh hưởng, `padding` trước `background` khác với đặt sau.",
        "`NavigationStack` navigates by data: push a value and declare the screen for its type. Modifier order matters: `padding` before `background` differs from after.",
        [[`NavigationStack {
    List(users) { user in NavigationLink(user.name, value: user) }
        .navigationDestination(for: User.self) { UserDetail(user: $0) }
        .navigationTitle("Users")
}`, ""]]]
    ]]
  ],
  "jetpack-compose": [
    ["Dùng Jetpack Compose", "Using Jetpack Compose", [
      ["Composable và remember", "Composables and remember",
        "Hàm `@Composable` mô tả giao diện và được gọi lại khi state nó đọc thay đổi. `remember` giữ giá trị giữa các lần gọi, `rememberSaveable` giữ cả khi xoay màn hình.",
        "A `@Composable` function describes UI and re-runs when state it reads changes. `remember` keeps a value between runs, and `rememberSaveable` survives screen rotation.",
        [[`@Composable
fun Counter() {
    var count by rememberSaveable { mutableIntStateOf(0) }
    Column(Modifier.padding(16.dp)) {
        Text("Count: $count")
        Button(onClick = { count++ }) { Text("Add") }
    }
}`, ""]]],
      ["State hoisting và ViewModel", "State hoisting and ViewModel",
        "Đưa state lên cha, composable con chỉ nhận giá trị và callback. State của màn hình nằm trong `ViewModel`, phát ra bằng `StateFlow`.",
        "Lift state to the parent so children take only values and callbacks. Screen state lives in a `ViewModel` exposed as a `StateFlow`.",
        [[`class UsersViewModel(private val repo: UserRepo) : ViewModel() {
    val users = repo.users()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())
}

@Composable
fun UsersScreen(vm: UsersViewModel = viewModel()) {
    val users by vm.users.collectAsStateWithLifecycle()
    UserList(users, onPick = { })
}`, ""]]],
      ["Danh sách và side effect", "Lists and side effects",
        "`LazyColumn` chỉ dựng dòng đang thấy, thêm `key` để giữ state đúng dòng. Việc bất đồng bộ đặt trong `LaunchedEffect`, tự hủy khi khóa đổi hoặc màn hình đóng.",
        "`LazyColumn` builds only visible rows; add a `key` to keep state on the right row. Put async work in `LaunchedEffect`, which cancels when its key changes or the screen closes.",
        [[`@Composable
fun UserList(users: List<User>, onPick: (User) -> Unit) {
    LazyColumn {
        items(users, key = { it.id }) { user ->
            Text(user.name, Modifier.fillMaxWidth().clickable { onPick(user) }.padding(16.dp))
        }
    }
}`, ""]]]
    ]]
  ],
  "electron": [
    ["Dùng Electron", "Using Electron", [
      ["Main và renderer", "Main and renderer",
        "Main process chạy Node.js, tạo cửa sổ và gọi hệ điều hành. Renderer là trang web. Giữ `contextIsolation` bật và `nodeIntegration` tắt, đó là mặc định và là hàng rào chính.",
        "The main process runs Node.js, creates windows and talks to the OS. The renderer is a web page. Keep `contextIsolation` on and `nodeIntegration` off: those defaults are your main protection.",
        [[`const { app, BrowserWindow } = require("electron");
const path = require("node:path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1000, height: 700,
    webPreferences: { preload: path.join(__dirname, "preload.js") }
  });
  win.loadFile("index.html");
});`, ""]]],
      ["IPC qua preload", "IPC through preload",
        "Preload mở đúng vài hàm cho trang web. Không đưa nguyên `ipcRenderer` ra, và main phải kiểm tra tham số vì trang có thể bị chèn mã.",
        "Preload exposes only a few functions to the page. Never expose `ipcRenderer` itself, and validate arguments in main, since the page could be compromised.",
        [[`// preload.js
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("files", { open: () => ipcRenderer.invoke("files:open") });

// main.js
ipcMain.handle("files:open", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog();
  return canceled ? null : fs.readFile(filePaths[0], "utf8");
});`, ""]]],
      ["Đóng gói", "Packaging",
        "Electron Forge tạo bộ cài cho từng hệ điều hành. Muốn tự cập nhật và không bị cảnh báo thì phải ký code, trên macOS còn cần notarize.",
        "Electron Forge builds installers per OS. Code signing is needed for auto-update and to avoid warnings, plus notarisation on macOS.",
        [[`npm create electron-app@latest notes
cd notes && npm start
npm run make`, "", "sh"]]]
    ]]
  ],
  "tauri": [
    ["Dùng Tauri", "Using Tauri", [
      ["Command", "Commands",
        "Phần lõi viết bằng Rust, giao diện là web chạy trong webview của hệ điều hành. Hàm gắn `#[tauri::command]` gọi được từ JavaScript, `Err` trả về thành Promise bị reject.",
        "The core is Rust and the UI is web content in the OS webview. Functions marked `#[tauri::command]` are callable from JavaScript, and an `Err` rejects the Promise.",
        [[`#[tauri::command]
fn read_note(name: String) -> Result<String, String> {
    std::fs::read_to_string(format!("notes/{name}.md")).map_err(|e| e.to_string())
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![read_note])
        .run(tauri::generate_context!())
        .expect("failed to start");
}`, ""],
        [`import { invoke } from "@tauri-apps/api/core";
const text = await invoke("read_note", { name: "todo" });`, ""]]],
      ["Quyền", "Permissions",
        "Từ Tauri 2, mỗi cửa sổ chỉ được dùng API của plugin đã khai trong file capability. Cấp đúng quyền cần, giới hạn đường dẫn khi mở filesystem.",
        "Since Tauri 2 each window can use only the plugin APIs listed in a capability file. Grant exactly what's needed and scope paths when opening the filesystem.",
        [[`{
  "identifier": "main",
  "windows": ["main"],
  "permissions": [
    "core:default",
    { "identifier": "fs:allow-read-text-file", "allow": [{ "path": "$APPDATA/notes/*" }] }
  ]
}`, ""]]],
      ["Chạy và đóng gói", "Running and bundling",
        "Bộ cài nhỏ vì không kèm trình duyệt. Đổi lại phải thử trên từng hệ: WebView2 ở Windows, WebKit ở macOS và Linux.",
        "Installers are small because no browser is bundled. In return, test on every OS: WebView2 on Windows, WebKit on macOS and Linux.",
        [[`npm create tauri-app@latest
npm run tauri dev
npm run tauri build`, "", "sh"]]]
    ]]
  ],
  "qt": [
    ["Dùng Qt", "Using Qt", [
      ["Signal và slot", "Signals and slots",
        "Đối tượng phát signal, slot nhận. Dùng cú pháp con trỏ hàm để compiler kiểm tra kiểu. Con có parent thì được parent tự giải phóng.",
        "Objects emit signals and slots receive them. Use the function pointer syntax so the compiler checks types. A child with a parent is freed by that parent.",
        [[`#include <QApplication>
#include <QPushButton>
#include <QVBoxLayout>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);
    QWidget window;
    auto *layout = new QVBoxLayout(&window);
    auto *button = new QPushButton("Clicked 0");
    layout->addWidget(button);
    int count = 0;
    QObject::connect(button, &QPushButton::clicked, [&] {
        button->setText(QString("Clicked %1").arg(++count));
    });
    window.show();
    return app.exec();
}`, ""]]],
      ["QML", "QML",
        "QML mô tả giao diện, logic nặng để trong C++. Thuộc tính là binding: nguồn đổi thì giá trị tự tính lại.",
        "QML describes the UI and heavy logic stays in C++. Properties are bindings: when the source changes, the value recomputes.",
        [[`import QtQuick
import QtQuick.Controls

ApplicationWindow {
    visible: true; width: 320; height: 200
    property int count: 0
    Column {
        anchors.centerIn: parent
        Label { text: "Count: " + count }
        Button { text: "Add"; onClicked: count++ }
    }
}`, ""]]],
      ["License", "Licensing",
        "Bản mã nguồn mở theo LGPL: app đóng mã nguồn vẫn dùng được nếu link động và cho người dùng thay thư viện. Một số module chỉ có GPL hoặc bản thương mại, kiểm tra trước khi dùng.",
        "The open-source edition is LGPL: closed apps may use it if they link dynamically and let users replace the library. Some modules are GPL or commercial only, so check first.",
        []]
    ]]
  ],
  "unity": [
    ["Dùng Unity", "Using Unity", [
      ["MonoBehaviour", "MonoBehaviour",
        "Script gắn vào GameObject. `Update` chạy mỗi khung hình, `FixedUpdate` chạy theo nhịp vật lý. Nhân với `Time.deltaTime` để tốc độ không phụ thuộc FPS.",
        "Scripts attach to GameObjects. `Update` runs each frame and `FixedUpdate` on the physics step. Multiply by `Time.deltaTime` so speed doesn't depend on FPS.",
        [[`using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(Rigidbody))]
public class Player : MonoBehaviour
{
    [SerializeField] float speed = 5f;
    [SerializeField] InputActionReference move;
    Rigidbody body;

    void Awake() => body = GetComponent<Rigidbody>();
    void OnEnable() => move.action.Enable();
    void FixedUpdate()
    {
        Vector2 input = move.action.ReadValue<Vector2>();
        body.MovePosition(body.position + new Vector3(input.x, 0, input.y) * speed * Time.fixedDeltaTime);
    }
}`, ""]]],
      ["Prefab và ScriptableObject", "Prefabs and ScriptableObjects",
        "Prefab là bản mẫu để tạo nhiều bản sao. ScriptableObject giữ dữ liệu cấu hình như chỉ số vũ khí, tách khỏi scene để designer sửa mà không đụng code.",
        "Prefabs are templates for making copies. ScriptableObjects hold configuration such as weapon stats outside the scene, so designers can edit without touching code.",
        [[`[CreateAssetMenu(menuName = "Game/Weapon")]
public class Weapon : ScriptableObject { public int damage; public GameObject bullet; }

public class Gun : MonoBehaviour
{
    [SerializeField] Weapon weapon;
    void Fire() => Instantiate(weapon.bullet, transform.position, transform.rotation);
}`, ""]]],
      ["Hiệu năng", "Performance",
        "Tạo và hủy object liên tục gây khựng vì garbage collector, nên dùng pool. Không gọi `Find` hay `GetComponent` trong `Update`. Luôn đo bằng Profiler trên máy đích.",
        "Constantly creating and destroying objects stutters because of garbage collection, so pool them. Avoid `Find` and `GetComponent` in `Update`. Always profile on the target device.",
        [[`ObjectPool<GameObject> pool;
void Awake() => pool = new ObjectPool<GameObject>(
    createFunc: () => Instantiate(bullet),
    actionOnGet: b => b.SetActive(true),
    actionOnRelease: b => b.SetActive(false));`, ""]]]
    ]]
  ],
  "unreal": [
    ["Dùng Unreal Engine", "Using Unreal Engine", [
      ["Actor và macro", "Actors and macros",
        "Lớp C++ kế thừa `AActor`. `UPROPERTY` cho engine biết biến để hiện trong editor và để garbage collector theo dõi. Con trỏ tới UObject thiếu `UPROPERTY` có thể trỏ vào vùng đã bị thu hồi.",
        "C++ classes derive from `AActor`. `UPROPERTY` exposes a variable to the editor and the garbage collector. A UObject pointer without it may dangle after collection.",
        [[`UCLASS()
class APickup : public AActor
{
    GENERATED_BODY()
public:
    APickup();
    UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 Value = 10;
    UPROPERTY(VisibleAnywhere) TObjectPtr<UStaticMeshComponent> Mesh;
    UFUNCTION(BlueprintCallable) void Collect(AActor* By);
    virtual void Tick(float DeltaTime) override;
};`, ""]]],
      ["Blueprint và C++", "Blueprint and C++",
        "Viết hệ thống lõi bằng C++ rồi mở ra cho Blueprint nối luồng, chỉnh số. `BlueprintImplementableEvent` khai báo ở C++ nhưng phần thân làm trong Blueprint.",
        "Write core systems in C++ and expose them for Blueprint to wire and tune. `BlueprintImplementableEvent` is declared in C++ with its body made in Blueprint.",
        [[`UFUNCTION(BlueprintImplementableEvent) void OnCollected();

void APickup::Collect(AActor* By)
{
    OnCollected();      // effects and sound live in Blueprint
    Destroy();
}`, ""]]],
      ["Đo hiệu năng", "Profiling",
        "Gõ lệnh trong console để biết nghẽn ở game thread, render thread hay GPU trước khi sửa. Tắt `Tick` ở actor không cần cập nhật mỗi khung hình.",
        "Use console commands to see whether the game thread, render thread or GPU is the bottleneck. Turn off `Tick` on actors that needn't update every frame.",
        [[`stat unit
stat game
stat gpu
// in the constructor
PrimaryActorTick.bCanEverTick = false;`, ""]]]
    ]]
  ],
  "godot": [
    ["Dùng Godot", "Using Godot", [
      ["Node và scene", "Nodes and scenes",
        "Game là cây node, mỗi scene là một cây con dùng lại được. `_physics_process` dành cho di chuyển, `move_and_slide` tự xử lý va chạm.",
        "A game is a tree of nodes, and each scene is a reusable subtree. Use `_physics_process` for movement; `move_and_slide` handles collisions.",
        [[`extends CharacterBody2D

@export var speed := 200.0
@export var jump := -400.0

func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity += get_gravity() * delta
	if Input.is_action_just_pressed("ui_accept") and is_on_floor():
		velocity.y = jump
	velocity.x = Input.get_axis("ui_left", "ui_right") * speed
	move_and_slide()`, ""]]],
      ["Signal", "Signals",
        "Node con báo lên bằng signal, node cha gọi xuống bằng hàm. Cách này giúp scene con không phải biết ai đang dùng nó.",
        "Children report up with signals, and parents call down with functions. That way a scene doesn't need to know who uses it.",
        [[`# coin.gd
extends Area2D
signal collected(value: int)

func _on_body_entered(body: Node2D) -> void:
	collected.emit(10)
	queue_free()

# level.gd
func _ready() -> void:
	for coin in $Coins.get_children():
		coin.collected.connect(func(v): score += v)`, ""]]],
      ["Tạo scene lúc chạy và xuất bản", "Spawning scenes and exporting",
        "`preload` nạp scene lúc biên dịch, `instantiate` tạo bản sao. Xuất bản cần tải export template và tạo preset trong editor trước.",
        "`preload` loads a scene at compile time and `instantiate` makes a copy. Exporting needs export templates and a preset created in the editor first.",
        [[`const Bullet := preload("res://bullet.tscn")

func shoot() -> void:
	var b := Bullet.instantiate()
	b.global_position = $Muzzle.global_position
	get_tree().current_scene.add_child(b)`, ""],
        [`godot --headless --export-release "Web" build/index.html`, "", "sh"]]]
    ]]
  ],
  "gamemaker": [
    ["Dùng GameMaker", "Using GameMaker", [
      ["Object và event", "Objects and events",
        "Object có các event: Create chạy một lần, Step chạy mỗi khung hình, Draw để vẽ. Instance là bản sao của object đặt trong room.",
        "Objects have events: Create runs once, Step runs every frame and Draw renders. An instance is a copy of an object placed in a room.",
        [[`// Create
spd = 4;
hp = 3;

// Step
var h = keyboard_check(vk_right) - keyboard_check(vk_left);
var v = keyboard_check(vk_down) - keyboard_check(vk_up);
if (!place_meeting(x + h * spd, y, obj_wall)) x += h * spd;
if (!place_meeting(x, y + v * spd, obj_wall)) y += v * spd;`, ""]]],
      ["Tạo instance và gọi giữa các object", "Creating and reaching instances",
        "`with` chạy code trong ngữ cảnh của mọi instance thuộc một object. `other` là instance đang va chạm hoặc instance gọi.",
        "`with` runs code in the context of every instance of an object. `other` is the colliding or calling instance.",
        [[`var b = instance_create_layer(x, y, "Instances", obj_bullet);
b.direction = point_direction(x, y, mouse_x, mouse_y);
b.speed = 8;

with (obj_enemy) {
    if (point_distance(x, y, other.x, other.y) < 64) hp -= 1;
}`, ""]]],
      ["Lưu game", "Saving",
        "Gom dữ liệu vào struct, đổi thành JSON rồi ghi ra file.",
        "Collect data in a struct, turn it into JSON and write it to a file.",
        [[`var data = { level: global.level, hp: obj_player.hp };
var file = file_text_open_write("save.json");
file_text_write_string(file, json_stringify(data));
file_text_close(file);`, ""]]]
    ]]
  ],
  "roblox": [
    ["Dùng Roblox Studio", "Using Roblox Studio", [
      ["Server và client", "Server and client",
        "`Script` chạy ở server, `LocalScript` chạy ở máy người chơi. Mọi thứ quan trọng như tiền và sát thương phải tính ở server, vì client có thể bị sửa.",
        "A `Script` runs on the server and a `LocalScript` on the player's device. Compute anything important, such as money and damage, on the server, since clients can be modified.",
        [[`-- ServerScriptService/Coins.server.lua
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	local stats = Instance.new("Folder")
	stats.Name = "leaderstats"
	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Parent = stats
	stats.Parent = player
end)`, ""]]],
      ["RemoteEvent", "RemoteEvents",
        "Client gửi yêu cầu qua `RemoteEvent`, server kiểm tra rồi mới làm. Tham số đầu ở server luôn là người chơi, do Roblox điền nên tin được.",
        "Clients send requests through a `RemoteEvent`, and the server validates before acting. The first server argument is always the player, filled in by Roblox and safe to trust.",
        [[`local buy = game.ReplicatedStorage.BuyItem
local PRICE = { sword = 100 }

buy.OnServerEvent:Connect(function(player, item)
	local price = PRICE[item]
	local coins = player.leaderstats.Coins
	if price and coins.Value >= price then
		coins.Value -= price
	end
end)`, ""]]],
      ["Lưu dữ liệu", "Saving data",
        "`DataStoreService` có thể lỗi nên phải bọc `pcall`. Dùng `UpdateAsync` thay cho `SetAsync` để không ghi đè dữ liệu của server khác.",
        "`DataStoreService` calls can fail, so wrap them in `pcall`. Prefer `UpdateAsync` to `SetAsync` so you don't overwrite another server's data.",
        [[`local store = game:GetService("DataStoreService"):GetDataStore("Coins")

local function save(player)
	local ok, err = pcall(function()
		store:UpdateAsync("p_" .. player.UserId, function() return player.leaderstats.Coins.Value end)
	end)
	if not ok then warn(err) end
end
game.Players.PlayerRemoving:Connect(save)`, ""]]]
    ]]
  ],
  "phaser": [
    ["Dùng Phaser", "Using Phaser", [
      ["Scene", "Scenes",
        "Mỗi scene có `preload` nạp tài nguyên, `create` dựng cảnh, `update` chạy mỗi khung hình.",
        "Each scene has `preload` for assets, `create` to build the level and `update` for every frame.",
        [[`class Play extends Phaser.Scene {
  preload() { this.load.image("ship", "ship.png"); }
  create() {
    this.ship = this.physics.add.image(400, 300, "ship").setCollideWorldBounds(true);
    this.keys = this.input.keyboard.createCursorKeys();
  }
  update() {
    const { left, right } = this.keys;
    this.ship.setVelocityX(left.isDown ? -200 : right.isDown ? 200 : 0);
  }
}
new Phaser.Game({ width: 800, height: 600, physics: { default: "arcade" }, scene: Play });`, ""]]],
      ["Va chạm và nhóm", "Collisions and groups",
        "`collider` làm vật chặn nhau, `overlap` chỉ báo chạm. Group giữ và dùng lại sprite, hợp cho đạn.",
        "`collider` makes bodies block each other and `overlap` only reports contact. Groups recycle sprites, which suits bullets.",
        [[`this.bullets = this.physics.add.group({ defaultKey: "bullet", maxSize: 30 });
this.physics.add.overlap(this.bullets, this.enemies, (bullet, enemy) => {
  bullet.disableBody(true, true);
  enemy.destroy();
  this.score.setText(\`Score: \${this.points += 10}\`);
});
this.bullets.get(this.ship.x, this.ship.y)?.enableBody(true, this.ship.x, this.ship.y, true, true).setVelocityY(-400);`, ""]]],
      ["Co giãn màn hình", "Scaling",
        "`Scale.FIT` giữ tỉ lệ trên mọi màn hình. Trình duyệt chặn âm thanh tới lần chạm đầu tiên, nên bắt đầu nhạc sau khi người chơi bấm.",
        "`Scale.FIT` keeps the aspect ratio on any screen. Browsers block sound until the first interaction, so start music after a tap.",
        [[`new Phaser.Game({
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: 800, height: 600 },
  scene: [Menu, Play]
});`, ""]]]
    ]]
  ],
  "bevy": [
    ["Dùng Bevy", "Using Bevy", [
      ["Entity, component, system", "Entities, components, systems",
        "Component là struct dữ liệu, entity là tập component, system là hàm chạy trên các entity khớp truy vấn. API còn đổi giữa các bản, nên khóa phiên bản trong `Cargo.toml`.",
        "Components are data structs, entities are sets of components and systems are functions over matching entities. The API still changes between releases, so pin the version in `Cargo.toml`.",
        [[`use bevy::prelude::*;

#[derive(Component)]
struct Velocity(Vec3);

fn main() {
    App::new()
        .add_plugins(DefaultPlugins)
        .add_systems(Startup, setup)
        .add_systems(Update, movement)
        .run();
}

fn setup(mut commands: Commands) {
    commands.spawn(Camera2d);
    commands.spawn((Sprite::from_color(Color::WHITE, Vec2::splat(40.0)), Velocity(Vec3::X * 50.0)));
}

fn movement(time: Res<Time>, mut query: Query<(&mut Transform, &Velocity)>) {
    for (mut transform, velocity) in &mut query {
        transform.translation += velocity.0 * time.delta_secs();
    }
}`, ""]]],
      ["Resource và bộ lọc", "Resources and filters",
        "Resource là dữ liệu chỉ có một bản, như điểm số. `With`, `Without` lọc entity mà không đọc dữ liệu của component đó.",
        "A resource is single-instance data such as the score. `With` and `Without` filter entities without reading that component.",
        [[`#[derive(Resource, Default)]
struct Score(u32);

fn collect(
    mut commands: Commands,
    mut score: ResMut<Score>,
    player: Single<&Transform, With<Player>>,
    coins: Query<(Entity, &Transform), With<Coin>>,
) {
    for (entity, at) in &coins {
        if at.translation.distance(player.translation) < 30.0 {
            commands.entity(entity).despawn();
            score.0 += 1;
        }
    }
}`, ""]]],
      ["Biên dịch nhanh hơn", "Faster builds",
        "Bật `dynamic_linking` khi phát triển để build lại nhanh, và tối ưu dependency ở profile dev vì Bevy chạy debug rất chậm. Bỏ `dynamic_linking` khi phát hành.",
        "Enable `dynamic_linking` in development for quick rebuilds and optimise dependencies in the dev profile, since Bevy is slow in debug. Drop `dynamic_linking` for releases.",
        [[`[profile.dev]
opt-level = 1
[profile.dev.package."*"]
opt-level = 3`, ""],
        [`cargo run --features bevy/dynamic_linking`, "", "sh"]]]
    ]]
  ],
  "nodejs": [
    ["Dùng Node.js", "Using Node.js", [
      ["HTTP server và event loop", "HTTP servers and the event loop",
        "Một thread chạy JavaScript, còn I/O do libuv và hệ điều hành lo. Việc nặng CPU trong handler chặn mọi request khác, nên chuyển sang worker thread.",
        "One thread runs JavaScript while libuv and the OS handle I/O. Heavy CPU work in a handler blocks every other request, so move it to a worker thread.",
        [[`import { createServer } from "node:http";

createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") return res.end("ok");
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
}).listen(3000);`, ""]]],
      ["File và stream", "Files and streams",
        "Stream xử lý file lớn từng phần nên không tốn RAM. `pipeline` lo cả backpressure và dọn dẹp khi lỗi.",
        "Streams process large files in pieces without filling memory. `pipeline` handles backpressure and cleanup on errors.",
        [[`import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(createReadStream("app.log"), createGzip(), createWriteStream("app.log.gz"));`, ""]]],
      ["Test, watch, env có sẵn", "Built-in test, watch and env",
        "Node có sẵn test runner, chế độ watch và nạp file `.env`, dự án nhỏ không cần thêm thư viện. Tắt server êm khi nhận SIGTERM để request đang chạy kịp xong.",
        "Node ships a test runner, watch mode and `.env` loading, so small projects need no extra packages. Shut down gracefully on SIGTERM so running requests can finish.",
        [[`import test from "node:test";
import assert from "node:assert/strict";

test("adds", () => assert.equal(1 + 2, 3));

process.on("SIGTERM", () => server.close(() => process.exit(0)));`, ""],
        [`node --test
node --watch --env-file=.env server.js`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đường dẫn do người dùng gửi", "Paths from users",
        "`join` giữ nguyên ý nghĩa của `..`, nên người dùng đi ra khỏi thư mục được. Tính đường dẫn tuyệt đối rồi kiểm tra nó còn nằm trong thư mục cho phép.",
        "`join` honours `..`, so a user can climb out of the folder. Resolve the absolute path and check it's still inside the allowed folder.",
        [[`import { posix as path } from "node:path";
const root = "/srv/files";
console.log(path.join(root, "../../etc/passwd"));

const safe = (name) => {
  const full = path.resolve(root, name);
  return full.startsWith(root + "/") ? full : null;
};
console.log(safe("a.txt"), safe("../../etc/passwd"));`, `/etc/passwd
/srv/files/a.txt null`]]],
      ["Hàm Sync chặn cả server", "Sync functions block the server",
        "Các hàm có đuôi `Sync` dừng mọi request khác. Ở ví dụ, timer hẹn 0 ms vẫn phải chờ vòng tính nặng chạy xong. Dùng `Sync` khi khởi động thì được, trong handler thì không.",
        "Functions ending in `Sync` stop every other request. Here a 0 ms timer still waits for the heavy work to finish. `Sync` is fine at startup, not inside a handler.",
        [[`import { pbkdf2Sync } from "node:crypto";
const start = Date.now();
setTimeout(() => console.log("timer was late:", Date.now() - start > 50), 0);

pbkdf2Sync("password", "salt", 600_000, 64, "sha512");
console.log("heavy work finished first");`, `heavy work finished first
timer was late: true`]]],
      ["Gói không tồn tại", "Packages that don't exist",
        "AI đôi khi bịa tên gói, và kẻ xấu đăng ký sẵn những tên đó. Trước khi cài, xem gói có thật không, ai giữ, bao nhiêu lượt tải, có script cài đặt không. Cũng hỏi: Node có sẵn tính năng này chưa?",
        "AI sometimes invents package names, and attackers register them. Before installing, check that the package is real, who maintains it, how many downloads it has and whether it runs install scripts. Also ask whether Node already has the feature.",
        [[`npm view left-pad name version time.modified maintainers scripts
npm install left-pad --ignore-scripts
npm ls --all | wc -l`, "", "sh"]]]
    ]]
  ],
  "deno": [
    ["Dùng Deno", "Using Deno", [
      ["Quyền", "Permissions",
        "Mặc định script không đọc được file, mạng hay biến môi trường. Cấp quyền hẹp bằng cờ, thiếu quyền thì Deno hỏi hoặc báo lỗi.",
        "By default a script can't touch files, the network or environment variables. Grant narrow permissions with flags; otherwise Deno prompts or fails.",
        [[`Deno.serve({ port: 8000 }, async (req) => {
  const url = new URL(req.url);
  if (url.pathname === "/note") return new Response(await Deno.readTextFile("note.txt"));
  return new Response("Not found", { status: 404 });
});`, ""],
        [`deno run --allow-net=:8000 --allow-read=note.txt server.ts`, "", "sh"]]],
      ["Dependency và task", "Dependencies and tasks",
        "Import từ JSR hoặc npm, khai trong `deno.json`. `deno add` ghi giúp phiên bản.",
        "Import from JSR or npm and declare them in `deno.json`. `deno add` records the version for you.",
        [[`{
  "tasks": { "dev": "deno run --watch --allow-net server.ts" },
  "imports": { "@std/assert": "jsr:@std/assert@1", "zod": "npm:zod@4" }
}`, ""]]],
      ["Công cụ có sẵn", "Built-in tools",
        "Format, lint, kiểm tra kiểu, test và đóng gói binary đều nằm trong một lệnh `deno`.",
        "Formatting, linting, type checking, testing and binary compilation all live in the `deno` command.",
        [[`deno fmt && deno lint && deno check server.ts
deno test --allow-read
deno compile --allow-net --output app server.ts`, "", "sh"]]]
    ]]
  ],
  "bun": [
    ["Dùng Bun", "Using Bun", [
      ["Server và file", "Servers and files",
        "`Bun.serve` có sẵn router, `Bun.file` đọc file theo kiểu lười. Phần lớn API của Node.js cũng dùng được.",
        "`Bun.serve` includes routing and `Bun.file` reads files lazily. Most Node.js APIs work too.",
        [[`Bun.serve({
  port: 3000,
  routes: {
    "/": () => new Response(Bun.file("index.html")),
    "/api/users/:id": (req) => Response.json({ id: req.params.id })
  },
  fetch: () => new Response("Not found", { status: 404 })
});`, ""]]],
      ["SQLite và shell", "SQLite and shell",
        "Bun có sẵn SQLite và cú pháp chạy lệnh shell, giá trị chèn vào được escape tự động.",
        "Bun includes SQLite and a shell syntax that escapes interpolated values.",
        [[`import { Database } from "bun:sqlite";
import { $ } from "bun";

const db = new Database("app.db");
db.run("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT)");
db.query("INSERT INTO notes (body) VALUES (?)").run("hello");
console.log(db.query("SELECT * FROM notes").all());
const branch = await $\`git branch --show-current\`.text();`, ""]]],
      ["Cài gói, test, build", "Install, test, build",
        "Có thể chỉ dùng từng phần, ví dụ `bun install` cho dự án vẫn chạy bằng Node.js.",
        "You can adopt parts of it, such as `bun install` in a project that still runs on Node.js.",
        [[`bun install
bun test --watch
bun build ./src/index.ts --outdir dist --minify
bun build ./cli.ts --compile --outfile mycli`, "", "sh"]]]
    ]]
  ],
  "express": [
    ["Dùng Express", "Using Express", [
      ["Route và middleware", "Routes and middleware",
        "Request đi qua middleware theo đúng thứ tự khai báo. Middleware hoặc trả lời, hoặc gọi `next()`. Nhóm route bằng `Router`.",
        "Requests pass through middleware in declaration order. Each one either responds or calls `next()`. Group routes with a `Router`.",
        [[`import express from "express";
const app = express();
app.use(express.json({ limit: "100kb" }));

const users = express.Router();
users.get("/:id", async (req, res) => {
  const user = await db.findUser(req.params.id);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
});
app.use("/users", users);
app.listen(3000);`, ""]]],
      ["Xử lý lỗi", "Error handling",
        "Express 5 tự chuyển lỗi của handler async vào middleware lỗi. Middleware này có đủ bốn tham số và đặt sau cùng. Không trả stack trace cho client.",
        "Express 5 forwards errors from async handlers to the error middleware. That middleware takes four arguments and goes last. Never send stack traces to clients.",
        [[`app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: err.expose ? err.message : "Internal error" });
});`, ""]]],
      ["Kiểm tra dữ liệu", "Validating input",
        "Express không kiểm tra body. Dùng Zod hoặc thư viện tương đương trước khi đụng tới database.",
        "Express doesn't validate bodies. Use Zod or similar before touching the database.",
        [[`const NewUser = z.object({ email: z.email(), age: z.number().int().min(13) });

app.post("/users", async (req, res) => {
  const parsed = NewUser.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.issues });
  res.status(201).json(await db.createUser(parsed.data));
});`, ""]]]
    ]]
  ],
  "nestjs": [
    ["Dùng NestJS", "Using NestJS", [
      ["Module, controller, service", "Modules, controllers, services",
        "Controller nhận request, service chứa logic, module khai báo ai dùng được gì. Nest tự tạo và truyền service qua constructor.",
        "Controllers take requests, services hold logic and modules declare what's available. Nest creates services and passes them through constructors.",
        [[`@Injectable()
export class UsersService {
  private users = new Map<string, User>();
  find(id: string) {
    const user = this.users.get(id);
    if (!user) throw new NotFoundException();
    return user;
  }
}

@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get(":id") find(@Param("id") id: string) { return this.users.find(id); }
}

@Module({ controllers: [UsersController], providers: [UsersService] })
export class UsersModule {}`, ""]]],
      ["DTO và ValidationPipe", "DTOs and ValidationPipe",
        "`ValidationPipe` kiểm tra body theo decorator trên DTO. `whitelist` bỏ các trường không khai báo.",
        "`ValidationPipe` checks bodies against decorators on the DTO. `whitelist` strips undeclared fields.",
        [[`export class CreateUserDto {
  @IsEmail() email: string;
  @IsInt() @Min(13) age: number;
}
// main.ts
app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));`, ""]]],
      ["Guard", "Guards",
        "Guard quyết định request có được vào handler không, hợp cho đăng nhập và phân quyền.",
        "A guard decides whether a request reaches the handler, which suits authentication and roles.",
        [[`@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwt: JwtService) {}
  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization?.replace("Bearer ", "");
    try { req.user = await this.jwt.verifyAsync(token); return true; }
    catch { throw new UnauthorizedException(); }
  }
}`, ""]]]
    ]]
  ],
  "django": [
    ["Dùng Django", "Using Django", [
      ["Model và migration", "Models and migrations",
        "Model là bảng, thuộc tính là cột. Sửa model xong thì tạo migration và commit file đó. `on_delete` bắt buộc với khóa ngoại.",
        "A model is a table and its attributes are columns. After editing one, create a migration and commit the file. Foreign keys require `on_delete`.",
        [[`class Post(models.Model):
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="posts")
    title = models.CharField(max_length=200)
    published_at = models.DateTimeField(null=True, blank=True, db_index=True)

    class Meta:
        ordering = ["-published_at"]`, ""],
        [`python manage.py makemigrations
python manage.py migrate`, "", "sh"]]],
      ["Truy vấn và N+1", "Queries and N+1",
        "QuerySet chỉ chạy khi được duyệt. Truy cập quan hệ trong vòng lặp gây N+1: dùng `select_related` cho khóa ngoại, `prefetch_related` cho quan hệ nhiều.",
        "A QuerySet runs only when iterated. Touching relations in a loop causes N+1: use `select_related` for foreign keys and `prefetch_related` for many relations.",
        [[`posts = (Post.objects.filter(published_at__isnull=False, title__icontains="python")
         .select_related("author").prefetch_related("tags")[:20])
top = User.objects.annotate(n=Count("posts")).order_by("-n")[:5]
Post.objects.filter(pk=1).update(views=F("views") + 1)   # atomic in SQL`, ""]]],
      ["View, form, admin", "Views, forms, admin",
        "Form kiểm tra dữ liệu và chống CSRF qua `{% csrf_token %}`. Đăng ký model vào admin là có ngay trang quản trị.",
        "Forms validate input, and `{% csrf_token %}` protects against CSRF. Register a model with the admin to get a management page.",
        [[`@login_required
def create(request):
    form = PostForm(request.POST or None)
    if form.is_valid():
        post = form.save(commit=False)
        post.author = request.user
        post.save()
        return redirect("post", pk=post.pk)
    return render(request, "post_form.html", {"form": form})

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ["title", "author", "published_at"]
    search_fields = ["title"]`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đếm số truy vấn", "Counting queries",
        "Vòng lặp này trông vô hại, nhưng mỗi `book.author` là một lần hỏi database. 5 sách là 6 truy vấn, 1000 sách là 1001. Khi đọc view, tìm chỗ truy cập quan hệ bên trong vòng lặp hoặc template.",
        "This loop looks harmless, but each `book.author` asks the database again. 5 books take 6 queries and 1000 take 1001. When reading a view, look for relations used inside loops or templates.",
        [[`def names(books):
    return [f"{b.title}: {b.author.name}" for b in books]

print(count(lambda: names(Book.objects.all())))
print(count(lambda: names(Book.objects.select_related("author"))))`, `6
1`]]],
      ["Đọc rồi ghi lại", "Read, then write back",
        "Hai người mua cùng lúc đều đọc được số 10, rồi cùng ghi số 9. Một đơn hàng biến mất khỏi kho. `F()` để database tự trừ, còn `filter(stock__gt=0)` chặn bán quá số lượng.",
        "Two buyers both read 10 and both write 9, so one sale never leaves the stock. `F()` lets the database subtract, and `filter(stock__gt=0)` stops overselling.",
        [[`a, b = Book.objects.get(pk=1), Book.objects.get(pk=1)   # two requests at once
a.stock -= 1; a.save()
b.stock -= 1; b.save()
print("read then write:", Book.objects.get(pk=1).stock)

for _ in range(2):
    Book.objects.filter(pk=2, stock__gt=0).update(stock=F("stock") - 1)
print("with F():", Book.objects.get(pk=2).stock)`, `read then write: 9
with F(): 8`]]],
      ["Quên kiểm tra chủ sở hữu", "Forgetting the owner check",
        "`@login_required` chỉ biết người dùng đã đăng nhập, không biết hóa đơn có phải của họ không. Đổi số trên URL là xem được của người khác. Mọi view nhận id từ URL đều phải lọc theo người dùng.",
        "`@login_required` only knows someone is signed in, not that the invoice is theirs. Changing the number in the URL shows someone else's. Every view that takes an id must filter by user.",
        [[`@login_required
def invoice(request, pk):
    invoice = get_object_or_404(Invoice, pk=pk)                       # anyone's invoice
    invoice = get_object_or_404(Invoice, pk=pk, owner=request.user)   # only mine
    return render(request, "invoice.html", {"invoice": invoice})`, ""]]],
      ["Trước khi đưa lên server", "Before it goes live",
        "`fields = \"__all__\"` cho người dùng gửi cả trường như `is_staff`, nên liệt kê từng trường. Kiểm tra `DEBUG`, `SECRET_KEY`, `ALLOWED_HOSTS`, và chạy lệnh có sẵn để Django tự chỉ ra phần thiếu.",
        "`fields = \"__all__\"` accepts fields such as `is_staff` from users, so list them one by one. Check `DEBUG`, `SECRET_KEY` and `ALLOWED_HOSTS`, and let Django's own command point out what's missing.",
        [[`class ProfileForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ["first_name", "email"]     # not "__all__"

DEBUG = os.environ.get("DEBUG") == "1"       # off unless asked for
SECRET_KEY = os.environ["SECRET_KEY"]        # fail loudly when missing`, ""],
        [`python manage.py check --deploy
python manage.py makemigrations --check --dry-run
python manage.py sqlmigrate shop 0004`, "", "sh"]]]
    ]]
  ],
  "fastapi": [
    ["Dùng FastAPI", "Using FastAPI", [
      ["Kiểu là hợp đồng", "Types are the contract",
        "Type hint vừa kiểm tra dữ liệu vào, vừa sinh tài liệu ở `/docs`. `response_model` lọc đầu ra nên không lộ trường nhạy cảm.",
        "Type hints validate input and generate the docs at `/docs`. `response_model` filters output so sensitive fields don't leak.",
        [[`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr, Field

app = FastAPI()

class UserIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=12)

class UserOut(BaseModel):
    id: int
    email: EmailStr

@app.post("/users", response_model=UserOut, status_code=201)
async def create(user: UserIn):
    if await repo.exists(user.email):
        raise HTTPException(409, "Email already used")
    return await repo.create(user)`, ""]]],
      ["Dependency", "Dependencies",
        "`Depends` cấp session database, người dùng hiện tại. Phần sau `yield` chạy khi request xong, và test thay được bằng `dependency_overrides`.",
        "`Depends` supplies a database session or the current user. Code after `yield` runs when the request ends, and tests can swap it through `dependency_overrides`.",
        [[`async def get_session():
    async with SessionLocal() as session:
        yield session

Session = Annotated[AsyncSession, Depends(get_session)]

@app.get("/users/{user_id}", response_model=UserOut)
async def read(user_id: int, session: Session):
    user = await session.get(User, user_id)
    if user is None:
        raise HTTPException(404)
    return user`, ""]]],
      ["async hay def", "async or def",
        "Trong `async def` chỉ gọi thư viện async, gọi `requests` hay `time.sleep` sẽ chặn mọi request. Hàm chỉ có code đồng bộ thì khai `def`, FastAPI tự chạy trong thread pool.",
        "Inside `async def` call only async libraries: `requests` or `time.sleep` would block every request. Declare purely synchronous handlers with `def` and FastAPI runs them in a thread pool.",
        [[`fastapi dev main.py
fastapi run main.py --workers 4`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Thư viện đồng bộ trong async def", "Blocking calls in async def",
        "Một request dùng `requests.get` trong `async def` làm mọi người dùng khác phải chờ. Kiểm tra từng dòng trong hàm async: gọi mạng, database, file mà không có `await` là dấu hiệu sai.",
        "One request calling `requests.get` inside `async def` makes every other user wait. Go through async functions line by line: network, database or file work with no `await` is the warning sign.",
        [[`@app.get("/rate")
async def rate():
    return requests.get(URL).json()          # blocks the whole server

@app.get("/rate")
async def rate():
    async with httpx.AsyncClient(timeout=5) as client:
        return (await client.get(URL)).json()`, ""]]],
      ["CORS và lỗi trả về", "CORS and error details",
        "AI hay mở CORS cho tất cả để hết lỗi. Chỉ ghi đúng địa chỉ web của bạn. Cũng đừng trả `str(e)` cho người dùng, vì nó lộ câu SQL và đường dẫn trên server.",
        "AI tends to open CORS to everyone to make an error go away. List only your own site. Don't return `str(e)` to users either: it leaks SQL and server paths.",
        [[`app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://shop.example.com"],   # not ["*"]
    allow_methods=["GET", "POST"],
)

except Exception as e:
    logger.exception("order failed")
    raise HTTPException(500, "Could not create the order")   # not str(e)`, ""]]]
    ]]
  ],
  "flask": [
    ["Dùng Flask", "Using Flask", [
      ["Route và template", "Routes and templates",
        "Jinja tự escape biến nên chống XSS mặc định. `request` là của riêng từng request dù trông như biến toàn cục.",
        "Jinja escapes variables, which prevents XSS by default. `request` belongs to each request even though it looks global.",
        [[`from flask import Flask, abort, redirect, render_template, request, url_for

app = Flask(__name__)

@app.get("/posts/<int:post_id>")
def show(post_id):
    post = find_post(post_id) or abort(404)
    return render_template("post.html", post=post)

@app.post("/posts")
def create():
    post = add_post(request.form["title"])
    return redirect(url_for("show", post_id=post.id))`, ""]]],
      ["create_app và blueprint", "create_app and blueprints",
        "Hàm tạo app giúp test dùng cấu hình riêng và tránh import vòng. Blueprint chia app thành từng phần.",
        "An app factory lets tests use their own config and avoids circular imports. Blueprints split the app into parts.",
        [[`def create_app(config=None):
    app = Flask(__name__)
    app.config.from_prefixed_env()      # FLASK_SECRET_KEY, FLASK_DATABASE_URL
    app.config.update(config or {})
    db.init_app(app)
    app.register_blueprint(auth_bp, url_prefix="/auth")
    return app`, ""]]],
      ["Test và chạy thật", "Testing and production",
        "`flask run` chỉ để phát triển. Production chạy qua Gunicorn sau reverse proxy.",
        "`flask run` is for development only. In production use Gunicorn behind a reverse proxy.",
        [[`def test_home():
    client = create_app({"TESTING": True}).test_client()
    assert client.get("/").status_code == 200`, ""],
        [`flask --app shop run --debug
gunicorn "shop:create_app()" --workers 4 --bind 127.0.0.1:8000`, "", "sh"]]]
    ]]
  ],
  "spring-boot": [
    ["Dùng Spring Boot", "Using Spring Boot", [
      ["REST và constructor injection", "REST and constructor injection",
        "Khai dependency qua constructor để dễ test và để trường là `final`. `@Valid` kiểm tra body theo annotation.",
        "Take dependencies through the constructor so fields can be `final` and tests are easy. `@Valid` checks the body against annotations.",
        [[`record NewUser(@Email String email, @Min(13) int age) {}

@RestController
@RequestMapping("/users")
class UserController {
    private final UserService users;
    UserController(UserService users) { this.users = users; }

    @GetMapping("/{id}")
    User find(@PathVariable long id) {
        return users.find(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    User create(@Valid @RequestBody NewUser body) { return users.create(body); }
}`, ""]]],
      ["Data và transaction", "Data and transactions",
        "Spring Data sinh truy vấn từ tên hàm. `@Transactional` hoạt động qua proxy, nên gọi hàm đó từ trong cùng class sẽ không mở transaction.",
        "Spring Data derives queries from method names. `@Transactional` works through a proxy, so calling the method from inside the same class starts no transaction.",
        [[`interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    @Query("select u from User u join fetch u.orders where u.id = :id")
    Optional<User> withOrders(long id);
}

@Service
class TransferService {
    @Transactional
    public void transfer(long from, long to, BigDecimal amount) { /* both or neither */ }
}`, ""]]],
      ["Cấu hình và Actuator", "Configuration and Actuator",
        "Giá trị trong `application.yml` bị biến môi trường ghi đè. Actuator cho health check và metrics, chỉ mở endpoint cần thiết.",
        "Environment variables override `application.yml`. Actuator provides health checks and metrics; expose only the endpoints you need.",
        [[`spring:
  datasource:
    url: \${DATABASE_URL}
  threads:
    virtual:
      enabled: true
management:
  endpoints:
    web:
      exposure:
        include: health,prometheus`, ""]]]
    ]]
  ],
  "ktor": [
    ["Dùng Ktor", "Using Ktor", [
      ["Routing và plugin", "Routing and plugins",
        "Server chỉ có những gì bạn `install`. Handler là coroutine nên gọi hàm `suspend` trực tiếp.",
        "A server has only what you `install`. Handlers are coroutines, so they call `suspend` functions directly.",
        [[`@Serializable data class User(val id: Int, val name: String)

fun main() {
    embeddedServer(Netty, port = 8080, module = Application::module).start(wait = true)
}

fun Application.module() {
    install(ContentNegotiation) { json() }
    routing {
        get("/users/{id}") {
            val id = call.parameters["id"]?.toIntOrNull()
                ?: return@get call.respond(HttpStatusCode.BadRequest)
            call.respond(repo.find(id) ?: return@get call.respond(HttpStatusCode.NotFound))
        }
    }
}`, ""]]],
      ["Xử lý lỗi", "Error handling",
        "`StatusPages` đổi exception thành phản hồi ở một chỗ. Code chặn thread như JDBC phải bọc trong `Dispatchers.IO`.",
        "`StatusPages` maps exceptions to responses in one place. Wrap thread-blocking code such as JDBC in `Dispatchers.IO`.",
        [[`install(StatusPages) {
    exception<IllegalArgumentException> { call, e ->
        call.respond(HttpStatusCode.BadRequest, mapOf("error" to e.message))
    }
}
suspend fun find(id: Int): User? = withContext(Dispatchers.IO) { jdbcFind(id) }`, ""]]],
      ["Test và client", "Tests and the client",
        "`testApplication` chạy app trong bộ nhớ, không mở cổng. HTTP client của Ktor dùng chung được với Android và iOS.",
        "`testApplication` runs the app in memory with no open port. Ktor's HTTP client can be shared with Android and iOS.",
        [[`@Test
fun missingUser() = testApplication {
    application { module() }
    assertEquals(HttpStatusCode.NotFound, client.get("/users/999").status)
}`, ""]]]
    ]]
  ],
  "aspnet": [
    ["Dùng ASP.NET Core", "Using ASP.NET Core", [
      ["Minimal API", "Minimal APIs",
        "Mỗi endpoint là một hàm, tham số tự lấy từ route, query, body hoặc dependency injection. `TypedResults` giữ kiểu trả về cho OpenAPI.",
        "Each endpoint is a function whose parameters bind from the route, query, body or dependency injection. `TypedResults` keeps return types for OpenAPI.",
        [[`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Db")));
var app = builder.Build();

app.MapGet("/users/{id:int}", async Task<Results<Ok<User>, NotFound>> (int id, AppDb db) =>
    await db.Users.FindAsync(id) is { } user ? TypedResults.Ok(user) : TypedResults.NotFound());

app.Run();`, ""]]],
      ["Vòng đời service", "Service lifetimes",
        "Singleton sống suốt app, Scoped theo request, Transient mỗi lần lấy. Không đưa service Scoped như `DbContext` vào Singleton.",
        "Singletons live for the app, scoped services per request and transient ones per resolve. Never inject a scoped service such as `DbContext` into a singleton.",
        [[`builder.Services.AddSingleton<IClock, SystemClock>();
builder.Services.AddScoped<OrderService>();
builder.Services.AddHttpClient<GitHubClient>(c => c.BaseAddress = new("https://api.github.com"));`, ""]]],
      ["EF Core", "EF Core",
        "Thêm `AsNoTracking` khi chỉ đọc. Chọn đúng cột bằng `Select` thay vì kéo cả entity.",
        "Add `AsNoTracking` for read-only queries. Pick columns with `Select` instead of loading whole entities.",
        [[`var recent = await db.Orders.AsNoTracking()
    .Where(o => o.CreatedAt > since)
    .OrderByDescending(o => o.CreatedAt)
    .Select(o => new { o.Id, Customer = o.Customer.Name, o.Total })
    .Take(20).ToListAsync();`, ""],
        [`dotnet ef migrations add AddOrders
dotnet ef database update`, "", "sh"]]]
    ]]
  ],
  "laravel": [
    ["Dùng Laravel", "Using Laravel", [
      ["Route, validate, Eloquent", "Routes, validation, Eloquent",
        "Khai kiểu model ở tham số thì Laravel tự tìm theo id và trả 404 nếu không có. `validate` lỗi thì tự quay lại form.",
        "Type-hint a model and Laravel finds it by id or returns 404. If `validate` fails, it redirects back to the form.",
        [[`Route::get('/posts/{post}', fn (Post $post) => view('posts.show', compact('post')));

Route::post('/posts', function (Request $request) {
    $data = $request->validate(['title' => 'required|max:200', 'body' => 'required']);
    $post = $request->user()->posts()->create($data);
    return redirect("/posts/{$post->id}");
})->middleware('auth');`, ""]]],
      ["Quan hệ và N+1", "Relationships and N+1",
        "Dùng `with` để nạp trước quan hệ. Bật `preventLazyLoading` ở môi trường dev để N+1 báo lỗi ngay.",
        "Eager load relations with `with`. Turn on `preventLazyLoading` in development so N+1 fails loudly.",
        [[`class Post extends Model
{
    protected $fillable = ['title', 'body'];
    public function author() { return $this->belongsTo(User::class, 'user_id'); }
}
$posts = Post::with('author')->latest()->paginate(20);

Model::preventLazyLoading(! app()->isProduction());   // AppServiceProvider::boot`, ""]]],
      ["Queue và lịch chạy", "Queues and scheduling",
        "Việc chậm như gửi mail đưa vào queue. Production cần một process chạy `queue:work` và khởi động lại nó sau mỗi lần deploy.",
        "Push slow work such as email to a queue. Production needs a running `queue:work` process, restarted after each deploy.",
        [[`class SendInvoice implements ShouldQueue
{
    use Queueable;
    public int $tries = 3;
    public function __construct(public Order $order) {}
    public function handle(): void { Mail::to($this->order->email)->send(new InvoiceMail($this->order)); }
}
SendInvoice::dispatch($order);
Schedule::command('reports:daily')->dailyAt('07:00');`, ""]]]
    ]]
  ],
  "symfony": [
    ["Dùng Symfony", "Using Symfony", [
      ["Controller và autowiring", "Controllers and autowiring",
        "Route khai bằng attribute. Container nhìn kiểu tham số để truyền service vào, hầu như không cần cấu hình.",
        "Routes are declared with attributes. The container passes services by parameter type with almost no configuration.",
        [[`final class PostController extends AbstractController
{
    #[Route('/posts/{id}', methods: ['GET'])]
    public function show(Post $post): Response
    {
        return $this->render('post/show.html.twig', ['post' => $post]);
    }

    #[Route('/api/posts', methods: ['POST'])]
    public function create(#[MapRequestPayload] NewPost $input, PostService $posts): JsonResponse
    {
        return $this->json($posts->create($input), 201);
    }
}`, ""]]],
      ["Doctrine", "Doctrine",
        "Entity là class PHP thường. `persist` đánh dấu, `flush` mới ghi xuống database trong một transaction.",
        "Entities are plain PHP classes. `persist` marks them and `flush` writes everything in one transaction.",
        [[`#[ORM\\Entity(repositoryClass: PostRepository::class)]
class Post
{
    #[ORM\\Id, ORM\\GeneratedValue, ORM\\Column] private ?int $id = null;
    public function __construct(#[ORM\\Column(length: 200)] private string $title) {}
}
$em->persist(new Post('Hello'));
$em->flush();`, ""]]],
      ["Messenger và lệnh console", "Messenger and the console",
        "Messenger gửi message sang worker chạy nền. Lệnh `make` sinh khung code, `debug` cho xem route và service.",
        "Messenger hands messages to background workers. `make` commands scaffold code and `debug` lists routes and services.",
        [[`php bin/console make:entity Post
php bin/console make:migration && php bin/console doctrine:migrations:migrate
php bin/console debug:router
php bin/console messenger:consume async --time-limit=3600`, "", "sh"]]]
    ]]
  ],
  "rails": [
    ["Dùng Rails", "Using Rails", [
      ["Scaffold và route", "Scaffolds and routes",
        "`resources` sinh đủ bảy route chuẩn REST. Generator tạo model, migration, controller và test.",
        "`resources` creates the seven standard REST routes. Generators make the model, migration, controller and tests.",
        [[`rails new blog && cd blog
bin/rails generate scaffold Post title:string body:text
bin/rails db:migrate
bin/dev`, "", "sh"],
        [`Rails.application.routes.draw do
  resources :posts do
    resources :comments, only: %i[create destroy]
  end
  root "posts#index"
end`, ""]]],
      ["Active Record", "Active Record",
        "Quan hệ và ràng buộc khai trong model. `includes` tránh N+1. Đặt thêm index unique ở database vì `validates` không chặn được hai request cùng lúc.",
        "Declare associations and validations in the model. `includes` avoids N+1. Add a unique index in the database too, since `validates` can't stop two simultaneous requests.",
        [[`class Post < ApplicationRecord
  belongs_to :author, class_name: "User"
  has_many :comments, dependent: :destroy
  validates :title, presence: true, length: { maximum: 200 }
  scope :published, -> { where.not(published_at: nil) }
end

Post.published.includes(:author).order(published_at: :desc).limit(20)`, ""]]],
      ["Hotwire", "Hotwire",
        "Turbo Frame chỉ thay phần trang nằm trong frame. Server vẫn trả HTML nên hiếm khi cần viết JavaScript.",
        "A Turbo Frame replaces only the part of the page inside it. The server still returns HTML, so JavaScript is rarely needed.",
        [[`<%= turbo_frame_tag post do %>
  <h2><%= post.title %></h2>
  <%= link_to "Edit", edit_post_path(post) %>
<% end %>`, ""],
        [`def update
  if @post.update(params.expect(post: %i[title body]))
    redirect_to @post
  else
    render :edit, status: :unprocessable_content
  end
end`, ""]]]
    ]]
  ],
  "gin": [
    ["Dùng Gin", "Using Gin", [
      ["Route và binding", "Routes and binding",
        "`ShouldBindJSON` đọc body và kiểm tra theo tag `binding`. Trả lời xong phải `return`, Gin không tự dừng handler.",
        "`ShouldBindJSON` reads the body and checks the `binding` tags. `return` after responding: Gin doesn't stop the handler for you.",
        [[`type NewUser struct {
	Email string \`json:"email" binding:"required,email"\`
	Age   int    \`json:"age" binding:"gte=13"\`
}

func main() {
	r := gin.Default()
	r.POST("/users", func(c *gin.Context) {
		var in NewUser
		if err := c.ShouldBindJSON(&in); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusCreated, in)
	})
	r.Run(":8080")
}`, ""]]],
      ["Middleware và nhóm route", "Middleware and route groups",
        "Middleware gọi `c.Next()` để đi tiếp, `c.Abort...` để dừng chuỗi.",
        "Middleware calls `c.Next()` to continue or `c.Abort...` to stop the chain.",
        [[`func Auth(verify func(string) (string, error)) gin.HandlerFunc {
	return func(c *gin.Context) {
		user, err := verify(strings.TrimPrefix(c.GetHeader("Authorization"), "Bearer "))
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
			return
		}
		c.Set("user", user)
		c.Next()
	}
}
api := r.Group("/api", Auth(verify))`, ""]]],
      ["Context và goroutine", "Context and goroutines",
        "Truyền `c.Request.Context()` xuống database để hủy truy vấn khi client ngắt. Dùng `c.Copy()` nếu đưa context vào goroutine, vì Gin tái sử dụng nó.",
        "Pass `c.Request.Context()` to the database so queries cancel when the client leaves. Use `c.Copy()` before handing the context to a goroutine, since Gin reuses it.",
        [[`r.GET("/report", func(c *gin.Context) {
	rows, err := db.QueryContext(c.Request.Context(), "SELECT id, total FROM orders")
	if err != nil {
		c.Status(http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	cp := c.Copy()
	go audit(cp.FullPath(), cp.ClientIP())
})`, ""]]]
    ]]
  ],
  "actix": [
    ["Dùng Actix Web", "Using Actix Web", [
      ["Handler và extractor", "Handlers and extractors",
        "Tham số của handler tự trích từ request theo kiểu: `Path`, `Query`, `Json`, `Data`. Sai kiểu thì trả 400 trước khi vào handler.",
        "Handler parameters are extracted by type: `Path`, `Query`, `Json`, `Data`. A mismatch returns 400 before the handler runs.",
        [[`use actix_web::{get, web, App, HttpResponse, HttpServer, Responder};

#[get("/users/{id}")]
async fn find(id: web::Path<i64>, db: web::Data<sqlx::PgPool>) -> impl Responder {
    match find_user(&db, *id).await {
        Ok(Some(user)) => HttpResponse::Ok().json(user),
        Ok(None) => HttpResponse::NotFound().finish(),
        Err(_) => HttpResponse::InternalServerError().finish(),
    }
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let pool = web::Data::new(connect().await);
    HttpServer::new(move || App::new().app_data(pool.clone()).service(find))
        .bind(("127.0.0.1", 8080))?.run().await
}`, ""]]],
      ["Lỗi", "Errors",
        "Cài `ResponseError` cho kiểu lỗi của mình rồi dùng `?` trong handler. Mỗi lỗi ứng với một mã HTTP.",
        "Implement `ResponseError` for your error type and use `?` in handlers. Each error maps to one HTTP status.",
        [[`#[derive(Debug, thiserror::Error)]
enum ApiError {
    #[error("not found")] NotFound,
    #[error("database error")] Db(#[from] sqlx::Error),
}

impl actix_web::ResponseError for ApiError {
    fn status_code(&self) -> StatusCode {
        match self {
            ApiError::NotFound => StatusCode::NOT_FOUND,
            ApiError::Db(_) => StatusCode::INTERNAL_SERVER_ERROR,
        }
    }
}`, ""]]],
      ["State dùng chung", "Shared state",
        "Tạo `web::Data` bên ngoài closure, vì closure chạy một lần cho mỗi worker. Tạo bên trong thì mỗi worker có một bản riêng. Việc chặn thread đưa vào `web::block`.",
        "Create `web::Data` outside the closure, because the closure runs once per worker. Inside it, each worker gets its own copy. Put blocking work in `web::block`.",
        [[`let hits = web::Data::new(AtomicU64::new(0));
HttpServer::new(move || App::new().app_data(hits.clone()));

let hash = web::block(move || hash_password(&password)).await??;`, ""]]]
    ]]
  ],
  rest: [
    ["Dùng REST", "Using REST", [
      ["Một server REST nhỏ","A small REST server","Chạy bằng Node.js, không cần thư viện. Để ý mỗi việc trả một mã riêng: 200 lấy được, 201 đã tạo, 204 đã xóa, 404 không có. Dự án thật thì dùng framework như Express, FastAPI.","Runs on Node.js with no libraries. Notice the different codes: 200 for fetched, 201 created, 204 deleted, 404 missing. Real projects use a framework such as Express or FastAPI.",[["import { createServer } from \"node:http\";\n\nconst products = new Map([[1, { id: 1, name: \"Tea\", price: 30 }]]);\nlet nextId = 2;\n\ncreateServer(async (req, res) => {\n  const send = (status, body) => {\n    res.writeHead(status, { \"Content-Type\": \"application/json\" });\n    res.end(body && JSON.stringify(body));\n  };\n  const id = Number(req.url.match(/^\\/products\\/(\\d+)$/)?.[1]);\n\n  if (req.method === \"GET\" && req.url === \"/products\") return send(200, [...products.values()]);\n  if (req.method === \"POST\" && req.url === \"/products\") {\n    const product = { id: nextId++, ...await new Response(req).json() };\n    products.set(product.id, product);\n    return send(201, product);\n  }\n  if (!products.has(id)) return send(404, { error: \"not found\" });\n  if (req.method === \"GET\") return send(200, products.get(id));\n  if (req.method === \"DELETE\") { products.delete(id); return send(204); }\n  send(405, { error: \"method not allowed\" });\n}).listen(3000);",""]]],
      ["Gọi thử bằng curl","Trying it with curl","`-X` chọn phương thức, `-d` là nội dung gửi lên. Cùng một địa chỉ `/products/2` nhưng GET để xem, DELETE để xóa.","`-X` picks the method and `-d` is the body. The address `/products/2` stays the same: GET reads it, DELETE removes it.",[["curl localhost:3000/products\ncurl -X POST -d '{\"name\":\"Coffee\",\"price\":45}' localhost:3000/products\ncurl -X DELETE localhost:3000/products/2\ncurl localhost:3000/products/2","[{\"id\":1,\"name\":\"Tea\",\"price\":30}]\n{\"id\":2,\"name\":\"Coffee\",\"price\":45}\n{\"error\":\"not found\"}","sh"]]],
      ["Gửi lại có an toàn không","Is it safe to retry","Mạng rớt giữa chừng thì client hay gửi lại. GET, PUT, DELETE gửi hai lần vẫn ra kết quả như một lần, gọi là idempotent. POST thì có thể tạo hai đơn hàng, nên API thanh toán thường nhận thêm một khóa để nhận ra request trùng.","When the network drops, clients often retry. Sending GET, PUT or DELETE twice leaves the same result as once, which is called idempotent. POST may create two orders, so payment APIs often accept a key to spot duplicates.",[["POST /orders HTTP/1.1\nIdempotency-Key: 7f3c2a10\nContent-Type: application/json\n\n{\"product\": 1, \"quantity\": 2}",""]]]
    ]]
  ],
  openapi: [
    ["Dùng OpenAPI", "Using OpenAPI", [
      ["Mô tả một API","Describing an API","`paths` ghi địa chỉ, `components` ghi kiểu dùng chung. `$ref` trỏ tới kiểu đã khai báo để khỏi viết lại.","`paths` lists addresses and `components` holds shared types. `$ref` points to a declared type so you don't repeat it.",[["openapi: 3.1.0\ninfo: { title: Shop API, version: 1.0.0 }\npaths:\n  /products/{id}:\n    get:\n      operationId: getProduct\n      parameters:\n        - { name: id, in: path, required: true, schema: { type: integer } }\n      responses:\n        \"200\":\n          description: The product\n          content:\n            application/json:\n              schema: { $ref: \"#/components/schemas/Product\" }\n        \"404\": { description: Not found }\ncomponents:\n  schemas:\n    Product:\n      type: object\n      required: [id, name, price]\n      properties:\n        id: { type: integer }\n        name: { type: string }\n        price: { type: integer }",""]]],
      ["Để FastAPI sinh giúp","Letting FastAPI generate it","Viết hàm có kiểu là đủ. Chạy `fastapi dev`, mở `/docs` để thấy Swagger UI, `/openapi.json` là file mô tả.","Typed functions are enough. Run `fastapi dev`, open `/docs` for Swagger UI, and find the description at `/openapi.json`.",[["from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI(title=\"Shop API\")\n\nclass Product(BaseModel):\n    id: int\n    name: str\n    price: int\n\n@app.get(\"/products/{id}\")\ndef get_product(id: int) -> Product:\n    return Product(id=id, name=\"Tea\", price=30)",""]]],
      ["Sinh kiểu TypeScript","Generating TypeScript types","Từ file mô tả ở trên, một lệnh tạo ra kiểu cho frontend. API đổi thì chạy lại, chỗ nào sai kiểu sẽ báo lỗi.","From the description above, one command creates types for the frontend. Run it again when the API changes and mismatches show up as errors.",[["npx openapi-typescript openapi.yaml -o api.d.ts","","sh"]]]
    ]]
  ],
  grpc: [
    ["Dùng gRPC", "Using gRPC", [
      ["Khai báo trong file .proto","Declaring a .proto file","Số sau dấu `=` là mã của field khi truyền đi, không phải giá trị. `stream` nghĩa là trả về nhiều lần. Lệnh bên dưới sinh code Python.","The number after `=` identifies the field on the wire; it isn't a value. `stream` means many replies. The command below generates Python code.",[["syntax = \"proto3\";\npackage shop;\n\nservice Shop {\n  rpc GetProduct (ProductRequest) returns (Product);\n  rpc WatchPrice (ProductRequest) returns (stream Product);\n}\n\nmessage ProductRequest { int32 id = 1; }\n\nmessage Product {\n  int32 id = 1;\n  string name = 2;\n  int32 price = 3;\n}",""],["pip install grpcio grpcio-tools\npython -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. shop.proto","","sh"]]],
      ["Viết server","Writing the server","Kế thừa lớp `ShopServicer` đã sinh ra và viết nội dung từng hàm. Dùng `yield` để gửi nhiều lần. Cổng `insecure` chỉ để thử trên máy.","Extend the generated `ShopServicer` class and fill in each function. Use `yield` to send several replies. An `insecure` port is only for local testing.",[["from concurrent import futures\nimport grpc\nimport shop_pb2\nimport shop_pb2_grpc\n\nclass Shop(shop_pb2_grpc.ShopServicer):\n    def GetProduct(self, request, context):\n        if request.id != 1:\n            context.abort(grpc.StatusCode.NOT_FOUND, \"no such product\")\n        return shop_pb2.Product(id=1, name=\"Tea\", price=30)\n\n    def WatchPrice(self, request, context):\n        for price in [30, 28, 25]:\n            yield shop_pb2.Product(id=request.id, name=\"Tea\", price=price)\n\nserver = grpc.server(futures.ThreadPoolExecutor(max_workers=4))\nshop_pb2_grpc.add_ShopServicer_to_server(Shop(), server)\nserver.add_insecure_port(\"127.0.0.1:50051\")\nserver.start()\nserver.wait_for_termination()",""]]],
      ["Gọi từ client","Calling it from a client","Stub gọi như hàm thường. Luôn đặt `timeout` để không chờ mãi khi server treo.","The stub is called like a normal function. Always set `timeout` so you don't wait forever on a stuck server.",[["import grpc\nimport shop_pb2\nimport shop_pb2_grpc\n\nwith grpc.insecure_channel(\"127.0.0.1:50051\") as channel:\n    shop = shop_pb2_grpc.ShopStub(channel)\n    tea = shop.GetProduct(shop_pb2.ProductRequest(id=1), timeout=2)\n    print(tea.name, tea.price)\n\n    for update in shop.WatchPrice(shop_pb2.ProductRequest(id=1)):\n        print(update.price)\n\n    try:\n        shop.GetProduct(shop_pb2.ProductRequest(id=9), timeout=2)\n    except grpc.RpcError as error:\n        print(error.code().name)","Tea 30\n30\n28\n25\nNOT_FOUND"]]]
    ]]
  ],
  websocket: [
    ["Dùng WebSocket", "Using WebSocket", [
      ["Server chat nhỏ","A small chat server","Cài thư viện bằng `npm install ws`. Ai gửi tin tới thì server chuyển cho mọi người đang nối.","Install the library with `npm install ws`. Whatever one person sends, the server passes to everyone connected.",[["import { WebSocketServer } from \"ws\";\n\nconst server = new WebSocketServer({ port: 8080 });\nserver.on(\"connection\", (socket) => {\n  socket.on(\"message\", (data) => {\n    for (const client of server.clients) {\n      if (client.readyState === client.OPEN) client.send(data.toString());\n    }\n  });\n});",""]]],
      ["Kết nối từ trình duyệt","Connecting from a browser","`WebSocket` có sẵn trong trình duyệt, không cần thư viện. Đoạn này cũng chạy được bằng Node.js từ bản 22.","`WebSocket` is built into browsers with no library needed. This also runs in Node.js from version 22.",[["const socket = new WebSocket(\"ws://localhost:8080\");\nsocket.onopen = () => socket.send(\"hello\");\nsocket.onmessage = (event) => { console.log(event.data); socket.close(); };","hello"]]],
      ["Kết nối lại khi rớt mạng","Reconnecting after a drop","WebSocket không tự nối lại. Mỗi lần hỏng thì chờ lâu gấp đôi, tối đa 30 giây, thêm chút ngẫu nhiên để mọi client không ùa vào cùng lúc.","WebSocket doesn't reconnect by itself. Double the wait after each failure, up to 30 seconds, plus some randomness so clients don't all rush back together.",[["function connect(url, onMessage, failures = 0) {\n  const socket = new WebSocket(url);\n  socket.onopen = () => { failures = 0; };\n  socket.onmessage = (event) => onMessage(event.data);\n  socket.onclose = () => {\n    const wait = Math.min(30000, 1000 * 2 ** failures) + Math.random() * 500;\n    setTimeout(() => connect(url, onMessage, failures + 1), wait);\n  };\n}\n\nconnect(\"ws://localhost:8080\", (text) => console.log(text));",""]]]
    ]]
  ],
  "graphql": [
    ["Dùng GraphQL", "Using GraphQL", [
      ["Schema và truy vấn", "Schemas and queries",
        "Schema khai báo kiểu, dấu `!` là không null. Client chọn đúng trường cần và truyền giá trị qua biến.",
        "The schema declares types, and `!` means non-null. Clients choose exactly the fields they need and pass values as variables.",
        [[`type User { id: ID!  name: String!  posts(first: Int = 10): [Post!]! }
type Post { id: ID!  title: String!  author: User! }
type Query { user(id: ID!): User }
type Mutation { addPost(title: String!): Post! }`, ""],
        [`query UserPage($id: ID!) {
  user(id: $id) { name posts(first: 5) { title } }
}`, ""]]],
      ["Resolver và DataLoader", "Resolvers and DataLoader",
        "Mỗi trường có một resolver. Lấy tác giả cho 20 bài sẽ thành 20 truy vấn, DataLoader gom lại thành một. Tạo loader mới cho mỗi request.",
        "Each field has a resolver. Fetching authors for 20 posts becomes 20 queries; DataLoader batches them into one. Create loaders per request.",
        [[`const context = () => ({
  users: new DataLoader(async (ids) => {
    const rows = await db.users.findMany({ where: { id: { in: ids } } });
    return ids.map((id) => rows.find((r) => r.id === id));
  })
});
const resolvers = {
  Query: { user: (_, { id }, ctx) => ctx.users.load(id) },
  Post: { author: (post, _, ctx) => ctx.users.load(post.authorId) }
};`, ""]]],
      ["Bảo vệ API", "Protecting the API",
        "Một truy vấn lồng sâu có thể làm sập server. Giới hạn độ sâu và độ phức tạp, dùng danh sách truy vấn được duyệt nếu chỉ có client của mình. Lỗi trả về trong mảng `errors`, thường vẫn kèm HTTP 200.",
        "A deeply nested query can take a server down. Limit depth and complexity, and use an allow-list if only your own clients connect. Errors arrive in an `errors` array, often with HTTP 200.",
        []]
    ]]
  ],
  "prisma": [
    ["Dùng Prisma", "Using Prisma", [
      ["Schema và migration", "Schema and migrations",
        "Model khai trong `schema.prisma`. `migrate dev` sinh file SQL để xem lại, `migrate deploy` chạy trên production.",
        "Models live in `schema.prisma`. `migrate dev` generates SQL you can review, and `migrate deploy` runs in production.",
        [[`model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  posts Post[]
}

model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id])
  authorId Int
  @@index([authorId])
}`, ""],
        [`npx prisma migrate dev --name init
npx prisma migrate deploy
npx prisma studio`, "", "sh"]]],
      ["Truy vấn có kiểu", "Typed queries",
        "Kiểu trả về thay đổi theo `select` và `include`. Chỉ chọn cột cần để giảm dữ liệu.",
        "The return type follows `select` and `include`. Pick only the columns you need.",
        [[`const user = await prisma.user.findUnique({
  where: { email },
  select: { id: true, posts: { where: { title: { contains: "sql" } }, take: 5 } }
});`, ""]]],
      ["Transaction và SQL thuần", "Transactions and raw SQL",
        "`$transaction` với một hàm sẽ rollback khi có lỗi. `$queryRaw` dạng template tự tham số hóa, còn `$queryRawUnsafe` thì không.",
        "`$transaction` with a function rolls back on error. The `$queryRaw` template parameterises values; `$queryRawUnsafe` doesn't.",
        [[`await prisma.$transaction(async (tx) => {
  const from = await tx.account.update({ where: { id: a }, data: { balance: { decrement: 100 } } });
  if (from.balance < 0) throw new Error("Insufficient funds");
  await tx.account.update({ where: { id: b }, data: { balance: { increment: 100 } } });
});
const rows = await prisma.$queryRaw\`SELECT date_trunc('day', "createdAt") d, count(*) FROM "Post" GROUP BY 1\`;`, ""]]]
    ]]
  ],
  "hibernate": [
    ["Dùng Hibernate", "Using Hibernate", [
      ["Entity và dirty checking", "Entities and dirty checking",
        "Entity lấy trong transaction thì được theo dõi: sửa thuộc tính là Hibernate tự sinh `UPDATE` khi commit, không cần gọi lưu.",
        "Entities loaded in a transaction are tracked: change a property and Hibernate issues the `UPDATE` at commit without a save call.",
        [[`@Entity
class Book {
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE) Long id;
    String title;
    @ManyToOne(fetch = FetchType.LAZY) Author author;
    @Version int version;          // optimistic locking
}

sessionFactory.inTransaction(session -> {
    Book book = session.find(Book.class, 1L);
    book.title = "New title";      // UPDATE on commit
});`, ""]]],
      ["N+1 và LazyInitializationException", "N+1 and LazyInitializationException",
        "`@ManyToOne` mặc định là EAGER, nên đổi sang LAZY. Lấy quan hệ cần dùng bằng `join fetch` ngay trong truy vấn, thay vì để session mở tới tận view.",
        "`@ManyToOne` is EAGER by default, so switch it to LAZY. Load the relations you need with `join fetch` instead of keeping the session open until the view.",
        [[`List<Book> books = session.createSelectionQuery(
        "from Book b join fetch b.author where b.title like :q", Book.class)
    .setParameter("q", "%java%")
    .setMaxResults(20)
    .getResultList();`, ""]]],
      ["Ghi hàng loạt", "Bulk writes",
        "Bật batch và xả session theo từng đợt để không giữ hàng nghìn entity trong bộ nhớ. ID kiểu `IDENTITY` làm mất batch insert.",
        "Enable batching and clear the session periodically so it doesn't hold thousands of entities. `IDENTITY` ids disable batched inserts.",
        [[`// hibernate.jdbc.batch_size=50, hibernate.order_inserts=true
for (int i = 0; i < rows.size(); i++) {
    session.persist(rows.get(i));
    if (i % 50 == 49) { session.flush(); session.clear(); }
}`, ""]]]
    ]]
  ],
  "kafka": [
    ["Dùng Kafka", "Using Kafka", [
      ["Topic, partition, consumer group", "Topics, partitions, consumer groups",
        "Thứ tự chỉ đảm bảo trong một partition. Cùng key vào cùng partition. Mỗi partition chỉ do một consumer trong group đọc, nên số partition là giới hạn song song.",
        "Order holds only within a partition, and equal keys go to the same one. Each partition is read by one consumer per group, so partitions cap parallelism.",
        [[`kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 6 --replication-factor 3
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing`, "", "sh"]]],
      ["Producer", "Producers",
        "`acks=all` cùng producer idempotent tránh mất và tránh trùng do gửi lại. `send` là bất đồng bộ, phải xem kết quả trong callback.",
        "`acks=all` with an idempotent producer avoids loss and duplicates from retries. `send` is asynchronous, so check the callback.",
        [[`props.put("acks", "all");
props.put("enable.idempotence", "true");
try (var producer = new KafkaProducer<String, String>(props)) {
    producer.send(new ProducerRecord<>("orders", order.customerId(), json), (meta, error) -> {
        if (error != null) log.error("send failed", error);
    });
}`, ""]]],
      ["Consumer", "Consumers",
        "Commit offset sau khi xử lý xong thì được at-least-once, nghĩa là có thể nhận trùng. Xử lý phải idempotent, ví dụ upsert theo id của event.",
        "Committing offsets after processing gives at-least-once delivery, so duplicates can happen. Make processing idempotent, for example by upserting on the event id.",
        [[`props.put("enable.auto.commit", "false");
consumer.subscribe(List.of("orders"));
while (running) {
    for (var record : consumer.poll(Duration.ofMillis(500))) {
        repository.upsert(record.key(), record.value());
    }
    consumer.commitSync();
}`, ""]]]
    ]]
  ],
  "rabbitmq": [
    ["Dùng RabbitMQ", "Using RabbitMQ", [
      ["Exchange và queue", "Exchanges and queues",
        "Producer gửi vào exchange, exchange chuyển tới queue theo binding. `direct` khớp chính xác, `topic` khớp theo mẫu, `fanout` gửi tất cả.",
        "Producers publish to an exchange, which routes to queues by bindings. `direct` matches exactly, `topic` by pattern and `fanout` sends everywhere.",
        [[`import pika

channel = pika.BlockingConnection(pika.ConnectionParameters("localhost")).channel()
channel.exchange_declare("events", exchange_type="topic", durable=True)
channel.queue_declare("emails", durable=True, arguments={"x-queue-type": "quorum"})
channel.queue_bind("emails", "events", routing_key="order.*")
channel.basic_publish("events", "order.created", b'{"id": 1}',
                      pika.BasicProperties(delivery_mode=2))`, ""]]],
      ["Ack và prefetch", "Acks and prefetch",
        "Chỉ ack sau khi làm xong. Worker chết trước khi ack thì message được giao lại. `prefetch` giới hạn số message mỗi worker giữ, nhờ đó chia việc đều.",
        "Ack only when the work is done. If a worker dies first, the message is redelivered. `prefetch` caps how many each worker holds, which spreads work evenly.",
        [[`def handle(ch, method, properties, body):
    try:
        send_email(body)
        ch.basic_ack(method.delivery_tag)
    except Exception:
        ch.basic_nack(method.delivery_tag, requeue=False)   # to the dead letter exchange

channel.basic_qos(prefetch_count=10)
channel.basic_consume("emails", handle)
channel.start_consuming()`, ""]]],
      ["Dead letter", "Dead letters",
        "Message bị từ chối hoặc quá hạn được chuyển sang exchange dự phòng để xem lại, thay vì lặp vô hạn. Theo dõi độ dài queue vì hàng đợi dài lên là dấu hiệu worker không kịp.",
        "Rejected or expired messages move to a fallback exchange for inspection instead of looping forever. Watch queue length: growth means workers can't keep up.",
        [[`rabbitmqctl set_policy dlx "^emails$" '{"dead-letter-exchange":"failed"}' --apply-to queues
rabbitmqctl list_queues name messages consumers`, "", "sh"]]]
    ]]
  ],
  "postgresql": [
    ["Dùng PostgreSQL", "Using PostgreSQL", [
      ["Bảng và ràng buộc", "Tables and constraints",
        "Để database giữ dữ liệu đúng bằng `NOT NULL`, `UNIQUE`, `CHECK` và khóa ngoại. Dùng `timestamptz` cho thời gian, `numeric` cho tiền, `text` cho chữ.",
        "Let the database keep data valid with `NOT NULL`, `UNIQUE`, `CHECK` and foreign keys. Use `timestamptz` for time, `numeric` for money and `text` for strings.",
        [[`CREATE TABLE users (
  id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE
);
CREATE TABLE orders (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    bigint NOT NULL REFERENCES users(id),
  total      numeric(12, 2) NOT NULL CHECK (total >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);`, ""]]],
      ["Upsert và RETURNING", "Upserts and RETURNING",
        "`ON CONFLICT` cập nhật nếu dòng đã có, không bị lỗi khi hai request tới cùng lúc. `RETURNING` trả lại dòng vừa ghi, khỏi truy vấn thêm.",
        "`ON CONFLICT` updates an existing row and stays safe when two requests race. `RETURNING` gives back the written row without another query.",
        [[`INSERT INTO users (email) VALUES ('an@example.com')
ON CONFLICT (email) DO UPDATE SET email = excluded.email
RETURNING id;`, ""]]],
      ["JSONB", "JSONB",
        "`jsonb` hợp cho phần dữ liệu có cấu trúc thay đổi. Trường hay lọc và nối bảng thì nên là cột thật.",
        "`jsonb` suits data whose shape varies. Fields you often filter or join on should be real columns.",
        [[`CREATE TABLE events (id bigserial PRIMARY KEY, data jsonb NOT NULL);
CREATE INDEX ON events USING gin (data jsonb_path_ops);

SELECT data->>'page' AS page, count(*)
FROM events
WHERE data @> '{"type": "view"}'
GROUP BY 1 ORDER BY 2 DESC;`, ""]]]
    ]],
    ["Hiệu năng và vận hành", "Performance and operations", [
      ["Index và EXPLAIN", "Indexes and EXPLAIN",
        "`EXPLAIN (ANALYZE, BUFFERS)` chạy thật truy vấn rồi cho biết từng bước tốn bao lâu. Index nhiều cột hiệu quả nhất khi điều kiện dùng cột đứng đầu. PostgreSQL không tự tạo index cho khóa ngoại.",
        "`EXPLAIN (ANALYZE, BUFFERS)` runs the query and reports the cost of each step. Multi-column indexes work best when the condition uses the leading column. PostgreSQL doesn't index foreign keys automatically.",
        [[`EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;

CREATE INDEX CONCURRENTLY orders_user_created ON orders (user_id, created_at DESC);`, ""]]],
      ["Transaction và khóa", "Transactions and locks",
        "`FOR UPDATE` khóa dòng cho tới khi commit. `SKIP LOCKED` cho nhiều worker lấy việc từ cùng một bảng mà không chờ nhau. Transaction để mở lâu cản vacuum dọn dòng cũ.",
        "`FOR UPDATE` locks rows until commit. `SKIP LOCKED` lets several workers take jobs from one table without waiting. Long-open transactions stop vacuum from cleaning up old rows.",
        [[`BEGIN;
SELECT id, payload FROM jobs
WHERE done_at IS NULL
ORDER BY id LIMIT 1
FOR UPDATE SKIP LOCKED;
-- do the work, then
UPDATE jobs SET done_at = now() WHERE id = 7;
COMMIT;`, ""]]],
      ["Sao lưu và kết nối", "Backups and connections",
        "`pg_dump` tạo bản sao lưu nhất quán khi database vẫn chạy. Mỗi kết nối là một process, nên app nhiều instance cần pooler như PgBouncer. Bản sao lưu chưa từng khôi phục thử thì chưa đáng tin.",
        "`pg_dump` takes a consistent backup while the database runs. Each connection is a process, so apps with many instances need a pooler such as PgBouncer. A backup you've never restored can't be trusted.",
        [[`pg_dump --format=custom --file=shop.dump shop
createdb shop_test
pg_restore --dbname=shop_test shop.dump
psql shop -c "SELECT pid, state, query FROM pg_stat_activity WHERE state <> 'idle'"`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["NOT IN gặp NULL", "NOT IN meets NULL",
        "Chỉ cần một giá trị NULL trong danh sách là `NOT IN` không trả về dòng nào, và không báo lỗi. `NOT EXISTS` cho kết quả đúng. Ví dụ chạy trên SQLite, PostgreSQL cho cùng kết quả.",
        "A single NULL in the list makes `NOT IN` return no rows, with no error. `NOT EXISTS` gives the right answer. This ran on SQLite; PostgreSQL behaves the same.",
        [[`CREATE TABLE users(id INTEGER); CREATE TABLE orders(user_id INTEGER);
INSERT INTO users VALUES (1), (2), (3);
INSERT INTO orders VALUES (1), (NULL);

SELECT count(*) AS not_in FROM users WHERE id NOT IN (SELECT user_id FROM orders);
SELECT count(*) AS not_exists FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);`, `not_in
------
0
not_exists
----------
2`]]],
      ["Migration khóa bảng", "Migrations that lock tables",
        "Chạy nhanh trên máy bạn không có nghĩa là nhanh với bảng 10 triệu dòng. Tạo index thường chặn ghi, đổi kiểu cột thường viết lại cả bảng. Đặt `lock_timeout` để migration tự bỏ cuộc thay vì làm treo app.",
        "Fast on your laptop doesn't mean fast on 10 million rows. A plain index build blocks writes, and changing a column type usually rewrites the table. Set `lock_timeout` so a migration gives up instead of freezing the app.",
        [[`SET lock_timeout = '3s';
CREATE INDEX CONCURRENTLY orders_status ON orders (status);

ALTER TABLE orders ADD COLUMN note text;                       -- instant
ALTER TABLE orders ADD CONSTRAINT total_ok CHECK (total >= 0) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT total_ok;               -- doesn't block writes`, ""]]],
      ["JOIN làm tổng tăng gấp đôi", "JOINs that inflate totals",
        "Nối hai bảng con vào cùng một bảng cha tạo ra mọi cặp ghép, nên `SUM` bị nhân lên. Con số nhìn vẫn hợp lý nên khó thấy. Tính tổng từng bảng trước, rồi mới nối.",
        "Joining two child tables to one parent creates every combination, so `SUM` is multiplied. The number still looks plausible, which hides it. Aggregate each table first, then join.",
        [[`CREATE TABLE payments(user_id, amount); CREATE TABLE visits(user_id);
INSERT INTO payments VALUES (1, 100);
INSERT INTO visits VALUES (1), (1), (1);

SELECT sum(p.amount) AS wrong FROM payments p JOIN visits v USING (user_id);
SELECT sum(p.amount) AS correct FROM payments p
WHERE EXISTS (SELECT 1 FROM visits v WHERE v.user_id = p.user_id);`, `wrong
-----
300
correct
-------
100`]]]
    ]]
  ],
  "mysql": [
    ["Dùng MySQL", "Using MySQL", [
      ["Bảng và charset", "Tables and charset",
        "Dùng `utf8mb4`, bảng mã `utf8` cũ của MySQL chỉ chứa ba byte nên không lưu được emoji. InnoDB xếp dữ liệu theo khóa chính, vì vậy khóa ngắn và tăng dần ghi nhanh hơn.",
        "Use `utf8mb4`: MySQL's old `utf8` holds only three bytes and can't store emoji. InnoDB orders rows by primary key, so short, increasing keys write faster.",
        [[`CREATE TABLE products (
  id    BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sku   VARCHAR(32) NOT NULL UNIQUE,
  name  VARCHAR(200) NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  INDEX (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO products (sku, name, price) VALUES ('A1', 'Desk', 120) AS new
ON DUPLICATE KEY UPDATE price = new.price;`, ""]]],
      ["EXPLAIN và truy vấn chậm", "EXPLAIN and slow queries",
        "Cột `type` bằng `ALL` nghĩa là đọc cả bảng. Bọc cột trong hàm khiến index không dùng được, nên viết điều kiện theo khoảng.",
        "A `type` of `ALL` means a full table scan. Wrapping a column in a function defeats the index, so write range conditions.",
        [[`EXPLAIN ANALYZE SELECT * FROM orders WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01';
-- instead of WHERE YEAR(created_at) = 2026

SET GLOBAL slow_query_log = ON;
SET GLOBAL long_query_time = 0.5;`, ""]]],
      ["Quyền và sao lưu", "Users and backups",
        "App dùng tài khoản riêng, chỉ có quyền trên database của nó. `--single-transaction` sao lưu InnoDB mà không khóa bảng.",
        "Give the app its own account limited to its database. `--single-transaction` backs up InnoDB without locking tables.",
        [[`CREATE USER 'shop'@'10.0.0.%' IDENTIFIED BY 'change-me';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'shop'@'10.0.0.%';`, ""],
        [`mysqldump --single-transaction --routines shop > shop.sql
mysql shop_test < shop.sql`, "", "sh"]]]
    ]]
  ],
  "sql-server": [
    ["Dùng SQL Server", "Using SQL Server", [
      ["T-SQL cơ bản", "T-SQL basics",
        "Dùng `NVARCHAR` và tiền tố `N` cho chữ Unicode. `OUTPUT` trả về dòng vừa ghi. Phân trang bằng `OFFSET ... FETCH`.",
        "Use `NVARCHAR` and the `N` prefix for Unicode text. `OUTPUT` returns written rows. Page with `OFFSET ... FETCH`.",
        [[`CREATE TABLE dbo.Products (
  Id    INT IDENTITY PRIMARY KEY,
  Name  NVARCHAR(200) NOT NULL,
  Price DECIMAL(12, 2) NOT NULL
);
INSERT dbo.Products (Name, Price) OUTPUT inserted.Id VALUES (N'Café table', 120);

SELECT Id, Name FROM dbo.Products ORDER BY Id OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;`, ""]]],
      ["Procedure và lỗi", "Procedures and errors",
        "`SET XACT_ABORT ON` tự rollback khi có lỗi. `THROW` ném lại lỗi gốc cho app.",
        "`SET XACT_ABORT ON` rolls back on errors. `THROW` re-raises the original error to the app.",
        [[`CREATE OR ALTER PROCEDURE dbo.Transfer @From INT, @To INT, @Amount DECIMAL(12, 2) AS
BEGIN
  SET NOCOUNT, XACT_ABORT ON;
  BEGIN TRY
    BEGIN TRAN;
    UPDATE dbo.Accounts SET Balance -= @Amount WHERE Id = @From AND Balance >= @Amount;
    IF @@ROWCOUNT = 0 THROW 50001, 'Insufficient funds', 1;
    UPDATE dbo.Accounts SET Balance += @Amount WHERE Id = @To;
    COMMIT;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;
  END CATCH
END`, ""]]],
      ["Index và execution plan", "Indexes and execution plans",
        "Cột trong `INCLUDE` giúp truy vấn đọc xong ngay trên index. Query Store giữ lịch sử plan để so khi truy vấn bỗng chậm đi.",
        "`INCLUDE` columns let a query finish on the index alone. Query Store keeps plan history to compare when a query suddenly slows down.",
        [[`CREATE INDEX IX_Orders_Customer ON dbo.Orders (CustomerId, CreatedAt DESC) INCLUDE (Total);
SET STATISTICS IO, TIME ON;
ALTER DATABASE Shop SET QUERY_STORE = ON;`, ""]]]
    ]]
  ],
  "sqlite": [
    ["Dùng SQLite", "Using SQLite", [
      ["Mở file và thiết lập", "Opening and settings",
        "Cả database là một file, thư viện chạy ngay trong app. WAL cho phép đọc trong lúc ghi, nhưng mỗi lúc vẫn chỉ có một nơi ghi. Khóa ngoại mặc định tắt và phải bật ở mỗi kết nối.",
        "The database is one file and the library runs inside your app. WAL allows reads during a write, but there's still one writer at a time. Foreign keys are off by default and must be enabled per connection.",
        [[`PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;

CREATE TABLE notes (
  id   INTEGER PRIMARY KEY,
  body TEXT NOT NULL,
  at   TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;`, ""]]],
      ["Dùng trong code", "From code",
        "Gom nhiều lệnh ghi vào một transaction, nhanh hơn rất nhiều vì chỉ đồng bộ đĩa một lần. Truyền giá trị bằng `?`.",
        "Group writes into one transaction: it's far faster because the disk syncs once. Pass values with `?`.",
        [[`import sqlite3

db = sqlite3.connect("notes.db")
with db:                                  # commit, or roll back on error
    db.executemany("INSERT INTO notes (body) VALUES (?)", [("a",), ("b",)])
for row in db.execute("SELECT id, body FROM notes WHERE body = ?", ("a",)):
    print(row)`, ""]]],
      ["Dòng lệnh và sao lưu", "The shell and backups",
        "Không copy file khi app đang ghi, dùng `.backup` hoặc `VACUUM INTO`. Tìm toàn văn có sẵn qua FTS5.",
        "Don't copy the file while the app is writing: use `.backup` or `VACUUM INTO`. Full-text search is built in as FTS5.",
        [[`sqlite3 notes.db ".schema"
sqlite3 -box notes.db "SELECT * FROM notes LIMIT 5"
sqlite3 notes.db ".backup notes-backup.db"`, "", "sh"],
        [`CREATE VIRTUAL TABLE docs USING fts5(title, body);
SELECT title FROM docs WHERE docs MATCH 'sqlite AND wal' ORDER BY rank;`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Cột số nhận cả chữ", "Number columns that accept text",
        "Kiểu cột trong SQLite chỉ là gợi ý. Chữ vẫn lưu được vào cột INTEGER rồi gây lỗi ở nơi khác. Thêm `STRICT` khi tạo bảng.",
        "Column types in SQLite are only hints. Text goes into an INTEGER column and breaks something elsewhere. Add `STRICT` when creating tables.",
        [[`CREATE TABLE loose(age INTEGER);
INSERT INTO loose VALUES ('abc'), ('42');
SELECT age, typeof(age) FROM loose;

CREATE TABLE tight(age INTEGER) STRICT;
INSERT INTO tight VALUES ('abc');`, `age  typeof(age)
---  -----------
abc  text
42   integer
Runtime error near line 6: cannot store TEXT value in INTEGER column tight.age (19)`]]],
      ["Thêm mà không commit", "Writes without a commit",
        "Code Python mở transaction tự động khi ghi. Quên `commit` thì dữ liệu mất khi đóng kết nối, dù trong lúc chạy vẫn đọc thấy.",
        "Python opens a transaction automatically on a write. Forget `commit` and the data is gone when the connection closes, even though it was visible while running.",
        [[`import os, sqlite3, tempfile
path = os.path.join(tempfile.mkdtemp(), "app.db")
db = sqlite3.connect(path)
db.execute("CREATE TABLE notes(body)")
db.execute("INSERT INTO notes VALUES('hello')")
print("same connection:", db.execute("SELECT count(*) FROM notes").fetchone()[0])
db.close()
print("after reopening:", sqlite3.connect(path).execute("SELECT count(*) FROM notes").fetchone()[0])`, `same connection: 1
after reopening: 0`]]],
      ["So sánh ngày dạng chữ", "Dates stored as text",
        "SQLite không có kiểu ngày. Lưu `YYYY-MM-DD` thì so sánh chữ vẫn đúng thứ tự, còn `D/M/YYYY` thì sai mà không báo gì.",
        "SQLite has no date type. Stored as `YYYY-MM-DD`, text comparison keeps the right order. With `D/M/YYYY` it's silently wrong.",
        [[`SELECT '2026-02-01' < '2026-10-01' AS iso_correct;
SELECT '1/10/2026' < '2/2/2026' AS slash_wrong;
SELECT date('2026-01-31', '+1 month') AS overflow;`, `iso_correct
-----------
1
slash_wrong
-----------
1
overflow
----------
2026-03-03`]]]
    ]]
  ],
  "mongodb": [
    ["Dùng MongoDB", "Using MongoDB", [
      ["Đọc và ghi document", "Reading and writing documents",
        "Document là object kiểu JSON. Toán tử như `$set`, `$inc`, `$push` sửa đúng một phần và là atomic trên một document.",
        "A document is a JSON-like object. Operators such as `$set`, `$inc` and `$push` change one part and are atomic per document.",
        [[`db.posts.insertOne({ title: "Hello", tags: ["js"], views: 0, comments: [] });
db.posts.find({ tags: "js", views: { $gte: 10 } }, { title: 1 }).sort({ views: -1 }).limit(10);
db.posts.updateOne({ _id: id }, { $inc: { views: 1 }, $push: { comments: { by: "an", text: "Nice" } } });`, ""]]],
      ["Nhúng hay tham chiếu", "Embed or reference",
        "Dữ liệu luôn đọc cùng nhau thì nhúng. Danh sách tăng không giới hạn thì tách collection, vì một document tối đa 16 MB. Thêm schema validation để dữ liệu không lộn xộn dần.",
        "Embed data that's always read together. Put unbounded lists in their own collection, since a document is capped at 16 MB. Add schema validation so data doesn't drift.",
        [[`db.createCollection("users", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["email"],
    properties: { email: { bsonType: "string" }, age: { bsonType: "int", minimum: 0 } }
  } }
});
db.users.createIndex({ email: 1 }, { unique: true });`, ""]]],
      ["Aggregation", "Aggregation",
        "Pipeline xử lý dữ liệu qua từng bước. Đặt `$match` trước để dùng được index. `$lookup` nối collection nhưng tốn hơn dữ liệu nhúng.",
        "A pipeline processes data in stages. Put `$match` first so it can use an index. `$lookup` joins collections but costs more than embedded data.",
        [[`db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$customerId", total: { $sum: "$total" }, orders: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]);
db.orders.find({ status: "paid" }).explain("executionStats");`, ""]]]
    ]]
  ],
  "redis": [
    ["Dùng Redis", "Using Redis", [
      ["Cache có hạn", "Caching with expiry",
        "Luôn đặt thời gian hết hạn cho cache. Quy trình cache-aside: đọc Redis, không có thì đọc database rồi ghi lại vào Redis.",
        "Always give cache entries an expiry. Cache-aside means reading Redis first, then the database on a miss, then writing back.",
        [[`async function getUser(id) {
  const key = \`user:\${id}\`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);
  const user = await db.users.find(id);
  await redis.set(key, JSON.stringify(user), { EX: 300 });
  return user;
}`, ""]]],
      ["Kiểu dữ liệu", "Data types",
        "Hash cho object, list cho hàng đợi, set cho tập không trùng, sorted set cho bảng xếp hạng. Mỗi lệnh là atomic nên đếm không bị sai khi nhiều nơi cùng ghi.",
        "Hashes suit objects, lists queues, sets unique items and sorted sets leaderboards. Each command is atomic, so counters stay right under concurrent writes.",
        [[`redis-cli HSET user:1 name An city Hue
redis-cli INCR page:home:views
redis-cli ZADD scores 120 an 95 binh
redis-cli ZRANGE scores 0 9 REV WITHSCORES`, "", "sh"]]],
      ["Giới hạn tần suất và khóa", "Rate limits and locks",
        "Đếm theo khung thời gian để giới hạn request. Khóa bằng `SET NX` cần thời hạn và giá trị ngẫu nhiên, để chỉ người giữ khóa mới mở được.",
        "Count per time window to limit requests. A `SET NX` lock needs an expiry and a random value, so only the holder can release it.",
        [[`const key = \`rate:\${ip}:\${Math.floor(Date.now() / 60000)}\`;
const [count] = await redis.multi().incr(key).expire(key, 60).exec();
if (count > 100) return res.status(429).end();

const token = crypto.randomUUID();
const locked = await redis.set("lock:report", token, { NX: true, PX: 30000 });`, ""]]],
      ["Bộ nhớ và lưu xuống đĩa", "Memory and persistence",
        "Đặt `maxmemory` cùng chính sách xóa, nếu không Redis sẽ báo lỗi hoặc bị hệ điều hành tắt khi hết RAM. AOF giữ dữ liệu tốt hơn snapshot RDB. Không chạy `KEYS *` trên production, dùng `SCAN`.",
        "Set `maxmemory` with an eviction policy, or Redis fails writes or gets killed when RAM runs out. AOF loses less data than RDB snapshots. Use `SCAN`, never `KEYS *`, in production.",
        [[`maxmemory 512mb
maxmemory-policy allkeys-lru
appendonly yes
appendfsync everysec`, ""]]]
    ]]
  ],
  "cassandra": [
    ["Dùng Cassandra", "Using Cassandra", [
      ["Thiết kế theo truy vấn", "Query-first design",
        "Mỗi truy vấn có bảng riêng, chấp nhận lưu trùng. Partition key quyết định dữ liệu nằm ở node nào, clustering key quyết định thứ tự bên trong.",
        "Give each query its own table and accept duplicated data. The partition key decides which nodes hold the data, and clustering keys decide the order inside.",
        [[`CREATE KEYSPACE chat WITH replication = {'class': 'NetworkTopologyStrategy', 'dc1': 3};

CREATE TABLE chat.messages (
  room_id uuid,
  day     date,
  sent_at timeuuid,
  body    text,
  PRIMARY KEY ((room_id, day), sent_at)
) WITH CLUSTERING ORDER BY (sent_at DESC);`, ""]]],
      ["Đọc và ghi", "Reads and writes",
        "Truy vấn phải có đủ partition key. Cần `ALLOW FILTERING` thường là dấu hiệu thiếu bảng. `INSERT` thực chất là upsert.",
        "Queries must include the whole partition key. Needing `ALLOW FILTERING` usually means a table is missing. `INSERT` is really an upsert.",
        [[`INSERT INTO chat.messages (room_id, day, sent_at, body)
VALUES (62c36092-82a1-3a00-93d1-46196ee77204, '2026-05-01', now(), 'hi') USING TTL 2592000;

SELECT body FROM chat.messages
WHERE room_id = 62c36092-82a1-3a00-93d1-46196ee77204 AND day = '2026-05-01' LIMIT 50;`, ""]]],
      ["Consistency và tombstone", "Consistency and tombstones",
        "Với ba bản sao, ghi và đọc cùng ở mức `QUORUM` thì luôn thấy dữ liệu mới nhất. Xóa tạo tombstone và làm chậm đọc, nên tránh dùng bảng Cassandra làm hàng đợi.",
        "With three replicas, `QUORUM` writes plus `QUORUM` reads always see the latest data. Deletes create tombstones that slow reads, so don't use a Cassandra table as a queue.",
        [[`nodetool status
nodetool tablestats chat.messages
nodetool repair -pr chat`, "", "sh"]]]
    ]]
  ],
  "dynamodb": [
    ["Dùng DynamoDB", "Using DynamoDB", [
      ["Khóa và truy vấn", "Keys and queries",
        "`Query` đọc trong một partition key và sắp theo sort key. `Scan` đọc cả bảng và tính tiền theo lượng đọc, chỉ dùng cho việc hiếm.",
        "`Query` reads within one partition key, ordered by the sort key. `Scan` reads the whole table and bills for it, so keep it for rare jobs.",
        [[`import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Items } = await client.send(new QueryCommand({
  TableName: "shop",
  KeyConditionExpression: "pk = :pk AND begins_with(sk, :sk)",
  ExpressionAttributeValues: { ":pk": "USER#1", ":sk": "ORDER#" },
  ScanIndexForward: false,
  Limit: 20
}));`, ""]]],
      ["Ghi có điều kiện", "Conditional writes",
        "Điều kiện được kiểm tra cùng lúc với việc ghi, nên tránh được ghi đè. Nhiều item cần đổi cùng nhau thì dùng `TransactWrite`.",
        "Conditions are checked together with the write, which prevents overwrites. Use `TransactWrite` when several items must change together.",
        [[`await client.send(new UpdateCommand({
  TableName: "shop",
  Key: { pk: "PRODUCT#7", sk: "STOCK" },
  UpdateExpression: "SET quantity = quantity - :n",
  ConditionExpression: "quantity >= :n",
  ExpressionAttributeValues: { ":n": 1 }
}));`, ""]]],
      ["Index phụ và chi phí", "Secondary indexes and cost",
        "GSI cho truy vấn theo khóa khác nhưng đọc trễ một chút và tính tiền ghi thêm. Chế độ on-demand hợp khi tải thất thường. Khóa phân bố lệch gây hot partition.",
        "A GSI queries by another key, with slightly stale reads and extra write cost. On-demand mode suits uneven load. Skewed keys create hot partitions.",
        [[`aws dynamodb create-table --table-name shop --billing-mode PAY_PER_REQUEST \\
  --attribute-definitions AttributeName=pk,AttributeType=S AttributeName=sk,AttributeType=S \\
  --key-schema AttributeName=pk,KeyType=HASH AttributeName=sk,KeyType=RANGE`, "", "sh"]]]
    ]]
  ],
  "elasticsearch": [
    ["Dùng Elasticsearch", "Using Elasticsearch", [
      ["Mapping", "Mappings",
        "`text` được tách từ để tìm kiếm, `keyword` giữ nguyên để lọc và gom nhóm. Kiểu của trường đã có không đổi được, phải tạo index mới rồi reindex.",
        "`text` is analysed for search, while `keyword` stays exact for filters and grouping. You can't change an existing field's type: create a new index and reindex.",
        [[`PUT /products
{
  "mappings": { "properties": {
    "name":  { "type": "text", "fields": { "raw": { "type": "keyword" } } },
    "brand": { "type": "keyword" },
    "price": { "type": "double" }
  } }
}`, ""]]],
      ["Tìm kiếm", "Searching",
        "`must` tính điểm liên quan, `filter` chỉ lọc nên nhanh hơn và cache được. `fuzziness` chấp nhận gõ sai.",
        "`must` affects the relevance score; `filter` only filters, so it's faster and cacheable. `fuzziness` tolerates typos.",
        [[`GET /products/_search
{
  "query": { "bool": {
    "must":   [{ "match": { "name": { "query": "wireles mouse", "fuzziness": "AUTO" } } }],
    "filter": [{ "term": { "brand": "logi" } }, { "range": { "price": { "lte": 50 } } }]
  } },
  "aggs": { "brands": { "terms": { "field": "brand" } } }
}`, ""]]],
      ["Đưa dữ liệu vào", "Indexing data",
        "Dùng `_bulk` cho nhiều document. Dữ liệu mới tìm thấy sau khoảng một giây. Giữ dữ liệu gốc ở database chính, Elasticsearch là bản sao để tìm.",
        "Use `_bulk` for many documents. New data becomes searchable after about a second. Keep the source of truth in your main database and treat Elasticsearch as a search copy.",
        [[`POST /_bulk
{ "index": { "_index": "products", "_id": "1" } }
{ "name": "Wireless mouse", "brand": "logi", "price": 25 }
{ "delete": { "_index": "products", "_id": "2" } }`, ""]]]
    ]]
  ],
  "bash": [
    ["Viết script Bash", "Writing Bash scripts", [
      ["Biến và dấu nháy", "Variables and quoting",
        "Luôn đặt biến trong nháy kép, nếu không tên file có dấu cách sẽ bị tách thành nhiều từ. `set -euo pipefail` cho script dừng khi có lệnh lỗi hoặc biến chưa khai báo.",
        "Always double-quote variables, or file names with spaces split into several words. `set -euo pipefail` stops the script on failed commands and unset variables.",
        [[`#!/usr/bin/env bash
set -euo pipefail

dir=\${1:?usage: backup.sh DIR}
name="$(basename "$dir")-$(date +%F).tar.gz"
tar -czf "$name" "$dir"
echo "saved $name"`, ""]]],
      ["Cắt và thay chuỗi","Cutting and replacing text","Bash cắt, thay chuỗi ngay trong `${...}`, không cần gọi `sed`. `%` cắt ở cuối, `#` cắt ở đầu, viết đôi là cắt phần dài nhất. `read` với `IFS` tách chuỗi theo dấu phẩy. `^^` cần Bash 4 trở lên, mà macOS có sẵn bản 3.2.","Bash cuts and replaces text inside `${...}` without calling `sed`. `%` cuts from the end and `#` from the start; doubled, they cut the longest match. `read` with `IFS` splits on a comma. `^^` needs Bash 4 or later, while macOS ships 3.2.",[["file=\"report-2026.tar.gz\"\n\necho \"${#file}\"            # length\necho \"${file:0:6}\"         # 6 characters from position 0\necho \"${file%.tar.gz}\"     # cut from the end\necho \"${file##*.}\"         # keep what follows the last dot\necho \"${file/2026/2027}\"   # replace\necho \"${file^^}\"           # upper case\n\nIFS=, read -r name age <<< \"An,20\"\necho \"$name is $age\"","18\nreport\nreport-2026\ngz\nreport-2027.tar.gz\nREPORT-2026.TAR.GZ\nAn is 20","bash"]]],
      ["Điều kiện và vòng lặp", "Conditions and loops",
        "Dùng `[[ ]]` thay cho `[ ]`. Lặp qua file bằng glob, không lặp qua kết quả của `ls`.",
        "Use `[[ ]]` rather than `[ ]`. Loop over files with a glob, never over the output of `ls`.",
        [[`for file in logs/*.log; do
  [[ -s "$file" ]] || continue
  lines=$(wc -l < "$file")
  if (( lines > 1000 )); then gzip "$file"; fi
done

while IFS=, read -r name email; do
  echo "$name <$email>"
done < users.csv`, ""]]],
      ["Pipe và chuyển hướng", "Pipes and redirection",
        "`>` ghi đè, `>>` ghi nối, `2>&1` gộp lỗi vào output. Pipe đưa output của lệnh trước vào lệnh sau.",
        "`>` overwrites, `>>` appends and `2>&1` merges errors into output. A pipe feeds one command's output to the next.",
        [[`cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head
make > build.log 2>&1
diff <(sort a.txt) <(sort b.txt)`, "", "sh"]]],
      ["Hàm, mảng, dọn dẹp", "Functions, arrays, cleanup",
        "`trap` chạy khi script kết thúc, kể cả lúc lỗi. Dùng mảng để ghép tham số, tránh ghép chuỗi. Kiểm tra script bằng ShellCheck.",
        "`trap` runs when the script ends, even on failure. Build arguments in an array, not a string. Check scripts with ShellCheck.",
        [[`tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

fetch() {
  local url=$1 out=$2
  local args=(--fail --silent --location)
  [[ -n "\${TOKEN:-}" ]] && args+=(--header "Authorization: Bearer $TOKEN")
  curl "\${args[@]}" --output "$out" "$url"
}
fetch https://example.com "$tmp/page.html"`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Biến rỗng và lệnh xóa", "Empty variables and rm",
        "Biến viết sai tên hoặc rỗng thì `rm -rf \"$DIR/\"*` thành `rm -rf /*`. Dấu `:?` dừng script ngay. Khi đọc script lạ, thêm `echo` trước lệnh xóa để xem nó định xóa gì.",
        "A misspelled or empty variable turns `rm -rf \"$DIR/\"*` into `rm -rf /*`. `:?` stops the script instead. When reading an unfamiliar script, put `echo` before the delete to see what it would remove.",
        [[`BUILD_DIR=""
echo rm -rf "$BUILD_DIR/"'*'

( echo rm -rf "\${BUILD_DIR:?is empty}/"'*' ) 2>&1 | sed 's/.*BUILD_DIR/BUILD_DIR/'`, `rm -rf /*
BUILD_DIR: is empty`, "sh"]]],
      ["Lỗi bị pipe che mất", "Errors hidden by a pipe",
        "Exit code của pipe là của lệnh cuối, nên sao lưu hỏng vẫn báo thành công. `pipefail` sửa điều đó.",
        "A pipe returns the last command's exit code, so a failed backup reports success. `pipefail` fixes that.",
        [[`false | gzip > /dev/null
echo "without pipefail: $?"

set -o pipefail
false | gzip > /dev/null
echo "with pipefail: $?"`, `without pipefail: 0
with pipefail: 1`, "sh"]]],
      ["Trước khi chạy script lạ", "Before running a strange script",
        "Không dán thẳng `curl ... | bash`. Tải về, đọc, tìm các từ khóa dưới đây, rồi mới chạy. `bash -n` kiểm tra cú pháp mà không chạy gì.",
        "Don't paste `curl ... | bash` directly. Download it, read it, search for the keywords below and only then run it. `bash -n` checks syntax without running anything.",
        [[`curl -fsSL https://example.com/install.sh -o install.sh
grep -nE "sudo|rm -|curl|eval|base64|chmod|>> ~/" install.sh
bash -n install.sh
bash -x install.sh`, "", "sh"]]]
    ]]
  ],
  "zsh": [
    ["Dùng Zsh", "Using Zsh", [
      ["File .zshrc", "The .zshrc file",
        "`.zshrc` chạy mỗi lần mở shell tương tác. Bật hệ thống gợi ý bằng `compinit`, và lưu lịch sử chung cho mọi cửa sổ.",
        "`.zshrc` runs for each interactive shell. Enable completion with `compinit` and share history between windows.",
        [[`autoload -Uz compinit && compinit
HISTSIZE=50000 SAVEHIST=50000 HISTFILE=~/.zsh_history
setopt SHARE_HISTORY HIST_IGNORE_ALL_DUPS AUTO_CD

alias gs='git status --short'
export EDITOR=nvim
typeset -U path
path=(~/.local/bin $path)`, ""]]],
      ["Glob mở rộng", "Extended globs",
        "`**` tìm trong mọi thư mục con. Phần trong ngoặc là bộ lọc: `.` là file, `/` là thư mục, `om` xếp theo thời gian sửa.",
        "`**` searches all subfolders. The part in parentheses filters: `.` for files, `/` for folders and `om` to sort by modification time.",
        [[`ls **/*.ts(.om[1,5])      # five most recently changed
ls -d *(/)                # folders only
ls **/*(.Lm+10)           # files over 10 MB`, "", "sh"]]],
      ["Khác Bash ở đâu", "How it differs from Bash",
        "Zsh không tách từ khi mở biến không có nháy, và mảng bắt đầu từ 1. Glob không khớp gì thì báo lỗi. Vì vậy script dùng chung nên viết cho Bash với shebang rõ ràng.",
        "Zsh doesn't split unquoted variables, and arrays start at 1. A glob with no matches is an error. For shared scripts, write Bash with an explicit shebang.",
        [[`files=(a.txt b.txt)
echo $files[1]        # a.txt
text="one two"
print -l $text        # one line; print -l \${=text} splits it`, ""]]]
    ]]
  ],
  "pwsh": [
    ["Dùng PowerShell", "Using PowerShell", [
      ["Pipeline truyền object", "Pipelines carry objects",
        "Lệnh trả về object có thuộc tính, không phải text, nên lọc và sắp xếp không cần cắt chuỗi. `Get-Member` cho biết object có gì.",
        "Commands return objects with properties, not text, so filtering and sorting need no string cutting. `Get-Member` shows what an object has.",
        [[`Get-ChildItem -Recurse -File |
  Where-Object Length -gt 10MB |
  Sort-Object Length -Descending |
  Select-Object -First 5 Name, @{ n = 'MB'; e = { [math]::Round($_.Length / 1MB, 1) } }

Get-Process | Get-Member`, ""]]],
      ["JSON, API, CSV", "JSON, APIs, CSV",
        "`Invoke-RestMethod` đổi JSON thành object. Khi xuất JSON lồng sâu nhớ thêm `-Depth`, mặc định chỉ có 2 tầng.",
        "`Invoke-RestMethod` turns JSON into objects. When exporting nested JSON, set `-Depth`; the default is only 2 levels.",
        [[`$repo = Invoke-RestMethod https://api.github.com/repos/PowerShell/PowerShell
"$($repo.full_name): $($repo.stargazers_count)"

Import-Csv users.csv | Where-Object City -eq 'Hue' | ConvertTo-Json -Depth 5 | Set-Content hue.json`, ""]]],
      ["Hàm và xử lý lỗi", "Functions and errors",
        "Nhiều lỗi mặc định không dừng script. Đặt `$ErrorActionPreference = 'Stop'` để `try/catch` bắt được. Chương trình ngoài thì kiểm tra `$LASTEXITCODE`.",
        "Many errors don't stop a script by default. Set `$ErrorActionPreference = 'Stop'` so `try/catch` sees them. For external programs, check `$LASTEXITCODE`.",
        [[`$ErrorActionPreference = 'Stop'

function Backup-Folder {
    param([Parameter(Mandatory)][string]$Path, [string]$To = "$HOME\\Backup")
    try {
        New-Item -ItemType Directory -Force $To | Out-Null
        Compress-Archive -Path $Path -DestinationPath "$To\\$(Get-Date -Format yyyy-MM-dd).zip"
    } catch {
        Write-Error "Backup failed: $_"
    }
}`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Thử trước với -WhatIf", "Try it with -WhatIf",
        "Lệnh xóa, di chuyển, đổi tên đều có `-WhatIf` để in ra việc sẽ làm mà không làm. Tập thói quen chạy bản này trước với mọi lệnh AI đưa.",
        "Delete, move and rename commands accept `-WhatIf`, which prints the plan without acting. Make it a habit to run that version first for anything AI hands you.",
        [[`$dir = New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) "demo-$PID")
1..3 | ForEach-Object { New-Item (Join-Path $dir "log$_.txt") | Out-Null }

Remove-Item "$dir\\*.txt" -WhatIf
"still there: $((Get-ChildItem $dir).Count)"
Remove-Item $dir -Recurse`, `What if: Performing the operation "Remove File" on target "C:\\Temp\\demo\\log1.txt".
What if: Performing the operation "Remove File" on target "C:\\Temp\\demo\\log2.txt".
What if: Performing the operation "Remove File" on target "C:\\Temp\\demo\\log3.txt".
still there: 3`]]],
      ["Chương trình ngoài không dừng script", "External programs don't stop scripts",
        "`$ErrorActionPreference = 'Stop'` không áp dụng cho `git`, `npm`, `python`. Lệnh hỏng mà script vẫn chạy tiếp và deploy. Kiểm tra `$LASTEXITCODE` hoặc bật tùy chọn dưới đây ở bản 7.4 trở lên.",
        "`$ErrorActionPreference = 'Stop'` doesn't cover `git`, `npm` or `python`. The command fails and the script carries on to deploy. Check `$LASTEXITCODE`, or enable the option below in 7.4 and later.",
        [[`$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
cmd /c exit 3
"kept going, exit code $LASTEXITCODE"

$PSNativeCommandUseErrorActionPreference = $true
try { cmd /c exit 3; "not reached" } catch { "stopped" }`, `kept going, exit code 3
stopped`]]],
      ["Một phần tử không phải mảng", "One item isn't an array",
        "Kết quả có một phần tử thì PowerShell trả về chính phần tử đó, không phải mảng. Code chạy tốt với nhiều file rồi hỏng khi chỉ có một. Bọc trong `@()`.",
        "When a result has one item, PowerShell returns the item, not an array. Code that works with many files breaks with just one. Wrap it in `@()`.",
        [[`$names = 'an', 'binh' | Where-Object { $_ -like 'b*' }
"first: $($names[0])"

$names = @('an', 'binh' | Where-Object { $_ -like 'b*' })
"first: $($names[0])"`, `first: b
first: binh`]]]
    ]]
  ],
  "curl": [
    ["Dùng curl", "Using curl", [
      ["Gọi API", "Calling APIs",
        "`--json` đặt sẵn POST cùng header JSON. `-i` in header trả về, `-v` in cả quá trình bắt tay.",
        "`--json` sets POST and the JSON headers for you. `-i` prints response headers and `-v` the whole exchange.",
        [[`curl https://api.example.com/users/1
curl --json '{"name": "An"}' https://api.example.com/users
curl -i -X DELETE -H "Authorization: Bearer $TOKEN" https://api.example.com/users/1
curl -F "file=@photo.jpg" https://api.example.com/upload`, "", "sh"]]],
      ["Dùng trong script", "In scripts",
        "Mặc định curl trả mã 0 cả khi server báo 500. `--fail` sửa điều đó. Thêm thời hạn và số lần thử lại.",
        "By default curl exits 0 even on a 500. `--fail` fixes that. Add a timeout and retries.",
        [[`curl --fail --silent --show-error --location \\
     --max-time 20 --retry 3 --output app.tar.gz https://example.com/app.tar.gz`, "", "sh"]]],
      ["Đo thời gian", "Measuring time",
        "`-w` in các mốc thời gian, giúp biết chậm ở DNS, TLS hay ở server.",
        "`-w` prints timings, showing whether DNS, TLS or the server is slow.",
        [[`curl -s -o /dev/null -w "dns %{time_namelookup}\\ntls %{time_appconnect}\\nfirst byte %{time_starttransfer}\\ntotal %{time_total}\\nstatus %{http_code}\\n" https://example.com
curl --resolve example.com:443:203.0.113.10 https://example.com`, "", "sh"]]]
    ]]
  ],
  "jq": [
    ["Dùng jq", "Using jq", [
      ["Lấy và lọc", "Picking and filtering",
        "`.` là đầu vào, `[]` duyệt mảng, `|` nối bước. `-r` in chuỗi không có dấu nháy để dùng trong shell.",
        "`.` is the input, `[]` iterates arrays and `|` chains steps. `-r` prints strings without quotes for the shell.",
        [[`jq '.name' package.json
jq -r '.dependencies | keys[]' package.json
jq '.[] | select(.age >= 18) | {name, age}' users.json`, "", "sh"]]],
      ["Biến đổi", "Transforming",
        "`map` đổi từng phần tử, `group_by` gom nhóm, `add` cộng dồn. Bọc trong `[]` để gom kết quả lại thành mảng.",
        "`map` changes each item, `group_by` groups and `add` sums. Wrap an expression in `[]` to collect results into an array.",
        [[`jq 'group_by(.city) | map({city: .[0].city, total: map(.amount) | add})' orders.json
jq -r '.[] | [.id, .name, .email] | @csv' users.json > users.csv`, "", "sh"]]],
      ["Truyền giá trị và sửa file", "Passing values and editing",
        "Dùng `--arg` thay vì ghép chuỗi vào biểu thức. jq không sửa trực tiếp file, phải ghi ra file tạm. `-e` đặt exit code theo kết quả.",
        "Use `--arg` rather than splicing strings into the filter. jq doesn't edit in place, so write a temporary file. `-e` sets the exit code from the result.",
        [[`jq --arg v "2.0.0" '.version = $v' package.json > tmp.json && mv tmp.json package.json
curl -s https://api.example.com/health | jq -e '.status == "ok"' > /dev/null && echo up`, "", "sh"]]]
    ]]
  ],
  "ssh": [
    ["Dùng SSH", "Using SSH", [
      ["Khóa và cấu hình", "Keys and config",
        "Tạo khóa Ed25519 có passphrase, chỉ chép phần `.pub` lên server. `~/.ssh/config` đặt tên ngắn cho từng máy.",
        "Create an Ed25519 key with a passphrase and copy only the `.pub` part to servers. `~/.ssh/config` gives each host a short name.",
        [[`ssh-keygen -t ed25519
ssh-copy-id deploy@203.0.113.10
ssh web`, "", "sh"],
        [`Host web
  HostName 203.0.113.10
  User deploy
  IdentityFile ~/.ssh/id_ed25519
  IdentitiesOnly yes

Host db
  HostName 10.0.0.5
  ProxyJump web`, ""]]],
      ["Chuyển tiếp cổng", "Port forwarding",
        "`-L` mang cổng ở phía server về máy mình, hợp để vào database không mở ra Internet. `-R` làm chiều ngược lại.",
        "`-L` brings a remote port to your machine, useful for a database that isn't exposed to the Internet. `-R` goes the other way.",
        [[`ssh -N -L 5433:localhost:5432 web      # then psql -h localhost -p 5433
ssh -N -R 8080:localhost:3000 web
rsync -avz --delete dist/ web:/srv/app/`, "", "sh"]]],
      ["Khóa chặt server", "Hardening the server",
        "Tắt đăng nhập bằng mật khẩu và root. Giữ một phiên đang mở khi khởi động lại dịch vụ, để còn đường vào nếu cấu hình sai.",
        "Turn off password and root logins. Keep one session open while reloading, so you still have a way in if the config is wrong.",
        [[`# /etc/ssh/sshd_config.d/10-hardening.conf
PasswordAuthentication no
PermitRootLogin no
AllowUsers deploy`, ""],
        [`sudo sshd -t && sudo systemctl reload ssh`, "", "sh"]]]
    ]]
  ],
  "ripgrep": [
    ["Dùng ripgrep", "Using ripgrep", [
      ["Tìm cơ bản", "Basic searches",
        "Tìm đệ quy, tự bỏ qua file trong `.gitignore`, file ẩn và file nhị phân. `-F` coi mẫu là chữ thường, không phải regex.",
        "It searches recursively and skips `.gitignore`d, hidden and binary files. `-F` treats the pattern as literal text.",
        [[`rg "useState" src
rg -i -w "todo"
rg -F "price * (1 + tax)"
rg -n -C 3 "throw new Error"`, "", "sh"]]],
      ["Lọc file", "Filtering files",
        "`-t` chọn theo loại, `-g` theo mẫu, thêm `!` để loại trừ. `-uuu` tắt mọi bộ lọc khi không tìm ra thứ chắc chắn có.",
        "`-t` picks a file type and `-g` a pattern, with `!` to exclude. `-uuu` turns all filtering off when something you know exists isn't found.",
        [[`rg "SELECT" -t py -g '!tests/**'
rg -l "deprecated" | wc -l
rg --files -g '*.env*' --hidden`, "", "sh"]]],
      ["Thay thế và regex", "Replacing and regex",
        "`-r` chỉ đổi phần in ra, không sửa file. Muốn sửa thì nối với `sed`. Lookaround cần `-P`, tìm qua nhiều dòng cần `-U`.",
        "`-r` changes only the output, not the files. Pipe into `sed` to edit. Lookarounds need `-P` and multi-line matches need `-U`.",
        [[`rg "getUser\\((\\w+)\\)" -r 'fetchUser($1)'
rg -l "getUser" | xargs sed -i 's/getUser/fetchUser/g'
rg -U "try \\{\\s*\\}"`, "", "sh"]]]
    ]]
  ],
  "tmux": [
    ["Dùng tmux", "Using tmux", [
      ["Session", "Sessions",
        "Session chạy tiếp khi bạn thoát hoặc rớt mạng, rất hợp với việc dài qua SSH. Bấm `Ctrl+b` rồi `d` để rời ra.",
        "Sessions keep running when you leave or lose the connection, which suits long jobs over SSH. Press `Ctrl+b` then `d` to detach.",
        [[`tmux new -s work
tmux ls
tmux attach -t work
tmux kill-session -t work`, "", "sh"]]],
      ["Cửa sổ và pane", "Windows and panes",
        "Mọi phím tắt bắt đầu bằng prefix `Ctrl+b`.",
        "Every shortcut starts with the `Ctrl+b` prefix.",
        [[`c        new window          n / p    next / previous window
%        split left-right    "        split top-bottom
arrows   move between panes  z        zoom the pane
[        scroll mode         q        leave scroll mode`, "", "text"]]],
      ["Cấu hình và tự động", "Configuration and scripting",
        "Bật chuột, đánh số từ 1, lưu nhiều dòng hơn. Script dưới đây dựng sẵn môi trường làm việc.",
        "Turn on the mouse, count from 1 and keep more history. The script below sets up a workspace.",
        [[`# ~/.tmux.conf
set -g mouse on
set -g base-index 1
set -g history-limit 50000
bind r source-file ~/.tmux.conf`, ""],
        [`tmux new -d -s dev 'npm run dev'
tmux split-window -h -t dev 'npm test -- --watch'
tmux attach -t dev`, "", "sh"]]]
    ]]
  ],
  "pip": [
    ["Dùng pip", "Using pip", [
      ["Môi trường ảo", "Virtual environments",
        "Mỗi dự án một môi trường riêng. Gọi `python -m pip` để chắc chắn cài vào đúng Python đang dùng.",
        "Give each project its own environment. Call `python -m pip` to be sure you install into the right Python.",
        [[`python -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\Activate.ps1
python -m pip install requests
python -m pip list --outdated`, "", "sh"]]],
      ["Khóa phiên bản", "Pinning versions",
        "`pip freeze` ghi lại tất cả gói đang cài. pip-tools tách gói bạn chọn trong `.in` khỏi file khóa đầy đủ.",
        "`pip freeze` records everything installed. pip-tools separates the packages you chose in an `.in` file from the full lock file.",
        [[`python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
pip-compile requirements.in --generate-hashes`, "", "sh"]]],
      ["Cài dự án của mình", "Installing your own project",
        "Cài dạng `-e` để sửa code là có hiệu lực ngay. Nhóm phụ thuộc phụ khai trong `pyproject.toml`.",
        "Install with `-e` so code changes take effect at once. Declare optional groups in `pyproject.toml`.",
        [[`[project]
name = "shop"
version = "0.1.0"
dependencies = ["httpx>=0.27"]

[project.optional-dependencies]
dev = ["pytest", "ruff"]`, ""],
        [`python -m pip install -e ".[dev]"`, "", "sh"]]]
    ]]
  ],
  venv: [
    ["Dùng venv", "Using venv", [
      ["Tạo và bật môi trường","Creating and activating","Tạo một lần cho mỗi dự án, bật mỗi khi mở terminal mới. PowerShell báo cấm chạy script thì chạy `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` một lần.","Create it once per project and activate it in each new terminal. If PowerShell refuses to run scripts, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.",[["python -m venv .venv\n\nsource .venv/bin/activate      # Linux, macOS\n.venv\\Scripts\\Activate.ps1     # Windows PowerShell\n\npython -m pip install requests\ndeactivate","","sh"]]],
      ["Đang ở môi trường nào","Which environment am I in","Trong môi trường ảo, `sys.prefix` trỏ vào `.venv`, còn `sys.base_prefix` vẫn trỏ về Python gốc. Hai giá trị khác nhau nghĩa là đang ở trong môi trường ảo.","Inside a virtual environment, `sys.prefix` points to `.venv` while `sys.base_prefix` still points to the original Python. If they differ, you are inside one.",[["import sys\n\nprint(sys.prefix != sys.base_prefix)","True"]]],
      ["Dựng lại ở máy khác","Rebuilding on another machine","Đừng gửi thư mục `.venv`, chỉ gửi `requirements.txt`. Người nhận tạo môi trường mới rồi cài theo danh sách.","Don't share the `.venv` folder, only `requirements.txt`. The other person creates a new environment and installs from the list.",[["python -m pip freeze > requirements.txt\n\npython -m venv .venv\nsource .venv/bin/activate\npython -m pip install -r requirements.txt","","sh"]]]
    ]]
  ],
  conda: [
    ["Dùng conda", "Using conda", [
      ["Tạo môi trường, tìm và cài package","Creating an environment, finding and installing packages","Chưa có lệnh `conda` thì cài Miniconda hoặc Miniforge trước. Tạo môi trường cho dự án, bật nó lên rồi mới cài.","If you don't have the `conda` command yet, install Miniconda or Miniforge first. Create an environment for the project and activate it before installing.",[["conda create -n shop python=3.12\nconda activate shop\nconda search 'numpy>=2'\nconda install numpy pandas\nconda list","","sh"]]],
      ["Chọn channel","Choosing a channel","Channel là kho chứa package. `-c conda-forge` lấy từ kho cộng đồng, miễn phí cho mọi tổ chức. Trong một môi trường nên dùng một channel để các package hợp nhau.","A channel is a package repository. `-c conda-forge` uses the community one, free for every organisation. Stick to one channel per environment so packages fit together.",[["conda search conda-forge::gdal\nconda create -n maps -c conda-forge --override-channels python=3.12 gdal","","sh"]]],
      ["Quay lại khi cài hỏng","Rolling back a bad install","conda ghi lại từng lần thay đổi môi trường. Xem số thứ tự rồi quay về số đó. Package cài bằng pip không được quay lại theo.","conda records every change to an environment. Look up the revision number, then go back to it. Packages installed with pip aren't rolled back.",[["conda list --revisions\nconda install --revision 1","","sh"]]],
      ["Chạy trong script và CI","Running in scripts and CI","`conda run` chạy một lệnh trong môi trường mà không cần activate, hợp với cron, Docker và CI.","`conda run` runs one command inside an environment without activating it, which suits cron, Docker and CI.",[["conda env create -f environment.yml\nconda run -n shop python app.py","","sh"]]]
    ]]
  ],
  "uv": [
    ["Dùng uv", "Using uv", [
      ["Dự án", "Projects",
        "uv lo cả bản Python, môi trường ảo và lock file. `uv run` tự đồng bộ môi trường trước khi chạy, không cần activate.",
        "uv handles the Python version, virtual environment and lock file. `uv run` syncs the environment first, so there's nothing to activate.",
        [[`uv init shop && cd shop
uv add httpx
uv add --dev pytest ruff
uv run pytest
uv sync --locked              # CI: fail if the lock file is stale`, "", "sh"]]],
      ["Script một file", "Single-file scripts",
        "Khai dependency ngay trong script, uv tạo môi trường tạm khi chạy.",
        "Declare dependencies inside the script and uv builds a temporary environment to run it.",
        [[`# /// script
# requires-python = ">=3.12"
# dependencies = ["httpx"]
# ///
import httpx
print(httpx.get("https://example.com").status_code)`, ""],
        [`uv run check.py`, "", "sh"]]],
      ["Tool và Python", "Tools and Python",
        "`uvx` chạy công cụ mà không cài vào dự án. `uv pip` dùng cho dự án còn giữ `requirements.txt`.",
        "`uvx` runs a tool without adding it to the project. `uv pip` serves projects still on `requirements.txt`.",
        [[`uvx ruff check .
uv tool install httpie
uv python install 3.13
uv pip install -r requirements.txt`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đọc pyproject.toml", "Reading pyproject.toml",
        "Ba phần cần nhìn: `dependencies` là thứ app cần khi chạy, `dependency-groups` chỉ dùng khi phát triển, `requires-python` giới hạn bản Python. Phần sau dấu chấm phẩy là điều kiện, ví dụ chỉ cài trên Windows.",
        "Look at three parts: `dependencies` is what the app needs to run, `dependency-groups` is for development only and `requires-python` limits the Python version. The part after a semicolon is a condition, such as Windows only.",
        [[`[project]
requires-python = ">=3.11,<3.14"
dependencies = [
    "django>=5.2,<5.3",
    "gunicorn>=23; sys_platform != 'win32'",
    "waitress>=3; sys_platform == 'win32'",
]

[dependency-groups]
dev = ["ruff", "playwright"]`, ""]]],
      ["Máy tôi chạy được", "It works on my machine",
        "Khi code AI viết chạy ở máy này mà hỏng ở máy khác, so theo thứ tự: bản Python, lock file, biến môi trường. Đừng để AI \"sửa\" bằng cách xóa `uv.lock`, vì như vậy mọi gói đều nhảy lên bản mới.",
        "When AI-written code runs here but not there, compare in order: the Python version, the lock file, the environment variables. Don't let AI \"fix\" it by deleting `uv.lock`, since every package then jumps to a new version.",
        [[`uv python find
uv lock --check
uv tree --depth 1
uv sync --locked
uv lock --upgrade-package django      # upgrade one package only`, "", "sh"]]]
    ]]
  ],
  "npm": [
    ["Dùng npm", "Using npm", [
      ["Dependency và lock file", "Dependencies and the lock file",
        "`^1.2.0` nhận mọi bản 1.x mới hơn. `package-lock.json` ghi đúng bản đã cài và phải commit. CI dùng `npm ci` để cài đúng theo lock.",
        "`^1.2.0` accepts any newer 1.x. `package-lock.json` records exact versions and must be committed. CI uses `npm ci` to install exactly the lock.",
        [[`npm install express
npm install --save-dev vitest
npm ci
npm outdated
npm ls react`, "", "sh"]]],
      ["Script", "Scripts",
        "Lệnh trong `scripts` thấy được các binary trong `node_modules/.bin`. Tham số đặt sau `--`.",
        "Commands in `scripts` can see binaries in `node_modules/.bin`. Pass arguments after `--`.",
        [[`{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "test": "vitest run"
  },
  "engines": { "node": ">=22" }
}`, ""],
        [`npm run dev -- --port 4000
npx create-vite@latest`, "", "sh"]]],
      ["An toàn và xuất bản", "Safety and publishing",
        "Script cài đặt của gói chạy với quyền của bạn, nên xem kỹ gói lạ. `npm pack --dry-run` cho biết chính xác file nào sẽ được đưa lên.",
        "Package install scripts run with your permissions, so look closely at unfamiliar packages. `npm pack --dry-run` lists exactly which files would be published.",
        [[`npm audit
npm ci --ignore-scripts
npm version minor
npm pack --dry-run
npm publish --access public`, "", "sh"]]]
    ]]
  ],
  "pnpm": [
    ["Dùng pnpm", "Using pnpm", [
      ["Khác npm ở đâu", "How it differs from npm",
        "Gói nằm ở một kho chung trên máy và được liên kết vào dự án, nên tiết kiệm đĩa. Code chỉ import được gói đã khai báo, lộ ra dependency bị thiếu.",
        "Packages live in one store on disk and are linked into projects, which saves space. Code can import only declared packages, exposing missing dependencies.",
        [[`pnpm add zod
pnpm add -D vitest
pnpm install --frozen-lockfile
pnpm why react
pnpm dlx create-vite`, "", "sh"]]],
      ["Workspace", "Workspaces",
        "Monorepo khai trong `pnpm-workspace.yaml`. `catalog` giữ một phiên bản dùng chung cho mọi gói.",
        "Declare a monorepo in `pnpm-workspace.yaml`. A `catalog` keeps one shared version across packages.",
        [[`packages:
  - "apps/*"
  - "packages/*"
catalog:
  react: ^19.0.0`, ""],
        [`pnpm --filter web dev
pnpm --filter "./packages/*" build
pnpm -r test`, "", "sh"]]],
      ["Script cài đặt", "Install scripts",
        "Từ bản 10, pnpm không chạy script cài đặt của dependency trừ khi bạn cho phép, để giảm rủi ro chuỗi cung ứng.",
        "Since version 10 pnpm doesn't run dependency install scripts unless you approve them, which reduces supply chain risk.",
        [[`pnpm approve-builds
pnpm store prune`, "", "sh"]]]
    ]]
  ],
  "yarn": [
    ["Dùng Yarn", "Using Yarn", [
      ["Bản mới và Corepack", "Modern Yarn and Corepack",
        "Yarn 1 đã ngừng phát triển tính năng. Dự án mới dùng bản 4, khai phiên bản trong `packageManager` để cả đội giống nhau.",
        "Yarn 1 no longer gets features. New projects use version 4, with `packageManager` pinning it for the whole team.",
        [[`corepack enable
yarn init -2
yarn add express
yarn add -D vitest
yarn install --immutable`, "", "sh"]]],
      ["Plug'n'Play hay node_modules", "Plug'n'Play or node_modules",
        "PnP bỏ thư mục `node_modules` và đọc gói từ file zip, cài nhanh hơn nhưng editor và vài công cụ cần thiết lập thêm. Muốn cách cũ thì đổi một dòng.",
        "PnP drops `node_modules` and reads packages from zip files. It's faster to install, but editors and some tools need setup. One line switches back.",
        [[`# .yarnrc.yml
nodeLinker: node-modules
enableGlobalCache: true`, ""]]],
      ["Workspace", "Workspaces",
        "Gói trong cùng repo tham chiếu nhau bằng `workspace:`. `foreach` chạy lệnh ở nhiều gói, `-t` giữ đúng thứ tự phụ thuộc.",
        "Packages in the same repo refer to each other with `workspace:`. `foreach` runs a command across them, and `-t` respects dependency order.",
        [[`yarn workspace web add ui@workspace:*
yarn workspaces foreach -At run build
yarn up "@types/*"`, "", "sh"]]]
    ]]
  ],
  "apt": [
    ["Dùng APT", "Using APT", [
      ["Cài và cập nhật", "Installing and updating",
        "`update` chỉ tải danh sách gói, `upgrade` mới nâng cấp. `purge` xóa cả file cấu hình.",
        "`update` only refreshes the package lists; `upgrade` installs newer versions. `purge` also removes config files.",
        [[`sudo apt update && sudo apt upgrade
sudo apt install nginx
apt search postgres
apt show nginx
sudo apt purge nginx && sudo apt autoremove`, "", "sh"]]],
      ["Tra cứu và giữ phiên bản", "Inspecting and holding versions",
        "`apt policy` cho biết có những bản nào và đến từ kho nào. `hold` giữ nguyên một gói khi nâng cấp cả máy.",
        "`apt policy` shows available versions and where they come from. `hold` keeps a package back during upgrades.",
        [[`apt policy nginx
sudo apt install nginx=1.24.0-2ubuntu7
sudo apt-mark hold nginx
dpkg -L nginx              # files it installed
dpkg -S /usr/sbin/nginx    # package owning a file`, "", "sh"]]],
      ["Kho ngoài và script", "Extra repositories and scripts",
        "Gắn khóa riêng cho từng kho bằng `signed-by`. Trong script và Dockerfile dùng `apt-get` vì giao diện ổn định, rồi xóa danh sách để image nhỏ.",
        "Bind each repository to its own key with `signed-by`. In scripts and Dockerfiles use `apt-get`, whose interface is stable, and remove the lists to keep images small.",
        [[`# /etc/apt/sources.list.d/example.sources
Types: deb
URIs: https://packages.example.com/apt
Suites: stable
Components: main
Signed-By: /etc/apt/keyrings/example.gpg`, ""],
        [`apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*`, "", "sh"]]]
    ]]
  ],
  "homebrew": [
    ["Dùng Homebrew", "Using Homebrew", [
      ["Formula và cask", "Formulae and casks",
        "Formula là công cụ dòng lệnh, cask là app có giao diện. Trên Mac chip Apple, Homebrew nằm ở `/opt/homebrew`.",
        "Formulae are command-line tools and casks are GUI apps. On Apple silicon, Homebrew lives in `/opt/homebrew`.",
        [[`brew install ripgrep
brew install --cask visual-studio-code
brew update && brew upgrade
brew info postgresql@17
brew uninstall ripgrep && brew autoremove`, "", "sh"]]],
      ["Dịch vụ chạy nền", "Background services",
        "`brew services` khởi động database và để nó tự chạy khi đăng nhập.",
        "`brew services` starts databases and keeps them running at login.",
        [[`brew services start postgresql@17
brew services list
brew services stop postgresql@17`, "", "sh"]]],
      ["Brewfile", "Brewfile",
        "Ghi mọi thứ đã cài vào `Brewfile`, sang máy mới chỉ cần một lệnh.",
        "Record everything you've installed in a `Brewfile`, and a new machine takes one command.",
        [[`brew bundle dump --file=Brewfile
brew bundle install --file=Brewfile
brew cleanup
brew doctor`, "", "sh"]]]
    ]]
  ],
  "winget": [
    ["Dùng WinGet", "Using WinGet", [
      ["Cài và cập nhật", "Installing and updating",
        "Cài theo `--id` cùng `-e` để khớp chính xác, tránh nhầm gói trùng tên.",
        "Install by `--id` with `-e` for an exact match, so a similar name isn't picked by mistake.",
        [[`winget search vscode
winget install -e --id Microsoft.VisualStudioCode
winget list --upgrade-available
winget upgrade --all
winget uninstall -e --id Microsoft.VisualStudioCode`, ""]]],
      ["Chuyển máy", "Moving to a new PC",
        "Xuất danh sách ứng dụng ra JSON rồi nhập lại ở máy mới. App không có trong kho sẽ được báo khi xuất.",
        "Export your apps to JSON and import them on a new PC. Apps missing from the source are reported during export.",
        [[`winget export -o apps.json
winget import -i apps.json --accept-package-agreements --accept-source-agreements`, ""]]],
      ["Cấu hình máy dev", "Configuring a dev machine",
        "`winget configure` đọc file YAML mô tả cả phần mềm lẫn thiết lập Windows. Đọc kỹ file từ người khác trước khi chạy vì nó có quyền sửa hệ thống.",
        "`winget configure` reads a YAML file describing software and Windows settings. Read files from other people first, since they can change your system.",
        [[`winget configure show dev.winget
winget configure -f dev.winget
winget pin add --id OpenJS.NodeJS.LTS`, ""]]]
    ]]
  ],
  "vscode": [
    ["Dùng VS Code", "Using VS Code", [
      ["Phím tắt cần nhớ", "Shortcuts to know",
        "Command Palette mở được mọi lệnh. Trên macOS thay `Ctrl` bằng `Cmd`.",
        "The Command Palette reaches every command. On macOS use `Cmd` instead of `Ctrl`.",
        [[`Ctrl+Shift+P   Command Palette      Ctrl+P         open a file
F12            go to definition     Shift+F12      find references
F2             rename symbol        Ctrl+.         quick fix
Ctrl+D         select next match    Alt+Click      add a cursor
Ctrl+\`         terminal             Ctrl+Shift+F   search the project`, "", "text"]]],
      ["Thiết lập theo dự án", "Project settings",
        "Commit `.vscode/settings.json` và `extensions.json` để cả đội dùng chung format và được gợi ý đúng extension.",
        "Commit `.vscode/settings.json` and `extensions.json` so the team shares formatting and gets the right extension suggestions.",
        [[`{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "[python]": { "editor.defaultFormatter": "charliermarsh.ruff" },
  "files.exclude": { "**/dist": true }
}`, ""]]],
      ["Debug", "Debugging",
        "Khai cách chạy trong `launch.json` rồi bấm F5. Chuột phải vào breakpoint để thêm điều kiện, hoặc đổi thành logpoint để in giá trị mà không sửa code.",
        "Describe the launch in `launch.json` and press F5. Right-click a breakpoint to add a condition, or make it a logpoint that prints without editing code.",
        [[`{
  "version": "0.2.0",
  "configurations": [
    { "name": "Server", "type": "node", "request": "launch", "program": "\${workspaceFolder}/server.js",
      "envFile": "\${workspaceFolder}/.env", "skipFiles": ["<node_internals>/**"] },
    { "name": "Browser", "type": "chrome", "request": "launch", "url": "http://localhost:5173" }
  ]
}`, ""]]],
      ["Làm việc từ xa", "Working remotely",
        "Remote SSH, WSL và Dev Containers chạy phần xử lý ở máy đích, giao diện vẫn ở máy bạn. Dev Container mô tả môi trường trong repo nên người mới mở lên là chạy được.",
        "Remote SSH, WSL and Dev Containers run the backend on the target while the UI stays local. A Dev Container describes the environment in the repo, so newcomers can open it and run.",
        [[`{
  "name": "shop",
  "image": "mcr.microsoft.com/devcontainers/typescript-node:22",
  "forwardPorts": [3000],
  "postCreateCommand": "npm ci",
  "customizations": { "vscode": { "extensions": ["dbaeumer.vscode-eslint"] } }
}`, ""]]]
    ]]
  ],
  "vscodium": [
    ["Dùng VSCodium", "Using VSCodium", [
      ["Cài và chuyển từ VS Code", "Installing and moving from VS Code",
        "Cùng mã nguồn với VS Code nhưng build không có telemetry và nhãn hiệu Microsoft. Setting và phím tắt chép sang là dùng được.",
        "It's the same source as VS Code, built without Microsoft telemetry and branding. Copy your settings and keybindings across and they work.",
        [[`winget install -e --id VSCodium.VSCodium
brew install --cask vscodium
code --list-extensions > extensions.txt
xargs -n1 codium --install-extension < extensions.txt`, "", "sh"]]],
      ["Extension từ Open VSX", "Extensions from Open VSX",
        "VSCodium lấy extension từ Open VSX. Một số extension của Microsoft như Pylance, Remote SSH, C# Dev Kit chỉ được cấp phép cho VS Code. Thường có bản thay thế, ví dụ basedpyright. File `.vsix` cài tay cũng được.",
        "VSCodium uses Open VSX. Some Microsoft extensions, such as Pylance, Remote SSH and C# Dev Kit, are licensed only for VS Code. Alternatives often exist, such as basedpyright. You can also install a `.vsix` by hand.",
        [[`codium --install-extension detachhead.basedpyright
codium --install-extension ./my-extension.vsix`, "", "sh"]]]
    ]]
  ],
  "rscode": [
    ["Dùng RSCode", "Using RSCode", [
      ["Mở dự án và mang thiết lập sang", "Opening a project and importing settings",
        "RSCode viết lại giao diện VS Code bằng Rust, nhập được setting, phím tắt và extension từ VS Code. Phím tắt trong bài VS Code dùng được ở đây.",
        "RSCode rebuilds the VS Code interface in Rust and imports settings, shortcuts and extensions from VS Code. The shortcuts in the VS Code lesson apply here.",
        [[`rscode .`, "", "sh"]]],
      ["Kiểm tra trước khi chuyển hẳn", "Checks before switching",
        "Extension chạy trong extension host của VS Code, mặc định lấy từ Open VSX. Trang chủ dự án liệt kê phần đã khớp và phần còn thiếu, nên đối chiếu với extension bạn dùng hằng ngày. Remote SSH và Dev Containers chưa thay được, giữ VS Code cho những việc đó.",
        "Extensions run in VS Code's extension host and come from Open VSX by default. The project site lists which parts match and which are missing, so compare it with the extensions you use daily. Remote SSH and Dev Containers aren't covered: keep VS Code for those.",
        []]
    ]]
  ],
  "zed": [
    ["Dùng Zed", "Using Zed", [
      ["Bắt đầu", "Getting started",
        "Zed hiểu TypeScript, Python, Rust, Go qua language server và tự tải về. Có sẵn keymap kiểu VS Code, JetBrains và chế độ Vim.",
        "Zed supports TypeScript, Python, Rust and Go through language servers it downloads itself. It ships VS Code and JetBrains keymaps and a Vim mode.",
        [[`{
  "base_keymap": "VSCode",
  "vim_mode": false,
  "format_on_save": "on",
  "buffer_font_family": "JetBrains Mono",
  "languages": { "Python": { "tab_size": 4 } }
}`, ""]]],
      ["Multibuffer và task", "Multibuffers and tasks",
        "Kết quả tìm kiếm mở trong một buffer gồm nhiều file, sửa trực tiếp ở đó rồi lưu tất cả. Task của dự án để trong `.zed/tasks.json`.",
        "Search results open in one buffer spanning many files; edit there and save them all. Project tasks live in `.zed/tasks.json`.",
        [[`[
  { "label": "test file", "command": "npx vitest run $ZED_FILE" },
  { "label": "dev", "command": "npm run dev", "reveal": "always" }
]`, ""]]],
      ["Từ xa và agent", "Remote work and agents",
        "Mở thư mục trên server qua SSH, giao diện vẫn vẽ ở máy bạn. Agent bên ngoài gắn vào Zed qua Agent Client Protocol.",
        "Open a server folder over SSH while the UI renders locally. External agents connect to Zed through the Agent Client Protocol.",
        [[`zed .
zed ssh://deploy@203.0.113.10/srv/app`, "", "sh"]]]
    ]]
  ],
  "sublime": [
    ["Dùng Sublime Text", "Using Sublime Text", [
      ["Di chuyển và nhiều con trỏ", "Navigation and multiple cursors",
        "Goto Anything nhảy tới file, dòng, ký hiệu trong cùng một ô. Trên macOS thay `Ctrl` bằng `Cmd`.",
        "Goto Anything jumps to files, lines and symbols from one box. On macOS use `Cmd` instead of `Ctrl`.",
        [[`Ctrl+P             file      name:42  line      name@main  symbol
Ctrl+D             select the next match
Alt+F3             select every match (Windows, Linux)
Ctrl+Shift+L       one cursor per selected line`, "", "text"]]],
      ["Package và cấu hình", "Packages and settings",
        "Cài Package Control trước, sau đó thêm LSP cho gợi ý code. Cài đặt là JSON, bên trái mặc định, bên phải của bạn.",
        "Install Package Control first, then add LSP for code intelligence. Settings are JSON: defaults on the left, yours on the right.",
        [[`{
  "font_size": 12,
  "tab_size": 2,
  "translate_tabs_to_spaces": true,
  "trim_trailing_white_space_on_save": "all",
  "ensure_newline_at_eof_on_save": true
}`, ""]]],
      ["Build system", "Build systems",
        "`Ctrl+B` chạy file hiện tại theo build system, `file_regex` cho phép bấm vào dòng lỗi.",
        "`Ctrl+B` runs the current file through a build system, and `file_regex` makes error lines clickable.",
        [[`{
  "cmd": ["python", "-u", "$file"],
  "file_regex": "^[ ]*File \\"(...*?)\\", line ([0-9]*)",
  "selector": "source.python"
}`, ""]]]
    ]]
  ],
  "vim": [
    ["Dùng Vim", "Using Vim", [
      ["Chế độ và di chuyển", "Modes and movement",
        "Normal để ra lệnh, Insert để gõ, Visual để chọn. Bấm `Esc` về Normal. Bản thực hành đi kèm là lệnh `vimtutor`.",
        "Normal is for commands, Insert for typing and Visual for selecting. `Esc` returns to Normal. Practise with the bundled `vimtutor`.",
        [[`i a o        insert before, after, on a new line
w b e        next word, back, end of word
0 ^ $        line start, first character, line end
gg G 42G     top, bottom, line 42
/text n N    search, next, previous
:w :q :q!    save, quit, quit without saving`, "", "text"]]],
      ["Toán tử và text object", "Operators and text objects",
        "Lệnh ghép từ động từ và phạm vi: `d` xóa, `c` sửa, `y` chép. `i` là bên trong, `a` là cả phần bao quanh. Dấu `.` lặp lại lần sửa cuối.",
        "Commands combine a verb and a range: `d` deletes, `c` changes, `y` copies. `i` means inside and `a` includes the surroundings. `.` repeats the last change.",
        [[`dw           delete to the next word
ciw          change the word under the cursor
ci"          change text inside quotes
da(          delete parentheses and contents
yap          copy a paragraph
>i{          indent a block`, "", "text"]]],
      ["Thay thế và macro", "Replace and macros",
        "Thêm `c` cuối lệnh thay thế để xác nhận từng chỗ. Macro ghi thao tác vào thanh ghi rồi chạy lại.",
        "Add `c` to a substitution to confirm each match. A macro records actions in a register and replays them.",
        [[`:%s/old/new/gc
:g/debug/d              delete lines containing debug
qa ... q                record into register a
10@a                    run it ten times`, "", "text"]]],
      ["File .vimrc", "The .vimrc file",
        "Vài dòng này đủ cho phần lớn việc sửa file trên server.",
        "A few lines cover most editing on servers.",
        [[`syntax on
filetype plugin indent on
set number relativenumber
set expandtab shiftwidth=2 tabstop=2
set ignorecase smartcase incsearch hlsearch
set undofile undodir=~/.vim/undo
nnoremap <Space>w :w<CR>`, ""]]]
    ]]
  ],
  "neovim": [
    ["Dùng Neovim", "Using Neovim", [
      ["init.lua", "init.lua",
        "Neovim cấu hình bằng Lua ở `~/.config/nvim/init.lua`, trên Windows là `~/AppData/Local/nvim`. Phím của Vim giữ nguyên.",
        "Neovim is configured in Lua at `~/.config/nvim/init.lua`, or `~/AppData/Local/nvim` on Windows. Vim's keys stay the same.",
        [[`vim.g.mapleader = " "
vim.opt.number = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2
vim.opt.clipboard = "unnamedplus"

vim.keymap.set("n", "<leader>w", "<cmd>write<cr>", { desc = "Save" })
vim.api.nvim_create_autocmd("TextYankPost", {
  callback = function() vim.hl.on_yank() end,
})`, ""]]],
      ["LSP có sẵn", "Built-in LSP",
        "Từ bản 0.11, khai báo server bằng `vim.lsp.config` rồi bật bằng `vim.lsp.enable`. Phải tự cài chương trình language server. Lệnh `:checkhealth vim.lsp` cho biết vì sao server không chạy.",
        "Since 0.11, describe servers with `vim.lsp.config` and turn them on with `vim.lsp.enable`. You install the language server yourself. `:checkhealth vim.lsp` shows why one isn't running.",
        [[`vim.lsp.config("ts_ls", {
  cmd = { "typescript-language-server", "--stdio" },
  filetypes = { "typescript", "typescriptreact", "javascript" },
  root_markers = { "tsconfig.json", "package.json", ".git" },
})
vim.lsp.enable("ts_ls")
vim.keymap.set("n", "gd", vim.lsp.buf.definition)
-- defaults: K hover, grn rename, grr references, gra code action`, ""]]],
      ["Plugin", "Plugins",
        "lazy.nvim tải plugin khi cần và khóa phiên bản trong `lazy-lock.json`. Bắt đầu với vài plugin rồi thêm dần.",
        "lazy.nvim loads plugins on demand and pins versions in `lazy-lock.json`. Start with a few and add more later.",
        [[`require("lazy").setup({
  { "nvim-telescope/telescope.nvim", dependencies = { "nvim-lua/plenary.nvim" },
    keys = { { "<leader>f", "<cmd>Telescope find_files<cr>" } } },
  { "lewis6991/gitsigns.nvim", opts = {} },
})`, ""]]]
    ]]
  ],
  "lazyvim": [
    ["Dùng LazyVim", "Using LazyVim", [
      ["Cài", "Installing",
        "Sao lưu cấu hình cũ, chép bản khởi đầu về rồi bỏ thư mục `.git` để biến nó thành cấu hình của bạn.",
        "Back up your old config, clone the starter, then remove `.git` so the config becomes yours.",
        [[`mv ~/.config/nvim ~/.config/nvim.bak
mv ~/.local/share/nvim ~/.local/share/nvim.bak
git clone https://github.com/LazyVim/starter ~/.config/nvim
rm -rf ~/.config/nvim/.git
nvim`, "", "sh"]]],
      ["Phím chính", "Main keys",
        "Bấm phím cách rồi chờ, which-key hiện mọi lệnh tiếp theo.",
        "Press space and wait: which-key lists what comes next.",
        [[`<Space><Space>   find a file         <Space>/    search the project
<Space>e         file explorer       <Space>gg   lazygit
gd  gr           definition, references
<Space>ca        code action         <Space>cr   rename
<Space>l         plugin manager      :LazyExtras language packs`, "", "text"]]],
      ["Đổi theo ý mình", "Making it yours",
        "Mỗi file trong `lua/plugins/` được gộp với cấu hình mặc định. Ghi đè bằng `opts`, tắt bằng `enabled = false`.",
        "Every file in `lua/plugins/` merges with the defaults. Override with `opts` and disable with `enabled = false`.",
        [[`-- lua/plugins/custom.lua
return {
  { "LazyVim/LazyVim", opts = { colorscheme = "tokyonight-night" } },
  { "folke/flash.nvim", enabled = false },
  { "stevearc/conform.nvim", opts = { formatters_by_ft = { python = { "ruff_format" } } } },
}`, ""]]]
    ]]
  ],
  "emacs": [
    ["Dùng Emacs", "Using Emacs", [
      ["Phím và khái niệm", "Keys and concepts",
        "`C-` là Ctrl, `M-` là Alt. Buffer là nội dung đang mở, window là khung chia trong cửa sổ. `C-g` hủy lệnh đang dở.",
        "`C-` is Ctrl and `M-` is Alt. A buffer is open content and a window is a pane. `C-g` cancels anything in progress.",
        [[`C-x C-f   open a file       C-x C-s   save
C-x b     switch buffer     C-x 2 / 3 split
M-x       run a command     C-s       search
C-h k     describe a key    C-h f     describe a function
C-space   set the mark      C-w / M-w / C-y   cut, copy, paste`, "", "text"]]],
      ["init.el và package", "init.el and packages",
        "`use-package` có sẵn từ Emacs 29. Eglot là LSP client đi kèm.",
        "`use-package` is built in since Emacs 29, and Eglot is the bundled LSP client.",
        [[`(require 'package)
(add-to-list 'package-archives '("melpa" . "https://melpa.org/packages/") t)

(use-package vertico :ensure t :init (vertico-mode))
(use-package magit :ensure t :bind ("C-x g" . magit-status))
(use-package eglot :hook ((python-mode typescript-ts-mode) . eglot-ensure))

(setq-default indent-tabs-mode nil)
(global-display-line-numbers-mode 1)`, ""]]],
      ["Org và Magit", "Org and Magit",
        "Org mode giữ ghi chú, việc cần làm và chạy được code trong file. Magit thao tác Git bằng phím đơn: `s` để stage, `c c` để commit, `P p` để push.",
        "Org mode holds notes and tasks and can run code in the file. Magit drives Git with single keys: `s` stages, `c c` commits and `P p` pushes.",
        [[`* TODO Release 1.2
  DEADLINE: <2026-06-01 Mon>
  - [X] changelog
  - [ ] tag
#+begin_src python :results output
print(1 + 2)
#+end_src`, ""]]]
    ]]
  ],
  "jetbrains": [
    ["Dùng IDE của JetBrains", "Using JetBrains IDEs", [
      ["Phím tắt", "Shortcuts",
        "Phím tắt giống nhau ở IntelliJ IDEA, PyCharm, WebStorm, Rider, GoLand. Bấm Shift hai lần để tìm mọi thứ.",
        "Shortcuts are the same across IntelliJ IDEA, PyCharm, WebStorm, Rider and GoLand. Press Shift twice to search everywhere.",
        [[`Shift Shift      search everywhere    Ctrl+Shift+A   find an action
Alt+Enter        fix or suggestion    Ctrl+B         go to declaration
Shift+F6         rename               Ctrl+Alt+L     reformat
Ctrl+W           extend selection     Alt+F7         find usages
Ctrl+Alt+M       extract method       Ctrl+Alt+V     extract variable`, "", "text"]]],
      ["Refactor và template", "Refactoring and templates",
        "IDE hiểu cấu trúc code nên đổi tên, tách hàm, chuyển class sửa đúng mọi nơi dùng. Postfix completion viết code từ biểu thức có sẵn.",
        "The IDE understands code structure, so renaming, extracting and moving update every usage. Postfix completion builds code from an existing expression.",
        [[`users.for     ->  for (User user : users) { }
name.nn       ->  if (name != null) { }
order.var     ->  Order order1 = order;
Ctrl+Alt+Shift+T   the full refactoring menu`, "", "text"]]],
      ["Debug và database", "Debugging and databases",
        "Evaluate Expression chạy code tại điểm dừng, Drop Frame quay lại đầu hàm. Các bản trả phí có công cụ database, nối thẳng rồi viết SQL có gợi ý. Lỡ tay xóa thì mở Local History, lấy lại được cả khi chưa commit.",
        "Evaluate Expression runs code at a breakpoint and Drop Frame returns to the start of a method. Paid editions include database tools with SQL completion. Local History recovers deleted work even if you never committed.",
        []]
    ]]
  ],
  "visual-studio": [
    ["Dùng Visual Studio", "Using Visual Studio", [
      ["Workload, solution", "Workloads and solutions",
        "Khi cài, chọn workload theo việc: web, desktop, C++. Solution gom nhiều project. Thiết lập chung đặt trong `.editorconfig` và `Directory.Build.props`.",
        "Choose workloads during setup: web, desktop, C++. A solution groups projects. Put shared settings in `.editorconfig` and `Directory.Build.props`.",
        [[`<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>`, ""]]],
      ["Debug", "Debugging",
        "Hot Reload áp dụng thay đổi khi app đang chạy. Cửa sổ Diagnostic Tools hiện CPU và bộ nhớ theo thời gian.",
        "Hot Reload applies edits while the app runs. Diagnostic Tools plots CPU and memory over time.",
        [[`F5        start              F9        breakpoint
F10 F11   step over, into    Shift+F11 step out
Ctrl+T    go to anything     Ctrl+.    quick action
Ctrl+R,R  rename             Alt+F2    performance profiler`, "", "text"]]],
      ["Build từ dòng lệnh", "Building from the command line",
        "Mở Developer PowerShell để có sẵn MSBuild và trình biên dịch C++.",
        "Open Developer PowerShell to get MSBuild and the C++ compiler on the path.",
        [[`msbuild Shop.sln /p:Configuration=Release /m
dotnet test --logger trx
cl /std:c++20 /W4 /EHsc main.cpp`, ""]]]
    ]]
  ],
  "xcode": [
    ["Dùng Xcode", "Using Xcode", [
      ["Target, scheme, ký app", "Targets, schemes, signing",
        "Target là một sản phẩm, scheme chọn cách build, chạy, test. Bật Automatically manage signing và chọn team là chạy được trên iPhone của mình, kể cả tài khoản miễn phí.",
        "A target is a product and a scheme chooses how to build, run and test. Turn on Automatically manage signing and pick a team to run on your own iPhone, even with a free account.",
        [[`Cmd+R          run              Cmd+B          build
Cmd+U          test             Cmd+Shift+O    open quickly
Cmd+Shift+K    clean            Cmd+Ctrl+E     edit all in scope`, "", "text"]]],
      ["Debug và Instruments", "Debugging and Instruments",
        "Lệnh `po` trong LLDB in object. Time Profiler tìm chỗ tốn CPU, Leaks tìm bộ nhớ không được giải phóng. Bật Thread Sanitizer trong scheme để bắt data race.",
        "`po` in LLDB prints an object. Time Profiler finds CPU hot spots and Leaks finds memory that's never freed. Enable Thread Sanitizer in the scheme to catch data races.",
        [[`(lldb) po user
(lldb) expression count = 5
(lldb) bt`, ""]]],
      ["Dòng lệnh", "Command line",
        "CI dùng `xcodebuild`. `simctl` điều khiển simulator.",
        "CI uses `xcodebuild`, and `simctl` controls simulators.",
        [[`xcodebuild test -scheme Shop -destination 'platform=iOS Simulator,name=iPhone 17'
xcodebuild archive -scheme Shop -archivePath build/Shop.xcarchive
xcrun simctl list devices booted
xcrun simctl openurl booted "shop://cart"`, "", "sh"]]]
    ]]
  ],
  "android-studio": [
    ["Dùng Android Studio", "Using Android Studio", [
      ["Dự án và emulator", "Projects and emulators",
        "Thiết lập app nằm trong `app/build.gradle.kts`. `minSdk` là bản Android thấp nhất, `targetSdk` là bản đã kiểm tra. Emulator nhanh khi dùng image đúng kiến trúc CPU của máy.",
        "App settings live in `app/build.gradle.kts`. `minSdk` is the oldest Android supported and `targetSdk` the version you tested. The emulator is fast when the image matches your CPU architecture.",
        [[`android {
    namespace = "com.example.shop"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.example.shop"
        minSdk = 26
        targetSdk = 36
        versionCode = 12
        versionName = "1.4.0"
    }
}`, ""]]],
      ["Logcat và công cụ", "Logcat and tools",
        "Lọc Logcat theo app để khỏi lẫn log hệ thống. Layout Inspector xem cây giao diện đang chạy, Profiler đo CPU và bộ nhớ.",
        "Filter Logcat by app to hide system noise. Layout Inspector shows the live UI tree and the Profiler measures CPU and memory.",
        [[`package:mine level:error
package:mine tag:Checkout`, ""]]],
      ["adb và bản phát hành", "adb and release builds",
        "Google Play nhận file `.aab` đã ký. Giữ keystore ngoài repo và sao lưu.",
        "Google Play takes a signed `.aab`. Keep the keystore out of the repo and back it up.",
        [[`adb devices
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb logcat --pid=$(adb shell pidof -s com.example.shop)
./gradlew bundleRelease`, "", "sh"]]]
    ]]
  ],
  "eclipse": [
    ["Dùng Eclipse", "Using Eclipse", [
      ["Workspace và perspective", "Workspaces and perspectives",
        "Workspace giữ thiết lập và danh sách project. Perspective là bố cục cho từng việc, ví dụ Java hoặc Debug. Project Maven hay Gradle nên nhập bằng Import để Eclipse tự lấy classpath.",
        "A workspace holds settings and the project list. A perspective is a layout for a job, such as Java or Debug. Bring in Maven or Gradle projects with Import so Eclipse sets the classpath itself.",
        [[`Ctrl+Shift+T   open a type       Ctrl+Shift+R   open a file
F3             declaration       Ctrl+Shift+G   references
Ctrl+1         quick fix         Alt+Shift+R    rename
Ctrl+Shift+O   organize imports  Ctrl+Shift+F   format`, "", "text"]]],
      ["Khi Eclipse báo lỗi lạ", "When Eclipse shows odd errors",
        "Eclipse dùng trình biên dịch riêng, nên lỗi trong IDE có thể khác Maven. Thử lần lượt: Maven, Update Project; rồi Project, Clean; cuối cùng chạy với `-clean`. Tăng bộ nhớ trong `eclipse.ini` nếu workspace lớn.",
        "Eclipse has its own compiler, so IDE errors can differ from Maven's. Try Maven, Update Project; then Project, Clean; and finally start with `-clean`. Raise memory in `eclipse.ini` for large workspaces.",
        [[`-vmargs
-Xms1g
-Xmx4g`, ""]]]
    ]]
  ],
  "claude-code": [
    ["Dùng Claude Code", "Using Claude Code", [
      ["Phiên làm việc đầu tiên", "The first session",
        "Chạy `claude` trong thư mục dự án. Nói rõ kết quả cần có và cách kiểm tra. Việc lớn thì dùng plan mode để duyệt hướng làm trước khi sửa file.",
        "Run `claude` in the project folder. State the result you want and how to check it. For large jobs use plan mode to approve the approach before files change.",
        [[`cd shop && claude
claude --continue
claude --resume`, "", "sh"],
        [`> /init
> The cart total ignores discounts. Write a failing test first, then fix it and run npm test.
> /clear`, "", "text"]]],
      ["CLAUDE.md", "CLAUDE.md",
        "File này được nạp vào đầu mỗi phiên. Ghi lệnh build, lệnh test và quy ước không thấy được từ code. Giữ ngắn, vì dòng nào cũng chiếm context.",
        "This file loads at the start of every session. Record build and test commands and conventions the code doesn't show. Keep it short, since every line uses context.",
        [[`# Shop
- Run \`npm test -- <file>\` for one test file. Run \`npm run typecheck\` before finishing.
- Money is stored in cents as integers.
- Never edit files in \`src/generated/\`.`, "", "text"]]],
      ["Quyền và hook", "Permissions and hooks",
        "Luật quyền cho phép lệnh an toàn và chặn thứ nguy hiểm. Hook là lệnh luôn chạy ở một thời điểm, dùng cho việc không được phép quên như format.",
        "Permission rules allow safe commands and block dangerous ones. Hooks are commands that always run at a given moment, for things that must not be forgotten, such as formatting.",
        [[`{
  "permissions": {
    "allow": ["Bash(npm test:*)", "Bash(git diff:*)"],
    "deny": ["Read(./.env)"]
  },
  "hooks": {
    "PostToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write --ignore-unknown" }]
    }]
  }
}`, ""]]],
      ["Chạy trong script", "Running in scripts",
        "`claude -p` trả lời một lần rồi thoát, hợp cho CI. Chỉ mở đúng công cụ cần bằng `--allowedTools`. Với repo lạ, thêm `--bare` để không nạp hook và MCP của repo đó.",
        "`claude -p` answers once and exits, which suits CI. Allow only the tools it needs with `--allowedTools`. For unfamiliar repos add `--bare` so their hooks and MCP servers aren't loaded.",
        [[`claude -p "What does the auth module do?"
git diff main | claude -p "Review this diff for bugs" --output-format json
claude -p "Fix the failing test" --allowedTools "Read,Edit,Bash(npm test:*)"`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Hỏi để hiểu", "Asking to understand",
        "Không cần đọc từng dòng, nhưng cần trả lời được: dữ liệu đi từ đâu tới đâu, ai được làm, và hỏng thì sao. Yêu cầu AI chỉ rõ file và dòng để bạn kiểm chứng, thay vì chỉ nghe tóm tắt.",
        "You don't have to read every line, but you should be able to answer where data comes from and goes, who may do it, and what happens on failure. Ask for files and line numbers so you can verify instead of trusting a summary.",
        [[`Trace what happens when a user uploads a file, from the form to the disk.
Give file and line for each step. Then list what can fail at each step
and what the user sees. Do not change anything.`, "", "text"]]],
      ["Giao việc để dễ kiểm tra", "Asking for work you can check",
        "Yêu cầu test thất bại trước rồi mới sửa. Giới hạn phạm vi file. Câu \"đã xong\" chỉ đáng tin khi có output của lệnh kiểm tra đi kèm.",
        "Ask for a failing test before the fix. Limit which files may change. \"Done\" is only worth believing when it comes with the output of the check.",
        [[`Bug: a 100% discount shows a negative total.
1. Write a test that fails because of this. Show me the failure.
2. Fix it in src/cart.py only.
3. Run the whole test suite and paste the summary line.`, "", "text"]]],
      ["Danh sách soát nhanh", "A quick review list",
        "Chạy danh sách này với mọi thay đổi lớn. Mục nào không trả lời được thì hỏi tiếp, đừng merge.",
        "Go through this list for every large change. If you can't answer an item, keep asking rather than merging.",
        [[`Files      any file changed that I did not ask for?
Tests      any test deleted, skipped or loosened?
Errors     any catch that hides a failure?
Data       any delete, migration or overwrite? is there a backup?
Access     does every endpoint check who is asking?
Secrets    any key or password in the code?
Packages   any new dependency? is it real and needed?`, "", "text"]]]
    ]]
  ],
  "codex": [
    ["Dùng Codex", "Using Codex", [
      ["Chạy và cấu hình", "Running and configuring",
        "Sandbox giới hạn lệnh được đụng vào đâu, approval policy quyết định khi nào phải hỏi. Đây là hai thứ riêng, cấu hình trong `~/.codex/config.toml`.",
        "The sandbox limits what commands can touch, and the approval policy decides when to ask. They're separate settings in `~/.codex/config.toml`.",
        [[`approval_policy = "on-request"
sandbox_mode = "workspace-write"
model_reasoning_effort = "medium"
web_search = "cached"`, ""],
        [`npm install -g @openai/codex
cd shop && codex`, "", "sh"]]],
      ["AGENTS.md", "AGENTS.md",
        "Codex đọc `AGENTS.md` ở repo và thư mục con. Nhiều agent khác cũng đọc file này, nên một file dùng được cho cả đội.",
        "Codex reads `AGENTS.md` in the repo and its subfolders. Many other agents read it too, so one file serves the whole team.",
        [[`# AGENTS.md
- Install with \`pnpm install\`, test with \`pnpm test\`.
- Use the existing helpers in \`src/lib\` before adding new ones.
- Do not change database migrations that are already merged.`, "", "text"]]],
      ["Chạy không tương tác", "Non-interactive runs",
        "`codex exec` nhận yêu cầu, làm xong thì thoát. Trong CI hãy bắt đầu với quyền chỉ đọc.",
        "`codex exec` takes a request and exits when done. Start with read-only access in CI.",
        [[`codex exec --sandbox read-only "List risky changes in the last commit"
codex exec --sandbox workspace-write "Fix the lint errors"`, "", "sh"]]]
    ]]
  ],
  "opencode": [
    ["Dùng OpenCode", "Using OpenCode", [
      ["Chọn model", "Choosing a model",
        "Chạy `opencode` trong dự án, kết nối nhà cung cấp rồi chọn model theo dạng `provider/model`. Chi phí tính theo khóa API của bạn, nên đặt hạn mức ở phía nhà cung cấp.",
        "Run `opencode` in a project, connect a provider and pick a model as `provider/model`. Costs go to your own API key, so set a spending limit with the provider.",
        [[`npm install -g @opencode/cli
cd shop && opencode`, "", "sh"],
        [`/connect
/models`, "", "text"]]],
      ["Quyền", "Permissions",
        "Luật xét theo thứ tự, luật khớp cuối cùng thắng, nên đặt luật chung trước rồi tới ngoại lệ. Bản 1 dùng tên trường khác, xem hướng dẫn chuyển đổi nếu có cấu hình cũ.",
        "Rules apply in order and the last match wins, so put the general rule first and exceptions after. Version 1 used different field names; see the migration guide for old configs.",
        [[`{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git diff *", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" }
  ]
}`, ""]]],
      ["Subagent riêng", "Custom subagents",
        "Khai agent bằng file Markdown. Ví dụ này chỉ đọc và nhận xét, không sửa được file.",
        "Define an agent in a Markdown file. This one can read and comment but not edit files.",
        [[`---
description: Reviews the current changes
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
---
Review the current changes. List findings by severity with file and line.`, ""]]]
    ]]
  ],
  "agy": [
    ["Dùng Antigravity CLI", "Using Antigravity CLI", [
      ["Cài và chạy", "Installing and starting",
        "Tải script về đọc rồi mới chạy. Trên Windows có bản `install.ps1`. Lần đầu mở, `agy` đưa bạn sang trình duyệt để đăng nhập Google; qua SSH thì nó in link.",
        "Download the script and read it before running. Windows has an `install.ps1`. On first start `agy` opens the browser for Google sign-in; over SSH it prints a link.",
        [[`curl -fsSL https://antigravity.google/cli/install.sh -o install.sh
less install.sh && bash install.sh
cd shop && agy
agy -c            # continue the latest conversation
agy update`, "", "sh"]]],
      ["Chọn mức tự chủ", "Choosing how much freedom",
        "Shift+Tab đổi giữa các chế độ. Việc lớn thì bắt đầu bằng plan để duyệt cách làm trước. Chế độ auto chỉ có khi chạy trong sandbox và không dùng được với tài khoản doanh nghiệp.",
        "Shift+Tab switches modes. For big jobs start in plan and approve the approach first. Auto needs the terminal sandbox and isn't available for business accounts.",
        [[`agy --mode plan
agy --mode accept-edits
agy --sandbox`, "", "sh"],
        [`/plan add a discount field to the cart
/diff        review what changed
/rewind      go back to an earlier message
/compact     free up context
/usage       check your quota`, "", "text"]]],
      ["Cấp quyền theo lệnh", "Allowing specific commands",
        "Ghi rule vào `~/.gemini/antigravity-cli/settings.json` hoặc dùng `/permissions`. Chỉ cho phép lệnh kiểm tra, đừng cho phép cả `git` nếu không muốn agent tự push.",
        "Add rules to `~/.gemini/antigravity-cli/settings.json` or use `/permissions`. Allow the checking commands only; allowing all of `git` lets the agent push.",
        [[`{
  "permissions": {
    "allow": [
      "command(regex:npm run (build|lint|test))",
      "write_file(/tmp/build-output)"
    ]
  }
}`, ""]]],
      ["Dùng trong script và CI", "In scripts and CI",
        "`--json-schema` ép câu trả lời theo cấu trúc bạn cần. Việc không có quyền sẽ bị bỏ qua mà exit code vẫn là 0, nên lưu stderr lại để xem.",
        "`--json-schema` forces the answer into the shape you need. Actions without permission are skipped while the exit code stays 0, so keep stderr and read it.",
        [[`agy -p "Rate the risk of the last commit from 1 to 5" \\
  --output-format json \\
  --json-schema '{"type":"object","properties":{"risk":{"type":"integer"}},"required":["risk"]}' \\
  2> agy.log | jq '.structured_output.risk'
cat agy.log`, "", "sh"]]]
    ]]
  ],
  "grok": [
    ["Dùng Grok Build", "Using Grok Build", [
      ["Cài và đăng nhập", "Installing and signing in",
        "Lần đầu mở, trình duyệt hiện ra để đăng nhập. Máy ở xa thì dùng mã thiết bị. Cập nhật bằng `grok update`.",
        "The first start opens a browser to sign in. On a remote machine use a device code. Update with `grok update`.",
        [[`curl -fsSL https://x.ai/cli/unified/install.sh -o install.sh
less install.sh && bash install.sh
grok login --device-auth      # over SSH
cd shop && grok`, "", "sh"]]],
      ["Bật sandbox", "Turning the sandbox on",
        "Mặc định agent ghi được mọi nơi bạn ghi được. `workspace` chỉ cho ghi trong thư mục dự án. Repo lạ thì dùng `strict`. Sandbox dựa vào Landlock của Linux và Seatbelt của macOS.",
        "By default the agent can write wherever you can. `workspace` limits writes to the project folder. For unfamiliar repos use `strict`. The sandbox relies on Landlock on Linux and Seatbelt on macOS.",
        [[`# ~/.grok/sandbox.toml
[profiles.shop]
extends = "workspace"
restrict_network = true
deny = ["**/.env", "**/*.pem"]`, ""],
        [`grok --sandbox shop`, "", "sh"]]],
      ["Rule cho phép và cấm", "Allow and deny rules",
        "`deny` luôn thắng. Lệnh `git push` nên để cấm hoặc phải hỏi, vì nó đưa code ra ngoài.",
        "`deny` always wins. Keep `git push` denied or on ask, since it sends code out.",
        [[`# ~/.grok/config.toml
[permission]
rules = [
  { action = "allow", tool = "bash", pattern = "npm test*" },
  { action = "allow", tool = "read" },
  { action = "deny",  tool = "bash", pattern = "git push*" },
]`, ""]]],
      ["Chạy trong script", "Running in scripts",
        "`-p` gửi một yêu cầu rồi thoát. Chỉ dùng `--always-approve` trong container dùng một lần.",
        "`-p` sends one request and exits. Use `--always-approve` only in a throwaway container.",
        [[`export XAI_API_KEY="xai-..."
grok --no-auto-update -p "List TODO comments" --output-format json`, "", "sh"]]]
    ]]
  ],
  "muse": [
    ["Dùng Muse Code", "Using Muse Code", [
      ["Cài và chạy", "Installing and starting",
        "Lần đầu vào một thư mục, `muse` hỏi có tin tưởng workspace không. Với repo tải từ mạng, xem qua thư mục `.muse` và `.agents` trước khi đồng ý.",
        "The first time in a folder, `muse` asks whether to trust the workspace. For a repo from the internet, look through `.muse` and `.agents` before agreeing.",
        [[`curl -fsSL https://dev.meta.ai/install.sh -o install.sh
less install.sh && bash install.sh
muse --version
cd shop && muse`, "", "sh"]]],
      ["Chọn mức kiểm soát", "Choosing how much control",
        "Mặc định một bộ duyệt tự động xét các lệnh cần hỏi. Muốn tự quyết thì tắt nó đi.",
        "By default an automatic reviewer decides on commands that need approval. Turn it off to decide yourself.",
        [[`muse --approval-judge off           # you answer every request
muse --approval-mode untrusted      # ask about any command without a rule`, "", "sh"]]],
      ["Dùng trong CI", "In CI",
        "Exit code 0 chỉ có nghĩa là agent đã chạy xong lượt của nó, test vẫn có thể đang hỏng. Vì vậy chạy lại test ở bước sau.",
        "Exit code 0 only means the agent finished its turn; tests may still fail. Run the tests again as the next step.",
        [[`export META_API_KEY="..."
muse exec --disable-approval --max-model-steps 40 "Fix the lint errors"
npm run lint && npm test`, "", "sh"]]]
    ]]
  ],
  "ollama": [
    ["Dùng Ollama", "Using Ollama", [
      ["Chạy model đầu tiên", "Running a first model",
        "Chọn bản vừa với VRAM. Card 8 GB hợp với file khoảng 4 đến 6 GB, vì còn phải chừa chỗ cho context. Cột PROCESSOR của `ollama ps` ghi 100% GPU là tốt.",
        "Pick a size that fits your VRAM. An 8 GB card suits files of about 4 to 6 GB, since context needs room too. You want `ollama ps` to show 100% GPU under PROCESSOR.",
        [[`ollama run gemma4:e2b "Explain what a mutex is in two sentences"
ollama ls        # downloaded models and their size
ollama ps        # what is loaded, GPU or CPU
ollama rm gemma4:e2b`, "", "sh"]]],
      ["Gọi từ code", "Calling it from code",
        "API giống của OpenAI nên dùng lại được thư viện sẵn có, chỉ đổi địa chỉ. `api_key` bắt buộc phải có nhưng giá trị nào cũng được.",
        "The API matches OpenAI's, so existing libraries work with a different address. `api_key` is required but its value is ignored.",
        [[`from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
reply = client.chat.completions.create(
    model="gemma4:e2b",
    messages=[{"role": "user", "content": "Give me three names for a cat"}],
)
print(reply.choices[0].message.content)`, ""]]],
      ["Tăng context", "A larger context",
        "Máy dưới 24 GB VRAM mặc định chỉ có 4k token, phần đầu cuộc trò chuyện sẽ bị cắt. Tạo bản riêng bằng Modelfile, rồi xem lại `ollama ps` để chắc nó vẫn nằm trên GPU.",
        "Below 24 GB of VRAM the default is only 4k tokens, and the start of the conversation gets cut. Make your own version with a Modelfile, then check `ollama ps` to be sure it still fits on the GPU.",
        [[`FROM gemma4:e2b
PARAMETER num_ctx 16384
PARAMETER temperature 0.2
SYSTEM You review Python code. Point out bugs first.`, ""],
        [`ollama create reviewer -f Modelfile
ollama run reviewer`, "", "sh"]]],
      ["Dùng với coding agent", "With a coding agent",
        "Agent local giữ được code trên máy, nhưng model nhỏ hay gọi sai tool. Thử với việc nhỏ trước.",
        "A local agent keeps code on your machine, but small models often misuse tools. Start with small jobs.",
        [[`OLLAMA_CONTEXT_LENGTH=64000 ollama serve
ollama launch opencode --model gemma4:12b`, "", "sh"]]]
    ]]
  ],
  "lmstudio": [
    ["Dùng LM Studio", "Using LM Studio", [
      ["Chọn bản nén", "Choosing a quantised version",
        "Tên file cho biết số bit. Q4_K_M là điểm khởi đầu tốt. Còn dư VRAM thì lên Q6 hoặc Q8. Dưới Q4 thì chất lượng giảm rõ.",
        "The file name tells you the bits. Q4_K_M is a good start. With VRAM to spare, move up to Q6 or Q8. Below Q4, quality drops noticeably.",
        [[`Q4_K_M   about 0.6 GB per billion parameters
Q6_K     about 0.8 GB
Q8_0     about 1.1 GB
F16      about 2 GB`, "", "text"]]],
      ["Dùng từ terminal", "From the terminal",
        "Mở app ít nhất một lần thì lệnh `lms` mới dùng được. `--gpu` là tỉ lệ đưa lên card đồ họa.",
        "Open the app at least once before `lms` works. `--gpu` is the share to place on the graphics card.",
        [[`lms get              # search and download
lms ls
lms load openai/gpt-oss-20b --gpu=max --context-length=16384 --identifier="local"
lms server start`, "", "sh"]]],
      ["Gọi server", "Calling the server",
        "Server nghe ở cổng 1234. Xem log để biết chính xác prompt nào được gửi vào model.",
        "The server listens on port 1234. Watch the log to see the exact prompt sent to the model.",
        [[`curl http://localhost:1234/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"local","messages":[{"role":"user","content":"Hello"}]}'
lms log stream`, "", "sh"]]]
    ]]
  ],
  "llamacpp": [
    ["Dùng llama.cpp", "Using llama.cpp", [
      ["Chạy thử", "A quick run",
        "`-hf` tải thẳng model từ Hugging Face. Bản 0.8B đủ nhỏ để chạy bằng CPU. `serve` mở API tương thích OpenAI kèm trang chat.",
        "`-hf` downloads a model straight from Hugging Face. The 0.8B one is small enough for a CPU. `serve` opens an OpenAI-compatible API with a chat page.",
        [[`llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF
llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF --port 8080`, "", "sh"]]],
      ["Ước lượng bộ nhớ", "Estimating memory",
        "Bộ nhớ cần xấp xỉ số tham số nhân số bit chia 8, cộng thêm phần cho context. Vì vậy máy 8 GB VRAM hợp với model cỡ 8B nén 4 bit, còn 284B là việc của server.",
        "Memory is roughly parameters times bits divided by 8, plus room for context. So 8 GB of VRAM suits an 8B model at 4 bits, while 284B belongs on a server.",
        [[`def gigabytes(billions, bits, overhead=1.2):
    return billions * bits / 8 * overhead

for name, billions in [("8B", 8), ("27B", 27), ("284B", 284)]:
    print(name, *(f"{bits}-bit: {gigabytes(billions, bits):.0f} GB" for bits in (16, 8, 4)), sep="  ")`, `8B  16-bit: 19 GB  8-bit: 10 GB  4-bit: 5 GB
27B  16-bit: 65 GB  8-bit: 32 GB  4-bit: 16 GB
284B  16-bit: 682 GB  8-bit: 341 GB  4-bit: 170 GB`]]],
      ["Ép câu trả lời đúng JSON", "Forcing valid JSON",
        "Model nhỏ hay trả JSON hỏng. Đưa schema vào thì engine chỉ cho phép sinh ra token hợp lệ, nên kết quả luôn parse được. Nội dung thì vẫn phải kiểm tra.",
        "Small models often return broken JSON. With a schema, the engine only allows valid tokens, so the result always parses. You still have to check the content.",
        [[`curl http://localhost:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "messages": [{"role": "user", "content": "Tokyo: country and population?"}],
    "response_format": {"type": "json_schema", "json_schema": {"name": "city", "schema": {
      "type": "object",
      "properties": {"country": {"type": "string"}, "population": {"type": "integer"}},
      "required": ["country", "population"]
    }}}
  }'`, "", "sh"]]]
    ]]
  ],
  "vllm": [
    ["Dùng vLLM", "Using vLLM", [
      ["Mở server", "Starting a server",
        "Chỉ chạy trên Linux, Windows thì qua WSL2. Bắt đầu với model nhỏ để chắc driver và CUDA ổn.",
        "Linux only; on Windows use WSL2. Start with a small model to confirm the driver and CUDA work.",
        [[`uv venv --python 3.12
source .venv/bin/activate
uv pip install vllm --torch-backend=auto
vllm serve Qwen/Qwen2.5-1.5B-Instruct --api-key "$KEY"`, "", "sh"],
        [`curl http://localhost:8000/v1/models -H "Authorization: Bearer $KEY"`, "", "sh"]]],
      ["Khi hết VRAM", "Running out of VRAM",
        "Giảm context trước vì nó tốn nhiều nhất, sau đó giảm số yêu cầu chạy cùng lúc. Có nhiều GPU thì chia model ra.",
        "Cut the context first, since it costs the most, then the number of parallel requests. With several GPUs, split the model.",
        [[`vllm serve MODEL --max-model-len 8192 --max-num-seqs 32
vllm serve MODEL --gpu-memory-utilization 0.85
vllm serve MODEL --tensor-parallel-size 2`, "", "sh"]]],
      ["Nên tự host hay gọi API?", "Self-host or call an API?",
        "Thuê GPU tính tiền cả lúc không ai dùng. Tự host hợp khi dữ liệu không được ra ngoài hoặc lượng dùng lớn và đều.",
        "A rented GPU costs money even when idle. Self-hosting fits when data can't leave or when usage is high and steady.",
        [[`self-host cost = GPU price per hour x 730 hours
API cost       = tokens per month x price per token

self-host  private data, steady heavy load, your own fine-tuned model
API        light or uneven load, the strongest models, no one to run servers`, "", "text"]]]
    ]]
  ],
  "deepseek": [
    ["Dùng DeepSeek", "Using DeepSeek", [
      ["Gọi API", "Calling the API",
        "Dùng lại thư viện OpenAI, chỉ đổi địa chỉ và khóa. Khóa để trong biến môi trường, đừng ghi vào code.",
        "Reuse the OpenAI library with a different address and key. Keep the key in an environment variable, not in code.",
        [[`import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["DEEPSEEK_API_KEY"], base_url="https://api.deepseek.com")
reply = client.chat.completions.create(
    model="deepseek-flash",
    messages=[{"role": "user", "content": "Find the bug: for i in range(1, len(a)): print(a[i])"}],
)
print(reply.choices[0].message.content)`, ""]]],
      ["Máy tôi chạy được không?", "Can my machine run it?",
        "Bản đầy đủ thì không. Bản 8B chạy được trên card 8 GB, nhưng đó là model nhỏ học theo cách trả lời của DeepSeek, nên yếu hơn nhiều.",
        "Not the full one. The 8B version runs on an 8 GB card, but it's a small model trained to imitate DeepSeek's answers, so it's much weaker.",
        [[`ollama run deepseek-r1:8b                 # 5.2 GB, distilled, runs locally
ollama run deepseek-v4.1-flash:cloud      # full model, runs on Ollama's servers`, "", "sh"]]],
      ["Open-weight là gì?", "What does open-weight mean?",
        "Bạn tải được trọng số để chạy và chỉnh, nhưng thường không có dữ liệu train. Giấy phép quyết định có được dùng thương mại không, nên đọc trước khi đưa vào sản phẩm.",
        "You can download the weights to run and tune, but usually not the training data. The licence decides whether commercial use is allowed, so read it before shipping.",
        [[`open source    code, weights and training details, free to reuse
open weights   weights only; check the licence
API only       nothing to download, you send your data to them`, "", "text"]]]
    ]]
  ],
  "qwen": [
    ["Dùng Qwen", "Using Qwen", [
      ["Đọc tên model", "Reading a model name",
        "Nhìn tên là đoán được có chạy nổi không. Với model MoE, tính bộ nhớ theo số đầu, tính tốc độ theo số sau chữ A.",
        "The name tells you whether you can run it. For MoE models, count memory by the first number and speed by the one after the A.",
        [[`Qwen3.8-27B        27B dense, all used for every token
Qwen4-35B-A3B      35B stored, 3B active per token
-Instruct, -it     trained to follow requests
-Base              only continues text, for fine-tuning
-GGUF, -FP8        packaged for llama.cpp, or 8-bit for servers`, "", "text"]]],
      ["Chọn cỡ cho máy", "Choosing a size",
        "Chọn bản lớn nhất nằm gọn trong VRAM. Tràn sang RAM thì chậm đi nhiều lần. Bản 0.8B chỉ hợp phân loại và trích xuất đơn giản.",
        "Take the largest version that fits entirely in VRAM. Spilling into RAM is many times slower. The 0.8B version only suits simple sorting and extraction.",
        [[`llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF     # any machine
ollama run qwen4:35b-a3b                     # 37 GB file, large workstation`, "", "sh"]]],
      ["Tự kiểm tra trước khi tin", "Testing before trusting",
        "Bảng điểm không nói lên việc của bạn. Viết khoảng 20 câu hỏi thật có đáp án, chạy qua từng model rồi đếm số câu đúng.",
        "Leaderboards say little about your task. Write about 20 real questions with answers, run each model and count the correct ones.",
        [[`cases = [("Is 'tuyệt vời' positive or negative? One word.", "positive"),
         ("Capital of Japan? One word.", "tokyo")]

def score(ask):
    return sum(answer in ask(question).lower() for question, answer in cases) / len(cases)`, ""]]]
    ]]
  ],
  "gemma": [
    ["Dùng Gemma", "Using Gemma", [
      ["Chọn bản", "Choosing a version",
        "Kích thước dưới đây là của file trên Ollama. Chừa thêm 1 đến 3 GB cho context.",
        "The sizes below are for the files on Ollama. Leave another 1 to 3 GB for context.",
        [[`ollama run gemma4:e2b     # from about 4.3 GB
ollama run gemma4:12b     # about 8 GB, needs a 12 GB card to be comfortable
ollama run gemma4:26b     # 16 GB and up`, "", "sh"]]],
      ["Hỏi về ảnh", "Asking about an image",
        "Kèm đường dẫn ảnh trong câu hỏi. Hợp để mô tả, phân loại. Đọc chữ nhỏ hoặc cần chính xác thì dùng OCR riêng.",
        "Put the image path in the question. Good for describing and sorting. For small text or exact reading, use a dedicated OCR tool.",
        [[`ollama run gemma4:e2b "What is in this photo? ./receipt.jpg"`, "", "sh"]]],
      ["Bắt model dựa vào tài liệu", "Keeping it to your text",
        "Đưa đoạn văn bản vào và cho phép nó trả lời không biết. Cách này giảm bịa nhiều hơn là đổi sang model lớn hơn một chút.",
        "Supply the text and allow it to say it doesn't know. This cuts invention more than moving to a slightly larger model.",
        [[`Answer using only the text between the lines.
If the answer is not there, reply: not in the text.
---
Returns are accepted within 14 days with a receipt.
---
Question: Can I return an item after three weeks?`, "", "text"]]]
    ]]
  ],
  "cursor": [
    ["Dùng Cursor", "Using Cursor", [
      ["Tab và agent", "Tab and the agent",
        "Tab gợi ý chỗ sửa kế tiếp, không chỉ phần đang gõ. Agent dành cho việc nhiều file. Dùng `@` để đưa đúng file vào yêu cầu, và xem từng phần diff trước khi nhận.",
        "Tab suggests the next edit, not just the text you're typing. The agent handles multi-file work. Use `@` to attach the right files, and read each diff before accepting it.",
        [[`@src/cart.ts @tests/cart.test.ts
Apply the discount before tax. Add a test for a 100% discount.`, "", "text"]]],
      ["Rule theo dự án", "Project rules",
        "Rule nằm trong `.cursor/rules` và phải có đuôi `.mdc`. `globs` tự gắn rule khi làm với file khớp. Muốn đơn giản thì dùng `AGENTS.md`.",
        "Rules live in `.cursor/rules` and need the `.mdc` extension. `globs` attaches a rule when matching files are in play. For something simpler, use `AGENTS.md`.",
        [[`---
description: API route conventions
globs: src/api/**/*.ts
alwaysApply: false
---
- Validate input with zod before touching the database.
- Return errors as { error: string } with the right status code.`, ""]]],
      ["Giữ quyền kiểm soát", "Staying in control",
        "Commit trước khi giao việc lớn để lùi lại dễ dàng. Chia thành bước nhỏ có test. Thêm file nhạy cảm vào `.cursorignore`, nhưng vẫn đừng để khóa thật trong repo.",
        "Commit before handing over a big job so you can roll back. Split work into small steps with tests. List sensitive files in `.cursorignore`, and still keep real keys out of the repo.",
        [[`.env*
secrets/
*.pem`, ""]]]
    ]]
  ],
  "antigravity": [
    ["Dùng Antigravity IDE", "Using Antigravity IDE", [
      ["Nhận hay bỏ thay đổi", "Accepting or rejecting changes",
        "Bấm `Tab` để nhận completion. Khi agent sửa file, chỗ đổi được tô ngay trong editor: bấm Accept hoặc Reject từng chỗ, hoặc comment vào dòng để agent làm lại.",
        "Press `Tab` to take a completion. When the agent edits a file, changes are highlighted in the editor: Accept or Reject each one, or comment on a line to have it redone.",
        []],
      ["Rule", "Rules",
        "`AGENTS.md` ở gốc dự án luôn được nạp. Rule theo loại file để trong `.agents/rules`.",
        "`AGENTS.md` at the project root always loads. Rules for certain file types go in `.agents/rules`.",
        [[`---
trigger: glob
globs: "*.ts, *.tsx"
description: "TypeScript conventions"
---
- Avoid \`any\`; use \`unknown\` and narrow the type.
- Export explicit return types on public functions.`, ""]]],
      ["Giữ editor đang dùng", "Keeping your own editor",
        "VS Code, Visual Studio và Eclipse có extension với đủ bảng agent. JetBrains, Android Studio, Zed và Xcode gọi Antigravity trong khung agent có sẵn của chúng qua lệnh `agy acp`.",
        "VS Code, Visual Studio and Eclipse have extensions with the full agent panel. JetBrains, Android Studio, Zed and Xcode run Antigravity in their own agent panel through `agy acp`.",
        []]
    ]]
  ],
  "antigravity-app": [
    ["Dùng Antigravity App", "Using the Antigravity App", [
      ["Project và worktree", "Projects and worktrees",
        "Tạo project rồi thêm thư mục, ví dụ frontend và backend chung một project. Khi mở hội thoại mới, chọn Local để agent sửa thẳng thư mục đang dùng, hoặc New worktree để nó làm trên bản riêng.",
        "Create a project and add folders, such as a frontend and a backend together. When starting a conversation, choose Local to edit your current folder or New worktree to give the agent its own copy.",
        []],
      ["Mức quyền", "Permission presets",
        "Request Review là mặc định: lệnh chạy trong sandbox, cần ra ngoài thì hỏi. Auto tự xét lệnh có an toàn không. Turbo bỏ sandbox và không hỏi, chỉ nên dùng trong máy ảo.",
        "Request Review is the default: commands run in a sandbox and ask before leaving it. Auto judges whether a command is safe. Turbo drops the sandbox and never asks, so keep it to a virtual machine.",
        []],
      ["Hẹn giờ", "Scheduling",
        "`/schedule` hẹn agent quay lại làm tiếp, một lần hoặc lặp lại. Lịch gắn với hội thoại đang mở; việc cần chạy lâu dài thì dùng `/automation`.",
        "`/schedule` has the agent come back later, once or repeatedly. A schedule belongs to its conversation; for standing jobs use `/automation`.",
        [[`/schedule in 10 minutes, check whether the deploy finished and summarize any errors
/schedule every weekday at 9am, run git fetch and list stale local branches`, ""]]]
    ]]
  ],
  "devin": [
    ["Dùng Devin Desktop", "Using Devin Desktop", [
      ["Agent local và cloud", "Local and cloud agents",
        "Devin Local chạy trên máy bạn, Devin Cloud chạy trên máy ảo riêng. Agent Command Center xem cả hai trong một màn hình. Việc cần môi trường local thì chạy local, việc dài và độc lập thì đẩy lên cloud.",
        "Devin Local runs on your machine and Devin Cloud on its own VM. Agent Command Center shows both in one view. Keep work that needs your environment local, and send long independent jobs to the cloud.",
        []],
      ["Rule", "Rules",
        "Cách đơn giản nhất là `AGENTS.md`. Muốn chia theo loại file thì đặt trong `.devin/rules`. File `.windsurf/rules` cũ vẫn được đọc.",
        "The simplest option is `AGENTS.md`. To split by file type, use `.devin/rules`. Old `.windsurf/rules` files are still read.",
        [[`---
trigger: glob
globs: "**/*.test.ts"
---
Use \`describe\` and \`it\` blocks. Mock external API calls.`, ""]]],
      ["Quyền", "Permissions",
        "Có ba mức: Deny chặn hẳn, Ask hỏi trước, Allow tự chạy. Deny luôn được ưu tiên. Nên chặn đọc file khóa ngay từ đầu.",
        "There are three levels: Deny blocks, Ask prompts and Allow runs without asking. Deny always wins. Block key files from the start.",
        [[`Deny   Read(**/*.pem)
Deny   Read(**/.env)`, "", "text"]]]
    ]]
  ],
  "copilot": [
    ["Dùng GitHub Copilot", "Using GitHub Copilot", [
      ["Gợi ý khi gõ", "Completions",
        "Copilot dựa vào code xung quanh và các tab đang mở. Tên hàm, kiểu và một dòng chú thích rõ ràng cho gợi ý tốt hơn.",
        "Copilot uses the surrounding code and open tabs. A clear name, types and a one-line comment give better suggestions.",
        [[`// Split a full name into first and last. "An" -> { first: "An", last: "" }
function splitName(full: string): { first: string; last: string } {`, ""]]],
      ["Hướng dẫn cho repo", "Repository instructions",
        "File chung là `.github/copilot-instructions.md`. Hướng dẫn riêng cho từng đường dẫn đặt trong `.github/instructions`, tên kết thúc bằng `.instructions.md`.",
        "The shared file is `.github/copilot-instructions.md`. Path-specific instructions go in `.github/instructions` with names ending in `.instructions.md`.",
        [[`---
applyTo: "src/api/**/*.ts"
---
Validate input with zod. Never log request bodies.`, ""]]],
      ["Giao issue cho agent", "Assigning issues to the agent",
        "Gán issue cho Copilot, agent làm trên nhánh riêng rồi mở pull request. Issue cần nêu kết quả mong muốn, phạm vi và cách kiểm tra. Người vẫn phải review trước khi merge.",
        "Assign an issue to Copilot and it works on its own branch and opens a pull request. State the expected result, the scope and how to verify it. A person still reviews before merging.",
        [[`Title: Return 404 for unknown products
GET /products/:id returns 500 when the id does not exist.
Expected: 404 with { "error": "Not found" }.
Only change src/api/products.ts and its test.`, "", "text"]]]
    ]]
  ],
  "claude-desktop": [
    ["Dùng Claude Desktop", "Using Claude Desktop", [
      ["Ba chế độ", "Three modes",
        "Chat để hỏi đáp, Cowork cho việc với file và tài liệu, Code là Claude Code có giao diện: xem diff, chạy nhiều phiên. Trong repo Git, bật Worktree để mỗi phiên sửa một bản sao riêng, không đụng nhau.",
        "Chat answers questions, Cowork handles files and documents, and Code is Claude Code with a UI for diffs and parallel sessions. In a Git repo, turn on Worktree so each session edits its own copy.",
        []],
      ["Nối công cụ qua MCP", "Connecting tools with MCP",
        "MCP server cho Claude dùng dữ liệu và công cụ trên máy. Mở file cấu hình từ Settings, phần Developer. Chỉ cài server bạn tin và chỉ mở đúng thư mục cần.",
        "MCP servers give Claude local data and tools. Open the config file from Settings, under Developer. Install only servers you trust and expose only the folders you need.",
        [[`{
  "mcpServers": {
    "files": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/Users/an/Documents/notes"]
    }
  }
}`, ""]]]
    ]]
  ],
  "chatgpt": [
    ["Dùng ChatGPT Desktop", "Using ChatGPT Desktop", [
      ["Work và Codex", "Work and Codex",
        "Chế độ Work cho hỏi đáp và tài liệu, chế độ Codex cho việc trong repo. Codex dùng chung `config.toml` và `AGENTS.md` với bản CLI, nên chỉ thiết lập một lần.",
        "Work mode is for questions and documents, Codex mode for repositories. Codex shares `config.toml` and `AGENTS.md` with the CLI, so you set things up once.",
        []],
      ["Chạy nhiều việc song song", "Running tasks in parallel",
        "Cho mỗi việc một worktree để các thay đổi không lẫn vào nhau. Xem diff rồi mới gộp. Tác vụ theo lịch hợp cho việc lặp lại như tóm tắt issue mới.",
        "Give each task its own worktree so changes don't mix. Read the diff before merging. Scheduled tasks suit recurring work such as summarising new issues.",
        [[`git worktree list
git diff main...fix-cart
git worktree remove ../shop-fix-cart`, "", "sh"]]]
    ]]
  ],
  "gemini": [
    ["Dùng Gemini Desktop", "Using Gemini Desktop", [
      ["Gọi nhanh", "Quick access",
        "Bấm `Alt+Space` trên Windows hoặc `Option+Space` trên Mac để mở Gemini trên cửa sổ đang làm việc. App đọc được Gmail, Drive, Docs và Calendar khi bạn cho phép.",
        "Press `Alt+Space` on Windows or `Option+Space` on a Mac to open Gemini over the current window. It can read Gmail, Drive, Docs and Calendar once you allow it.",
        []],
      ["Hỏi cho dev", "Developer questions",
        "Dán log hoặc đoạn code kèm phiên bản đang dùng và điều đã thử. Kiểm tra lại câu trả lời với docs chính thức. Muốn sửa code trong repo thì dùng Antigravity App.",
        "Paste the log or code with your versions and what you've tried. Check answers against the official docs. To change code in a repo, use the Antigravity App.",
        [[`Node 22, Express 5. This route hangs when the database is down.
I tried a try/catch and it is never reached. What am I missing?`, "", "text"]]]
    ]]
  ],
  "vite": [
    ["Dùng Vite", "Using Vite", [
      ["Dev và build", "Dev and build",
        "Lúc dev, Vite đưa thẳng ES module cho trình duyệt nên khởi động nhanh. Vite không kiểm tra kiểu TypeScript, phải chạy `tsc` riêng.",
        "In development Vite serves ES modules straight to the browser, so it starts fast. Vite doesn't type-check TypeScript; run `tsc` separately.",
        [[`npm create vite@latest shop -- --template react-ts
npm run dev
npx tsc --noEmit && npx vite build
npx vite preview`, "", "sh"]]],
      ["Cấu hình", "Configuration",
        "`server.proxy` chuyển request API sang backend để khỏi vướng CORS khi dev. `base` cần đặt khi web nằm trong thư mục con.",
        "`server.proxy` forwards API calls to your backend and avoids CORS in development. Set `base` when the site lives in a subfolder.",
        [[`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/shop/",
  resolve: { alias: { "@": "/src" } },
  server: { proxy: { "/api": "http://localhost:8000" } }
});`, ""]]],
      ["Biến môi trường và tài nguyên", "Env variables and assets",
        "Chỉ biến bắt đầu bằng `VITE_` mới có trong code, và giá trị nằm công khai trong bundle. Vì vậy không để khóa bí mật ở đó.",
        "Only variables starting with `VITE_` reach your code, and their values are public in the bundle. Never put secrets there.",
        [[`const api = import.meta.env.VITE_API_URL;
import logo from "./logo.svg";                       // hashed URL
const pages = import.meta.glob("./pages/*.tsx");     // lazy imports
if (import.meta.env.DEV) console.log("dev only");`, ""]]]
    ]]
  ],
  "webpack": [
    ["Dùng webpack", "Using webpack", [
      ["Entry, loader, plugin", "Entry, loaders, plugins",
        "webpack chỉ hiểu JavaScript và JSON. Loader đổi loại file khác thành module, plugin can thiệp vào toàn bộ quá trình. Loader chạy từ phải sang trái.",
        "webpack understands only JavaScript and JSON. Loaders turn other files into modules and plugins act on the whole build. Loaders run right to left.",
        [[`const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js",
  output: { filename: "[name].[contenthash].js", clean: true },
  module: { rules: [
    { test: /\\.css$/, use: ["style-loader", "css-loader"] },
    { test: /\\.(png|svg)$/, type: "asset" }
  ] },
  plugins: [new HtmlWebpackPlugin({ template: "./src/index.html" })]
};`, ""]]],
      ["Tách bundle", "Code splitting",
        "`import()` tạo chunk tải khi cần. Tách thư viện ra chunk riêng để trình duyệt cache lâu hơn.",
        "`import()` creates a chunk loaded on demand. Put libraries in their own chunk so browsers cache them longer.",
        [[`button.onclick = async () => {
  const { openEditor } = await import("./editor.js");
  openEditor();
};
// webpack.config.js
optimization: { splitChunks: { chunks: "all" }, runtimeChunk: "single" }`, ""]]],
      ["Build chậm hoặc nặng", "Slow or heavy builds",
        "Bật cache trên đĩa để build lại nhanh. Xem bundle có gì trước khi tối ưu.",
        "Enable the disk cache for quick rebuilds. Look at what's in the bundle before optimising.",
        [[`npx webpack --mode production --json > stats.json
npx webpack-bundle-analyzer stats.json
npx webpack serve --mode development`, "", "sh"],
        [`module.exports = { cache: { type: "filesystem" }, devtool: "source-map" };`, ""]]]
    ]]
  ],
  "rollup": [
    ["Dùng Rollup", "Using Rollup", [
      ["Đóng gói thư viện", "Bundling a library",
        "Rollup hợp cho thư viện: đầu ra gọn và loại code không dùng tốt. Đánh dấu dependency là `external` để không đóng gói kèm.",
        "Rollup suits libraries: clean output and good tree shaking. Mark dependencies `external` so they aren't bundled in.",
        [[`import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/index.ts",
  external: ["react", /^react\\//],
  output: [
    { file: "dist/index.js", format: "es", sourcemap: true },
    { file: "dist/index.cjs", format: "cjs", exports: "named" }
  ],
  plugins: [typescript()]
};`, ""]]],
      ["package.json cho thư viện", "package.json for a library",
        "`exports` chỉ rõ file cho từng cách import, `types` phải đứng đầu. `sideEffects: false` cho bundler của người dùng bỏ phần không dùng.",
        "`exports` maps each import style to a file, with `types` first. `sideEffects: false` lets users' bundlers drop unused parts.",
        [[`{
  "name": "my-lib",
  "type": "module",
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js", "require": "./dist/index.cjs" }
  },
  "files": ["dist"],
  "sideEffects": false,
  "peerDependencies": { "react": ">=18" }
}`, ""]]],
      ["Viết plugin", "Writing a plugin",
        "Plugin là object có các hook. Vite dùng chung giao diện này, nên nhiều plugin chạy được ở cả hai.",
        "A plugin is an object of hooks. Vite shares this interface, so many plugins work in both.",
        [[`export function textFiles() {
  return {
    name: "text-files",
    transform(code, id) {
      if (!id.endsWith(".txt")) return null;
      return { code: \`export default \${JSON.stringify(code)}\`, map: null };
    }
  };
}`, ""]]]
    ]]
  ],
  "gradle": [
    ["Dùng Gradle", "Using Gradle", [
      ["File build", "The build file",
        "Luôn chạy qua wrapper `./gradlew` để cả đội dùng cùng phiên bản. `toolchain` chọn bản JDK riêng cho dự án.",
        "Always run the `./gradlew` wrapper so the team shares one version. `toolchain` selects the project's JDK.",
        [[`plugins {
    java
    application
}
repositories { mavenCentral() }
dependencies {
    implementation("com.google.guava:guava:33.4.0-jre")
    testImplementation(platform("org.junit:junit-bom:5.11.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
java { toolchain { languageVersion = JavaLanguageVersion.of(21) } }
application { mainClass = "com.example.App" }
tasks.test { useJUnitPlatform() }`, ""]]],
      ["Lệnh và dependency", "Commands and dependencies",
        "`implementation` giấu dependency khỏi người dùng thư viện, `api` thì lộ ra. Xung đột phiên bản được chọn theo bản cao nhất.",
        "`implementation` hides a dependency from library users, while `api` exposes it. Version conflicts resolve to the highest version.",
        [[`./gradlew build
./gradlew test --tests "*UserTest"
./gradlew dependencies --configuration runtimeClasspath
./gradlew dependencyInsight --dependency guava`, "", "sh"]]],
      ["Task và cache", "Tasks and caching",
        "Khai rõ input và output thì Gradle bỏ qua task không đổi. Phiên bản dùng chung để trong `gradle/libs.versions.toml`.",
        "Declare inputs and outputs and Gradle skips unchanged tasks. Keep shared versions in `gradle/libs.versions.toml`.",
        [[`tasks.register("writeVersion") {
    val out = layout.buildDirectory.file("version.txt")
    val v = version.toString()
    inputs.property("version", v)
    outputs.file(out)
    doLast { out.get().asFile.writeText(v) }
}`, ""],
        [`org.gradle.caching=true
org.gradle.parallel=true
org.gradle.configuration-cache=true`, ""]]]
    ]]
  ],
  "maven": [
    ["Dùng Maven", "Using Maven", [
      ["pom.xml", "pom.xml",
        "Dự án được định danh bằng group, artifact, version. Scope `test` và `provided` không đi vào bản chạy.",
        "A project is identified by group, artifact and version. The `test` and `provided` scopes stay out of the runtime.",
        [[`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>shop</artifactId>
  <version>1.0.0</version>
  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.4</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>`, ""]]],
      ["Vòng đời build", "The build lifecycle",
        "Các pha chạy theo thứ tự: `compile`, `test`, `package`, `verify`, `install`, `deploy`. Gọi một pha là chạy mọi pha trước nó.",
        "Phases run in order: `compile`, `test`, `package`, `verify`, `install`, `deploy`. Calling one runs everything before it.",
        [[`./mvnw verify
./mvnw test -Dtest=UserTest
./mvnw package -DskipTests
./mvnw -pl web -am package`, "", "sh"]]],
      ["Xung đột phiên bản", "Version conflicts",
        "Maven chọn bản gần gốc nhất trong cây dependency, không phải bản cao nhất. Ép phiên bản ở `dependencyManagement`.",
        "Maven picks the version nearest the root of the tree, not the highest. Force versions in `dependencyManagement`.",
        [[`./mvnw dependency:tree -Dincludes=com.google.guava
./mvnw dependency:analyze
./mvnw versions:display-dependency-updates`, "", "sh"]]]
    ]]
  ],
  "cmake": [
    ["Dùng CMake", "Using CMake", [
      ["Target", "Targets",
        "CMake sinh file build cho Ninja, Make hay Visual Studio. Gắn mọi thiết lập vào target. `PUBLIC` truyền tiếp cho nơi dùng, `PRIVATE` thì không.",
        "CMake generates build files for Ninja, Make or Visual Studio. Attach settings to targets. `PUBLIC` passes them to consumers and `PRIVATE` doesn't.",
        [[`cmake_minimum_required(VERSION 3.25)
project(shop LANGUAGES CXX)

add_library(core src/core.cpp)
target_include_directories(core PUBLIC include)
target_compile_features(core PUBLIC cxx_std_20)

add_executable(shop src/main.cpp)
target_link_libraries(shop PRIVATE core)`, ""]]],
      ["Cấu hình và build", "Configuring and building",
        "Build trong thư mục riêng, không lẫn với mã nguồn. Preset lưu cấu hình dùng chung cho máy dev và CI.",
        "Build in a separate folder, away from the source. Presets store settings shared by developers and CI.",
        [[`cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure
cmake --install build --prefix ./out`, "", "sh"]]],
      ["Thư viện ngoài", "External libraries",
        "`find_package` tìm thư viện đã cài. `FetchContent` tải mã nguồn về khi cấu hình, nên ghim vào một tag hoặc commit.",
        "`find_package` locates installed libraries. `FetchContent` downloads source while configuring, so pin a tag or commit.",
        [[`include(FetchContent)
FetchContent_Declare(googletest
  GIT_REPOSITORY https://github.com/google/googletest.git
  GIT_TAG v1.15.2)
FetchContent_MakeAvailable(googletest)

enable_testing()
add_executable(tests tests/core_test.cpp)
target_link_libraries(tests PRIVATE core GTest::gtest_main)
include(GoogleTest)
gtest_discover_tests(tests)`, ""]]]
    ]]
  ],
  "jest": [
    ["Dùng Jest", "Using Jest", [
      ["Test và matcher", "Tests and matchers",
        "`toBe` so bằng `Object.is`, `toEqual` so nội dung. Test bất đồng bộ phải `await`, nếu quên thì test luôn qua.",
        "`toBe` compares with `Object.is` and `toEqual` by content. `await` async assertions; forget it and the test always passes.",
        [[`describe("cart", () => {
  test("adds up prices", () => {
    expect(total([{ price: 2 }, { price: 3 }])).toBe(5);
  });
  test.each([[0, "0.00"], [1.5, "1.50"]])("formats %p", (value, text) => {
    expect(format(value)).toBe(text);
  });
  test("rejects an unknown id", async () => {
    await expect(load("nope")).rejects.toThrow("Not found");
  });
});`, ""]]],
      ["Mock", "Mocks",
        "`jest.fn` ghi lại lần gọi, `jest.mock` thay cả module. Chỉ giả phần ở ranh giới như mạng và thời gian, giả quá nhiều thì test không còn ý nghĩa.",
        "`jest.fn` records calls and `jest.mock` replaces a module. Fake only the edges, such as network and time; too many mocks make a test meaningless.",
        [[`jest.mock("./mailer");
const { send } = require("./mailer");

test("emails the buyer", async () => {
  send.mockResolvedValue({ ok: true });
  await checkout({ email: "an@example.com" });
  expect(send).toHaveBeenCalledWith("an@example.com", expect.any(String));
});
afterEach(() => jest.clearAllMocks());`, ""]]],
      ["Dòng lệnh", "Command line",
        "`--watch` chỉ chạy test liên quan tới file vừa sửa. Kiểm tra kỹ snapshot trước khi cập nhật bằng `-u`.",
        "`--watch` runs only tests related to changed files. Review snapshots before updating them with `-u`.",
        [[`npx jest --watch
npx jest cart -t "adds up"
npx jest --coverage
npx jest -u`, "", "sh"]]]
    ]]
  ],
  "vitest": [
    ["Dùng Vitest", "Using Vitest", [
      ["Viết test", "Writing tests",
        "API gần giống Jest, dùng chung cấu hình với Vite nên hiểu sẵn TypeScript, JSX và alias.",
        "The API is close to Jest and shares Vite's config, so TypeScript, JSX and aliases already work.",
        [[`import { expect, test, vi } from "vitest";
import { debounce } from "./debounce";

test("runs once after the delay", () => {
  vi.useFakeTimers();
  const fn = vi.fn();
  const run = debounce(fn, 100);
  run(); run();
  vi.advanceTimersByTime(100);
  expect(fn).toHaveBeenCalledTimes(1);
  vi.useRealTimers();
});`, ""]]],
      ["Test component", "Testing components",
        "Chạy trong `jsdom` cùng Testing Library. Tìm phần tử theo vai trò và nhãn như người dùng thấy, không theo class.",
        "Run in `jsdom` with Testing Library. Find elements by role and label, as users do, not by class.",
        [[`// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("counts clicks", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Count: 1")).toBeTruthy();
});`, ""]]],
      ["Cấu hình và lệnh", "Configuration and commands",
        "`vitest` ở chế độ theo dõi, `vitest run` chạy một lần cho CI.",
        "`vitest` watches for changes; `vitest run` runs once for CI.",
        [[`import { defineConfig } from "vitest/config";
export default defineConfig({
  test: { setupFiles: "./test/setup.ts", coverage: { provider: "v8", thresholds: { lines: 80 } } }
});`, ""],
        [`npx vitest
npx vitest run --coverage
npx vitest --ui`, "", "sh"]]]
    ]]
  ],
  "playwright": [
    ["Dùng Playwright", "Using Playwright", [
      ["Locator và kiểm tra", "Locators and assertions",
        "Locator tự chờ phần tử sẵn sàng. `expect` của Playwright thử lại tới khi đúng hoặc hết giờ, nên không cần chờ bằng số giây cố định.",
        "Locators wait for elements to be ready. Playwright's `expect` retries until it passes or times out, so there's no need for fixed sleeps.",
        [[`import { expect, test } from "@playwright/test";

test("user can sign in", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("an@example.com");
  await page.getByLabel("Password").fill("test-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});`, ""]]],
      ["Giả API", "Mocking APIs",
        "`page.route` chặn request để thử trạng thái khó tạo như lỗi 500. Dùng `request` để chuẩn bị dữ liệu nhanh hơn bấm qua giao diện.",
        "`page.route` intercepts requests to reach hard states such as a 500. Use `request` to set up data faster than clicking through the UI.",
        [[`test("shows an error", async ({ page }) => {
  await page.route("**/api/orders", (route) => route.fulfill({ status: 500 }));
  await page.goto("/orders");
  await expect(page.getByRole("alert")).toContainText("Try again");
});`, ""]]],
      ["Cấu hình và gỡ lỗi", "Configuration and debugging",
        "Trace ghi lại từng bước, DOM và mạng, mở ra xem được lỗi xảy ra trên CI.",
        "Traces record every step, the DOM and the network, so you can inspect failures that happened in CI.",
        [[`export default defineConfig({
  use: { baseURL: "http://localhost:3000", trace: "on-first-retry" },
  retries: process.env.CI ? 2 : 0,
  webServer: { command: "npm run start", url: "http://localhost:3000", reuseExistingServer: !process.env.CI },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }, { name: "mobile", use: devices["Pixel 7"] }]
});`, ""],
        [`npx playwright test --ui
npx playwright codegen http://localhost:3000
npx playwright show-trace trace.zip`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Test luôn xanh", "Tests that always pass",
        "Thiếu `await` trước `expect` thì test kết thúc trước khi kiểm tra xong. Cách thử chắc nhất: cố ý làm hỏng tính năng, test phải đỏ. Không đỏ thì test đó không có tác dụng.",
        "Without `await` before `expect`, the test ends before the check finishes. The surest way to know is to break the feature on purpose: the test must fail. If it doesn't, it's useless.",
        [[`expect(page.getByText("Saved")).toBeVisible();          // never checked
await expect(page.getByText("Saved")).toBeVisible();

if (await page.getByText("Error").isVisible()) { }      // checks once, no waiting
await expect(page.getByText("Error")).toBeHidden();`, ""]]],
      ["Chờ bằng số giây", "Waiting by the clock",
        "`wait_for_timeout` làm test chậm khi máy nhanh và hỏng khi máy chậm. `expect` tự chờ tới khi đúng. Ví dụ này chạy thật với một trang hiện chữ sau 0,3 giây.",
        "`wait_for_timeout` is slow on fast machines and fails on slow ones. `expect` waits until the condition holds. This ran against a page that shows its text after 0.3 seconds.",
        [[`from playwright.sync_api import expect, sync_playwright

page_html = "<p></p><script>setTimeout(() => document.querySelector('p').textContent = 'Saved', 300)</script>"
with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page()
    page.set_content(page_html)
    print("right away:", page.get_by_text("Saved").count())
    expect(page.get_by_text("Saved")).to_be_visible()
    print("after expect:", page.get_by_text("Saved").count())
    browser.close()`, `right away: 0
after expect: 1`]]],
      ["Selector dễ gãy", "Brittle selectors",
        "`codegen` và AI hay sinh selector theo vị trí hoặc class. Đổi giao diện một chút là hỏng cả loạt test. Tìm theo vai trò và nhãn thì test còn báo luôn khi trang thiếu nhãn.",
        "`codegen` and AI often produce selectors based on position or class. A small design change breaks many tests. Finding by role and label also tells you when a label is missing.",
        [[`page.locator("div.css-1x2y3 > div:nth-child(3) > button")   // breaks often
page.getByRole("button", { name: "Save" })
page.getByRole("row", { name: "An" }).getByRole("button", { name: "Delete" })`, ""]]]
    ]]
  ],
  "cypress": [
    ["Dùng Cypress", "Using Cypress", [
      ["Lệnh và tự thử lại", "Commands and retrying",
        "Lệnh `cy` xếp vào hàng đợi, không trả về Promise nên không dùng `await`. Truy vấn và `should` tự thử lại tới khi đạt.",
        "`cy` commands are queued and don't return Promises, so don't `await` them. Queries and `should` retry until they pass.",
        [[`describe("todos", () => {
  beforeEach(() => cy.visit("/"));

  it("adds a todo", () => {
    cy.get("[data-cy=new]").type("Buy milk{enter}");
    cy.get("[data-cy=item]").should("have.length", 1).first().should("contain", "Buy milk");
  });
});`, ""]]],
      ["Chặn request", "Intercepting requests",
        "`cy.intercept` giả phản hồi hoặc chờ request thật bằng alias, tránh `cy.wait` với số mili giây.",
        "`cy.intercept` stubs responses or waits for real requests by alias, instead of `cy.wait` with milliseconds.",
        [[`cy.intercept("GET", "/api/users", { fixture: "users.json" }).as("users");
cy.visit("/users");
cy.wait("@users");
cy.contains("An").should("be.visible");`, ""]]],
      ["Đăng nhập và CI", "Login and CI",
        "`cy.session` nhớ phiên đăng nhập giữa các test. Đăng nhập bằng API thay vì qua giao diện mỗi lần.",
        "`cy.session` caches a login between tests. Sign in through the API rather than the UI each time.",
        [[`Cypress.Commands.add("login", (email) => {
  cy.session(email, () => {
    cy.request("POST", "/api/login", { email, password: "test-password" });
  });
});`, ""],
        [`npx cypress open
npx cypress run --browser chrome --spec "cypress/e2e/login.cy.js"`, "", "sh"]]]
    ]]
  ],
  "selenium": [
    ["Dùng Selenium", "Using Selenium", [
      ["Điều khiển trình duyệt", "Driving a browser",
        "Selenium Manager tự tải driver phù hợp. Đóng bằng `quit` để không còn tiến trình trình duyệt chạy ngầm.",
        "Selenium Manager downloads the right driver. Close with `quit` so no browser process is left behind.",
        [[`from selenium import webdriver
from selenium.webdriver.common.by import By

options = webdriver.ChromeOptions()
options.add_argument("--headless=new")
driver = webdriver.Chrome(options=options)
try:
    driver.get("https://example.com")
    print(driver.find_element(By.TAG_NAME, "h1").text)
finally:
    driver.quit()`, ""]]],
      ["Chờ đúng cách", "Waiting properly",
        "Chờ theo điều kiện bằng `WebDriverWait`, không dùng `time.sleep`. Đừng trộn implicit wait với explicit wait.",
        "Wait for a condition with `WebDriverWait`, not `time.sleep`. Don't mix implicit and explicit waits.",
        [[`from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

wait = WebDriverWait(driver, 10)
wait.until(EC.element_to_be_clickable((By.ID, "submit"))).click()
wait.until(EC.url_contains("/dashboard"))`, ""]]],
      ["Page Object và Grid", "Page Objects and Grid",
        "Gom selector của mỗi trang vào một class, giao diện đổi thì sửa một chỗ. Grid chạy test trên nhiều trình duyệt cùng lúc.",
        "Keep each page's selectors in one class, so a UI change is fixed in one place. Grid runs tests on many browsers at once.",
        [[`class LoginPage:
    def __init__(self, driver):
        self.driver = driver

    def sign_in(self, email, password):
        self.driver.find_element(By.ID, "email").send_keys(email)
        self.driver.find_element(By.ID, "password").send_keys(password)
        self.driver.find_element(By.CSS_SELECTOR, "button[type=submit]").click()`, ""],
        [`docker run -d -p 4444:4444 --shm-size=2g selenium/standalone-chrome`, "", "sh"]]]
    ]]
  ],
  "postman": [
    ["Dùng Postman", "Using Postman", [
      ["Collection và biến", "Collections and variables",
        "Gom request vào collection, đặt địa chỉ và token vào biến theo môi trường. Token để ở giá trị cục bộ, đừng chia sẻ lên workspace chung.",
        "Group requests in a collection and keep addresses and tokens in environment variables. Store tokens as local values, not in a shared workspace.",
        [[`GET {{baseUrl}}/users/{{userId}}
Authorization: Bearer {{token}}`, ""]]],
      ["Script kiểm tra", "Test scripts",
        "Script chạy sau phản hồi để kiểm tra và lưu giá trị cho request kế tiếp.",
        "Scripts run after the response to check it and save values for the next request.",
        [[`pm.test("status is 201", () => pm.response.to.have.status(201));
pm.test("has an id", () => {
  const body = pm.response.json();
  pm.expect(body.id).to.be.a("number");
  pm.environment.set("userId", body.id);
});`, ""]]],
      ["Chạy trong CI", "Running in CI",
        "Newman chạy collection từ dòng lệnh, trả mã lỗi khi có test hỏng.",
        "Newman runs a collection from the command line and exits non-zero when a test fails.",
        [[`npm install -g newman
newman run shop.postman_collection.json -e staging.postman_environment.json --reporters cli,junit`, "", "sh"]]]
    ]]
  ],
  "git": [
    ["Git hằng ngày", "Everyday Git", [
      ["Ba vùng", "The three areas",
        "File đi từ thư mục làm việc, qua staging, rồi vào commit. `git add -p` cho chọn từng đoạn, nhờ đó mỗi commit chỉ chứa một việc.",
        "Files move from the working tree to staging, then into a commit. `git add -p` picks individual hunks, so each commit does one thing.",
        [[`git status --short
git add -p
git diff --staged
git commit -m "Fix rounding in cart total"
git log --oneline --graph --all`, "", "sh"]]],
      ["Nhánh và merge", "Branches and merging",
        "Nhánh chỉ là con trỏ tới một commit nên tạo rất nhẹ. Khi conflict, sửa phần nằm giữa các dấu, `add` lại rồi tiếp tục.",
        "A branch is just a pointer to a commit, so it's cheap. On a conflict, fix the text between the markers, `add` the file and continue.",
        [[`git switch -c fix-cart
git fetch origin
git rebase origin/main
git push -u origin fix-cart`, "", "sh"],
        [`<<<<<<< HEAD
const tax = 0.1;
=======
const tax = config.tax;
>>>>>>> fix-cart`, ""]]],
      ["Sửa sai", "Undoing things",
        "`restore` bỏ thay đổi trong file, `revert` tạo commit đảo ngược và an toàn cho nhánh chung, `reset` dời nhánh nên chỉ dùng với commit chưa push. Lỡ mất commit thì tìm trong `reflog`.",
        "`restore` discards file changes, `revert` adds a reversing commit and is safe on shared branches, and `reset` moves the branch, so use it only on unpushed commits. `reflog` finds lost commits.",
        [[`git restore src/cart.js
git restore --staged .env
git commit --amend --no-edit
git revert a1b2c3d
git reset --soft HEAD~1
git reflog`, "", "sh"]]]
    ]],
    ["Làm việc với lịch sử", "Working with history", [
      ["Rebase tương tác", "Interactive rebase",
        "Gộp và sắp xếp commit trước khi mở pull request. Không rebase nhánh mà người khác đang dùng. Khi push lại thì dùng `--force-with-lease` để không đè lên commit của người khác.",
        "Squash and reorder commits before opening a pull request. Don't rebase branches others are using. Push with `--force-with-lease` so you don't overwrite someone's commits.",
        [[`git rebase -i origin/main
git push --force-with-lease`, "", "sh"],
        [`pick   a1b2c3d Add discount field
fixup  d4e5f6a typo
reword 0a1b2c3 wip`, "", "text"]]],
      ["Tìm commit gây lỗi", "Finding a bad commit",
        "`bisect` tìm nhị phân giữa bản tốt và bản lỗi. `log -S` tìm commit thêm hoặc xóa một đoạn chữ.",
        "`bisect` does a binary search between a good and a bad version. `log -S` finds commits that added or removed a string.",
        [[`git bisect start HEAD v1.2.0
git bisect run npm test
git bisect reset
git log -S "calculateTax" --oneline
git blame -L 10,20 src/cart.js`, "", "sh"]]],
      ["Stash, worktree, .gitignore", "Stash, worktrees, .gitignore",
        "Worktree mở nhánh thứ hai ở thư mục khác, tiện hơn stash khi cần sửa gấp. `.gitignore` không có tác dụng với file đã được theo dõi. Khóa bí mật đã lỡ push thì phải thu hồi, xóa khỏi lịch sử là chưa đủ.",
        "A worktree checks out a second branch in another folder, handier than stash for urgent fixes. `.gitignore` doesn't affect files already tracked. Revoke any secret you pushed: removing it from history isn't enough.",
        [[`git worktree add ../shop-hotfix main
git stash push -m "half done" && git stash pop
git rm --cached .env`, "", "sh"]]],
      ["Git LFS cho file nặng", "Git LFS for large files",
        "Git giữ mọi phiên bản của mọi file, nên ảnh, model 3D hay video sửa vài lần là repo phình to. Git LFS là phần mở rộng của Git: repo chỉ giữ một file con trỏ nhỏ, file thật nằm ở kho riêng. Bật trước khi commit file nặng, vì file đã nằm trong lịch sử thì không tự chuyển sang.",
        "Git keeps every version of every file, so images, 3D models or videos bloat the repo after a few edits. Git LFS is a Git extension: the repo holds a small pointer file and the real file lives in separate storage. Turn it on before committing large files, since files already in history don't move over by themselves.",
        [[`git lfs install                    # once per machine
git lfs track "*.fbx" "*.psd"      # writes the rules to .gitattributes
git add .gitattributes model.fbx
git commit -m "Add model"
git lfs ls-files                   # lists files stored in LFS`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Xem AI đã sửa gì", "Seeing what AI changed",
        "Commit trước khi giao việc, thì `git diff` chính là toàn bộ những gì AI đã làm. Đọc danh sách file trước: file nào không liên quan tới yêu cầu là phải hỏi. Sau đó xem kỹ phần bị xóa.",
        "Commit before handing over, and `git diff` is exactly what AI did. Read the file list first and question anything unrelated to the request. Then look closely at what was deleted.",
        [[`git commit -am "Before AI changes"
git diff --stat
git diff --diff-filter=D --name-only      # deleted files
git diff -- '*test*'                      # were tests weakened?
git restore src/unrelated.js              # drop one file's changes`, "", "sh"]]],
      ["Lệnh cần dừng lại đọc", "Commands to stop at",
        "Những lệnh này xóa thứ chưa commit và `reflog` không cứu được. Có bản an toàn hơn cho từng lệnh.",
        "These commands delete uncommitted work, and `reflog` can't bring it back. Each has a safer version.",
        [[`git reset --hard       ->  git stash push -u
git clean -fdx         ->  git clean -ndx   (only lists)
git checkout .         ->  git diff, then git restore FILE
git push --force       ->  git push --force-with-lease`, "", "text"]]],
      ["Lỡ commit khóa bí mật", "A secret in a commit",
        "Xóa ở commit sau không đủ, khóa vẫn còn trong lịch sử. Việc đầu tiên là thu hồi khóa ở nơi cấp, rồi mới dọn Git. Tìm trước khi push.",
        "Deleting it in a later commit isn't enough: the key stays in history. First revoke it where it was issued, then clean up Git. Search before you push.",
        [[`git diff --cached | grep -nEi "(api|secret|token|password).{0,20}[=:]"
git log --all -p -S "sk-" --oneline | head
git ls-files | grep -E "\\.env|\\.pem|\\.key"`, "", "sh"]]]
    ]]
  ],
  "github": [
    ["Dùng GitHub", "Using GitHub", [
      ["Pull request", "Pull requests",
        "Pull request nhỏ được review nhanh và kỹ hơn. Ghi rõ vì sao thay đổi và cách kiểm tra. `Closes #12` tự đóng issue khi merge.",
        "Small pull requests get faster, better reviews. Say why the change is needed and how to test it. `Closes #12` closes the issue on merge.",
        [[`gh pr create --fill --draft
gh pr checks --watch
gh pr checkout 42
gh pr merge --squash --delete-branch`, "", "sh"]]],
      ["Bảo vệ nhánh", "Protecting branches",
        "Ruleset bắt buộc pull request, review và CI xanh trước khi vào `main`. `CODEOWNERS` tự gán người review theo thư mục.",
        "Rulesets require pull requests, reviews and green CI before `main`. `CODEOWNERS` assigns reviewers by folder.",
        [[`# .github/CODEOWNERS
*            @org/web
/infra/      @org/platform
/docs/       @org/writers`, ""]]],
      ["Dòng lệnh và API", "CLI and API",
        "`gh api` gọi thẳng API với tài khoản đã đăng nhập. Release kèm file build tạo được bằng một lệnh.",
        "`gh api` calls the API with your login. One command creates a release with build files.",
        [[`gh issue list --label bug --state open
gh api repos/{owner}/{repo}/actions/runs --jq '.workflow_runs[0].conclusion'
gh release create v1.2.0 dist/*.zip --generate-notes
gh secret set DEPLOY_KEY < key.txt`, "", "sh"]]]
    ]]
  ],
  "gitlab": [
    ["Dùng GitLab", "Using GitLab", [
      ["Pipeline", "Pipelines",
        "Mọi thứ khai trong `.gitlab-ci.yml`. Job cùng stage chạy song song, `needs` cho job chạy sớm mà không chờ cả stage.",
        "Everything goes in `.gitlab-ci.yml`. Jobs in a stage run in parallel, and `needs` lets a job start without waiting for the whole stage.",
        [[`stages: [test, build, deploy]

test:
  stage: test
  image: node:22
  cache:
    key: { files: [package-lock.json] }
    paths: [.npm/]
  script:
    - npm ci --cache .npm
    - npm test

deploy:
  stage: deploy
  script: ./deploy.sh
  environment: { name: production, url: https://shop.example.com }
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual`, ""]]],
      ["Merge request", "Merge requests",
        "Tạo merge request ngay khi push. Thêm `workflow` để không bị chạy hai pipeline cho cùng một commit.",
        "Create a merge request right from the push. Add `workflow` so one commit doesn't run two pipelines.",
        [[`git push -o merge_request.create -o merge_request.target=main
glab mr checkout 42
glab ci lint`, "", "sh"],
        [`workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH && $CI_OPEN_MERGE_REQUESTS
      when: never
    - if: $CI_COMMIT_BRANCH`, ""]]],
      ["Registry và tự host", "Registry and self-hosting",
        "Mỗi dự án có sẵn container registry. Bản tự host cần nhiều RAM và phải sao lưu cả file cấu hình bí mật, thiếu file đó thì không giải mã được biến CI.",
        "Each project includes a container registry. Self-hosting needs plenty of RAM and a backup of the secrets file too: without it CI variables can't be decrypted.",
        [[`build:
  image: docker:28
  services: [docker:28-dind]
  script:
    - echo "$CI_REGISTRY_PASSWORD" | docker login -u "$CI_REGISTRY_USER" --password-stdin "$CI_REGISTRY"
    - docker build -t "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA" .
    - docker push "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA"`, ""]]]
    ]]
  ],
  "bitbucket": [
    ["Dùng Bitbucket", "Using Bitbucket", [
      ["Pipelines", "Pipelines",
        "Mỗi step chạy trong một container riêng, truyền file cho nhau bằng `artifacts`.",
        "Each step runs in its own container and passes files along through `artifacts`.",
        [[`image: node:22

pipelines:
  pull-requests:
    '**':
      - step:
          name: Test
          caches: [node]
          script: [npm ci, npm test]
  branches:
    main:
      - step:
          name: Build
          script: [npm ci, npm run build]
          artifacts: [dist/**]
      - step:
          name: Deploy
          deployment: production
          trigger: manual
          script: [./deploy.sh]`, ""]]],
      ["Nối với Jira", "Connecting to Jira",
        "Ghi mã issue vào tên nhánh, commit hoặc tiêu đề pull request, Jira tự hiện trạng thái. Smart Commit ghi được cả thời gian và chuyển trạng thái.",
        "Put the issue key in the branch name, commit or pull request title and Jira shows the status. Smart Commits can also log time and move the issue.",
        [[`git switch -c SHOP-42-fix-cart
git commit -m "SHOP-42 #time 1h #comment Fix rounding"`, "", "sh"]]]
    ]]
  ],
  "gitbucket": [
    ["Dùng GitBucket", "Using GitBucket", [
      ["Chạy server", "Running the server",
        "GitBucket là một file WAR, chỉ cần Java. Tài khoản đầu tiên là `root`, mật khẩu `root`, đổi ngay sau khi đăng nhập. Dữ liệu nằm trong một thư mục nên sao lưu cả thư mục đó.",
        "GitBucket is one WAR file and needs only Java. The first account is `root` with password `root`: change it right after signing in. Data sits in one folder, so back up that folder.",
        [[`java -jar gitbucket.war --port=8080 --gitbucket.home=/srv/gitbucket
docker run -d -p 8080:8080 -v gitbucket:/gitbucket gitbucket/gitbucket`, "", "sh"]]],
      ["API và CI", "API and CI",
        "API đi theo dạng của GitHub với đường dẫn `/api/v3`, nên nhiều công cụ dùng lại được. GitBucket không có CI sẵn, thường nối webhook sang Jenkins.",
        "The API follows GitHub's at `/api/v3`, so many tools work with it. There's no built-in CI, so a webhook to Jenkins is the usual setup.",
        [[`curl -H "Authorization: token $TOKEN" http://git.internal:8080/api/v3/repos/an/shop
git clone http://git.internal:8080/git/an/shop.git`, "", "sh"]]]
    ]]
  ],
  "docker": [
    ["Image và container", "Images and containers", [
      ["Chạy container", "Running containers",
        "Image là bản mẫu chỉ đọc, container là tiến trình chạy từ image. `-p 127.0.0.1:...` chỉ mở cổng cho máy mình, còn `-p 5432:5432` mở ra mọi địa chỉ mạng.",
        "An image is a read-only template and a container is a process started from it. `-p 127.0.0.1:...` exposes a port only locally, while `-p 5432:5432` opens it on every interface.",
        [[`docker run -d --name db -p 127.0.0.1:5432:5432 -e POSTGRES_PASSWORD=dev -v pgdata:/var/lib/postgresql postgres:18
docker logs -f db
docker exec -it db psql -U postgres
docker stop db && docker rm db`, "", "sh"]]],
      ["Dockerfile", "Dockerfile",
        "Mỗi lệnh tạo một layer được cache. Chép file dependency trước rồi mới chép code, sửa code sẽ không phải cài lại. Multi-stage giữ image cuối nhỏ, và chạy bằng user thường thay vì root.",
        "Each instruction is a cached layer. Copy dependency files before the code so code edits don't trigger a reinstall. Multi-stage builds keep the final image small, and run as a normal user instead of root.",
        [[`FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`, ""]]],
      ["Volume và .dockerignore", "Volumes and .dockerignore",
        "Dữ liệu trong container mất khi xóa container, nên để ở volume. `.dockerignore` giữ `node_modules` và khóa bí mật ngoài image.",
        "Data inside a container goes away with it, so keep it in a volume. `.dockerignore` keeps `node_modules` and secrets out of the image.",
        [[`node_modules
dist
.git
.env*`, ""],
        [`docker volume ls
docker system df
docker image prune`, "", "sh"]]]
    ]],
    ["Compose và production", "Compose and production", [
      ["Docker Compose", "Docker Compose",
        "Các service gọi nhau bằng tên, ở đây `api` nối tới host `db`. `depends_on` kèm `service_healthy` chờ tới khi database sẵn sàng thật.",
        "Services reach each other by name: here `api` connects to host `db`. `depends_on` with `service_healthy` waits until the database is really ready.",
        [[`services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://postgres:dev@db:5432/postgres
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:18
    environment: { POSTGRES_PASSWORD: dev }
    volumes: ["pgdata:/var/lib/postgresql"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
volumes:
  pgdata:`, ""],
        [`docker compose up -d --build
docker compose logs -f api
docker compose down`, "", "sh"]]],
      ["Dừng đúng cách và bí mật khi build", "Clean shutdown and build secrets",
        "Dùng `CMD` dạng mảng để app nhận được SIGTERM. Không truyền token qua `ARG` vì nó nằm lại trong lịch sử image, dùng secret mount.",
        "Use the array form of `CMD` so the app receives SIGTERM. Don't pass tokens through `ARG`, since they stay in the image history; use a secret mount.",
        [[`RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`, ""],
        [`docker build --secret id=npmrc,src=$HOME/.npmrc -t shop:1.2.0 .
docker run --init --memory 512m --read-only --tmpfs /tmp shop:1.2.0`, "", "sh"]]],
      ["Build nhiều kiến trúc", "Multi-platform builds",
        "Máy Mac chip ARM build ra image ARM, server x86 không chạy được. Chỉ rõ platform và gắn tag theo phiên bản, đừng chỉ dựa vào `latest`.",
        "An ARM Mac builds ARM images that x86 servers can't run. State the platform and tag by version rather than relying on `latest`.",
        [[`docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/an/shop:1.2.0 --push .
docker scout cves shop:1.2.0`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đọc một file Compose", "Reading a Compose file",
        "Với mỗi service, trả lời bốn câu: image nào, cổng mở cho ai, dữ liệu lưu ở đâu, mật khẩu từ đâu tới. File dưới đây có ba vấn đề: database mở ra Internet, dữ liệu mất khi xóa container, và mật khẩu nằm trong Git.",
        "For each service answer four questions: which image, who can reach the port, where data lives and where passwords come from. The file below has three problems: the database is open to the Internet, data disappears with the container and the password sits in Git.",
        [[`services:
  db:
    image: postgres:latest          # which version tomorrow?
    ports: ["5432:5432"]            # open on every interface
    environment:
      POSTGRES_PASSWORD: admin123   # committed to Git
    # no volume: data is lost with the container`, ""],
        [`services:
  db:
    image: postgres:18
    ports: ["127.0.0.1:5432:5432"]
    env_file: .env                  # listed in .gitignore
    volumes: ["pgdata:/var/lib/postgresql"]
volumes:
  pgdata:`, ""]]],
      ["Lệnh xóa dữ liệu", "Commands that delete data",
        "AI hay đề nghị `down -v` hoặc `system prune` để \"làm sạch rồi thử lại\". Chữ `-v` xóa volume, tức là xóa cả database. Xem danh sách trước khi đồng ý.",
        "AI often suggests `down -v` or `system prune` to \"clean up and retry\". The `-v` deletes volumes, which means the database. Look at the list before agreeing.",
        [[`docker compose down           # containers only, data stays
docker compose down -v        # deletes the volumes too
docker volume ls
docker run --rm -v shop_pgdata:/data -v .:/out alpine tar czf /out/pgdata.tgz /data`, "", "sh"]]],
      ["Container không chạy", "When a container won't start",
        "Trước khi sửa Dockerfile theo cảm tính, lấy đủ thông tin: mã thoát và log. 137 là hết bộ nhớ hoặc bị kill, 127 là không thấy lệnh, 126 là không có quyền chạy.",
        "Before editing the Dockerfile by guesswork, collect the facts: the exit code and the logs. 137 means out of memory or killed, 127 command not found, and 126 not executable.",
        [[`docker ps -a --format "{{.Names}} {{.Status}}"
docker logs --tail 50 api
docker inspect api --format "{{.State.ExitCode}} {{.State.OOMKilled}}"
docker run --rm -it --entrypoint sh shop`, "", "sh"]]]
    ]]
  ],
  "podman": [
    ["Dùng Podman", "Using Podman", [
      ["Thay cho Docker", "In place of Docker",
        "Lệnh gần như giống hệt Docker nhưng không có daemon và chạy bằng user thường. Nên ghi đủ tên registry của image.",
        "Commands match Docker's almost exactly, with no daemon and no root. Write the full registry name of images.",
        [[`podman run -d --name web -p 8080:80 docker.io/library/nginx
podman ps
podman build -t shop .
podman machine init && podman machine start    # macOS, Windows`, "", "sh"]]],
      ["Rootless", "Rootless",
        "Root trong container được ánh xạ thành user thường ở máy chủ. Cổng dưới 1024 cần quyền. Trên máy có SELinux, thêm `:Z` khi mount để container đọc được.",
        "Root inside the container maps to a normal user on the host. Ports below 1024 need extra permission. On SELinux hosts add `:Z` to mounts so the container can read them.",
        [[`podman run --rm -v ./data:/data:Z alpine ls -l /data
podman unshare cat /proc/self/uid_map`, "", "sh"]]],
      ["Quadlet", "Quadlet",
        "Quadlet biến file `.container` thành service systemd, container tự chạy lại sau khi khởi động máy.",
        "Quadlet turns a `.container` file into a systemd service, so the container comes back after a reboot.",
        [[`# ~/.config/containers/systemd/web.container
[Container]
Image=docker.io/library/nginx:1.29
PublishPort=8080:80
[Service]
Restart=always
[Install]
WantedBy=default.target`, ""],
        [`systemctl --user daemon-reload
systemctl --user start web
loginctl enable-linger $USER`, "", "sh"]]]
    ]]
  ],
  "kiri": [
    ["Dùng Kiri", "Using Kiri", [
      ["Chạy container đầu tiên", "The first container",
        "Kiri dùng lại Docker CLI qua một context riêng. Lệnh `kiri run`, `kiri ps` luôn gọi vào Kiri, còn `docker` theo context đang chọn.",
        "Kiri reuses the Docker CLI through its own context. `kiri run` and `kiri ps` always target Kiri, while `docker` follows the current context.",
        [[`brew install --cask libracoder/kiri/kiri      # macOS
kiri run --rm hello-world
docker context use kiri
docker compose up -d`, "", "sh"]]],
      ["Kubernetes và chia sẻ cổng", "Kubernetes and sharing a port",
        "`kiri k8s start` dựng cluster k3s một node. `kiri share` tạo địa chỉ HTTPS công khai, nên đặt mật khẩu và tắt khi dùng xong.",
        "`kiri k8s start` brings up a single-node k3s cluster. `kiri share` creates a public HTTPS address, so set a password and stop it when you're done.",
        [[`kiri k8s start
kubectl --context kiri get nodes
kiri share 3000 --auth an:choose-a-password`, "", "sh"]]],
      ["Khi có lỗi, quay lại Docker", "Troubleshooting and going back",
        "Kiri còn ở bản 0.x, nên giữ sẵn đường quay về. Đổi context là đủ, image và volume của hai bên tách riêng.",
        "Kiri is still at 0.x, so keep a way back. Switching the context is enough; images and volumes are separate on each side.",
        [[`kiri doctor
docker context ls
docker context use desktop-linux`, "", "sh"]]]
    ]]
  ],
  "orbstack": [
    ["Dùng OrbStack", "Using OrbStack", [
      ["Thay Docker Desktop", "Replacing Docker Desktop",
        "Cài xong là lệnh `docker` chạy với OrbStack. Mỗi container có tên miền dạng `tên.orb.local`, không cần mở cổng.",
        "After installing, the `docker` command uses OrbStack. Each container gets a domain such as `web.orb.local` with no published port.",
        [[`brew install orbstack
docker run -d --name web nginx
curl http://web.orb.local
docker context use orbstack`, "", "sh"]]],
      ["Máy Linux", "Linux machines",
        "Tạo máy Linux trong vài giây để thử lệnh hoặc service. Thư mục home của Mac được mount sẵn.",
        "Create a Linux machine in seconds to try commands or services. Your Mac home folder is mounted in it.",
        [[`orb create ubuntu dev
orb -m dev
ssh dev@orb
orb delete dev`, "", "sh"]]]
    ]]
  ],
  "kubernetes": [
    ["Dùng Kubernetes", "Using Kubernetes", [
      ["Deployment", "Deployments",
        "Bạn khai trạng thái mong muốn, Kubernetes đưa cluster về đúng trạng thái đó. `requests` dùng để xếp chỗ, vượt `limits` bộ nhớ thì container bị tắt. Readiness quyết định khi nào pod nhận traffic.",
        "You declare the desired state and Kubernetes moves the cluster there. `requests` drive scheduling, and exceeding a memory `limit` kills the container. Readiness decides when a pod gets traffic.",
        [[`apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 3
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: ghcr.io/an/shop:1.2.0
          ports: [{ containerPort: 3000 }]
          envFrom: [{ secretRef: { name: api-env } }]
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
          readinessProbe: { httpGet: { path: /health, port: 3000 } }`, ""]]],
      ["Service và truy cập từ ngoài", "Services and outside access",
        "Pod đổi IP liên tục, Service cho địa chỉ cố định theo label. Ingress hoặc Gateway API đưa HTTP từ ngoài vào, và cần cài controller mới chạy.",
        "Pod IPs keep changing, so a Service gives a stable address by label. Ingress or the Gateway API brings HTTP in from outside, and needs a controller installed.",
        [[`apiVersion: v1
kind: Service
metadata: { name: api }
spec:
  selector: { app: api }
  ports: [{ port: 80, targetPort: 3000 }]
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: api }
spec:
  parentRefs: [{ name: public }]
  hostnames: [shop.example.com]
  rules: [{ backendRefs: [{ name: api, port: 80 }] }]`, ""]]],
      ["Triển khai và quay lại", "Rolling out and back",
        "Luôn xem trước bằng `diff`. Rollout thay pod dần dần, lỗi thì quay về bản trước.",
        "Preview with `diff` first. A rollout replaces pods gradually, and you can undo it if something breaks.",
        [[`kubectl diff -f k8s/
kubectl apply -f k8s/
kubectl rollout status deployment/api
kubectl rollout undo deployment/api
kubectl scale deployment/api --replicas=5`, "", "sh"]]],
      ["Tìm lỗi", "Debugging",
        "Bắt đầu với `describe`, phần Events thường nói rõ lý do. `CrashLoopBackOff` thì xem log của lần chạy trước. Secret chỉ mã hóa base64, không phải mã hóa bảo mật.",
        "Start with `describe`: its Events usually give the reason. For `CrashLoopBackOff` read the previous run's logs. Secrets are only base64-encoded, which isn't encryption.",
        [[`kubectl get pods -l app=api
kubectl describe pod api-7d9f-x2x
kubectl logs api-7d9f-x2x --previous
kubectl exec -it deploy/api -- sh
kubectl port-forward svc/api 8080:80
kubectl get events --sort-by=.lastTimestamp`, "", "sh"]]]
    ]]
  ],
  "github-actions": [
    ["Dùng GitHub Actions", "Using GitHub Actions", [
      ["Workflow CI", "A CI workflow",
        "File trong `.github/workflows` chạy khi có sự kiện. `matrix` thử nhiều phiên bản cùng lúc. Luôn khai `permissions` ở mức thấp nhất.",
        "Files in `.github/workflows` run on events. `matrix` tests several versions at once. Always set the lowest `permissions` you need.",
        [[`name: CI
on:
  push: { branches: [main] }
  pull_request:
permissions:
  contents: read
concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: true
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    strategy:
      matrix: { node: [22, 24] }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: "\${{ matrix.node }}", cache: npm }
      - run: npm ci
      - run: npm test`, ""]]],
      ["Build và đẩy image", "Building and pushing an image",
        "`GITHUB_TOKEN` có sẵn, chỉ cần cấp thêm `packages: write`. Cache của buildx giúp lần sau nhanh hơn.",
        "`GITHUB_TOKEN` already exists; just grant `packages: write`. The buildx cache speeds up later runs.",
        [[`jobs:
  image:
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write }
    steps:
      - uses: actions/checkout@v7
      - uses: docker/setup-buildx-action@v4
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v7
        with:
          push: true
          tags: ghcr.io/\${{ github.repository }}:\${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max`, ""]]],
      ["An toàn", "Security",
        "Không chèn thẳng tiêu đề issue hay tên nhánh vào `run`, người ngoài có thể chèn lệnh, hãy đi qua `env`. Ghim action của bên thứ ba bằng SHA của commit. Lên cloud thì dùng OIDC thay cho khóa dài hạn.",
        "Never insert issue titles or branch names straight into `run`, since outsiders can inject commands; go through `env`. Pin third-party actions to a commit SHA. Use OIDC for cloud access instead of long-lived keys.",
        [[`steps:
  - env:
      TITLE: \${{ github.event.issue.title }}
    run: echo "$TITLE"`, ""],
        [`gh run list --limit 5
gh run view --log-failed
gh workflow run deploy.yml -f env=staging`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["CI xanh giả", "A fake green build",
        "`continue-on-error` và `|| true` khiến bước hỏng vẫn tính là qua. Khi AI \"sửa CI\", xem nó sửa code hay chỉ tắt kiểm tra.",
        "`continue-on-error` and `|| true` turn a failed step into a pass. When AI \"fixes CI\", check whether it fixed the code or switched the check off.",
        [[`- run: npm test || true              # always green
- run: npm test
  continue-on-error: true            # also green
- run: npm test                      # red when a test fails`, ""]]],
      ["Quyền và pull request từ fork", "Permissions and forked pull requests",
        "`pull_request_target` chạy với secret của bạn. Kết hợp với checkout code của người gửi thì người lạ chạy được mã và lấy được secret. Dùng `pull_request` cho việc test.",
        "`pull_request_target` runs with your secrets. Combined with checking out the contributor's code, a stranger can run code and take them. Use `pull_request` for tests.",
        [[`on: pull_request_target              # danger with the next step
jobs:
  test:
    steps:
      - uses: actions/checkout@v7
        with: { ref: "\${{ github.event.pull_request.head.sha }}" }
      - run: npm ci && npm test      # runs the stranger's code`, ""]]],
      ["Một workflow cần có gì", "What a workflow should have",
        "Đọc từ trên xuống theo danh sách này. Thiếu `timeout-minutes` thì job treo có thể chạy tới 6 tiếng.",
        "Read from the top with this list. Without `timeout-minutes`, a hung job can run for 6 hours.",
        [[`on              does it run when it should, and only then?
permissions     contents: read unless it must write
concurrency     old runs cancelled on a new push
timeout-minutes set on every job
uses            third-party actions pinned to a commit
secrets         only in the steps that need them`, "", "text"]]]
    ]]
  ],
  "jenkins": [
    ["Dùng Jenkins", "Using Jenkins", [
      ["Jenkinsfile", "Jenkinsfile",
        "Pipeline nằm trong repo cùng với code. Mỗi stage chạy được trên agent riêng, ví dụ một container.",
        "The pipeline lives in the repo with the code. Each stage can run on its own agent, such as a container.",
        [[`pipeline {
  agent { docker { image 'node:22' } }
  options { timeout(time: 20, unit: 'MINUTES'); disableConcurrentBuilds() }
  stages {
    stage('Test') {
      steps { sh 'npm ci && npm test' }
    }
    stage('Deploy') {
      when { branch 'main' }
      steps { sh './deploy.sh' }
    }
  }
  post {
    always { junit 'reports/*.xml' }
    failure { echo 'Build failed' }
  }
}`, ""]]],
      ["Credential", "Credentials",
        "Lưu khóa trong Credentials và lấy ra bằng `withCredentials`, log sẽ tự che. Dùng nháy đơn để shell thay biến, nháy kép sẽ làm Groovy chèn khóa vào lệnh.",
        "Store keys in Credentials and read them with `withCredentials`, which masks logs. Use single quotes so the shell expands the variable; double quotes make Groovy put the secret in the command.",
        [[`withCredentials([string(credentialsId: 'deploy-token', variable: 'TOKEN')]) {
  sh 'curl --fail -H "Authorization: Bearer $TOKEN" https://deploy.example.com'
}`, ""]]],
      ["Vận hành", "Operations",
        "Controller chỉ điều phối, build chạy trên agent. Cập nhật Jenkins và plugin đều đặn vì lỗ hổng xuất hiện thường xuyên. Sao lưu `JENKINS_HOME`.",
        "Let the controller coordinate and run builds on agents. Update Jenkins and its plugins regularly, since vulnerabilities appear often. Back up `JENKINS_HOME`.",
        [[`docker run -d -p 127.0.0.1:8080:8080 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts`, "", "sh"]]]
    ]]
  ],
  "terraform": [
    ["Dùng Terraform", "Using Terraform", [
      ["Resource và plan", "Resources and plans",
        "Khai báo hạ tầng cần có, `plan` cho xem sẽ thêm, sửa, xóa gì. Đọc kỹ dòng `must be replaced` vì nó nghĩa là xóa rồi tạo lại.",
        "Declare the infrastructure you want and `plan` shows what will be added, changed or destroyed. Watch for `must be replaced`: it means delete and recreate.",
        [[`terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
}
provider "aws" { region = "ap-southeast-1" }

variable "env" { type = string }

resource "aws_s3_bucket" "assets" {
  bucket = "shop-assets-\${var.env}"
  lifecycle { prevent_destroy = true }
}
output "bucket" { value = aws_s3_bucket.assets.id }`, ""],
        [`terraform init
terraform fmt && terraform validate
terraform plan -var env=dev -out=tf.plan
terraform apply tf.plan`, "", "sh"]]],
      ["State", "State",
        "State ghi lại tài nguyên thật đang được quản lý, có thể chứa mật khẩu, nên không commit. Để ở backend chung có khóa để hai người không apply cùng lúc.",
        "State records the real resources being managed and may contain passwords, so never commit it. Keep it in a shared backend with locking so two people can't apply at once.",
        [[`terraform {
  backend "s3" {
    bucket       = "shop-tfstate"
    key          = "prod/terraform.tfstate"
    region       = "ap-southeast-1"
    encrypt      = true
    use_lockfile = true
  }
}`, ""]]],
      ["Module, for_each, import", "Modules, for_each, import",
        "`for_each` tạo nhiều tài nguyên theo khóa, thêm bớt không làm lệch phần còn lại như `count`. Khối `import` đưa tài nguyên tạo tay vào quản lý.",
        "`for_each` creates resources by key, so adding or removing one doesn't shift the rest as `count` does. An `import` block brings hand-made resources under management.",
        [[`module "bucket" {
  source   = "./modules/bucket"
  for_each = toset(["images", "backups"])
  name     = "shop-\${each.key}"
}
import {
  to = aws_s3_bucket.legacy
  id = "shop-legacy"
}`, ""]]]
    ]]
  ],
  "ansible": [
    ["Dùng Ansible", "Using Ansible", [
      ["Inventory và playbook", "Inventory and playbooks",
        "Ansible nối vào server qua SSH, không cần cài agent. Task mô tả trạng thái, chạy lại nhiều lần vẫn ra cùng kết quả.",
        "Ansible connects over SSH with no agent. Tasks describe a state, so running them again gives the same result.",
        [[`# inventory.ini
[web]
203.0.113.10
203.0.113.11
[web:vars]
ansible_user=deploy`, ""],
        [`- hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.apt: { name: nginx, state: present, update_cache: true }
    - name: Copy the site config
      ansible.builtin.template: { src: site.conf.j2, dest: /etc/nginx/conf.d/site.conf }
      notify: Reload nginx
  handlers:
    - name: Reload nginx
      ansible.builtin.service: { name: nginx, state: reloaded }`, ""]]],
      ["Chạy an toàn", "Running safely",
        "`--check --diff` cho xem trước thay đổi. `--limit` chạy thử một máy trước. Handler chỉ chạy khi task có thay đổi.",
        "`--check --diff` previews changes. `--limit` tries one machine first. Handlers run only when a task changed something.",
        [[`ansible -i inventory.ini web -m ping
ansible-playbook -i inventory.ini site.yml --check --diff
ansible-playbook -i inventory.ini site.yml --limit 203.0.113.10`, "", "sh"]]],
      ["Role và Vault", "Roles and Vault",
        "Role gom task, template, biến để dùng lại. Vault mã hóa file biến bí mật để commit được.",
        "A role bundles tasks, templates and variables for reuse. Vault encrypts secret variable files so they can be committed.",
        [[`ansible-galaxy role init roles/app
ansible-vault create group_vars/web/vault.yml
ansible-playbook site.yml --ask-vault-pass`, "", "sh"]]]
    ]]
  ],
  "github-pages": [
    ["Dùng GitHub Pages", "Using GitHub Pages", [
      ["Xuất bản từ nhánh", "Publishing from a branch",
        "Web tĩnh không cần build thì chọn nhánh `main` là xong. Trang dự án nằm ở `user.github.io/repo/`, nên link phải là tương đối. Thêm file `.nojekyll` nếu có thư mục bắt đầu bằng dấu gạch dưới.",
        "For a static site with no build, choose the `main` branch. Project sites live at `user.github.io/repo/`, so links must be relative. Add `.nojekyll` if folders start with an underscore.",
        [[`touch .nojekyll
gh api -X POST repos/{owner}/{repo}/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/{owner}/{repo}/pages --jq '.status, .html_url'`, "", "sh"]]],
      ["Build bằng Actions", "Building with Actions",
        "Dự án cần build thì đổi nguồn sang GitHub Actions. App một trang nên có `404.html` giống `index.html` để tải lại không lỗi.",
        "If the project needs a build, switch the source to GitHub Actions. Single-page apps should copy `index.html` to `404.html` so reloads work.",
        [[`permissions: { contents: read, pages: write, id-token: write }
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm run build && cp dist/index.html dist/404.html
      - uses: actions/upload-pages-artifact@v5
        with: { path: dist }
      - uses: actions/deploy-pages@v5`, ""]]],
      ["Tên miền riêng", "Custom domains",
        "Tên miền phụ dùng bản ghi CNAME trỏ tới `user.github.io`. Xác minh tên miền trong cài đặt tài khoản để người khác không chiếm được, rồi bật Enforce HTTPS.",
        "A subdomain uses a CNAME record pointing at `user.github.io`. Verify the domain in your account settings so nobody else can claim it, then turn on Enforce HTTPS.",
        [[`docs.example.com.   CNAME   an.github.io.`, "", "text"]]]
    ]]
  ],
  "vercel": [
    ["Dùng Vercel", "Using Vercel", [
      ["Deploy", "Deploying",
        "Nối repo là mỗi nhánh có một bản xem trước, `main` lên production. Quay lại bản cũ là đổi con trỏ nên gần như tức thì.",
        "Connect a repo and every branch gets a preview while `main` goes to production. Rolling back only moves a pointer, so it's nearly instant.",
        [[`npm install -g vercel
vercel link
vercel env pull .env.local
vercel --prod
vercel rollback`, "", "sh"]]],
      ["Function và cấu hình", "Functions and configuration",
        "File trong `api/` là endpoint. Function không giữ state giữa các lần gọi, nên database cần connection pooling. Đặt region gần database.",
        "Files in `api/` are endpoints. Functions keep no state between calls, so databases need connection pooling. Place the region near the database.",
        [[`// api/hello.js
export function GET(request) {
  const name = new URL(request.url).searchParams.get("name") ?? "world";
  return Response.json({ hello: name });
}`, ""],
        [`{
  "regions": ["sin1"],
  "redirects": [{ "source": "/blog", "destination": "/posts", "permanent": true }],
  "crons": [{ "path": "/api/cleanup", "schedule": "0 3 * * *" }]
}`, ""]]],
      ["Chi phí", "Cost",
        "Gói Hobby chỉ cho dùng cá nhân, không thương mại. Đặt giới hạn chi tiêu trong Spend Management, nhất là khi dùng nhiều băng thông và tối ưu ảnh.",
        "The Hobby plan is for personal, non-commercial use. Set a limit in Spend Management, especially with heavy bandwidth or image optimisation.",
        []]
    ]]
  ],
  "netlify": [
    ["Dùng Netlify", "Using Netlify", [
      ["Cấu hình và redirect", "Configuration and redirects",
        "Khai trong `netlify.toml`. App một trang cần rule cuối cùng trả về `index.html` với mã 200.",
        "Configure in `netlify.toml`. Single-page apps need a final rule returning `index.html` with status 200.",
        [[`[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://api.example.com/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`, ""]]],
      ["Function và form", "Functions and forms",
        "Form HTML thêm `data-netlify` là có chỗ nhận, không cần backend. Function đặt trong `netlify/functions`.",
        "Add `data-netlify` to an HTML form and submissions are collected with no backend. Functions go in `netlify/functions`.",
        [[`<form name="contact" method="POST" data-netlify="true">
  <input name="email" type="email" required>
  <button>Send</button>
</form>`, ""],
        [`// netlify/functions/hello.mjs
export default async (req) => Response.json({ method: req.method });
export const config = { path: "/api/hello" };`, ""]]],
      ["Deploy thử", "Draft deploys",
        "`netlify dev` chạy cả redirect và function trên máy. Deploy không có `--prod` chỉ tạo link xem trước.",
        "`netlify dev` runs redirects and functions locally. A deploy without `--prod` only creates a preview link.",
        [[`npx netlify dev
npx netlify deploy
npx netlify deploy --prod`, "", "sh"]]]
    ]]
  ],
  "cloudflare": [
    ["Dùng Cloudflare", "Using Cloudflare", [
      ["DNS và proxy", "DNS and the proxy",
        "Đám mây cam nghĩa là traffic đi qua Cloudflare, có CDN và chống DDoS. Chọn SSL ở chế độ Full (strict), vì Flexible để đoạn tới server không mã hóa và hay gây lặp redirect.",
        "An orange cloud means traffic passes through Cloudflare, with its CDN and DDoS protection. Set SSL to Full (strict): Flexible leaves the hop to your server unencrypted and often causes redirect loops.",
        [[`A      shop      203.0.113.10          proxied
CNAME  www       shop.example.com      proxied
MX     @         mail.example.com      DNS only`, "", "text"]]],
      ["Workers", "Workers",
        "Worker chạy ở nhiều điểm trên thế giới theo từng request, tính theo thời gian CPU. Dữ liệu nối qua binding: KV, D1, R2.",
        "A Worker runs per request in many locations and is billed by CPU time. Data comes through bindings: KV, D1, R2.",
        [[`export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/notes") {
      const { results } = await env.DB.prepare("SELECT id, body FROM notes LIMIT ?").bind(20).all();
      return Response.json(results);
    }
    return env.ASSETS.fetch(request);
  }
};`, ""],
        [`{
  "name": "notes",
  "main": "src/index.js",
  "compatibility_date": "2026-01-01",
  "assets": { "directory": "./public", "binding": "ASSETS" },
  "d1_databases": [{ "binding": "DB", "database_name": "notes", "database_id": "<id>" }]
}`, ""]]],
      ["Wrangler và Tunnel", "Wrangler and Tunnel",
        "Wrangler chạy thử và deploy Worker. Tunnel đưa server trong nhà ra Internet mà không mở cổng nào.",
        "Wrangler runs and deploys Workers. Tunnel publishes a home server without opening any port.",
        [[`npx wrangler dev
npx wrangler deploy
npx wrangler secret put API_KEY
npx wrangler tail
cloudflared tunnel --url http://localhost:3000`, "", "sh"]]]
    ]]
  ],
  "heroku": [
    ["Dùng Heroku", "Using Heroku", [
      ["Deploy bằng Git", "Deploying with Git",
        "Heroku nhận diện ngôn ngữ rồi tự build. `Procfile` khai lệnh chạy, app phải nghe ở cổng trong biến `PORT`.",
        "Heroku detects the language and builds the app. A `Procfile` declares the processes, and the app must listen on `PORT`.",
        [[`web: node server.js
worker: node worker.js
release: npx prisma migrate deploy`, ""],
        [`heroku create my-shop
git push heroku main
heroku logs --tail
heroku ps:scale web=1 worker=1`, "", "sh"]]],
      ["Cấu hình và add-on", "Config and add-ons",
        "Khóa để ở config vars. Đổi biến là app khởi động lại. Database thêm bằng add-on, địa chỉ nằm trong `DATABASE_URL` và có thể thay đổi, nên luôn đọc từ biến.",
        "Keep keys in config vars; changing one restarts the app. Add a database as an add-on. Its `DATABASE_URL` can change, so always read it from the environment.",
        [[`heroku addons:create heroku-postgresql:essential-0
heroku config:set API_KEY=change-me
heroku pg:psql
heroku rollback`, "", "sh"]]],
      ["Ổ đĩa tạm", "The ephemeral disk",
        "Dyno khởi động lại ít nhất mỗi ngày một lần và mất mọi file đã ghi. File người dùng tải lên phải để ở S3 hoặc dịch vụ tương đương.",
        "Dynos restart at least daily and lose any written files. Store user uploads in S3 or a similar service.",
        []]
    ]]
  ],
  "supabase": [
    ["Dùng Supabase", "Using Supabase", [
      ["Truy vấn từ client", "Querying from the client",
        "Supabase là PostgreSQL có API sinh sẵn. Khóa publishable được phép nằm trong web, còn secret key thì chỉ dùng ở server.",
        "Supabase is PostgreSQL with a generated API. The publishable key may appear in a web page; the secret key belongs only on a server.",
        [[`import { createClient } from "@supabase/supabase-js";
const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_KEY);

const { data, error } = await supabase.from("posts")
  .select("id, title, author:profiles(name)")
  .eq("published", true)
  .order("created_at", { ascending: false })
  .limit(20);
if (error) throw error;`, ""]]],
      ["Row Level Security", "Row Level Security",
        "Vì client gọi thẳng database, RLS là lớp bảo vệ chính. Bảng chưa bật RLS thì ai có khóa công khai cũng đọc được. Viết policy cho từng loại thao tác.",
        "Because clients query the database directly, RLS is the main protection. Without it, anyone with the public key can read a table. Write a policy for each operation.",
        [[`alter table posts enable row level security;

create policy "read published" on posts for select
  using (published or (select auth.uid()) = author_id);

create policy "insert own" on posts for insert to authenticated
  with check ((select auth.uid()) = author_id);`, ""]]],
      ["Auth, realtime, chạy local", "Auth, realtime, local setup",
        "CLI dựng cả hệ thống trên máy bằng Docker. Thay đổi schema lưu thành migration và commit.",
        "The CLI runs the whole stack locally with Docker. Save schema changes as migrations and commit them.",
        [[`await supabase.auth.signInWithOtp({ email });
supabase.channel("posts")
  .on("postgres_changes", { event: "INSERT", schema: "public", table: "posts" }, (p) => add(p.new))
  .subscribe();`, ""],
        [`npx supabase start
npx supabase migration new add_posts
npx supabase db push
npx supabase gen types typescript --local > database.types.ts`, "", "sh"]]]
    ]]
  ],
  "firebase": [
    ["Dùng Firebase", "Using Firebase", [
      ["Firestore", "Firestore",
        "Firestore lưu document trong collection và đẩy thay đổi về client ngay. Tính tiền theo số document đọc, nên luôn có `limit`.",
        "Firestore stores documents in collections and pushes changes to clients. Billing counts documents read, so always set a `limit`.",
        [[`import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp, where } from "firebase/firestore";

await addDoc(collection(db, "messages"), { room: "a", text, uid: user.uid, at: serverTimestamp() });

const latest = query(collection(db, "messages"), where("room", "==", "a"), orderBy("at", "desc"), limit(50));
const stop = onSnapshot(latest, (snap) => show(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));`, ""]]],
      ["Security Rules", "Security Rules",
        "Config của Firebase trong web là công khai, rule mới là thứ bảo vệ dữ liệu. Không để rule cho phép tất cả sau khi thử xong. Kiểm tra cả dữ liệu ghi vào.",
        "The Firebase config in a web page is public; rules protect the data. Don't leave open rules after testing. Validate written data too.",
        [[`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{id} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == request.resource.data.uid
                    && request.resource.data.text.size() < 1000;
      allow update, delete: if request.auth.uid == resource.data.uid;
    }
  }
}`, ""]]],
      ["Emulator và deploy", "Emulators and deploying",
        "Emulator chạy Firestore, Auth, Functions trên máy, không tốn tiền và thử được rule. Đặt cảnh báo ngân sách, vì cảnh báo không tự ngắt dịch vụ.",
        "Emulators run Firestore, Auth and Functions locally for free and let you test rules. Set budget alerts, but note that alerts don't stop the service.",
        [[`npx firebase init
npx firebase emulators:start
npx firebase deploy --only firestore:rules,hosting`, "", "sh"]]]
    ]]
  ],
  "appwrite": [
    ["Dùng Appwrite", "Using Appwrite", [
      ["Tự host và nối client", "Self-hosting and connecting",
        "Appwrite có bản cloud và bản tự host bằng Docker. Web phải được thêm vào danh sách platform trong Console, nếu không sẽ bị chặn CORS.",
        "Appwrite comes as a cloud service or self-hosted with Docker. Add your site as a platform in the Console or CORS blocks it.",
        [[`import { Client, Account, ID } from "appwrite";

const client = new Client().setEndpoint("https://cloud.appwrite.io/v1").setProject("shop");
const account = new Account(client);
await account.create({ userId: ID.unique(), email, password, name });
await account.createEmailPasswordSession({ email, password });`, ""]]],
      ["Quyền", "Permissions",
        "Quyền gắn vào bảng hoặc từng dòng theo vai trò: `any`, `users`, `user:ID`, `team:ID`. Khóa API của server bỏ qua các quyền này nên không đưa xuống client.",
        "Permissions attach to a table or a row by role: `any`, `users`, `user:ID`, `team:ID`. Server API keys bypass them, so never ship one to a client.",
        [[`import { Permission, Role } from "appwrite";

const permissions = [
  Permission.read(Role.any()),
  Permission.update(Role.user(userId)),
  Permission.delete(Role.team("admins"))
];`, ""]]]
    ]]
  ],
  "vps": [
    ["Dùng VPS", "Using a VPS", [
      ["Việc đầu tiên", "First steps",
        "Tạo user thường có sudo, đăng nhập bằng khóa, bật tường lửa và tự cập nhật bản vá. Mở cổng SSH trước khi bật tường lửa để không tự khóa mình ở ngoài.",
        "Create a sudo user, sign in with a key, enable the firewall and automatic security updates. Allow SSH before turning the firewall on, or you'll lock yourself out.",
        [[`adduser deploy && usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy
ufw allow OpenSSH && ufw allow 80,443/tcp && ufw enable
apt install unattended-upgrades`, "", "sh"]]],
      ["Chạy app bằng systemd", "Running an app with systemd",
        "systemd khởi động lại khi app chết và khi máy reboot. App nghe ở `127.0.0.1`, reverse proxy lo phần HTTPS.",
        "systemd restarts the app after a crash or reboot. Let the app listen on `127.0.0.1` and a reverse proxy handle HTTPS.",
        [[`# /etc/systemd/system/shop.service
[Unit]
After=network-online.target
[Service]
User=deploy
WorkingDirectory=/srv/shop
EnvironmentFile=/etc/shop.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
[Install]
WantedBy=multi-user.target`, ""],
        [`sudo systemctl daemon-reload
sudo systemctl enable --now shop
journalctl -u shop -f`, "", "sh"]]],
      ["Sao lưu và theo dõi", "Backups and monitoring",
        "Sao lưu phải nằm ở nơi khác với server, và thử khôi phục định kỳ. Đầy ổ đĩa là lỗi hay gặp nhất.",
        "Keep backups somewhere other than the server and test restoring them. A full disk is the most common failure.",
        [[`df -h && du -xh / --max-depth=2 2>/dev/null | sort -h | tail
free -h
restic -r s3:s3.amazonaws.com/shop-backup backup /srv/shop /var/backups
restic -r s3:s3.amazonaws.com/shop-backup restore latest --target /tmp/restore`, "", "sh"]]]
    ]]
  ],
  "aws": [
    ["Dùng AWS", "Using AWS", [
      ["Tài khoản và IAM", "Accounts and IAM",
        "Bật MFA cho tài khoản root rồi không dùng nó nữa. Người dùng đăng nhập qua IAM Identity Center, dịch vụ dùng role. Tránh khóa truy cập dài hạn. Đặt cảnh báo ngân sách ngay ngày đầu.",
        "Enable MFA on the root account, then stop using it. People sign in through IAM Identity Center and services use roles. Avoid long-lived access keys. Set a budget alert on day one.",
        [[`{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::shop-assets/*"
  }]
}`, ""],
        [`aws configure sso
aws sts get-caller-identity`, "", "sh"]]],
      ["Chọn dịch vụ chạy app", "Choosing compute",
        "Lambda cho việc ngắn theo sự kiện, ECS Fargate cho container chạy liên tục, EC2 khi cần toàn quyền trên máy. S3 giữ file, RDS giữ database.",
        "Lambda suits short event-driven work, ECS Fargate long-running containers and EC2 full control of the machine. S3 holds files and RDS databases.",
        [[`import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
const s3 = new S3Client({});

export const handler = async (event) => {
  const body = JSON.parse(event.body ?? "{}");
  await s3.send(new PutObjectCommand({ Bucket: process.env.BUCKET, Key: \`\${body.id}.json\`, Body: event.body }));
  return { statusCode: 201, body: JSON.stringify({ ok: true }) };
};`, ""]]],
      ["Mạng và chi phí", "Networking and cost",
        "Security group là tường lửa cho từng tài nguyên, database chỉ nên cho phép group của app. Khoản hay bị bất ngờ: NAT Gateway, lưu lượng ra Internet, ổ đĩa và IP bỏ quên.",
        "A security group is a per-resource firewall: a database should admit only the app's group. Common surprises on the bill are NAT Gateways, outbound traffic and forgotten disks and IPs.",
        [[`aws ec2 authorize-security-group-ingress --group-id sg-db --protocol tcp --port 5432 --source-group sg-app
aws ce get-cost-and-usage --time-period Start=2026-05-01,End=2026-06-01 \\
  --granularity MONTHLY --metrics UnblendedCost --group-by Type=DIMENSION,Key=SERVICE
aws logs tail /aws/lambda/shop --follow`, "", "sh"]]]
    ]]
  ],
  "gcp": [
    ["Dùng Google Cloud", "Using Google Cloud", [
      ["Project và IAM", "Projects and IAM",
        "Project gom tài nguyên, quyền và hóa đơn, nên tách dev và production thành hai project. Mỗi dịch vụ dùng service account riêng, không tải file khóa về.",
        "A project groups resources, permissions and billing, so separate dev and production. Give each service its own service account and avoid downloading key files.",
        [[`gcloud auth login
gcloud config set project shop-dev
gcloud auth application-default login
gcloud projects add-iam-policy-binding shop-dev \\
  --member="serviceAccount:api@shop-dev.iam.gserviceaccount.com" --role="roles/cloudsql.client"`, "", "sh"]]],
      ["Cloud Run", "Cloud Run",
        "Cloud Run chạy container và co về 0 khi không có request. Container phải nghe ở cổng trong biến `PORT`.",
        "Cloud Run runs a container and scales to zero when idle. The container must listen on `PORT`.",
        [[`gcloud run deploy api --source . --region asia-southeast1 --allow-unauthenticated \\
  --set-secrets DATABASE_URL=database-url:latest --max-instances 10
gcloud run services logs tail api --region asia-southeast1
gcloud run services update-traffic api --region asia-southeast1 --to-revisions api-00012=100`, "", "sh"]]],
      ["BigQuery", "BigQuery",
        "BigQuery tính tiền theo lượng dữ liệu quét, không theo số dòng trả về, nên `LIMIT` không giúp tiết kiệm. Chọn đúng cột và chia bảng theo ngày.",
        "BigQuery bills by data scanned, not rows returned, so `LIMIT` saves nothing. Select only needed columns and partition tables by date.",
        [[`bq query --use_legacy_sql=false --dry_run \\
  'SELECT country, COUNT(*) FROM shop.orders WHERE DATE(created_at) = "2026-05-01" GROUP BY country'`, "", "sh"]]]
    ]]
  ],
  "alibaba-cloud": [
    ["Dùng Alibaba Cloud", "Using Alibaba Cloud", [
      ["Đăng nhập bằng CLI","Signing in with the CLI","Đăng nhập bằng OAuth thì không phải lưu AccessKey lâu dài trên máy. Tên lệnh theo đúng tên API, ví dụ `DescribeInstances`.","Signing in with OAuth avoids storing a long-lived AccessKey on your machine. Commands follow the API names, such as `DescribeInstances`.",[["aliyun configure --mode OAuth --profile default\naliyun ecs DescribeRegions\naliyun ecs DescribeInstances --RegionId ap-southeast-1","","sh"]]],
      ["Lưu file trên OSS","Storing files in OSS","OSS tương đương S3: file nằm trong bucket, tên bucket không trùng ai. Để bucket ở chế độ riêng tư và phát file qua CDN.","OSS is the equivalent of S3: files live in buckets with globally unique names. Keep buckets private and serve files through a CDN.",[["aliyun oss mb oss://shop-assets\naliyun oss cp ./dist oss://shop-assets/ -r\naliyun oss ls oss://shop-assets","","sh"]]]
    ]]
  ],
  "oracle-cloud": [
    ["Dùng Oracle Cloud", "Using Oracle Cloud", [
      ["Cài và cấu hình CLI","Setting up the CLI","`oci setup config` hỏi thông tin tài khoản rồi tạo cặp khóa. Tải khóa công khai lên trang tài khoản thì lệnh mới chạy được. Gần như lệnh nào cũng cần mã compartment.","`oci setup config` asks for account details and creates a key pair. Commands work once you upload the public key to your account page. Almost every command needs a compartment ID.",[["oci setup config\noci iam region list --output table\noci compute instance list --compartment-id \"$COMPARTMENT_ID\" --output table","","sh"]]],
      ["Máy ảo miễn phí","The free virtual machine","Tính tới cuối 2026, Always Free cho máy Arm tổng cộng 2 OCPU và 12 GB RAM. Máy ít hoạt động suốt 7 ngày có thể bị thu hồi. Hạn mức từng thay đổi, nên xem trang chính thức trước khi dựa vào.","As of late 2026, Always Free covers Arm machines up to 2 OCPUs and 12 GB of RAM in total. A machine that sits idle for 7 days may be reclaimed. Limits have changed before, so check the official page before relying on them.",[["VM.Standard.A1.Flex       Arm, up to 2 OCPUs and 12 GB in total\nVM.Standard.E2.1.Micro    AMD, up to 2 small machines","","text"]]],
      ["Mở cổng mà vẫn không vào được","Port open but still unreachable","Mở cổng ở security list mới là một nửa. Image Ubuntu của Oracle còn chặn bằng iptables trong máy, phải mở thêm ở đó.","Opening the port in the security list is only half the job. Oracle's Ubuntu images also block it with iptables inside the machine.",[["sudo iptables -I INPUT -p tcp --dport 80 -j ACCEPT\nsudo iptables -I INPUT -p tcp --dport 443 -j ACCEPT\nsudo netfilter-persistent save","","sh"]]]
    ]]
  ],
  "ibm-cloud": [
    ["Dùng IBM Cloud", "Using IBM Cloud", [
      ["Chạy container bằng Code Engine","Running containers with Code Engine","Code Engine build thẳng từ thư mục code rồi cho một địa chỉ HTTPS. `--min-scale 0` nghĩa là không có khách thì không tốn tiền chạy máy.","Code Engine builds straight from your source folder and gives you an HTTPS address. `--min-scale 0` means no compute cost when nobody visits.",[["ibmcloud login --sso\nibmcloud target -r jp-tok -g Default\nibmcloud plugin install code-engine\n\nibmcloud ce project create --name shop\nibmcloud ce application create --name shop-api --build-source . --port 3000 --min-scale 0","","sh"]]],
      ["Nối vào cluster OpenShift","Connecting to an OpenShift cluster","Lệnh `config` tải thông tin kết nối về máy, sau đó dùng `oc` như với OpenShift ở bất kỳ đâu. `oc` hiểu cả các lệnh của `kubectl`.","The `config` command downloads connection details, after which you use `oc` as with OpenShift anywhere. `oc` also understands `kubectl` commands.",[["ibmcloud plugin install container-service\nibmcloud ks cluster ls\nibmcloud ks cluster config --cluster shop --admin\noc get pods","","sh"]]]
    ]]
  ],
  "azure": [
    ["Dùng Azure", "Using Azure", [
      ["Resource group và danh tính", "Resource groups and identity",
        "Resource group gom tài nguyên cùng vòng đời, xóa group là xóa hết. Managed identity cho app truy cập dịch vụ khác mà không cần mật khẩu.",
        "A resource group holds resources with one lifecycle, and deleting it deletes everything. Managed identities let an app reach other services with no password.",
        [[`az login
az group create -n shop-dev -l southeastasia
az webapp identity assign -g shop-dev -n shop-api
az role assignment create --assignee "$PRINCIPAL_ID" --role "Key Vault Secrets User" --scope "$VAULT_ID"`, "", "sh"]]],
      ["Chạy app", "Running apps",
        "App Service cho web thông thường, Container Apps cho container có thể co về 0, Functions cho việc theo sự kiện.",
        "App Service suits ordinary web apps, Container Apps containers that can scale to zero, and Functions event-driven work.",
        [[`az containerapp up -n shop-api -g shop-dev --source . --ingress external --target-port 3000
az containerapp logs show -n shop-api -g shop-dev --follow
az functionapp list -o table`, "", "sh"]]],
      ["Bicep", "Bicep",
        "Bicep khai hạ tầng bằng cú pháp ngắn hơn ARM JSON. `what-if` cho xem trước thay đổi.",
        "Bicep declares infrastructure with less syntax than ARM JSON. `what-if` previews the changes.",
        [[`param location string = resourceGroup().location

resource storage 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: 'shop\${uniqueString(resourceGroup().id)}'
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: { allowBlobPublicAccess: false }
}
output name string = storage.name`, ""],
        [`az deployment group what-if -g shop-dev -f main.bicep
az deployment group create -g shop-dev -f main.bicep`, "", "sh"]]]
    ]]
  ],
  "linux": [
    ["Dùng Linux", "Using Linux", [
      ["File và quyền", "Files and permissions",
        "Mỗi file có quyền đọc, ghi, chạy cho chủ, nhóm và người khác. `640` nghĩa là chủ đọc ghi, nhóm chỉ đọc. Thư mục cần quyền `x` mới vào được. `chmod 777` gần như luôn là cách sửa sai.",
        "Each file has read, write and execute permissions for owner, group and others. `640` means the owner reads and writes and the group reads. Entering a folder needs `x`. `chmod 777` is almost always the wrong fix.",
        [[`ls -l /etc/shop.env
sudo chown root:deploy /etc/shop.env
sudo chmod 640 /etc/shop.env
namei -l /srv/shop/public/index.html`, "", "sh"]]],
      ["Tiến trình và cổng", "Processes and ports",
        "Gửi SIGTERM trước để app kịp dọn dẹp, chỉ dùng `-9` khi không còn cách khác. `ss` cho biết ai đang giữ cổng.",
        "Send SIGTERM first so the app can clean up, and use `-9` only as a last resort. `ss` shows what holds a port.",
        [[`ps aux --sort=-%mem | head
sudo ss -tlnp
kill 1234
lsof -p 1234
nohup ./job.sh > job.log 2>&1 &`, "", "sh"]]],
      ["Service và log", "Services and logs",
        "systemd quản lý dịch vụ, journald giữ log. Lọc log theo thời gian và mức độ cho nhanh.",
        "systemd manages services and journald keeps logs. Filter by time and priority to get to the point.",
        [[`systemctl status nginx
systemctl list-units --failed
journalctl -u nginx --since "1 hour ago" -p warning
systemctl list-timers`, "", "sh"]]],
      ["Khi server chậm", "When a server is slow",
        "Xem lần lượt CPU, bộ nhớ, đĩa, mạng. Load cao mà CPU rảnh thường là do chờ đĩa. Tiến trình bị tắt bất ngờ thì tìm OOM killer trong log của kernel.",
        "Check CPU, memory, disk and network in turn. High load with idle CPU usually means waiting on disk. If a process died unexpectedly, look for the OOM killer in the kernel log.",
        [[`uptime
vmstat 1 5
free -h
df -h && df -i
sudo dmesg -T | grep -i "out of memory"`, "", "sh"]]]
    ]]
  ],
  "debian": [
    ["Debian và Ubuntu", "Debian and Ubuntu", [
      ["Phiên bản và cập nhật", "Releases and updates",
        "Bản stable giữ nguyên phiên bản phần mềm và chỉ vá lỗi, nên hợp cho server. Cần gói mới hơn thì lấy từ backports thay vì trộn kho của testing.",
        "Stable keeps software versions fixed and only patches them, which suits servers. For newer packages use backports rather than mixing in testing.",
        [[`cat /etc/os-release
sudo apt update && sudo apt full-upgrade
sudo apt install -t trixie-backports golang
sudo dpkg-reconfigure -plow unattended-upgrades`, "", "sh"]]],
      ["Mạng và tường lửa", "Networking and firewall",
        "Ubuntu Server cấu hình mạng bằng Netplan. `netplan try` tự quay lại nếu bạn không xác nhận, tránh mất kết nối.",
        "Ubuntu Server configures networking with Netplan. `netplan try` reverts unless you confirm, so you don't lose the connection.",
        [[`network:
  version: 2
  ethernets:
    eth0:
      addresses: [10.0.0.5/24]
      routes: [{ to: default, via: 10.0.0.1 }]
      nameservers: { addresses: [1.1.1.1] }`, ""],
        [`sudo netplan try
sudo ufw status verbose`, "", "sh"]]]
    ]]
  ],
  "redhat": [
    ["Fedora, RHEL và họ hàng", "Fedora, RHEL and relatives", [
      ["dnf", "dnf",
        "`dnf history undo` hoàn tác cả một lần cài. Rocky Linux và AlmaLinux tương thích với RHEL và miễn phí.",
        "`dnf history undo` reverses a whole transaction. Rocky Linux and AlmaLinux are free and compatible with RHEL.",
        [[`sudo dnf install nginx
dnf provides /usr/bin/dig
dnf history
sudo dnf history undo 42`, "", "sh"]]],
      ["SELinux", "SELinux",
        "Quyền file đúng mà vẫn bị từ chối thì thường do SELinux. Sửa nhãn hoặc bật đúng boolean, đừng tắt SELinux.",
        "If file permissions look right but access is denied, it's usually SELinux. Fix the label or enable the right boolean instead of turning SELinux off.",
        [[`getenforce
sudo ausearch -m avc -ts recent
sudo semanage fcontext -a -t httpd_sys_content_t "/srv/shop(/.*)?"
sudo restorecon -Rv /srv/shop
sudo setsebool -P httpd_can_network_connect on`, "", "sh"]]],
      ["firewalld", "firewalld",
        "Thay đổi chỉ giữ tới lần reload nếu thiếu `--permanent`.",
        "Without `--permanent`, changes last only until the next reload.",
        [[`sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
sudo firewall-cmd --list-all`, "", "sh"]]]
    ]]
  ],
  "arch": [
    ["Dùng Arch Linux", "Using Arch Linux", [
      ["pacman", "pacman",
        "Arch cập nhật liên tục, không có phiên bản. Luôn nâng cấp cả hệ thống bằng `-Syu`, vì chỉ `-Sy` rồi cài một gói dễ làm hỏng thư viện.",
        "Arch is rolling, with no releases. Always upgrade everything with `-Syu`: running `-Sy` and installing one package can break libraries.",
        [[`sudo pacman -Syu
sudo pacman -S neovim
pacman -Qo /usr/bin/nvim
sudo pacman -Rns neovim
pacman -Qdtq`, "", "sh"]]],
      ["AUR", "The AUR",
        "AUR là công thức build do người dùng đăng, không được kiểm duyệt. Đọc `PKGBUILD` trước khi chạy.",
        "The AUR holds user-submitted build recipes that nobody vets. Read the `PKGBUILD` before running it.",
        [[`git clone https://aur.archlinux.org/visual-studio-code-bin.git
cd visual-studio-code-bin
less PKGBUILD
makepkg -si`, "", "sh"]]],
      ["Khi nâng cấp hỏng", "When an upgrade breaks",
        "Xem tin trên trang chủ Arch trước khi nâng cấp lớn. Gói cũ còn trong cache nên hạ cấp được. Máy không khởi động thì vào USB cài đặt rồi `arch-chroot`.",
        "Read the news on the Arch home page before big upgrades. Old packages stay in the cache, so you can downgrade. If the machine won't boot, use the install USB and `arch-chroot`.",
        [[`sudo pacman -U /var/cache/pacman/pkg/linux-6.12.1.arch1-1-x86_64.pkg.tar.zst
sudo pacdiff
arch-chroot /mnt`, "", "sh"]]]
    ]]
  ],
  "nixos": [
    ["Dùng NixOS", "Using NixOS", [
      ["Cấu hình cả máy trong một file", "The whole machine in one file",
        "Gói, dịch vụ, user khai trong `configuration.nix`. Mỗi lần áp dụng tạo một generation, lỗi thì chọn bản cũ ở menu khởi động.",
        "Packages, services and users are declared in `configuration.nix`. Each apply creates a generation, and you can pick an older one from the boot menu.",
        [[`{ pkgs, ... }: {
  environment.systemPackages = with pkgs; [ git neovim ];
  services.openssh.enable = true;
  services.postgresql.enable = true;
  networking.firewall.allowedTCPPorts = [ 80 443 ];
  users.users.an = { isNormalUser = true; extraGroups = [ "wheel" ]; };
}`, ""],
        [`sudo nixos-rebuild test
sudo nixos-rebuild switch
sudo nixos-rebuild switch --rollback`, "", "sh"]]],
      ["Môi trường theo dự án", "Per-project environments",
        "Flake khóa phiên bản mọi công cụ trong `flake.lock`. Dùng được cả trên macOS và distro khác khi chỉ cài Nix.",
        "A flake pins every tool in `flake.lock`. It also works on macOS and other distros with just Nix installed.",
        [[`{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  outputs = { nixpkgs, ... }:
    let pkgs = nixpkgs.legacyPackages.x86_64-linux; in {
      devShells.x86_64-linux.default = pkgs.mkShell { packages = [ pkgs.nodejs pkgs.postgresql ]; };
    };
}`, ""],
        [`nix develop
nix flake update
nix shell nixpkgs#jq
sudo nix-collect-garbage --delete-older-than 14d`, "", "sh"]]]
    ]]
  ],
  "kali": [
    ["Dùng Kali Linux", "Using Kali Linux", [
      ["Dựng phòng thí nghiệm", "Building a lab",
        "Chỉ kiểm tra hệ thống của mình hoặc nơi đã cho phép bằng văn bản. Chạy Kali trong máy ảo, thực hành với mục tiêu cố ý có lỗi như Juice Shop, đặt trong mạng nội bộ.",
        "Test only systems you own or have written permission for. Run Kali in a virtual machine and practise on deliberately vulnerable targets such as Juice Shop, kept on an internal network.",
        [[`docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
sudo apt update && sudo apt full-upgrade
sudo apt install kali-tools-web`, "", "sh"]]],
      ["Kiểm tra web của mình", "Checking your own site",
        "nmap cho biết cổng nào đang mở, ZAP tìm lỗi web phổ biến, testssl kiểm tra TLS. Kết quả tự động có báo nhầm nên cần kiểm tra lại từng mục.",
        "nmap shows open ports, ZAP finds common web flaws and testssl checks TLS. Automated results include false positives, so verify each one.",
        [[`nmap -sV localhost
zaproxy -cmd -quickurl http://localhost:3000 -quickprogress
testssl https://staging.example.com`, "", "sh"]]]
    ]]
  ],
  "windows": [
    ["Windows cho dev", "Windows for developers", [
      ["WSL 2", "WSL 2",
        "WSL chạy Linux thật trong máy ảo nhẹ. Để code trong ổ của Linux, vì đọc ghi qua `/mnt/c` chậm hơn nhiều. Giới hạn RAM trong `.wslconfig`.",
        "WSL runs real Linux in a light VM. Keep code on the Linux disk, since access through `/mnt/c` is much slower. Cap memory in `.wslconfig`.",
        [[`wsl --install -d Ubuntu
wsl --list --verbose
wsl --shutdown`, ""],
        [`# %UserProfile%\\.wslconfig
[wsl2]
memory=8GB
networkingMode=mirrored`, ""]]],
      ["Biến môi trường và cổng", "Environment variables and ports",
        "Biến đặt bằng `$env:` chỉ sống trong cửa sổ hiện tại. Đổi PATH lâu dài thì đặt ở mức User rồi mở terminal mới.",
        "Variables set with `$env:` last only for the current window. For a lasting PATH change, set it at the User level and open a new terminal.",
        [[`$env:NODE_ENV = 'development'
$path = [Environment]::GetEnvironmentVariable('Path', 'User')
[Environment]::SetEnvironmentVariable('Path', "$path;C:\\Tools", 'User')

Get-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object OwningProcess
Stop-Process -Id 1234`, ""]]],
      ["Những khác biệt hay gặp", "Common differences",
        "Dòng kết thúc CRLF làm script Linux lỗi, nên commit `.gitattributes`. Đường dẫn dài hơn 260 ký tự cần bật hỗ trợ riêng. Tên file không phân biệt hoa thường, code chạy trên máy bạn có thể lỗi trên Linux.",
        "CRLF line endings break Linux scripts, so commit a `.gitattributes`. Paths over 260 characters need extra support. File names ignore case, so code that works locally may fail on Linux.",
        [[`* text=auto
*.sh text eol=lf
*.bat text eol=crlf`, ""],
        [`git config --global core.longpaths true`, "", "sh"]]]
    ]]
  ],
  "macos": [
    ["macOS cho dev", "macOS for developers", [
      ["Công cụ và khác biệt với Linux", "Tools and Linux differences",
        "Command Line Tools cho `git`, `clang`. Lệnh trên macOS là bản BSD, ví dụ `sed -i` cần thêm tham số rỗng. Muốn giống Linux thì cài bản GNU qua Homebrew.",
        "Command Line Tools provide `git` and `clang`. macOS ships BSD commands: `sed -i`, for example, needs an empty argument. Install GNU versions with Homebrew to match Linux.",
        [[`xcode-select --install
sed -i '' 's/old/new/g' file.txt
brew install coreutils gnu-sed
lsof -nP -iTCP:3000 -sTCP:LISTEN`, "", "sh"]]],
      ["Gatekeeper và quyền", "Gatekeeper and permissions",
        "App tải về bị gắn cờ quarantine. Chỉ bỏ cờ với phần mềm bạn chắc về nguồn gốc. Terminal cần quyền Full Disk Access để đọc một số thư mục.",
        "Downloaded apps carry a quarantine flag. Remove it only for software whose origin you're sure of. Terminal needs Full Disk Access to read some folders.",
        [[`xattr -l MyTool.app
xattr -d com.apple.quarantine MyTool.app
codesign -dv --verbose=2 MyTool.app
spctl --assess --verbose MyTool.app`, "", "sh"]]],
      ["launchd và thiết lập", "launchd and settings",
        "launchd chạy tác vụ nền, thay cho cron. `defaults` sửa thiết lập từ dòng lệnh.",
        "launchd runs background jobs in place of cron. `defaults` changes settings from the command line.",
        [[`defaults write com.apple.finder AppleShowAllFiles -bool true && killall Finder
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.example.backup.plist
launchctl list | grep example
caffeinate -i npm run build`, "", "sh"]]]
    ]]
  ],
  "android": [
    ["Nền tảng Android", "The Android platform", [
      ["Vòng đời và tiến trình", "Lifecycle and processes",
        "Hệ thống có thể hủy màn hình khi xoay máy hoặc thiếu bộ nhớ. State giao diện để trong `ViewModel`, dữ liệu phải lưu xuống đĩa. Bật Don't keep activities để thử.",
        "The system may destroy a screen on rotation or low memory. Keep UI state in a `ViewModel` and save data to disk. Turn on Don't keep activities to test this.",
        [[`adb shell am kill com.example.shop
adb shell am start -n com.example.shop/.MainActivity
adb shell dumpsys activity activities | grep mResumed`, "", "sh"]]],
      ["Quyền", "Permissions",
        "Quyền nhạy cảm phải hỏi lúc chạy, đúng lúc cần dùng. Chọn ảnh thì dùng Photo Picker, không cần xin quyền.",
        "Sensitive permissions are requested at runtime, when needed. Use the Photo Picker for images: it needs no permission.",
        [[`val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
    if (granted) startCamera() else showWhy()
}
Button(onClick = { ask.launch(Manifest.permission.CAMERA) }) { Text("Scan") }`, ""]]],
      ["Việc nền", "Background work",
        "Android giới hạn chạy nền để giữ pin. Việc cần chắc chắn hoàn thành giao cho WorkManager.",
        "Android limits background work to save battery. Give work that must finish to WorkManager.",
        [[`val sync = PeriodicWorkRequestBuilder<SyncWorker>(6, TimeUnit.HOURS)
    .setConstraints(Constraints(requiredNetworkType = NetworkType.UNMETERED))
    .build()
WorkManager.getInstance(context)
    .enqueueUniquePeriodicWork("sync", ExistingPeriodicWorkPolicy.KEEP, sync)`, ""]]]
    ]]
  ],
  "ios": [
    ["Nền tảng iOS", "The iOS platform", [
      ["Sandbox và quyền", "Sandbox and permissions",
        "Mỗi app chỉ thấy thư mục của mình. Dùng camera, vị trí phải có lời giải thích trong `Info.plist`, thiếu là app bị tắt ngay khi gọi.",
        "Each app sees only its own folder. Camera and location need an explanation in `Info.plist`; without it the app is terminated when it asks.",
        [[`<key>NSCameraUsageDescription</key>
<string>Scan product barcodes</string>`, ""],
        [`let granted = await AVCaptureDevice.requestAccess(for: .video)`, ""]]],
      ["Lưu dữ liệu", "Storing data",
        "Token để trong Keychain, thiết lập nhỏ để trong UserDefaults, file tạo lại được để trong Caches vì hệ thống có thể xóa.",
        "Put tokens in the Keychain, small settings in UserDefaults and re-creatable files in Caches, which the system may clear.",
        [[`let query: [String: Any] = [
    kSecClass as String: kSecClassGenericPassword,
    kSecAttrAccount as String: "token",
    kSecValueData as String: Data(token.utf8),
]
SecItemDelete(query as CFDictionary)
let status = SecItemAdd(query as CFDictionary, nil)`, ""]]],
      ["Chạy nền và thử nghiệm", "Background work and testing",
        "App bị treo vài giây sau khi rời màn hình. Việc định kỳ đăng ký qua BGTaskScheduler, hệ thống tự chọn thời điểm. TestFlight phát bản thử cho người dùng thật.",
        "Apps are suspended seconds after leaving the screen. Register periodic work with BGTaskScheduler and the system picks the time. TestFlight distributes beta builds to real users.",
        [[`BGTaskScheduler.shared.register(forTaskWithIdentifier: "com.example.sync", using: nil) { task in
    let work = Task { await sync(); task.setTaskCompleted(success: true) }
    task.expirationHandler = { work.cancel() }
}
let request = BGAppRefreshTaskRequest(identifier: "com.example.sync")
request.earliestBeginDate = .now + 3600
try? BGTaskScheduler.shared.submit(request)`, ""]]]
    ]]
  ],
  "nginx": [
    ["Dùng Nginx", "Using Nginx", [
      ["Reverse proxy", "Reverse proxy",
        "Nginx nhận HTTPS rồi chuyển vào app chạy ở localhost. Truyền header để app biết địa chỉ thật và giao thức gốc.",
        "Nginx takes HTTPS and forwards to an app on localhost. Pass headers so the app knows the real address and original protocol.",
        [[`server {
    listen 443 ssl;
    http2 on;
    server_name shop.example.com;
    ssl_certificate     /etc/letsencrypt/live/shop.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/shop.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`, ""]]],
      ["File tĩnh và location", "Static files and location",
        "`=` khớp chính xác, `^~` ưu tiên tiền tố, `~` là regex, còn lại lấy tiền tố dài nhất. Có dấu `/` ở cuối `proxy_pass` thì phần tiền tố bị cắt đi.",
        "`=` matches exactly, `^~` prefers a prefix, `~` is a regex, and otherwise the longest prefix wins. A trailing `/` on `proxy_pass` strips the matched prefix.",
        [[`root /srv/shop/dist;
location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
location /api/    { proxy_pass http://127.0.0.1:3000/; }
location /        { try_files $uri $uri/ /index.html; }`, ""]]],
      ["WebSocket và giới hạn request", "WebSockets and rate limits",
        "WebSocket cần chuyển header `Upgrade`. `limit_req` chặn bớt request dồn dập theo IP.",
        "WebSockets need the `Upgrade` header forwarded. `limit_req` slows bursts per IP.",
        [[`limit_req_zone $binary_remote_addr zone=login:10m rate=5r/s;

location /login { limit_req zone=login burst=10 nodelay; proxy_pass http://127.0.0.1:3000; }
location /ws {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 1h;
}`, ""]]],
      ["Kiểm tra và tìm lỗi", "Testing and troubleshooting",
        "Luôn chạy `nginx -t` trước khi reload. 502 là app không trả lời, 504 là app quá chậm, 413 là file tải lên vượt `client_max_body_size`.",
        "Always run `nginx -t` before reloading. 502 means the app isn't answering, 504 that it's too slow, and 413 that an upload exceeds `client_max_body_size`.",
        [[`sudo nginx -t && sudo systemctl reload nginx
sudo tail -f /var/log/nginx/error.log
sudo certbot --nginx -d shop.example.com
curl -I https://shop.example.com`, "", "sh"]]]
    ]]
  ],
  "caddy": [
    ["Dùng Caddy", "Using Caddy", [
      ["Caddyfile", "The Caddyfile",
        "Ghi tên miền là Caddy tự xin và gia hạn chứng chỉ. DNS phải trỏ đúng, cổng 80 và 443 phải mở.",
        "Name a domain and Caddy gets and renews its certificate. DNS must point to the server and ports 80 and 443 must be open.",
        [[`shop.example.com {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3000
}

docs.example.com {
	root * /srv/docs
	file_server
}`, ""]]],
      ["Chia route và header", "Routing and headers",
        "`handle_path` cắt tiền tố trước khi chuyển tiếp, `handle` thì giữ nguyên. App một trang dùng `try_files`.",
        "`handle_path` strips the prefix before proxying and `handle` keeps it. Single-page apps use `try_files`.",
        [[`example.com {
	header Strict-Transport-Security max-age=31536000
	handle_path /api/* {
		reverse_proxy api1:3000 api2:3000 {
			health_uri /health
		}
	}
	handle {
		root * /srv/app
		try_files {path} /index.html
		file_server
	}
}`, ""]]],
      ["Chạy và kiểm tra", "Running and checking",
        "Reload không làm rớt kết nối. Giữ thư mục dữ liệu của Caddy khi chạy bằng Docker, nếu mất thì phải xin lại chứng chỉ và dễ chạm giới hạn.",
        "Reloads don't drop connections. Persist Caddy's data folder in Docker, or it requests certificates again and may hit rate limits.",
        [[`caddy validate --config /etc/caddy/Caddyfile
caddy fmt --overwrite /etc/caddy/Caddyfile
sudo systemctl reload caddy
caddy reverse-proxy --from localhost:8443 --to localhost:3000`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đọc từng dòng", "Reading line by line",
        "Cấu hình này chặn trang quản trị từ Internet, giới hạn dung lượng tải lên rồi chuyển vào app. Lưu ý: chặn ở Caddy chỉ có tác dụng khi app nghe ở `127.0.0.1`. Nếu app nghe ở `0.0.0.0:8000` thì ai cũng vào thẳng được.",
        "This config hides the admin page from the Internet, limits upload size and proxies to the app. Note that blocking in Caddy only works if the app listens on `127.0.0.1`. If it listens on `0.0.0.0:8000`, anyone can go straight to it.",
        [[`shop.example.com {
	respond /admin/* 404
	request_body {
		max_size 20MB
	}
	reverse_proxy 127.0.0.1:8000
}`, ""],
        [`curl -I https://shop.example.com/admin/
sudo ss -tlnp | grep 8000`, "", "sh"]]],
      ["Đường dẫn không khớp", "Paths that don't match",
        "`/admin/*` không khớp `/admin` không có dấu gạch chéo cuối, nên khai cả hai. App chạy sau proxy còn phải tin header `X-Forwarded-Proto`, nếu không sẽ tạo link `http`. Với Django là hai dòng dưới.",
        "`/admin/*` doesn't match `/admin` with no trailing slash, so list both. An app behind a proxy must also trust `X-Forwarded-Proto`, or it creates `http` links. In Django that's the two lines below.",
        [[`@admin path /admin /admin/*
respond @admin 404`, ""],
        [`SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
CSRF_TRUSTED_ORIGINS = ["https://shop.example.com"]`, ""]]]
    ]]
  ],
  "tomcat": [
    ["Dùng Tomcat", "Using Tomcat", [
      ["Một servlet nhỏ","A small servlet","Servlet là class nhận request và viết phản hồi. Tomcat đọc `@WebServlet` để biết đường dẫn nào gọi class nào. Tomcat 9 trở về trước dùng `javax.servlet` thay cho `jakarta.servlet`.","A servlet is a class that takes a request and writes a response. Tomcat reads `@WebServlet` to know which path calls which class. Tomcat 9 and earlier use `javax.servlet` instead of `jakarta.servlet`.",[["import jakarta.servlet.annotation.WebServlet;\nimport jakarta.servlet.http.*;\nimport java.io.IOException;\n\n@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse res) throws IOException {\n        res.setContentType(\"text/plain; charset=UTF-8\");\n        res.getWriter().println(\"Hello from Tomcat\");\n    }\n}",""]]],
      ["Triển khai file .war","Deploying a .war file","Chép file `.war` vào thư mục `webapps`, Tomcat tự giải nén và chạy. Tên file thành đường dẫn: `shop.war` mở ở `/shop`, `ROOT.war` mở ở `/`.","Copy the `.war` file into `webapps` and Tomcat unpacks and runs it. The file name becomes the path: `shop.war` opens at `/shop`, `ROOT.war` at `/`.",[["mvn package\ncp target/shop.war $CATALINA_BASE/webapps/\n$CATALINA_HOME/bin/startup.sh\ncurl http://localhost:8080/shop/hello","","sh"]]],
      ["Đặt sau Apache HTTP Server hoặc Nginx","Behind Apache HTTP Server or Nginx","Server phía trước giữ cổng 443 và chứng chỉ HTTPS, rồi chuyển request vào cổng 8080. Truyền thêm header gốc để app biết khách dùng HTTPS và địa chỉ nào.","The front server holds port 443 and the HTTPS certificate, then forwards requests to port 8080. Pass the original headers so the app knows the visitor's address and that HTTPS was used.",[["# Apache HTTP Server: a2enmod proxy proxy_http headers\nProxyPreserveHost On\nProxyPass        / http://127.0.0.1:8080/\nProxyPassReverse / http://127.0.0.1:8080/\nRequestHeader set X-Forwarded-Proto \"https\"","","text"],["# Nginx\nlocation / {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n}","","text"]]],
      ["Tomcat nhúng trong Spring Boot","Tomcat inside Spring Boot","Thêm `spring-boot-starter-web` là Tomcat nằm luôn trong file `.jar`, chạy bằng `java -jar`, không cần cài server riêng. Chỉnh cổng và số thread trong `application.properties`.","Adding `spring-boot-starter-web` puts Tomcat inside the `.jar`, which runs with `java -jar` and needs no separate server. Set the port and thread count in `application.properties`.",[["server.port=8080\nserver.tomcat.threads.max=200\nserver.forward-headers-strategy=framework","","text"]]]
    ]]
  ],
  "apache": [
    ["Dùng Apache HTTP Server", "Using Apache HTTP Server", [
      ["Virtual host", "Virtual hosts",
        "Một server phục vụ nhiều tên miền. Trên Debian, bật site bằng `a2ensite`, bật module bằng `a2enmod`.",
        "One server hosts many domains. On Debian, enable sites with `a2ensite` and modules with `a2enmod`.",
        [[`<VirtualHost *:80>
    ServerName shop.example.com
    DocumentRoot /srv/shop/public
    <Directory /srv/shop/public>
        AllowOverride None
        Require all granted
        FallbackResource /index.php
    </Directory>
    <FilesMatch "\\.php$">
        SetHandler "proxy:unix:/run/php/php-fpm.sock|fcgi://localhost"
    </FilesMatch>
</VirtualHost>`, ""],
        [`sudo a2enmod proxy_fcgi headers
sudo a2ensite shop && sudo apachectl configtest && sudo systemctl reload apache2`, "", "sh"]]],
      [".htaccess và rewrite", ".htaccess and rewrites",
        "`.htaccess` tiện cho shared hosting nhưng bị đọc lại ở mỗi request. Quản lý được server thì đưa rule vào virtual host.",
        "`.htaccess` is handy on shared hosting but is read on every request. If you control the server, move rules into the virtual host.",
        [[`RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

<FilesMatch "^\\.env">
    Require all denied
</FilesMatch>`, ""]]],
      ["Reverse proxy và MPM", "Reverse proxy and MPMs",
        "Dùng MPM `event` cùng PHP-FPM thay cho `mod_php` để chịu nhiều kết nối hơn.",
        "Use the `event` MPM with PHP-FPM instead of `mod_php` to handle more connections.",
        [[`ProxyPreserveHost On
ProxyPass        /api/ http://127.0.0.1:3000/
ProxyPassReverse /api/ http://127.0.0.1:3000/`, ""],
        [`apachectl -V | grep MPM
apachectl -S`, "", "sh"]]]
    ]]
  ],
  "traefik": [
    ["Dùng Traefik", "Using Traefik", [
      ["Tự nhận container", "Discovering containers",
        "Traefik đọc label của container để tạo route, thêm service mới không cần sửa cấu hình proxy. Để `exposedbydefault=false` cho chắc.",
        "Traefik reads container labels to create routes, so new services need no proxy changes. Set `exposedbydefault=false` to be safe.",
        [[`services:
  traefik:
    image: traefik:v3
    command:
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.websecure.address=:443
      - --certificatesresolvers.le.acme.tlschallenge=true
      - --certificatesresolvers.le.acme.email=admin@example.com
      - --certificatesresolvers.le.acme.storage=/acme/acme.json
    ports: ["443:443"]
    volumes: ["/var/run/docker.sock:/var/run/docker.sock:ro", "acme:/acme"]
  api:
    image: ghcr.io/an/shop:1.2.0
    labels:
      - traefik.enable=true
      - traefik.http.routers.api.rule=Host(\`shop.example.com\`)
      - traefik.http.routers.api.tls.certresolver=le
      - traefik.http.services.api.loadbalancer.server.port=3000
volumes:
  acme:`, ""]]],
      ["Middleware", "Middleware",
        "Middleware đứng giữa router và service: cắt tiền tố, giới hạn tần suất, đăng nhập. Khai một lần rồi gắn vào nhiều router.",
        "Middleware sits between router and service: prefix stripping, rate limits, authentication. Define it once and attach it to many routers.",
        [[`labels:
  - traefik.http.middlewares.api-strip.stripprefix.prefixes=/api
  - traefik.http.middlewares.api-limit.ratelimit.average=50
  - traefik.http.routers.api.middlewares=api-strip,api-limit`, ""]]],
      ["Khi route không chạy", "When a route doesn't work",
        "Xem dashboard hoặc log để biết router có được nhận không. Lỗi hay gặp: container khác mạng Docker, hoặc sai cổng. Không mở dashboard và Docker socket ra ngoài.",
        "Check the dashboard or logs to see whether the router was picked up. Common causes are a different Docker network or a wrong port. Never expose the dashboard or the Docker socket publicly.",
        [[`docker compose logs traefik | grep -i error
docker network inspect shop_default
curl -kI --resolve shop.example.com:443:127.0.0.1 https://shop.example.com`, "", "sh"]]]
    ]]
  ],
  "haproxy": [
    ["Dùng HAProxy", "Using HAProxy", [
      ["Frontend và backend", "Frontends and backends",
        "Frontend nhận kết nối, ACL chọn backend, backend chia tải và kiểm tra sức khỏe từng server.",
        "Frontends accept connections, ACLs pick a backend, and backends balance load and health-check servers.",
        [[`defaults
    mode http
    timeout connect 5s
    timeout client 30s
    timeout server 30s

frontend web
    bind :443 ssl crt /etc/haproxy/certs/ alpn h2,http/1.1
    acl is_api path_beg /api
    use_backend api if is_api
    default_backend site

backend api
    balance leastconn
    option httpchk GET /health
    server api1 10.0.0.11:3000 check
    server api2 10.0.0.12:3000 check`, ""]]],
      ["Chia tải TCP", "TCP load balancing",
        "Chế độ `tcp` dùng cho database và giao thức khác HTTP. Server có `backup` chỉ nhận khi server chính hỏng.",
        "`tcp` mode serves databases and other non-HTTP protocols. A `backup` server takes over only when the main ones fail.",
        [[`listen postgres
    bind :5432
    mode tcp
    option pgsql-check user haproxy
    server db1 10.0.0.21:5432 check
    server db2 10.0.0.22:5432 check backup`, ""]]],
      ["Theo dõi và rút server", "Monitoring and draining",
        "Rút server về trạng thái `drain` trước khi bảo trì để kết nối cũ chạy xong. Lệnh gửi qua runtime socket, không cần reload.",
        "Set a server to `drain` before maintenance so existing connections finish. Commands go through the runtime socket with no reload.",
        [[`haproxy -c -f /etc/haproxy/haproxy.cfg
echo "show stat" | sudo socat stdio /run/haproxy/admin.sock | cut -d, -f1,2,18
echo "set server api/api1 state drain" | sudo socat stdio /run/haproxy/admin.sock`, "", "sh"]]]
    ]]
  ],
  "envoy": [
    ["Dùng Envoy", "Using Envoy", [
      ["Listener, route, cluster", "Listeners, routes, clusters",
        "Listener nhận kết nối, filter xử lý, route chọn cluster, cluster là nhóm server phía sau. Cấu hình dài nên thường được control plane sinh ra.",
        "Listeners accept connections, filters process them, routes pick a cluster and a cluster is a group of backends. Configuration is verbose, so a control plane usually generates it.",
        [[`static_resources:
  listeners:
    - address: { socket_address: { address: 0.0.0.0, port_value: 8080 } }
      filter_chains:
        - filters:
            - name: envoy.filters.network.http_connection_manager
              typed_config:
                "@type": type.googleapis.com/envoy.extensions.filters.network.http_connection_manager.v3.HttpConnectionManager
                stat_prefix: web
                route_config:
                  virtual_hosts:
                    - name: all
                      domains: ["*"]
                      routes:
                        - match: { prefix: "/" }
                          route: { cluster: api, timeout: 5s }
                http_filters:
                  - name: envoy.filters.http.router
                    typed_config: { "@type": type.googleapis.com/envoy.extensions.filters.http.router.v3.Router }
  clusters:
    - name: api
      type: STRICT_DNS
      load_assignment:
        cluster_name: api
        endpoints:
          - lb_endpoints:
              - endpoint: { address: { socket_address: { address: api, port_value: 3000 } } }`, ""]]],
      ["Thử lại và ngắt mạch", "Retries and circuit breaking",
        "Chỉ thử lại request idempotent và giới hạn số lần, nếu không lỗi nhỏ thành quá tải. Outlier detection tạm loại server trả lỗi liên tục.",
        "Retry only idempotent requests and cap the attempts, or a small failure turns into an overload. Outlier detection temporarily removes servers that keep failing.",
        [[`route:
  cluster: api
  retry_policy: { retry_on: "5xx,reset", num_retries: 2, per_try_timeout: 1s }

# on the cluster
circuit_breakers: { thresholds: [{ max_connections: 1000, max_pending_requests: 200 }] }
outlier_detection: { consecutive_5xx: 5, base_ejection_time: 30s }`, ""]]],
      ["Admin và dùng trong mesh", "Admin and service meshes",
        "Cổng admin cho xem cluster và số liệu, chỉ mở ở localhost. Nếu dùng Istio hay Envoy Gateway thì bạn viết tài nguyên Kubernetes, không viết file này.",
        "The admin port shows clusters and stats: bind it to localhost only. With Istio or Envoy Gateway you write Kubernetes resources, not this file.",
        [[`envoy --mode validate -c envoy.yaml
curl -s localhost:9901/clusters | grep health_flags
curl -s "localhost:9901/stats?filter=upstream_rq_5xx"`, "", "sh"]]]
    ]]
  ],
  "pingora": [
    ["Dùng Pingora", "Using Pingora", [
      ["Proxy tối thiểu", "A minimal proxy",
        "Bạn cài trait `ProxyHttp`. Hàm bắt buộc là `upstream_peer`, trả về server đích cho từng request. API còn đổi trước bản 1.0, nên khóa phiên bản.",
        "You implement the `ProxyHttp` trait. The required function, `upstream_peer`, returns the target server per request. The API still changes before 1.0, so pin the version.",
        [[`use async_trait::async_trait;
use pingora::prelude::*;

struct App;

#[async_trait]
impl ProxyHttp for App {
    type CTX = ();
    fn new_ctx(&self) {}

    async fn upstream_peer(&self, _s: &mut Session, _ctx: &mut ()) -> Result<Box<HttpPeer>> {
        Ok(Box::new(HttpPeer::new(("127.0.0.1", 3000), false, String::new())))
    }
}

fn main() {
    let mut server = Server::new(None).unwrap();
    server.bootstrap();
    let mut proxy = http_proxy_service(&server.configuration, App);
    proxy.add_tcp("0.0.0.0:8080");
    server.add_service(proxy);
    server.run_forever();
}`, ""]]],
      ["Can thiệp vào request", "Hooking into requests",
        "`request_filter` chạy trước khi chuyển tiếp, trả `true` nghĩa là đã trả lời xong. `upstream_request_filter` sửa header gửi vào trong.",
        "`request_filter` runs before proxying, and returning `true` means the response has been sent. `upstream_request_filter` edits headers going to the backend.",
        [[`async fn request_filter(&self, session: &mut Session, _ctx: &mut ()) -> Result<bool> {
    if session.req_header().headers.get("x-api-key").is_none() {
        session.respond_error(401).await?;
        return Ok(true);
    }
    Ok(false)
}

async fn upstream_request_filter(&self, _s: &mut Session, req: &mut RequestHeader, _ctx: &mut ()) -> Result<()> {
    req.insert_header("X-Proxy", "pingora")
}`, ""]]],
      ["Chia tải", "Load balancing",
        "Feature `lb` thêm chia tải và kiểm tra sức khỏe. Đặt kiểm tra trong background service để nó chạy định kỳ.",
        "The `lb` feature adds load balancing and health checks. Put the check in a background service so it runs periodically.",
        [[`let mut upstreams = LoadBalancer::<RoundRobin>::try_from_iter(["10.0.0.11:3000", "10.0.0.12:3000"])?;
upstreams.set_health_check(TcpHealthCheck::new());
upstreams.health_check_frequency = Some(std::time::Duration::from_secs(5));
let background = background_service("health check", upstreams);
let upstreams = background.task();
// in upstream_peer: upstreams.select(b"", 256)`, ""]]]
    ]]
  ],
  "figma": [
    ["Dùng Figma", "Using Figma", [
      ["Auto layout", "Auto layout",
        "Auto layout tương ứng với flexbox: hướng, gap, padding, căn hàng. Hug là vừa nội dung, Fill là chiếm phần còn lại, Fixed là kích thước cố định.",
        "Auto layout maps to flexbox: direction, gap, padding and alignment. Hug fits the content, Fill takes the remaining space and Fixed sets a size.",
        [[`Shift+A      add auto layout        Ctrl+Alt+K   create a component
Ctrl+D       duplicate              Ctrl+G       group
Alt + hover  measure distances      Shift+1      zoom to fit`, "", "text"]]],
      ["Component và variable", "Components and variables",
        "Component có variant cho từng trạng thái, sửa bản gốc là mọi instance đổi theo. Variable giữ màu và khoảng cách, có mode cho sáng và tối. Đặt tên trùng với token trong code.",
        "Components have variants for each state, and editing the main one updates every instance. Variables hold colours and spacing with light and dark modes. Name them the same as your code tokens.",
        [[`color/bg/default     ->  --color-bg-default
space/4              ->  --space-4
Button / size=sm, state=hover`, "", "text"]]],
      ["Giao cho dev", "Handing off to developers",
        "Dev Mode cho xem kích thước, token và xuất ảnh. CSS sinh ra chỉ để tham khảo, không nên chép nguyên. REST API lấy được file và ảnh để tự động xuất icon.",
        "Dev Mode shows sizes, tokens and exports. Treat the generated CSS as a reference rather than copying it. The REST API reads files and images, useful for exporting icons automatically.",
        [[`curl -H "X-Figma-Token: $FIGMA_TOKEN" "https://api.figma.com/v1/files/$FILE_KEY/nodes?ids=1:2"
curl -H "X-Figma-Token: $FIGMA_TOKEN" "https://api.figma.com/v1/images/$FILE_KEY?ids=1:2&format=svg"`, "", "sh"]]]
    ]]
  ],
  "penpot": [
    ["Dùng Penpot", "Using Penpot", [
      ["Layout theo CSS", "Layouts that match CSS",
        "Penpot dùng thẳng Flex và Grid của CSS, nên tab Inspect cho ra CSS sát với thiết kế. Design token lưu theo chuẩn W3C và xuất được ra JSON.",
        "Penpot uses CSS Flex and Grid directly, so the Inspect tab gives CSS close to the design. Design tokens follow the W3C format and export as JSON.",
        [[`{
  "color": {
    "bg": { "$value": "#0a0a0b", "$type": "color" },
    "accent": { "$value": "#8bc34a", "$type": "color" }
  }
}`, ""]]],
      ["Tự host", "Self-hosting",
        "Chạy bằng Docker Compose từ file chính thức. Tắt đăng ký tự do nếu chỉ dùng nội bộ, và sao lưu cả PostgreSQL lẫn thư mục assets.",
        "Run it with the official Docker Compose file. Disable open registration for internal use, and back up both PostgreSQL and the assets folder.",
        [[`curl -o docker-compose.yaml https://raw.githubusercontent.com/penpot/penpot/main/docker/images/docker-compose.yaml
docker compose -p penpot up -d`, "", "sh"]]]
    ]]
  ],
  "blender": [
    ["Dùng Blender", "Using Blender", [
      ["Phím và chế độ", "Keys and modes",
        "Object Mode xử lý cả vật, Edit Mode sửa đỉnh, cạnh, mặt. Gõ trục và số ngay sau lệnh, ví dụ `G X 2` dời 2 mét theo trục X.",
        "Object Mode handles whole objects and Edit Mode vertices, edges and faces. Type an axis and a number after a command: `G X 2` moves 2 metres along X.",
        [[`G R S        move, rotate, scale       Tab       toggle Edit Mode
E  I         extrude, inset            Ctrl+B    bevel
Shift+D      duplicate                 Ctrl+A    apply transforms
Numpad 1 3 7 front, right, top view    F12       render`, "", "text"]]],
      ["Đưa vào web và game", "Exporting to web and games",
        "Áp dụng scale trước khi xuất, nếu không vật thể sai tỉ lệ trong engine. glTF hợp cho web và Godot, FBX thường dùng cho Unity và Unreal. Giảm số mặt và kích thước texture trước.",
        "Apply scale before exporting or objects come out the wrong size. glTF suits the web and Godot, while FBX is common for Unity and Unreal. Reduce polygons and texture sizes first.",
        [[`Ctrl+A  ->  All Transforms
File  ->  Export  ->  glTF 2.0 (.glb)
  Apply Modifiers: on
  Compression: on`, "", "text"]]],
      ["Script Python", "Python scripting",
        "Mọi thao tác đều gọi được bằng `bpy`. Chạy ở chế độ nền để xuất hoặc render hàng loạt.",
        "Every operation is available through `bpy`. Run in background mode to export or render in bulk.",
        [[`import bpy

for obj in bpy.context.scene.objects:
    if obj.type == "MESH":
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.ops.export_scene.gltf(filepath=f"//{obj.name}.glb", use_selection=True)`, ""],
        [`blender --background scene.blend --python export.py
blender -b scene.blend -o //frame_#### -F PNG -s 1 -e 120 -a`, "", "sh"]]]
    ]]
  ],
  "google-play": [
    ["Phát hành trên Google Play", "Publishing on Google Play", [
      ["Chuẩn bị", "Preparation",
        "Phí đăng ký 25 USD, trả một lần. Tài khoản cá nhân mới phải thử kín với một nhóm người dùng trong 14 ngày trước khi ra production, nên tính thời gian này vào kế hoạch.",
        "Registration costs 25 USD once. New personal accounts must run a closed test with a group of users for 14 days before production, so plan for it.",
        [[`./gradlew bundleRelease
bundletool build-apks --bundle=app-release.aab --output=app.apks --connected-device
bundletool install-apks --apks=app.apks`, "", "sh"]]],
      ["Các track và phát hành dần", "Tracks and staged rollouts",
        "Đi từ internal, closed, open rồi tới production. Phát hành cho một phần nhỏ người dùng trước, có lỗi thì dừng lại. Không quay về bản cũ được, phải đăng bản mới có `versionCode` cao hơn.",
        "Move through internal, closed and open to production. Release to a small share first and halt if something breaks. You can't roll back: publish a new build with a higher `versionCode`.",
        [[`internal   up to 100 testers, minutes to appear
closed     invited testers
open       anyone can join
production 5% -> 20% -> 50% -> 100%`, "", "text"]]],
      ["Lý do hay bị từ chối", "Common rejection reasons",
        "Khai Data safety không khớp với SDK thật sự dùng, xin quyền không cần thiết, thiếu cách xóa tài khoản, targetSdk quá cũ. Theo dõi tỉ lệ crash và ANR trong Android vitals vì nó ảnh hưởng tới thứ hạng.",
        "A Data safety form that doesn't match your SDKs, unneeded permissions, no way to delete an account, and an outdated targetSdk. Watch crash and ANR rates in Android vitals, since they affect ranking.",
        []]
    ]]
  ],
  "app-store": [
    ["Phát hành trên App Store", "Publishing on the App Store", [
      ["Tài khoản và chữ ký", "Accounts and signing",
        "Phí 99 USD mỗi năm. Certificate xác nhận bạn là ai, provisioning profile gắn app với certificate và quyền. Để Xcode tự quản lý ký cho tới khi có CI.",
        "The fee is 99 USD a year. A certificate proves who you are, and a provisioning profile ties the app to it and its capabilities. Let Xcode manage signing until you have CI.",
        [[`xcodebuild archive -scheme Shop -archivePath build/Shop.xcarchive
xcodebuild -exportArchive -archivePath build/Shop.xcarchive \\
  -exportOptionsPlist ExportOptions.plist -exportPath build`, "", "sh"]]],
      ["TestFlight và phát hành", "TestFlight and release",
        "Người trong đội thử được ngay, người ngoài cần một lượt duyệt beta. Chọn phased release để đưa bản cập nhật ra dần trong 7 ngày.",
        "Team members can test at once, and external testers need a beta review. Choose phased release to roll an update out over 7 days.",
        [[`lane :beta do
  increment_build_number
  build_app(scheme: "Shop")
  upload_to_testflight
end`, ""]]],
      ["Qua vòng duyệt", "Getting through review",
        "Cung cấp tài khoản demo hoạt động. Lỗi hay gặp: app crash, bán hàng số không qua In-App Purchase, có đăng ký tài khoản nhưng không cho xóa, thiếu mô tả quyền. Bị từ chối thì trả lời ngay trong App Store Connect.",
        "Provide a working demo account. Frequent problems are crashes, digital goods sold outside In-App Purchase, sign-up with no account deletion and missing permission text. Reply to rejections in App Store Connect.",
        []]
    ]]
  ],
  "microsoft-store": [
    ["Phát hành trên Microsoft Store", "Publishing on the Microsoft Store", [
      ["Chọn loại gói","Choosing a package","MSIX là lựa chọn gọn nhất: Store ký lại, lưu file và lo cập nhật. MSI, EXE thì bạn tự ký, tự đặt file ở một link HTTPS và phải cài được không cần hỏi gì.","MSIX is the simplest choice: the Store re-signs it, hosts it and handles updates. With MSI or EXE you sign it, host it at an HTTPS link and support silent install.",[["MSIX       signed, hosted and updated by the Store\nPWA        packaged from your website\nMSI, EXE   you sign, you host, silent install required","","text"]]],
      ["Đăng bằng dòng lệnh","Publishing from the command line","`msstore` nhận ra project WinUI, MAUI, Flutter, Electron và đóng gói giúp. `--noCommit` để bản nộp ở dạng nháp cho bạn xem lại trước.","`msstore` recognises WinUI, MAUI, Flutter and Electron projects and packages them. `--noCommit` keeps the submission as a draft so you can check it first.",[["msstore init .\nmsstore package .\nmsstore publish . --noCommit","","sh"]]],
      ["Thử và phát hành dần","Testing and gradual rollout","Package flight đưa bản thử cho một nhóm người được chọn. Gradual rollout đưa bản mới cho một phần trăm người dùng, thấy lỗi thì dừng lại mà không phải nộp bản khác.","A package flight sends a test build to a chosen group. Gradual rollout sends an update to a percentage of users, and you can halt it without a new submission.",[["msstore publish . --packageRolloutPercentage 10","","sh"]]]
    ]]
  ],
  "f-droid": [
    ["Phát hành trên F-Droid", "Publishing on F-Droid", [
      ["Điều kiện nhận app","What gets accepted","Toàn bộ app và thư viện phải là mã nguồn mở, build được bằng công cụ mở. Không dùng Google Play Services, Firebase hay SDK quảng cáo, theo dõi độc quyền.","The app and all its libraries must be open source and build with open tools. No Google Play Services, Firebase, or proprietary ad and tracking SDKs.",[]],
      ["Gửi app lên kho","Submitting an app","Để mô tả và ảnh trong repo của bạn, gắn tag cho bản phát hành, rồi mở merge request thêm file metadata vào `fdroiddata` trên GitLab.","Keep descriptions and screenshots in your own repo, tag the release, then open a merge request that adds a metadata file to `fdroiddata` on GitLab.",[["fastlane/metadata/android/en-US/\n  short_description.txt\n  full_description.txt\n  images/icon.png\n  images/phoneScreenshots/1.png\n  changelogs/12.txt","","text"],["git tag v1.2.0 && git push origin v1.2.0","","sh"]]],
      ["Dựng repo riêng","Hosting your own repo","App không vào được kho chính vẫn phát qua repo riêng: bỏ APK vào thư mục `repo` rồi đưa lên một web server. Android đang siết xác minh developer từ 30/09/2026, bắt đầu ở Brazil, Indonesia, Singapore, Thái Lan, nên hãy theo dõi quy định này khi phát app ngoài Google Play.","Apps that can't join the main repo can use their own: put APKs in the `repo` folder and upload it to a web server. Android began enforcing developer verification on 30 Sep 2026, starting in Brazil, Indonesia, Singapore and Thailand, so follow those rules when distributing outside Google Play.",[["fdroid init\ncp app-release.apk repo/\nfdroid update -c\nfdroid deploy","","sh"]]]
    ]]
  ],
  "chrome-web-store": [
    ["Đăng extension lên Chrome Web Store", "Publishing on the Chrome Web Store", [
      ["Chuẩn bị gói","Preparing the package","Đăng ký developer, trả phí một lần và bật xác minh 2 bước. File `manifest.json` phải nằm ở gốc zip, kèm icon 128px.","Register as a developer, pay the one-time fee and turn on 2-Step Verification. `manifest.json` must sit at the root of the zip, with a 128px icon.",[["{\n  \"manifest_version\": 3,\n  \"name\": \"Reading time\",\n  \"version\": \"1.2.0\",\n  \"icons\": { \"128\": \"icon128.png\" },\n  \"permissions\": [\"activeTab\", \"scripting\"]\n}",""],["cd dist && zip -r ../extension.zip .","","sh"]]],
      ["Qua được khâu duyệt","Getting through review","Ghi rõ vì sao cần từng quyền và extension thu thập dữ liệu gì. Hay bị từ chối vì xin quyền thừa, tải code từ xa, hoặc mô tả không khớp với việc nó làm.","Explain why each permission is needed and what data you collect. Common rejections: extra permissions, remotely hosted code, or a description that doesn't match what it does.",[]],
      ["Đăng từ CI","Publishing from CI","API nhận file zip rồi gửi duyệt, hợp để chạy sau mỗi tag. Token để trong secret của CI, không để trong repo.","The API takes a zip and submits it for review, which suits a run after every tag. Keep the token in CI secrets, not in the repo.",[["API=https://chromewebstore.googleapis.com\nITEM=publishers/$PUBLISHER_ID/items/$EXTENSION_ID\n\ncurl -H \"Authorization: Bearer $TOKEN\" -X POST -T extension.zip \"$API/upload/v2/$ITEM:upload\"\ncurl -H \"Authorization: Bearer $TOKEN\" -X POST \"$API/v2/$ITEM:publish\"","","sh"]]]
    ]]
  ],
  "steam": [
    ["Phát hành trên Steam", "Publishing on Steam", [
      ["Từ đăng ký tới ngày ra mắt", "From sign-up to launch",
        "Phí Steam Direct 100 USD cho mỗi game, được trả lại sau khi đạt 1.000 USD doanh thu. Trang Coming Soon phải mở ít nhất hai tuần trước ngày phát hành. Mở càng sớm càng tốt để gom wishlist.",
        "Steam Direct costs 100 USD per game, returned after 1,000 USD in revenue. The Coming Soon page must be up at least two weeks before release. Open it as early as you can to gather wishlists.",
        []],
      ["Đẩy bản build", "Uploading builds",
        "SteamPipe chỉ gửi phần thay đổi. Đẩy lên branch beta để thử, rồi chuyển sang `default` trong Steamworks.",
        "SteamPipe uploads only what changed. Push to a beta branch for testing, then move it to `default` in Steamworks.",
        [[`"AppBuild"
{
  "AppID" "480"
  "Desc" "1.2.0"
  "ContentRoot" "..\\build\\"
  "BuildOutput" "..\\output\\"
  "SetLive" "beta"
  "Depots" { "481" { "FileMapping" { "LocalPath" "*" "DepotPath" "." "recursive" "1" } } }
}`, ""],
        [`steamcmd +login builder +run_app_build ../scripts/app_build.vdf +quit`, "", "sh"]]],
      ["Steamworks SDK", "The Steamworks SDK",
        "SDK cho achievement, lưu cloud, workshop, multiplayer. Gọi `SteamAPI_RunCallbacks` đều đặn, thiếu nó thì không nhận được phản hồi nào.",
        "The SDK provides achievements, cloud saves, workshop and multiplayer. Call `SteamAPI_RunCallbacks` regularly, or no responses arrive.",
        [[`if (SteamAPI_RestartAppIfNecessary(480)) return 1;
if (!SteamAPI_Init()) return 1;

SteamUserStats()->SetAchievement("FIRST_WIN");
SteamUserStats()->StoreStats();

while (running) { SteamAPI_RunCallbacks(); update(); }
SteamAPI_Shutdown();`, ""]]]
    ]]
  ],
  "epic": [
    ["Phát hành trên Epic Games Store", "Publishing on the Epic Games Store", [
      ["Quy trình", "The process",
        "Đăng ký tổ chức trong Dev Portal, trả phí nộp game, rồi tạo sản phẩm, trang store và bản build. Epic duyệt nội dung trước khi mở bán. Nếu bán ở nhiều store, giữ cùng một bộ hình và mô tả để đỡ công cập nhật.",
        "Register an organisation in the Dev Portal, pay the submission fee, then create the product, store page and build. Epic reviews the content before it goes on sale. If you sell on several stores, keep one set of images and copy to save work.",
        []],
      ["Đẩy bản build", "Uploading builds",
        "BuildPatchTool tải lên theo từng phần thay đổi. Khóa bí mật nên truyền qua biến môi trường.",
        "BuildPatchTool uploads only changed chunks. Pass the client secret through an environment variable.",
        [[`BuildPatchTool -mode=UploadBinary \\
  -OrganizationId="<org>" -ProductId="<product>" -ArtifactId="<artifact>" \\
  -ClientId="<client>" -ClientSecretEnvVar=EPIC_CLIENT_SECRET \\
  -BuildRoot="./build" -CloudDir="./cloud" \\
  -BuildVersion="1.2.0-win" -AppLaunch="Game.exe" -AppArgs=""`, "", "sh"]]],
      ["Epic Online Services", "Epic Online Services",
        "EOS cho lobby, matchmaking, achievement, chống gian lận và chạy được trên mọi nền tảng, kể cả game bán ở Steam. Tách product cho dev và bản thật để dữ liệu không lẫn.",
        "EOS offers lobbies, matchmaking, achievements and anti-cheat on any platform, including games sold on Steam. Separate development from live so data doesn't mix.",
        []]
    ]]
  ],
  "itch": [
    ["Phát hành trên itch.io", "Publishing on itch.io", [
      ["Đăng game HTML5", "Uploading an HTML5 game",
        "Nén thư mục build có `index.html` ở gốc, tải lên rồi chọn chơi trong trình duyệt. Đường dẫn trong game phải là tương đối, và phân biệt hoa thường.",
        "Zip the build with `index.html` at the root, upload it and choose to play in the browser. Paths must be relative and are case-sensitive.",
        [[`cd dist && zip -r ../game.zip .`, "", "sh"]]],
      ["butler", "butler",
        "butler chỉ đẩy phần thay đổi. Mỗi nền tảng một channel, tên channel giúp itch nhận ra hệ điều hành.",
        "butler pushes only differences. Use one channel per platform; its name tells itch which OS it's for.",
        [[`butler login
butler push dist an/my-game:html5 --userversion 1.2.0
butler push build/win an/my-game:windows
butler status an/my-game`, "", "sh"]]],
      ["Trang game và bản thử", "The page and playtests",
        "Để trang ở chế độ Restricted kèm mật khẩu hoặc key khi cần thử kín. GIF gameplay ngắn ở đầu trang có ích hơn mô tả dài. Devlog giúp người theo dõi biết có bản mới.",
        "Keep the page Restricted with a password or keys for closed tests. A short gameplay GIF at the top helps more than long text. Devlogs tell followers about new versions.",
        []]
    ]]
  ],
  "chrome": [
    ["Làm web trên Chromium", "Developing with Chromium", [
      ["DevTools", "DevTools",
        "Elements sửa CSS trực tiếp, Network xem từng request, Performance ghi lại việc gì làm trang giật. Tắt cache trong Network khi đang phát triển.",
        "Elements edits CSS live, Network shows each request and Performance records what makes a page stutter. Disable the cache in Network while developing.",
        [[`Ctrl+Shift+C   pick an element        Ctrl+Shift+P   command menu
$0             the selected element   $$("a")        query all
copy(obj)      copy to the clipboard  Esc            console drawer`, "", "text"]]],
      ["Core Web Vitals", "Core Web Vitals",
        "LCP dưới 2,5 giây, INP dưới 200 ms, CLS dưới 0,1. Lighthouse đo trên máy bạn, còn số liệu người dùng thật nằm trong báo cáo CrUX.",
        "LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Lighthouse measures on your machine; real user data is in the CrUX report.",
        [[`import { onCLS, onINP, onLCP } from "web-vitals";

const send = (metric) => navigator.sendBeacon("/vitals", JSON.stringify(metric));
onLCP(send); onINP(send); onCLS(send);`, ""],
        [`npx lighthouse https://example.com --view`, "", "sh"]]],
      ["Extension", "Extensions",
        "Manifest V3 dùng service worker thay cho trang nền. Nạp thử ở `chrome://extensions` bằng Load unpacked. Xin ít quyền nhất, `activeTab` thường là đủ.",
        "Manifest V3 uses a service worker instead of a background page. Load it at `chrome://extensions` with Load unpacked. Request few permissions: `activeTab` is often enough.",
        [[`{
  "manifest_version": 3,
  "name": "Reading time",
  "version": "1.0",
  "permissions": ["activeTab", "scripting"],
  "action": { "default_title": "Count words" },
  "background": { "service_worker": "background.js" }
}`, ""]]]
    ]]
  ],
  "safari": [
    ["Làm web cho WebKit", "Developing for WebKit", [
      ["Web Inspector", "Web Inspector",
        "Bật menu Develop trong phần Advanced của Settings. Trên iPhone bật Web Inspector rồi cắm cáp vào Mac để debug trang đang mở. Không có Mac thì dùng dịch vụ máy thật trên cloud.",
        "Turn on the Develop menu under Advanced in Settings. On an iPhone enable Web Inspector and connect it to a Mac to debug the open page. Without a Mac, use a cloud service with real devices.",
        []],
      ["Lỗi hay gặp trên iPhone", "Common iPhone issues",
        "Dùng `dvh` thay `vh` vì thanh địa chỉ co giãn. Ô nhập có chữ dưới 16px khiến trang tự phóng to. Video tự chạy cần `muted` và `playsinline`.",
        "Use `dvh` instead of `vh`, since the address bar resizes. Inputs under 16px make the page zoom in. Autoplaying video needs `muted` and `playsinline`.",
        [[`.screen { min-height: 100dvh; padding-bottom: env(safe-area-inset-bottom); }
input, select, textarea { font-size: 16px; }`, ""],
        [`<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<video autoplay muted loop playsinline src="intro.mp4"></video>`, ""]]],
      ["Web app trên màn hình chính", "Home Screen web apps",
        "Push chỉ chạy khi người dùng đã thêm trang vào màn hình chính, và phải xin quyền sau một lần bấm. Dữ liệu lưu bằng script có thể bị xóa sau bảy ngày không dùng.",
        "Push works only after the user adds the site to the Home Screen, and permission must be requested from a tap. Script-written storage may be deleted after seven days without use.",
        [[`{
  "name": "Shop",
  "start_url": "/",
  "display": "standalone",
  "icons": [{ "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }]
}`, ""]]]
    ]]
  ],
  "firefox": [
    ["Làm web cho Gecko", "Developing for Gecko", [
      ["Công cụ riêng", "Distinctive tools",
        "Inspector của Firefox vẽ rõ lưới Grid, Flexbox và cho biết vì sao một khai báo CSS không có tác dụng. Tab Fonts và Accessibility cũng chi tiết hơn.",
        "Firefox's Inspector draws Grid and Flexbox clearly and explains why a CSS declaration has no effect. Its Fonts and Accessibility panels are detailed too.",
        [[`Ctrl+Shift+C   pick an element     Ctrl+Shift+M   responsive mode
Ctrl+Shift+K   console             about:debugging   extensions, workers, phones`, "", "text"]]],
      ["Kiểm tra tương thích", "Compatibility checks",
        "Firefox dùng engine Gecko nên lộ ra chỗ code chỉ chạy trên Chromium. Kiểm tra tính năng thay vì kiểm tra tên trình duyệt.",
        "Firefox runs on Gecko, so it exposes code that works only in Chromium. Detect features, not browser names.",
        [[`@supports (animation-timeline: scroll()) {
  .bar { animation: grow linear; animation-timeline: scroll(); }
}`, ""],
        [`if ("startViewTransition" in document) document.startViewTransition(update);
else update();`, ""]]],
      ["Extension", "Extensions",
        "API dùng tên `browser` và trả về Promise. `web-ext` chạy thử, kiểm tra và đóng gói. Mọi extension phải được Mozilla ký mới cài được trên bản thường.",
        "The API uses the `browser` name and returns Promises. `web-ext` runs, lints and packages. Mozilla must sign every extension before regular Firefox will install it.",
        [[`npx web-ext run
npx web-ext lint
npx web-ext build`, "", "sh"]]]
    ]]
  ],
  "sentry": [
    ["Dùng Sentry", "Using Sentry", [
      ["Gửi lỗi", "Sending errors",
        "Khởi tạo sớm nhất có thể. DSN được phép công khai. Ghi `release` để biết lỗi bắt đầu từ bản nào.",
        "Initialise as early as possible. The DSN may be public. Set `release` to see which version introduced an error.",
        [[`import * as Sentry from "@sentry/browser";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  release: import.meta.env.VITE_COMMIT,
  environment: import.meta.env.MODE,
  tracesSampleRate: 0.1,
  beforeSend(event) {
    if (event.request?.headers) delete event.request.headers.Authorization;
    return event;
  }
});`, ""]]],
      ["Thêm ngữ cảnh", "Adding context",
        "Tag để lọc, context để đọc. Chỉ gửi id người dùng, không gửi email hay dữ liệu nhạy cảm nếu không cần.",
        "Tags are for filtering and context for reading. Send only a user id, not emails or sensitive data, unless you must.",
        [[`Sentry.setUser({ id: user.id });
Sentry.setTag("plan", user.plan);
try {
  await checkout(cart);
} catch (error) {
  Sentry.captureException(error, { extra: { cartId: cart.id } });
  throw error;
}`, ""]]],
      ["Source map", "Source maps",
        "Thiếu source map thì stack trace chỉ là code đã nén. Tải lên lúc build rồi xóa khỏi bản deploy.",
        "Without source maps, stack traces show minified code. Upload them at build time and drop them from the deployment.",
        [[`npx sentry-cli sourcemaps inject dist
npx sentry-cli sourcemaps upload --release "$COMMIT" dist
find dist -name "*.map" -delete`, "", "sh"]]]
    ]]
  ],
  "uptime-kuma": [
    ["Dùng Uptime Kuma", "Using Uptime Kuma", [
      ["Cài và đặt monitor", "Installing and adding monitors",
        "Chạy trên máy khác với server cần theo dõi, nếu không server chết thì không ai báo. Không đặt thư mục dữ liệu trên ổ mạng NFS vì SQLite dễ hỏng.",
        "Run it on a different machine from what you monitor, or nobody gets told when that server dies. Keep the data folder off NFS, since SQLite can get corrupted.",
        [[`docker run -d --restart=always -p 127.0.0.1:3001:3001 \\
  -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:2`, "", "sh"]]],
      ["Loại kiểm tra", "Kinds of checks",
        "Kiểm tra từ khóa trong trang chắc hơn chỉ xem mã 200. Đặt vài lần thử lại để tránh báo nhầm. Bật cảnh báo chứng chỉ sắp hết hạn.",
        "Checking for a keyword is stronger than checking for a 200. Add a few retries to avoid false alarms. Turn on certificate expiry warnings.",
        [[`HTTP keyword   https://shop.example.com        "Add to cart"
TCP port       db.internal:5432
DNS            example.com  A
Push           cron job calls the URL when it finishes`, "", "text"]]],
      ["Theo dõi cron", "Monitoring cron jobs",
        "Loại Push làm ngược lại: tác vụ gọi về, quá giờ không gọi là báo động. Hợp cho sao lưu hằng đêm.",
        "Push works the other way round: the job calls in, and silence past the deadline raises an alert. It suits nightly backups.",
        [[`0 3 * * * /srv/backup.sh && curl -fsS "https://status.example.com/api/push/<token>?status=up"`, "", "sh"]]]
    ]]
  ],
  "prometheus": [
    ["Dùng Prometheus", "Using Prometheus", [
      ["Thu thập số liệu", "Collecting metrics",
        "Prometheus tự kéo số liệu từ `/metrics`. Counter chỉ tăng, gauge lên xuống, histogram đo phân bố. Không dùng id người dùng làm label vì mỗi giá trị tạo một chuỗi dữ liệu mới.",
        "Prometheus pulls metrics from `/metrics`. Counters only rise, gauges go both ways and histograms measure distributions. Never use a user id as a label, since each value creates a new series.",
        [[`import client from "prom-client";
client.collectDefaultMetrics();
const seconds = new client.Histogram({
  name: "http_request_duration_seconds", help: "Request time",
  labelNames: ["method", "route", "status"], buckets: [0.05, 0.1, 0.3, 1, 3]
});
app.get("/metrics", async (_, res) => res.type(client.register.contentType).send(await client.register.metrics()));`, ""],
        [`scrape_configs:
  - job_name: api
    scrape_interval: 15s
    static_configs: [{ targets: ["api:3000"] }]`, ""]]],
      ["PromQL", "PromQL",
        "Counter phải đi qua `rate` trước khi `sum`. Xem phần trăm người dùng chậm bằng quantile, không xem trung bình.",
        "Apply `rate` to a counter before `sum`. Look at quantiles rather than averages to see slow users.",
        [[`sum by (route) (rate(http_request_duration_seconds_count[5m]))

sum(rate(http_request_duration_seconds_count{status=~"5.."}[5m]))
  / sum(rate(http_request_duration_seconds_count[5m]))

histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))`, ""]]],
      ["Cảnh báo", "Alerts",
        "Báo theo điều người dùng cảm nhận được, như tỉ lệ lỗi, thay vì CPU cao. `for` tránh báo động vì một cú nhảy ngắn. Alertmanager lo gom nhóm và gửi đi.",
        "Alert on what users feel, such as the error rate, rather than high CPU. `for` avoids firing on a brief spike. Alertmanager handles grouping and delivery.",
        [[`groups:
  - name: api
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_request_duration_seconds_count{status=~"5.."}[5m]))
            / sum(rate(http_request_duration_seconds_count[5m])) > 0.05
        for: 10m
        labels: { severity: page }
        annotations: { summary: "More than 5% of requests fail" }`, ""],
        [`promtool check config prometheus.yml
promtool check rules alerts.yml`, "", "sh"]]]
    ]]
  ],
  "grafana": [
    ["Dùng Grafana", "Using Grafana", [
      ["Data source và dashboard", "Data sources and dashboards",
        "Grafana không lưu số liệu, nó truy vấn Prometheus, Loki, PostgreSQL và nhiều nguồn khác. Mỗi dashboard nên trả lời một câu hỏi, chỉ số quan trọng nằm trên cùng.",
        "Grafana doesn't store metrics: it queries Prometheus, Loki, PostgreSQL and more. Each dashboard should answer one question, with key numbers at the top.",
        [[`Row 1   requests per second, error rate, p95 latency
Row 2   the same, split by route
Row 3   CPU, memory, database connections`, "", "text"]]],
      ["Biến", "Variables",
        "Biến cho một dashboard dùng chung nhiều service. `$__rate_interval` tự chọn khoảng phù hợp với mức zoom.",
        "Variables let one dashboard serve many services. `$__rate_interval` picks a window that fits the zoom level.",
        [[`label_values(up, job)

sum by (route) (rate(http_request_duration_seconds_count{job="$job"}[$__rate_interval]))`, ""]]],
      ["Cấu hình bằng file", "Configuration as files",
        "Khai data source và dashboard bằng file rồi commit, dựng lại server là có ngay. Dashboard chỉ sửa trên giao diện dễ bị mất.",
        "Declare data sources and dashboards in files and commit them, so a rebuilt server has everything. Dashboards edited only in the UI are easy to lose.",
        [[`# provisioning/datasources/prometheus.yml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    url: http://prometheus:9090
    isDefault: true`, ""],
        [`docker run -d -p 127.0.0.1:3000:3000 -v grafana:/var/lib/grafana \\
  -v ./provisioning:/etc/grafana/provisioning grafana/grafana`, "", "sh"]]]
    ]]
  ],
  "google-analytics": [
    ["Dùng Google Analytics", "Using Google Analytics", [
      ["Gắn thẻ và sự kiện", "The tag and events",
        "GA4 ghi mọi thứ dưới dạng sự kiện. Dùng tên sự kiện Google gợi ý khi có, vì báo cáo có sẵn dựa vào đó.",
        "GA4 records everything as events. Use Google's recommended event names where they exist, since built-in reports depend on them.",
        [[`<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", "G-XXXXXXX");
</script>`, ""],
        [`gtag("event", "add_to_cart", { currency: "USD", value: 25, items: [{ item_id: "A1", item_name: "Mouse" }] });`, ""]]],
      ["Đồng ý và dữ liệu cá nhân", "Consent and personal data",
        "Với người dùng ở châu Âu phải có sự đồng ý trước. Consent Mode để mặc định là từ chối, rồi cập nhật khi người dùng chọn. Không gửi email hay tên vào sự kiện hoặc URL.",
        "Users in Europe must consent first. Default Consent Mode to denied and update it when they choose. Never send emails or names in events or URLs.",
        [[`gtag("consent", "default", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
acceptButton.onclick = () => gtag("consent", "update", { analytics_storage: "granted" });`, ""]]],
      ["Kiểm tra và phân tích sâu", "Debugging and deeper analysis",
        "DebugView hiện sự kiện gần như ngay lập tức, báo cáo thường trễ một ngày. Muốn dữ liệu thô thì nối BigQuery từ sớm, vì dữ liệu cũ không được chép ngược lại.",
        "DebugView shows events almost immediately, while reports can lag a day. Link BigQuery early for raw data, because past data isn't backfilled.",
        [[`SELECT event_name, COUNT(*) AS n, COUNT(DISTINCT user_pseudo_id) AS users
FROM \`shop.analytics_123.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20260501' AND '20260531'
GROUP BY event_name ORDER BY n DESC;`, ""]]]
    ]]
  ]
};
