// Nội dung của trang đọc kỹ.
// D(cách hoạt động, lưu ý thực tế, how it works, in practice, [tên đoạn code, code]) - đoạn code có thể bỏ.
const D = (howVi, noteVi, howEn, noteEn, code) => ({ vi: [howVi, noteVi], en: [howEn, noteEn], code });

const DEEP = {
  "muse-glimmer": D("Bản nén được train bằng cách học theo bản gốc ngay trong lúc nén, nên mất ít chất lượng: Meta đo được khoảng 1 đến 2%. Một model nháp nhỏ đi kèm đoán trước vài token để chạy nhanh hơn.",
    "`reasoning_effort` mặc định là `xhigh`, hạ xuống `low` cho câu hỏi đơn giản để đỡ chờ. Context càng dài càng tốn VRAM, nên đừng mở hết 1 triệu token trên máy cá nhân.",
    "The quantized versions were trained to imitate the original while being compressed, so little quality is lost: Meta measured about 1 to 2%. A small draft model guesses a few tokens ahead to speed things up.",
    "`reasoning_effort` defaults to `xhigh`; use `low` for simple questions to wait less. Longer context takes more VRAM, so don't open the full 1 million tokens on a personal machine."),
  "gpt-oss": D("Cả hai là MoE: bản 20b có 21 tỉ tham số nhưng mỗi token chỉ dùng 3,6 tỉ, nên chạy nhanh so với cỡ của nó. Trọng số được nén sẵn ở 4 bit ngay từ hãng.",
    "Model được train theo định dạng hội thoại harmony. Ollama, vLLM tự lo phần này, còn nếu gọi `model.generate` trực tiếp thì phải áp chat template. Phần suy nghĩ hiện ra đầy đủ, dùng để debug, đừng cho khách xem.",
    "Both are MoE: the 20b has 21 billion parameters but uses 3.6 billion per token, so it's fast for its size. The weights ship already compressed to about 4 bits.",
    "The models were trained on the harmony chat format. Ollama and vLLM handle it, but if you call `model.generate` directly you must apply the chat template. The full reasoning is visible for debugging; don't show it to users."),
  "minimax": D("Attention thường tốn kém dần khi văn bản dài ra. MiniMax dùng attention thưa, mỗi token chỉ nhìn một phần văn bản, nên đọc 1 triệu token nhẹ hơn hẳn đời M2.",
    "Đọc giấy phép trước khi tự host: bản M3 đòi ghi Built with MiniMax M3, gửi thông báo cho hãng khi dùng thương mại, và xin phép nếu doanh thu trên 20 triệu USD mỗi năm.",
    "Normal attention gets costly as text grows. MiniMax uses sparse attention, where each token looks at only part of the text, so 1 million tokens cost far less than with M2.",
    "Read the licence before hosting: M3 asks you to show Built with MiniMax M3, notify the company of commercial use, and get permission above 20 million USD in yearly revenue."),
  "hy": D("Trong 220 tỉ tham số có khoảng 64 tỉ là bảng tra Engram: các cụm hai, ba từ hay gặp được lưu sẵn để tra, thay vì tính lại. Phần còn lại là MoE, mỗi token chỉ bật 16 trong 512 chuyên gia.",
    "Bản INT4 đỡ tốn bộ nhớ hơn, và lệnh mẫu của hãng dùng 8 GPU. Câu hỏi đơn giản thì đặt mức suy nghĩ `no_think` để trả lời ngay.",
    "About 64 of its 220 billion parameters are an Engram lookup table: common two- and three-token phrases are stored and looked up instead of recomputed. The rest is MoE, with 16 of 512 experts active per token.",
    "The INT4 version takes less memory, and Tencent's sample command uses 8 GPUs. For simple questions, set the effort to `no_think` for an immediate answer."),
  "kimi": D("Kimi là MoE cỡ 3 nghìn tỉ tham số: mỗi token chỉ kích hoạt một phần nhỏ các chuyên gia, nhưng toàn bộ trọng số vẫn phải nằm trong bộ nhớ của cụm máy. Khi trả lời, model suy nghĩ trước, mức suy nghĩ chỉnh bằng `reasoning_effort`.",
    "`reasoning_effort` mặc định là `max`, hạ xuống `low` cho việc đơn giản để nhanh và rẻ hơn. Bán lại model dưới dạng API mà doanh thu cả năm trên 20 triệu USD thì phải ký thỏa thuận riêng với Moonshot, dùng nội bộ thì không cần.",
    "Kimi is a 3-trillion-class MoE: each token activates only a few experts, yet all the weights must sit in the cluster's memory. It thinks before answering, and `reasoning_effort` sets how much.",
    "`reasoning_effort` defaults to `max`; lower it to `low` on simple jobs for speed and cost. Reselling the model as an API with over 20 million USD in yearly revenue needs a separate agreement with Moonshot; internal use does not."),
  "glm": D("Bản Flash là MoE kết hợp hai kiểu attention, thưa và tuyến tính, nên đọc văn bản dài đỡ tốn hơn. GLM-5.4 đổi sang kiến trúc Loop Transformer để đạt chất lượng của model lớn hơn nhiều với ít tham số hơn.",
    "Xem giấy phép ở từng bản: GLM-5.2 và GLM-5.3-Flash là MIT, GLM-5.3 và GLM-5.4 dùng giấy phép riêng. `reasoning_effort` của Flash mặc định là `max`, muốn nhanh thì đặt `low`.",
    "Flash is an MoE mixing sparse and linear attention, which makes long inputs cheaper. GLM-5.4 moves to a Loop Transformer design to match much larger models with fewer parameters.",
    "Check the licence of each version: GLM-5.2 and GLM-5.3-Flash are MIT, while GLM-5.3 and GLM-5.4 have their own. Flash defaults `reasoning_effort` to `max`; set `low` for speed."),
  "mistral": D("Mistral phổ biến kiểu MoE từ sớm với Mixtral năm 2023. Các bản lớn hiện nay vẫn là MoE: Mistral Large 4 có khoảng 1.000 tỉ tham số nhưng mỗi token chỉ dùng khoảng 50 tỉ.",
    "Đọc giấy phép trước khi đưa vào sản phẩm: Mistral Large 4 cho dùng thương mại, nhưng muốn bán lại dưới dạng API thì phải có giấy phép riêng. Máy cá nhân thì bắt đầu với Ministral 3 bản 8B.",
    "Mistral helped popularise MoE with Mixtral in 2023. Its large models still work that way: Mistral Large 4 has about 1 trillion parameters but uses around 50 billion per token.",
    "Read the licence before shipping: Mistral Large 4 allows commercial use, but reselling it as an API needs a separate licence. On a personal machine, start with the 8B Ministral 3."),
  "llama": D("Llama 1 đến 3 là model dense: token nào cũng dùng toàn bộ tham số. Llama 4 chuyển sang MoE nên cần nhiều bộ nhớ hơn hẳn. Vì ra sớm, cách đặt tên lớp và định dạng của Llama được nhiều dòng khác làm theo.",
    "Giấy phép yêu cầu ghi Built with Llama khi phát hành sản phẩm, và công ty trên 700 triệu người dùng mỗi tháng phải xin phép riêng. Làm mới thì cân nhắc Muse Glimmer 1.5 của Meta, bản 30B theo Apache-2.0.",
    "Llama 1 to 3 are dense: every token uses all parameters. Llama 4 moved to MoE and needs far more memory. Being early, its layer naming and layout were copied by many other families.",
    "The licence asks you to show Built with Llama when you ship a product, and companies with over 700 million monthly users need separate permission. For new work, consider Meta's Muse Glimmer 1.5, a 30B model under Apache-2.0."),
  "grok-api": D("Grok API nhận cùng kiểu request với OpenAI, nên chỉ cần đổi `base_url` và khóa. Model không tự biết tin tức sau lúc train, muốn có thì phải bật công cụ tìm kiếm trong request.",
    "Để key trong biến môi trường `XAI_API_KEY` ở server, không đưa vào code chạy trên trình duyệt hay lên Git. Giữ prompt dưới 200 nghìn token, vượt mức đó thì cả request bị tính giá cao hơn.",
    "The Grok API takes the same request shape as OpenAI, so you change only `base_url` and the key. The model knows nothing after its training date unless you turn on search tools in the request.",
    "Keep the key in an `XAI_API_KEY` environment variable on the server, never in browser code or Git. Keep prompts under 200 thousand tokens, since crossing that bills the whole request at the higher rate."),
  "model-studio": D("Mỗi vùng như Singapore, Bắc Kinh, Virginia có địa chỉ API và khóa riêng. Địa chỉ ở phần lớn các vùng chứa mã workspace của bạn. API nhận cùng kiểu request với OpenAI, nên chỉ cần đổi `base_url`, khóa và tên model.",
    "Để key trong biến môi trường `DASHSCOPE_API_KEY` ở server, không đưa vào code chạy trên trình duyệt hay lên Git. Bật Free Quota Only khi mới thử: hết phần miễn phí thì API báo lỗi thay vì tính tiền. Mục này mặc định tắt.",
    "Each region, such as Singapore, Beijing or Virginia, has its own API address and keys. In most regions the address contains your workspace ID. The API takes the same request shape as OpenAI, so you change only `base_url`, the key and the model name.",
    "Keep the key in a `DASHSCOPE_API_KEY` environment variable on the server, never in browser code or Git. Turn on Free Quota Only while trying things: when the free part runs out the API returns an error instead of billing you. It is off by default."),
  "openrouter": D("Tên model có dạng `hãng/model`. Một model có thể do nhiều nhà cung cấp chạy, OpenRouter chọn theo giá, tốc độ và độ ổn định. Tiền model tính đúng giá của nhà cung cấp, phí thu lúc nạp tiền.",
    "Để key trong biến môi trường `OPENROUTER_API_KEY` ở server, không đưa vào code chạy trên trình duyệt hay lên Git. OpenRouter mặc định không lưu nội dung prompt, nhưng nhà cung cấp phía sau có quy định riêng. Dữ liệu nhạy cảm thì đặt `data_collection` là `deny` hoặc bật `zdr`.",
    "Model names look like `company/model`. Several providers may run the same model, and OpenRouter picks by price, speed and reliability. Model use is billed at the provider's own price; the fee is taken when you add credit.",
    "Keep the key in an `OPENROUTER_API_KEY` environment variable on the server, never in browser code or Git. OpenRouter does not store prompt content by default, but the providers behind it have their own policies. For sensitive data set `data_collection` to `deny` or turn on `zdr`."),
  "claude-api": D("Mỗi request gửi cả hội thoại, vì Messages API không tự nhớ lượt trước. Tiền tính riêng cho token đầu vào và đầu ra, đầu ra đắt hơn. Prompt caching giảm giá phần đầu lặp lại giữa các request.",
    "Để key trong biến môi trường `ANTHROPIC_API_KEY` ở server, không đưa vào code chạy trên trình duyệt hay lên Git. Đặt giới hạn chi tiêu trước khi mở cho khách. Luôn xem `stop_reason` trước khi dùng câu trả lời, vì model có thể dừng giữa chừng hoặc từ chối.",
    "Every request sends the whole conversation, because the Messages API does not remember earlier turns. Input and output tokens are billed separately, and output costs more. Prompt caching discounts a prefix repeated between requests.",
    "Keep the key in an `ANTHROPIC_API_KEY` environment variable on the server, never in browser code or Git. Set a spending limit before opening it to users. Check `stop_reason` before using a reply, since the model may stop early or decline."),
  "openai-api": D("Responses API nhận `input` và trả về các bước model đã làm. Có thể nối lượt bằng `previous_response_id` thay vì gửi lại cả hội thoại, nhưng các lượt trước vẫn tính tiền như token đầu vào.",
    "Để key trong biến môi trường `OPENAI_API_KEY` ở server, không đưa vào code chạy trên trình duyệt hay lên Git. Đặt giới hạn chi tiêu trước khi mở cho khách. Bài cũ trên mạng hay dùng Chat Completions, code mới nên dùng Responses.",
    "The Responses API takes an `input` and returns the steps the model took. You can link turns with `previous_response_id` instead of resending the conversation, though earlier turns are still billed as input tokens.",
    "Keep the key in an `OPENAI_API_KEY` environment variable on the server, never in browser code or Git. Set a spending limit before opening it to users. Older tutorials use Chat Completions; prefer Responses for new code."),
  "gemini-api": D("Interactions API lưu lượt trước ở phía Google, bạn nối tiếp bằng `previous_interaction_id`. Key gắn với một project Google Cloud, nơi tính hạn mức và chi phí. Token suy nghĩ của model cũng tính tiền.",
    "Để key trong biến môi trường `GEMINI_API_KEY` ở server, không đưa vào code chạy trên trình duyệt hay lên Git. Nhiều bài cũ dùng `generate_content` hoặc gói `google-generativeai`, code mới nên dùng `google-genai`. Kiểm tra tên model còn hoạt động trước khi chép.",
    "The Interactions API keeps earlier turns on Google's side, and you continue with `previous_interaction_id`. A key belongs to a Google Cloud project, where limits and costs are counted. The model's thinking tokens are billed too.",
    "Keep the key in a `GEMINI_API_KEY` environment variable on the server, never in browser code or Git. Many older posts use `generate_content` or the `google-generativeai` package; use `google-genai` for new code. Check that a model name is still active before copying it."),
  notepadpp: D("Scintilla lo phần hiển thị, tô màu bằng lexer theo từng ngôn ngữ, không phân tích ngữ nghĩa. Session giữ cả tab chưa lưu để mở lại lần sau. Plugin là file DLL nạp vào cùng tiến trình.",
    "Cuối năm 2025 kênh cập nhật từng bị chiếm để phát file độc, nên hãy tải từ trang chính thức và dùng bản 8.9.2 trở lên. Sửa script cho Linux thì đổi xuống dòng sang LF trước khi lưu.",
    "Scintilla does the rendering and colours text with a per-language lexer, with no semantic analysis. Sessions keep even unsaved tabs for next time. Plugins are DLLs loaded into the same process.",
    "In late 2025 its update channel was hijacked to serve malicious files, so download from the official site and use 8.9.2 or newer. When editing scripts for Linux, convert line endings to LF before saving."),
  nano: D("nano nạp cả file vào bộ nhớ và chỉ ghi ra đĩa khi bạn lưu. Tô màu dựa trên regex khai báo trong file .nanorc, không phân tích cú pháp thật.",
    "File của hệ thống nên mở bằng sudoedit thay vì sudo nano, để editor không chạy với quyền root. Chép file cấu hình ra bản dự phòng trước khi sửa.",
    "nano loads the whole file into memory and writes to disk only when you save. Colouring uses regexes declared in .nanorc files, not real parsing.",
    "Open system files with sudoedit instead of sudo nano, so the editor itself does not run as root. Copy a config file before you change it."),
  devcpp: D("Dev-C++ chỉ là lớp giao diện: nó gọi g++ để biên dịch và gdb để debug, còn project thì sinh ra một Makefile. Bản 6.3 đi kèm TDM-GCC 9.2, hỗ trợ C++17 và một phần C++20.",
    "Nên bật -Wall và chọn chuẩn C++ trong Tools, Compiler Options. Đặt thư mục code ở đường dẫn không dấu, không khoảng trắng để tránh lỗi lạ. Lưu file .cpp chứ không phải .c khi viết C++.",
    "Dev-C++ is only the front end: it calls g++ to compile and gdb to debug, and generates a Makefile for projects. Version 6.3 ships TDM-GCC 9.2, with C++17 and part of C++20.",
    "Turn on -Wall and pick the C++ standard under Tools, Compiler Options. Keep code in a path without accents or spaces to avoid odd errors. Save C++ files as .cpp, not .c."),
  codeblocks: D("Project lưu trong file .cbp dạng XML, mỗi build target có cờ riêng. Hệ build có sẵn gọi thẳng compiler, không cần Makefile. Bản 25.03 cho Windows có kiểu cài kèm GCC 14.2.",
    "Trên Windows hãy tải file có chữ mingw trong tên, nếu không sẽ thiếu compiler. Muốn debug thì tạo project, vì debugger không chạy với file lẻ.",
    "Projects live in an XML .cbp file, and each build target has its own flags. The built-in build system calls the compiler directly, with no Makefile. Version 25.03 for Windows has an installer that includes GCC 14.2.",
    "On Windows download the file with mingw in its name, or you will have no compiler. Create a project if you want to debug, because the debugger does not work on loose files."),
  rstudio: D("RStudio không chứa R mà gọi bản R đã cài trên máy, nên đổi phiên bản R thì không phải cài lại IDE. Mỗi cửa sổ giữ một phiên R: biến còn đó cho tới khi khởi động lại phiên. Bản desktop dựng trên Electron.",
    "Tạo Project cho mỗi việc để đường dẫn luôn tính từ thư mục gốc, thay cho setwd(). Tắt mục lưu và nạp lại .RData, rồi khởi động lại phiên và chạy lại từ đầu trước khi gửi kết quả cho ai. Khóa phiên bản package bằng renv.",
    "RStudio doesn't include R; it calls the R installed on your machine, so changing R versions needs no IDE reinstall. Each window keeps one R session: variables stay until the session restarts. The desktop version is built on Electron.",
    "Create a Project per task so paths start from its root, instead of calling setwd(). Turn off saving and restoring .RData, then restart the session and rerun everything before sharing results. Lock package versions with renv.",
    ["analysis.R", "scores <- c(7, 9, 5, 8)\nmean(scores)\nsummary(scores)\nhist(scores)   # opens in the Plots pane"]),
  spyder: D("Spyder chạy code của bạn trong một kernel IPython riêng, tách khỏi IDE, nên code treo thì chỉ cần khởi động lại kernel. Variable Explorer hỏi kernel đó về các biến rồi hiện thành bảng.",
    "Dùng bản cài độc lập từ trang chủ, rồi trỏ Spyder tới environment của dự án. Environment đó cần có gói spyder-kernels đúng phiên bản. Khởi động lại kernel và chạy cả file trước khi tin vào kết quả.",
    "Spyder runs your code in a separate IPython kernel, apart from the IDE, so if code hangs you only restart the kernel. The Variable Explorer asks that kernel for its variables and shows them as tables.",
    "Use the standalone installer from the website, then point Spyder at your project's environment. That environment needs a matching version of spyder-kernels. Restart the kernel and run the whole file before trusting a result."),
  thonny: D("Thonny chạy code của bạn trong một tiến trình Python riêng. Khi chạy từng bước, nó dựa vào cây cú pháp để dừng ở từng biểu thức chứ không chỉ từng dòng, rồi thay biểu thức bằng giá trị ngay trước mắt. Mỗi lần gọi hàm mở một cửa sổ riêng.",
    "Bật View, Variables để thấy biến. Ctrl+F5 chạy từng bước, F6 bước lớn, F7 bước nhỏ. Cài package bằng Tools, Manage packages. Khi chương trình có nhiều file hoặc cần Git thì chuyển sang VS Code.",
    "Thonny runs your code in a separate Python process. When stepping, it uses the syntax tree to stop at each expression rather than each line, replacing expressions with their values as you watch. Every function call opens its own window.",
    "Turn on View, Variables to see variables. Ctrl+F5 steps through the program, with F6 for a big step and F7 for a small one. Install packages from Tools, Manage packages. Move to VS Code once a program has many files or needs Git."),
  colab: D("Mỗi notebook được cấp một máy ảo Linux riêng, cài sẵn NumPy, pandas, PyTorch và nhiều thư viện khác. Trình duyệt chỉ hiển thị, còn kernel chạy trên máy ảo đó. Notebook nằm ở Google Drive nên vẫn còn khi máy ảo bị xóa, còn biến và file tạm thì mất.",
    "Đặt mọi lệnh cài ở ô đầu tiên vì phiên sau phải cài lại. Train lâu thì lưu checkpoint vào Drive đều đặn. Để API key trong mục Secrets, đừng viết thẳng vào ô vì chia sẻ notebook là lộ. Không dùng GPU thì đổi về CPU để khỏi tốn lượt.",
    "Each notebook gets its own Linux virtual machine with NumPy, pandas, PyTorch and many other libraries installed. The browser only displays; the kernel runs on that machine. The notebook lives in Google Drive, so it survives when the machine is deleted, while variables and temporary files don't.",
    "Put all installs in the first cell, since each new session starts over. For long training, save checkpoints to Drive regularly. Keep API keys in Secrets rather than in a cell, because sharing the notebook would leak them. Switch back to CPU when you don't need the GPU, to save your quota."),
  jupyter: D("Trình duyệt nói chuyện với Jupyter Server, server chuyển code tới kernel qua ZeroMQ. Biến nằm trong bộ nhớ của kernel nên vẫn còn khi bạn xóa ô đã tạo ra nó. File .ipynb là JSON chứa cả code lẫn kết quả.",
    "Trước khi chia sẻ, chạy Restart Kernel and Run All Cells để chắc notebook chạy lại được từ đầu. Xóa output trước khi commit, vì kết quả có thể chứa dữ liệu nhạy cảm. Đừng mở server ra Internet mà bỏ token.",
    "The browser talks to Jupyter Server, which passes code to the kernel over ZeroMQ. Variables live in the kernel's memory, so they remain even if you delete the cell that made them. The .ipynb file is JSON holding both code and output.",
    "Before sharing, use Restart Kernel and Run All Cells to be sure the notebook runs from scratch. Clear outputs before committing, since they may hold sensitive data. Never expose the server to the Internet with the token turned off."),
  bash: D("Shell tách dòng lệnh thành từng từ, thay biến và wildcard, rồi tạo process con để chạy chương trình. Dấu | nối stdout của lệnh trước vào stdin của lệnh sau. Mỗi lệnh trả về exit code, 0 là thành công.",
    "Luôn đặt biến trong dấu nháy kép, nếu không tên file có dấu cách sẽ bị tách. Mở đầu script bằng set -euo pipefail để dừng khi có lỗi, và kiểm tra bằng ShellCheck.",
    "The shell splits a command line into words, expands variables and wildcards, then creates child processes to run programs. A | connects one command's stdout to the next one's stdin. Every command returns an exit code, where 0 means success.",
    "Always put variables in double quotes, or file names with spaces will split. Start scripts with set -euo pipefail so they stop on errors, and check them with ShellCheck.",
    ["backup.sh", `#!/usr/bin/env bash
set -euo pipefail

src="/srv/app1/data"
dest="/backup/app1-$(date +%F).tar.gz"

tar -czf "$dest" "$src"
echo "Saved $dest"`]),
  zsh: D("Khi mở, Zsh đọc .zshrc để nạp alias, plugin và prompt. Hệ thống completion biết tham số của từng lệnh. Khác Bash, biến không đặt trong nháy sẽ không bị tách theo dấu cách theo mặc định.",
    "Script có shebang bash thì vẫn chạy bằng Bash dù bạn đang dùng Zsh. Trên macOS, thêm PATH vào .zshrc hoặc .zprofile, không phải .bashrc.",
    "On startup Zsh reads .zshrc to load aliases, plugins and the prompt. Its completion system knows each command's arguments. Unlike Bash, unquoted variables aren't split on spaces by default.",
    "A script with a bash shebang still runs in Bash even if you use Zsh. On macOS, add PATH entries to .zshrc or .zprofile, not .bashrc.",
    ["~/.zshrc", `autoload -Uz compinit && compinit

export PATH="$HOME/.local/bin:$PATH"
alias gs="git status"
setopt HIST_IGNORE_ALL_DUPS`]),
  pwsh: D("PowerShell chạy trên .NET. Cmdlet đặt tên theo dạng Verb-Noun và đẩy object qua pipeline, nên lệnh sau đọc thẳng thuộc tính của lệnh trước. Kết quả chỉ được định dạng thành chữ khi in ra màn hình.",
    "Dùng Get-Member để xem object có thuộc tính gì. Mặc định lỗi của cmdlet không dừng script, đặt $ErrorActionPreference = 'Stop' để dừng. Đừng tắt execution policy cho cả máy chỉ để chạy một script.",
    "PowerShell runs on .NET. Cmdlets follow a Verb-Noun pattern and push objects through the pipeline, so the next command reads properties directly. Results become text only when displayed.",
    "Use Get-Member to see an object's properties. Cmdlet errors don't stop a script by default; set $ErrorActionPreference = 'Stop'. Don't disable execution policy machine-wide just to run one script.",
    ["PowerShell", `Get-Process |
  Where-Object { $_.WorkingSet64 -gt 200MB } |
  Sort-Object WorkingSet64 -Descending |
  Select-Object -First 5 Name, Id`]),
  curl: D("curl phân giải tên miền, mở kết nối TCP hoặc QUIC, bắt tay TLS rồi gửi request và ghi phần body ra stdout. Phần lõi libcurl được nhúng trong rất nhiều phần mềm khác.",
    "Mặc định curl trả exit code 0 cả khi gặp HTTP 500, nên trong script hãy thêm --fail. Không dùng -k ở production vì nó bỏ kiểm tra chứng chỉ. Đọc script trước khi chạy kiểu curl | bash.",
    "curl resolves the domain, opens a TCP or QUIC connection, performs the TLS handshake, sends the request and writes the body to stdout. Its core, libcurl, is embedded in many other programs.",
    "By default curl exits 0 even on HTTP 500, so add --fail in scripts. Never use -k in production, since it skips certificate checks. Read a script before running it with curl | bash.",
    ["Terminal", `curl -i https://api.example.com/health

curl --fail --silent --show-error \\
  -X POST https://api.example.com/items \\
  -H "Content-Type: application/json" \\
  -d '{"name":"ticket","price":170}'`]),
  jq: D("jq là một ngôn ngữ nhỏ: mỗi filter nhận một giá trị JSON và cho ra không, một hoặc nhiều giá trị. Các filter nối với nhau bằng dấu | bên trong biểu thức.",
    "Dùng -r khi cần chuỗi không có dấu nháy. Truyền biến shell bằng --arg thay vì ghép chuỗi. Dùng -e để exit code phản ánh kết quả null hoặc false.",
    "jq is a small language: each filter takes a JSON value and produces zero, one or many values. Filters are chained with | inside the expression.",
    "Use -r when you need strings without quotes. Pass shell variables with --arg instead of joining strings. Use -e so the exit code reflects null or false.",
    ["Terminal", `curl -s https://api.example.com/users |
  jq -r '.[] | select(.active) | .email'

jq --arg v "1.4.0" '.version = $v' package.json`]),
  ssh: D("Hai bên trao đổi khóa để tạo kênh mã hóa, client kiểm tra host key của server với known_hosts. Sau đó bạn chứng minh danh tính bằng private key, còn server chỉ giữ public key trong authorized_keys.",
    "Private key không bao giờ rời máy và nên có passphrase. Khi đổi cấu hình sshd, giữ nguyên phiên cũ và thử đăng nhập bằng cửa sổ mới trước khi đóng. Thấy cảnh báo host key thay đổi thì kiểm tra lý do, đừng bỏ qua.",
    "Both sides exchange keys to create an encrypted channel, and the client checks the server's host key against known_hosts. You then prove your identity with a private key; the server only holds the public key in authorized_keys.",
    "A private key never leaves your machine and should have a passphrase. When changing sshd settings, keep the old session open and test a login in a new window first. Investigate host key change warnings rather than ignoring them.",
    ["Terminal", `ssh-keygen -t ed25519
ssh-copy-id deploy@server.example.com
ssh deploy@server.example.com

# reach a remote database through a tunnel
ssh -L 5433:127.0.0.1:5432 deploy@server.example.com`]),
  ripgrep: D("ripgrep duyệt thư mục song song trên nhiều luồng, dùng engine regex dạng automata nên thời gian tìm không bùng nổ. File nhị phân, file ẩn và file trong .gitignore được bỏ qua.",
    "Không thấy kết quả thì thử -uuu để tắt mọi bộ lọc. Muốn tìm đúng nguyên văn thì dùng -F. Look-around và backreference cần cờ -P.",
    "ripgrep walks directories in parallel and uses an automata-based regex engine, so search time doesn't explode. Binary, hidden and .gitignore files are skipped.",
    "If you find nothing, try -uuu to disable all filters. Use -F for literal text. Look-around and backreferences need -P.",
    ["Terminal", `rg "createUser" -t ts
rg -F "price * 1.1" -C 2
rg --files -g "*.sql"`]),
  tmux: D("Một tmux server chạy nền giữ các session, terminal của bạn chỉ là client gắn vào. Khi client rời đi, shell bên trong vẫn chạy. Session chứa window, window chứa pane.",
    "Phím mặc định là Ctrl+b rồi mới tới phím lệnh: d để rời ra, % và \" để chia ô. Session mất khi máy khởi động lại, nên không dùng tmux thay cho service.",
    "A background tmux server holds sessions, and your terminal is only a client attached to it. When the client leaves, the shells keep running. Sessions contain windows, and windows contain panes.",
    "The default prefix is Ctrl+b followed by a command key: d detaches, % and \" split panes. Sessions disappear on reboot, so tmux doesn't replace a service.",
    ["Terminal", `tmux new -s deploy
# Ctrl+b, then d  -> detach
tmux ls
tmux attach -t deploy`]),
  pip: D("pip tìm phiên bản thỏa mọi ràng buộc, tải wheel (gói đã build sẵn) hoặc mã nguồn, rồi chép vào site-packages của Python đang chạy nó.",
    "Gọi python -m pip để chắc chắn cài đúng Python. Luôn cài trong virtual environment, nhiều bản Linux chặn cài vào Python hệ thống. Kiểm tra kỹ tên gói vì có gói giả đặt tên gần giống.",
    "pip finds versions that satisfy every constraint, downloads wheels (prebuilt packages) or source, and copies them into the site-packages of the Python running it.",
    "Call python -m pip to be sure you target the right Python. Always install in a virtual environment; many Linux distributions block installs into the system Python. Check package names carefully, because look-alike malicious packages exist.",
    ["Terminal", `python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pip list --outdated`]),
  venv: D("Thư mục môi trường có file pyvenv.cfg trỏ về Python gốc, một bản Python (symlink hoặc file chạy nhỏ) và site-packages riêng. Python thấy pyvenv.cfg cạnh mình thì tìm package ở đó. Activate chỉ đưa thư mục này lên đầu PATH.",
    "Đặt tên .venv trong thư mục dự án và cho vào .gitignore. Đừng chép hay đổi chỗ môi trường, xóa rồi tạo lại từ requirements.txt. Trong script và CI gọi thẳng .venv/bin/python, không cần activate.",
    "The environment folder holds a pyvenv.cfg file pointing to the original Python, a Python (a symlink or a small launcher) and its own site-packages. When Python finds pyvenv.cfg nearby, it looks for packages there. Activating only puts this folder first on PATH.",
    "Name it .venv inside the project folder and add it to .gitignore. Don't copy or move an environment: delete it and rebuild from requirements.txt. In scripts and CI, call .venv/bin/python directly with no activation."),
  conda: D("Package là file nén đã biên dịch sẵn, lấy từ các kho gọi là channel. Solver tên libmamba tìm bộ phiên bản hợp nhau cho mọi package, kể cả thư viện C và chính Python. Sau đó conda link file từ cache vào thư mục của môi trường.",
    "Mỗi dự án một môi trường, đừng cài vào base. Nên lấy package từ một channel thôi, thường là conda-forge. Cài bằng conda trước rồi mới tới pip. Ghi environment.yml vào repo để người khác dựng lại.",
    "Packages are prebuilt archives from repositories called channels. A solver named libmamba finds versions that fit together for every package, including C libraries and Python itself. conda then links the files from its cache into the environment's folder.",
    "Give each project its own environment and don't install into base. Stick to one channel, usually conda-forge. Install with conda first and pip last. Commit environment.yml so others can rebuild it."),
  uv: D("uv đọc pyproject.toml, giải phiên bản rồi ghi vào uv.lock. Gói được giữ trong một cache chung và liên kết vào .venv, nên lần cài sau gần như tức thì. uv run luôn đồng bộ môi trường trước khi chạy.",
    "Commit uv.lock vào Git. Trong CI dùng uv sync --locked để báo lỗi nếu lockfile đã cũ. Dự án cũ có thể dùng uv pip install mà chưa cần đổi cấu trúc.",
    "uv reads pyproject.toml, resolves versions and writes uv.lock. Packages live in a shared cache and are linked into .venv, so later installs are almost instant. uv run syncs the environment before running.",
    "Commit uv.lock to Git. In CI use uv sync --locked to fail when the lockfile is stale. Existing projects can use uv pip install without restructuring.",
    ["Terminal", `uv init my-api && cd my-api
uv add fastapi uvicorn
uv run uvicorn main:app --reload

uvx ruff check .     # run a tool without installing it`]),
  npm: D("npm đọc package.json, chọn phiên bản theo semver và ghi phiên bản chính xác vào package-lock.json. Các gói được trải phẳng trong node_modules. Mục scripts là nơi đặt lệnh dev, build, test.",
    "Trong CI dùng npm ci thay cho npm install để cài đúng lockfile. Commit lockfile, không commit node_modules. Gói có thể chạy script lúc cài, nên cân nhắc trước khi thêm gói lạ.",
    "npm reads package.json, picks versions by semver and records exact ones in package-lock.json. Packages are flattened into node_modules. The scripts section holds dev, build and test commands.",
    "In CI use npm ci rather than npm install to follow the lockfile exactly. Commit the lockfile, not node_modules. Packages can run scripts on install, so think before adding unknown ones.",
    ["Terminal", `npm init -y
npm install express
npm install -D typescript
npm run dev

npm ci        # clean install in CI`]),
  pnpm: D("Mỗi file của gói chỉ lưu một lần trong store, rồi hard link vào node_modules. Symlink tạo đúng cây phụ thuộc, nên code chỉ import được gói đã khai báo trong package.json.",
    "Lỗi không tìm thấy module sau khi chuyển từ npm thường do dùng gói chưa khai báo, hãy thêm nó vào package.json. Đừng để cả package-lock.json và pnpm-lock.yaml trong một dự án.",
    "Each package file is stored once and hard-linked into node_modules. Symlinks build the true dependency tree, so code can only import packages declared in package.json.",
    "A missing-module error after moving from npm usually means an undeclared dependency; add it to package.json. Don't keep both package-lock.json and pnpm-lock.yaml in one project.",
    ["Terminal", `pnpm install
pnpm add zod
pnpm --filter web dev      # one package in a monorepo
pnpm install --frozen-lockfile`]),
  apt: D("apt update tải danh sách gói mới, apt upgrade mới thật sự nâng cấp. APT tính phụ thuộc rồi giao cho dpkg giải nén và cấu hình. Chữ ký GPG đảm bảo gói đến từ đúng kho.",
    "Luôn chạy update trước install. Trong script dùng apt-get vì giao diện ổn định hơn apt. Bật unattended-upgrades trên server để tự vá bảo mật.",
    "apt update downloads fresh package lists; apt upgrade does the actual upgrading. APT works out dependencies and hands packages to dpkg to unpack and configure. GPG signatures prove they come from the right repository.",
    "Always run update before install. In scripts use apt-get, whose interface is more stable than apt. Enable unattended-upgrades on servers for automatic security patches.",
    ["Terminal", `sudo apt update
sudo apt install nginx
apt list --upgradable
sudo apt upgrade`]),
  homebrew: D("Formula mô tả cách cài công cụ dòng lệnh, cask dành cho app. Bản build sẵn gọi là bottle, được đặt vào Cellar rồi symlink vào thư mục bin.",
    "Trên Apple silicon, Homebrew nằm ở /opt/homebrew, trên máy Intel là /usr/local. Lệnh vừa cài mà không thấy thì kiểm tra PATH. Lưu danh sách vào Brewfile để dựng lại máy mới.",
    "A formula describes how to install a command-line tool, while a cask is for apps. Prebuilt versions are called bottles, placed in the Cellar and symlinked into bin.",
    "On Apple silicon Homebrew lives in /opt/homebrew, on Intel in /usr/local. If a new command isn't found, check PATH. Save your list in a Brewfile to rebuild a new machine.",
    ["Terminal", `brew install git ripgrep jq
brew install --cask visual-studio-code
brew bundle dump        # write a Brewfile
brew bundle install     # restore from it`]),
  winget: D("WinGet tìm manifest trong kho cộng đồng, tải bộ cài từ địa chỉ của hãng, đối chiếu mã hash rồi chạy ở chế độ im lặng.",
    "Dùng --id cùng -e để chọn đúng gói, vì tên có thể trùng. Cài xong mà chưa thấy lệnh thì mở terminal mới để nạp lại PATH.",
    "WinGet looks up a manifest in the community repository, downloads the installer from the vendor, verifies its hash and runs it silently.",
    "Use --id with -e to select the exact package, since names can clash. If a new command isn't found, open a new terminal to reload PATH.",
    ["PowerShell", `winget search ripgrep
winget install --id Git.Git -e
winget upgrade --all
winget export -o apps.json`]),
  sketch: D("File .sketch thực chất là một file ZIP chứa JSON mô tả từng trang và layer, cộng với ảnh. Symbol là bản gốc, mỗi chỗ dùng là một instance có thể ghi đè chữ và màu. Nhờ định dạng mở này, công cụ khác đọc được file mà không cần mở Sketch.",
    "Người dùng Windows chỉ xem và góp ý được qua trình duyệt. Trước khi chọn, hỏi xem có ai trong đội cần sửa file mà không dùng Mac không.",
    "A .sketch file is really a ZIP of JSON describing each page and layer, plus images. A symbol is the original and each use is an instance whose text and colours can be overridden. Because the format is open, other tools can read files without Sketch.",
    "Windows users can only view and comment in a browser. Before choosing it, check whether anyone without a Mac needs to edit."),
  framer: D("Mỗi khung trên canvas thành phần tử HTML thật, xếp bằng Stack và Grid tương ứng với Flexbox và CSS Grid. Trang được render bằng React. Code component là component React bình thường, khai báo thêm property control để chỉnh giá trị ngay trên canvas.",
    "Kiểm tra từng breakpoint trước khi publish, vì bản điện thoại không tự đúng theo bản máy tính. Rời Framer sau này đồng nghĩa làm lại trang ở chỗ khác, nên nội dung quan trọng cần có bản lưu riêng.",
    "Each frame on the canvas becomes a real HTML element, laid out with Stacks and Grids that match Flexbox and CSS Grid. Pages render with React. A code component is a normal React component plus property controls that let you change values on the canvas.",
    "Check every breakpoint before publishing, because the phone layout doesn't follow the desktop one by itself. Leaving Framer later means rebuilding elsewhere, so keep your own copy of important content."),
  xd: D("Màn hình là artboard, nối các artboard bằng dây ở tab Prototype để bấm thử. Repeat Grid lặp một mẫu theo hàng và cột, kéo danh sách chữ hay ảnh thả vào là điền lần lượt.",
    "Còn file .xd thì nên chuyển dần sang công cụ khác khi app vẫn mở được. Hình vector chuyển tốt qua SVG, còn dây prototype và component thường phải làm lại.",
    "Screens are artboards, wired together in the Prototype tab so you can click through them. Repeat Grid repeats a pattern in rows and columns, and dropping in a list of text or images fills it in order.",
    "If you still have .xd files, move them while the app still opens. Vector shapes survive as SVG, but prototype links and components usually need rebuilding."),
  photoshop: D("Ảnh raster là lưới điểm ảnh, phóng to quá cỡ gốc sẽ mờ. Layer xếp chồng lên nhau, mask che bớt mà không xóa, adjustment layer đổi màu mà không đụng vào ảnh gốc. Smart object giữ nguyên dữ liệu gốc nên thu nhỏ rồi phóng lại vẫn nét.",
    "Ảnh cho web nên ở hệ màu sRGB và xuất đúng kích thước hiển thị, đừng đưa ảnh 5000 pixel cho CSS thu lại. Giữ file PSD gốc, chỉ xuất bản đã gộp.",
    "A raster image is a grid of pixels, so enlarging it past its original size blurs it. Layers stack, masks hide without erasing, and adjustment layers change colour without touching the original. A smart object keeps its source data, so shrinking and enlarging again stays sharp.",
    "Web images should use sRGB and be exported at display size rather than sending a 5000-pixel photo for CSS to shrink. Keep the PSD as the original and export flattened copies."),
  illustrator: D("Hình là path gồm các điểm neo và tay nắm Bézier, máy tính lại đường cong mỗi lần hiển thị nên không phụ thuộc độ phân giải. Shape Builder và Pathfinder ghép, cắt các hình đơn giản thành hình phức tạp.",
    "Chữ trong logo cần chuyển thành path trước khi gửi đi, nếu không máy khác thiếu font sẽ hiện sai. Càng ít điểm neo thì đường cong càng mượt và file SVG càng nhẹ.",
    "Shapes are paths of anchor points and Bézier handles, and the curve is recalculated for every display, so resolution doesn't matter. Shape Builder and Pathfinder join and cut simple shapes into complex ones.",
    "Convert logo text to outlines before sending it, or a machine without the font shows it wrong. Fewer anchor points mean smoother curves and lighter SVG files."),
  gimp: D("Ảnh đang làm lưu ở định dạng XCF để giữ layer, còn PNG hay JPEG là bản xuất. Phần xử lý ảnh chạy trên thư viện GEGL, tính theo chuỗi thao tác, nhờ vậy từ bản 3 bộ lọc nằm lại trên layer và sửa thông số sau được.",
    "Save chỉ lưu XCF, muốn có PNG phải dùng Export. Tài liệu và plugin viết cho bản 2.10 thường không chạy trên bản 3 vì API đổi.",
    "Work in progress is saved as XCF to keep layers, while PNG and JPEG are exports. Processing runs on the GEGL library as a chain of operations, which is why filters in version 3 stay on the layer and can be adjusted later.",
    "Save only writes XCF; use Export for PNG. Guides and plug-ins for 2.10 often don't work in version 3 because the API changed."),
  photopea: D("Toàn bộ trình chỉnh ảnh là JavaScript chạy trong tab, tự đọc cấu trúc file PSD để dựng lại layer, mask, smart object. Tải trang xong có thể ngắt mạng mà vẫn dùng tiếp. Web khác nhúng vào iframe rồi điều khiển bằng postMessage.",
    "PSD thiếu font thì chữ hiện khác bản gốc, nên xin thêm file font hoặc ảnh PNG để đối chiếu. Đóng tab là mất phần chưa lưu, nhớ dùng File > Save as PSD.",
    "The whole editor is JavaScript running in the tab, reading the PSD structure itself to rebuild layers, masks and smart objects. Once the page loads you can go offline and keep working. Other sites embed it in an iframe and control it with postMessage.",
    "If a PSD's font is missing, text looks different from the original, so ask for the font files or a PNG to compare. Closing the tab loses unsaved work; use File > Save as PSD."),
  inkscape: D("Mỗi đối tượng trên màn hình là một thẻ SVG, mở XML Editor là thấy và sửa được. Những gì SVG chuẩn không có, như layer hay path effect, được ghi trong namespace riêng của Inkscape nên trình duyệt bỏ qua.",
    "Đưa lên web thì lưu dạng Plain SVG hoặc Optimized SVG để bỏ dữ liệu thừa. Kéo khung trang vừa khít hình trước khi xuất, nếu không icon sẽ lệch trong ô của nó.",
    "Every object on screen is an SVG element that you can see and change in the XML Editor. Features outside the SVG standard, such as layers and path effects, live in Inkscape's own namespace, which browsers ignore.",
    "For the web, save as Plain SVG or Optimized SVG to drop the extra data. Resize the page to fit the drawing before exporting, or the icon sits off-centre."),
  krita: D("Mỗi nét cọ là một chuỗi dấu in liên tiếp, lực nhấn và độ nghiêng của bút điều khiển cỡ, độ đậm, màu. Brush engine quyết định dấu đó tạo ra thế nào: cọ điểm ảnh, cọ trộn màu, cọ lông. Stabilizer làm mượt đường tay run.",
    "Khung vẽ lớn chiếm RAM rất nhanh, nên chọn kích thước vừa đủ dùng ngay từ đầu. Bản 5.3 và 6.0 có cùng tính năng, nhưng bản 6 mới chuyển sang Qt 6 và nhóm phát triển khuyên dùng bản 5 cho việc quan trọng lúc bản 6 ra mắt.",
    "Each stroke is a run of repeated marks, with pen pressure and tilt controlling size, opacity and colour. The brush engine decides how a mark is made: pixel, colour smudge or bristle. A stabiliser smooths shaky lines.",
    "Large canvases eat RAM quickly, so pick a sensible size at the start. Versions 5.3 and 6.0 share the same features, but 6 is a fresh move to Qt 6, and at its launch the team advised using 5 for important work."),
  canva: D("Thiết kế là một chuỗi trang, mỗi trang gồm các phần tử tự do kéo thả. Brand Kit giữ logo, màu, font để mọi bản thiết kế trông cùng một nhà. Connect API cho phép app khác tạo thiết kế từ mẫu và xuất file.",
    "Ảnh và mẫu trong kho có điều khoản riêng: thường dùng được trong thiết kế nhưng không được bán lại nguyên bản hay đăng ký làm nhãn hiệu. Đọc điều khoản trước khi dùng làm logo.",
    "A design is a series of pages holding elements you drag freely. A Brand Kit keeps logos, colours and fonts so everything looks related. The Connect API lets other apps create designs from templates and export files.",
    "Library photos and templates have their own terms: usually fine inside a design, but not to resell as they are or register as a trademark. Read them before using one in a logo."),
  maya: D("Cảnh là một đồ thị các node nối thuộc tính với nhau (Dependency Graph): đổi một giá trị thì những node phụ thuộc được tính lại. Rig là bộ xương cùng các điều khiển gắn vào lưới, animator chỉ cầm điều khiển chứ không chạm vào lưới.",
    "Xóa history trên model trước khi giao, vì chuỗi thao tác cũ làm file nặng và dễ lỗi. Studio thường khóa một phiên bản Maya cho cả dự án, do plugin phải build lại theo từng bản.",
    "A scene is a graph of nodes with connected attributes (the Dependency Graph): change one value and everything depending on it is recalculated. A rig is a skeleton plus controls attached to the mesh, and animators move the controls, never the mesh.",
    "Delete history on a model before handing it over, since old operations bloat the file and cause errors. Studios usually lock one Maya version per project because plug-ins must be rebuilt for each."),
  "3dsmax": D("Mỗi vật bắt đầu từ một hình cơ bản, rồi chồng thêm các modifier như bo cạnh, uốn, làm mịn. Kết quả tính lại từ dưới lên, nên sửa chiều cao cái hộp ban đầu thì mọi bước phía trên vẫn theo.",
    "Đặt đơn vị hệ thống (System Unit) trước khi dựng, đổi giữa chừng dễ làm sai kích thước khi sang engine. Gộp stack trước khi xuất để file nhẹ, nhưng giữ một bản chưa gộp để còn sửa.",
    "Each object starts as a basic shape with modifiers stacked on top, such as bevel, bend and smooth. The result is calculated from the bottom up, so changing the original box's height carries through every later step.",
    "Set the System Unit before modeling, since changing it midway leads to wrong sizes in the engine. Collapse the stack before exporting to keep files light, but keep an uncollapsed copy to edit."),
  figma: D("Figma render canvas bằng engine riêng viết bằng C++ biên dịch sang WebAssembly, nên chạy được file lớn ngay trong trình duyệt. Mọi thay đổi được đồng bộ theo thời gian thực qua server. Component định nghĩa một lần rồi dùng lại qua instance, sửa bản gốc thì mọi instance cập nhật theo.",
    "Dùng Auto Layout ngay từ đầu vì nó tương ứng gần như trực tiếp với Flexbox, dev đọc sang CSS rất nhanh. Đặt màu và khoảng cách thành variable để khớp với design token trong code.",
    "Figma renders its canvas with a custom C++ engine compiled to WebAssembly, which is how large files run inside a browser. Changes sync in real time through a server. A component is defined once and reused through instances, so editing the original updates them all.",
    "Use Auto Layout from the start: it maps almost directly to Flexbox, so developers can translate it to CSS quickly. Store colours and spacing as variables to match the design tokens in code."),
  penpot: D("Penpot lưu thiết kế theo các chuẩn web như SVG và CSS thay vì định dạng riêng. Layout dùng đúng mô hình Flexbox và Grid, nên thuộc tính trong bản vẽ có thể chép sang code. Bản tự host chạy bằng Docker Compose với PostgreSQL phía sau.",
    "Khi tự host cần tự lo backup database, thư mục asset và nâng cấp phiên bản. File rất lớn có thể chậm hơn Figma.",
    "Penpot stores designs using web standards such as SVG and CSS rather than a private format. Layout follows the real Flexbox and Grid models, so properties can be copied into code. The self-hosted version runs on Docker Compose with PostgreSQL behind it.",
    "Self-hosting means you handle database and asset backups and version upgrades. Very large files can be slower than in Figma."),
  blender: D("Mô hình là mesh gồm đỉnh, cạnh và mặt. Modifier áp biến đổi không phá hủy lên mesh gốc. Khi render, Cycles mô phỏng đường đi của ánh sáng (path tracing), còn EEVEE dùng rasterization để có kết quả gần thời gian thực.",
    "Làm asset cho game cần giữ số polygon thấp, bake chi tiết vào normal map và apply scale trước khi export glTF hoặc FBX. Sai trục hoặc scale là lỗi hay gặp nhất khi đưa sang engine.",
    "Models are meshes made of vertices, edges and faces. Modifiers apply non-destructive changes to the base mesh. For rendering, Cycles simulates light paths (path tracing), while EEVEE uses rasterization for near real-time results.",
    "Game assets need a low polygon count, detail baked into normal maps and scale applied before exporting glTF or FBX. Wrong axes or scale is the most common problem when importing into an engine."),
  python: D("CPython biên dịch mã nguồn thành bytecode rồi chạy trên máy ảo. Ở bản build mặc định, GIL chỉ cho một thread chạy bytecode Python tại một thời điểm, nên multithreading không tăng tốc việc nặng CPU. NumPy hay PyTorch vẫn nhanh vì phần tính toán nằm ở C, C++ hoặc GPU.",
    "Việc chờ I/O thì dùng asyncio hoặc thread, việc nặng CPU thì dùng multiprocessing hoặc thư viện native. Luôn tạo virtual environment cho từng dự án và khóa phiên bản thư viện.",
    "CPython compiles source to bytecode and runs it on a virtual machine. In the default build, the GIL lets only one thread run Python bytecode at a time, so multithreading doesn't speed up CPU-heavy work. NumPy and PyTorch stay fast because their computation happens in C, C++ or on the GPU.",
    "Use asyncio or threads for I/O waits, and multiprocessing or native libraries for CPU-heavy work. Always create a virtual environment per project and pin library versions.",
    ["Terminal", `python -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate
pip install fastapi uvicorn
pip freeze > requirements.txt`]),
  javascript: D("JavaScript chạy trên một thread chính với event loop. Tác vụ bất đồng bộ như network hay timer do môi trường xử lý, xong thì callback được đưa vào hàng đợi. Microtask (Promise) luôn chạy hết trước macrotask (setTimeout) kế tiếp.",
    "Vòng lặp nặng sẽ khóa event loop: trên trình duyệt là đơ giao diện, trên Node.js là mọi request phải chờ. Đẩy việc nặng sang Web Worker hoặc worker thread. Dùng === thay cho ==.",
    "JavaScript runs on one main thread with an event loop. Async work such as network calls and timers is handled by the environment, and its callback is queued when done. Microtasks (Promises) always drain before the next macrotask (setTimeout).",
    "A heavy loop blocks the event loop: the page freezes in a browser, and every request waits in Node.js. Move heavy work to a Web Worker or worker thread. Prefer === over ==.",
    ["event-loop.js", `console.log("1");
setTimeout(() => console.log("4: macrotask"), 0);
Promise.resolve().then(() => console.log("3: microtask"));
console.log("2");`]),
  typescript: D("Trình biên dịch kiểm tra kiểu rồi xóa toàn bộ kiểu (type erasure), đầu ra là JavaScript thường. Hệ thống kiểu theo cấu trúc: hai kiểu có cùng hình dạng thì tương thích, không cần khai báo quan hệ kế thừa.",
    "Vì kiểu không tồn tại lúc chạy, dữ liệu từ API vẫn phải được validate, ví dụ bằng Zod. Bật strict ngay từ đầu và hạn chế any, dùng unknown khi chưa rõ kiểu.",
    "The compiler checks types and then erases them, leaving plain JavaScript. The type system is structural: two types with the same shape are compatible without any declared inheritance.",
    "Types don't exist at run time, so data from an API still needs validating, for example with Zod. Turn on strict from day one and avoid any; use unknown when a type isn't known yet.",
    ["user.ts", `type User = { id: number; role: "admin" | "member" };

function canDelete(user: User): boolean {
  return user.role === "admin";
}

canDelete({ id: 1, role: "guest" }); // compile error`]),
  php: D("Mô hình truyền thống là mỗi request bắt đầu với trạng thái sạch và giải phóng hết khi kết thúc. PHP-FPM giữ một nhóm worker, Nginx chuyển request vào qua FastCGI. OPcache lưu bytecode đã biên dịch để không phải parse lại.",
    "Bật OPcache ở production và chỉnh pm.max_children theo RAM. Luôn dùng prepared statement để tránh SQL injection. Nhiều hướng dẫn cũ dùng hàm mysql_* đã bị gỡ bỏ, đừng làm theo.",
    "In the traditional model each request starts with a clean state and frees everything at the end. PHP-FPM keeps a pool of workers, and Nginx passes requests in over FastCGI. OPcache stores compiled bytecode so files aren't parsed again.",
    "Enable OPcache in production and size pm.max_children to your RAM. Always use prepared statements to prevent SQL injection. Many old tutorials use mysql_* functions, which have been removed.",
    ["query.php", `$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);`]),
  go: D("Goroutine là thread rất nhẹ do runtime của Go quản lý, stack ban đầu chỉ vài KB. Scheduler ghép nhiều goroutine lên ít thread hệ điều hành. Các goroutine trao đổi dữ liệu qua channel. GC chạy song song với chương trình nên thời gian dừng rất ngắn.",
    "Lỗi hay gặp là goroutine leak: goroutine chờ mãi vì không ai đóng channel hoặc hủy context. Luôn truyền context.Context cho thao tác I/O và chạy test với cờ -race.",
    "A goroutine is a very light thread managed by Go's runtime, starting with a stack of a few KB. The scheduler multiplexes many goroutines onto few OS threads. Goroutines exchange data through channels. The GC runs concurrently, so pauses are very short.",
    "A common bug is a goroutine leak: one waits forever because nobody closes the channel or cancels the context. Pass context.Context to I/O operations and run tests with -race.",
    ["main.go", `package main

import "net/http"

func main() {
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte("hello"))
	})
	http.ListenAndServe("127.0.0.1:8080", nil)
}`]),
  rust: D("Mỗi giá trị có đúng một owner, ra khỏi scope thì được giải phóng. Borrow checker đảm bảo lúc biên dịch rằng chỉ có nhiều tham chiếu đọc, hoặc đúng một tham chiếu ghi. Nhờ vậy safe Rust loại được use-after-free và data race mà không cần GC.",
    "Người mới hay lạm dụng clone() và Arc<Mutex<T>> để qua borrow checker, code chạy được nhưng mất lợi thế hiệu năng. Hãy đo ở bản release: bản debug chậm hơn rất nhiều.",
    "Every value has exactly one owner and is freed when that owner leaves scope. The borrow checker enforces at compile time that you have many readers or exactly one writer. Safe Rust therefore rules out use-after-free and data races without a GC.",
    "Beginners often lean on clone() and Arc<Mutex<T>> to satisfy the borrow checker; it works but gives away performance. Always measure release builds: debug builds are much slower.",
    ["ownership.rs", `fn main() {
    let a = String::from("ga");
    let b = a;            // ownership moves to b
    // println!("{a}");   // compile error: a was moved
    println!("{b}");
}`]),
  java: D("javac tạo ra bytecode, JVM ban đầu thông dịch rồi JIT biên dịch các đoạn chạy nhiều (hot path) thành mã máy tối ưu. Vì vậy ứng dụng Java nhanh dần sau giai đoạn warm-up. GC như G1 hay ZGC cho phép đánh đổi giữa throughput và độ trễ.",
    "Trong container hãy đặt giới hạn heap theo RAM, ví dụ bằng MaxRAMPercentage, để tránh bị OOM kill. Virtual thread (từ Java 21) giúp code blocking vẫn phục vụ được rất nhiều request.",
    "javac produces bytecode. The JVM first interprets it, then the JIT compiles hot paths to optimised machine code, so Java apps speed up after a warm-up period. Collectors such as G1 and ZGC let you trade throughput against latency.",
    "In containers, size the heap to the available RAM, for example with MaxRAMPercentage, to avoid OOM kills. Virtual threads (Java 21+) let blocking code serve very many requests.",
    ["Terminal", `java -XX:MaxRAMPercentage=75 -XX:+UseZGC -jar app.jar`]),
  csharp: D("C# biên dịch sang IL, CLR dùng JIT để tạo mã máy khi chạy, hoặc dùng Native AOT để biên dịch sẵn. async/await được trình biên dịch chuyển thành state machine, nên thread được trả lại pool trong lúc chờ I/O.",
    "Đừng gọi .Result hoặc .Wait() trên Task vì có thể gây deadlock và cạn thread pool. Trong Unity, code chạy qua Mono hoặc IL2CPP nên không phải tính năng .NET mới nào cũng dùng được.",
    "C# compiles to IL, and the CLR generates machine code at run time with a JIT, or ahead of time with Native AOT. The compiler turns async/await into a state machine, so the thread returns to the pool while waiting for I/O.",
    "Don't call .Result or .Wait() on a Task: it can deadlock and starve the thread pool. Unity runs code through Mono or IL2CPP, so not every recent .NET feature is available there.",
    ["Users.cs", `var adults = users
    .Where(u => u.Age >= 18)
    .OrderBy(u => u.Name)
    .Select(u => u.Email);`]),
  cpp: D("C++ biên dịch thẳng ra mã máy, không có runtime quản lý bộ nhớ. RAII gắn vòng đời tài nguyên với scope của đối tượng: constructor cấp phát, destructor giải phóng. Template được sinh code lúc biên dịch nên trừu tượng mà không tốn chi phí khi chạy.",
    "Dùng unique_ptr và shared_ptr thay cho new/delete thủ công. Truy cập ngoài mảng hay dùng con trỏ đã giải phóng là undefined behavior: có thể chạy đúng trên máy bạn và sập ở nơi khác. Hãy test với AddressSanitizer.",
    "C++ compiles straight to machine code with no runtime managing memory. RAII ties a resource's lifetime to an object's scope: the constructor acquires, the destructor releases. Templates generate code at compile time, giving abstraction at no run-time cost.",
    "Prefer unique_ptr and shared_ptr to manual new/delete. Out-of-bounds access and dangling pointers are undefined behavior: fine on your machine, a crash elsewhere. Test with AddressSanitizer.",
    ["Terminal", `g++ -std=c++20 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o app
./app`]),
  swift: D("Swift quản lý bộ nhớ bằng ARC: trình biên dịch chèn lệnh tăng giảm số tham chiếu, về 0 thì giải phóng ngay. struct và enum là value type, class là reference type. Optional buộc bạn xử lý trường hợp không có giá trị.",
    "ARC không tự gỡ vòng tham chiếu, nên closure giữ self cần [weak self] để tránh leak. Hạn chế ép mở optional bằng dấu ! vì gặp nil là app crash.",
    "Swift manages memory with ARC: the compiler inserts reference count updates, and an object is freed as soon as the count reaches zero. struct and enum are value types, class is a reference type. Optionals force you to handle a missing value.",
    "ARC can't break reference cycles, so closures that capture self often need [weak self] to avoid leaks. Avoid force-unwrapping with ! because a nil crashes the app.",
    ["Greeting.swift", `func greet(_ name: String?) -> String {
    guard let name else { return "Xin chào" }
    return "Xin chào, \\(name)"
}`]),
  kotlin: D("Kotlin biên dịch ra bytecode JVM nên gọi qua lại với Java dễ dàng. Hệ thống kiểu phân biệt String và String?, buộc kiểm tra null lúc biên dịch. Coroutine cho phép viết code bất đồng bộ theo kiểu tuần tự mà không chặn thread.",
    "Chạy coroutine trong scope có vòng đời rõ ràng, ví dụ viewModelScope, để tự hủy khi màn hình đóng. Giá trị trả về từ Java không có thông tin null nên vẫn có thể gây NullPointerException.",
    "Kotlin compiles to JVM bytecode, so it calls Java and back easily. The type system separates String from String?, forcing null checks at compile time. Coroutines let you write async code sequentially without blocking a thread.",
    "Launch coroutines in a scope with a clear lifetime, such as viewModelScope, so they're cancelled when the screen closes. Values from Java carry no null information and can still cause a NullPointerException.",
    ["Repo.kt", `suspend fun load(id: Int): User? = withContext(Dispatchers.IO) {
    api.findUser(id)
}

val name = load(1)?.name ?: "Khách"`]),
  dart: D("Khi phát triển, Dart chạy bằng JIT nên có hot reload. Khi phát hành, Dart biên dịch AOT ra mã máy để khởi động nhanh. Mỗi isolate có bộ nhớ và event loop riêng, trao đổi với nhau bằng message chứ không dùng chung bộ nhớ.",
    "Parse JSON lớn trên main isolate sẽ làm giật UI, hãy chuyển sang isolate khác bằng Isolate.run. Đo hiệu năng ở profile mode, không đo ở debug mode.",
    "During development Dart runs with a JIT, which enables hot reload. For release it compiles ahead of time to machine code for fast startup. Each isolate has its own memory and event loop, and isolates talk through messages instead of shared memory.",
    "Parsing large JSON on the main isolate makes the UI stutter; move it with Isolate.run. Measure performance in profile mode, never in debug mode.",
    ["parse.dart", `final data = await Isolate.run(() => jsonDecode(body));`]),
  html: D("Trình duyệt đọc HTML từ trên xuống và dựng thành cây DOM. Gặp thẻ script thường thì nó dừng lại chờ tải và chạy xong, còn script có defer thì đợi trang dựng xong mới chạy. HTML viết sai không báo lỗi: trình duyệt tự sửa theo quy tắc trong chuẩn.",
    "Dùng thẻ đúng nghĩa như button, nav, main để có sẵn bàn phím và accessibility. Chạy thử trang qua validator.w3.org để thấy thẻ đóng thiếu hoặc id trùng.",
    "The browser reads HTML from top to bottom and builds the DOM tree. An ordinary script tag makes it stop until the script has loaded and run, while defer waits until the page is built. Broken HTML raises no error: the browser repairs it by rules set in the standard.",
    "Use meaningful tags such as button, nav and main to get keyboard support and accessibility for free. Run the page through validator.w3.org to spot missing closing tags and duplicate ids.",
    ["index.html", `<link rel="stylesheet" href="style.css">
<script src="app.js" defer></script>

<nav aria-label="Main">
  <button type="button">Menu</button>
</nav>`]),
  css: D("Trình duyệt đọc CSS thành CSSOM, ghép với DOM thành render tree, rồi tính bố cục (layout), tô màu (paint) và ghép lớp (composite). Đổi width phải tính lại từ layout, còn đổi transform hay opacity thường chỉ cần composite.",
    "Chuyển động nên dùng transform và opacity. Đọc offsetHeight ngay sau khi ghi style trong vòng lặp bắt trình duyệt tính lại bố cục liên tục (layout thrashing). Đặt màu và khoảng cách vào biến để đổi một chỗ.",
    "The browser turns CSS into the CSSOM, combines it with the DOM into a render tree, then runs layout, paint and composite. Changing width restarts from layout, while transform and opacity usually only need compositing.",
    "Animate transform and opacity. Reading offsetHeight right after writing styles in a loop forces repeated layout (layout thrashing). Keep colours and spacing in variables so you change them in one place.",
    ["style.css", `:root { --accent: teal; --gap: 16px; }

.menu { display: flex; gap: var(--gap); }
.menu a:hover { color: var(--accent); }`]),
  tailwind: D("Tailwind quét mã nguồn để tìm tên class và chỉ sinh ra CSS cho những class thật sự được dùng, nên file CSS cuối thường nhỏ. Biến thể như md: hay hover: được sinh thành media query và pseudo-class.",
    "Vì quét theo chuỗi, class ghép động kiểu \"bg-\" + color sẽ không được sinh ra, hãy viết đủ tên class. Lặp lại nhiều thì tách component, đừng vội gom bằng @apply.",
    "Tailwind scans your source for class names and generates CSS only for the ones you use, so the final file is usually small. Variants such as md: and hover: become media queries and pseudo-classes.",
    "Because it scans plain text, dynamically built names like \"bg-\" + color are never generated; write class names in full. When markup repeats, extract a component before reaching for @apply.",
    ["card.html", `<article class="rounded-lg p-4 md:p-6 hover:shadow-lg dark:bg-neutral-900">
  <h2 class="text-lg font-bold">Nginx</h2>
</article>`]),
  react: D("Khi state đổi, React gọi lại component để tạo cây element mới, so sánh với cây cũ (reconciliation) rồi chỉ cập nhật phần DOM khác biệt. Thuộc tính key giúp React nhận ra phần tử nào trong danh sách là phần tử nào.",
    "Đừng dùng index làm key nếu danh sách có thể đổi thứ tự. Giá trị tính được từ state thì tính ngay khi render, đừng đồng bộ bằng useEffect. Dữ liệu từ server nên giao cho thư viện như TanStack Query.",
    "When state changes, React calls the component again to build a new element tree, compares it with the old one (reconciliation) and updates only the differing DOM. The key attribute tells React which list item is which.",
    "Don't use the index as key if a list can be reordered. Values that can be derived from state should be computed during render, not synced with useEffect. Leave server data to a library such as TanStack Query.",
    ["Counter.jsx", `function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN((x) => x + 1)}>{n}</button>;
}`]),
  vue: D("Hệ reactivity của Vue bọc dữ liệu bằng Proxy để biết component nào đọc giá trị nào. Khi giá trị đổi, chỉ component phụ thuộc mới render lại. Template được biên dịch thành render function kèm gợi ý tối ưu cho virtual DOM.",
    "Destructure một object reactive() sẽ làm mất reactivity, hãy dùng toRefs hoặc ưu tiên ref(). Dự án mới nên dùng Composition API với script setup và Pinia để quản lý state.",
    "Vue's reactivity wraps data in a Proxy to track which component reads which value. When a value changes, only dependent components re-render. Templates compile to render functions with optimisation hints for the virtual DOM.",
    "Destructuring a reactive() object loses reactivity; use toRefs or prefer ref(). New projects should use the Composition API with script setup, and Pinia for state.",
    ["Counter.vue", `<script setup>
import { ref } from "vue";
const n = ref(0);
</script>

<template>
  <button @click="n++">{{ n }}</button>
</template>`]),
  angular: D("Angular có container dependency injection: class khai báo thứ mình cần, framework cung cấp instance. Template được biên dịch AOT thành lệnh cập nhật DOM. Signal giúp framework biết chính xác phần nào cần cập nhật.",
    "Nhớ hủy subscription của RxJS, ví dụ bằng async pipe hoặc takeUntilDestroyed, để tránh leak. Dự án mới nên dùng standalone component và signal, nhiều tài liệu cũ vẫn viết theo NgModule.",
    "Angular has a dependency injection container: a class declares what it needs and the framework supplies the instance. Templates compile ahead of time into DOM update instructions. Signals tell the framework exactly what must update.",
    "Unsubscribe from RxJS, for example with the async pipe or takeUntilDestroyed, to avoid leaks. New projects should use standalone components and signals; many older guides still use NgModule.",
    ["counter.component.ts", `@Component({
  selector: "app-counter",
  template: \`<button (click)="n.set(n() + 1)">{{ n() }}</button>\`,
})
export class CounterComponent {
  n = signal(0);
}`]),
  svelte: D("Svelte là trình biên dịch: component được chuyển thành JavaScript cập nhật DOM trực tiếp, không cần virtual DOM. Từ Svelte 5, reactivity được khai báo bằng rune như $state và $derived.",
    "Ví dụ trên mạng lẫn lộn cú pháp Svelte 4 (let, $:) và Svelte 5 (rune), hãy xem phiên bản trước khi chép. Cần định tuyến và SSR thì dùng SvelteKit.",
    "Svelte is a compiler: components become JavaScript that updates the DOM directly, with no virtual DOM. Since Svelte 5, reactivity is declared with runes such as $state and $derived.",
    "Examples online mix Svelte 4 syntax (let, $:) with Svelte 5 runes, so check the version before copying. For routing and SSR, use SvelteKit.",
    ["Counter.svelte", `<script>
  let n = $state(0);
  let double = $derived(n * 2);
</script>

<button onclick={() => n++}>{n} x 2 = {double}</button>`]),
  nextjs: D("Với App Router, component mặc định là Server Component: chạy trên server và không gửi JavaScript của nó xuống trình duyệt. Component có \"use client\" mới được hydrate. Mỗi route có thể dựng tĩnh lúc build, dựng theo request, hoặc làm mới định kỳ (ISR).",
    "Đặt \"use client\" ở component lá, đừng đặt ở layout. Biến môi trường có tiền tố NEXT_PUBLIC_ sẽ lộ ra trình duyệt. Quy tắc cache khác nhau giữa các phiên bản lớn, hãy đọc đúng tài liệu phiên bản đang dùng.",
    "With the App Router, components are Server Components by default: they run on the server and send none of their JavaScript to the browser. Only components marked \"use client\" are hydrated. Each route can be static at build time, rendered per request or refreshed periodically (ISR).",
    "Put \"use client\" on leaf components, not on layouts. Environment variables prefixed NEXT_PUBLIC_ are exposed to the browser. Caching rules differ between major versions, so read the docs for the one you use.",
    ["app/users/page.tsx", `export default async function Page() {
  const users = await db.user.findMany(); // runs on the server
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}`]),
  astro: D("Astro dựng trang thành HTML lúc build và bỏ JavaScript đi. Phần cần tương tác là một island: component React, Vue hay Svelte được hydrate độc lập theo chỉ thị như client:load hoặc client:visible.",
    "Component framework không có chỉ thị client: sẽ chỉ là HTML tĩnh, bấm không có tác dụng. Ưu tiên client:visible cho phần nằm dưới màn hình đầu để giảm JavaScript ban đầu.",
    "Astro renders pages to HTML at build time and strips the JavaScript. Interactive parts are islands: React, Vue or Svelte components hydrated independently through directives such as client:load or client:visible.",
    "A framework component without a client: directive is just static HTML and won't respond to clicks. Prefer client:visible for content below the fold to cut initial JavaScript.",
    ["index.astro", `---
import Search from "../components/Search.jsx";
const posts = await getCollection("blog");
---
<h1>Blog</h1>
<Search client:visible />
{posts.map((p) => <a href={p.id}>{p.data.title}</a>)}`]),
  flutter: D("Flutter không dùng widget của hệ điều hành mà tự vẽ từng pixel bằng engine Impeller hoặc Skia. Giao diện là cây widget bất biến. Khi state đổi, Flutter dựng lại widget, so với cây element và chỉ vẽ lại phần thay đổi. Tính năng gốc được gọi qua platform channel.",
    "Dùng const cho widget không đổi và chia nhỏ widget để giảm phạm vi build lại. Danh sách dài phải dùng ListView.builder. Đo độ mượt ở profile mode trên máy thật.",
    "Flutter doesn't use the OS's widgets; it paints every pixel with its Impeller or Skia engine. The UI is a tree of immutable widgets. When state changes, Flutter rebuilds widgets, compares them with the element tree and repaints only what changed. Native features are called through platform channels.",
    "Use const for widgets that never change, and split widgets to limit rebuilds. Long lists need ListView.builder. Measure smoothness in profile mode on a real device.",
    ["counter.dart", `class _CounterState extends State<Counter> {
  int n = 0;

  @override
  Widget build(BuildContext context) => TextButton(
        onPressed: () => setState(() => n++),
        child: Text('$n'),
      );
}`]),
  "react-native": D("Code JavaScript chạy trên engine Hermes, React tạo cây component và renderer Fabric ánh xạ thành view gốc của Android và iOS. Kiến trúc mới dùng JSI để JavaScript gọi trực tiếp native, thay cho bridge gửi JSON như trước.",
    "Nên bắt đầu bằng Expo. Kiểm tra thư viện có hỗ trợ New Architecture không trước khi cài. Danh sách dài dùng FlatList hoặc FlashList, đừng map trong ScrollView.",
    "JavaScript runs on the Hermes engine, React builds the component tree and the Fabric renderer maps it to native Android and iOS views. The new architecture uses JSI so JavaScript can call native code directly, replacing the old bridge that passed JSON.",
    "Start with Expo. Check that a library supports the New Architecture before installing it. Use FlatList or FlashList for long lists instead of mapping inside a ScrollView.",
    ["Terminal", `npx create-expo-app@latest my-app
cd my-app
npx expo start`]),
  swiftui: D("Bạn mô tả giao diện theo state, SwiftUI theo dõi phụ thuộc và cập nhật phần liên quan. View là struct rất nhẹ được tạo lại liên tục, còn state thật được framework giữ ngoài struct. @State sở hữu dữ liệu, @Binding cho view con sửa dữ liệu đó.",
    "Đừng làm việc nặng trong body vì nó được gọi rất nhiều lần. API mới thường yêu cầu phiên bản iOS mới, hãy chốt deployment target sớm. Chỗ còn thiếu thì nhúng UIKit qua UIViewRepresentable.",
    "You describe the UI as a function of state, and SwiftUI tracks dependencies and updates the relevant parts. Views are light structs recreated constantly, while real state is stored by the framework outside them. @State owns data; @Binding lets a child view edit it.",
    "Never do heavy work in body, because it's called very often. New APIs usually need a recent iOS version, so fix your deployment target early. Fill gaps by embedding UIKit with UIViewRepresentable.",
    ["Counter.swift", `struct Counter: View {
    @State private var n = 0

    var body: some View {
        Button("\\(n)") { n += 1 }
    }
}`]),
  "jetpack-compose": D("Hàm @Composable mô tả giao diện. Khi state được đọc bên trong thay đổi, Compose chạy lại những hàm đó (recomposition) và bỏ qua hàm có tham số không đổi. remember giữ giá trị qua các lần recomposition.",
    "Đưa state lên component cha (state hoisting) để dễ test. Side effect phải nằm trong LaunchedEffect hoặc tương tự, không gọi trực tiếp trong composable. rememberSaveable giữ state khi xoay màn hình.",
    "@Composable functions describe the UI. When state they read changes, Compose reruns those functions (recomposition) and skips ones whose parameters haven't changed. remember keeps values across recompositions.",
    "Hoist state to the parent so components are easy to test. Side effects belong in LaunchedEffect or similar, never directly in a composable. rememberSaveable keeps state through screen rotation.",
    ["Counter.kt", `@Composable
fun Counter() {
    var n by rememberSaveable { mutableIntStateOf(0) }
    Button(onClick = { n++ }) { Text("$n") }
}`]),
  electron: D("Một main process chạy Node.js quản lý cửa sổ và truy cập hệ thống. Mỗi cửa sổ là một renderer process chạy Chromium. Hai bên liên lạc qua IPC, preload script là nơi mở ra một API nhỏ và an toàn cho giao diện.",
    "Giữ contextIsolation bật và nodeIntegration tắt, nếu không một lỗi XSS có thể chiếm cả máy. Cập nhật Electron đều đặn vì nó kèm theo bản vá Chromium. Bản phát hành cần code signing.",
    "A main process running Node.js manages windows and system access. Each window is a renderer process running Chromium. They communicate over IPC, and the preload script exposes a small, safe API to the UI.",
    "Keep contextIsolation on and nodeIntegration off, or an XSS bug can take over the whole machine. Update Electron regularly because it carries Chromium's security fixes. Releases need code signing.",
    ["preload.js", `const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("files", {
  open: () => ipcRenderer.invoke("dialog:open"),
});`]),
  tauri: D("Tauri dùng WebView có sẵn của hệ điều hành: WebView2 trên Windows, WKWebView trên macOS, WebKitGTK trên Linux. Giao diện gọi các command viết bằng Rust qua IPC, và mỗi quyền truy cập hệ thống phải được khai báo trong capability.",
    "Phải test giao diện trên từng hệ điều hành vì engine khác nhau. Build cho một hệ điều hành thường cần chạy trên chính hệ đó, hãy dùng CI với nhiều runner.",
    "Tauri uses the operating system's own WebView: WebView2 on Windows, WKWebView on macOS and WebKitGTK on Linux. The UI calls commands written in Rust over IPC, and every system permission must be declared in a capability.",
    "Test the UI on each operating system, since the engines differ. Building for an OS usually has to happen on that OS, so use CI with several runners.",
    ["lib.rs", `#[tauri::command]
fn greet(name: &str) -> String {
    format!("Xin chào, {name}")
}`]),
  unity: D("Một scene chứa các GameObject, mỗi GameObject được gắn component như Transform, Rigidbody hay script MonoBehaviour. Unity gọi Update mỗi frame và FixedUpdate theo nhịp vật lý cố định. Khi build, IL2CPP chuyển C# thành C++ rồi biên dịch ra mã máy.",
    "Nhân tốc độ với Time.deltaTime để không phụ thuộc FPS. Tránh Instantiate và Destroy liên tục, hãy dùng object pooling để không kích hoạt GC giữa lúc chơi. Nhớ commit cả file .meta vào Git.",
    "A scene holds GameObjects, each carrying components such as Transform, Rigidbody or MonoBehaviour scripts. Unity calls Update every frame and FixedUpdate at a fixed physics rate. At build time IL2CPP converts C# to C++ and compiles it to machine code.",
    "Multiply speeds by Time.deltaTime so they don't depend on FPS. Avoid constant Instantiate and Destroy; use object pooling to keep the GC quiet during play. Commit the .meta files to Git.",
    ["Mover.cs", `public class Mover : MonoBehaviour
{
    [SerializeField] private float speed = 5f;

    private void Update()
    {
        transform.Translate(Vector3.forward * speed * Time.deltaTime);
    }
}`]),
  unreal: D("Mọi thứ trong level là Actor gắn các component. Logic viết bằng C++ hoặc Blueprint, thường kết hợp cả hai. Nanite tự chọn mức chi tiết hình học theo khoảng cách, Lumen tính ánh sáng gián tiếp động. Multiplayer dùng mô hình server có thẩm quyền và replication.",
    "Con trỏ tới UObject phải có UPROPERTY, nếu không GC có thể thu hồi. Viết hệ thống lõi bằng C++ và để tinh chỉnh ở Blueprint. File .uasset là nhị phân, cần Git LFS hoặc Perforce.",
    "Everything in a level is an Actor with components. Logic is written in C++, Blueprint or usually both. Nanite picks geometry detail by distance, and Lumen computes dynamic indirect light. Multiplayer uses an authoritative server with replication.",
    "Pointers to UObjects need UPROPERTY, or the GC may collect them. Write core systems in C++ and leave tuning to Blueprint. .uasset files are binary, so use Git LFS or Perforce.",
    ["Door.h", `UCLASS()
class ADoor : public AActor
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    float OpenAngle = 90.f;
};`]),
  godot: D("Game là cây node: mỗi node làm một việc, scene là cây node lưu lại và lồng vào scene khác được. Node báo sự kiện bằng signal nên các phần ít phụ thuộc nhau. Logic viết bằng GDScript hoặc C#, phần cần tốc độ dùng GDExtension.",
    "Nên \"gọi xuống, báo hiệu lên\": node cha gọi hàm của node con, node con phát signal cho cha. Khai báo kiểu trong GDScript giúp bắt lỗi sớm và chạy nhanh hơn. Ví dụ Godot 3 thường không chạy nguyên trên Godot 4.",
    "A game is a tree of nodes. Each node does one job, and a scene is a saved node tree that can be nested in others. Nodes announce events through signals, keeping parts loosely coupled. Logic uses GDScript or C#, with GDExtension for speed-critical parts.",
    "Follow \"call down, signal up\": parents call methods on children, children emit signals to parents. Static types in GDScript catch errors early and run faster. Godot 3 examples often don't run unchanged on Godot 4.",
    ["player.gd", `extends CharacterBody2D

@export var speed: float = 200.0

func _physics_process(_delta: float) -> void:
    velocity = Input.get_vector("left", "right", "up", "down") * speed
    move_and_slide()`]),
  phaser: D("Phaser chạy game loop dựa trên requestAnimationFrame và vẽ bằng WebGL hoặc Canvas. Mỗi scene có ba hàm chính: preload tải asset, create dựng đối tượng, update chạy mỗi frame.",
    "Gộp ảnh thành texture atlas để giảm draw call. Trình duyệt chỉ cho phát âm thanh sau khi người dùng tương tác, nên cần màn hình bấm để bắt đầu.",
    "Phaser runs a game loop on requestAnimationFrame and draws with WebGL or Canvas. Each scene has three main functions: preload loads assets, create builds objects and update runs every frame.",
    "Pack images into a texture atlas to cut draw calls. Browsers only play audio after a user interaction, so add a tap-to-start screen.",
    ["game.js", `new Phaser.Game({
  type: Phaser.AUTO,
  width: 480,
  height: 320,
  physics: { default: "arcade" },
  scene: {
    preload() { this.load.image("hero", "hero.png"); },
    create() { this.hero = this.physics.add.sprite(100, 100, "hero"); },
  },
});`]),
  django: D("Request đi qua chuỗi middleware, URLconf chọn view, view dùng ORM lấy dữ liệu rồi render template hoặc trả JSON. ORM lazy: truy vấn chỉ chạy khi bạn thật sự dùng kết quả. Migration ghi lại thay đổi schema thành file.",
    "Lỗi N+1 rất hay gặp, sửa bằng select_related và prefetch_related. Ở production phải tắt DEBUG, đặt ALLOWED_HOSTS và chạy bằng Gunicorn hoặc Uvicorn sau Nginx, không dùng runserver.",
    "A request passes through middleware, the URLconf picks a view, and the view uses the ORM and renders a template or returns JSON. The ORM is lazy: a query runs only when you use its result. Migrations record schema changes as files.",
    "The N+1 problem is very common; fix it with select_related and prefetch_related. In production turn DEBUG off, set ALLOWED_HOSTS and run Gunicorn or Uvicorn behind Nginx, never runserver.",
    ["views.py", `def order_list(request):
    orders = Order.objects.select_related("customer").filter(paid=True)
    return render(request, "orders.html", {"orders": orders})`]),
  fastapi: D("FastAPI đọc type hint của hàm để parse và validate dữ liệu bằng Pydantic, đồng thời sinh schema OpenAPI cho trang /docs. Phần HTTP dựa trên Starlette theo chuẩn ASGI. Hàm async def chạy trên event loop, còn def thường được đưa vào thread pool.",
    "Gọi thư viện blocking bên trong async def sẽ chặn mọi request khác, hãy dùng def thường hoặc thư viện async. Production chạy nhiều worker và đặt sau Nginx hoặc Caddy.",
    "FastAPI reads type hints to parse and validate data with Pydantic, and generates an OpenAPI schema for the /docs page. The HTTP layer is Starlette on the ASGI standard. async def functions run on the event loop; plain def functions go to a thread pool.",
    "Calling a blocking library inside async def stalls every other request; use plain def or an async library. In production, run several workers behind Nginx or Caddy.",
    ["main.py", `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.post("/items")
def create(item: Item) -> Item:
    return item

# uvicorn main:app --host 127.0.0.1 --port 8000 --workers 2`]),
  express: D("Express là một chuỗi middleware. Mỗi hàm nhận (req, res, next), có thể trả response hoặc gọi next() để đi tiếp. Thứ tự khai báo quyết định thứ tự chạy. Middleware xử lý lỗi có bốn tham số và đặt cuối cùng.",
    "Từ Express 5, lỗi trong handler async được tự chuyển tới middleware lỗi, còn Express 4 phải tự bắt và gọi next(err). Đứng sau proxy thì cấu hình trust proxy để lấy đúng IP của client.",
    "Express is a chain of middleware. Each function receives (req, res, next) and either responds or calls next() to continue. Declaration order is execution order. Error-handling middleware takes four parameters and goes last.",
    "From Express 5, errors in async handlers reach the error middleware automatically; in Express 4 you must catch them and call next(err). Behind a proxy, configure trust proxy to get the real client IP.",
    ["server.js", `import express from "express";

const app = express();
app.use(express.json());

app.get("/users/:id", async (req, res) => {
  res.json(await findUser(req.params.id));
});

app.use((err, req, res, next) => res.status(500).json({ error: "Internal error" }));
app.listen(3000, "127.0.0.1");`]),
  nestjs: D("Ứng dụng chia thành module. Controller nhận request, provider chứa nghiệp vụ và được inject qua constructor. Request đi qua middleware, guard, interceptor, pipe rồi mới tới handler. Bên dưới mặc định dùng Express, đổi sang Fastify được.",
    "Bật ValidationPipe toàn cục để validate DTO. Circular dependency giữa các module thường là dấu hiệu nên tách lại ranh giới, thay vì dùng forwardRef.",
    "The application is split into modules. Controllers receive requests; providers hold business logic and are injected through constructors. A request passes middleware, guards, interceptors and pipes before the handler. It runs on Express by default and can switch to Fastify.",
    "Enable a global ValidationPipe to validate DTOs. Circular dependencies between modules usually mean the boundaries need rethinking rather than a forwardRef.",
    ["users.controller.ts", `@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get(":id")
  @UseGuards(AuthGuard)
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.users.findOne(id);
  }
}`]),
  "spring-boot": D("Spring tạo và nối các bean trong IoC container. Spring Boot thêm auto-configuration: thấy thư viện nào trên classpath thì cấu hình sẵn thứ tương ứng. Các tính năng như @Transactional hoạt động nhờ proxy bọc quanh bean.",
    "Vì dùng proxy, gọi method @Transactional từ chính class đó sẽ không mở transaction. Cẩn thận N+1 query của JPA. Chỉ mở những endpoint Actuator cần thiết ra ngoài.",
    "Spring creates and wires beans in an IoC container. Spring Boot adds auto-configuration: it sees a library on the classpath and configures it. Features such as @Transactional work through a proxy wrapped around the bean.",
    "Because of that proxy, calling a @Transactional method from within the same class won't start a transaction. Watch for JPA's N+1 queries. Expose only the Actuator endpoints you need.",
    ["UserController.java", `@RestController
@RequestMapping("/users")
class UserController {
    private final UserRepository repo;

    UserController(UserRepository repo) { this.repo = repo; }

    @GetMapping("/{id}")
    User one(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }
}`]),
  dotnet: D("Compiler dịch C# hoặc F# thành IL, một dạng mã trung gian. Lúc chạy, phần CLR trong runtime dịch IL thành mã máy và tự dọn bộ nhớ. Muốn mở app nhanh hơn thì dùng Native AOT để dịch sẵn ra mã máy.",
    "Máy viết code cần SDK, máy chỉ chạy app thì cần runtime là đủ. Bản số chẵn là LTS, hỗ trợ 3 năm, bản số lẻ hỗ trợ 2 năm. Dùng file `global.json` để cả nhóm chạy cùng một bản SDK.",
    "The compiler turns C# or F# into IL, an intermediate code. At run time the CLR inside the runtime turns IL into machine code and cleans up memory. For faster startup, Native AOT compiles to machine code ahead of time.",
    "A development machine needs the SDK; a machine that only runs the app needs just the runtime. Even-numbered versions are LTS with 3 years of support, odd-numbered ones get 2. Use a `global.json` file to keep the whole team on one SDK version."),
  aspnet: D("Kestrel là web server tích hợp sẵn. Request đi qua pipeline middleware theo đúng thứ tự khai báo trong Program.cs. Dependency injection có sẵn với ba vòng đời: Singleton, Scoped (theo request) và Transient.",
    "UseAuthentication phải đứng trước UseAuthorization. Đừng inject service Scoped như DbContext vào Singleton. Với EF Core, dùng AsNoTracking cho truy vấn chỉ đọc.",
    "Kestrel is the built-in web server. Requests flow through a middleware pipeline in the order declared in Program.cs. Dependency injection is built in with three lifetimes: Singleton, Scoped (per request) and Transient.",
    "UseAuthentication must come before UseAuthorization. Don't inject a Scoped service such as DbContext into a Singleton. In EF Core, use AsNoTracking for read-only queries.",
    ["Program.cs", `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDb>();
var app = builder.Build();

app.MapGet("/users/{id:int}", async (int id, AppDb db) =>
    await db.Users.FindAsync(id) is { } user ? Results.Ok(user) : Results.NotFound());

app.Run();`]),
  laravel: D("Request vào public/index.php, qua middleware tới controller. Service container tự khởi tạo và inject phụ thuộc. Eloquent theo mẫu Active Record: mỗi model tương ứng một bảng. Việc nặng được đẩy vào queue cho worker xử lý.",
    "Dùng with() để eager load và tránh N+1. Khi deploy chạy config:cache và route:cache, sau đó env() chỉ còn dùng được trong file config. Web root phải trỏ vào thư mục public, không phải gốc dự án.",
    "A request enters public/index.php and passes middleware to a controller. The service container builds and injects dependencies. Eloquent follows Active Record: one model per table. Heavy work goes to a queue for workers.",
    "Eager load with with() to avoid N+1. When deploying, run config:cache and route:cache; after that, env() only works inside config files. The web root must be the public folder, not the project root.",
    ["OrderController.php", `public function index()
{
    return Order::with('customer')
        ->where('status', 'paid')
        ->latest()
        ->paginate(20);
}`]),
  gin: D("Gin dùng router dạng radix tree để tìm handler nhanh, chạy trên net/http của Go. Mỗi request do một goroutine xử lý. gin.Context mang request, response và dữ liệu được middleware truyền theo chuỗi.",
    "Không dùng gin.Context trong goroutine khác sau khi handler kết thúc, hãy gọi c.Copy(). Đặt GIN_MODE=release ở production và cấu hình timeout trên http.Server.",
    "Gin uses a radix tree router to find handlers quickly, on top of Go's net/http. Each request is handled by a goroutine. gin.Context carries the request, the response and data passed along the middleware chain.",
    "Don't use gin.Context in another goroutine after the handler returns; call c.Copy(). Set GIN_MODE=release in production and configure timeouts on http.Server.",
    ["main.go", `r := gin.Default()

r.GET("/users/:id", func(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"id": c.Param("id")})
})

r.Run("127.0.0.1:8080")`]),
  postgresql: D("Mỗi kết nối là một process riêng. MVCC giữ nhiều phiên bản của một dòng, nên đọc không chặn ghi và ngược lại. Thay đổi được ghi vào WAL trước khi vào file dữ liệu, nhờ đó phục hồi được sau sự cố và dùng cho replication.",
    "Kết nối khá tốn tài nguyên, nhiều client thì dùng PgBouncer. VACUUM dọn phiên bản dòng cũ, transaction mở quá lâu sẽ cản việc này. Đọc kế hoạch thực thi bằng EXPLAIN ANALYZE trước khi thêm index.",
    "Each connection is its own process. MVCC keeps several versions of a row, so reads don't block writes or the reverse. Changes go to the WAL before the data files, which enables crash recovery and replication.",
    "Connections are fairly expensive; with many clients, use PgBouncer. VACUUM cleans up old row versions, and long-open transactions hold it back. Read the plan with EXPLAIN ANALYZE before adding an index.",
    ["index.sql", `CREATE INDEX CONCURRENTLY idx_orders_customer
    ON orders (customer_id, created_at DESC);

EXPLAIN ANALYZE
SELECT * FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;`]),
  mysql: D("Engine mặc định InnoDB lưu dòng dữ liệu ngay trong cây B+ của primary key (clustered index). Index phụ chứa giá trị primary key, nên tra qua index phụ thường cần thêm một lần tìm. Binlog ghi lại thay đổi để replication.",
    "Dùng utf8mb4, vì utf8 trong MySQL chỉ có 3 byte và không lưu được emoji. Primary key nên ngắn và tăng dần. Bản sao đọc có độ trễ, đọc ngay sau khi ghi có thể thấy dữ liệu cũ.",
    "The default InnoDB engine stores rows inside the primary key's B+ tree (a clustered index). Secondary indexes hold the primary key value, so using one usually needs another lookup. The binlog records changes for replication.",
    "Use utf8mb4: MySQL's utf8 is only 3 bytes and can't store emoji. Keep primary keys short and increasing. Read replicas lag, so reading right after a write may return old data.",
    ["schema.sql", `CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`]),
  "sql-server": D("Dữ liệu nằm trong các page 8 KB, bảng thường được sắp theo clustered index. Trình tối ưu chọn execution plan dựa trên thống kê và lưu lại để dùng tiếp. Mức cô lập mặc định dùng khóa, nên người đọc và người ghi có thể chờ nhau.",
    "Cân nhắc bật READ_COMMITTED_SNAPSHOT để giảm chặn giữa đọc và ghi. Parameter sniffing có thể khiến một plan tốt với tham số này lại chậm với tham số khác. Query Store giúp tìm truy vấn bị chậm đi.",
    "Data lives in 8 KB pages, and tables are usually ordered by a clustered index. The optimiser picks an execution plan from statistics and caches it. The default isolation level uses locks, so readers and writers can block each other.",
    "Consider READ_COMMITTED_SNAPSHOT to reduce blocking between readers and writers. Parameter sniffing can make a plan that suits one parameter slow for another. Query Store helps you find queries that got slower.",
    ["setup.sql", `ALTER DATABASE Shop SET READ_COMMITTED_SNAPSHOT ON;

SELECT TOP (20) Id, Total
FROM dbo.Orders
WHERE CustomerId = @CustomerId
ORDER BY CreatedAt DESC;`]),
  sqlite: D("SQLite là thư viện chạy ngay trong process của app, không qua mạng. Toàn bộ dữ liệu nằm trong một file gồm các page B-tree. Ở chế độ WAL, nhiều kết nối đọc được trong khi một kết nối đang ghi, nhưng mỗi lúc chỉ có một người ghi.",
    "Bật WAL và busy_timeout để tránh lỗi database is locked. Foreign key mặc định tắt, phải bật cho từng kết nối. Đừng đặt file trên ổ mạng. Backup bằng lệnh .backup, đừng chép file khi đang ghi.",
    "SQLite is a library running inside your app's process, with no network involved. All data sits in one file of B-tree pages. In WAL mode many connections can read while one writes, but there is only one writer at a time.",
    "Turn on WAL and busy_timeout to avoid \"database is locked\". Foreign keys are off by default and must be enabled per connection. Don't put the file on a network drive. Back up with .backup rather than copying the file mid-write.",
    ["setup.sql", `PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;
PRAGMA foreign_keys = ON;

-- shell: sqlite3 app.db ".backup backup.db"`]),
  mongodb: D("Dữ liệu là document BSON nằm trong collection. Replica set có một primary nhận ghi và các secondary sao chép, primary chết thì bầu node mới. Sharding chia collection ra nhiều cụm theo shard key.",
    "Thiết kế theo cách truy vấn: dữ liệu hay đọc cùng nhau thì nhúng, dữ liệu tăng mãi thì tách và tham chiếu. Một document tối đa 16 MB. Luôn bật authentication và không mở cổng 27017 ra Internet.",
    "Data is stored as BSON documents in collections. A replica set has one primary taking writes and secondaries that copy it; if the primary dies, a new one is elected. Sharding splits a collection across clusters by shard key.",
    "Design around your queries: embed data that's read together, and reference data that grows without limit. A document is at most 16 MB. Always enable authentication and never expose port 27017 to the Internet.",
    ["orders.js", `db.orders.createIndex({ customerId: 1, createdAt: -1 });

db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$customerId", total: { $sum: "$amount" } } },
  { $sort: { total: -1 } },
]);`]),
  redis: D("Dữ liệu nằm trong RAM và lệnh được thực thi tuần tự trên một thread chính, nên từng lệnh là atomic. Persistence có hai kiểu: RDB chụp snapshot định kỳ, AOF ghi lại từng lệnh. Key có TTL sẽ tự hết hạn.",
    "Lệnh quét toàn bộ như KEYS sẽ chặn mọi client, dùng SCAN thay thế. Đặt maxmemory và chính sách eviction khi làm cache. Nhiều key hết hạn cùng lúc dễ gây cache stampede, nên cộng thêm TTL ngẫu nhiên.",
    "Data lives in RAM and commands execute one after another on a main thread, so each command is atomic. There are two kinds of persistence: RDB takes periodic snapshots, AOF logs each command. Keys with a TTL expire by themselves.",
    "Full scans such as KEYS block every client; use SCAN. Set maxmemory and an eviction policy when caching. Many keys expiring together can cause a cache stampede, so add a random offset to TTLs.",
    ["redis-cli", `SET user:42 "{...}" EX 300
GET user:42

INCR rate:203.0.113.7
EXPIRE rate:203.0.113.7 60 NX`]),
  git: D("Mỗi commit là một snapshot của toàn bộ dự án, trỏ tới commit cha và được định danh bằng hash. Branch chỉ là con trỏ tới một commit nên tạo rất nhanh. Thay đổi đi qua ba vùng: working tree, staging area và repository.",
    "Merge giữ nguyên lịch sử, rebase viết lại lịch sử, nên đừng rebase branch đã chia sẻ. Lỡ commit mật khẩu thì phải đổi mật khẩu ngay, xóa ở commit sau không đủ. git reflog cứu được phần lớn commit tưởng đã mất.",
    "Each commit is a snapshot of the whole project, pointing to its parent and identified by a hash. A branch is just a pointer to a commit, so creating one is instant. Changes pass through three areas: working tree, staging area and repository.",
    "Merge preserves history and rebase rewrites it, so don't rebase shared branches. If you commit a password, rotate it immediately; deleting it in a later commit isn't enough. git reflog recovers most commits you thought were lost.",
    ["Terminal", `git switch -c feature/search
git add -p
git commit -m "Add station search"
git push -u origin feature/search

git reflog            # find lost commits`]),
  github: D("GitHub lưu remote repository và thêm lớp cộng tác: pull request để review trước khi merge, branch protection để bắt buộc review và CI, webhook và Actions để tự động hóa theo sự kiện.",
    "Bật 2FA và push protection để chặn lộ secret. Bảo vệ nhánh main, bắt buộc CI pass trước khi merge. Kho công khai thì ai cũng đọc được cả lịch sử commit, không chỉ phiên bản mới nhất.",
    "GitHub stores remote repositories and adds collaboration: pull requests for review before merging, branch protection to require reviews and CI, and webhooks and Actions to automate on events.",
    "Enable 2FA and push protection to block leaked secrets. Protect main and require CI to pass before merging. Anyone can read a public repository's full commit history, not just the latest version.",
    ["Terminal", `gh pr create --fill
gh pr checks --watch
gh pr merge --squash --delete-branch`]),
  docker: D("Container là process bình thường trên máy chủ, được cô lập bằng namespaces và giới hạn tài nguyên bằng cgroups. Image gồm nhiều layer chỉ đọc, mỗi lệnh trong Dockerfile có thể tạo một layer và được cache. Trên Windows và Mac, container Linux chạy trong một máy ảo nhẹ.",
    "Chép file khai báo thư viện trước, mã nguồn sau, để tận dụng cache. Dữ liệu ghi trong container sẽ mất khi xóa, phải dùng volume. Không chạy bằng root và không COPY secret vào image. Port publish bằng -p có thể vượt qua ufw.",
    "A container is an ordinary process on the host, isolated by namespaces and limited by cgroups. An image is a stack of read-only layers, and Dockerfile instructions can each create a cached layer. On Windows and Mac, Linux containers run in a light virtual machine.",
    "Copy dependency manifests before source code to benefit from caching. Data written inside a container vanishes when it's removed, so use volumes. Don't run as root or COPY secrets into an image. Ports published with -p can bypass ufw.",
    ["Dockerfile", `FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd app
USER app
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`]),
  kubernetes: D("Bạn khai báo trạng thái mong muốn bằng YAML, control plane liên tục so sánh với thực tế và sửa cho khớp (reconciliation). Trạng thái cụm lưu trong etcd. Scheduler chọn node cho pod, kubelet trên node chạy container. Service cho pod một địa chỉ ổn định.",
    "Luôn đặt requests và limits, cùng readiness probe, nếu không traffic có thể tới pod chưa sẵn sàng. Secret mặc định chỉ mã hóa base64. Dự án nhỏ nên thử Docker Compose hoặc k3s trước.",
    "You declare the desired state in YAML, and the control plane keeps comparing it with reality and correcting it (reconciliation). Cluster state lives in etcd. The scheduler picks a node for each pod, and the kubelet there runs the containers. A Service gives pods a stable address.",
    "Always set requests, limits and a readiness probe, or traffic may reach pods that aren't ready. Secrets are only base64-encoded by default. Small projects should try Docker Compose or k3s first.",
    ["deployment.yaml", `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels: { app: web }
  template:
    metadata:
      labels: { app: web }
    spec:
      containers:
        - name: web
          image: example/web:1.4.0
          readinessProbe:
            httpGet: { path: /healthz, port: 8000 }
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }`]),
  "github-actions": D("Workflow là file YAML trong .github/workflows, được kích hoạt bởi event như push hay pull_request. Workflow gồm các job chạy song song trên runner riêng, mỗi job có các step chạy lần lượt. Runner của GitHub là máy ảo mới cho mỗi job.",
    "Khai báo permissions tối thiểu cho token. Ghim action của bên thứ ba theo commit SHA. Dùng OIDC để vào cloud thay cho lưu key lâu dài. Cẩn thận với pull_request_target vì nó có quyền truy cập secret.",
    "A workflow is a YAML file in .github/workflows triggered by events such as push or pull_request. Its jobs run in parallel on separate runners, and each job runs its steps in order. GitHub-hosted runners are fresh virtual machines per job.",
    "Give the token minimal permissions. Pin third-party actions to a commit SHA. Use OIDC to reach your cloud instead of storing long-lived keys. Be careful with pull_request_target, which can access secrets.",
    ["ci.yml", `name: CI
on: [push, pull_request]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.13" }
      - run: pip install -r requirements.txt
      - run: pytest`]),
  jenkins: D("Controller giữ cấu hình và lập lịch, agent chạy build. Pipeline được mô tả trong Jenkinsfile lưu cùng mã nguồn. Webhook từ Git server kích hoạt build. Hầu hết tính năng đến từ plugin.",
    "Không chạy build trên controller. Hạn chế số plugin và cập nhật thường xuyên vì đây là nguồn lỗ hổng chính. Không mở Jenkins thẳng ra Internet. Lưu secret trong Credentials, không viết trong Jenkinsfile.",
    "The controller holds configuration and schedules work; agents run the builds. A Jenkinsfile stored with the source describes the pipeline. Webhooks from the Git server trigger builds. Most features come from plugins.",
    "Don't run builds on the controller. Keep plugins few and updated, since they're the main source of vulnerabilities. Never expose Jenkins directly to the Internet. Keep secrets in Credentials, not in the Jenkinsfile.",
    ["Jenkinsfile", `pipeline {
  agent any
  stages {
    stage('Test')   { steps { sh 'make test' } }
    stage('Deploy') {
      when { branch 'main' }
      steps { sh './deploy.sh' }
    }
  }
}`]),
  "github-pages": D("GitHub lấy file từ một branch hoặc từ artifact do Actions tạo ra, rồi phục vụ qua CDN kèm HTTPS. Không có code nào chạy ở phía server, mọi logic phải nằm trong trình duyệt hoặc gọi API bên ngoài.",
    "Trang dự án nằm ở /ten-repo/, nên đường dẫn bắt đầu bằng / sẽ sai, hãy dùng đường dẫn tương đối. SPA cần 404.html để xử lý route, hoặc dùng hash routing như trang này. Không đặt API key trong mã nguồn.",
    "GitHub takes files from a branch or an artifact built by Actions and serves them through a CDN with HTTPS. No code runs on the server, so all logic lives in the browser or in external APIs.",
    "Project sites live under /repo-name/, so paths starting with / break; use relative paths. SPAs need a 404.html for routing, or hash routing as this site uses. Never put API keys in the source.",
    ["DNS", `; custom domain: www.example.com
www   CNAME   username.github.io.`]),
  vercel: D("Mỗi lần push tạo ra một deployment bất biến có URL riêng, nhánh chính được trỏ vào domain thật. File tĩnh nằm trên CDN, còn SSR và API chạy dưới dạng function. Rollback chỉ là trỏ domain về deployment cũ.",
    "Function có giới hạn thời gian chạy và không giữ kết nối lâu, nên database cần connection pooling. Đặt giới hạn chi tiêu. Đặt region của function gần database để giảm độ trễ.",
    "Each push creates an immutable deployment with its own URL, and the main branch is mapped to your real domain. Static files sit on the CDN while SSR and APIs run as functions. A rollback simply points the domain at an older deployment.",
    "Functions have time limits and don't hold long connections, so databases need connection pooling. Set a spending limit. Place the function region near your database to cut latency.",
    ["Terminal", `npm i -g vercel
vercel            # preview deployment
vercel --prod     # production`]),
  cloudflare: D("Khi bật proxy cho DNS record, người dùng kết nối tới data center Cloudflare gần nhất nhờ anycast. Tại đó request qua WAF và cache, rồi mới tới server gốc. Workers chạy JavaScript trong V8 isolate ngay ở edge nên khởi động rất nhanh.",
    "Đặt chế độ TLS là Full (strict), chế độ Flexible để đoạn tới server gốc không mã hóa và hay gây vòng lặp redirect. Server cần đọc CF-Connecting-IP để biết IP thật. Dùng Tunnel nếu không muốn mở cổng nào.",
    "With proxying on for a DNS record, users connect to the nearest Cloudflare data centre through anycast. The request passes the WAF and cache there before reaching your origin. Workers run JavaScript in V8 isolates at the edge, so they start very quickly.",
    "Set the TLS mode to Full (strict); Flexible leaves the hop to your origin unencrypted and often causes redirect loops. Your server must read CF-Connecting-IP for the real IP. Use Tunnel if you don't want to open any ports.",
    ["worker.js", `export default {
  async fetch(request) {
    const url = new URL(request.url);
    return new Response("Hello from " + url.pathname);
  },
};`]),
  supabase: D("Mỗi dự án là một PostgreSQL thật. PostgREST tự sinh REST API từ schema. Người dùng đăng nhập nhận JWT, và Row Level Security trong database dùng JWT đó để quyết định dòng nào được đọc hoặc ghi.",
    "Client gọi thẳng vào database, nên quên bật RLS là lộ toàn bộ bảng. Key service_role bỏ qua RLS, tuyệt đối không đưa vào frontend. Quản lý schema bằng migration, đừng chỉ bấm trên dashboard.",
    "Each project is a real PostgreSQL database. PostgREST generates a REST API from the schema. Signed-in users receive a JWT, and Row Level Security in the database uses it to decide which rows they may read or write.",
    "Clients talk to the database directly, so forgetting RLS exposes the whole table. The service_role key bypasses RLS and must never reach the frontend. Manage the schema with migrations, not only by clicking in the dashboard.",
    ["policy.sql", `ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own notes" ON notes
  FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);`]),
  firebase: D("Client dùng SDK nói chuyện trực tiếp với Firestore, server của Google kiểm tra security rules cho từng request. SDK giữ bản cache cục bộ nên app chạy được khi mất mạng và đồng bộ lại sau. FCM lo việc gửi push notification.",
    "Rules để mở khi thử nghiệm mà quên siết lại là lỗi lộ dữ liệu kinh điển. Firestore tính tiền theo số document đọc, nên thiết kế để mỗi màn hình đọc ít. Đặt cảnh báo ngân sách.",
    "Clients talk to Firestore directly through the SDK, and Google's servers check security rules on every request. The SDK keeps a local cache, so apps work offline and sync later. FCM delivers push notifications.",
    "Leaving test-mode rules open is the classic data leak. Firestore bills per document read, so design screens to read few documents. Set a budget alert.",
    ["firestore.rules", `rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid}/{doc=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}`]),
  vps: D("Hypervisor chia một máy vật lý thành nhiều máy ảo, mỗi máy có kernel, RAM và địa chỉ IP riêng. Bạn vào bằng SSH với quyền root. App chạy như một service của systemd, lắng nghe ở localhost và đứng sau Nginx hoặc Caddy.",
    "Việc đầu tiên: tạo user thường, đăng nhập bằng SSH key, tắt đăng nhập bằng mật khẩu, bật firewall và cập nhật bảo mật tự động. Backup phải nằm ngoài VPS và phải thử khôi phục.",
    "A hypervisor splits a physical machine into virtual ones, each with its own kernel, RAM and IP address. You log in over SSH with root access. Apps run as systemd services listening on localhost behind Nginx or Caddy.",
    "First steps: create a normal user, log in with an SSH key, disable password login, turn on the firewall and automatic security updates. Keep backups off the VPS and test restoring them.",
    ["/etc/systemd/system/app1.service", `[Unit]
Description=App 1
After=network.target

[Service]
User=app1
WorkingDirectory=/srv/app1
ExecStart=/srv/app1/.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target`]),
  aws: D("Tài nguyên nằm trong region, mỗi region có nhiều availability zone tách biệt. VPC là mạng riêng của bạn. IAM kiểm soát mọi lời gọi API: mặc định từ chối, chỉ làm được điều policy cho phép. Phần lớn dịch vụ lớn được ghép từ EC2, S3, IAM và VPC.",
    "Không dùng tài khoản root hằng ngày, bật MFA. Ưu tiên IAM role thay cho access key. Tạo AWS Budgets ngay ngày đầu. NAT Gateway và phí truyền dữ liệu là hai khoản hay gây bất ngờ.",
    "Resources live in regions, each with several isolated availability zones. A VPC is your private network. IAM controls every API call: denied by default, allowed only by policy. Most large services build on EC2, S3, IAM and VPC.",
    "Don't use the root account day to day, and enable MFA. Prefer IAM roles to access keys. Create an AWS Budget on day one. NAT Gateways and data transfer are the usual surprise charges.",
    ["Terminal", `aws s3 sync ./dist s3://my-site --delete
aws cloudfront create-invalidation --distribution-id ID --paths "/*"`]),
  "alibaba-cloud": D("Cách tổ chức gần giống AWS: region chia thành zone, VPC là mạng riêng, RAM quản lý quyền (ở đây RAM là Resource Access Management, không phải bộ nhớ). ECS tương đương EC2, OSS tương đương S3.",
    "Dùng tài khoản RAM thay cho tài khoản gốc và bật MFA. Bản Trung Quốc và bản quốc tế là hai hệ tài khoản riêng, chọn đúng từ đầu. Phục vụ khách ở Trung Quốc đại lục thì tính thời gian đăng ký ICP trước ngày ra mắt.",
    "It is organised much like AWS: regions split into zones, a VPC is a private network, and RAM manages permissions (here RAM means Resource Access Management, not memory). ECS matches EC2 and OSS matches S3.",
    "Use RAM accounts instead of the root account and turn on MFA. The China and international sites have separate account systems, so choose the right one at the start. For users in mainland China, allow time for ICP filing before launch."),
  "oracle-cloud": D("Tài nguyên nằm trong compartment, là các ngăn lồng nhau để chia quyền và chi phí. Lõi mạng xử lý ở phần cứng riêng bên ngoài máy chủ, nên thuê được máy vật lý nguyên chiếc. Quyền viết thành câu gần tiếng Anh, gọi là policy.",
    "Máy ảo có hai lớp tường lửa: security list trên cloud và iptables trong image của Oracle, mở cổng phải mở cả hai. Đặt cảnh báo chi phí. Đừng để dữ liệu duy nhất trên máy miễn phí, vì máy ít hoạt động có thể bị thu hồi.",
    "Resources live in compartments, nested sections that separate permissions and costs. Networking runs on dedicated hardware outside the server, so you can rent a whole physical machine. Permissions are policies written almost like English sentences.",
    "Virtual machines have two firewalls: the cloud security list and iptables inside Oracle's images, so opening a port means opening both. Set a cost alert. Never keep the only copy of data on a free machine, since idle ones may be reclaimed."),
  "ibm-cloud": D("Mỗi tài nguyên thuộc một resource group, quyền cấp qua IAM. OpenShift là lớp chung: app đóng gói cho OpenShift chạy được trong công ty, trên IBM Cloud hoặc cloud khác. Code Engine chạy container và giảm về 0 khi không có khách.",
    "Dùng Code Engine cho app nhỏ, chỉ lên OpenShift khi thật sự cần vì cluster chạy liên tục tốn tiền. Xem dịch vụ cần dùng có ở region bạn chọn không. Tạo service ID cho máy móc thay vì dùng khóa của người.",
    "Every resource belongs to a resource group, with access granted through IAM. OpenShift is the shared layer: apps packaged for it run in your office, on IBM Cloud or on another cloud. Code Engine runs containers and scales to zero with no traffic.",
    "Use Code Engine for small apps and move to OpenShift only when you truly need it, since a cluster costs money around the clock. Check that the services you need exist in your region. Create service IDs for machines instead of using a person's key."),
  gcp: D("Tài nguyên được gom theo project, mỗi project có quyền và hóa đơn riêng. Cloud Run chạy container theo request và có thể giảm về 0 khi không có khách. BigQuery tách lưu trữ khỏi tính toán, truy vấn được chia cho rất nhiều worker.",
    "BigQuery theo nhu cầu tính tiền theo lượng dữ liệu quét, nên chọn đúng cột và partition bảng. Budget alert chỉ cảnh báo, không tự dừng dịch vụ. Cấp cho mỗi dịch vụ một service account với quyền tối thiểu.",
    "Resources are grouped by project, each with its own permissions and billing. Cloud Run runs containers per request and can scale to zero. BigQuery separates storage from compute and spreads a query over many workers.",
    "On-demand BigQuery bills by data scanned, so select only the columns you need and partition tables. Budget alerts only warn; they don't stop services. Give each service its own service account with minimal permissions.",
    ["Terminal", `gcloud run deploy web --source . --region asia-southeast1`]),
  azure: D("Tài nguyên nằm trong resource group, thuộc một subscription. Microsoft Entra ID quản lý danh tính cho cả người và ứng dụng. App Service chạy web không cần quản máy, AKS là Kubernetes có quản lý.",
    "Dùng managed identity thay cho chuỗi kết nối có mật khẩu, và để secret trong Key Vault. Gom tài nguyên cùng vòng đời vào một resource group để xóa gọn sau khi thử.",
    "Resources sit in resource groups that belong to a subscription. Microsoft Entra ID manages identity for people and applications. App Service runs web apps without managing machines, and AKS is managed Kubernetes.",
    "Use managed identities instead of connection strings with passwords, and keep secrets in Key Vault. Group resources with the same lifetime so you can delete them cleanly after experiments.",
    ["Terminal", `az group create --name demo --location southeastasia
az webapp up --name my-app --resource-group demo --runtime "PYTHON:3.13"
az group delete --name demo`]),
  linux: D("Kernel quản lý process, bộ nhớ, thiết bị và mạng, chương trình ở user space gọi kernel qua system call. Nhiều thứ được biểu diễn như file, kể cả thiết bị và socket. Trên Ubuntu, systemd khởi động và giám sát service, journald gom log.",
    "Máy chủ nên dùng bản LTS. Đọc log bằng journalctl trước khi đoán lỗi. Đừng sửa lỗi quyền bằng chmod 777, hãy xem lại owner. Ổ đĩa đầy là nguyên nhân sự cố rất hay gặp.",
    "The kernel manages processes, memory, devices and networking; user-space programs reach it through system calls. Many things look like files, including devices and sockets. On Ubuntu, systemd starts and supervises services and journald collects logs.",
    "Use an LTS release on servers. Read logs with journalctl before guessing. Don't fix permission errors with chmod 777; check the owner instead. A full disk is a very common cause of outages.",
    ["Terminal", `systemctl status nginx
journalctl -u nginx -n 50 --no-pager
ss -tlnp            # listening ports
df -h && free -h    # disk and memory`]),
  windows: D("Windows dùng kernel NT, ứng dụng thường gọi qua Win32 API. Cấu hình hệ thống nằm trong registry. WSL2 chạy kernel Linux thật trong máy ảo nhẹ, nên Docker và công cụ Linux hoạt động gần như bản gốc.",
    "Khi dùng WSL2, để mã nguồn trong hệ thống file của Linux vì truy cập /mnt/c chậm hơn nhiều. Khác biệt CRLF và LF hay làm hỏng script, hãy khai báo trong .gitattributes.",
    "Windows uses the NT kernel, and applications usually go through the Win32 API. System settings live in the registry. WSL2 runs a real Linux kernel in a light virtual machine, so Docker and Linux tools behave almost natively.",
    "With WSL2, keep source code in the Linux file system, because /mnt/c is much slower. CRLF versus LF differences often break scripts; declare them in .gitattributes.",
    ["PowerShell", `wsl --install -d Ubuntu
Get-NetTCPConnection -State Listen | Sort-Object LocalPort`]),
  macos: D("macOS chạy trên kernel XNU với lớp Unix bên trên, nên phần lớn công cụ dòng lệnh quen thuộc đều có. App phát hành ngoài App Store cần ký bằng Developer ID và notarize để Gatekeeper cho mở.",
    "Máy Apple silicon dùng ARM64: image Docker chỉ có bản amd64 phải giả lập và chậm. Các lệnh như sed, date là bản BSD, cú pháp khác bản GNU trên Linux.",
    "macOS runs on the XNU kernel with a Unix layer above it, so most familiar command-line tools are present. Apps released outside the App Store must be signed with a Developer ID and notarized before Gatekeeper lets them open.",
    "Apple silicon is ARM64: Docker images built only for amd64 must be emulated and run slowly. Commands such as sed and date are BSD versions whose syntax differs from GNU on Linux.",
    ["Terminal", `brew install git node
sed -i '' 's/old/new/' file.txt     # BSD sed needs ''`]),
  android: D("Mỗi app chạy trong process và user Linux riêng để cô lập. ART thực thi bytecode DEX, kết hợp AOT và JIT. Hệ điều hành có thể hủy app nền bất cứ lúc nào để lấy RAM, nên app phải lưu và khôi phục trạng thái.",
    "Đừng làm việc nặng trên main thread vì sẽ bị ANR. Công việc nền nên dùng WorkManager. Google Play yêu cầu target API level tương đối mới, cần nâng cấp hằng năm.",
    "Each app runs in its own process under its own Linux user for isolation. ART executes DEX bytecode with a mix of AOT and JIT. The OS can kill background apps at any time to reclaim RAM, so apps must save and restore state.",
    "Don't do heavy work on the main thread, or you'll get ANRs. Use WorkManager for background work. Google Play requires a fairly recent target API level, so plan a yearly update.",
    ["Terminal", `adb devices
adb install app-debug.apk
adb logcat --pid=$(adb shell pidof -s com.example.app)`]),
  ios: D("App chạy trong sandbox, chỉ truy cập được vùng dữ liệu của mình và phải xin quyền cho camera, vị trí. Mọi app phải được ký, provisioning profile quy định app nào chạy trên thiết bị nào. Hoạt động nền bị giới hạn rất chặt.",
    "Lưu token trong Keychain, không lưu trong UserDefaults. Lỗi ký app thường do certificate hoặc profile hết hạn. Thiếu chuỗi giải thích quyền trong Info.plist sẽ làm app crash khi xin quyền.",
    "Apps run in a sandbox with access only to their own data, and must ask for things like camera and location. Every app must be signed, and a provisioning profile says which app may run on which devices. Background work is tightly limited.",
    "Store tokens in the Keychain, not UserDefaults. Signing errors usually come from expired certificates or profiles. A missing permission description in Info.plist crashes the app when it asks.",
    ["Info.plist", `<key>NSCameraUsageDescription</key>
<string>Scan the QR code to sign in</string>`]),
  nginx: D("Master process đọc cấu hình và quản lý worker. Mỗi worker chạy một event loop non-blocking (epoll trên Linux), nên phục vụ được hàng nghìn kết nối mà không cần một thread cho mỗi kết nối. Nginx chọn server block theo server_name, rồi chọn location khớp nhất.",
    "Luôn chạy nginx -t trước khi reload. Dấu / cuối proxy_pass làm thay đổi đường dẫn gửi tới upstream. Nhớ truyền Host và X-Forwarded-*, và thêm header Upgrade cho WebSocket. Upload lớn bị lỗi 413 thì chỉnh client_max_body_size.",
    "The master process reads configuration and manages workers. Each worker runs a non-blocking event loop (epoll on Linux), so it serves thousands of connections without a thread for each. Nginx picks a server block by server_name, then the best matching location.",
    "Always run nginx -t before reloading. A trailing / on proxy_pass changes the path sent upstream. Forward Host and X-Forwarded-*, and add the Upgrade header for WebSocket. If uploads fail with 413, adjust client_max_body_size.",
    ["/etc/nginx/sites-available/app1.example.com", `server {
    listen 80;
    server_name app1.example.com;

    location /static/ {
        alias /srv/app1/static/;
        expires 30d;
    }

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# sudo ln -s /etc/nginx/sites-available/app1.example.com /etc/nginx/sites-enabled/
# sudo nginx -t && sudo systemctl reload nginx
# sudo certbot --nginx -d app1.example.com`]),
  caddy: D("Caddy viết bằng Go, mỗi kết nối do goroutine xử lý. Khi thấy một tên miền trong cấu hình, Caddy dùng giao thức ACME xin chứng chỉ, tự gia hạn và tự chuyển HTTP sang HTTPS. Caddyfile được chuyển thành cấu hình JSON, nạp lại không làm rớt kết nối.",
    "DNS phải trỏ đúng về server và cổng 80, 443 phải mở thì mới xin được chứng chỉ. Giữ lại thư mục dữ liệu của Caddy khi chạy bằng Docker, nếu không sẽ xin lại liên tục và chạm rate limit của Let's Encrypt.",
    "Caddy is written in Go, with goroutines handling connections. When it sees a domain in its configuration, it obtains a certificate over ACME, renews it and redirects HTTP to HTTPS. The Caddyfile is converted to a JSON configuration, and reloads don't drop connections.",
    "DNS must point to the server and ports 80 and 443 must be open before a certificate can be issued. Persist Caddy's data directory in Docker, or it will keep requesting certificates and hit Let's Encrypt's rate limits.",
    ["/etc/caddy/Caddyfile", `app1.example.com {
	encode zstd gzip
	reverse_proxy 127.0.0.1:8000
}

app2.example.com {
	reverse_proxy 127.0.0.1:8001
}

# caddy validate --config /etc/caddy/Caddyfile
# sudo systemctl reload caddy`]),
  tomcat: D("Tomcat gồm Coyote nhận kết nối HTTP và Catalina chạy servlet. Mỗi request lấy một thread trong pool, mặc định tối đa 200, hết thread thì request phải chờ. Với Java 21 trở lên có thể dùng virtual thread thay cho pool này.",
    "Để Nginx hoặc Apache HTTP Server đứng trước lo HTTPS và file tĩnh. Xóa các app mẫu và khóa trang Manager trước khi đưa lên mạng. Dùng CATALINA_BASE riêng để nâng cấp Tomcat mà không đụng vào cấu hình.",
    "Tomcat combines Coyote, which accepts HTTP connections, with Catalina, which runs servlets. Each request takes one thread from a pool, 200 by default at most; when none are free, requests wait. On Java 21 and later, virtual threads can replace the pool.",
    "Put Nginx or Apache HTTP Server in front for HTTPS and static files. Remove the sample apps and lock down the Manager page before going public. Use a separate CATALINA_BASE so upgrading Tomcat leaves your configuration alone."),
  apache: D("Cách xử lý kết nối phụ thuộc MPM: prefork dùng một process cho mỗi kết nối, còn event dùng thread và xử lý keep-alive hiệu quả hơn. Tính năng đến từ module. File .htaccess được đọc lại theo thư mục ở mỗi request.",
    "Dùng MPM event với PHP-FPM thay cho prefork với mod_php. Nếu có quyền sửa cấu hình chính thì đặt AllowOverride None để khỏi tốn công đọc .htaccess.",
    "Connection handling depends on the MPM: prefork uses a process per connection, while event uses threads and handles keep-alive more efficiently. Features come from modules. .htaccess files are re-read per directory on each request.",
    "Use the event MPM with PHP-FPM rather than prefork with mod_php. If you can edit the main configuration, set AllowOverride None to avoid the .htaccess lookups.",
    ["app1.conf", `<VirtualHost *:80>
    ServerName app1.example.com
    ProxyPreserveHost On
    ProxyPass        / http://127.0.0.1:8000/
    ProxyPassReverse / http://127.0.0.1:8000/
</VirtualHost>`]),
  traefik: D("Provider theo dõi nguồn như Docker hay Kubernetes. Khi container xuất hiện, Traefik đọc label để tạo router (khớp domain), middleware (xử lý thêm) và service (đích đến), không cần khởi động lại. Chứng chỉ được xin tự động qua ACME.",
    "Đặt exposedByDefault=false để không lộ nhầm container. Quyền truy cập Docker socket gần như quyền root trên máy, nên cân nhắc dùng socket proxy. Đừng mở dashboard ra ngoài khi chưa có xác thực.",
    "Providers watch sources such as Docker or Kubernetes. When a container appears, Traefik reads its labels to create routers (matching a domain), middlewares (extra processing) and services (the target), with no restart. Certificates are obtained through ACME.",
    "Set exposedByDefault=false so containers aren't exposed by accident. Access to the Docker socket is close to root on the host, so consider a socket proxy. Don't publish the dashboard without authentication.",
    ["compose.yaml", `services:
  app1:
    image: example/app1
    labels:
      - traefik.enable=true
      - traefik.http.routers.app1.rule=Host(\`app1.example.com\`)
      - traefik.http.routers.app1.tls.certresolver=le
      - traefik.http.services.app1.loadbalancer.server.port=8000`]),
  haproxy: D("Frontend nhận kết nối, ACL quyết định gửi tới backend nào, backend chia tải theo thuật toán như roundrobin hoặc leastconn. Ở mode tcp, HAProxy chỉ chuyển byte (L4), ở mode http thì hiểu header và đường dẫn (L7). Health check loại server hỏng khỏi vòng.",
    "Bản thân HAProxy cũng có thể là single point of failure, hệ thống quan trọng nên chạy hai máy với Keepalived. Health check nên gọi endpoint thật như /healthz thay vì chỉ kiểm tra cổng mở.",
    "A frontend accepts connections, ACLs choose a backend, and the backend balances load with algorithms such as roundrobin or leastconn. In tcp mode HAProxy only passes bytes (L4); in http mode it understands headers and paths (L7). Health checks remove failed servers from rotation.",
    "HAProxy itself can be a single point of failure, so important systems run two with Keepalived. Health checks should call a real endpoint such as /healthz, not just test an open port.",
    ["haproxy.cfg", `frontend web
    mode http
    bind :80
    default_backend app

backend app
    mode http
    balance leastconn
    option httpchk GET /healthz
    server app1 10.0.0.11:8000 check
    server app2 10.0.0.12:8000 check`]),
  envoy: D("Listener nhận kết nối, chuỗi filter xử lý, route chọn cluster đích. Trong service mesh, mỗi service có một Envoy đứng cạnh làm sidecar, control plane như Istio đẩy cấu hình xuống qua xDS API. Nhờ vậy retry, mTLS và tracing không cần viết trong app.",
    "Retry không giới hạn có thể làm sự cố nặng thêm, hãy đặt retry budget và timeout. Thường không viết cấu hình Envoy bằng tay mà dùng qua Istio hoặc Envoy Gateway.",
    "A listener accepts connections, a filter chain processes them and a route selects the target cluster. In a service mesh each service has an Envoy beside it as a sidecar, and a control plane such as Istio pushes configuration through the xDS API. Retries, mTLS and tracing then need no app code.",
    "Unlimited retries can worsen an outage; set retry budgets and timeouts. People rarely write Envoy configuration by hand and use Istio or Envoy Gateway instead."),
  pingora: D("Bạn viết một struct cài đặt trait ProxyHttp. Mỗi request đi qua các giai đoạn, mỗi giai đoạn là một hàm có thể ghi đè: request_filter để chặn hoặc xác thực, upstream_peer để chọn server đích, response_filter để sửa phản hồi. Chỉ upstream_peer là bắt buộc. Pingora chạy đa luồng nên các thread dùng chung connection tới upstream, giảm số lần bắt tay TCP và TLS.",
    "Pingora không tự cấp chứng chỉ HTTPS và không phục vụ file tĩnh như Caddy hay Nginx, những phần đó bạn phải tự lo. Theo dõi changelog khi nâng cấp vì API chưa ổn định.",
    "You write a struct that implements the ProxyHttp trait. Each request passes through phases, and each phase is a function you can override: request_filter to block or authenticate, upstream_peer to choose the target server, response_filter to edit the response. Only upstream_peer is required. Pingora is multithreaded, so threads share upstream connections, which means fewer TCP and TLS handshakes.",
    "Pingora doesn't issue HTTPS certificates or serve static files the way Caddy or Nginx do; those are up to you. Read the changelog when upgrading, since the API isn't stable yet.",
    ["src/main.rs", `// Cargo.toml: async-trait = "0.1", pingora = { version = "0.9", features = ["proxy"] }
use async_trait::async_trait;
use pingora::prelude::*;

struct Gateway;

#[async_trait]
impl ProxyHttp for Gateway {
    type CTX = ();
    fn new_ctx(&self) {}

    async fn upstream_peer(&self, session: &mut Session, _ctx: &mut ()) -> Result<Box<HttpPeer>> {
        // /api goes to one app, everything else to another
        let path = session.req_header().uri.path();
        let addr = if path.starts_with("/api") { "127.0.0.1:4000" } else { "127.0.0.1:3000" };
        Ok(Box::new(HttpPeer::new(addr, false, String::new())))
    }
}

fn main() {
    let mut server = Server::new(None).unwrap();
    server.bootstrap();
    let mut proxy = http_proxy_service(&server.configuration, Gateway);
    proxy.add_tcp("0.0.0.0:8080");
    server.add_service(proxy);
    server.run_forever();
}`]),
  "google-play": D("Bạn tải lên một AAB, Google Play tạo APK tối ưu cho từng thiết bị và ký bằng key do Play App Signing giữ. Bản phát hành đi qua các track: internal, closed, open rồi production, và có thể phát hành theo phần trăm.",
    "Giữ kỹ upload key. Phát hành dần và theo dõi crash rate, ANR rate trong Android vitals trước khi lên 100%. Khai báo Data safety phải khớp với SDK bạn thật sự dùng.",
    "You upload an AAB, and Google Play builds APKs optimised for each device and signs them with a key held by Play App Signing. Releases move through internal, closed, open and production tracks, and can roll out by percentage.",
    "Keep your upload key safe. Roll out gradually and watch crash and ANR rates in Android vitals before reaching 100%. The Data safety form must match the SDKs you really use.",
    ["Terminal", `./gradlew bundleRelease
# app/build/outputs/bundle/release/app-release.aab`]),
  "app-store": D("Bản build được ký và tải lên từ Xcode, qua kiểm tra tự động rồi phân phối bằng TestFlight. Khi nộp phát hành, Apple duyệt theo App Review Guidelines. Có thể phát hành theo giai đoạn trong bảy ngày.",
    "Lý do bị từ chối hay gặp: app lỗi khi duyệt, thiếu tài khoản demo, không có chức năng xóa tài khoản, bán nội dung số mà không theo quy định thanh toán của Apple. Nên tính thời gian duyệt vào lịch ra mắt.",
    "A signed build is uploaded from Xcode, checked automatically and distributed with TestFlight. On submission, Apple reviews it against the App Review Guidelines. Releases can be phased over seven days.",
    "Common rejection reasons: crashes during review, no demo account, no way to delete an account, or selling digital content outside Apple's payment rules. Include review time in your launch plan."),
  "microsoft-store": D("Bạn giữ tên app trong Partner Center rồi nộp gói MSIX, hoặc link HTTPS tới file MSI, EXE. Gói qua bước certification rồi mới lên kho. Với MSIX, Store thay chữ ký của bạn bằng chữ ký của Microsoft nên máy người dùng không hiện cảnh báo.",
    "File MSI, EXE phải cài được ở chế độ im lặng và mỗi phiên bản cần một link riêng. Phát hành dần theo phần trăm rồi mới mở hết. App dùng cổng thanh toán của Microsoft thì mất 15%, game 12%.",
    "You reserve a name in Partner Center, then submit an MSIX package or an HTTPS link to an MSI or EXE. Packages pass certification before going live. For MSIX, the Store replaces your signature with Microsoft's, so users see no warnings.",
    "MSI and EXE installers must support silent install, and each version needs its own URL. Roll out by percentage before going to everyone. Microsoft's own payment system takes 15% for apps and 12% for games.",
    ["Terminal", `winget install "Microsoft Store Developer CLI"
msstore init .
msstore publish . --packageRolloutPercentage 10`]),
  "f-droid": D("Mỗi app có một file metadata trong repo fdroiddata, ghi link mã nguồn và cách build. Server build lại từ mã nguồn, ký APK rồi cập nhật danh mục. App hỗ trợ reproducible build thì có thể giữ chữ ký của chính tác giả.",
    "Gắn tag cho từng bản phát hành để F-Droid tự nhận ra bản mới. Tách phần dùng Google Play Services hay Firebase ra một build flavor riêng. Bản F-Droid và bản Google Play thường khác chữ ký, nên người dùng không cài đè lên nhau được.",
    "Each app has a metadata file in the fdroiddata repo with the source link and build steps. The server rebuilds from source, signs the APK and updates the catalogue. Apps with reproducible builds can keep the author's own signature.",
    "Tag every release so F-Droid can detect new versions. Move code that uses Google Play Services or Firebase into a separate build flavor. F-Droid and Google Play builds usually have different signatures, so one can't install over the other.",
    ["metadata/com.example.notes.yml", `Categories: [Writing]
License: GPL-3.0-only
SourceCode: https://github.com/an/notes
Repo: https://github.com/an/notes.git
Builds:
  - versionName: 1.2.0
    versionCode: 12
    commit: v1.2.0
    subdir: app
    gradle: [yes]
AutoUpdateMode: Version
UpdateCheckMode: Tags`]),
  "chrome-web-store": D("Bạn tải zip lên Developer Dashboard, điền mô tả, ảnh và lý do xin từng quyền. Google duyệt xong thì extension lên kho, trình duyệt của người dùng tự tải bản mới. Phần lớn được duyệt trong vài ngày, có khi vài tuần.",
    "Mọi code phải nằm trong gói, không được tải script từ server về chạy. Chỉ xin quyền thật sự cần, vì quyền rộng làm duyệt lâu và khiến người dùng ngại cài. Mỗi lần đăng phải tăng version trong manifest.json.",
    "You upload a zip to the Developer Dashboard, then add a description, screenshots and a reason for each permission. Once Google approves it, users' browsers fetch updates by themselves. Most reviews finish within days, some take weeks.",
    "All code must be inside the package; scripts can't be fetched from a server and run. Ask only for permissions you need, since broad ones slow the review and put users off. Raise the version in manifest.json for every upload.",
    ["Terminal", `cd dist && zip -r ../extension.zip .`]),
  steam: D("Game được chia thành depot và tải lên bằng SteamPipe, chỉ phần thay đổi mới được truyền. Branch cho phép giữ bản beta song song bản chính. Steamworks SDK cung cấp achievement, lưu đám mây, matchmaking.",
    "Mở trang cửa hàng sớm để gom wishlist trước ngày ra mắt. Trang cửa hàng và bản build đều phải được duyệt trước. Tham gia Next Fest với bản demo tốt là cách tiếp cận người chơi hiệu quả.",
    "A game is divided into depots and uploaded with SteamPipe, which transfers only what changed. Branches let you keep a beta beside the main version. The Steamworks SDK provides achievements, cloud saves and matchmaking.",
    "Open your store page early to collect wishlists before launch. Both the page and the build are reviewed beforehand. A good demo in Next Fest is an effective way to reach players."),
  itch: D("Bạn tải file game lên hoặc dùng công cụ dòng lệnh butler, chỉ gửi phần khác biệt giữa hai phiên bản. Game HTML5 được nhúng chạy ngay trong trang. Người bán tự đặt giá và tỷ lệ chia cho itch.io.",
    "Bản web phải có index.html ở gốc file zip. Bản Windows chưa ký số có thể bị SmartScreen cảnh báo. Dùng butler trong CI để tự đăng bản mới.",
    "You upload game files or use the butler command-line tool, which sends only the difference between versions. HTML5 games are embedded and run on the page. Sellers set their own price and itch.io's share.",
    "Web builds need index.html at the root of the zip. Unsigned Windows builds may trigger a SmartScreen warning. Use butler in CI to publish new versions automatically.",
    ["Terminal", `butler push build/web username/my-game:html5
butler push build/windows username/my-game:windows`]),
  chrome: D("Chromium tách browser process, GPU process và các renderer process theo site để cô lập lỗi và bảo mật. Blink dựng trang, V8 biên dịch và chạy JavaScript. Trình duyệt áp dụng same-origin policy, và CORS là cơ chế để server nới lỏng nó.",
    "Tab Performance và Lighthouse giúp tìm điểm chậm. Đo ở cửa sổ ẩn danh để extension không làm sai kết quả. Lỗi CORS phải sửa ở server, không sửa được ở frontend.",
    "Chromium separates the browser process, GPU process and per-site renderer processes for fault isolation and security. Blink renders pages and V8 compiles and runs JavaScript. The browser enforces the same-origin policy, and CORS is how a server relaxes it.",
    "The Performance tab and Lighthouse help find slow spots. Measure in an incognito window so extensions don't skew results. CORS errors must be fixed on the server, not in the frontend."),
  safari: D("WebKit dựng trang, JavaScriptCore chạy JavaScript. Trên iPhone, hầu hết trình duyệt khác cũng dùng WebKit bên dưới, nên lỗi ở Safari thường xuất hiện cả trên Chrome của iOS. Intelligent Tracking Prevention giới hạn cookie và bộ nhớ của bên thứ ba.",
    "Dùng 100dvh thay cho 100vh vì thanh địa chỉ thay đổi chiều cao. Ô nhập có cỡ chữ dưới 16px sẽ bị tự phóng to. Để debug trên iPhone cần nối với Web Inspector trên máy Mac.",
    "WebKit renders pages and JavaScriptCore runs JavaScript. On iPhone, almost every other browser also runs WebKit underneath, so a Safari bug usually appears in Chrome for iOS too. Intelligent Tracking Prevention limits third-party cookies and storage.",
    "Use 100dvh rather than 100vh, because the address bar changes the height. Inputs with text under 16px trigger auto-zoom. Debugging on an iPhone needs Web Inspector on a Mac.",
    ["safari.css", `.screen { min-height: 100vh; min-height: 100dvh; }
input   { font-size: 16px; }
.bar    { padding-bottom: env(safe-area-inset-bottom); }`]),
  firefox: D("Gecko dựng trang, SpiderMonkey chạy JavaScript, cả hai độc lập với Chromium và WebKit. Stylo, bộ xử lý CSS viết bằng Rust, tính style song song trên nhiều nhân. Trình theo dõi bên thứ ba bị chặn theo mặc định.",
    "Trang chạy trên Chrome mà hỏng trên Firefox thường do dùng tính năng chưa thành chuẩn, hãy tra trên MDN hoặc caniuse. Công cụ xem Grid và Flexbox của Firefox rất đáng dùng khi làm layout.",
    "Gecko renders pages and SpiderMonkey runs JavaScript, both independent of Chromium and WebKit. Stylo, its CSS engine written in Rust, computes styles in parallel across cores. Third-party trackers are blocked by default.",
    "A page that works in Chrome but breaks in Firefox often relies on a non-standard feature; check MDN or caniuse. Firefox's Grid and Flexbox inspectors are well worth using for layout work."),
  sentry: D("SDK bắt exception chưa được xử lý, kèm stack trace, breadcrumb và phiên bản release, rồi gửi về server. Sentry gom các lỗi giống nhau thành một issue. Với frontend, source map giúp đổi stack trace đã nén về mã nguồn gốc.",
    "Tải source map lên trong CI nhưng đừng công khai. Lọc dữ liệu cá nhân trước khi gửi. Đặt sample rate cho tracing để kiểm soát chi phí, và gắn release để biết bản nào gây lỗi.",
    "The SDK catches unhandled exceptions with the stack trace, breadcrumbs and release version, and sends them to the server. Sentry groups similar errors into one issue. For frontends, source maps turn minified stack traces back into original code.",
    "Upload source maps in CI but don't publish them. Strip personal data before sending. Set a tracing sample rate to control cost, and tag releases so you know which version caused an error.",
    ["main.py", `import sentry_sdk

sentry_sdk.init(
    dsn="https://KEY@oXXX.ingest.sentry.io/YYY",
    release="web@1.4.0",
    traces_sample_rate=0.1,
)`]),
  "uptime-kuma": D("Uptime Kuma là app Node.js lưu cấu hình và lịch sử trong database, gửi kiểm tra HTTP, TCP hoặc ping theo chu kỳ. Khi thất bại quá số lần cho phép, nó gửi thông báo. Push monitor làm ngược lại: cron job của bạn phải gọi vào đúng hạn.",
    "Đặt trên máy khác với hệ thống được theo dõi, nếu không cả hai cùng sập. Cho thử lại vài lần để tránh báo động giả. Dùng push monitor để biết backup có chạy thật không.",
    "Uptime Kuma is a Node.js app that keeps settings and history in a database and runs HTTP, TCP or ping checks at intervals. After enough failures it sends a notification. Push monitors work in reverse: your cron job must call in on time.",
    "Run it on a different machine from what it watches, or both go down together. Allow a few retries to avoid false alarms. Use a push monitor to confirm that backups really ran.",
    ["Terminal", `docker run -d --restart=always \\
  -p 127.0.0.1:3001:3001 \\
  -v uptime-kuma:/app/data \\
  --name uptime-kuma louislam/uptime-kuma:2`]),
  "google-analytics": D("GA4 ghi mọi thứ dưới dạng event kèm tham số, kể cả lượt xem trang. gtag.js gửi event từ trình duyệt, Measurement Protocol gửi từ server. Dữ liệu được xử lý rồi hiện trong báo cáo, và có thể xuất sang BigQuery để tự truy vấn.",
    "Số liệu thường thấp hơn thực tế vì ad blocker và người dùng từ chối theo dõi. Không gửi thông tin cá nhân như email trong event. Cần xin phép trước ở những nơi luật yêu cầu, như EU.",
    "GA4 records everything as events with parameters, including page views. gtag.js sends events from the browser and the Measurement Protocol sends them from a server. Processed data appears in reports and can be exported to BigQuery.",
    "Figures are usually below reality because of ad blockers and users who decline tracking. Never send personal data such as emails in events. Ask for consent first where the law requires it, as in the EU.",
    ["events.js", `gtag("event", "sign_up", { method: "email" });`]),
  vscode: D("Main process quản lý cửa sổ, renderer chạy Monaco, extension host là process riêng nên extension treo không kéo sập UI. Tính năng ngôn ngữ đi qua language server theo LSP. Với Remote SSH, VS Code Server chạy trên máy đích, còn UI vẫn ở local.",
    "Commit .vscode/extensions.json và settings.json để cả đội dùng chung cấu hình. Khi editor chậm, chạy Developer: Show Running Extensions hoặc Extension Bisect. Workspace Trust chặn task tự chạy khi mở repo lạ, nên giữ bật.",
    "The main process manages windows, the renderer runs Monaco, and the extension host is a separate process so a hung extension can't take down the UI. Language features go through language servers over LSP. With Remote SSH, VS Code Server runs on the target while the UI stays local.",
    "Commit .vscode/extensions.json and settings.json so the team shares its configuration. When the editor slows down, run Developer: Show Running Extensions or Extension Bisect. Keep Workspace Trust on; it stops tasks from running automatically in unknown repos.",
    [".vscode/settings.json", `{
  "editor.formatOnSave": true,
  "files.eol": "\\n",
  "[python]": { "editor.defaultFormatter": "charliermarsh.ruff" }
}`]),
  rscode: D("Workbench của VS Code được port sang Rust và vẽ bằng GPUI, framework UI dùng GPU của Zed, nên không có Chromium hay DOM. Extension viết bằng JavaScript vẫn chạy trong extension host của VS Code trên runtime Bun. Extension cài từ Open VSX thay cho Marketplace của Microsoft.",
    "Dự án rất mới, nên giữ VS Code song song khi thử. Kiểm tra extension bạn cần có trên Open VSX không, vì Pylance, Remote SSH và C/C++ của Microsoft không có ở đó. Số liệu tốc độ và bộ nhớ là do dự án tự công bố.",
    "VS Code's workbench is ported to Rust and drawn with GPUI, Zed's GPU-based UI framework, so there is no Chromium or DOM. JavaScript extensions still run in VS Code's extension host on the Bun runtime. Extensions come from Open VSX instead of Microsoft's Marketplace.",
    "The project is very new, so keep VS Code alongside while you try it. Check that your extensions exist on Open VSX: Microsoft's Pylance, Remote SSH and C/C++ don't. Speed and memory figures are published by the project itself."),
  zed: D("GPUI dựng UI trực tiếp trên GPU qua Metal, Vulkan hoặc DirectX. Buffer là CRDT nên nhiều người sửa cùng lúc mà không cần khóa. Tree-sitter parse tăng dần để highlight và outline, còn phân tích ngữ nghĩa giao cho language server.",
    "Extension chạy trong sandbox WebAssembly với API hẹp hơn VS Code, nên kiểm tra trước các extension bạn phụ thuộc. Trên Linux cần driver Vulkan hoạt động tốt. Cấu hình dự án đặt trong .zed/settings.json.",
    "GPUI draws the UI directly on the GPU through Metal, Vulkan or DirectX. Buffers are CRDTs, so several people can edit without locks. Tree-sitter parses incrementally for highlighting and outlines, while semantic analysis goes to language servers.",
    "Extensions run in a WebAssembly sandbox with a narrower API than VS Code, so check the ones you rely on first. Linux needs a working Vulkan driver. Project settings live in .zed/settings.json.",
    [".zed/settings.json", `{
  "format_on_save": "on",
  "tab_size": 2,
  "vim_mode": false
}`]),
  sublime: D("Core C++ dùng toolkit UI riêng, có thể render bằng GPU. File được nạp và tokenize theo cú pháp .sublime-syntax, không cần language server. Plugin Python chạy trong plugin host riêng.",
    "Cài Package Control rồi thêm package LSP nếu cần go to definition và diagnostics. Bản dùng thử không giới hạn thời gian nhưng cần mua license để dùng lâu dài. Phối hợp tốt với Sublime Merge để xem diff.",
    "The C++ core uses its own UI toolkit and can render on the GPU. Files are loaded and tokenised with .sublime-syntax grammars, with no language server needed. Python plugins run in a separate plugin host.",
    "Install Package Control, then the LSP package if you want go to definition and diagnostics. The evaluation has no time limit, but continued use needs a licence. It pairs well with Sublime Merge for diffs."),
  neovim: D("Core giữ buffer, window và state, UI kết nối qua msgpack-RPC nên terminal, GUI hay plugin VS Code đều dùng chung một core. LSP client gửi yêu cầu bất đồng bộ tới language server. Cấu hình là Lua thuần trong init.lua.",
    "Đặt cấu hình trong Git và commit lockfile của plugin manager để rollback được. Chạy :checkhealth khi clipboard, LSP hoặc Tree-sitter lỗi. API thay đổi giữa các bản minor, nên đọc :help news trước khi nâng cấp.",
    "The core holds buffers, windows and state, and UIs connect over msgpack-RPC, so a terminal, a GUI or a VS Code plugin can share it. The LSP client talks to language servers asynchronously. Configuration is plain Lua in init.lua.",
    "Keep your config in Git and commit the plugin manager's lockfile so you can roll back. Run :checkhealth when the clipboard, LSP or Tree-sitter fails. APIs change between minor releases, so read :help news before upgrading.",
    ["~/.config/nvim/init.lua", `vim.g.mapleader = " "
vim.o.number = true
vim.o.expandtab = true
vim.o.shiftwidth = 2

vim.keymap.set("n", "<leader>w", "<cmd>write<cr>")`]),
  lazyvim: D("lazy.nvim đọc các plugin spec, gộp spec của LazyVim với spec của bạn, rồi nạp plugin theo event, filetype, command hoặc phím. Extras là nhóm spec bật thêm cho từng ngôn ngữ. mason.nvim cài language server và formatter.",
    "Bắt đầu từ repo starter rồi chỉ thêm file trong lua/plugins, không sửa bản gốc. Commit lazy-lock.json. Khi có lỗi, tắt bớt plugin bằng enabled = false để khoanh vùng.",
    "lazy.nvim reads plugin specs, merges LazyVim's with yours, then loads plugins by event, filetype, command or key. Extras are optional spec groups per language. mason.nvim installs language servers and formatters.",
    "Start from the starter repo and only add files under lua/plugins rather than editing the original. Commit lazy-lock.json. When something breaks, narrow it down with enabled = false.",
    ["lua/plugins/editor.lua", `return {
  { "folke/flash.nvim", enabled = false },
  {
    "nvim-treesitter/nvim-treesitter",
    opts = { ensure_installed = { "go", "rust", "python" } },
  },
}`]),
  jetbrains: D("IntelliJ Platform parse mã nguồn thành PSI tree và dựng index cho toàn dự án, gồm cả dependency. Refactor và inspection chạy trên PSI nên hiểu kiểu và phạm vi, thay vì so khớp chữ. Remote Development chạy backend trên server, client chỉ vẽ UI.",
    "Đánh dấu thư mục build và node_modules là Excluded để giảm indexing. Tăng heap trong Help, Change Memory Settings với repo lớn. Commit .idea có chọn lọc, bỏ workspace.xml.",
    "The IntelliJ Platform parses source into a PSI tree and indexes the whole project, dependencies included. Refactorings and inspections work on the PSI, so they understand types and scopes instead of matching text. Remote Development runs the backend on a server while the client draws the UI.",
    "Mark build folders and node_modules as Excluded to cut indexing. Raise the heap under Help, Change Memory Settings for large repos. Commit .idea selectively and leave out workspace.xml."),
  "visual-studio": D("Solution gom nhiều project, MSBuild build theo dependency graph. Roslyn cung cấp phân tích ngữ nghĩa và analyzer cho C#, còn MSVC lo C++. Debugger gắn được vào process managed, native hoặc cả hai cùng lúc.",
    "Visual Studio Installer chọn theo workload, chỉ cài phần cần. Lưu file .vsconfig để máy khác cài giống hệt. Kiểm tra điều kiện license Community trước khi dùng trong công ty.",
    "A solution groups projects, and MSBuild builds them by dependency graph. Roslyn provides semantic analysis and analyzers for C#, while MSVC handles C++. The debugger attaches to managed code, native code or both at once.",
    "The Visual Studio Installer works by workload, so install only what you need. Save a .vsconfig file to reproduce the setup elsewhere. Check the Community licence terms before using it in a company.",
    ["Developer PowerShell", `msbuild App.sln /m /p:Configuration=Release
dotnet test --no-build -c Release`]),
  xcode: D("Project gồm target và scheme, build system biên dịch Swift bằng swiftc và C, C++, Objective-C bằng Clang, rồi link và ký. Archive tạo gói để đẩy lên App Store Connect. Simulator chạy app dạng process trên macOS, không giả lập phần cứng.",
    "Simulator không phản ánh hiệu năng, camera hay push thực tế, nên luôn test trên máy thật. Xóa DerivedData khi build lỗi khó hiểu. Trong CI dùng xcodebuild cùng xcode-select để cố định phiên bản.",
    "A project holds targets and schemes. The build system compiles Swift with swiftc and C, C++ and Objective-C with Clang, then links and signs. Archiving produces the package for App Store Connect. The Simulator runs apps as macOS processes and doesn't emulate hardware.",
    "The Simulator doesn't reflect real performance, camera or push behaviour, so always test on a device. Delete DerivedData when builds fail mysteriously. In CI, use xcodebuild with xcode-select to pin the version.",
    ["Terminal", `xcodebuild test \\
  -scheme MyApp \\
  -destination 'platform=iOS Simulator,name=iPhone 17'`]),
  "android-studio": D("Gradle sync đọc build script để dựng mô hình dự án, Android Gradle Plugin biên dịch Kotlin thành DEX và đóng gói APK hoặc AAB. adb nối IDE với thiết bị hoặc emulator để cài, debug và đọc Logcat.",
    "Bật configuration cache và build cache của Gradle để giảm thời gian build. Emulator cần hardware acceleration. Đo hiệu năng Compose bằng bản release có R8, vì bản debug chậm hơn nhiều.",
    "Gradle sync reads the build scripts to model the project, and the Android Gradle Plugin compiles Kotlin to DEX and packages an APK or AAB. adb links the IDE to a device or emulator for installing, debugging and Logcat.",
    "Enable Gradle's configuration cache and build cache to cut build times. The emulator needs hardware acceleration. Measure Compose performance on a release build with R8, because debug builds are much slower.",
    ["Terminal", `./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb logcat --pid=$(adb shell pidof com.example.app)`]),
  "claude-code": D("Harness gửi ngữ cảnh và danh sách tool cho model, model trả về tool call, harness kiểm tra quyền rồi thực thi và đưa kết quả lại vào vòng lặp. CLAUDE.md được nạp vào context mỗi session. Subagent chạy trong context riêng để không làm đầy context chính.",
    "Giữ CLAUDE.md ngắn và cụ thể: lệnh build, test, quy ước. Dùng hook cho việc bắt buộc phải chạy, vì hook là code chứ không phụ thuộc model. Làm việc trên branch riêng, xem diff trước khi merge.",
    "The harness sends context and tool definitions to the model, the model returns tool calls, and the harness checks permissions, runs them and feeds results back into the loop. CLAUDE.md is loaded into context every session. Subagents use their own context so the main one doesn't fill up.",
    "Keep CLAUDE.md short and specific: build and test commands, conventions. Use hooks for anything that must always run, since hooks are code and don't depend on the model. Work on a separate branch and review the diff before merging.",
    ["Terminal", `claude "fix the failing tests in src/auth"

# headless, for CI
claude -p "summarize the changes in this branch" --output-format json`]),
  codex: D("CLI chạy vòng lặp agent trên máy bạn. Sandbox của OS giới hạn file và mạng mà lệnh được chạm tới, còn approval policy quyết định khi nào phải hỏi bạn. Đây là hai lớp riêng, chỉnh độc lập được.",
    "Ghi quy ước dự án vào AGENTS.md. Mặc định mạng bị chặn, nên cài dependency trước hoặc duyệt khi được hỏi. Chỉ tắt sandbox trong container hoặc VM dùng một lần.",
    "The CLI runs the agent loop on your machine. An OS sandbox limits which files and network a command can touch, while the approval policy decides when to ask you. They are separate layers, configured independently.",
    "Put project conventions in AGENTS.md. The network is blocked by default, so install dependencies beforehand or approve when asked. Disable the sandbox only inside a container or disposable VM.",
    ["Terminal", `codex --sandbox workspace-write --ask-for-approval on-request

# non-interactive
codex exec "run the tests and explain the failures"`]),
  antigravity: D("Completion (Supercomplete) đề xuất nhiều dòng một lúc, Tab-to-Jump đưa con trỏ tới chỗ có vẻ cần sửa tiếp theo. Bảng agent bên cạnh ghi lại từng lượt và danh sách file đã đổi; thay đổi được tô ngay trong file để bạn nhận hoặc bỏ.",
    "Đọc diff từng lượt rồi mới nhận, và comment vào đúng dòng để agent sửa tiếp. Đang quen editor khác thì thử extension trước khi chuyển hẳn. Sản phẩm đổi nhanh, nên đối chiếu tài liệu theo đúng phiên bản.",
    "Completion (Supercomplete) suggests several lines at once, and Tab-to-Jump moves the cursor to the next likely edit. The agent panel records each turn and the files it changed; edits are highlighted in the file for you to accept or reject.",
    "Read each turn's diff before accepting, and comment on the exact line to steer the agent. If you're used to another editor, try the extension before switching. The product changes fast, so match the docs to your version."),
  "antigravity-app": D("Mỗi project là một nhóm thư mục kèm quyền và cấu hình riêng. Agent chính chia việc cho subagent chạy song song, lập plan, sửa code, chạy lệnh trong sandbox và mở trình duyệt để kiểm tra. Kết quả trả về dưới dạng artifact như plan và diff.",
    "Giữ mức quyền mặc định Request Review; mức Turbo tắt sandbox và cho agent đụng tới toàn bộ ổ đĩa. Việc dài thì chọn worktree mới để agent không ghi đè lên code bạn đang sửa. Quyền của App và CLI lưu riêng, nên phải đặt ở cả hai nơi.",
    "A project is a set of folders with its own permissions and settings. The main agent splits work between parallel subagents, writes a plan, edits code, runs commands in a sandbox and opens a browser to check. Results come back as artifacts such as plans and diffs.",
    "Keep the default Request Review preset; Turbo turns the sandbox off and opens the whole disk to the agent. For long jobs, pick a new worktree so the agent doesn't overwrite what you're editing. The App and CLI store permissions separately, so set both."),
  cursor: D("Agent tìm code bằng Instant Grep, chỉ mục nằm ngay trên máy bạn. File nào agent mở thì nội dung vẫn được gửi cho model. Mô hình Tab dự đoán chỉnh sửa tiếp theo dựa trên các sửa đổi gần nhất. Agent mode lập kế hoạch, sửa nhiều file, chạy lệnh và đưa diff để duyệt.",
    "Đổi tên rồi nhưng vẫn dùng .cursorignore và .cursor/rules như cũ. Thêm .cursorignore cho file nhạy cảm và file sinh tự động. Rule chia theo phạm vi thư mục. Bật Privacy Mode nếu chính sách công ty yêu cầu.",
    "The agent finds code with Instant Grep, whose index stays on your machine. Files it opens are still sent to the model. The Tab model predicts your next edit from recent changes. Agent mode plans, edits several files, runs commands and presents a diff for review.",
    "The app was renamed, but .cursorignore and .cursor/rules still work the same. List sensitive and generated files in .cursorignore, and scope rules by folder. Turn on Privacy Mode if company policy requires it."),
  opencode: D("Server giữ session và gọi model, TUI chỉ là một client nên có thể gắn giao diện khác. Lớp provider trừu tượng hóa API của nhiều hãng và endpoint tương thích OpenAI. Diagnostics từ LSP được đưa lại cho model sau khi sửa file.",
    "Khai báo quyền cho lệnh bash và sửa file trong opencode.json. Model local nhỏ thường gọi tool kém ổn định, nên thử trên tác vụ ngắn trước. Đặt hạn mức chi tiêu ở phía provider.",
    "A server holds sessions and calls the model, and the TUI is just one client, so other front ends can attach. A provider layer abstracts many vendors' APIs and OpenAI-compatible endpoints. LSP diagnostics are fed back to the model after edits.",
    "Declare permissions for bash and edits in opencode.json. Small local models often call tools unreliably, so try short tasks first. Set spending limits on the provider side.",
    ["opencode.json", `{
  "$schema": "https://opencode.ai/config.json",
  "permission": { "edit": "ask", "bash": "ask" }
}`]),
  "pi": D("Pi gửi hội thoại và danh sách tool cho model, chạy tool model yêu cầu rồi gửi kết quả lại. Tool chạy bằng đúng quyền của tài khoản đang mở Pi. Project trust chỉ quyết định có nạp cấu hình của thư mục hay không, chứ không chặn lệnh.",
    "Chạy Pi trong container hoặc máy ảo khi làm với code lạ hay để chạy một mình. Chỉ đưa vào đó file và key thật sự cần. Muốn chỉ đọc thì giới hạn bằng --tools.",
    "Pi sends the conversation and its tool list to the model, runs the tools the model asks for, and returns the results. Tools run with the full permissions of the account that started Pi. Project trust only decides whether a folder's settings load; it doesn't block commands.",
    "Run Pi in a container or virtual machine for unfamiliar code or unattended work, with only the files and keys the task needs. For read-only work, limit it with --tools.",
    ["Terminal", `pi --tools read,grep,find,ls --print "Review this project"

git diff | pi --print "Review this change"`]),
  agy: D("CLI và Antigravity App chạy cùng một agent, nhưng quyền lưu riêng ở mỗi bên. Lệnh cần quyền thì hỏi bạn, trừ khi khớp một rule đã cho phép. Chế độ headless không có ai để hỏi nên việc chưa được phép sẽ bị bỏ qua.",
    "Đăng nhập một lần bằng phiên tương tác trước khi dùng headless. Trong CI, ghi rõ --mode và cấp quyền theo từng lệnh thay vì --dangerously-skip-permissions. Exit code 0 chưa chắc là xong việc: đọc cả stderr xem có tool nào bị từ chối.",
    "The CLI and the Antigravity App run the same agent, but each stores its own permissions. Actions that need permission ask you first unless they match an allow rule. Headless mode has nobody to ask, so anything not allowed is skipped.",
    "Sign in once in an interactive session before going headless. In CI, set --mode explicitly and allow individual commands instead of using --dangerously-skip-permissions. Exit code 0 doesn't prove the job was done: check stderr for refused tools.",
    ["Terminal", `agy --mode plan

# headless, JSON output
agy -p "explain the failing tests" --output-format json`]),
  "gemini-cli": D("CLI gửi câu hỏi kèm nội dung các file GEMINI.md tới model Gemini, rồi chạy tool mà model yêu cầu. Policy engine quyết định từng lệnh được chạy, bị chặn hay phải hỏi bạn. Ở chế độ headless không có ai để hỏi nên lệnh cần hỏi sẽ bị từ chối.",
    "Bắt đầu việc lớn bằng plan mode, vì chế độ này chỉ đọc. Bật --sandbox khi chạy trên code lạ, vì mặc định nó tắt. Tránh --approval-mode=yolo trên máy làm việc.",
    "The CLI sends your prompt and the contents of your GEMINI.md files to a Gemini model, then runs the tools the model asks for. A policy engine decides whether each call runs, is blocked, or needs your approval. Headless mode has nobody to ask, so calls that need approval are denied.",
    "Start big jobs in plan mode, which is read-only. Turn on --sandbox for unfamiliar code, since it is off by default. Avoid --approval-mode=yolo on your work machine.",
    ["Terminal", `gemini --approval-mode=plan

# headless, JSON output
gemini -p "explain the failing tests" --output-format json`]),
  grok: D("Mỗi lệnh đi qua hai lớp. Permission quyết định lệnh có được chạy không, còn sandbox giới hạn lệnh đó chạm tới file nào. Ở chế độ auto, một bộ phân loại tự duyệt các tool an toàn, lệnh nguy hiểm vẫn có thể hỏi lại.",
    "Bật sandbox trước khi dùng always-approve, vì mặc định nó tắt. Rule deny luôn thắng allow. Trong CI, đăng nhập bằng XAI_API_KEY và thêm --no-auto-update.",
    "Every command passes two layers. Permissions decide whether it may run, and the sandbox limits which files it can touch. In auto mode a classifier approves safe tools, while dangerous ones may still ask.",
    "Turn the sandbox on before using always-approve, since it is off by default. A deny rule always beats allow. In CI, sign in with XAI_API_KEY and add --no-auto-update.",
    ["Terminal", `cd shop
grok --sandbox workspace`]),
  "openclaw": D("Tin nhắn từ mỗi kênh vào Gateway, Gateway ghép với bộ nhớ và skill rồi gửi cho model. Model gọi tool như đọc file, chạy lệnh, mở trình duyệt, kết quả quay lại kênh bạn đã nhắn. Gateway mặc định chỉ nghe trên chính máy đó.",
    "Chạy trên máy hoặc VPS riêng, không chạy bằng tài khoản quản trị. Bật sandbox cho các phiên không phải của bạn. Người lạ nhắn tới phải nhập mã ghép đôi. Đọc nội dung skill trước khi cài, và chạy `openclaw security audit` sau mỗi lần đổi cấu hình.",
    "Messages from each channel reach the Gateway, which adds memory and skills and sends them to the model. The model calls tools such as reading files, running commands or opening a browser, and the result returns to the same channel. By default the Gateway only listens on its own machine.",
    "Run it on a separate machine or VPS and not as an administrator. Turn on sandboxing for sessions other than your own. Unknown senders must use a pairing code. Read a skill before installing it, and run `openclaw security audit` after changing settings.",
    ["Terminal", "npm install -g openclaw@latest --allow-scripts=openclaw\nopenclaw onboard --install-daemon\nopenclaw gateway status\nopenclaw security audit"]),
  "hermes": D("Một tiến trình gateway nhận tin từ mọi kênh. Lệnh có thể chạy ngay trên máy, trong Docker, qua SSH hoặc trên dịch vụ sandbox. Bộ nhớ và skill lưu thành file trong thư mục `~/.hermes`, nên chuyển máy thì chép theo được.",
    "Cho lệnh chạy trong Docker thay vì trên máy thật. Đọc lại skill nó tự viết trước khi cho chạy theo lịch. Đặt hạn mức chi tiêu ở nhà cung cấp model, vì việc chạy nền có thể lặp cả đêm.",
    "One gateway process takes messages from every channel. Commands can run on the machine, in Docker, over SSH or on a sandbox service. Memory and skills are files in `~/.hermes`, so they can move with you.",
    "Run commands in Docker, not on the real machine. Review the skills it writes before scheduling them. Set a spending limit with the model provider, since background work can loop all night.",
    ["Terminal", "hermes setup      # first-time wizard\nhermes model      # choose provider and model\nhermes tools      # turn tools on or off\nhermes gateway    # Telegram, Discord, Slack...\nhermes doctor     # find problems"]),
  "grok-bot": D("Mỗi tài khoản có một máy tính cloud chạy liên tục. Bot nào cũng thấy file và phiên đăng nhập trên đó, chỉ hội thoại và vai trò là riêng. Auto Review xét từng hành động, việc nhạy cảm thì dừng lại chờ bạn duyệt.",
    "Đừng coi việc tách bot là lớp bảo mật. Thêm luật Ask first cho gửi, xóa, mua, đổi quyền. Cất mật khẩu trong Vault để bot đăng nhập mà không đọc được. Thẻ duyệt từ việc chạy nền tự hết hạn sau 30 phút.",
    "Each account has one cloud computer that keeps running. Every bot sees its files and logged-in sessions; only conversations and roles are separate. Auto Review checks each action and stops sensitive ones for your approval.",
    "Don't treat separate bots as a security boundary. Add Ask first rules for sending, deleting, buying and changing permissions. Keep passwords in Vault so bots can sign in without reading them. Approval cards from background work expire after 30 minutes.",
    ["Prompt", "Compare last week's ad results with the plan.\nDraft a budget change and show me:\n- current value\n- proposed value\n- expected impact\nDo not change the campaign. Do not message anyone."]),
  "muse-agent": D("Agent và dữ liệu của bạn cùng nằm trong một máy ảo Linux tách riêng, chạy tiếp khi bạn đóng app. Muse nối tới lịch, email qua connector, còn trang không có connector thì dùng trình duyệt trong máy ảo.",
    "Chỉ bật connector đang cần. Muse hỏi lại trước khi gửi email hay mua hàng, nên đọc kỹ người nhận và số tiền. Nếu bạn làm web bán hàng, kiểm tra xem luồng thanh toán có chạy được khi khách là agent không.",
    "The agent and your data share one isolated Linux virtual machine that keeps running after you close the app. Muse reaches calendars and email through connectors, and uses the browser in the machine for sites without one.",
    "Only turn on connectors you need. Muse asks before sending email or buying, so check the recipient and the amount. If you build a shop, test that checkout works when the customer is an agent.",
    ["Prompt", "Find a table for 4 on Saturday, 7 pm, near the office.\nUnder 400,000 VND per person, no seafood.\nShow me 3 options. Ask before booking."]),
  "claude-duet": D("Duet chạy trên một máy tính cloud riêng nên đóng app vẫn làm tiếp. Nó đọc app qua connector, trang nào không có connector thì mở bằng trình duyệt cloud. Tab Tasks liệt kê việc đang làm và việc chờ bạn trả lời.",
    "Cho phép từng lần bằng Allow once, chỉ đặt luật cho làm luôn với việc ít rủi ro. Ngắt connector thì nó ngừng đọc, nhưng thứ đã đọc có thể còn trong hội thoại và bộ nhớ. Với gói Team, chủ tổ chức bật tắt được cho cả nhóm.",
    "Duet runs on its own cloud computer, so it continues after you close the app. It reads apps through connectors and opens other sites in a cloud browser. The Tasks tab lists work in progress and anything waiting for you.",
    "Approve one at a time with Allow once, and only set standing permission for low-risk steps. Disconnecting an app stops new reading, but what it already read can remain in chats and memory. On Team plans, owners can switch it on or off for everyone.",
    ["Prompt", "Every Friday at 3 pm, list what I promised people this week.\nMark anything overdue.\nDraft the follow-ups, but let me send them."]),
  "dots": D("Dot lấy ngữ cảnh từ bộ nhớ ChatGPT, làm việc trên máy cloud của nó và giao phần nặng cho các luồng ChatGPT Work hoặc Codex. Bạn dừng nó lúc nào cũng được.",
    "Giao mục tiêu kèm tiêu chí xong việc, đừng chỉ giao chủ đề. Bật ít plugin thôi, mỗi plugin là thêm một nơi dữ liệu có thể đi qua. Muốn app của bạn có mặt trong đó thì viết plugin với một MCP server.",
    "A dot takes context from ChatGPT memory, works on its own cloud computer and passes heavy parts to ChatGPT Work or Codex threads. You can pause it at any time.",
    "Give a goal with a clear definition of done, not just a topic. Keep plugins few: each is another place data can go. To have your own app available there, build a plugin with an MCP server.",
    ["Prompt", "Goal: a 10-slide update on Q4 sales by Thursday.\nUse the sheet \"Sales 2026\" and last quarter's deck.\nDone when: every number has a source cell.\nAsk me before sharing it with anyone."]),
  muse: D("Lệnh shell được tách thành từng đoạn rồi xét riêng, nên một lệnh nguy hiểm nối phía sau lệnh an toàn vẫn bị chặn. Sandbox chỉ cho ghi trong workspace, còn .git, .muse, .agents thì chỉ đọc. Không bật được sandbox thì lệnh không chạy.",
    "Chỉ bấm tin tưởng workspace khi bạn biết repo đó, vì lúc đó hook và skill trong repo được nạp. Đừng dùng --yolo ngoài container. Trong CI, quyết định bằng kết quả test chứ không chỉ bằng exit code.",
    "Shell commands are split into stages and checked one by one, so a dangerous command chained after a safe one is still stopped. The sandbox allows writes only in the workspace and keeps .git, .muse and .agents read-only. If the sandbox can't start, the command doesn't run.",
    "Trust a workspace only when you know the repo, since that loads its hooks and skills. Don't use --yolo outside a container. In CI, decide by the test results, not only by the exit code.",
    ["Terminal", `cd shop
muse --approval-mode untrusted`]),
  ollama: D("Một server chạy nền ở cổng 11434, còn lệnh ollama chỉ là client. Khi có yêu cầu, nó nạp model vào VRAM, phần không vừa thì đẩy sang RAM và chạy bằng CPU, chậm hơn nhiều.",
    "Dùng ollama ps để xem model nằm trên GPU bao nhiêu phần trăm. Làm việc với agent cần context ít nhất 64000 token, nhưng context lớn cũng tốn thêm VRAM. Đừng mở cổng 11434 ra Internet vì API không có đăng nhập.",
    "A background server listens on port 11434 and the ollama command is only a client. On request it loads the model into VRAM; whatever doesn't fit spills to RAM and runs on the CPU, much slower.",
    "Use ollama ps to see what share of a model is on the GPU. Agents need at least 64000 tokens of context, which also costs VRAM. Don't expose port 11434 to the Internet, since the API has no login.",
    ["Terminal", `ollama run gemma4:e2b
ollama ps`]),
  lmstudio: D("App dùng llama.cpp để chạy file GGUF, trên Mac có thêm MLX. Mỗi runtime là một gói cập nhật riêng, nên có thể đổi bản mà không cài lại app.",
    "Cùng một model có nhiều bản nén: Q4 nhẹ, Q8 sát bản gốc hơn. Bật server thì mặc định chỉ máy bạn gọi được, cân nhắc kỹ trước khi mở cho cả mạng.",
    "The app runs GGUF files with llama.cpp, plus MLX on a Mac. Each runtime is a separate package, so you can change versions without reinstalling the app.",
    "One model comes in several quantised versions: Q4 is light, Q8 stays closer to the original. The server is only reachable from your own machine by default; think before opening it to the network.",
    ["Terminal", `lms server start
lms ps`]),
  llamacpp: D("File GGUF chứa cả trọng số, tokenizer và thông tin model, được ánh xạ thẳng từ ổ đĩa vào bộ nhớ. Bạn chọn bao nhiêu layer nằm trên GPU, phần còn lại chạy bằng CPU.",
    "Ghim một bản phát hành khi đóng gói vào app, vì tham số hay đổi tên. Kiểm tra giấy phép của model riêng với giấy phép của engine. Chỉ tải GGUF từ nguồn bạn tin.",
    "A GGUF file holds the weights, tokenizer and model details, and is mapped straight from disk into memory. You choose how many layers sit on the GPU; the rest runs on the CPU.",
    "Pin one release when bundling it in an app, since options get renamed. Check the model's licence separately from the engine's. Download GGUF files only from sources you trust.",
    ["Terminal", `llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF`]),
  vllm: D("Cách thường là chờ đủ lô rồi mới chạy. vLLM thêm yêu cầu mới vào lô ngay sau mỗi token, nên GPU không phải chờ. PagedAttention cấp bộ nhớ context theo trang giống hệ điều hành, ít bị lãng phí.",
    "Mặc định nó chiếm phần lớn VRAM để làm cache, đó không phải rò bộ nhớ. Đặt --api-key và để sau reverse proxy. Đo bằng đúng số người dùng thật, vì chạy một yêu cầu thì không thấy lợi thế.",
    "The usual way waits for a full batch. vLLM adds new requests after every token, so the GPU never waits. PagedAttention hands out context memory in pages, as an operating system does, which wastes little.",
    "It takes most of the VRAM for its cache by default; that isn't a leak. Set --api-key and keep it behind a reverse proxy. Measure with realistic user counts, since a single request shows no advantage.",
    ["Terminal", `vllm serve Qwen/Qwen2.5-1.5B-Instruct --api-key "$KEY"`]),
  deepseek: D("MoE chia model thành nhiều chuyên gia và mỗi token chỉ dùng một phần nhỏ. Nhờ vậy tính toán nhẹ, nhưng toàn bộ trọng số vẫn phải nằm trong bộ nhớ, nên máy cá nhân không chứa nổi.",
    "Tên model trong API có thể trỏ sang bản mới mà bạn không đổi gì, nên chạy lại bộ test khi kết quả khác đi. Dữ liệu nhạy cảm thì dùng bản tự host.",
    "A mixture of experts splits the model into many parts and each token uses only a few. That keeps computation light, but all the weights still have to sit in memory, which a personal computer can't hold.",
    "A model name in the API may move to a newer version without any change on your side, so rerun your tests when results shift. For sensitive data, self-host.",
    ["Python", `import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["DEEPSEEK_API_KEY"], base_url="https://api.deepseek.com")`]),
  qwen: D("Tên cho biết kích thước. 35B-A3B nghĩa là có 35 tỉ tham số nhưng mỗi token chỉ dùng 3 tỉ, nên chạy nhanh như model nhỏ dù vẫn cần chỗ chứa cho cả 35 tỉ.",
    "Đọc giấy phép của đúng bản bạn tải, vì cùng một dòng nhưng mỗi cỡ có thể khác nhau. Tắt phần suy nghĩ dài khi chỉ cần trả lời nhanh.",
    "The name tells you the size. 35B-A3B means 35 billion parameters with 3 billion used per token, so it runs as fast as a small model but still needs room for all 35 billion.",
    "Read the licence of the exact version you download, since sizes in one family can differ. Turn off long thinking when you only need a quick answer.",
    ["Terminal", `ollama run qwen3.5`]),
  gemma: D("Bản QAT được train với việc nén 4 bit ngay từ đầu, nên khi nén ít mất chất lượng hơn cách nén sau khi train. Chữ E trong E2B nghĩa là số tham số thực sự phải nằm trong bộ nhớ nhanh.",
    "Ưu tiên tag có chữ qat khi chạy bản nén. Bản nhỏ dễ bịa, nên đưa tài liệu vào prompt thay vì hỏi kiến thức. Đo trên máy yếu nhất bạn định hỗ trợ.",
    "QAT versions are trained with 4-bit compression in mind, so they lose less quality than compressing afterwards. The E in E2B is the effective parameter count that has to sit in fast memory.",
    "Prefer tags with qat when running a compressed version. Small versions make things up, so put the source text in the prompt instead of asking for facts. Measure on the weakest machine you plan to support.",
    ["Terminal", `ollama run gemma4:e2b-it-qat`]),
  "cline": D("Extension, CLI và app desktop dùng chung một lõi agent. Lõi đọc cấu trúc dự án, đề xuất từng thay đổi, chờ bạn duyệt rồi mới làm, sau đó theo dõi lỗi linter và compiler để sửa tiếp. Checkpoint lưu trạng thái file để quay lại.",
    "Bàn cách làm ở Plan mode trước. Ghi quy ước dự án vào .clinerules. Chỉ bật tự duyệt trên nhánh git sạch, và đặt giới hạn chi tiêu ở phía nhà cung cấp model.",
    "The extension, CLI and desktop app share one agent core. It reads the project structure, proposes each change, waits for approval, then watches linter and compiler errors and keeps fixing. Checkpoints save file state so you can go back.",
    "Work out the approach in Plan mode first. Put project conventions in .clinerules. Turn on auto-approve only on a clean git branch, and set a spending limit with your model provider.",
    ["Terminal", `cline -p "design the migration plan"
git diff | cline "review these changes"`]),
  copilot: D("App dựng trên GitHub Copilot CLI. Mỗi phiên có worktree và nhánh riêng nên nhiều agent chạy cùng lúc không giẫm lên nhau, chạy trên máy bạn hoặc trong sandbox trên cloud. Ba chế độ: Interactive làm từng bước cùng bạn, Plan lên kế hoạch cho bạn duyệt, Autopilot tự làm hết. Trong IDE, extension gửi đoạn code quanh con trỏ để lấy gợi ý khi gõ.",
    "Đặt quy ước vào .github/copilot-instructions.md. Quản trị viên nên cấu hình content exclusion cho file nhạy cảm. Pull request do agent mở vẫn cần người review như mọi pull request khác.",
    "The app is built on GitHub Copilot CLI. Each session has its own worktree and branch, so several agents can run without getting in each other's way, on your machine or in a cloud sandbox. There are three modes: Interactive works step by step with you, Plan writes a plan for approval, and Autopilot does it all. In IDEs, the extension sends code around the cursor to get completions.",
    "Put conventions in .github/copilot-instructions.md. Administrators should configure content exclusion for sensitive files. Agent pull requests need human review like any other.",
    [".github/copilot-instructions.md", `- Use TypeScript strict mode, no "any".
- Tests live next to the source file as *.test.ts.
- Run "pnpm lint && pnpm test" before finishing.`]),
  podman: D("Lệnh podman tự fork ra conmon rồi OCI runtime (crun), không đi qua daemon. Rootless ánh xạ UID 0 trong container thành UID thường ngoài host nhờ user namespace. Quadlet biến file .container thành unit systemd.",
    "Rootless không bind được port dưới 1024 theo mặc định. Trên SELinux, thêm :Z khi mount volume. Bật podman.socket nếu công cụ khác cần Docker API.",
    "The podman command forks conmon and then an OCI runtime (crun), with no daemon in between. Rootless mode maps UID 0 in the container to an ordinary host UID through user namespaces. Quadlet turns .container files into systemd units.",
    "Rootless containers can't bind ports below 1024 by default. On SELinux, add :Z to volume mounts. Enable podman.socket if other tools need the Docker API.",
    ["~/.config/containers/systemd/web.container", `[Container]
Image=docker.io/library/nginx:alpine
PublishPort=8080:80

[Install]
WantedBy=default.target`]),
  kiri: D("Daemon của Kiri phục vụ Docker Engine API, nên Docker CLI và Compose chỉ cần trỏ sang context kiri. Phần build dùng engine riêng là Kiri Forge, gọi BuildKit khi cần. Linux chạy thẳng trên kernel của host, macOS dùng một Linux VM, Windows dùng WSL 2.",
    "Phiên bản còn 0.x, chỉ nên dùng trên máy dev. Giữ Docker song song và đổi qua lại bằng docker context. Tự đo lại trên workload của bạn, vì con số nhanh hơn Docker Desktop do dự án tự công bố.",
    "Kiri's daemon serves the Docker Engine API, so the Docker CLI and Compose only need to point at the kiri context. Builds use its own engine, Kiri Forge, which calls BuildKit when needed. Linux runs straight on the host kernel, macOS uses one Linux VM and Windows uses WSL 2.",
    "It's still 0.x, so keep it to dev machines. Leave Docker installed and switch with docker context. Benchmark your own workload, since the faster-than-Docker-Desktop figures come from the project itself.",
    ["Terminal", `kiri run --rm alpine echo hello

# keep using the Docker CLI
docker --context kiri ps`]),
  orbstack: D("Mọi container và Linux machine dùng chung một VM nhẹ, bộ nhớ được cấp và trả lại động cho macOS. Docker engine bên trong là bản chuẩn, nên CLI và Compose dùng như cũ. Image x86 chạy qua Rosetta trên Apple silicon.",
    "Đổi qua lại với Docker Desktop bằng docker context, dữ liệu không tự dùng chung. Đặt code trong volume hoặc filesystem Linux khi I/O nặng. Dùng trong công ty cần license trả phí.",
    "All containers and Linux machines share one light VM whose memory is allocated and returned to macOS dynamically. The Docker engine inside is the standard one, so the CLI and Compose work unchanged. x86 images run through Rosetta on Apple silicon.",
    "Switch between it and Docker Desktop with docker context; their data isn't shared automatically. Keep code in volumes or the Linux filesystem for heavy I/O. Company use needs a paid licence.",
    ["Terminal", `docker context use orbstack
docker compose up -d
orb create ubuntu dev`]),
  c: D("Preprocessor mở rộng macro và include, compiler sinh object file cho từng translation unit, linker ghép lại thành binary. Bộ nhớ heap cấp phát bằng malloc và phải tự free.",
    "Bật -Wall -Wextra và chạy test với AddressSanitizer, UBSan. Compiler được phép tối ưu dựa trên giả định không có undefined behavior, nên lỗi có thể chỉ lộ ở bản release.",
    "The preprocessor expands macros and includes, the compiler emits an object file per translation unit, and the linker combines them into a binary. Heap memory comes from malloc and must be freed by hand.",
    "Turn on -Wall -Wextra and run tests under AddressSanitizer and UBSan. Compilers optimise assuming no undefined behavior, so a bug may appear only in release builds."),
  ruby: D("CRuby biên dịch mã nguồn ra bytecode chạy trên máy ảo YARV, YJIT dịch phần nóng ra mã máy. GVL chỉ cho một thread chạy Ruby tại một thời điểm, nhưng được nhả khi chờ I/O.",
    "Khóa dependency bằng Gemfile.lock và quản lý phiên bản bằng rbenv hoặc mise. Bật YJIT ở production vì thường giảm latency đáng kể, đổi lại tốn thêm bộ nhớ.",
    "CRuby compiles source to bytecode for the YARV virtual machine, and YJIT turns hot paths into machine code. The GVL lets only one thread run Ruby at a time but is released while waiting on I/O.",
    "Lock dependencies with Gemfile.lock and manage versions with rbenv or mise. Enable YJIT in production: it usually cuts latency noticeably for some extra memory."),
  lua: D("Host tạo một lua_State, đẩy hàm C vào đó rồi chạy script. Dữ liệu qua lại giữa C và Lua bằng một stack ảo. Metatable cho phép định nghĩa lại toán tử và kế thừa.",
    "Luôn khai báo local, vì quên là thành biến global. Khi cho người dùng chạy script, chỉ nạp các thư viện an toàn và giới hạn số lệnh bằng debug hook.",
    "A host creates a lua_State, registers C functions in it and runs scripts. Data crosses between C and Lua on a virtual stack. Metatables redefine operators and implement inheritance.",
    "Always declare local, or a variable becomes global. When running user scripts, load only safe libraries and cap instructions with a debug hook."),
  r: D("Phép toán trên vector gọi thẳng xuống C hoặc Fortran nên nhanh hơn vòng lặp viết bằng R. Object có ngữ nghĩa copy-on-modify. Formula như y ~ x mô tả mô hình thống kê.",
    "Dùng renv để khóa phiên bản package. Với dữ liệu lớn, chuyển sang data.table, Arrow hoặc DuckDB thay vì nạp hết vào data frame.",
    "Vector operations call straight into C or Fortran, so they beat loops written in R. Objects have copy-on-modify semantics. Formulas such as y ~ x describe statistical models.",
    "Pin package versions with renv. For large data, move to data.table, Arrow or DuckDB instead of loading everything into a data frame."),
  julia: D("Khi gọi hàm, compiler suy luận kiểu của tham số rồi sinh một bản mã máy chuyên biệt cho tổ hợp kiểu đó. Multiple dispatch chọn method theo kiểu của mọi tham số, không chỉ tham số đầu.",
    "Đặt code trong hàm, tránh biến global không có kiểu vì làm hỏng type inference. Kiểm tra bằng @code_warntype. Commit Project.toml và Manifest.toml để tái lập môi trường.",
    "On a call, the compiler infers argument types and generates machine code specialised for that combination. Multiple dispatch picks a method from the types of all arguments, not just the first.",
    "Put code in functions and avoid untyped globals, which break type inference. Check with @code_warntype. Commit Project.toml and Manifest.toml to reproduce the environment."),
  scala: D("Compiler hạ trait, case class và closure xuống bytecode JVM. Tham số given được compiler tự tìm theo kiểu, làm nền cho type class. Effect system như ZIO, Cats Effect chạy fiber trên thread pool.",
    "Thống nhất sớm phong cách của đội, vì cùng một việc có nhiều cách viết. Phiên bản Scala của Spark phải khớp với artifact, chú ý hậu tố _2.13.",
    "The compiler lowers traits, case classes and closures to JVM bytecode. Given parameters are resolved by type, which underpins type classes. Effect systems such as ZIO and Cats Effect run fibers on thread pools.",
    "Agree on a team style early, since there are many ways to write the same thing. Spark's Scala version must match your artifacts, so watch the _2.13 suffix."),
  elixir: D("Mỗi process có heap và GC riêng, giao tiếp bằng message. Scheduler của BEAM chia lượt theo số reduction nên không process nào chiếm CPU quá lâu. Supervisor áp dụng chiến lược restart theo cây.",
    "Đừng dồn mọi request qua một GenServer vì nó xử lý tuần tự và thành bottleneck. Việc nặng CPU nên giao cho NIF viết bằng Rust hoặc service khác.",
    "Each process has its own heap and GC and communicates by messages. The BEAM scheduler preempts by reduction count, so no process hogs the CPU. Supervisors restart processes according to a tree.",
    "Don't funnel every request through one GenServer: it runs sequentially and becomes a bottleneck. Hand CPU-heavy work to a Rust NIF or another service."),
  pascal: D("Mọi biến phải khai báo kiểu trong khối var trước khi dùng, nên compiler chỉ cần đọc file một lượt và chạy rất nhanh. Phép gán viết :=, còn = chỉ để so sánh. Tham số có chữ var được truyền bằng tham chiếu.",
    "Dùng Free Pascal kèm Lazarus nếu không muốn mua Delphi. Đặt {$mode objfpc}{$H+} đầu file để dùng class và chuỗi dài. Object tạo bằng Create phải tự gọi Free, nên bọc trong try finally.",
    "Every variable is declared with a type in a var block before use, so the compiler can read a file in one pass and runs very fast. Assignment is :=, while = only compares. Parameters marked var are passed by reference.",
    "Use Free Pascal with Lazarus if you don't want to buy Delphi. Put {$mode objfpc}{$H+} at the top to use classes and long strings. Objects made with Create must be released with Free, so wrap them in try finally.",
    ["hello.pas", "program Hello;\nvar\n  name: string;\n  year: integer;\nbegin\n  name := 'An';\n  year := 1970;\n  writeln('Hello ', name, ', ', year + 1);\nend."]),
  haskell: D("Biểu thức chỉ được tính khi cần, phần chưa tính lưu thành thunk trên heap. Type class cung cấp đa hình theo kiểu. GHC dịch qua ngôn ngữ trung gian Core rồi tối ưu mạnh.",
    "Dùng foldl' và strict field để tránh tích tụ thunk. Cài toolchain bằng GHCup. Chuỗi mặc định String chậm, nên dùng Text.",
    "Expressions are evaluated only when needed, and pending ones sit on the heap as thunks. Type classes give ad hoc polymorphism. GHC compiles through the Core intermediate language with heavy optimisation.",
    "Use foldl' and strict fields to avoid thunk build-up. Install the toolchain with GHCup. The default String is slow, so prefer Text."),
  assembly: D("CPU chỉ làm việc nhanh với thanh ghi, là vài chục ô nhớ nhỏ nằm ngay trong chip. Chương trình nạp dữ liệu từ RAM vào thanh ghi, tính, rồi ghi trả lại. Vòng lặp và if đều là lệnh so sánh rồi nhảy tới một nhãn.",
    "Viết phần lớn bằng C hay Rust, chỉ dùng assembly cho đoạn đã đo thấy chậm, và thử intrinsics trước. Khi gọi qua lại với C phải theo đúng calling convention: Linux và Windows truyền tham số bằng thanh ghi khác nhau.",
    "CPUs work fastest on registers, a few dozen small storage slots inside the chip. A program loads data from RAM into registers, computes, then writes it back. Loops and ifs are just a comparison followed by a jump to a label.",
    "Write most code in C or Rust, use assembly only where measurements show a slow spot, and try intrinsics first. Calls to and from C must follow the calling convention: Linux and Windows pass arguments in different registers.",
    ["loop.asm (x86-64, NASM)", `    mov eax, 0          ; total
    mov ecx, 1          ; i
again:
    add eax, ecx
    inc ecx
    cmp ecx, 10
    jle again           ; i <= 10, eax ends at 55`]),
  wasm: D("Compiler biến code nguồn thành file .wasm, trình duyệt kiểm tra tính hợp lệ rồi dịch tiếp sang mã máy. Module chỉ thấy một vùng nhớ của riêng nó và những hàm được JavaScript đưa vào. Muốn vẽ, gọi mạng hay sửa trang thì phải nhờ các hàm đó.",
    "Đo trước khi chuyển: việc nhẹ mà gọi qua lại nhiều lần có khi chậm hơn JavaScript thuần. Gom dữ liệu rồi gọi một lần. Server phải trả đúng kiểu application/wasm, và nên nén file vì bản build C++ hay Rust khá nặng.",
    "A compiler turns source code into a .wasm file, which the browser validates and then translates to machine code. A module sees only its own memory and the functions JavaScript hands it. Drawing, networking and page changes all go through those functions.",
    "Measure before switching: light work with many calls back and forth can be slower than plain JavaScript. Batch data and call once. The server must send the application/wasm type, and compress the file, since C++ and Rust builds can be large.",
    ["add.wat", `(module
  (func (export "add") (param i32 i32) (result i32)
    local.get 0
    local.get 1
    i32.add))`]),
  blood: D("Chữ `needs` sau tên hàm liệt kê những thứ hàm được dùng, `provide` quyết định dùng bản thật hay bản giả. Compiler giữ kết quả lần trước, nên `blood check` và `blood test` chỉ làm lại phần bị ảnh hưởng.",
    "Ghi đúng phiên bản compiler cho dự án vì chưa có cam kết tương thích trước 1.0. Cần mã hóa hay TLS thì dùng gói `crypto.awslc` và `tls.awslc`, không dùng bản tên `Unaudited`. Trên Windows vẫn là bản thử.",
    "`needs` after a function's name lists what it may use, and `provide` decides whether that is the real thing or a fake. The compiler keeps earlier results, so `blood check` and `blood test` redo only what is affected.",
    "Pin the exact compiler version, since nothing is promised to stay compatible before 1.0. For cryptography or TLS use the `crypto.awslc` and `tls.awslc` packages, not the ones named `Unaudited`. Windows support is still experimental."),
  rattle: D("Điều kiện viết trong `requires` và `ensures` bằng AnTT, một ngôn ngữ chứng minh. Compiler tự lo phần lớn chứng minh về bộ nhớ, phần còn lại giao cho công cụ tự động hoặc người viết. Chỉ chứng minh được đúng điều đã ghi, ghi thiếu thì lỗi vẫn lọt.",
    "Bắt đầu bằng `#![dialect(Rust)]` để viết gần như Rust, chưa cần điều kiện. Cờ `--unproved` build nhanh nhưng bỏ hết bảo đảm. Bộ công cụ còn lỗ hổng đã biết, nên đừng dùng để kiểm tra code lạ.",
    "Conditions go in `requires` and `ensures`, written in AnTT, a proof language. The compiler handles most of the reasoning about memory and leaves the rest to automation or to you. Only what you state gets proved, so a missing condition still lets a bug through.",
    "Start with `#![dialect(Rust)]` to write almost ordinary Rust without conditions. The `--unproved` flag builds fast but drops every guarantee. The toolchain has known holes, so don't use it to check untrusted code."),
  zig: D("Hàm nào cần cấp phát phải nhận allocator, nên chi phí bộ nhớ luôn lộ rõ. Lỗi là giá trị trong error union, xử lý bằng try và catch. Bản Debug và ReleaseSafe chèn kiểm tra bounds, overflow.",
    "Cố định đúng phiên bản compiler cho dự án vì mỗi bản có thể đổi cú pháp và build API. Dùng testing.allocator để phát hiện leak trong unit test.",
    "Functions that allocate must take an allocator, so memory costs are always visible. Errors are values in an error union, handled with try and catch. Debug and ReleaseSafe builds insert bounds and overflow checks.",
    "Pin the exact compiler version, since releases can change syntax and the build API. Use testing.allocator to detect leaks in unit tests."),
  markdown: D("Trình đọc tách văn bản thành khối (tiêu đề, danh sách, code) rồi xử lý phần trong dòng (đậm, link), sau đó sinh HTML. HTML viết xen vào thường được giữ lại, nhưng nơi như GitHub sẽ lọc bỏ thẻ nguy hiểm.",
    "Để một dòng trống giữa các khối, thiếu nó là lỗi hiển thị hay gặp nhất. Dùng link tương đối cho file trong repo. Hiển thị Markdown do người dùng nhập thì phải lọc HTML để tránh XSS.",
    "A parser splits the text into blocks (headings, lists, code), handles inline parts (bold, links), then produces HTML. Embedded HTML is usually kept, though sites such as GitHub strip dangerous tags.",
    "Leave a blank line between blocks; a missing one is the most common display problem. Use relative links for files in the repo. When showing Markdown typed by users, sanitise the HTML to prevent XSS."),
  json: D("Bên gửi đổi object trong bộ nhớ thành chuỗi (serialize), bên nhận đọc chuỗi thành object của ngôn ngữ mình (parse). Chuỗi và tên khóa luôn trong ngoặc kép. File trao đổi giữa các hệ thống phải là UTF-8.",
    "ID lớn hơn 2^53 nên gửi dạng chuỗi, vì JavaScript sẽ làm tròn. Ngày giờ ghi theo ISO 8601. Dữ liệu từ ngoài vào phải kiểm tra bằng JSON Schema hoặc thư viện như Zod, Pydantic. Đừng tự ghép chuỗi để tạo JSON.",
    "The sender turns an object in memory into text (serialise) and the receiver turns it into its own language's object (parse). Strings and keys always use double quotes. JSON exchanged between systems must be UTF-8.",
    "Send IDs above 2^53 as strings, because JavaScript rounds them. Write dates in ISO 8601. Validate outside data with JSON Schema or a library such as Zod or Pydantic. Never build JSON by joining strings.",
    ["user.json", "{\n  \"id\": 7,\n  \"name\": \"An\",\n  \"active\": true,\n  \"tags\": [\"admin\", \"dev\"],\n  \"address\": null\n}"]),
  yaml: D("Parser dựa vào số khoảng trắng đầu dòng để biết mục nào nằm trong mục nào, dấu gạch ngang là một phần tử của danh sách. Giá trị không có ngoặc kép sẽ được đoán kiểu: số, true, false, null, còn lại là chuỗi.",
    "Thụt lề bằng dấu cách, YAML cấm tab. Bọc ngoặc kép cho số phiên bản, mã có số 0 đứng đầu, và các chữ yes, no, on, off. Chạy yamllint trong CI. Đọc file từ nguồn lạ phải dùng hàm an toàn như yaml.safe_load.",
    "The parser uses leading spaces to decide what belongs inside what, and a dash marks a list item. Unquoted values have their type guessed: numbers, true, false, null, and otherwise strings.",
    "Indent with spaces; YAML forbids tabs. Quote version numbers, codes with leading zeros, and the words yes, no, on and off. Run yamllint in CI. Read files from unknown sources with a safe function such as yaml.safe_load.",
    ["compose.yaml", "services:\n  web:\n    image: nginx:1.29   # comment\n    ports:\n      - \"8080:80\"\n    environment:\n      DEBUG: \"false\""]),
  xml: D("Parser đọc thẻ thành một cây: mỗi thẻ là một nút, có thuộc tính, chữ và nút con. File sai cú pháp dù chỉ một thẻ thì parser phải dừng, khác với HTML. Namespace giúp trộn nhiều bộ thẻ mà không trùng tên.",
    "Đọc XML từ ngoài vào thì tắt DTD và external entity để tránh lỗi XXE. Với Python, dùng gói defusedxml. Ký tự &, < trong nội dung phải viết thành &amp;, &lt;. Để thư viện ghi file, đừng tự ghép chuỗi.",
    "A parser reads the tags into a tree: each tag is a node with attributes, text and child nodes. Unlike HTML, a single syntax error makes the parser stop. Namespaces let several sets of tags mix without name clashes.",
    "For XML from outside, turn off DTDs and external entities to avoid XXE attacks. In Python, use the defusedxml package. Write & and < in content as &amp; and &lt;. Let a library write the file instead of joining strings.",
    ["order.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<order id=\"7\">\n  <!-- comment -->\n  <item qty=\"2\">Mouse</item>\n  <note>Salt &amp; pepper</note>\n</order>"]),
  svg: D("Trình duyệt đọc thẻ rồi vẽ lại hình theo đúng kích thước đang hiện, nên luôn nét. viewBox là hệ tọa độ bên trong ảnh, còn width và height là cỡ hiện ra. Hình viết sau nằm đè lên hình viết trước.",
    "Luôn khai báo viewBox để ảnh co giãn được. Icon một màu thì dùng currentColor để ăn theo màu chữ. Chạy SVGO để bỏ phần thừa phần mềm vẽ để lại. Người dùng tải SVG lên thì phải lọc script, hoặc chỉ hiện qua thẻ img.",
    "The browser reads the tags and redraws the shapes at the size shown, so they stay sharp. viewBox is the coordinate system inside the image; width and height are the displayed size. Later shapes cover earlier ones.",
    "Always set viewBox so the image can scale. For one-colour icons use currentColor to follow the text colour. Run SVGO to strip what drawing software leaves behind. Sanitise SVGs that users upload, or show them only through an img tag.",
    ["check.svg", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" width=\"48\">\n  <circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"seagreen\"/>\n  <path d=\"M7 12l4 4 6-8\" fill=\"none\" stroke=\"white\" stroke-width=\"2\"/>\n</svg>"]),
  toml: D("File được đọc thành các bảng tên và giá trị. Dòng [server] mở một bảng, [server.tls] là bảng con, [[users]] thêm một phần tử vào danh sách. Thụt lề chỉ để cho đẹp.",
    "Khóa chung viết ở đầu file: khóa nằm sau dòng [mục] sẽ thuộc về mục đó. Mỗi khóa chỉ khai báo một lần. Python 3.11 trở lên đọc được bằng tomllib có sẵn, muốn ghi thì cài thêm thư viện.",
    "The file is read into tables of names and values. A [server] line opens a table, [server.tls] is a table inside it, and [[users]] adds an item to a list. Indentation is only for looks.",
    "Put general keys at the top: any key after a [section] line belongs to that section. Define each key only once. Python 3.11 and later read TOML with the built-in tomllib; writing it needs another library.",
    ["config.toml", "title = \"Shop\"          # comment\nopened = 2026-01-15\n\n[server]\nport = 8080\nhosts = [\"a.example\", \"b.example\"]\n\n[[users]]\nname = \"An\"\n\n[[users]]\nname = \"Binh\""]),
  csv: D("Phần mềm đọc từng dòng rồi tách theo dấu phẩy. Ô có dấu phẩy, xuống dòng hay ngoặc kép thì cả ô phải bọc trong ngoặc kép, ngoặc kép bên trong viết hai lần. RFC 4180 mô tả cách viết phổ biến, nhưng nhiều nơi vẫn viết khác.",
    "Đừng tách bằng split(\",\"), hãy dùng thư viện. Lưu UTF-8, muốn Excel hiện đúng tiếng Việt thì thêm BOM (utf-8-sig). Mã có số 0 đứng đầu phải đọc dạng chữ. Ô do người dùng nhập mà bắt đầu bằng =, +, -, @ có thể thành công thức khi mở bằng Excel.",
    "Software reads each line and splits it at the commas. A field containing a comma, line break or quote must be wrapped in quotes, with inner quotes doubled. RFC 4180 describes the common form, but many programs differ.",
    "Don't use split(\",\"); use a library. Save as UTF-8, and add a BOM (utf-8-sig) if Excel must show accented text correctly. Read codes with leading zeros as text. User-entered fields starting with =, +, - or @ can become formulas in Excel.",
    ["products.csv", "code,name,price\n007,\"Mouse, wireless\",250000\n008,\"27\"\" monitor\",3900000"]),
  latex: D("TeX dàn từng đoạn văn sao cho khoảng cách giữa các chữ đều nhất. Số trang và tham chiếu được ghi ra file phụ .aux ở lần chạy trước rồi đọc lại, nên thường phải compile hai lần trở lên. latexmk tự chạy đủ số lần. TeX là ngôn ngữ lập trình thật, lệnh có thể được định nghĩa lại giữa chừng nên phải chạy từ trên xuống mới biết kết quả. Trích dẫn giao cho biber hoặc bibtex, bảng tra từ khóa giao cho makeindex, các công cụ trao đổi qua file phụ.",
    "Dùng Overleaf nếu chưa muốn cài. Để công cụ quản lý tài liệu tham khảo sinh file .bib, đừng gõ tay. Gặp lỗi thì sửa lỗi đầu tiên trong log trước, các lỗi sau thường do nó kéo theo. Không compile file .tex từ nguồn lạ với shell-escape.",
    "TeX lays out whole paragraphs so word spacing is as even as possible. Page numbers and references go to an .aux file on one run and are read on the next, so you usually compile at least twice. latexmk runs it as many times as needed. TeX is a real programming language: commands can be redefined midway, so the result is known only by running from top to bottom. Citations go to biber or bibtex and the index to makeindex, with helper files passing data between them.",
    "Use Overleaf if you don't want to install anything. Let a reference manager produce the .bib file. When it fails, fix the first error in the log, since later ones often follow from it. Never compile untrusted .tex files with shell-escape on."),
  typst: D("Compiler nhớ kết quả từng phần, sửa chỗ nào thì chỉ tính lại chỗ đó, nên typst watch cập nhật rất nhanh. Mục lục, số trang, tham chiếu được tự tính lại tới khi ổn định trong một lần chạy, không phải chạy lại nhiều lần như LaTeX.",
    "Dùng extension Tinymist trong VS Code để có gợi ý và xem trước. Ghi cố định phiên bản gói khi import từ Typst Universe. Trước khi đổi bản Typst, đọc changelog vì cú pháp còn thay đổi, và hỏi nơi nhận bài có chấp nhận PDF từ Typst không.",
    "The compiler remembers the result of each part and recomputes only what you changed, so typst watch updates very quickly. Contents, page numbers and references are recalculated until they settle within one run, with no repeated runs as in LaTeX.",
    "Use the Tinymist extension in VS Code for completion and preview. Pin package versions when importing from Typst Universe. Read the changelog before upgrading, since syntax still changes, and ask whoever receives the document whether a PDF made with Typst is fine."),
  perl: D("Perl dịch file thành cây lệnh rồi chạy ngay, không cần bước build. Ký hiệu đứng trước tên biến cho biết kiểu: $ là một giá trị, @ là mảng, % là bảng khóa và giá trị.",
    "Luôn mở đầu bằng use strict và use warnings để bắt lỗi gõ nhầm tên biến. Cú pháp regex của Perl được nhiều ngôn ngữ khác học theo.",
    "Perl compiles a file into an operation tree and runs it at once, with no build step. The sign before a name tells its kind: $ is one value, @ an array, % a table of keys and values.",
    "Always start with use strict and use warnings to catch mistyped names. Many other languages copied Perl's regex syntax."),
  sql: D("Database đọc câu lệnh, xét nhiều cách chạy rồi chọn cách ước tính rẻ nhất, gọi là query plan. Index giúp tìm thẳng tới dòng cần, không phải đọc cả bảng.",
    "Luôn truyền giá trị qua tham số, không ghép chuỗi. Gặp câu chậm thì xem EXPLAIN trước khi thêm index. Chạy thử bằng SELECT trước khi UPDATE hoặc DELETE với cùng điều kiện.",
    "The database reads the statement, considers several ways to run it and picks the one it estimates as cheapest, called the query plan. An index lets it jump to the right rows without reading the whole table.",
    "Always pass values as parameters, never by joining strings. For a slow query, look at EXPLAIN before adding an index. Try a SELECT with the same condition before an UPDATE or DELETE."),
  matlab: D("Phép tính ma trận được chuyển cho thư viện đại số tuyến tính đã tối ưu sẵn, nên viết cả mảng một lúc nhanh hơn vòng lặp. Phần code lặp nhiều được JIT dịch sang mã máy.",
    "Chỉ số mảng bắt đầu từ 1. Dấu * là nhân ma trận, .* mới là nhân từng phần tử. Trước khi chọn, hỏi trường hoặc công ty đã có giấy phép toolbox nào.",
    "Matrix operations go to tuned linear algebra libraries, so working on whole arrays beats loops. Code that repeats a lot is compiled to machine code by a JIT.",
    "Array indexes start at 1. * is matrix multiplication and .* works element by element. Check which toolboxes your school or company has licensed before you commit."),
  fortran: D("Ngôn ngữ giả định các mảng truyền vào hàm không chồng lên nhau, nên compiler tối ưu mạnh tay hơn. Mảng lưu theo cột, ngược với C.",
    "Luôn ghi implicit none để compiler bắt biến chưa khai báo. Chỉ số trong cùng của vòng lặp nên là chỉ số đầu tiên. Muốn gọi từ Python thì dùng f2py của NumPy.",
    "The language assumes arrays passed to a procedure don't overlap, so compilers can optimise harder. Arrays are stored by column, the opposite of C.",
    "Always write implicit none so the compiler catches undeclared variables. The innermost loop should run over the first index. To call it from Python, use NumPy's f2py."),
  cobol: D("Mỗi chương trình chia thành các DIVISION: tên, môi trường, dữ liệu, xử lý. Mệnh đề PIC mô tả chính xác từng chữ số của một trường, nên phép tính tiền không bị sai số như số thực nhị phân.",
    "Học bằng GnuCOBOL, miễn phí và chạy trên máy thường. Ở hệ thống thật, hiểu file dữ liệu và JCL quan trọng ngang với hiểu code. Viết test ghi lại kết quả cũ trước khi sửa.",
    "A program is split into DIVISIONs: name, environment, data, procedure. The PIC clause describes every digit of a field, so money maths avoids the rounding errors of binary fractions.",
    "Learn with GnuCOBOL, which is free and runs on ordinary machines. On real systems, knowing the data files and JCL matters as much as the code. Record the old results in tests before changing anything."),
  clojure: D("Khi sửa một danh sách, Clojure tạo bản mới nhưng dùng chung phần không đổi với bản cũ, nên không tốn công chép hết. Code được dịch thành bytecode JVM.",
    "Nối REPL vào editor ngay từ đầu, đó là cách làm việc chính. Giữ hàm thuần, dồn việc đọc ghi ra ngoài rìa. Khởi động hơi chậm nên không hợp với lệnh chạy vài mili giây.",
    "Changing a list creates a new one that shares its unchanged parts with the old, so nothing is copied in full. Code compiles to JVM bytecode.",
    "Connect a REPL to your editor from day one; that is how people work in it. Keep functions pure and push input and output to the edges. Startup is slowish, so it doesn't suit commands that run for milliseconds."),
  erlang: D("Mỗi process có bộ nhớ riêng và chỉ nói chuyện bằng tin nhắn. Máy ảo BEAM chia đều thời gian chạy nên một process bận không làm đứng process khác. Supervisor theo dõi và dựng lại process hỏng.",
    "Đừng cố bắt mọi lỗi, cứ để process hỏng rồi supervisor lo. Dùng khung OTP có sẵn thay vì tự viết vòng nhận tin. Theo dõi độ dài hàng đợi tin nhắn để biết chỗ nghẽn.",
    "Each process has its own memory and talks only by messages. The BEAM virtual machine shares running time evenly, so a busy process can't freeze the others. Supervisors watch processes and restart failed ones.",
    "Don't try to catch every error; let the process fail and the supervisor handle it. Use the OTP building blocks instead of writing your own receive loops. Watch message queue lengths to find bottlenecks."),
  "objective-c": D("Gọi hàm thực chất là gửi tin cho đối tượng, lúc chạy mới tìm hàm khớp tên. ARC chèn sẵn lệnh giữ và nhả bộ nhớ khi compile.",
    "Ghi nonnull, nullable trong file header để Swift hiểu đúng. Dùng weak cho delegate để tránh giữ nhau mãi trong bộ nhớ. Chuyển dần từng file sang Swift, không cần viết lại hết.",
    "A call is really a message sent to an object, and the matching method is found at run time. ARC adds the memory retain and release calls at compile time.",
    "Mark nonnull and nullable in headers so Swift reads them correctly. Use weak for delegates so objects don't keep each other alive. Move to Swift file by file rather than rewriting everything."),
  "oracle-db": D("Mọi thay đổi ghi vào redo log trước, nên mất điện vẫn khôi phục được. Người đọc thấy dữ liệu tại thời điểm bắt đầu câu lệnh, không phải chờ người đang ghi.",
    "Hỏi rõ giấy phép trước khi bật tính năng: nhiều tính năng cài sẵn nhưng tính tiền riêng. Chuỗi rỗng được coi là NULL, khác các database khác. Học bằng bản Free trong container.",
    "Every change goes to the redo log first, so data survives a power cut. Readers see the data as it was when their statement began and never wait for writers.",
    "Check the licence before turning on a feature, since many are installed but billed separately. An empty string counts as NULL, unlike other databases. Learn with the Free edition in a container."),
  valkey: D("Dữ liệu nằm trong RAM, lệnh chạy lần lượt trên một luồng chính nên mỗi lệnh là trọn vẹn. Việc đọc ghi mạng chia cho nhiều luồng khác để nhanh hơn.",
    "Chuyển từ Redis 7.2 trở về trước thì dễ, từ bản mới hơn phải thử file dữ liệu trước. Đặt maxmemory và cách xóa key cũ ngay từ đầu. Đừng mở cổng 6379 ra internet.",
    "Data lives in memory and commands run one at a time on a main thread, so each is atomic. Network reading and writing is spread over other threads for speed.",
    "Moving from Redis 7.2 or earlier is easy; for newer versions, test the data files first. Set maxmemory and an eviction policy from the start. Never expose port 6379 to the internet."),
  influxdb: D("Mỗi dòng gồm tên bảng, tag để lọc, field là giá trị đo và thời điểm. Dữ liệu được gom theo khoảng thời gian rồi ghi thành file theo cột, nên đọc một khoảng ngắn rất nhanh.",
    "Chọn bản trước rồi mới đọc tài liệu đúng bản đó. Gửi dữ liệu theo lô thay vì từng dòng. Đặt thời hạn giữ dữ liệu ngay từ đầu để ổ cứng không đầy.",
    "Each line holds a table name, tags to filter by, fields with the measured values, and a time. Data is grouped by time and written as column files, so reading a short range is very fast.",
    "Pick a version first, then read the docs for that version. Send data in batches rather than line by line. Set how long to keep data from the start, before the disk fills up."),
  qdrant: D("Mỗi vector là một điểm, các điểm gần nhau nối thành mạng nhiều tầng gọi là HNSW. Khi tìm, máy đi dần theo mạng tới vùng gần nhất thay vì so với tất cả.",
    "Dùng cùng một model cho lúc lưu và lúc tìm, đổi model là phải tạo lại hết vector. Đánh index cho trường hay lọc. Bật API key trước khi mở cổng ra ngoài.",
    "Each vector is a point, and nearby points are linked in a layered network called HNSW. A search walks the network towards the closest area instead of comparing with everything.",
    "Use the same model for storing and searching; changing it means rebuilding every vector. Index the fields you filter on. Turn on an API key before opening the port."),
  duckdb: D("Dữ liệu lưu theo cột và xử lý từng khối vài nghìn giá trị, dùng hết các nhân CPU. Với Parquet, nó chỉ đọc đúng cột và đoạn cần tới.",
    "Đổi CSV dùng nhiều lần sang Parquet để hỏi nhanh hơn. Nhiều chương trình cùng đọc thì mở ở chế độ chỉ đọc. Đặt memory_limit khi chạy chung máy với việc khác.",
    "Data is stored by column and processed in blocks of a few thousand values, using every CPU core. With Parquet it reads only the columns and parts it needs.",
    "Convert CSV files you use often to Parquet for faster queries. If several programs read at once, open the file read-only. Set memory_limit when sharing the machine."),
  bigquery: D("Nơi lưu và nơi tính tách rời nhau. Mỗi câu hỏi được chia cho rất nhiều máy, máy nào cũng chỉ đọc đúng cột cần thiết.",
    "Tránh SELECT * vì tiền tính theo cột đọc. Chia bảng theo ngày và bắt buộc lọc theo ngày. Chạy dry run để biết trước sẽ đọc bao nhiêu, và đặt mức trần cho mỗi câu.",
    "Storage and computing are separate. Each query is split across many machines, which read only the columns they need.",
    "Avoid SELECT *, since you pay per column read. Partition tables by date and require a date filter. Do a dry run to see how much will be read, and set a cap per query."),
  snowflake: D("Dữ liệu cắt thành nhiều mảnh nhỏ kèm giá trị nhỏ nhất, lớn nhất của từng cột, nên câu hỏi bỏ qua được mảnh không liên quan. Warehouse ở đây là cụm máy tính, không phải nơi lưu.",
    "Đặt auto_suspend 60 giây cho mọi warehouse và gắn resource monitor để chặn vượt ngân sách. Dùng role riêng cho từng nhóm, đừng làm việc bằng ACCOUNTADMIN.",
    "Data is cut into small pieces that record each column's minimum and maximum, so queries skip the irrelevant ones. A warehouse here is a cluster of compute, not storage.",
    "Set auto_suspend to 60 seconds on every warehouse and attach a resource monitor to stop overspending. Give each team its own role, and don't work as ACCOUNTADMIN."),
  spark: D("Các lệnh chưa chạy ngay mà được ghép thành kế hoạch, tới khi cần kết quả mới chạy. Bước tốn nhất là shuffle, lúc các máy phải đổi dữ liệu cho nhau để gộp nhóm.",
    "Lọc và bỏ cột thừa càng sớm càng tốt. Đừng gọi collect trên dữ liệu lớn vì nó kéo hết về một máy. Mở Spark UI xem bước nào lâu trước khi tăng thêm máy.",
    "Commands don't run right away; they build a plan that runs when a result is needed. The costly step is the shuffle, when machines exchange data to group it.",
    "Filter rows and drop columns as early as you can. Don't call collect on large data, since it pulls everything to one machine. Check the Spark UI for the slow step before adding machines."),
  airflow: D("Các bước và phụ thuộc tạo thành một đồ thị không vòng, gọi là DAG. Scheduler xem bước nào đã đủ điều kiện rồi giao cho worker, trạng thái lưu trong database.",
    "Viết mỗi bước sao cho chạy lại nhiều lần vẫn ra cùng kết quả. Airflow chỉ nên điều phối, việc nặng để database hoặc Spark làm. Đừng chuyển dữ liệu lớn qua XCom.",
    "Steps and their dependencies form a graph with no loops, called a DAG. The scheduler finds steps that are ready and hands them to workers, keeping state in a database.",
    "Write each step so rerunning it gives the same result. Let Airflow coordinate and leave heavy work to a database or Spark. Don't pass large data through XCom."),
  dbt: D("Hàm ref cho dbt biết bảng nào phụ thuộc bảng nào, từ đó xếp thứ tự chạy. Câu SELECT được bọc thành lệnh tạo bảng hoặc view rồi gửi cho kho dữ liệu chạy.",
    "Chia lớp rõ ràng: staging dọn tên cột, mart là bảng cho báo cáo. Đặt test unique và not_null cho mọi khóa. Chỉ dùng incremental khi bảng thật sự lớn.",
    "The ref function tells dbt which table depends on which, and it works out the order. Each SELECT is wrapped in a create-table or view command and sent to the warehouse.",
    "Keep clear layers: staging tidies column names, marts serve reports. Put unique and not_null tests on every key. Use incremental only when a table is really large."),
  "linux-mint": D("Lấy gói phần mềm từ Ubuntu LTS rồi thêm giao diện và công cụ riêng. Mỗi dòng bản lớn đi theo một bản Ubuntu LTS, nên phần nền ổn định nhiều năm.",
    "Chạy thử từ USB xem wifi, âm thanh có ổn không rồi mới cài. Bật Timeshift ngay sau khi cài. Cài song song Windows thì sao lưu trước và tắt Fast Startup của Windows.",
    "It takes packages from Ubuntu LTS and adds its own desktop and tools. Each major series follows one Ubuntu LTS, so the base stays stable for years.",
    "Try it from a USB stick to check wifi and sound before installing. Turn on Timeshift right after. For dual boot, back up first and disable Fast Startup in Windows."),
  fedora: D("Gói phần mềm là RPM, cài bằng DNF. Thay đổi đi từ Fedora sang CentOS Stream rồi mới vào RHEL. Bản Silverblue cập nhật cả hệ thống một lần, hỏng thì khởi động lại bản cũ.",
    "Lên bản mới mỗi năm ít nhất một lần, đừng để quá hạn. Dùng Toolbx để cài công cụ lập trình mà không làm bừa hệ thống. Lỗi quyền lạ thì xem log SELinux, đừng tắt nó.",
    "Packages are RPMs installed with DNF. Changes go from Fedora to CentOS Stream and then to RHEL. Silverblue updates the whole system at once, and you can boot the old version if it breaks.",
    "Upgrade at least once a year and don't let a version expire. Use Toolbx to keep developer tools out of the base system. For odd permission errors, read the SELinux log rather than switching it off."),
  alpine: D("BusyBox gộp hàng trăm lệnh Unix vào một file. musl là thư viện C nhỏ gọn, khác glibc ở vài chi tiết, nên chương trình biên dịch cho glibc không chạy thẳng được.",
    "Ghim phiên bản image, ví dụ alpine:3.23, đừng dùng latest. Shell mặc định là ash, không phải bash. Dùng multi-stage build: dựng ở image lớn, chép kết quả sang Alpine.",
    "BusyBox packs hundreds of Unix commands into one file. musl is a small C library that differs from glibc in places, so programs compiled for glibc don't run directly.",
    "Pin the image version, such as alpine:3.23, rather than latest. The default shell is ash, not bash. Use multi-stage builds: compile in a large image and copy the result into Alpine."),
  chocolatey: D("Mỗi gói là một file nupkg chứa script PowerShell. Script tải bộ cài từ trang của hãng, kiểm tra mã hash rồi cài không hiện cửa sổ hỏi.",
    "Chạy trong PowerShell mở bằng quyền quản trị. Công ty nên dựng kho nội bộ thay vì lấy thẳng từ kho cộng đồng. Đừng dùng lẫn choco và winget cho cùng một phần mềm.",
    "Each package is a nupkg file with a PowerShell script. The script downloads the vendor's installer, checks its hash and runs it without prompts.",
    "Run it from PowerShell opened as administrator. Companies should host their own feed rather than pull from the community one. Don't manage the same program with both choco and winget."),
  flatpak: D("Nhiều app dùng chung một runtime, tức bộ thư viện nền, nên app thứ hai nhẹ hơn app đầu. App muốn mở file hay camera thì hỏi qua cổng riêng của hệ thống.",
    "Xem quyền trước khi cài, app đòi cả thư mục nhà thì sandbox không còn nhiều tác dụng. Chỉnh quyền bằng Flatseal. Lâu lâu chạy uninstall --unused để dọn runtime cũ.",
    "Apps share a runtime, a base set of libraries, so the second app is lighter than the first. To open files or the camera, an app asks through a system portal.",
    "Check permissions before installing; an app with access to your whole home folder isn't very sandboxed. Adjust them with Flatseal. Run uninstall --unused now and then to clear old runtimes."),
  fish: D("fish đọc trang hướng dẫn có trên máy để tự tạo gợi ý tham số. Biến khai báo set -U được nhớ cho mọi cửa sổ, kể cả sau khi khởi động lại.",
    "Giữ shell đăng nhập là Bash hoặc Zsh, chỉ mở fish trong terminal, để script hệ thống không bị lỗi. Cần chạy lệnh Bash thì gọi bash -c. Dùng abbr thay alias để thấy lệnh đầy đủ.",
    "fish reads the manual pages on your machine to build option suggestions. Variables set with set -U are remembered in every window, even after a restart.",
    "Keep Bash or Zsh as your login shell and just open fish in the terminal, so system scripts keep working. For a Bash command, use bash -c. Prefer abbr to alias, since it shows the full command."),
  fzf: D("fzf chấm điểm từng dòng theo mức khớp với chữ bạn gõ, rồi hiện dòng cao điểm nhất. Vì chỉ đọc chữ vào và in chữ ra nên ghép được với mọi lệnh.",
    "Bật phím tắt cho shell ngay sau khi cài, CTRL-R là thứ đáng dùng nhất. Thêm --preview để xem trước file. Lệnh xóa thì thêm bước xác nhận, đừng nối thẳng vào rm.",
    "fzf scores every line by how well it matches what you type and shows the best ones. It only reads text and prints text, so it joins with any command.",
    "Turn on the shell shortcuts right after installing; CTRL-R is the best one. Add --preview to look at files. For deletions, add a confirmation step rather than piping straight into rm."),
  "windows-terminal": D("Terminal chỉ vẽ chữ và nhận phím, còn shell bên trong mới chạy lệnh. Hai bên nói chuyện qua ConPTY, lớp giả lập terminal của Windows. Chữ vẽ bằng GPU nên cuộn mượt.",
    "Đặt profile mặc định là shell hay dùng nhất. Cài một font Nerd Font nếu prompt hiện ô vuông. Nhấn Ctrl+Shift+P để tìm mọi lệnh thay vì nhớ phím.",
    "The terminal only draws text and takes keys; the shell inside runs the commands. They talk through ConPTY, Windows' terminal layer. Text is drawn by the GPU, so it scrolls smoothly.",
    "Set your usual shell as the default profile. Install a Nerd Font if your prompt shows squares. Press Ctrl+Shift+P to search every command instead of memorising keys."),
  ghostty: D("Phần lõi đọc ký tự và điều khiển màn hình là thư viện riêng tên libghostty, viết bằng Zig. Phần vỏ trên macOS viết bằng Swift, trên Linux dùng GTK, nên trông như app gốc.",
    "SSH vào server cũ báo lỗi terminal lạ thì đặt TERM=xterm-256color cho lần nối đó. Cấu hình chỉ là file chữ, lưu vào Git cùng dotfiles.",
    "The core that reads characters and controls the screen is a separate library, libghostty, written in Zig. The shell around it is Swift on macOS and GTK on Linux, so it looks native.",
    "If an old server complains about an unknown terminal over SSH, set TERM=xterm-256color for that connection. The config is plain text, so keep it in Git with your dotfiles."),
  wsl: D("WSL 2 là máy ảo nhẹ chạy kernel Linux, mỗi distro có ổ đĩa ảo riêng. File Windows hiện ở /mnt/c nhưng phải đi qua giao thức chia sẻ mạng nên chậm.",
    "Để code trong thư mục nhà của Linux, đừng để ở /mnt/c. Giới hạn RAM bằng file .wslconfig. Trước khi chạy wsl --unregister phải xuất bản sao lưu, vì lệnh này xóa sạch distro.",
    "WSL 2 is a light virtual machine running a Linux kernel, with a virtual disk for each distribution. Windows files appear under /mnt/c but pass through a file-sharing protocol, which is slow.",
    "Keep your code in the Linux home folder, not under /mnt/c. Cap memory in .wslconfig. Export a backup before wsl --unregister, which erases the distribution."),
  polars: D("Dữ liệu lưu theo cột bằng định dạng Apache Arrow. Ở chế độ lazy, Polars chỉ đọc cột và dòng cần dùng, rồi chia việc cho các nhân CPU.",
    "Dùng scan_csv, scan_parquet thay cho read để được tối ưu. Viết bằng biểu thức pl.col, tránh map_elements vì nó gọi lại Python từng dòng. Chuyển sang pandas bằng to_pandas khi thư viện khác đòi.",
    "Data is stored by column in the Apache Arrow format. In lazy mode Polars reads only the columns and rows it needs and splits work across CPU cores.",
    "Use scan_csv and scan_parquet instead of read to get the optimiser. Write pl.col expressions and avoid map_elements, which calls Python row by row. Convert with to_pandas when another library needs it."),
  plotly: D("Code Python tạo ra một mô tả biểu đồ bằng JSON, rồi plotly.js vẽ nó trong trình duyệt. Vì vậy cùng một biểu đồ mở được ở Python, R và web.",
    "Bắt đầu bằng Plotly Express, chỉ dùng graph_objects khi cần chỉnh sâu. Gửi file thì đặt include_plotlyjs=\"cdn\" để nhẹ đi. Nhiều điểm thì dùng loại scattergl.",
    "Python builds a JSON description of the chart and plotly.js draws it in the browser. That is why the same chart works in Python, R and on the web.",
    "Start with Plotly Express and use graph_objects only for fine control. When sharing a file, set include_plotlyjs=\"cdn\" to shrink it. For many points, use scattergl."),
  xgboost: D("Mỗi cây mới học phần sai số còn lại của các cây trước. Thuật toán dùng cả độ dốc và độ cong của hàm lỗi để chọn điểm chia, kèm mức phạt để cây không quá phức tạp.",
    "Luôn để riêng tập kiểm tra và bật early stopping. Chỉnh learning_rate, max_depth trước. So với mô hình tuyến tính đơn giản để biết có đáng dùng không.",
    "Each new tree learns the error left by earlier ones. It uses both the slope and curvature of the loss to choose splits, with a penalty that keeps trees simple.",
    "Always hold out a validation set and turn on early stopping. Tune learning_rate and max_depth first. Compare with a simple linear model to see whether it is worth it."),
  yolo: D("Ảnh đi qua mạng một lần, mạng đoán luôn các khung và xác suất từng loại. Cách cũ phải xét từng vùng ảnh nên chậm hơn nhiều.",
    "Bắt đầu từ model đã huấn luyện sẵn rồi dạy thêm bằng ảnh của bạn. Ảnh đa dạng và gán nhãn đúng quan trọng hơn chọn model to. Xem kỹ giấy phép trước khi đem bán.",
    "The image passes through the network once, which predicts boxes and class probabilities together. Older methods examined each region separately and were far slower.",
    "Start from a pretrained model and fine-tune it on your images. Varied, well-labelled pictures matter more than a bigger model. Read the licence before selling a product."),
  mlflow: D("Mỗi lần chạy ghi tham số và điểm vào một database, file lớn để ở kho riêng. Trang web đọc hai nơi đó để vẽ bảng so sánh.",
    "Ghi cả mã commit Git và phiên bản dữ liệu, thiếu chúng thì không làm lại được. Đặt tên experiment theo câu hỏi bạn đang trả lời. Server dùng chung phải có đăng nhập.",
    "Each run writes its settings and scores to a database and large files to separate storage. The web page reads both to build comparisons.",
    "Log the Git commit and data version too, or you can't reproduce a run. Name experiments after the question you are answering. Put a login on any shared server."),
  streamlit: D("Trình duyệt giữ kết nối WebSocket với server. Khi bạn bấm, script chạy lại từ đầu với giá trị mới, rồi chỉ phần thay đổi được gửi về.",
    "Bọc phần đọc dữ liệu bằng st.cache_data để không đọc lại mỗi lần bấm. Giữ giá trị giữa các lần chạy bằng session_state. Để khóa API trong secrets, đừng ghi vào code.",
    "The browser keeps a WebSocket open to the server. On each click the script reruns from the top with new values and only the changes are sent back.",
    "Wrap data loading in st.cache_data so clicks don't reload it. Keep values between runs in session_state. Put API keys in secrets, not in the code."),
  gradio: D("Gradio đọc mô tả đầu vào, đầu ra để dựng trang, rồi gọi hàm của bạn trên server. Link chia sẻ đi qua một đường hầm tới máy bạn nên tắt máy là mất.",
    "Link share ai có cũng vào được, đặt auth nếu dữ liệu riêng. Dùng Blocks khi cần tự xếp bố cục. Việc lâu thì yield kết quả từng phần.",
    "Gradio reads your inputs and outputs to build the page and calls your function on the server. A share link tunnels to your machine, so it dies when you switch off.",
    "Anyone with a share link can get in, so set auth for private data. Use Blocks to control the layout. For long jobs, yield partial results."),
  comfyui: D("Model bắt đầu từ nhiễu ngẫu nhiên rồi khử dần theo mô tả. ComfyUI chia các việc nạp model, đọc mô tả, khử nhiễu, xuất ảnh thành khối riêng và chỉ chạy lại khối bị đổi.",
    "Bắt đầu từ mẫu có sẵn rồi sửa dần. Chỉ cài khối từ tác giả tin được, vì nó chạy code trên máy bạn. Chọn file model dạng safetensors, tránh ckpt.",
    "A model starts from random noise and removes it step by step to match your text. ComfyUI splits loading, reading the prompt, denoising and export into nodes and reruns only what changed.",
    "Start from a built-in template and change it gradually. Install nodes only from authors you trust, since they run code on your machine. Prefer safetensors model files to ckpt."),
  mcp: D("App AI hỏi server có những công cụ gì, đưa danh sách đó cho model, rồi gọi công cụ model chọn. Tin nhắn là JSON-RPC, đi qua stdio khi chạy trên máy hoặc HTTP khi ở xa.",
    "Mô tả công cụ thật rõ vì model chỉ dựa vào đó để chọn. Chỉ cấp quyền đọc trước, việc xóa, gửi phải hỏi lại người dùng. Coi nội dung công cụ trả về là dữ liệu, có thể chứa lệnh giả.",
    "The AI app asks a server which tools it has, shows the list to the model and runs what the model picks. Messages are JSON-RPC, over stdio on one machine or HTTP remotely.",
    "Describe tools clearly, since that is all the model has to choose by. Start read-only, and have the user confirm deleting or sending. Treat tool results as data that may hide fake instructions."),
  "qwen-code": D("Agent đọc file, chạy lệnh, xem kết quả rồi làm tiếp cho tới khi xong, giống các agent terminal khác. Chỉ dẫn riêng của dự án để trong file QWEN.md.",
    "Giữ chế độ hỏi trước khi sửa cho tới khi quen. Commit trước khi giao việc để quay lại được. Kiểm tra nhà cung cấp model xử lý dữ liệu của bạn thế nào.",
    "The agent reads files, runs commands, checks the results and carries on until done, like other terminal agents. Project instructions go in QWEN.md.",
    "Keep it asking before edits until you know it. Commit before handing over work so you can go back. Check how your model provider handles your data."),
  goose: D("Phần lõi viết bằng Rust chạy vòng lặp: hỏi model, gọi công cụ, đưa kết quả lại. Công cụ nào cũng là một MCP server nên thêm bớt dễ.",
    "Chỉ bật phần mở rộng đang cần, càng nhiều càng tốn token. Đặt chế độ duyệt trước khi cho chạy lệnh. Viết recipe cho việc làm hằng tuần.",
    "A Rust core runs the loop: ask the model, call a tool, feed back the result. Every tool is an MCP server, so adding or removing one is easy.",
    "Enable only the extensions you need, since each costs tokens. Use an approval mode before letting it run commands. Write a recipe for weekly tasks."),
  kiro: D("Mỗi tính năng có ba file trong thư mục .kiro: yêu cầu, thiết kế, việc cần làm. Agent làm từng việc theo danh sách và đối chiếu lại với yêu cầu.",
    "Đọc và sửa file yêu cầu trước khi bấm tiếp, sai ở đó thì sai cả phần sau. Đưa quy ước của nhóm vào file steering. Commit cả thư mục .kiro.",
    "Each feature gets three files in the .kiro folder: requirements, design and tasks. The agent works through the list and checks against the requirements.",
    "Read and correct the requirements before moving on, since mistakes there spread. Put team conventions in steering files. Commit the .kiro folder."),
  v0: D("Model viết code React rồi chạy trong môi trường tách riêng, thấy lỗi thì tự sửa. Nhờ bám một bộ thư viện cố định nên kết quả đồng đều.",
    "Tả người dùng, nội dung thật và trạng thái trống, lỗi, đừng chỉ nói \"đẹp\". Sửa từng phần nhỏ. Đọc lại phần đăng nhập và quyền truy cập trước khi mở cho khách.",
    "The model writes React, runs it in a separate environment and fixes errors it sees. Sticking to one set of libraries keeps results consistent.",
    "Describe the users, real content and the empty and error states, not just \"make it nice\". Change small parts at a time. Review login and permissions before customers use it."),
  lovable: D("AI viết cả phần giao diện lẫn bảng dữ liệu. Giao diện chạy trong trình duyệt và hỏi thẳng database, nên quy tắc phân quyền ở database là lớp bảo vệ chính.",
    "Bật Row Level Security cho mọi bảng rồi tự thử bằng hai tài khoản. Nối GitHub từ đầu để có lịch sử. AI sửa ba lần không xong thì quay lại bản cũ, tả lại cách khác.",
    "The AI writes both the interface and the data tables. The interface runs in the browser and queries the database directly, so the database rules are the main protection.",
    "Turn on Row Level Security for every table and test with two accounts. Connect GitHub from the start for history. If three fixes fail, go back a version and describe it differently."),
  bolt: D("WebContainers là một môi trường Node.js chạy bằng WebAssembly trong trình duyệt. AI đọc được lỗi từ đó nên tự sửa được.",
    "Chia việc nhỏ, mỗi lần một thay đổi. Khóa file không muốn AI đụng. Tải code về hoặc nối GitHub khi bản mẫu bắt đầu thành thật.",
    "WebContainers is a Node.js environment running on WebAssembly inside the browser. The AI can read errors from it and fix them.",
    "Work in small steps, one change at a time. Lock files the AI shouldn't touch. Download the code or connect GitHub once the prototype gets serious."),
  replit: D("Mỗi dự án chạy trong một máy Linux tách riêng trên cloud, công cụ cài bằng Nix. Agent làm theo từng chặng và lưu điểm quay lại sau mỗi chặng.",
    "Để khóa API trong mục Secrets. Tách database thử và database thật, đừng cho agent đụng vào bản thật. Đặt hạn mức chi tiêu trước khi giao việc lớn.",
    "Each project runs in its own Linux machine in the cloud, with tools installed by Nix. The agent works in stages and saves a checkpoint after each.",
    "Keep API keys in Secrets. Separate the development and production databases and don't let the agent touch the real one. Set a spending limit before large tasks."),
  fastify: D("Fastify dùng schema để tạo sẵn hàm kiểm tra đầu vào và hàm viết JSON, nên lúc chạy không phải dò kiểu. Mỗi plugin có phạm vi riêng, thứ đăng ký bên trong không lọt ra ngoài.",
    "Khai báo schema cho cả phản hồi, vừa nhanh vừa tránh lộ trường nhạy cảm. Test bằng app.inject, không cần mở cổng. Chạy trong container thì phải listen ở 0.0.0.0.",
    "Fastify turns schemas into ready-made functions for checking input and writing JSON, so nothing is guessed at run time. Each plugin has its own scope, and what it registers stays inside.",
    "Declare response schemas too: it is faster and stops sensitive fields leaking. Test with app.inject, with no open port. In a container, listen on 0.0.0.0."),
  hono: D("Các route được gộp thành một biểu thức so khớp nên tìm rất nhanh. Vì chỉ dùng Request và Response chuẩn, mỗi runtime chỉ cần một lớp nối mỏng.",
    "Viết route nối liền nhau để TypeScript giữ được kiểu cho RPC client. Đọc biến môi trường qua c.env, không dùng process.env ở Workers. Từ bản 5, gói chỉ phát hành dạng ES module.",
    "Routes are merged into one matching expression, so lookups are very fast. Since it uses only standard Request and Response, each runtime needs just a thin adapter.",
    "Chain routes so TypeScript keeps types for the RPC client. Read settings from c.env rather than process.env on Workers. Since version 5 it ships as ES modules only."),
  drizzle: D("Kiểu của kết quả được suy thẳng từ khai báo bảng, không cần tạo code. Mỗi lệnh gọi thành đúng một câu SQL nên dễ đoán tốc độ.",
    "Dùng generate rồi migrate cho database thật, chỉ dùng push lúc thử. Đọc file SQL được tạo ra trước khi chạy. Giá trị luôn truyền qua eq, and, không ghép chuỗi vào sql.raw.",
    "Result types come straight from the table definitions, with no generated code. Each call becomes exactly one SQL statement, so speed is predictable.",
    "Use generate then migrate on real databases and keep push for experiments. Read the generated SQL before running it. Pass values through eq and and, never by joining strings into sql.raw."),
  sqlalchemy: D("Session nhớ các đối tượng đã lấy ra và thay đổi của chúng, tới commit mới gửi thành câu SQL trong một transaction. Engine giữ sẵn một nhóm kết nối để dùng lại.",
    "Mỗi request một session, xong thì đóng. Bật echo=True để thấy câu SQL, dùng selectinload khi thấy lặp N+1. Học cú pháp 2.x: select() và Mapped.",
    "A session remembers the objects you loaded and their changes, sending SQL in one transaction at commit. The engine keeps a pool of connections to reuse.",
    "Use one session per request and close it after. Set echo=True to see the SQL, and selectinload when you spot N+1 queries. Learn the 2.x style: select() and Mapped."),
  phoenix: D("Mỗi người mở trang LiveView có một process nhỏ trên server giữ trạng thái. Khi trạng thái đổi, server chỉ gửi phần HTML khác đi qua WebSocket.",
    "Giữ ít dữ liệu trong socket vì mỗi người tốn một phần RAM, danh sách dài thì dùng stream. Kiểm tra quyền trong cả mount lẫn từng sự kiện. Thao tác chỉ ở giao diện thì để JavaScript lo.",
    "Everyone viewing a LiveView page has a small server process holding their state. When it changes, the server sends only the differing HTML over a WebSocket.",
    "Keep little data in the socket, since each visitor uses memory, and use streams for long lists. Check permissions in mount and in every event. Leave purely visual actions to JavaScript."),
  mqtt: D("Thiết bị giữ một kết nối TCP mở, mỗi tin chỉ thêm vài byte đầu. QoS chọn mức chắc chắn: gửi một lần, gửi tới khi nhận, hoặc đúng một lần.",
    "Bật TLS và mật khẩu, đừng để broker mở ra internet. Đặt last will để biết thiết bị mất kết nối. Mỗi thiết bị một client ID khác nhau, trùng là đá nhau ra.",
    "A device keeps one TCP connection open, and each message adds only a few bytes. QoS sets the guarantee: send once, send until received, or exactly once.",
    "Turn on TLS and passwords, and never expose a broker openly. Set a last will so you know when a device drops. Give each device its own client ID, as duplicates kick each other off."),
  keycloak: D("App chuyển người dùng sang trang đăng nhập của Keycloak, xong nhận về một mã rồi đổi lấy token có chữ ký. App chỉ cần kiểm tra chữ ký, không bao giờ thấy mật khẩu.",
    "Chế độ start-dev chỉ để thử. Dùng Authorization Code kèm PKCE cho web và mobile. Ghi redirect URI chính xác, đừng để dấu sao. Cập nhật bản vá ngay vì đây là cửa vào của mọi app.",
    "The app sends people to Keycloak's login page and gets a code back, which it swaps for a signed token. It only checks the signature and never sees the password.",
    "start-dev is for trials only. Use Authorization Code with PKCE for web and mobile. List exact redirect URIs, never a wildcard. Patch promptly, since it guards every app."),
  auth0: D("Cách chạy giống mọi hệ thống OpenID Connect: chuyển sang trang của Auth0, đăng nhập, nhận mã rồi đổi token. Action là đoạn JavaScript chạy chen vào lúc đăng nhập.",
    "Dùng trang Universal Login, đừng tự làm ô mật khẩu. Tách tenant cho bản thử và bản thật. Tính trước chi phí ở mức người dùng bạn mong có, không phải mức hiện tại.",
    "It works like any OpenID Connect system: go to Auth0's page, sign in, get a code and swap it for tokens. An Action is JavaScript that runs during login.",
    "Use Universal Login rather than your own password form. Keep separate tenants for testing and production. Work out the cost at the user count you hope for, not today's."),
  stripe: D("Khách nhập thẻ trên trang hoặc khung của Stripe, server của bạn không thấy số thẻ. Khi tiền về, Stripe gọi webhook sang server, đó mới là lúc chắc chắn đã trả.",
    "Chỉ giao hàng khi nhận webhook đã kiểm tra chữ ký, đừng tin trang \"cảm ơn\". Giá lấy từ server, không lấy từ trình duyệt. Gửi idempotency key để bấm hai lần không trừ tiền hai lần.",
    "Customers type card details into Stripe's page or frame, so your server never sees them. When money arrives, Stripe calls your webhook, and only then is payment certain.",
    "Deliver only after a webhook with a verified signature, never because the thank-you page opened. Take prices from the server, not the browser. Send an idempotency key so a double click charges once."),
  sveltekit: D("Lần đầu mở, server gửi HTML hoàn chỉnh. Sau đó bấm link thì trình duyệt chỉ lấy dữ liệu từ hàm load rồi đổi phần cần đổi.",
    "Việc đụng tới khóa bí mật, database để trong file có chữ server. Dùng form action thay vì tự viết fetch. Trang ít đổi thì bật prerender.",
    "On first load the server sends complete HTML. After that, links fetch only data from load functions and swap the parts that change.",
    "Keep anything with secrets or the database in files named server. Use form actions instead of hand-written fetch calls. Turn on prerender for pages that rarely change."),
  chartjs: D("Mọi thứ vẽ bằng điểm ảnh lên một thẻ canvas, nên nhanh với vài nghìn điểm nhưng không chọn từng cột bằng CSS được như SVG.",
    "Đặt canvas trong một khung có chiều cao cố định, không thì nó giãn mãi. Gọi destroy trước khi vẽ lại trên cùng canvas. Để thêm bảng số bên dưới cho người dùng trình đọc màn hình.",
    "Everything is painted as pixels on a canvas element, which is fast for thousands of points, but you can't style a single bar with CSS as in SVG.",
    "Put the canvas in a box with a fixed height, or it keeps growing. Call destroy before drawing on the same canvas again. Add a table of numbers for screen reader users."),
  motion: D("Thư viện dùng Web Animations API của trình duyệt khi được, nên chuyển động chạy riêng với JavaScript. Hiệu ứng bố cục đo vị trí trước và sau rồi dịch bằng transform.",
    "Chỉ làm chuyển động với transform và opacity cho mượt. Giữ dưới khoảng 300ms cho thao tác thường. Bọc app bằng MotionConfig reducedMotion=\"user\" để tôn trọng người dễ chóng mặt.",
    "It uses the browser's Web Animations API where possible, so movement runs apart from your JavaScript. Layout effects measure before and after, then slide with a transform.",
    "Animate only transform and opacity for smoothness. Keep everyday actions under about 300ms. Wrap the app in MotionConfig reducedMotion=\"user\" for people who get dizzy."),
  storybook: D("Storybook chạy một trang web riêng, nạp từng component với dữ liệu giả bạn khai báo. Vì không cần đăng nhập hay server, trạng thái khó gặp cũng mở ra được ngay.",
    "Viết story cho trạng thái rỗng, lỗi, chữ rất dài. Dùng lại story trong test để không viết hai lần. Đăng bản build tĩnh cho designer xem.",
    "Storybook runs a separate site that loads each component with sample data you declare. With no login or server, even hard-to-reach states open at once.",
    "Write stories for empty, error and very long text. Reuse stories in tests rather than writing them twice. Publish the static build for designers."),
  strapi: D("Khi bạn tạo loại nội dung, Strapi ghi một file mô tả vào dự án, tạo bảng trong database và mở đường API tương ứng. Quyền xem, sửa đặt theo vai trò.",
    "Tạo loại nội dung trên máy mình rồi commit, bản chạy thật khóa phần này. Mặc định API không cho ai đọc, chỉ mở đúng thứ cần. Dùng populate có chọn lọc để không kéo về quá nhiều.",
    "When you create a content type, Strapi writes a description file, builds the database table and opens the matching API. Roles decide who can read or edit.",
    "Create content types on your machine and commit them, since production locks this. The API is closed by default, so open only what you need. Use populate selectively to avoid fetching too much."),
  shopify: D("Theme chạy trên server của Shopify: file Liquid trộn HTML với dữ liệu sản phẩm. App của bạn chạy ở server riêng, nói chuyện với cửa hàng qua GraphQL và webhook.",
    "Làm trên development store miễn phí trước. Sửa theme bằng CLI và lưu Git, đừng sửa thẳng trên web. Mỗi app cài thêm có thể chèn script làm chậm trang, gỡ app không dùng.",
    "Themes run on Shopify's servers: Liquid files mix HTML with product data. Your apps run on your own server and talk to the shop through GraphQL and webhooks.",
    "Work on a free development store first. Edit themes through the CLI and keep them in Git rather than in the web editor. Each added app can slow pages with scripts, so remove unused ones."),
  capacitor: D("App là một cửa sổ WebView hiện các file web đã build. Plugin là cầu nối: JavaScript gọi hàm, phía Swift hoặc Kotlin làm thật rồi trả kết quả.",
    "Chạy npx cap sync sau mỗi lần build web hoặc thêm plugin. Thư mục ios, android là code thật, phải commit. Apple hay từ chối app chỉ là trang web bọc lại, nên thêm tính năng của máy.",
    "The app is a WebView window showing your built web files. Plugins are the bridge: JavaScript calls a function, and Swift or Kotlin does the work and returns the result.",
    "Run npx cap sync after each web build or new plugin. The ios and android folders are real code, so commit them. Apple often rejects apps that are only a wrapped site, so use device features."),
  kmp: D("Code trong commonMain được dịch hai đường: ra bytecode JVM cho Android và ra mã máy cho iOS dưới dạng một framework mà Swift gọi được. expect khai báo, actual viết phần riêng từng nền tảng.",
    "Bắt đầu từ phần gọi API, lưu dữ liệu rồi mới tính tới giao diện. Dùng thư viện đã hỗ trợ sẵn như Ktor, SQLDelight. Cần máy Mac để build iOS.",
    "Code in commonMain compiles two ways: to JVM bytecode for Android and to machine code for iOS, as a framework Swift can call. expect declares and actual fills in each platform's part.",
    "Start with networking and storage, and leave the interface for later. Use libraries that already support it, such as Ktor and SQLDelight. You need a Mac to build for iOS."),
  maui: D("Mỗi control trong MAUI có một handler nối với control thật của hệ điều hành, nên nút trên iPhone là nút của iOS. Giao diện thường viết bằng XAML, dữ liệu gắn vào bằng binding.",
    "Tách phần hiển thị và phần xử lý theo MVVM, dùng gói CommunityToolkit.Mvvm cho gọn. Thử trên máy thật sớm. Muốn build iOS vẫn cần máy Mac.",
    "Each MAUI control has a handler linked to the system's own control, so a button on iPhone is an iOS button. Screens are usually written in XAML with data attached by binding.",
    "Separate display from logic with MVVM, using the CommunityToolkit.Mvvm package to keep it short. Test on real devices early. Building for iOS still needs a Mac."),
  pygame: D("Dựa trên SDL viết bằng C. Mỗi vòng lặp: đọc phím, tính vị trí mới, xóa màn hình, vẽ lại, đổi khung hình. Lặp khoảng 60 lần một giây là thấy chuyển động.",
    "Nhân tốc độ với thời gian giữa hai khung để máy nhanh chậm đều chạy như nhau. Gọi convert cho ảnh sau khi nạp, vẽ nhanh hơn nhiều. Chỉ cài một trong hai gói pygame hoặc pygame-ce.",
    "It sits on SDL, written in C. Each loop reads keys, works out new positions, clears the screen, draws and flips the frame. About 60 times a second looks like movement.",
    "Multiply speed by the time between frames so fast and slow machines behave alike. Call convert on loaded images for much faster drawing. Install only one of pygame and pygame-ce."),
  raylib: D("raylib gọi OpenGL hộ bạn. Các lệnh vẽ giữa BeginDrawing và EndDrawing được gom lại thành từng mẻ rồi mới gửi sang card đồ họa.",
    "Nhớ gọi Unload cho ảnh, âm thanh đã nạp vì C không tự dọn. Dùng GetFrameTime cho chuyển động đều. Mở các ví dụ có sẵn trên trang chủ, mỗi cái chỉ một file.",
    "raylib talks to OpenGL for you. Draw calls between BeginDrawing and EndDrawing are batched before going to the graphics card.",
    "Call Unload for images and sounds, since C doesn't clean up for you. Use GetFrameTime for even movement. Open the examples on the site, each of them a single file."),
  cinema4d: D("Cảnh là một cây đối tượng: đặt vật vào dưới Cloner thì nó được nhân lên, đặt Effector lên trên thì cả đám chuyển động theo. Sửa vật gốc là mọi bản sao đổi theo.",
    "Dùng instance thay cho bản sao thật khi có hàng nghìn vật. Chia cảnh thành lớp để tắt bớt lúc làm. Render thử ở độ phân giải thấp trước khi chạy cả đêm.",
    "A scene is a tree: put an object under a Cloner and it multiplies, add an Effector and the whole group moves. Edit the original and every copy follows.",
    "Use instances rather than real copies when you have thousands of objects. Split scenes into layers to hide parts while working. Test at low resolution before an overnight render."),
  aseprite: D("File lưu từng khung, từng lớp và bảng màu. Ở chế độ indexed, mỗi điểm ảnh chỉ giữ số thứ tự màu, nên đổi một màu trong bảng là đổi cả hình.",
    "Vẽ đúng kích thước nhỏ rồi phóng to theo bội số nguyên. Giới hạn 8 đến 16 màu cho đồng bộ. Trong engine phải tắt lọc ảnh (nearest) không thì bị nhòe.",
    "The file keeps each frame, each layer and the palette. In indexed mode a pixel stores only a colour number, so changing one palette entry recolours the whole picture.",
    "Draw at the small real size and scale by whole numbers. Limit yourself to 8 to 16 colours for consistency. Turn on nearest filtering in the engine, or it will look blurry."),
  rive: D("File .riv chứa hình vector, chuyển động và state machine. Runtime trong app đọc file rồi vẽ lại từng khung, còn code của bạn chỉ báo sự kiện hay đổi giá trị.",
    "Thống nhất tên state machine và dữ liệu với người thiết kế như thống nhất API. Nạp file khi sắp cần tới, gọi cleanup khi bỏ canvas. Tôn trọng cài đặt giảm chuyển động.",
    "A .riv file holds vector art, motion and a state machine. The runtime in your app draws each frame, and your code only sends events or changes values.",
    "Agree on state machine and data names with the designer, as you would an API. Load files just before they are needed and call cleanup when removing a canvas. Respect reduced-motion settings."),
  helix: D("Mọi lệnh chạy trên phần đang chọn: w chọn một từ, d xóa nó. Bạn thấy trước sẽ tác động vào đâu. tree-sitter hiểu cấu trúc code nên chọn được cả hàm, cả tham số.",
    "Gõ :tutor để học trong nửa giờ. Chạy hx --health để xem ngôn ngữ nào thiếu language server. Bấm phím cách để mở bảng lệnh.",
    "Every command works on the selection: w selects a word, d deletes it, so you see what will change first. tree-sitter understands code structure, so you can select a whole function or argument.",
    "Type :tutor to learn it in half an hour. Run hx --health to see which languages lack a language server. Press space to open the command menu."),
  junit: D("JUnit tìm các hàm gắn @Test, tạo đối tượng mới cho mỗi hàm để chúng không ảnh hưởng nhau, rồi chạy và ghi kết quả. Jupiter là phần bạn viết, Platform là phần IDE và công cụ build gọi tới.",
    "Đặt tên test theo điều mong đợi. Mỗi test kiểm tra một việc. Test nào cần database, mạng thì gắn @Tag để chạy riêng.",
    "JUnit finds @Test methods, makes a new object for each so they can't affect one another, then runs and records them. Jupiter is what you write, and Platform is what IDEs and build tools call.",
    "Name tests after what you expect. Check one thing per test. Tag tests that need a database or network so they run separately."),
  biome: D("Biome đọc mỗi file đúng một lần thành một cây cú pháp, rồi dùng cây đó cho cả định dạng lẫn kiểm tra, chạy song song trên mọi nhân CPU.",
    "Cài đúng một phiên bản với --save-exact để cả nhóm ra kết quả giống nhau. Trong CI dùng biome ci, lệnh này không sửa file. Kết quả định dạng gần như giống Prettier.",
    "Biome parses each file once into a syntax tree, then uses it for both formatting and linting, in parallel on every CPU core.",
    "Install one exact version with --save-exact so the whole team gets the same output. Use biome ci in CI, since it never edits files. Formatting is almost the same as Prettier."),
  sonarqube: D("Scanner chạy trong máy hoặc CI, phân tích code rồi gửi báo cáo lên server. Server so với lần trước và chấm theo quality gate, tập trung vào phần code mới.",
    "Chỉ đặt tiêu chuẩn cho code mới, đừng đòi sửa hết nợ cũ. Nạp kết quả coverage từ công cụ test vì SonarQube không tự chạy test. Token để trong secret của CI.",
    "A scanner on your machine or CI analyses the code and sends a report. The server compares it with last time and applies the quality gate, focusing on new code.",
    "Hold only new code to the standard rather than demanding every old issue be fixed. Import coverage from your test tool, since SonarQube runs no tests. Keep the token in CI secrets."),
  turborepo: D("Với mỗi việc, Turborepo tính mã băm từ file nguồn, biến môi trường và các gói phụ thuộc. Mã trùng lần trước thì chép lại kết quả thay vì chạy.",
    "Khai báo đủ outputs và env, thiếu là nhận bản build sai. Dùng --affected để chỉ chạy phần bị ảnh hưởng. Việc như dev phải đặt cache false.",
    "For each task it hashes the source files, environment variables and dependencies. If the hash matches an earlier run, it copies the result instead of running.",
    "List every output and env variable, or you may get a wrong build. Use --affected to run only what changed. Tasks such as dev need cache set to false."),
  k6: D("k6 viết bằng Go, mỗi người dùng ảo là một luồng nhẹ chạy lặp lại hàm của bạn. Kết quả nhìn theo p95: 95% yêu cầu nhanh hơn con số này, sát thực tế hơn trung bình.",
    "Thử trên bản sao của hệ thống thật, đừng thử thẳng bản đang chạy. Tăng người từ từ để thấy điểm gãy. Thêm sleep cho giống người thật. Theo dõi CPU, database cùng lúc.",
    "k6 is written in Go, and each virtual user is a light thread repeating your function. Read the p95: 95% of requests were faster, which says more than an average.",
    "Test a copy of the system rather than production. Ramp up slowly to find the breaking point. Add sleep to act like real people. Watch CPU and the database meanwhile."),
  argocd: D("Một controller trong cụm kéo repo về, dựng ra danh sách tài nguyên rồi so với trạng thái thật. Vì cụm tự kéo về, không ai bên ngoài cần quyền ghi vào cụm.",
    "Tách repo code và repo cấu hình. Bật selfHeal khi cả nhóm đã quen không sửa tay bằng kubectl. Cẩn thận với prune vì nó xóa thật. Secret thì dùng Sealed Secrets hoặc External Secrets.",
    "A controller in the cluster pulls the repo, works out the resources and compares them with reality. Because the cluster pulls, nobody outside needs write access.",
    "Keep code and configuration in separate repos. Turn on selfHeal once the team has stopped editing by hand with kubectl. Be careful with prune, as it really deletes. For secrets use Sealed Secrets or External Secrets."),
  opentofu: D("OpenTofu đọc file .tf, so với state và hạ tầng thật rồi lập kế hoạch thay đổi, giống Terraform vì cùng gốc mã nguồn trước bản 1.6.",
    "Chuyển từ Terraform thì sao lưu state trước, chạy tofu plan phải thấy không có thay đổi. Khóa phiên bản provider. Không commit file state vì có thể chứa mật khẩu.",
    "OpenTofu reads .tf files, compares them with the state and real infrastructure, then plans changes, just like Terraform, since both share the code from before 1.6.",
    "When moving from Terraform, back up the state first, and tofu plan should show no changes. Pin provider versions. Never commit state files, which may hold passwords."),
  vault: D("Dữ liệu lưu xuống đĩa luôn ở dạng mã hóa. Khi khởi động, Vault bị khóa kín cho tới khi đủ số người giữ mảnh khóa mở ra, hoặc dùng khóa của cloud để tự mở.",
    "Chế độ dev chỉ để học vì mất hết khi tắt. Cho mỗi app một policy vừa đủ quyền. Bật audit log ngay từ đầu. Tập khôi phục từ bản sao lưu trước khi cần thật.",
    "Data on disk is always encrypted. At startup Vault is sealed until enough key holders open it, or a cloud key does so automatically.",
    "Dev mode is only for learning, since everything vanishes when it stops. Give each app a policy with just enough access. Turn on the audit log from day one. Practise restoring a backup before you need it."),
  virtualbox: D("Máy ảo có CPU, RAM, ổ cứng riêng do phần mềm giả lập, còn lệnh của CPU chạy thẳng nhờ tính năng ảo hóa của chip. Khác container ở chỗ có cả nhân hệ điều hành riêng.",
    "Bật ảo hóa trong BIOS. Cài Guest Additions để co màn hình, chép dán được. Chừa ít nhất nửa RAM cho máy thật. Chụp snapshot trước mỗi lần thử nghiệm.",
    "A virtual machine gets its own pretend CPU, memory and disk, while instructions run directly through the chip's virtualisation support. Unlike a container, it has its own operating system kernel.",
    "Turn on virtualisation in the BIOS. Install Guest Additions for screen resizing and copy-paste. Leave at least half the memory for the host. Take a snapshot before each experiment."),
  proxmox: D("Nền là Debian. Máy ảo chạy bằng KVM có nhân riêng, container LXC dùng chung nhân nên nhẹ hơn. Trang web chỉ là lớp điều khiển các công cụ đó.",
    "Không mở trang quản lý ra internet, vào qua VPN. Chưa mua gói hỗ trợ thì dùng kho no-subscription. Sao lưu sang máy khác, snapshot không phải bản sao lưu.",
    "It is built on Debian. Virtual machines run on KVM with their own kernel, while LXC containers share the host's and so are lighter. The web page only steers those tools.",
    "Never expose the admin page to the internet; reach it through a VPN. Without a support plan, use the no-subscription repository. Back up to another machine, because a snapshot is not a backup."),
  render: D("Render build code thành container, chạy thử bản mới, khi bản mới trả lời được thì mới chuyển khách sang. Nhờ vậy cập nhật không bị gián đoạn.",
    "App phải nghe ở 0.0.0.0 và cổng trong biến PORT. Ổ đĩa mặc định mất khi chạy lại, nên file người dùng để ở kho lưu trữ riêng. Khai báo health check.",
    "Render builds your code into a container, starts the new version and sends visitors there only once it answers, so updates cause no downtime.",
    "Your app must listen on 0.0.0.0 and the PORT variable. The default disk is wiped on restart, so keep user files in object storage. Set a health check."),
  railway: D("Mỗi service là một container riêng, nói chuyện với nhau qua mạng nội bộ. Biến tham chiếu lấy giá trị từ service khác, database đổi địa chỉ thì app vẫn đúng.",
    "Đặt giới hạn chi tiêu ngay từ đầu. Dùng địa chỉ nội bộ giữa các service để khỏi tốn tiền băng thông. Mỗi nhánh có thể có môi trường riêng.",
    "Each service is its own container, talking over a private network. Reference variables take values from other services, so the app stays right if the database address changes.",
    "Set a spending limit at the start. Use private addresses between services to avoid traffic fees. Each branch can have its own environment."),
  "fly-io": D("Một địa chỉ IP được phát từ mọi vùng, mạng tự đưa khách tới nơi gần nhất, rồi proxy chuyển vào máy ảo Firecracker chạy app. Ổ đĩa gắn với đúng một máy ở một vùng.",
    "Database ở một vùng thì app ở xa vẫn chậm khi ghi, tính trước điều này. Chạy ít nhất hai máy để không gián đoạn. Giữ secret bằng fly secrets.",
    "One IP address is announced from every region, so the network brings visitors to the nearest, where a proxy passes them to a Firecracker machine. A volume belongs to one machine in one region.",
    "If the database lives in one region, distant apps still write slowly, so plan for that. Run at least two machines to avoid downtime. Keep secrets in fly secrets."),
  digitalocean: D("Droplet là máy ảo trên server lớn của họ, tạo xong trong chưa tới một phút. Các dịch vụ khác là phần họ vận hành hộ, như database tự sao lưu.",
    "Chỉ cho đăng nhập bằng khóa SSH, bật cloud firewall, mở đúng cổng 80, 443 và SSH. Tắt Droplet vẫn tính tiền, phải xóa mới thôi. Bật sao lưu tự động.",
    "A Droplet is a virtual machine on one of their large servers, ready in under a minute. Other services are parts they run for you, such as databases with automatic backups.",
    "Allow SSH keys only, turn on the cloud firewall and open just 80, 443 and SSH. A powered-off Droplet is still billed until you delete it. Enable automatic backups."),
  coolify: D("Coolify điều khiển Docker trên server qua SSH: build code thành image, chạy container, báo cho Traefik biết tên miền nào vào đâu và xin chứng chỉ.",
    "Dùng VPS mới tinh, không cài chung với Nginx có sẵn. Đặt tên miền, HTTPS cho trang quản lý ngay. Bật sao lưu database sang nơi khác. Đọc script cài trước khi chạy bằng quyền root.",
    "Coolify steers Docker on your server over SSH: it builds code into images, runs containers, tells Traefik which domain goes where and requests certificates.",
    "Use a fresh VPS, not one already running Nginx. Give the dashboard a domain with HTTPS at once. Back databases up elsewhere. Read the install script before running it as root."),
  iis: D("Phần nhận kết nối nằm trong nhân Windows (HTTP.sys). Mỗi application pool là một tiến trình riêng, một web hỏng không kéo web khác theo.",
    "Mỗi web một application pool. Với ASP.NET Core phải cài Hosting Bundle, pool để No Managed Code. Lỗi 500.30 thì bật stdout log để xem app chết vì sao.",
    "The part that accepts connections lives in the Windows kernel (HTTP.sys). Each application pool is a separate process, so one broken site doesn't take down others.",
    "Give each site its own pool. ASP.NET Core needs the Hosting Bundle and a pool set to No Managed Code. For error 500.30, enable the stdout log to see why the app died."),
  gunicorn: D("Tiến trình chính nạp cấu hình rồi sinh ra nhiều worker, mỗi worker tự nhận request. Worker treo quá timeout thì bị tắt và thay bằng cái mới.",
    "Bắt đầu với số worker bằng 2 lần số nhân CPU cộng 1, rồi đo. Chỉ nghe ở 127.0.0.1 hoặc socket, để Nginx đón khách. Đừng dùng server có sẵn của Flask cho bản thật.",
    "The master process loads settings and starts several workers, each taking requests. A worker stuck past the timeout is stopped and replaced.",
    "Start with twice your CPU cores plus one workers, then measure. Listen only on 127.0.0.1 or a socket and let Nginx face visitors. Never use Flask's built-in server in production."),
  kong: D("Kong chạy trên OpenResty, tức Nginx cộng Lua. Request tới được so với route, qua lần lượt các plugin rồi mới chuyển tới service phía sau.",
    "Bắt đầu ở chế độ DB-less với một file cấu hình. Không mở cổng quản lý 8001 ra ngoài. Chạy nhiều máy thì đếm giới hạn bằng Redis, không thì mỗi máy đếm một kiểu.",
    "Kong runs on OpenResty, which is Nginx plus Lua. A request is matched to a route, passes through the plugins in turn and then goes to the service behind.",
    "Start DB-less with one configuration file. Never expose admin port 8001. With several nodes, count rate limits in Redis, or each node keeps its own count."),
  loki: D("Alloy chạy trên từng máy, đọc log rồi gửi về Loki kèm nhãn. Các dòng cùng bộ nhãn gộp thành một dòng chảy, nén lại và cất vào kho lưu trữ giá rẻ.",
    "Chỉ dùng nhãn có ít giá trị như app, env. Mã người dùng, mã request để trong nội dung log. Ghi log dạng JSON để lọc dễ. Đặt thời hạn xóa log cũ.",
    "Alloy runs on each machine, reads logs and sends them with labels. Lines sharing the same labels form a stream, which is compressed into cheap storage.",
    "Use labels with few values, such as app and env. Keep user and request IDs in the log text. Write logs as JSON so they filter easily. Set how long to keep them."),
  jaeger: D("Mỗi request mang một trace ID đi qua mọi service. Mỗi việc làm ra một span có giờ bắt đầu, kết thúc, span cha. Jaeger ghép các span cùng mã thành một cây.",
    "Hệ thống lớn chỉ nên lấy mẫu một phần, nhưng giữ hết các request lỗi, chậm. Ghi trace ID vào log để nhảy qua lại. Đừng đưa dữ liệu cá nhân vào span.",
    "Each request carries a trace ID through every service. Each piece of work makes a span with a start, an end and a parent, and Jaeger joins them into a tree.",
    "Large systems should sample only some requests but keep all failed and slow ones. Put the trace ID in logs so you can jump between them. Keep personal data out of spans."),
  datadog: D("Agent trên mỗi máy thu số liệu, log, trace rồi gửi về Datadog. Mọi dữ liệu mang chung các tag như service, env, version nên từ một biểu đồ bấm sang đúng log lúc đó.",
    "Thống nhất ba tag service, env, version từ đầu. Số liệu tự tạo có nhiều giá trị tag là nguồn gây tốn tiền nhất. Lọc bớt log trước khi lưu, đặt cảnh báo chi phí.",
    "An agent on each machine collects metrics, logs and traces. All of it shares tags such as service, env and version, so one click on a chart opens the logs of that moment.",
    "Agree on service, env and version tags from the start. Custom metrics with many tag values are the biggest cost. Filter logs before storing them and set a cost alert."),
  posthog: D("Thư viện trong app gửi sự kiện kèm mã người dùng, lưu vào ClickHouse để đếm rất nhanh. Khi đăng nhập, lệnh identify nối phần trước đó với tài khoản.",
    "Đặt tên sự kiện theo một kiểu thống nhất. Che ô nhập khi quay lại màn hình. Xin đồng ý trước khi theo dõi ở nơi luật yêu cầu. Cờ tính năng cũ thì dọn đi.",
    "A library in your app sends events with a user ID, stored in ClickHouse so counting is very fast. At login, identify joins earlier activity to the account.",
    "Name events in one consistent style. Mask input fields in session replay. Ask for consent where the law requires it. Clean up old feature flags."),
  "github-cli": D("gh gọi API của GitHub hộ bạn. Nó đọc remote của thư mục đang đứng để biết repo nào, nên không phải gõ tên.",
    "Thêm --json và --jq để lấy đúng dữ liệu cho script. Trong GitHub Actions đặt GH_TOKEN là dùng được ngay. Chỉ cấp quyền vừa đủ cho token.",
    "gh calls GitHub's API for you. It reads the remote of your current folder to know which repo you mean, so you needn't type it.",
    "Add --json and --jq to get exact data for scripts. In GitHub Actions, set GH_TOKEN and it works. Give the token only the access it needs."),
  "github-desktop": D("App có kèm sẵn Git và chạy các lệnh git thay bạn, nên dùng chung được với terminal trên cùng một thư mục. Nó viết bằng TypeScript, chạy trên Electron.",
    "Bấm Fetch trước khi bắt đầu làm. Đọc lại phần thay đổi, bỏ chọn dòng thừa rồi mới commit. Lỡ tay thì trong History có Revert, tạo commit đảo lại mà không mất gì.",
    "The app ships with Git and runs git commands for you, so you can use the terminal on the same folder too. It is written in TypeScript on Electron.",
    "Press Fetch before you start. Read the changes and untick stray lines before committing. If you slip, History has Revert, which adds an opposite commit and loses nothing."),
  msys2: D("Trong MSYS2 có vài môi trường tách nhau. UCRT64 tạo chương trình Windows thật, dùng thư viện C có sẵn của Windows 10 trở lên. MSYS thì chỉ để chạy các công cụ kiểu Unix.",
    "Luôn mở biểu tượng UCRT64 và cài gói có chữ ucrt trong tên. Thêm C:\\msys64\\ucrt64\\bin vào PATH rồi mở lại VS Code. Cập nhật bằng pacman -Syu.",
    "MSYS2 holds several separate environments. UCRT64 makes true Windows programs using the C library built into Windows 10 and later. MSYS is only for running Unix-style tools.",
    "Always open the UCRT64 shortcut and install packages with ucrt in their name. Add C:\\msys64\\ucrt64\\bin to PATH and reopen VS Code. Update with pacman -Syu."),
  gcc: D("Từ code ra chương trình có bốn bước: xử lý các dòng #include, #define; dịch ra assembly; dịch ra file object; rồi linker ghép các file object với thư viện.",
    "Luôn bật -Wall -Wextra. Lúc học thêm -g -fsanitize=address,undefined để bắt lỗi con trỏ (trên Linux, macOS). Bản phát hành dùng -O2. Lỗi \"undefined reference\" là thiếu file hoặc thư viện lúc ghép.",
    "Code becomes a program in four steps: handle #include and #define lines, translate to assembly, turn that into object files, then the linker joins them with libraries.",
    "Always use -Wall -Wextra. While learning, add -g -fsanitize=address,undefined to catch pointer mistakes (on Linux and macOS). Use -O2 for releases. \"Undefined reference\" means a file or library was missing at linking."),
  llvm: D("Phần đầu (Clang, rustc) dịch code thành một dạng trung gian gọi là LLVM IR. LLVM tối ưu dạng đó rồi sinh mã máy cho từng loại chip, nên ngôn ngữ mới chỉ cần viết phần đầu.",
    "Cài clangd để editor nào cũng có gợi ý code C++ tốt. Đặt file .clang-format ở gốc repo để cả nhóm ra cùng một kiểu. Chạy clang-tidy trong CI để bắt lỗi hay gặp.",
    "A front end such as Clang or rustc turns code into an intermediate form, LLVM IR. LLVM optimises it and generates code for each chip, so a new language needs only a front end.",
    "Install clangd for good C++ suggestions in any editor. Keep a .clang-format file in the repo root so the team shares one style. Run clang-tidy in CI to catch common mistakes."),
  "gemini-notebook": D("Gemini Notebook dựa vào nguồn bạn đưa để trả lời, nên ít bịa hơn chat thường nhưng vẫn có thể hiểu sai. Khi câu hỏi cần tính toán, nó có thể viết code và chạy trong môi trường riêng của notebook.",
    "Mỗi chủ đề một notebook, bỏ nguồn cũ hoặc trùng. Bấm vào số dẫn nguồn để đọc đoạn gốc trước khi dùng. Gói miễn phí nhận tối đa 50 nguồn mỗi notebook. Đừng đưa tài liệu mật lên khi công ty chưa cho phép.",
    "Gemini Notebook answers from the sources you add, so it invents less than ordinary chat but can still misread them. When a question needs calculation, it can write code and run it in the notebook's own environment.",
    "Keep one notebook per topic and remove old or duplicate sources. Click a citation and read the original passage before relying on it. The free plan takes up to 50 sources per notebook. Don't upload confidential files without permission."),
  cargo: D("Cargo đọc Cargo.toml để biết cần thư viện nào, chọn phiên bản hợp nhau rồi ghi vào Cargo.lock. Sau đó nó gọi rustc biên dịch từng crate, chạy song song và giữ lại phần không đổi trong thư mục target.",
    "Commit Cargo.lock để máy nào build cũng giống nhau. Gõ cargo check trong lúc viết vì nhanh hơn build. Chạy cargo clippy và cargo fmt trước khi commit. Bản phát hành nhớ thêm --release, nếu không chương trình chạy chậm hơn nhiều.",
    "Cargo reads Cargo.toml for the libraries you need, picks versions that fit together and writes them to Cargo.lock. It then calls rustc on each crate in parallel, keeping unchanged parts in the target folder.",
    "Commit Cargo.lock so every machine builds the same. Use cargo check while writing, as it is faster than a build. Run cargo clippy and cargo fmt before committing. Add --release for real builds, or the program runs much slower."),
  composer: D("Composer đọc composer.json, chọn phiên bản hợp nhau và hợp bản PHP đang dùng, ghi vào composer.lock rồi tải vào thư mục vendor. Nó tạo thêm file vendor/autoload.php để PHP tự tìm class.",
    "Commit composer.lock, đừng commit vendor. Trên server chạy composer install --no-dev --optimize-autoloader, không chạy update. Dùng composer audit để biết thư viện nào có lỗ hổng.",
    "Composer reads composer.json, picks versions that fit each other and your PHP, writes composer.lock and downloads into the vendor folder. It also creates vendor/autoload.php so PHP can find classes.",
    "Commit composer.lock but not vendor. On a server run composer install --no-dev --optimize-autoloader, never update. composer audit tells you which libraries have known holes."),
  nuget: D("Lệnh restore đọc các dòng PackageReference trong .csproj, tải gói .nupkg về một thư mục chung trên máy, mọi dự án dùng lại từ đó. dotnet build và dotnet run tự restore trước.",
    "Solution nhiều dự án thì đặt phiên bản một chỗ trong Directory.Packages.props. Muốn máy nào cũng cài giống nhau thì bật RestorePackagesWithLockFile. Xem kỹ tên tác giả và lượt tải, tránh gói giả tên gần giống.",
    "restore reads the PackageReference lines in .csproj and downloads .nupkg files to one shared folder that every project reuses. dotnet build and dotnet run restore first by themselves.",
    "For many projects in a solution, keep versions in one Directory.Packages.props. Turn on RestorePackagesWithLockFile for identical installs everywhere. Check the author and download count to avoid lookalike packages."),
  bundler: D("Bundler đọc Gemfile, tìm bộ phiên bản hợp nhau rồi ghi vào Gemfile.lock. bundle exec chỉ cho chương trình thấy đúng những gem trong file khóa đó.",
    "Commit cả Gemfile và Gemfile.lock. Nâng từng gem bằng bundle update tên-gem thay vì nâng tất cả. Trên server đặt BUNDLE_DEPLOYMENT=true để không tự đổi file khóa.",
    "Bundler reads the Gemfile, finds versions that fit together and writes them to Gemfile.lock. bundle exec lets a program see only the gems in that lock file.",
    "Commit both Gemfile and Gemfile.lock. Upgrade one gem at a time with bundle update gem-name rather than everything. On a server set BUNDLE_DEPLOYMENT=true so the lock file never changes."),
  swiftpm: D("File Package.swift viết bằng chính Swift, khai báo thư viện cần dùng và các phần của dự án. SwiftPM lấy code từ Git theo tag phiên bản, ghi bản đã chọn vào Package.resolved rồi build cùng dự án.",
    "Với app, commit Package.resolved để cả nhóm dùng cùng bản. Chọn quy tắc \"Up to Next Major\". Đang dùng CocoaPods thì chuyển từng thư viện một, xong hết mới gỡ Podfile.",
    "Package.swift is written in Swift itself and declares libraries and the parts of the project. SwiftPM takes code from Git by version tag, records its choice in Package.resolved and builds it with your project.",
    "For apps, commit Package.resolved so the team shares versions. Use the \"Up to Next Major\" rule. When leaving CocoaPods, move one library at a time and remove the Podfile last."),
  vcpkg: D("Mỗi thư viện có một công thức gọi là port. vcpkg build theo triplet, tức hệ điều hành, loại chip và kiểu liên kết, ví dụ x64-windows. Kết quả được giữ lại để lần sau khỏi build.",
    "Ghi thư viện vào vcpkg.json trong repo thay vì cài chung cho cả máy. Trỏ CMake tới file vcpkg.cmake. Trong CI bật binary caching, nếu không mỗi lần đều build lại từ đầu.",
    "Each library has a recipe called a port. vcpkg builds for a triplet: the system, chip and linking style, such as x64-windows. Results are kept so they need no second build.",
    "List libraries in vcpkg.json in the repo instead of installing them machine-wide. Point CMake at vcpkg.cmake. Turn on binary caching in CI, or every run builds from scratch."),
  vmware: D("Mỗi máy ảo là một thư mục: file vmx ghi cấu hình, file vmdk là ổ cứng. Lệnh CPU chạy thẳng trên chip nhờ tính năng ảo hóa. Khi Windows đã bật Hyper-V hoặc WSL 2, VMware phải chạy nhờ qua lớp của Hyper-V nên có thể chậm hơn.",
    "Cài VMware Tools trong máy ảo để co màn hình và chép dán. Chụp snapshot trước khi thử, nhưng đừng giữ lâu vì file phình to. Sao lưu cả thư mục lúc máy ảo đã tắt.",
    "Each virtual machine is a folder: the vmx file holds settings and the vmdk file is the disk. CPU instructions run straight on the chip through its virtualisation support. When Windows has Hyper-V or WSL 2 turned on, VMware has to go through the Hyper-V layer and may run slower.",
    "Install VMware Tools in the guest for screen resizing and copy-paste. Take a snapshot before experiments but don't keep it long, as its files grow. Back up the whole folder with the machine switched off."),
  "hyper-v": D("Khi bật Hyper-V, hypervisor chạy trước và chính Windows của bạn trở thành một phân vùng đặc biệt trên nó. Các máy ảo nằm cạnh, nối mạng qua virtual switch.",
    "Chọn Generation 2 cho hệ điều hành mới. Cài Linux mà không khởi động được thì đổi mẫu Secure Boot sang Microsoft UEFI Certificate Authority. Snapshot ở đây gọi là checkpoint, không thay cho sao lưu.",
    "With Hyper-V on, the hypervisor starts first and your own Windows becomes a special partition on top of it. Virtual machines sit alongside and connect through a virtual switch.",
    "Pick Generation 2 for modern systems. If Linux won't boot, change the Secure Boot template to Microsoft UEFI Certificate Authority. Snapshots are called checkpoints here and don't replace backups."),
  qemu: D("Mỗi máy ảo là một tiến trình QEMU bình thường, mỗi CPU ảo là một thread. Nhờ KVM, lệnh chạy thẳng trên chip. Ổ đĩa và card mạng dùng driver virtio, được viết riêng cho máy ảo nên nhanh. Không có KVM thì QEMU phải dịch từng lệnh.",
    "Đừng gõ tay lệnh QEMU dài, hãy dùng libvirt với virt-manager hoặc virsh. Chọn virtio cho ổ đĩa và mạng. File qcow2 chỉ lớn dần theo dữ liệu đã ghi và chụp được snapshot.",
    "Each virtual machine is an ordinary QEMU process and each virtual CPU is a thread. With KVM, instructions run straight on the chip. Disks and network cards use virtio drivers, written for virtual machines and therefore fast. Without KVM, QEMU has to translate every instruction.",
    "Don't type long QEMU commands by hand; use libvirt with virt-manager or virsh. Choose virtio for disks and networking. A qcow2 file grows only as data is written and supports snapshots."),
  parallels: D("Trên Mac chip Apple, máy ảo phải là bản Arm của Windows hay Linux vì CPU chạy lệnh trực tiếp. App Windows viết cho x86 vẫn mở được nhờ Windows 11 tự dịch.",
    "Driver và phần mềm chống gian lận của game viết cho x86 thường không chạy. Kiểm tra app quan trọng bằng bản dùng thử trước khi mua.",
    "On Apple silicon the guest must be the Arm version of Windows or Linux, because the CPU runs its instructions directly. Windows apps built for x86 still open, as Windows 11 translates them.",
    "Drivers and game anti-cheat software built for x86 usually fail. Check your important apps with the trial before buying."),
  "copilot-cli": D("Gõ copilot để vào phiên tương tác, Shift+Tab để đổi giữa ba chế độ: làm từng bước, lên kế hoạch, tự làm hết (Autopilot). Mỗi công cụ đều hỏi trước khi chạy, trừ khi bạn cho phép sẵn. Gần hết chỗ nhớ thì nó tự tóm tắt phần cũ.",
    "Chỉ cho phép sẵn đúng lệnh cần, đừng dùng --allow-all-tools trên máy thật vì agent có quyền như bạn. Việc rủi ro thì bật /sandbox enable hoặc chạy copilot --cloud.",
    "Type copilot for an interactive session and press Shift+Tab to switch between three modes: step by step, planning, and doing it all (Autopilot). Every tool asks before running unless you allow it in advance. When context runs low, it summarises the older part itself.",
    "Pre-approve only the commands you need, and avoid --allow-all-tools on a real machine, as the agent gets the same access as you. For risky work, use /sandbox enable or run copilot --cloud."),
  "ms-copilot": D("App gửi câu hỏi lên model chạy trên cloud của Microsoft, cần thì tìm thêm trên web. Với Microsoft 365, nó tìm trong email, file, lịch mà chính bạn có quyền xem rồi trả lời dựa trên đó. Dữ liệu tài khoản cá nhân và tài khoản công ty tách riêng.",
    "Kiểm tra đang đăng nhập tài khoản nào trước khi đưa file công việc vào. Dán lỗi kèm đoạn code liên quan và phiên bản đang dùng thì câu trả lời sát hơn.",
    "The app sends questions to models in Microsoft's cloud and searches the web when needed. With Microsoft 365, it looks through the email, files and calendar you already have access to and answers from them. Personal and work account data stay separate.",
    "Check which account you are signed in with before adding work files. For better answers, paste the error along with the related code and the version you use."),
  lean: D("Trong Lean, một mệnh đề là một kiểu, còn chứng minh là một giá trị thuộc kiểu đó. Nên kiểm tra chứng minh cũng chính là kiểm tra kiểu. Tactic chỉ giúp dựng ra chứng minh, phần quyết định đúng sai là kernel, một lõi nhỏ. Tactic có lỗi thì kernel vẫn chặn được.",
    "Lean chỉ bảo đảm đúng điều bạn viết ra. Mô tả sai yêu cầu thì chứng minh vẫn qua mà phần mềm vẫn sai, nên đọc kỹ phần phát biểu trước khi tin. Dự án dùng Mathlib thì chạy `lake exe cache get` để tải bản build sẵn, khỏi build lại từ đầu.",
    "In Lean a statement is a type and a proof is a value of that type, so checking a proof is the same as checking types. Tactics only help build the proof; what decides is the kernel, a small core. Even if a tactic has a bug, the kernel still catches a bad proof.",
    "Lean only guarantees what you wrote down. If the statement misses the real requirement, the proof passes and the software is still wrong, so read the statement carefully before trusting it. In a Mathlib project, run `lake exe cache get` to download prebuilt files instead of building everything."),
  burpsuite: D("Burp chạy một proxy trên máy bạn và dùng chứng chỉ riêng để đọc được HTTPS. Request nào đáng ngờ thì chuyển sang Repeater để sửa và gửi lại nhiều lần.",
    "Dùng trình duyệt có sẵn trong Burp để khỏi cài chứng chỉ vào trình duyệt hằng ngày. Khai báo phạm vi (scope) trước khi thử để không lỡ gửi request sang trang khác.",
    "Burp runs a proxy on your machine and uses its own certificate to read HTTPS. Send a suspicious request to Repeater to edit and resend it as often as you like.",
    "Use Burp's built-in browser so you never install its certificate in your everyday one. Set the scope before testing so no request reaches another site by accident."),
  zap: D("Spider tìm các trang, rồi passive scan đọc các response. Active scan thì gửi dữ liệu tấn công thật, nên có thể tạo rác hoặc làm hỏng dữ liệu.",
    "Chạy baseline trong CI. Active scan chỉ chạy trên bản staging có dữ liệu giả. Báo nhầm thì ghi vào file cấu hình để lần sau bỏ qua.",
    "A spider finds the pages, then the passive scan reads the responses. An active scan sends real attack data, so it can create junk or damage data.",
    "Run the baseline scan in CI. Run active scans only on staging with fake data. Record false alarms in the config file so they are skipped next time."),
  sqlmap: D("SQL injection xảy ra khi app ghép chữ người dùng gõ vào câu SQL. sqlmap so sánh response khi đổi tham số để đoán câu SQL có bị thay đổi không.",
    "Vá tận gốc là dùng câu lệnh có tham số ở mọi chỗ, không phải lọc ký tự. Cho tài khoản database của app quyền vừa đủ để lỡ hở thì thiệt hại nhỏ.",
    "SQL injection happens when an app pastes user input into an SQL string. sqlmap compares responses as the parameter changes to infer whether the SQL changed too.",
    "The real fix is parameterised queries everywhere, not filtering characters. Give the app's database account only the rights it needs, so a hole does less damage."),
  nmap: D("Với TCP, Nmap bắt đầu bắt tay rồi xem máy kia đáp gì: nhận là cổng mở, từ chối là đóng, im lặng thường là bị tường lửa chặn.",
    "Quét từ bên ngoài mạng để thấy đúng thứ kẻ lạ thấy. Cổng database như 5432, 3306 hay 6379 mà hiện ra là phải đóng ngay.",
    "For TCP, Nmap starts a handshake and watches the reply: an acceptance means open, a refusal means closed, and silence usually means a firewall.",
    "Scan from outside your network to see what a stranger sees. If a database port such as 5432, 3306 or 6379 shows up, close it at once."),
  wireshark: D("Card mạng chép gói tin sang Wireshark qua Npcap trên Windows hoặc libpcap trên Linux, macOS. Dissector của từng giao thức lo việc dịch byte thành chữ.",
    "Đặt bộ lọc ngay khi bắt để file không phình to. File ghi lại có thể chứa mật khẩu, cookie, nên đừng gửi cho người lạ.",
    "The network card's packets reach Wireshark through Npcap on Windows or libpcap on Linux and macOS. A dissector for each protocol turns bytes into readable fields.",
    "Set a capture filter from the start to keep files small. Captures may hold passwords and cookies, so don't send them to strangers."),
  metasploit: D("Mỗi module là một đoạn Ruby có mô tả, lựa chọn và mức độ tin cậy. Module loại auxiliary chỉ kiểm tra, loại exploit mới thật sự khai thác.",
    "Dựng lab trong mạng ảo cô lập, không nối ra Internet. Chụp snapshot máy ảo trước khi thử để quay lại nhanh.",
    "Each module is a piece of Ruby with a description, options and a reliability rank. Auxiliary modules only check; exploit modules actually exploit.",
    "Build the lab on an isolated virtual network with no Internet access. Take a snapshot of the virtual machine first so you can go back quickly."),
  hashcat: D("Băm là phép tính một chiều, nên cách duy nhất là đoán rồi băm lại. MD5 tính quá nhanh nên đoán được hàng tỉ lần mỗi giây, còn Argon2id cố tình chậm và tốn RAM.",
    "Nếu app đang dùng MD5 hay SHA-1, hãy chuyển sang Argon2id khi người dùng đăng nhập lần tới. Mật khẩu dài quan trọng hơn mật khẩu nhiều ký tự lạ.",
    "Hashing runs one way, so the only approach is to guess and hash again. MD5 is so fast that billions of guesses a second are possible, while Argon2id is slow and memory-hungry on purpose.",
    "If an app still uses MD5 or SHA-1, move each user to Argon2id at their next sign-in. Length matters more than unusual characters."),
  ghidra: D("Ghidra chuyển lệnh của từng loại CPU về một ngôn ngữ trung gian tên P-code, nên một decompiler dùng chung được cho nhiều CPU.",
    "Mở file lạ trong máy ảo không nối mạng. Đổi tên biến, hàm ngay khi hiểu ra, code sẽ dễ đọc dần.",
    "Ghidra lifts each CPU's instructions into an intermediate language called P-code, so one decompiler serves many CPUs.",
    "Open unknown files in a virtual machine with no network. Rename variables and functions as soon as you understand them, and the code gets easier to read."),
  semgrep: D("Semgrep phân tích code thành cây cú pháp rồi so với mẫu, nên khoảng trắng hay tên biến khác nhau vẫn khớp.",
    "Bắt đầu với bộ luật có sẵn, chỉ báo lỗi trên code mới. Mỗi khi sửa một lỗi bảo mật, viết thêm một luật để nó không quay lại.",
    "Semgrep parses code into a syntax tree and matches patterns against it, so different spacing or variable names still match.",
    "Start with ready-made rules and report only on new code. Each time you fix a security bug, add a rule so it can't come back."),
  codeql: D("Truy vấn khai báo nguồn (dữ liệu người dùng), đích (chỗ nguy hiểm) và bước làm sạch. CodeQL tìm mọi đường từ nguồn tới đích mà không qua bước làm sạch.",
    "Bật default setup trước. Khi cần thêm truy vấn hoặc build riêng thì chuyển sang advanced setup bằng GitHub Actions.",
    "A query declares sources (user data), sinks (dangerous places) and sanitisers. CodeQL finds every path from source to sink that skips the sanitisers.",
    "Turn on the default setup first. Move to the advanced setup with GitHub Actions when you need extra queries or a custom build."),
  snyk: D("Snyk dựng cây phụ thuộc đầy đủ, kể cả thư viện mà thư viện của bạn kéo theo, rồi chỉ ra đường dẫn tới gói có lỗi.",
    "`snyk test` để chặn trong CI, `snyk monitor` để được báo khi có lỗ hổng mới. Sửa lỗi có cách khai thác thật trước, đừng chạy theo số lượng.",
    "Snyk builds the full dependency tree, including libraries your libraries pull in, and shows the path to the affected package.",
    "Use `snyk test` to block in CI and `snyk monitor` to hear about new holes. Fix the ones with a real exploit first instead of chasing the count."),
  trivy: D("Trivy đọc danh sách gói trong từng lớp của image rồi so với database lỗ hổng tải về máy. Nó không cần chạy image.",
    "Dùng `--ignore-unfixed` để chỉ thấy lỗi vá được. Trong CI, ghim action theo mã commit đầy đủ chứ không theo tag, vì tag có thể bị người khác đổi.",
    "Trivy reads the package list in each image layer and compares it with a vulnerability database downloaded to your machine. The image never has to run.",
    "Use `--ignore-unfixed` to see only what can be fixed. In CI, pin the action to a full commit hash rather than a tag, because a tag can be moved."),
  gitleaks: D("Mỗi luật là một biểu thức chính quy cho một loại khóa, kèm phép đo độ ngẫu nhiên của chuỗi để bớt báo nhầm.",
    "Khóa đã đẩy lên thì coi như lộ: thu hồi và tạo khóa mới trước, dọn lịch sử Git sau. Xóa ở commit mới không đủ vì commit cũ vẫn còn.",
    "Each rule is a regular expression for one kind of key, plus a measure of how random the string is to cut false alarms.",
    "Treat a pushed key as leaked: revoke it and create a new one first, then clean the Git history. Deleting it in a new commit isn't enough, because the old commit remains."),
  wazuh: D("Agent gửi sự kiện về manager, manager so với bộ luật, indexer lưu lại để tìm kiếm và dashboard hiển thị.",
    "Bắt đầu với vài máy quan trọng, tắt bớt luật gây nhiễu rồi mới mở rộng. Cảnh báo không ai đọc thì như không có.",
    "Agents send events to the manager, which checks them against rules. The indexer stores them for searching and the dashboard shows them.",
    "Start with a few important machines, silence noisy rules and then expand. An alert nobody reads is no alert at all."),
  fail2ban: D("Mỗi jail gồm một bộ lọc đọc log và một hành động, thường là thêm luật tường lửa. Hết giờ thì tự bỏ chặn.",
    "Ghi cấu hình vào jail.local, đừng sửa jail.conf vì bản cập nhật sẽ ghi đè. Thêm IP của bạn vào ignoreip để khỏi tự khóa mình.",
    "Each jail pairs a filter that reads logs with an action, usually a firewall rule. The ban lifts itself when time is up.",
    "Put settings in jail.local and leave jail.conf alone, because updates overwrite it. Add your own IP to ignoreip so you don't lock yourself out."),
  letsencrypt: D("Theo giao thức ACME, máy chủ phải chứng minh mình giữ tên miền bằng cách đặt một file trên web hoặc một bản ghi DNS. Đúng thì nhận chứng chỉ.",
    "Để công cụ tự gia hạn khi hết khoảng hai phần ba thời hạn. Từ 10/2/2027 chứng chỉ mặc định chỉ còn 64 ngày, nên lịch gia hạn cứng 60 ngày một lần là quá sát.",
    "Under the ACME protocol, a server proves it controls the domain by placing a file on the site or a DNS record. If that checks out, it gets a certificate.",
    "Let the tool renew about two-thirds of the way through the lifetime. From 10 February 2027 default certificates last only 64 days, so a fixed 60-day schedule cuts it too close."),
  openssl: D("TLS dùng mã hóa bất đối xứng để hai bên thống nhất một khóa chung, rồi dùng khóa đó mã hóa dữ liệu bằng thuật toán đối xứng cho nhanh.",
    "Chọn bản LTS cho server: 3.5 được hỗ trợ tới tháng 4/2030, còn 3.0 đã hết hạn tháng 9/2026. Khóa riêng đừng bao giờ gửi qua chat hay commit.",
    "TLS uses asymmetric cryptography to agree on a shared key, then encrypts the data with a faster symmetric algorithm.",
    "Choose an LTS release for servers: 3.5 is supported until April 2030, while 3.0 ended in September 2026. Never send a private key over chat or commit it."),
  wireguard: D("WireGuard chạy trên UDP và chỉ dùng một bộ thuật toán cố định, nên không có phần thương lượng dễ bị lợi dụng. Gói tin từ khóa lạ thì nó im lặng, máy quét không thấy gì.",
    "Máy nằm sau NAT thì đặt PersistentKeepalive = 25. AllowedIPs vừa là bảng định tuyến vừa là danh sách được phép, nên ghi càng hẹp càng tốt.",
    "WireGuard runs over UDP with one fixed set of algorithms, so there is no negotiation to abuse. It stays silent to unknown keys, so scanners see nothing.",
    "Behind NAT, set PersistentKeepalive = 25. AllowedIPs is both a routing table and an allow list, so keep it as narrow as you can."),
  tailscale: D("Máy chủ của hãng chỉ trao đổi khóa công khai và địa chỉ. Dữ liệu đi thẳng giữa hai máy, khi không nối thẳng được thì qua trạm trung chuyển nhưng vẫn mã hóa đầu cuối.",
    "Viết luật truy cập để mỗi người chỉ tới được máy cần thiết. Bật xác thực hai lớp ở tài khoản đăng nhập, vì mất tài khoản là mất cả mạng.",
    "The company's server only exchanges public keys and addresses. Data travels directly between machines, or through a relay when it can't, still encrypted end to end.",
    "Write access rules so each person reaches only what they need. Turn on two-factor sign-in, because losing that account means losing the whole network."),
  oauth: D("Người dùng đồng ý trên trang của Google, app nhận một mã dùng một lần rồi đổi lấy token. PKCE gắn mã đó với đúng app đã xin, nên kẻ lấy trộm mã cũng không đổi được.",
    "Theo RFC 9700 (1/2025): dùng authorization code kèm PKCE, không dùng password grant, tránh implicit. Redirect URI phải khớp từng ký tự.",
    "The user agrees on Google's page, and the app gets a one-time code that it trades for a token. PKCE ties the code to the app that asked, so a stolen code can't be exchanged.",
    "RFC 9700 (January 2025) says: use the authorization code flow with PKCE, never the password grant, and avoid implicit. Redirect URIs must match exactly."),
  passkey: D("Khóa riêng không rời khỏi thiết bị hoặc kho khóa của bạn. Server gửi một chuỗi ngẫu nhiên, thiết bị ký, và chữ ký gắn với tên miền nên trang giả nhận được cũng vô dụng.",
    "Thêm passkey bên cạnh cách đăng nhập cũ, mời người dùng tạo sau khi đăng nhập xong. Cho phép nhiều passkey một tài khoản để mất máy vẫn vào được.",
    "The private key stays on your device or in your key vault. The server sends a random challenge and the device signs it. The signature is tied to the domain, so a fake site gains nothing.",
    "Add passkeys next to the old sign-in and invite people to create one after signing in. Allow several per account so a lost device isn't a lockout."),
  bitwarden: D("Mật khẩu chính tạo ra khóa ngay trên thiết bị, server chỉ giữ dữ liệu đã mã hóa. Server có bị trộm thì kẻ trộm vẫn phải đoán mật khẩu chính.",
    "Đặt mật khẩu chính là một câu dài, bật xác thực hai lớp, in mã khôi phục cất ở nhà. Vaultwarden là server tự cài nhẹ do cộng đồng viết.",
    "The master password produces a key on your device, and the server holds only encrypted data. Even if the server is robbed, the thief must still guess the master password.",
    "Use a long sentence as the master password, turn on two-factor sign-in and keep a printed recovery code at home. Vaultwarden is a light self-hosted server written by the community."),
  hostinger: D("Gói web hosting đặt nhiều khách trên chung máy, hãng lo phần server. Gói VPS là máy ảo KVM riêng, bạn có quyền root và tự lo mọi thứ.",
    "Nhìn giá gia hạn trước khi mua, không chỉ giá khuyến mãi. Chọn nơi đặt máy gần người dùng, với Việt Nam thì có Indonesia và Malaysia.",
    "Web hosting plans put many customers on shared machines and the company runs the server. VPS plans give you your own KVM virtual machine with root access, and everything on it is up to you.",
    "Check the renewal price before buying, not just the offer. Choose a data centre close to your users."),
  arduino: D("Code Arduino là C++ thêm thư viện dễ dùng. IDE biên dịch rồi nạp qua cáp USB. Board không có hệ điều hành, hàm `loop` chạy lặp mãi.",
    "Tránh `delay` khi phải làm nhiều việc cùng lúc, dùng `millis` để hẹn giờ. Mỗi chân chỉ chịu dòng nhỏ, động cơ phải có mạch điều khiển riêng.",
    "Arduino code is C++ with friendly libraries. The IDE compiles it and uploads it over USB. There is no operating system, and `loop` repeats forever.",
    "Avoid `delay` when several things must happen at once; use `millis` for timing. A pin supplies very little current, so motors need their own driver."),
  esp32: D("Chữ sau tên cho biết loại: S3 mạnh và có lệnh cho AI, C3 rẻ gọn, C6 có Wi-Fi 6, P4 mạnh nhất nhưng không có sẵn Wi-Fi.",
    "Chạy pin thì dùng deep sleep: ngủ gần hết thời gian, tỉnh dậy đo rồi gửi. Đừng ghi mật khẩu Wi-Fi vào code đưa lên GitHub.",
    "The suffix tells the type: S3 is strong with AI instructions, C3 is small and cheap, C6 has Wi-Fi 6, and P4 is the most powerful but has no Wi-Fi of its own.",
    "On batteries, use deep sleep: stay asleep most of the time, wake, measure and send. Never push code to GitHub with your Wi-Fi password in it."),
  "raspberry-pi": D("Chip của Pi cùng kiểu với chip điện thoại: CPU ARM chạy Linux từ thẻ nhớ hoặc SSD. Linux bận nhiều việc nên không đảm bảo bật tắt chân đúng từng phần triệu giây.",
    "Chạy lâu dài thì dùng SSD và nguồn đủ mạnh. Việc cần thời gian chính xác thì giao cho một con Pico hoặc ESP32 nối kèm.",
    "A Pi uses the same style of chip as a phone: an ARM CPU running Linux from a memory card or SSD. Linux juggles many jobs, so it can't promise pin timing down to the microsecond.",
    "For long-term use, choose an SSD and a strong power supply. Hand exact timing to a Pico or ESP32 connected alongside."),
  stm32: D("CubeMX cho chọn chân và xung nhịp bằng giao diện rồi sinh code khởi tạo. Thư viện HAL che bớt chi tiết của từng chip.",
    "Mua board Nucleo vì có sẵn mạch nạp và gỡ lỗi. Từ CubeIDE 2.0 (11/2025), CubeMX là phần mềm cài riêng, nên bài hướng dẫn cũ sẽ hơi khác.",
    "CubeMX lets you pick pins and clocks visually, then generates the setup code. The HAL library hides the details of each chip.",
    "Buy a Nucleo board, which has the programmer and debugger built in. Since CubeIDE 2.0 (November 2025), CubeMX is installed separately, so older tutorials look a little different."),
  jetson: D("CPU và GPU dùng chung bộ nhớ, nên ảnh từ camera tới model không phải chép qua lại. JetPack gồm Linux, CUDA, cuDNN và TensorRT.",
    "Đổi model sang TensorRT và giảm độ chính xác số xuống INT8 hoặc FP16 để chạy nhanh hơn. Xem phiên bản JetPack mà thư viện cần trước khi cài.",
    "The CPU and GPU share memory, so camera images reach the model without being copied around. JetPack bundles Linux, CUDA, cuDNN and TensorRT.",
    "Convert models to TensorRT and lower the precision to INT8 or FP16 for speed. Check which JetPack version a library needs before installing."),
  "esp-idf": D("Dự án chia thành component và build bằng CMake. Bảng partition chia bộ nhớ flash thành nhiều vùng, nhờ vậy cập nhật từ xa bị lỗi vẫn quay về bản cũ được.",
    "Bật rollback khi làm OTA. Trước khi bán thì bật secure boot và mã hóa flash, và thử trên vài board trước vì có bước không hoàn lại được.",
    "Projects are split into components and built with CMake. A partition table divides the flash, so a failed remote update can fall back to the old version.",
    "Turn on rollback for OTA updates. Enable secure boot and flash encryption before selling, and try them on spare boards first because some steps can't be undone."),
  micropython: D("Nạp firmware MicroPython vào chip một lần, sau đó chỉ chép file .py sang. Chip chạy `boot.py` rồi `main.py` mỗi lần bật.",
    "Dùng Thonny hoặc mpremote để chép file. Việc nặng thì viết bằng C rồi gọi từ Python.",
    "Flash the MicroPython firmware once, then just copy .py files across. The chip runs `boot.py` and then `main.py` at every start.",
    "Use Thonny or mpremote to copy files. Write heavy parts in C and call them from Python."),
  platformio: D("PlatformIO tự tải đúng trình biên dịch cho từng loại chip, bạn không phải cài riêng. Thư viện nằm trong thư mục của dự án nên hai dự án không đụng nhau.",
    "Ghi rõ phiên bản thư viện trong platformio.ini. Nếu cần bản Arduino mới nhất cho ESP32, kiểm tra xem nền tảng espressif32 đã theo kịp chưa.",
    "PlatformIO downloads the right compiler for each chip, so you install nothing separately. Libraries live inside the project, so two projects never clash.",
    "Pin library versions in platformio.ini. If you need the newest Arduino core for ESP32, check whether the espressif32 platform has caught up."),
  freertos: D("Mỗi task có độ ưu tiên và stack riêng. Bộ lập lịch luôn cho task ưu tiên cao nhất đang sẵn sàng chạy, task nào gọi `vTaskDelay` thì nhường chỗ.",
    "Truyền dữ liệu giữa các task bằng queue thay cho biến chung. Kiểm tra stack còn lại bằng `uxTaskGetStackHighWaterMark`, vì tràn stack gây lỗi rất lạ.",
    "Every task has a priority and its own stack. The scheduler always runs the highest-priority task that is ready, and a task calling `vTaskDelay` steps aside.",
    "Pass data between tasks with queues, not shared variables. Check spare stack with `uxTaskGetStackHighWaterMark`, because overflows cause very strange bugs."),
  zephyr: D("Devicetree mô tả phần cứng trong một file riêng, Kconfig chọn tính năng nào được đưa vào. Code chỉ gọi tên như `led0` nên không phụ thuộc board.",
    "Bắt đầu từ bản LTS nếu làm sản phẩm. Chạy thử không cần board bằng `native_sim`.",
    "Devicetree describes the hardware in its own file, and Kconfig chooses which features go in. Code refers to names such as `led0`, so it doesn't depend on the board.",
    "Start from the LTS release for products. Use `native_sim` to run without a board."),
  ros: D("Mỗi chương trình là một node. Node này đăng tin lên topic, node nào quan tâm thì nghe, nên thay một phần mà không đụng phần khác.",
    "Chọn bản LTS: Lyrical (hỗ trợ tới 5/2031) hoặc Jazzy (tới 5/2029). Gặp bài viết cho ROS 1 thì lệnh đã khác, vì ROS 1 dừng hỗ trợ từ tháng 5/2025.",
    "Each program is a node. One node publishes messages on a topic and any interested node listens, so you can replace one part without touching the rest.",
    "Choose an LTS release: Lyrical (supported to May 2031) or Jazzy (to May 2029). Articles about ROS 1 use different commands, because support for ROS 1 ended in May 2025."),
  gazebo: D("Thế giới mô tả bằng file SDF: vật thể, khối lượng, ma sát, cảm biến. Engine vật lý tính từng bước thời gian nhỏ.",
    "Chọn bản LTS khớp với bản ROS 2. Gặp lệnh `gazebo` hay `ign` là bài viết cũ, bản hiện tại dùng `gz`.",
    "Worlds are described in SDF files: objects, mass, friction, sensors. A physics engine advances in small time steps.",
    "Choose the LTS release that matches your ROS 2 version. Commands starting with `gazebo` or `ign` come from old articles; the current one is `gz`."),
  "home-assistant": D("Mỗi thiết bị thành các entity có trạng thái. Automation gồm ba phần: khi nào, với điều kiện gì, làm gì.",
    "Cài bản Home Assistant OS trên máy riêng để dễ sao lưu và cập nhật. Muốn vào từ xa thì dùng VPN như Tailscale thay vì mở cổng ra Internet.",
    "Each device becomes entities with a state. An automation has three parts: when, under what conditions, and what to do.",
    "Install Home Assistant OS on its own machine for easy backups and updates. For remote access, use a VPN such as Tailscale instead of opening a port to the Internet."),
  esphome: D("ESPHome đổi YAML thành C++, biên dịch rồi nạp. Lần đầu nạp qua USB, sau đó qua Wi-Fi.",
    "Để mật khẩu trong `secrets.yaml`. Đặt khóa mã hóa cho API và mật khẩu cho OTA để người cùng mạng không nạp đè được.",
    "ESPHome turns YAML into C++, compiles and flashes it. The first time uses USB; after that it goes over Wi-Fi.",
    "Keep passwords in `secrets.yaml`. Set an encryption key for the API and a password for OTA so nobody on your network can overwrite the device."),
  "node-red": D("Mỗi luồng là một chuỗi node chuyền nhau một object tên `msg`. Nội dung chính nằm ở `msg.payload`.",
    "Đặt mật khẩu cho trang soạn thảo trước khi cho máy khác truy cập, vì ai vào được là chạy được code trên máy bạn.",
    "A flow is a chain of nodes passing along an object called `msg`. The main content is in `msg.payload`.",
    "Put a password on the editor before letting other machines reach it, because anyone who gets in can run code on your computer."),
  kicad: D("Mỗi linh kiện có ký hiệu trong sơ đồ và footprint là hình chân hàn trên mạch. ERC kiểm tra sơ đồ, DRC kiểm tra khoảng cách đường mạch.",
    "Nhập luật của xưởng vào DRC trước khi đi dây. In mạch ra giấy tỉ lệ 1:1 rồi đặt thử linh kiện lên trước khi đặt làm.",
    "Each part has a symbol in the schematic and a footprint, the shape of its pads on the board. ERC checks the schematic and DRC checks trace spacing.",
    "Enter your factory's rules into DRC before routing. Print the board at 1:1 and lay the real parts on it before ordering."),
  sse: D("Server trả về kiểu `text/event-stream` và không đóng kết nối. Mỗi tin là vài dòng chữ bắt đầu bằng data:, kết thúc bằng một dòng trống. Khi nối lại, trình duyệt gửi kèm id của tin cuối để server gửi tiếp phần còn thiếu.",
    "Tắt bộ đệm của reverse proxy, không thì tin bị gom lại rồi mới gửi một cục. Cứ khoảng 15 giây gửi một dòng chú thích để kết nối không bị ngắt. Nên chạy trên HTTP/2 để khỏi vướng giới hạn 6 kết nối.",
    "The server answers with the type `text/event-stream` and never closes the connection. Each message is a few lines of text starting with data: and ending with a blank line. On reconnect, the browser sends the id of the last message so the server can carry on from there.",
    "Turn off buffering in your reverse proxy, or messages pile up and arrive in one lump. Send a comment line about every 15 seconds to keep the connection alive. Run on HTTP/2 to avoid the 6-connection limit."),
  webhook: D("Bên gửi ký nội dung bằng một khóa bí mật chung rồi để chữ ký trong header. Bạn tính lại chữ ký từ nội dung gốc và so sánh. Không nhận được mã 2xx thì nhiều dịch vụ sẽ gửi lại.",
    "Trả lời thật nhanh rồi xử lý sau bằng queue: GitHub chỉ chờ 10 giây. Lưu mã của từng sự kiện để tin tới hai lần cũng chỉ xử lý một lần. Kiểm tra chữ ký trên nội dung gốc, trước khi parse JSON.",
    "The sender signs the content with a shared secret and puts the signature in a header. You compute it again from the raw content and compare. Many services send again if they get no 2xx code.",
    "Reply fast and do the work later through a queue: GitHub waits only 10 seconds. Store each event's id so a repeated message is handled once. Check the signature on the raw content, before parsing the JSON."),
  jwt: D("Token gồm ba phần nối bằng dấu chấm: header ghi thuật toán, phần nội dung, và chữ ký. Hai phần đầu chỉ là JSON viết bằng Base64url. Sửa một chữ trong nội dung thì chữ ký không còn khớp.",
    "Ghi cứng thuật toán được chấp nhận, đừng tin thuật toán ghi trong token. Cho hạn ngắn, khoảng 15 phút, kèm refresh token thu hồi được. Trong trình duyệt, để token ở cookie `HttpOnly` thay vì localStorage.",
    "A token has three parts joined by dots: a header naming the algorithm, the contents, and the signature. The first two are just JSON in Base64url. Change one letter of the contents and the signature no longer matches.",
    "Fix the list of accepted algorithms; never trust the one written in the token. Keep lifetimes short, around 15 minutes, with a refresh token you can cancel. In browsers, store tokens in an `HttpOnly` cookie, not localStorage."),
  webgpu: D("Trình duyệt dịch lệnh sang Vulkan, Metal hoặc Direct3D 12 tùy máy. Bạn chuẩn bị sẵn pipeline và buffer, gom lệnh thành một gói rồi gửi cho GPU. Shader viết bằng ngôn ngữ WGSL.",
    "Luôn kiểm tra `navigator.gpu` và chuẩn bị cách thay thế. Chrome và Edge có từ bản 113, Safari từ bản 26, Firefox trên Windows từ bản 141. Trên Android và Linux còn tùy loại GPU.",
    "The browser translates your commands to Vulkan, Metal or Direct3D 12, depending on the machine. You prepare pipelines and buffers, pack commands together and submit them to the GPU. Shaders are written in WGSL.",
    "Always check `navigator.gpu` and have a fallback. Chrome and Edge have it from version 113, Safari from 26, and Firefox on Windows from 141. On Android and Linux it depends on the GPU."),
  nod: D("Một server Node.js giữ cuộc trò chuyện, bộ nhớ, lịch chạy và mật khẩu. Lệnh và trình duyệt chạy trong các container Docker riêng, không thấy API key của bạn. Trước mỗi hành động có thể gửi đi hay thay đổi thứ gì, server nhờ một model kiểm tra xem bạn có yêu cầu việc đó không.",
    "Bước kiểm tra cũng là AI nên vẫn có thể sai. Theo n8n, trong 240 tình huống thử, Claude Haiku 5.5 để lọt 8 việc không an toàn, còn GPT-6.1 Sol và Claude Opus 5.5 không sai lần nào, nên chọn model mạnh. File và mật khẩu nằm trên máy bạn, nhưng nội dung cần cho công việc vẫn gửi tới hãng model. Nod mặc định gửi dữ liệu sử dụng cơ bản về n8n, tắt được trong Settings, mục Privacy & data.",
    "A Node.js server holds the conversation, memory, schedules and passwords. Commands and the browser run in separate Docker containers that never see your API keys. Before any action that could send or change something, the server has a model check whether you asked for it.",
    "That check is an AI too, so it can be wrong. In 240 test decisions by n8n, Claude Haiku 5.5 let 8 unsafe actions through while GPT-6.1 Sol and Claude Opus 5.5 got every one right, so pick a strong model. Files and passwords stay on your machine, but whatever a task needs still goes to the model provider. Nod sends basic usage data to n8n by default; turn it off in Settings under Privacy & data."),
  "gemini-agent": D("Khi bạn giao việc nhiều bước, Gemini tách ra làm ngầm và báo tiến độ trong mục Activity. Việc trên web có thể chạy trong một trình duyệt ở máy ảo trên Google Cloud, bạn bấm View live để xem hoặc giành lại quyền điều khiển. Model cố định là Gemini 4 Hydrogen, tự chỉnh độ sâu suy nghĩ theo câu hỏi.",
    "Cần đủ 18 tuổi, dùng tài khoản Google cá nhân, bật History và nối Google Workspace. Đợt đầu chỉ có Mỹ, Canada, Úc, Hàn Quốc, Google hẹn mở thêm nước đầu năm 2027. Khi nó hỏi quyền, chọn Allow once cho việc lạ, vì Always allow áp dụng cho cả các cuộc chat giao việc khác. Hạn mức tính chung với Tasks in Gemini, tối đa 15 việc chạy cùng lúc.",
    "Give it a task with several steps and Gemini works on it in the background, showing progress under Activity. Web tasks can run in a browser on a virtual machine in Google Cloud; choose View live to watch or take back control. The model is always Gemini 4 Hydrogen, which adjusts how deeply it thinks to the request.",
    "You must be 18 or over, use a personal Google Account, turn on History and connect Google Workspace. It opened in the US, Canada, Australia and South Korea, and Google plans more countries in early 2027. When it asks for permission, pick Allow once for anything unfamiliar, because Always allow also covers your other task chats. Limits are shared with Tasks in Gemini, with at most 15 tasks running at once."),
  openmausbot: D("App gửi lệnh tới một server nhỏ chỉ mở trong máy bạn. Server này chạy `claude` hoặc `codex` có sẵn cho từng bot rồi gom kết quả về khung chat. Trò chuyện và khóa nằm trong thư mục `~/.openmausbot`, nhưng nội dung công việc vẫn gửi tới hãng model.",
    "Việc đầu tiên nên làm là đổi mức duyệt của bot từ Full access sang Ask, vì ở mức toàn quyền nó chạy lệnh mà không hỏi. App Gmail, Slack nối qua Composio, còn máy tính cloud thuê của Boat, đều là dịch vụ bên thứ ba có điều khoản riêng. App mặc định gửi số liệu sử dụng ẩn danh, tắt trong Settings, mục Privacy.",
    "The app sends commands to a small server open only on your machine. That server runs your installed `claude` or `codex` for each bot and gathers the results into the chat. Conversations and keys stay in `~/.openmausbot`, but task content still goes to the model provider.",
    "The first thing to do is change the approval level from Full access to Ask, because with full access a bot runs commands without asking. Gmail and Slack connect through Composio, and cloud computers are rented from Boat; both are third parties with their own terms. Anonymous usage data is sent by default; turn it off in Settings under Privacy."),
  almalinux: D("Từ tháng 7/2023 AlmaLinux không còn cố chép y từng gói của RHEL mà giữ tương thích nhị phân (ABI): phần mềm chạy được trên RHEL thì chạy được trên Alma, còn một số bản vá có thể ra khác.",
    "Cài và cập nhật bằng `dnf`, gói dạng `rpm`, SELinux bật sẵn. Khi tra tài liệu, hướng dẫn viết cho RHEL cùng số phiên bản thường dùng được.",
    "Since July 2023 AlmaLinux no longer tries to copy RHEL package for package. It keeps binary (ABI) compatibility: software that runs on RHEL runs on Alma, while some fixes may differ.",
    "You install and update with `dnf`, packages are `rpm`, and SELinux is on by default. Guides written for the same RHEL version usually apply."),
  rocky: D("Rocky và AlmaLinux ra đời cùng lý do và dùng giống nhau hằng ngày. Khác ở người đứng sau và cách bám RHEL: Rocky nhắm sát từng lỗi, Alma nhắm tương thích nhị phân.",
    "Vòng đời công bố: Rocky 8 tới 5/2029, Rocky 9 tới 5/2032, Rocky 10 tới 5/2035. Chọn bản mới nhất mà phần mềm của bạn chạy được, vì muốn lên bản lớn sau này phải cài lại.",
    "Rocky and AlmaLinux exist for the same reason and feel the same day to day. They differ in who runs them and how they follow RHEL: Rocky aims to match it bug for bug, Alma aims for binary compatibility.",
    "Published end of life: Rocky 8 in May 2029, Rocky 9 in May 2032, Rocky 10 in May 2035. Pick the newest release your software supports, because moving to a later major release means reinstalling."),
  cloudlinux: D("Bạn ít khi tự cài CloudLinux. Bạn gặp nó khi thuê shared hosting: trang bị chậm hay báo lỗi 508 thường là do chạm giới hạn LVE của gói đang thuê.",
    "Với CloudLinux OS 10, việc chuyển đổi chỉ chồng thêm thành phần của CloudLinux lên AlmaLinux chứ không thay hệ điều hành bên dưới.",
    "You rarely install CloudLinux yourself. You meet it when renting shared hosting: a slow site or a 508 error is often the LVE limit of your plan.",
    "With CloudLinux OS 10, conversion adds the CloudLinux parts on top of AlmaLinux instead of replacing the system underneath."),
  opensuse: D("Điểm đáng giá là Btrfs kèm snapper: hệ thống chụp lại trạng thái trước mỗi lần cài, hỏng thì khởi động vào bản chụp cũ rồi `snapper rollback`.",
    "Leap 16 thay đổi nhiều: trình cài Agama, quản trị qua Cockpit, SELinux thay AppArmor làm mặc định. Hướng dẫn cũ nhắc YaST không còn đúng với Leap.",
    "Its standout feature is Btrfs with snapper: the system is snapshotted around each install, and if something breaks you boot an older snapshot and run `snapper rollback`.",
    "Leap 16 changed a lot: the Agama installer, administration through Cockpit, and SELinux instead of AppArmor by default. Older guides that mention YaST no longer fit Leap."),
  "claude-console": D("Key chỉ hiện một lần lúc tạo. Cất vào biến môi trường hay kho bí mật của nơi chạy app, đừng commit vào git, và mỗi môi trường một key để thu hồi được riêng.",
    "Workspace là cách tách tiền và quyền: ví dụ một cái cho thử nghiệm với trần thấp, một cái cho app thật. Đăng nhập Claude Code bằng tài khoản Console sẽ tự tạo một workspace Claude Code.",
    "A key is shown only once. Keep it in an environment variable or the secret store of your host, never commit it, and use one key per environment so you can revoke them separately.",
    "Workspaces separate money and rights: one for experiments with a low cap, one for the live app. Signing in to Claude Code with a Console account creates a Claude Code workspace automatically."),
  turbopack: D("Turbopack chia việc build thành nhiều hàm nhỏ và nhớ kết quả từng hàm. Sửa một file thì chỉ các hàm liên quan chạy lại. Lúc dev, nó chỉ gộp phần mà trang đang mở cần tới.",
    "Turbopack không kiểm tra kiểu TypeScript. Cấu hình nằm ở khóa `turbopack` trong next.config. Thư viện nào cần plugin webpack thì tìm bản thay thế trước, chưa có thì tạm chạy với `--webpack`.",
    "Turbopack splits a build into many small functions and remembers each result. Editing a file reruns only the functions involved. In dev it bundles only what the open page needs.",
    "Turbopack does not check TypeScript types. Settings live under the `turbopack` key in next.config. If a library needs a webpack plugin, look for an alternative first, and use `--webpack` until there is one."),
  rspack: D("Rspack đi theo mô hình của webpack: dựng dependency graph từ entry, loader xử lý từng file, plugin móc vào vòng đời. Phần nặng chạy bằng Rust trên nhiều nhân CPU, còn loader viết bằng JavaScript vẫn chạy trong Node.js.",
    "Thay babel-loader bằng `builtin:swc-loader` thì mới nhanh rõ, vì loader JavaScript thường là chỗ chậm nhất. Rspack không kiểm tra kiểu, nên chạy `tsc --noEmit` riêng trong CI.",
    "Rspack follows the webpack model: a dependency graph from entries, loaders for each file, plugins on the lifecycle. The heavy parts run in Rust across CPU cores, while JavaScript loaders still run in Node.js.",
    "Swap babel-loader for `builtin:swc-loader` to see the real gain, since JavaScript loaders are often the slowest part. Rspack does not check types, so run `tsc --noEmit` separately in CI."),
  esbuild: D("esbuild biên dịch sẵn thành chương trình native, đọc và xử lý file song song trên mọi nhân CPU, và duyệt cây cú pháp rất ít lần. Nhờ vậy nó nhanh mà không cần lưu cache.",
    "esbuild chỉ xóa kiểu TypeScript chứ không kiểm tra, nên chạy `tsc --noEmit` riêng. Cài đúng một phiên bản bằng `--save-exact`, vì trước bản 1.0 mỗi bản minor có thể đổi cách chạy.",
    "esbuild ships as a native program, reads and processes files in parallel on every CPU core, and walks the syntax tree only a few times. That makes it fast without a cache.",
    "esbuild strips TypeScript types without checking them, so run `tsc --noEmit` separately. Pin one version with `--save-exact`, because before 1.0 a minor release can change behaviour."),
  powerbi: D("Mỗi báo cáo đứng trên một semantic model: các bảng, quan hệ giữa chúng và các measure viết bằng DAX. Chế độ Import chép dữ liệu vào bộ nhớ nên nhanh, nhưng chỉ mới tới lần làm mới gần nhất. DirectQuery để dữ liệu ở nguồn và hỏi lại mỗi khi vẽ biểu đồ.",
    "Chia dữ liệu thành bảng số liệu (fact) và bảng mô tả (dimension) trước khi dựng biểu đồ, DAX sẽ ngắn hơn nhiều. Làm nhóm thì lưu dạng dự án PBIP: báo cáo thành file chữ, đưa lên Git và xem diff được.",
    "Each report sits on a semantic model: tables, the relationships between them and measures written in DAX. Import copies data into memory, which is fast but only as fresh as the last refresh. DirectQuery leaves data at the source and asks again for each chart.",
    "Split data into fact and dimension tables before drawing charts and your DAX gets much shorter. In a team, save as a PBIP project: reports become text files you can keep in Git and diff."),
  tableau: D("Trường dữ liệu chia làm dimension (để phân nhóm) và measure (để tính). Đặt dimension nào vào khung thì số liệu gộp theo đó. Biểu thức LOD cho phép tính ở mức gộp khác với biểu đồ đang hiện.",
    "Extract là bản chụp dữ liệu lưu riêng nên chạy nhanh và dùng được khi không có mạng, nhưng phải làm mới. Đừng đưa dữ liệu công ty hay thông tin cá nhân lên Tableau Public.",
    "Fields are either dimensions, which group, or measures, which calculate. Whatever dimension you place sets the grouping. LOD expressions calculate at a different level from the chart on screen.",
    "An extract is a saved snapshot, so it is fast and works offline, but it must be refreshed. Never put company or personal data on Tableau Public."),
  metabase: D("Metabase không chép dữ liệu của bạn. Mỗi lựa chọn trên màn hình được dịch thành câu truy vấn gửi tới database. Câu hỏi, dashboard và tài khoản lưu ở một database riêng của Metabase.",
    "Database riêng đó mặc định là H2, docs khuyên không dùng cho production: hãy trỏ sang PostgreSQL hoặc MySQL ngay từ đầu. Cho Metabase nối bằng tài khoản chỉ đọc, và nối vào bản replica khi dữ liệu lớn.",
    "Metabase does not copy your data. Each choice on screen becomes a query sent to your database. Questions, dashboards and accounts live in a separate database of its own.",
    "That separate database defaults to H2, which the docs say to avoid in production: point it to PostgreSQL or MySQL from day one. Connect Metabase with a read-only account, and to a replica when data is large."),
  superset: D("Apache Superset gửi truy vấn thẳng tới database rồi vẽ kết quả. Mỗi biểu đồ đứng trên một dataset: một bảng có thật, hoặc một câu SQL đã lưu. Tốc độ vì thế phụ thuộc vào database phía sau.",
    "Bản Docker Compose chỉ để thử, docs ghi rõ là chưa sẵn sàng cho production. Trước khi mở cho người khác: đổi SECRET_KEY, đổi mật khẩu admin mặc định và nối database bằng tài khoản chỉ đọc.",
    "Apache Superset sends queries straight to the database and draws the result. Each chart sits on a dataset: a real table or a saved SQL query. Speed therefore depends on the database behind it.",
    "The Docker Compose setup is for trying it out, and the docs say it is not production-ready. Before letting others in, change SECRET_KEY and the default admin password, and connect with a read-only account."),
  excel: D("Excel nhớ ô nào phụ thuộc ô nào, nên đổi một số là các công thức liên quan tính lại. Công thức mảng động như `FILTER` trả về nhiều ô và tự tràn xuống dưới.",
    "Giữ dữ liệu gốc ở một sheet riêng, mỗi dòng một bản ghi, một hàng tiêu đề, không gộp ô. Mã có số 0 ở đầu và ngày tháng trong file CSV hay bị Excel tự đổi, nên nhập qua Power Query và chọn kiểu cột.",
    "Excel tracks which cells depend on which, so changing one number recalculates the formulas that use it. Dynamic array formulas such as `FILTER` return many cells and spill downwards.",
    "Keep raw data on its own sheet: one record per row, one header row, no merged cells. Codes with leading zeros and dates in CSV files are often changed by Excel, so import through Power Query and set column types."),
  neo4j: D("Mỗi node trỏ thẳng tới các relationship của nó, nên thời gian đi một bước phụ thuộc số quan hệ của node đó chứ không phụ thuộc kích thước cả graph. Index chỉ dùng để tìm node xuất phát.",
    "Tạo constraint unique trước khi nạp dữ liệu, thiếu nó thì `MERGE` chậm và dễ sinh node trùng. Đặt giới hạn số bước khi duyệt đường dài. Tránh node có hàng triệu quan hệ. Luôn truyền tham số, đừng ghép chuỗi Cypher.",
    "Each node points straight at its relationships, so one step costs as much as that node has relationships, not the size of the graph. Indexes are only used to find the starting nodes.",
    "Create unique constraints before loading data; without them `MERGE` is slow and can create duplicates. Limit the number of steps on long paths. Avoid nodes with millions of relationships. Always pass parameters rather than joining Cypher strings."),
  clickhouse: D("Mỗi lần insert tạo một part đã sắp theo `ORDER BY`, các part được gộp dần ở nền. Index thưa chỉ ghi một mốc cho mỗi 8192 dòng, nên bỏ qua được phần lớn dữ liệu khi lọc theo cột đứng đầu khóa sắp xếp.",
    "Chọn `ORDER BY` theo cột hay lọc nhất. Insert theo lô vài nghìn dòng trở lên hoặc bật async insert. Đừng chia partition quá nhỏ, theo tháng thường là đủ. Giữ dữ liệu gốc ở PostgreSQL.",
    "Each insert writes a part sorted by `ORDER BY`, and parts are merged in the background. A sparse index keeps one mark per 8192 rows, so filters on the leading sort columns skip most of the data.",
    "Choose `ORDER BY` from the columns you filter on most. Insert in batches of thousands of rows or turn on async inserts. Don't partition too finely; by month is usually enough. Keep the source data in PostgreSQL."),
  mariadb: D("Dữ liệu nằm trong B+tree của InnoDB, sắp theo primary key. Galera Cluster đồng bộ write set giữa các node khi commit, nên node nào cũng ghi được nhưng có thể gặp xung đột.",
    "Dùng `utf8mb4` cho mọi bảng. Backup bằng `mariadb-backup` hoặc `mariadb-dump` và thử restore. Dùng đúng driver và phiên bản mà ứng dụng hỗ trợ, đừng mặc định là giống MySQL.",
    "Data lives in InnoDB B+trees ordered by primary key. Galera Cluster replicates write sets between nodes at commit, so any node can write, though conflicts are possible.",
    "Use `utf8mb4` for every table. Back up with `mariadb-backup` or `mariadb-dump` and test restores. Use the driver and version your application supports rather than assuming it matches MySQL."),
  shadcn: D("Lệnh `add` đọc cấu hình trong `components.json`, tải component từ registry, cài các package cần thiết rồi ghi file vào thư mục của bạn. Từ đó file thuộc về dự án, không còn liên kết với bản gốc.",
    "Commit trước khi chạy `add` để xem được diff. Đổi màu, bo góc ở CSS variable thay vì sửa từng component. Chỉ thêm component đang dùng.",
    "The `add` command reads `components.json`, downloads the component from a registry, installs the packages it needs and writes files into your folders. From then on the files are yours, with no link to the original.",
    "Commit before running `add` so you can see the diff. Change colours and corners through CSS variables rather than in each component. Add only the components you use."),
  expo: D("Metro đóng gói JavaScript, còn phần native nằm trong Expo Go hoặc development build. `prebuild` sinh thư mục `android` và `ios` từ `app.json`, nên không cần giữ hai thư mục đó trong repo.",
    "Cài package bằng `npx expo install` để lấy đúng phiên bản hợp với SDK. Dùng thư viện native ngoài Expo Go thì tạo development build. EAS Update chỉ đổi được JavaScript và asset, đổi phần native vẫn phải build lại.",
    "Metro bundles the JavaScript, while the native part lives in Expo Go or a development build. `prebuild` generates the `android` and `ios` folders from `app.json`, so you don't have to keep them in the repo.",
    "Install packages with `npx expo install` to get versions that match the SDK. Create a development build when you need native libraries that Expo Go lacks. EAS Update only changes JavaScript and assets; native changes need a new build."),
  aistudio: D("Playground gửi prompt cùng system instruction và tham số tới Gemini API, đúng như app của bạn sẽ làm, nên kết quả thử sát với thực tế. API key gắn với một project Google Cloud, nơi tính hạn mức và chi phí.",
    "Để key trong biến môi trường `GEMINI_API_KEY` ở server, đừng đưa vào code chạy trên trình duyệt hay lên Git. Mức miễn phí thì đừng dán dữ liệu cá nhân, dữ liệu công ty. Đặt giới hạn chi tiêu trước khi mở cho người dùng.",
    "The playground sends your prompt, system instruction and settings to the Gemini API just as your app would, so results are close to the real thing. An API key belongs to a Google Cloud project, where limits and costs are counted.",
    "Keep the key in a `GEMINI_API_KEY` environment variable on the server, never in browser code or Git. On the free tier, don't paste personal or company data. Set a spending limit before opening your app to users."),
  llamaindex: D("Tài liệu được cắt thành node, mỗi node đổi thành vector embedding và lưu vào index. Khi hỏi, câu hỏi cũng đổi thành vector, thư viện lấy vài node gần nhất, ghép vào prompt rồi gọi LLM. Mặc định index nằm trong RAM.",
    "Lưu index xuống đĩa hoặc vector store để khỏi tạo lại, vì mỗi lần tạo embedding đều tốn tiền. Kiểm tra các đoạn tìm được trước khi trách model trả lời sai. Tài liệu mật thì chạy LLM và embedding tại máy.",
    "Documents are split into nodes, each turned into an embedding vector and stored in an index. A question becomes a vector too, the library fetches the closest nodes, adds them to the prompt and calls the LLM. By default the index lives in memory.",
    "Save the index to disk or a vector store so you don't rebuild it, since every embedding run costs money. Check the retrieved passages before blaming the model for a wrong answer. For confidential documents, run the LLM and embeddings locally."),
  "ai-sdk": D("Mỗi hãng có một gói riêng như @ai-sdk/anthropic, đổi lời gọi chung thành đúng API của hãng đó. Khi có tool, thư viện tự lặp: chạy tool, gửi kết quả lại cho model, tới khi trả lời xong hoặc chạm giới hạn số bước.",
    "Gọi model ở server, đừng để API key lọt ra trình duyệt. Đặt stopWhen để giới hạn số bước. Tool ghi, xóa hay tốn tiền thì bật toolApproval. Nâng bản lớn thì đọc hướng dẫn chuyển đổi trước.",
    "Each vendor has its own package, such as @ai-sdk/anthropic, which turns the shared call into that vendor's API. With tools, the library loops: run the tool, send the result back to the model, and repeat until it answers or reaches the step limit.",
    "Call models from the server so API keys never reach the browser. Set stopWhen to limit the steps. Turn on toolApproval for tools that write, delete or spend money. Read the migration guide before a major upgrade."),
  langchain: D("Agent là một vòng lặp: gửi hội thoại cho model, model yêu cầu gọi tool, thư viện chạy tool rồi gửi kết quả lại, tới khi model trả lời xong. Schema của tool lấy từ type hint và docstring của hàm.",
    "Bắt đầu bằng SDK của hãng, thấy lặp lại nhiều mới thêm framework. Giới hạn số vòng lặp. Coi nội dung tài liệu và kết quả tool là không đáng tin. Tool ghi hoặc xóa dữ liệu cần người duyệt. Ghi lại từng bước để debug.",
    "An agent is a loop: send the conversation to the model, the model asks for a tool, the library runs it and sends the result back, until the model finishes. Tool schemas come from the function's type hints and docstring.",
    "Start with the provider's SDK and add a framework once you keep repeating yourself. Limit the number of loops. Treat documents and tool results as untrusted. Tools that write or delete data need human approval. Record every step so you can debug."),
  onnx: D("File chứa graph các operator kèm trọng số, theo một phiên bản opset. ONNX Runtime tối ưu graph rồi giao từng phần cho execution provider như CUDA, DirectML, CoreML; phần không hỗ trợ sẽ chạy bằng CPU.",
    "So kết quả với model gốc trên cùng đầu vào sau khi xuất. Khai báo chiều thay đổi được như batch. Đóng gói cả bước tiền xử lý, sai lệch hay nằm ở đó. Mở file bằng Netron để xem tên và shape của đầu vào.",
    "The file holds a graph of operators with weights, tied to an opset version. ONNX Runtime optimises the graph and hands parts to execution providers such as CUDA, DirectML or CoreML; anything unsupported runs on the CPU.",
    "Compare results with the original model on the same input after exporting. Declare dimensions that vary, such as batch. Ship the preprocessing too, since mismatches usually hide there. Open the file in Netron to see input names and shapes."),
  pytest: D("pytest tìm file `test_*.py`, viết lại câu `assert` lúc import để lấy được giá trị trung gian. Fixture được truyền vào theo tên tham số, phần sau `yield` chạy khi test xong.",
    "Để fixture dùng chung trong `conftest.py`. Test không được phụ thuộc thứ tự chạy. Dùng `tmp_path` và `monkeypatch` thay vì đụng file, biến môi trường thật. Chạy trong CI với `-q`.",
    "pytest finds `test_*.py` files and rewrites `assert` at import so it can show intermediate values. Fixtures are passed in by parameter name, and code after `yield` runs when the test ends.",
    "Keep shared fixtures in `conftest.py`. Tests must not depend on their order. Use `tmp_path` and `monkeypatch` rather than touching real files or environment variables. Run it in CI with `-q`."),
  eslint: D("ESLint đọc code thành cây cú pháp (AST), mỗi rule đăng ký loại node nó quan tâm rồi báo lỗi. Cấu hình là một mảng, mục sau ghi đè mục trước. Rule dựa trên kiểu của TypeScript phải chạy type checker nên chậm hơn.",
    "Bắt đầu từ bộ `recommended`, chỉ thêm rule khi có lý do. Chạy trong CI và trong editor. Để Prettier lo định dạng. Khi tắt rule ở một dòng thì ghi lý do.",
    "ESLint parses code into a syntax tree (AST); each rule subscribes to the node types it cares about and reports problems. The config is an array where later entries override earlier ones. Rules that use TypeScript types run the type checker, so they're slower.",
    "Start from the `recommended` set and add rules only for a reason. Run it in CI and in the editor. Leave formatting to Prettier. When you disable a rule on a line, say why."),
  prettier: D("Prettier đọc code thành AST, bỏ gần hết cách trình bày cũ rồi in lại sao cho mỗi dòng vừa `printWidth`. Nó chỉ đổi cách trình bày, không đổi ý nghĩa của code.",
    "Ghim đúng phiên bản vì bản mới có thể trình bày khác. Định dạng cả repo trong một commit riêng rồi ghi mã commit đó vào `.git-blame-ignore-revs`. Chạy `--check` trong CI.",
    "Prettier parses code into an AST, drops almost all the original layout and prints it again so lines fit `printWidth`. It changes how code looks, not what it means.",
    "Pin the exact version, since new ones may format differently. Format the whole repo in a commit of its own and list that commit in `.git-blame-ignore-revs`. Run `--check` in CI."),
  helm: D("Helm trộn template với values để ra YAML rồi gửi cho API server. Trạng thái mỗi release lưu trong Secret của namespace. Khi upgrade, nó so bản cũ, bản mới và trạng thái thật trong cluster.",
    "Ghim phiên bản chart. Xem kết quả bằng `helm template` hoặc `--dry-run` trước khi áp dụng. Chỉ ghi vào values những gì khác mặc định. Không để mật khẩu trong `values.yaml`. CRD không được tự nâng cấp.",
    "Helm mixes templates with values to produce YAML and sends it to the API server. Each release's state is kept in a Secret in its namespace. On upgrade it compares the old version, the new one and the live cluster.",
    "Pin chart versions. Preview with `helm template` or `--dry-run` before applying. Put only what differs from the defaults in values. Keep passwords out of `values.yaml`. CRDs aren't upgraded for you."),
  opentelemetry: D("Mỗi việc là một span có thời điểm bắt đầu và kết thúc, các span cùng trace id ghép thành cây. Trace id truyền giữa các service qua header `traceparent`. SDK gom span thành lô rồi gửi bằng OTLP.",
    "Bắt đầu bằng auto-instrumentation, sau đó mới thêm span cho đoạn quan trọng. Đặt `service.name`. Dùng sampling khi lưu lượng lớn. Không đưa mật khẩu, dữ liệu cá nhân vào attribute.",
    "Each piece of work is a span with a start and an end, and spans with the same trace id form a tree. The trace id travels between services in the `traceparent` header. The SDK batches spans and sends them over OTLP.",
    "Start with auto-instrumentation, then add spans around the parts that matter. Set `service.name`. Use sampling under heavy traffic. Never put passwords or personal data in attributes."),
  solidity: D("Contract có storage bền vững theo slot 32 byte, đọc ghi storage là phần tốn gas nhất. Giao dịch lỗi sẽ revert toàn bộ thay đổi. ABI mô tả cách client mã hóa lời gọi hàm.",
    "Theo mẫu checks-effects-interactions để tránh reentrancy. Chạy fuzz test, thử trên testnet và audit độc lập trước khi giữ tài sản thật.",
    "A contract has persistent storage in 32-byte slots, and storage access is the main gas cost. A failing transaction reverts every change. The ABI defines how clients encode calls.",
    "Follow checks-effects-interactions to avoid reentrancy. Fuzz test, try a testnet and get an independent audit before holding real assets."),
  yarn: D("Yarn lưu package dạng zip trong cache, .pnp.cjs ánh xạ từng package tới đúng dependency được khai báo. Node.js nạp file này để resolve thay vì duyệt thư mục.",
    "Cố định phiên bản qua trường packageManager và Corepack. Gặp tool không hiểu PnP thì đặt nodeLinker: node-modules.",
    "Yarn keeps packages as zips in a cache, and .pnp.cjs maps each package to its declared dependencies. Node.js loads that file to resolve modules instead of walking folders.",
    "Pin the version through the packageManager field and Corepack. If a tool doesn't understand PnP, set nodeLinker: node-modules."),
  vscodium: D("Dự án chạy script CI lấy mã nguồn từng bản VS Code, vá product.json và build cho mọi nền tảng. Phần editor giữ nguyên nên setting và phím tắt tương thích.",
    "Thư mục cấu hình tách riêng khỏi VS Code, nên phải tự chép setting sang. Extension bên thứ ba vẫn có thể gửi telemetry riêng.",
    "CI scripts fetch each VS Code release, patch product.json and build for every platform. The editor itself is unchanged, so settings and shortcuts are compatible.",
    "Its config folder is separate from VS Code's, so copy settings over yourself. Third-party extensions may still send their own telemetry."),
  vim: D("Normal mode nhận lệnh, Insert mode gõ chữ, Visual mode chọn vùng. Lệnh ghép được: d2w xóa hai từ, ci\" đổi nội dung trong nháy. Register và macro ghi lại thao tác để lặp.",
    "Học qua vimtutor. Thoát không lưu bằng :q!, lưu và thoát bằng :wq. Bật undofile để giữ lịch sử undo sau khi đóng file.",
    "Normal mode takes commands, Insert mode types text and Visual mode selects. Commands compose: d2w deletes two words, ci\" changes text inside quotes. Registers and macros record actions to repeat.",
    "Learn with vimtutor. Quit without saving using :q!, save and quit using :wq. Enable undofile to keep undo history after closing a file."),
  emacs: D("Lõi C chạy trình thông dịch Emacs Lisp, mỗi phím gọi một hàm Lisp. Buffer có major mode theo loại file và nhiều minor mode. Native compilation dịch Lisp ra mã máy.",
    "Chạy emacs --daemon rồi mở bằng emacsclient để khởi động tức thì. Người mới có thể bắt đầu với Doom Emacs, nhưng vẫn nên học phần lõi.",
    "A C core runs the Emacs Lisp interpreter, and every key calls a Lisp function. Buffers have a major mode per file type plus minor modes. Native compilation turns Lisp into machine code.",
    "Run emacs --daemon and open files with emacsclient for instant startup. Newcomers can start with Doom Emacs but should still learn the core."),
  eclipse: D("JDT giữ mô hình Java của cả workspace và biên dịch lại phần đổi mỗi khi lưu. Mỗi tính năng là một bundle OSGi nên cài thêm qua update site.",
    "Lỗi lạ thường do metadata workspace: chạy với -clean hoặc tạo workspace mới. Đừng commit thư mục .metadata.",
    "JDT keeps a Java model of the whole workspace and recompiles changes on every save. Each feature is an OSGi bundle installed from an update site.",
    "Odd errors often come from workspace metadata: start with -clean or create a new workspace. Never commit the .metadata folder."),
  sass: D("Dart Sass parse SCSS, chạy các biểu thức lúc build và phát ra CSS. Biến Sass mất đi sau khi biên dịch, còn CSS custom property tồn tại lúc runtime nên đổi được bằng JavaScript.",
    "Dùng @use thay cho @import vì @import đã deprecated. Tránh lồng selector quá ba cấp để giữ specificity thấp.",
    "Dart Sass parses SCSS, evaluates expressions at build time and emits CSS. Sass variables vanish after compilation, while CSS custom properties exist at runtime and can be changed from JavaScript.",
    "Use @use instead of the deprecated @import. Avoid nesting selectors more than three levels to keep specificity low."),
  bootstrap: D("Class như row và col dựng layout Flexbox theo breakpoint. Phần JavaScript gắn hành vi qua thuộc tính data-bs-*, không cần jQuery từ bản 5.",
    "Build từ Sass và chỉ import phần cần để giảm dung lượng. Đừng trộn JavaScript của Bootstrap với React, dùng react-bootstrap.",
    "Classes such as row and col build Flexbox layouts per breakpoint. JavaScript behaviour attaches through data-bs-* attributes, with no jQuery since version 5.",
    "Build from Sass and import only what you need to cut size. Don't mix Bootstrap's JavaScript with React; use react-bootstrap."),
  mui: D("ThemeProvider đưa token qua React context, component đọc token và sinh CSS bằng Emotion. Prop sx nhận giá trị theo spacing và breakpoint của theme.",
    "Import đúng cách để tree-shake được. Khi dùng SSR phải cấu hình cache của Emotion. Một phần tính năng của MUI X cần license trả phí.",
    "ThemeProvider passes tokens through React context, and components read them to generate CSS with Emotion. The sx prop takes values from the theme's spacing and breakpoints.",
    "Import so tree-shaking works. SSR needs an Emotion cache setup. Some MUI X features need a paid licence."),
  solidjs: D("Compiler biến JSX thành lệnh tạo DOM kèm effect. Khi effect đọc một signal, nó tự đăng ký vào signal đó và chạy lại khi giá trị đổi.",
    "Đọc props trực tiếp qua props.x, không destructure. Dùng component Show và For thay cho toán tử ba ngôi và map để tránh tạo lại DOM.",
    "The compiler turns JSX into DOM creation plus effects. An effect that reads a signal subscribes to it and reruns when the value changes.",
    "Read props as props.x rather than destructuring. Use the Show and For components instead of ternaries and map to avoid recreating DOM."),
  alpinejs: D("Khi khởi động, Alpine quét DOM, tạo object reactive cho mỗi x-data và gắn effect cho từng directive. MutationObserver xử lý node thêm sau.",
    "Tách logic dài sang Alpine.data. Bản chuẩn đánh giá biểu thức động nên cần bản CSP nếu chính sách cấm unsafe-eval.",
    "On startup Alpine walks the DOM, creates a reactive object per x-data and attaches effects per directive. A MutationObserver handles nodes added later.",
    "Move long logic into Alpine.data. The standard build evaluates expressions dynamically, so use the CSP build if your policy forbids unsafe-eval."),
  htmx: D("Sự kiện trên phần tử kích hoạt request AJAX, server trả về một mảnh HTML, htmx chèn vào target theo kiểu swap. Header HX-Request cho server biết để chỉ render mảnh cần thiết.",
    "Vẫn phải escape dữ liệu người dùng ở server vì HTML được chèn thẳng. Gửi kèm CSRF token qua hx-headers.",
    "An event triggers an AJAX request, the server returns an HTML fragment, and htmx inserts it into the target using the swap style. The HX-Request header tells the server to render only the fragment.",
    "Still escape user data on the server, because the HTML is inserted directly. Send the CSRF token through hx-headers."),
  jquery: D("Hàm $() nhận selector và trả về một tập phần tử, các phương thức áp dụng cho cả tập và trả về chính nó để nối chuỗi. Event delegation gắn một listener ở phần tử cha.",
    "Không truyền dữ liệu người dùng vào .html() vì gây XSS, dùng .text(). Khi nâng cấp bản lớn, chạy jQuery Migrate để tìm API đã bỏ.",
    "$() takes a selector and returns a set of elements. Methods apply to the whole set and return it for chaining. Event delegation attaches one listener on a parent.",
    "Never pass user data to .html(), which causes XSS; use .text(). When upgrading majors, run jQuery Migrate to find removed APIs."),
  redux: D("dispatch gửi action qua chuỗi middleware tới reducer, reducer trả về state mới. useSelector chỉ render lại component khi phần state nó chọn đổi theo so sánh tham chiếu.",
    "Dùng Redux Toolkit, Immer bên trong cho phép viết như đang sửa trực tiếp. Chuẩn hóa dữ liệu dạng danh sách bằng createEntityAdapter.",
    "dispatch sends an action through middleware to the reducer, which returns new state. useSelector rerenders a component only when its selected slice changes by reference.",
    "Use Redux Toolkit; Immer inside lets you write as if mutating. Normalise list data with createEntityAdapter."),
  zustand: D("Store nằm ngoài cây component. `set` gộp phần mới vào state rồi báo cho mọi nơi đang đăng ký, mỗi component chạy lại selector và so kết quả bằng `Object.is` để quyết định có render hay không.",
    "Mỗi lần gọi hook chỉ lấy đúng phần cần, cần nhiều trường thì bọc selector bằng `useShallow`. Khi render phía server, tạo store riêng cho từng request để dữ liệu người này không lọt sang người khác.",
    "The store lives outside the component tree. `set` merges the new part into the state and notifies subscribers, and each component reruns its selector and compares results with `Object.is` to decide whether to render.",
    "Read only what you need in each hook call, and wrap selectors in `useShallow` when you need several fields. With server rendering, create one store per request so one user's data can't leak to another."),
  "tanstack-query": D("Component đăng ký theo dõi một query key. Có dữ liệu trong cache thì hiện ngay, nếu đã cũ thì tải lại ngầm rồi cập nhật. Nhiều component cùng key chỉ tạo một request.",
    "Đặt `staleTime` theo độ hay đổi của dữ liệu, vì mặc định là 0. Đưa mọi biến mà hàm tải dùng vào query key. Ghi xong thì gọi `invalidateQueries` cho các key liên quan.",
    "A component subscribes to a query key. Cached data shows at once, and stale data is refetched in the background and then updated. Several components with the same key share one request.",
    "Set `staleTime` to match how often the data changes, since the default is 0. Put every variable the fetch function uses in the query key. After a write, call `invalidateQueries` for the related keys."),
  nuxt: D("Server render trang Vue ra HTML và đính kèm payload, client hydrate mà không gọi lại API. routeRules chọn SSR, SSG hay cache cho từng nhóm route.",
    "Dùng useFetch hoặc useAsyncData để tránh gọi dữ liệu hai lần. Giá trị khác nhau giữa server và client, như ngày giờ, sẽ gây hydration mismatch.",
    "The server renders the Vue page to HTML with a payload, and the client hydrates without calling the API again. routeRules choose SSR, SSG or caching per route group.",
    "Use useFetch or useAsyncData to avoid fetching twice. Values that differ between server and client, such as dates, cause hydration mismatches."),
  remix: D("Khi chuyển trang, router gọi loader của các route thay đổi cùng lúc rồi mới render. Sau mỗi action, các loader đang hiện tự chạy lại nên UI luôn khớp dữ liệu.",
    "Phân biệt ba chế độ declarative, data và framework khi đọc tài liệu. Loader chạy ở server nhưng dữ liệu trả về lộ ra client, nên lọc trước.",
    "On navigation the router calls the changed routes' loaders in parallel and then renders. After each action, visible loaders rerun so the UI matches the data.",
    "Tell the declarative, data and framework modes apart when reading docs. Loaders run on the server, but what they return reaches the client, so filter it first."),
  threejs: D("Renderer duyệt scene graph mỗi frame, tính ma trận, sắp xếp rồi phát draw call xuống GPU. Mesh gồm geometry (đỉnh) và material (shader).",
    "Giảm draw call bằng InstancedMesh, nén model bằng Draco hoặc Meshopt. Phải gọi dispose cho geometry, texture vì GC không giải phóng bộ nhớ GPU.",
    "The renderer walks the scene graph each frame, computes matrices, sorts and issues draw calls to the GPU. A mesh combines geometry (vertices) and a material (shader).",
    "Cut draw calls with InstancedMesh and compress models with Draco or Meshopt. Call dispose on geometries and textures, since GC doesn't free GPU memory."),
  d3: D("Scale ánh xạ miền dữ liệu sang pixel hoặc màu. Data join so dữ liệu với phần tử hiện có rồi chia thành enter, update, exit.",
    "Trong React, để D3 tính toán còn React render SVG, tránh hai bên cùng sửa DOM. Dữ liệu lớn thì vẽ bằng Canvas.",
    "Scales map a data domain to pixels or colours. A data join compares data with existing elements and splits them into enter, update and exit.",
    "In React, let D3 compute and React render the SVG so they don't both edit the DOM. Draw large data on Canvas."),
  wordpress: D("Mỗi request nạp core, plugin, theme rồi chọn template theo URL. Plugin móc vào action và filter để đổi hành vi mà không sửa core.",
    "Bật tự cập nhật, xóa plugin không dùng, giới hạn đăng nhập. Tùy biến trong child theme, không sửa theme gốc vì sẽ mất khi cập nhật.",
    "Each request loads core, plugins and the theme, then picks a template from the URL. Plugins hook into actions and filters to change behaviour without touching core.",
    "Enable auto-updates, delete unused plugins and limit logins. Customise in a child theme; edits to the parent are lost on update."),
  webflow: D("Editor thao tác trực tiếp trên box model, class và breakpoint. CMS collection là bảng dữ liệu gắn vào template để sinh trang.",
    "Thống nhất cách đặt class từ đầu, ví dụ theo Client-First. Code xuất ra không kèm CMS và form, nên tính trước nếu định chuyển đi.",
    "The editor works directly with the box model, classes and breakpoints. CMS collections are tables bound to templates that generate pages.",
    "Agree on class naming early, for example Client-First. Exported code leaves out the CMS and forms, so plan ahead if you may migrate."),
  qt: D("moc sinh thêm code C++ cho signal, slot và reflection. Event loop xử lý sự kiện UI, còn QML là ngôn ngữ declarative chạy trên scene graph dùng GPU.",
    "Không chạy việc nặng ở main thread, chuyển sang QThread hoặc QtConcurrent. Dùng bản LGPL thì nên link động và cho người dùng thay thư viện.",
    "moc generates extra C++ for signals, slots and reflection. An event loop handles UI events, and QML is a declarative language on a GPU scene graph.",
    "Keep heavy work off the main thread with QThread or QtConcurrent. Under the LGPL, link dynamically and let users replace the library."),
  bevy: D("Entity là ID, component là dữ liệu, system là hàm nhận query. Scheduler xem system nào đọc hay ghi component gì để chạy song song an toàn.",
    "Bật dynamic_linking khi dev để compile nhanh hơn. Cố định phiên bản và đọc migration guide mỗi lần nâng cấp.",
    "Entities are IDs, components are data and systems are functions taking queries. The scheduler sees what each system reads or writes and runs them safely in parallel.",
    "Enable dynamic_linking in development for faster builds. Pin the version and read the migration guide on every upgrade."),
  gamemaker: D("Mỗi object có các event như Create, Step, Draw chạy theo vòng lặp game. Room chứa instance của object theo layer.",
    "Nhân tốc độ với delta_time để không phụ thuộc FPS. Đọc điều khoản license trước khi bán game hoặc xuất ra console.",
    "Each object has events such as Create, Step and Draw run by the game loop. Rooms hold object instances on layers.",
    "Multiply speeds by delta_time so they don't depend on FPS. Read the licence terms before selling or exporting to consoles."),
  roblox: D("Script chạy ở server, LocalScript chạy ở client, hai bên giao tiếp bằng RemoteEvent. Object trong Workspace được tự đồng bộ tới client.",
    "Không tin dữ liệu từ RemoteEvent, luôn kiểm tra lại ở server. Bọc DataStore trong pcall vì lời gọi có thể lỗi hoặc bị giới hạn tần suất.",
    "Scripts run on the server and LocalScripts on the client, communicating through RemoteEvents. Objects in Workspace replicate to clients.",
    "Never trust RemoteEvent data; validate it on the server. Wrap DataStore calls in pcall, since they can fail or be rate-limited."),
  nodejs: D("JavaScript chạy trên một thread, libuv nhận sự kiện I/O từ OS và đẩy callback vào event loop. File system, DNS và crypto chạy trên thread pool của libuv.",
    "Chỉ dùng bản LTS ở production. Theo dõi event loop lag, và luôn xử lý promise rejection vì mặc định nó làm process thoát.",
    "JavaScript runs on one thread while libuv collects OS I/O events and queues callbacks on the event loop. File system, DNS and crypto work uses libuv's thread pool.",
    "Use only LTS releases in production. Watch event loop lag, and handle promise rejections, which end the process by default."),
  deno: D("Mỗi thao tác ra ngoài sandbox đi qua lớp kiểm tra quyền trong Rust. Module nạp từ JSR, npm hoặc URL và được cache. deno compile đóng gói thành một binary.",
    "Cấp quyền hẹp, ví dụ --allow-net=api.example.com, tránh dùng -A. deno run không type-check, nên chạy deno check trong CI.",
    "Every operation leaving the sandbox passes a permission check in Rust. Modules load from JSR, npm or URLs and are cached. deno compile packs an app into one binary.",
    "Grant narrow permissions such as --allow-net=api.example.com and avoid -A. deno run doesn't type-check, so run deno check in CI."),
  bun: D("Bun dùng JavaScriptCore của WebKit thay cho V8, transpile TypeScript ngay khi nạp file. bun install ghi lockfile dạng text và hard link từ cache.",
    "Có thể chỉ dùng bun install hoặc bun test mà vẫn chạy production bằng Node.js. Kiểm tra kỹ native addon trước khi chuyển.",
    "Bun uses WebKit's JavaScriptCore instead of V8 and transpiles TypeScript as files load. bun install writes a text lockfile and hard-links from its cache.",
    "You can adopt only bun install or bun test and still run production on Node.js. Test native addons carefully before switching."),
  flask: D("Mỗi request tạo application context và request context, nên biến request, g dùng được như toàn cục mà vẫn tách theo request. Blueprint chia app thành module.",
    "Không dùng server debug ở production, chạy qua Gunicorn. Tạo app bằng hàm create_app để dễ test và tránh circular import.",
    "Each request creates application and request contexts, so request and g look global yet stay per request. Blueprints split an app into modules.",
    "Don't use the debug server in production; run Gunicorn. Build the app in a create_app function for testing and to avoid circular imports."),
  rails: D("Router ánh xạ URL tới controller action, Active Record ánh xạ bảng thành class theo tên. Turbo thay từng phần trang bằng HTML từ server nên ít cần JavaScript.",
    "Bắt N+1 bằng gem bullet hoặc strict_loading. Migration trên bảng lớn phải tránh khóa, dùng strong_migrations để cảnh báo.",
    "The router maps URLs to controller actions, and Active Record maps tables to classes by name. Turbo swaps page parts with server HTML, so little JavaScript is needed.",
    "Catch N+1 queries with the bullet gem or strict_loading. Migrations on big tables must avoid locks; strong_migrations warns you."),
  symfony: D("HttpKernel biến Request thành Response qua chuỗi event. Container được compile ra PHP thuần nên autowiring không tốn chi phí lúc chạy. Doctrine dùng Unit of Work để gom thay đổi.",
    "Ở production phải warm up cache và bật OPcache preload. Gọi flush một lần sau khi xử lý xong, không gọi trong vòng lặp.",
    "HttpKernel turns a Request into a Response through events. The container compiles to plain PHP, so autowiring has no runtime cost. Doctrine batches changes with a Unit of Work.",
    "Warm the cache and use OPcache preloading in production. Call flush once at the end, not inside loops."),
  actix: D("Mỗi worker thread chạy một runtime đơn luồng, nên handler không cần Send. Extractor như Json, Path, Query deserialize bằng serde trước khi vào handler.",
    "App factory chạy một lần cho mỗi worker, nên tạo state dùng chung bên ngoài bằng web::Data. Việc blocking phải đưa vào web::block.",
    "Each worker thread runs a single-threaded runtime, so handlers needn't be Send. Extractors such as Json, Path and Query deserialise with serde before the handler.",
    "The app factory runs once per worker, so create shared state outside with web::Data. Put blocking work in web::block."),
  ktor: D("Request đi qua pipeline gồm nhiều phase, mỗi plugin như ContentNegotiation, Authentication chèn xử lý vào một phase. Engine thay được: Netty, CIO, Jetty.",
    "Thao tác JDBC là blocking, bọc trong Dispatchers.IO. Test bằng testApplication, không cần mở cổng thật.",
    "Requests pass through a pipeline of phases, and plugins such as ContentNegotiation and Authentication hook into them. Engines are swappable: Netty, CIO, Jetty.",
    "JDBC calls block, so wrap them in Dispatchers.IO. Test with testApplication without opening a real port."),
  rest: D("Client gửi request HTTP gồm phương thức, địa chỉ, header và nội dung. Server trả mã trạng thái kèm dữ liệu. Server không nhớ client giữa hai request, nên mỗi request phải mang đủ thông tin như token. Nhờ vậy dễ chạy nhiều server cùng lúc.",
    "Đặt địa chỉ bằng danh từ, để động từ cho phương thức. GET không được sửa dữ liệu. Trả đúng mã: 400 dữ liệu sai, 401 chưa đăng nhập, 403 không có quyền, 404 không có. Danh sách dài phải chia trang ngay từ đầu.",
    "The client sends an HTTP request with a method, address, headers and body. The server returns a status code and data. It doesn't remember clients between requests, so each one must carry everything needed, such as a token. That makes it easy to run several servers.",
    "Name addresses with nouns and leave verbs to the method. GET must not change data. Return the right code: 400 for bad input, 401 for not signed in, 403 for no permission, 404 for missing. Paginate long lists from the start."),
  openapi: D("File gồm paths là các địa chỉ và components là các kiểu dùng chung, viết theo JSON Schema. Công cụ đọc file này: Swagger UI vẽ trang tài liệu, bộ sinh code tạo client, Postman nhập vào thành bộ request.",
    "Để framework sinh file từ code thay vì viết tay. Đặt operationId rõ ràng vì nó thành tên hàm trong client. Kiểm tra trong CI xem bản mới có làm hỏng client cũ không.",
    "The file has paths for the addresses and components for shared types, written in JSON Schema. Tools read it: Swagger UI draws the documentation, generators create clients and Postman imports it as a set of requests.",
    "Let the framework generate the file from code instead of writing it by hand. Choose clear operationId values, since they become function names in clients. Check in CI whether a new version breaks old clients."),
  grpc: D("Compiler protoc đọc file .proto rồi sinh lớp dữ liệu và stub. Gọi stub trông như gọi hàm thường, bên dưới là một stream HTTP/2. Mỗi field được ghi bằng số thứ tự thay vì tên, nên dữ liệu nhỏ hơn JSON.",
    "Đừng đổi hay dùng lại số của field, vì client cũ dựa vào số đó. Lần gọi nào cũng đặt timeout. Load balancer phải hiểu HTTP/2, nếu không mọi request dồn vào một server vì kết nối được giữ lâu.",
    "The protoc compiler reads the .proto file and generates data classes and stubs. Calling a stub looks like calling a normal function; underneath is an HTTP/2 stream. Fields are written by number instead of name, so data is smaller than JSON.",
    "Never change or reuse a field number, since old clients rely on it. Set a timeout on every call. The load balancer must understand HTTP/2, or long-lived connections send every request to one server."),
  websocket: D("Client gửi request HTTP có header Upgrade, server đồng ý bằng mã 101. Sau đó kết nối TCP được giữ nguyên và hai bên trao đổi các frame nhỏ, dạng chữ hoặc nhị phân.",
    "Luôn dùng wss:// khi chạy thật. Kiểm tra đăng nhập và header Origin lúc mở kết nối. Gửi ping đều để phát hiện kết nối chết. Kết nối lại thì chờ lâu dần, đừng thử dồn dập.",
    "The client sends an HTTP request with an Upgrade header and the server agrees with status 101. The TCP connection then stays open and both sides exchange small frames of text or binary data.",
    "Always use wss:// in production. Check the login and the Origin header when a connection opens. Send regular pings to detect dead connections. When reconnecting, wait longer each time instead of retrying rapidly."),
  graphql: D("Server validate query theo schema rồi gọi resolver cho từng field theo cây. Mỗi resolver chạy độc lập, nên danh sách lồng nhau dễ sinh N+1 truy vấn.",
    "Gom truy vấn bằng DataLoader. Giới hạn depth và complexity, phân quyền ở tầng nghiệp vụ, và dùng persisted query cho client nội bộ.",
    "The server validates a query against the schema and calls resolvers field by field down the tree. Resolvers run independently, so nested lists easily cause N+1 queries.",
    "Batch with DataLoader. Limit depth and complexity, authorise in the business layer, and use persisted queries for your own clients."),
  prisma: D("prisma generate đọc schema và sinh client. Lời gọi client được chuyển thành SQL, relation nạp bằng include hoặc select.",
    "Dùng migrate dev khi phát triển và migrate deploy ở production. Trong serverless cần pooler, vì mỗi instance mở connection riêng.",
    "prisma generate reads the schema and emits a client. Client calls become SQL, and relations load through include or select.",
    "Use migrate dev in development and migrate deploy in production. Serverless needs a pooler, since each instance opens its own connections."),
  hibernate: D("Session giữ snapshot của entity, khi flush so sánh rồi phát INSERT, UPDATE, DELETE. Quan hệ lazy là proxy, chỉ truy vấn khi được đọc trong session còn mở.",
    "Bật log SQL khi dev. Dùng fetch join hoặc entity graph để tránh N+1, và trả DTO thay vì entity ra API.",
    "The session keeps entity snapshots, compares them on flush and issues INSERT, UPDATE and DELETE. Lazy relations are proxies that query only when read in an open session.",
    "Log SQL in development. Use fetch joins or entity graphs against N+1, and return DTOs rather than entities from APIs."),
  kafka: D("Producer chọn partition theo key, thứ tự chỉ đảm bảo trong một partition. Broker sao chép partition sang replica. Consumer tự lưu offset nên đọc lại được từ bất kỳ điểm nào còn giữ.",
    "Consumer phải idempotent vì mặc định là at-least-once. Chọn số partition cẩn thận, tăng sau này làm đổi ánh xạ key. Theo dõi consumer lag.",
    "Producers pick a partition by key, and order holds only within a partition. Brokers copy partitions to replicas. Consumers store offsets, so they can reread any retained point.",
    "Make consumers idempotent, since delivery is at-least-once by default. Choose partition counts carefully: raising them later changes key mapping. Watch consumer lag."),
  "n8n": D("Mỗi bước là một node, dữ liệu đi giữa các node là danh sách item dạng JSON và node thường chạy một lần cho mỗi item. Quy trình bắt đầu bằng webhook, lịch hẹn hoặc sự kiện từ app. Mặc định dữ liệu lưu bằng SQLite, chạy lớn thì chuyển sang PostgreSQL.",
    "Đặt sau HTTPS và đừng để trang quản trị mở cho cả Internet. Backup cả database lẫn encryption key, vì mất key là mất hết mật khẩu đã lưu. Webhook phải bật xác thực. Tạo workflow báo lỗi để biết khi có lần chạy hỏng.",
    "Each step is a node. Data moves between nodes as a list of JSON items, and a node usually runs once per item. Workflows start from a webhook, a schedule or an app event. Data is kept in SQLite by default; use PostgreSQL for heavier loads.",
    "Put it behind HTTPS and don't expose the admin page to the whole internet. Back up both the database and the encryption key: without the key, saved credentials are lost. Turn on webhook authentication. Add an error workflow so you hear about failed runs.",
    ["Terminal", "docker volume create n8n_data\ndocker run -it --rm --name n8n -p 5678:5678 \\\n  -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n\n# open http://localhost:5678"]),
  "make": D("Module đầu tiên nhận hoặc đi hỏi dữ liệu mới, mỗi bản ghi thành một bundle rồi chạy qua các module sau. Router chia nhánh, iterator tách danh sách thành từng bản ghi, aggregator gộp lại.",
    "Đặt filter thật sớm để bản ghi không cần xử lý khỏi tốn credit. Ưu tiên webhook hơn là cứ vài phút đi hỏi một lần. Gắn error handler cho bước gọi API ngoài. Chỉ cấp quyền tối thiểu khi nối tài khoản.",
    "The first module receives or polls for new data. Each record becomes a bundle that passes through the following modules. A router splits paths, an iterator breaks a list into records and an aggregator joins them again.",
    "Filter early so records you don't need don't use credits. Prefer webhooks to polling every few minutes. Add error handlers to steps that call outside APIs. Grant only the minimum permissions when connecting accounts.",
    ["Scenario", "Webhook: new order\n  > Filter: total over 1,000,000\n  > Google Sheets: add a row\n  > Router\n      > Slack: tell the sales team\n      > Gmail: thank the customer"]),
  "zapier": D("Trigger báo có sự kiện mới, bằng webhook hoặc bằng cách định kỳ đi hỏi app. Mỗi bước hành động chạy thành công thường tính là một task. Kết quả bước trước dùng được làm đầu vào cho bước sau.",
    "Thêm Filter ngay sau trigger để bớt task thừa. Thử bằng dữ liệu thật trước khi bật. Tránh vòng lặp: Zap A sửa bảng làm Zap B chạy, Zap B lại sửa bảng đó. Theo dõi số task hằng tháng.",
    "A trigger reports a new event, through a webhook or by checking the app regularly. Each action step that succeeds usually counts as one task. Later steps can use the results of earlier ones.",
    "Add a Filter right after the trigger to avoid wasted tasks. Test with real data before turning it on. Avoid loops, where Zap A edits a sheet that starts Zap B, which edits the same sheet. Watch the monthly task count.",
    ["Zap", "Trigger  Google Forms: new response\nFilter   only if rating is 3 or lower\nAction   Trello: create a card\nAction   Slack: send a message"]),
  rabbitmq: D("Producer gửi tới exchange, binding quyết định queue nào nhận. Broker đẩy message tới consumer, giữ ở trạng thái unacked cho tới khi có ack.",
    "Đặt prefetch hợp lý để một consumer không ôm hết message. Bật durable queue, persistent message và publisher confirm nếu không được phép mất.",
    "Producers send to an exchange, and bindings decide which queues receive it. The broker pushes to consumers and keeps messages unacked until acknowledged.",
    "Set prefetch sensibly so one consumer doesn't hoard messages. Use durable queues, persistent messages and publisher confirms if loss isn't acceptable."),
  cassandra: D("Write vào commit log và memtable rồi flush thành SSTable bất biến, compaction gộp dần. Node điều phối gửi tới các replica và chờ đủ số xác nhận theo consistency level.",
    "Giữ partition dưới khoảng 100 MB. Tránh ALLOW FILTERING và xóa nhiều, vì tombstone làm chậm đọc.",
    "Writes hit a commit log and memtable, flush to immutable SSTables and are merged by compaction. A coordinator contacts replicas and waits for enough replies for the consistency level.",
    "Keep partitions under about 100 MB. Avoid ALLOW FILTERING and heavy deletes, since tombstones slow reads."),
  dynamodb: D("Hash của partition key chọn phân vùng vật lý, item trong đó sắp theo sort key. Tính phí theo đơn vị đọc ghi, dựa trên kích thước item.",
    "Chọn partition key có độ phân tán cao để tránh hot partition. Dùng Query thay cho Scan, và condition expression để chống ghi đè đồng thời.",
    "A hash of the partition key picks the physical partition, where items sort by sort key. Billing is per read and write unit, based on item size.",
    "Pick a high-cardinality partition key to avoid hot partitions. Use Query over Scan, and condition expressions against concurrent overwrites."),
  elasticsearch: D("Analyzer tách văn bản thành token rồi ghi vào inverted index. Index chia thành shard, truy vấn chạy trên mọi shard rồi gộp kết quả. Document mới tìm được sau khi refresh, mặc định một giây.",
    "Khai báo mapping rõ ràng, đừng để dynamic mapping sinh quá nhiều field. Không mở cổng 9200 ra Internet. Giữ database gốc để reindex được.",
    "An analyzer splits text into tokens for the inverted index. Indices split into shards, and queries hit all shards and merge. New documents are searchable after a refresh, one second by default.",
    "Declare mappings instead of letting dynamic mapping create too many fields. Never expose port 9200. Keep a source database so you can reindex."),
  gitlab: D("Push kích hoạt pipeline gồm nhiều stage, runner nhận job và chạy trong container, VM hoặc shell. Từ khóa needs biến pipeline thành DAG.",
    "Không dùng chung runner privileged cho repo không tin cậy. Đặt secret dạng masked và protected. Sao lưu cả file gitlab-secrets.json.",
    "A push triggers a pipeline of stages, and runners execute jobs in containers, VMs or shells. The needs keyword turns a pipeline into a DAG.",
    "Don't share privileged runners with untrusted repos. Mark secrets masked and protected. Back up gitlab-secrets.json too."),
  bitbucket: D("Mã issue trong tên branch hoặc commit tự nối với Jira. Pipelines đọc bitbucket-pipelines.yml và chạy mỗi step trong một container.",
    "Dùng access token theo repository thay cho mật khẩu cá nhân. Phút chạy Pipelines tính theo gói, nên cache dependency.",
    "An issue key in a branch or commit links to Jira automatically. Pipelines reads bitbucket-pipelines.yml and runs each step in a container.",
    "Use repository access tokens instead of personal passwords. Pipelines minutes are metered, so cache dependencies."),
  gitbucket: D("Ứng dụng web Scala chạy bằng java -jar gitbucket.war, mặc định ở cổng 8080. Repository, cấu hình và database H2 nằm trong thư mục ~/.gitbucket.",
    "Đổi ngay mật khẩu mặc định root/root. Backup thư mục ~/.gitbucket trước mỗi lần nâng cấp, vì có bản thay đổi lớn ở database. Bản hiện tại cần Java 17.",
    "A Scala web app started with java -jar gitbucket.war, on port 8080 by default. Repositories, settings and the H2 database live in ~/.gitbucket.",
    "Change the default root/root password at once. Back up ~/.gitbucket before every upgrade, since some releases migrate the database heavily. Current versions need Java 17."),
  terraform: D("Terraform dựng dependency graph từ tham chiếu giữa các resource, refresh state từ API thật, rồi tính tập create, update, destroy và chạy song song theo graph.",
    "Lưu state ở remote backend có lock và mã hóa vì nó chứa secret. Đọc kỹ plan khi thấy destroy hoặc replace. Commit .terraform.lock.hcl.",
    "Terraform builds a dependency graph from resource references, refreshes state from real APIs, then computes creates, updates and destroys and runs them in parallel along the graph.",
    "Keep state in a locked, encrypted remote backend, because it contains secrets. Read plans carefully when you see destroy or replace. Commit .terraform.lock.hcl."),
  ansible: D("Với mỗi task, Ansible đẩy một module Python sang host qua SSH, chạy, nhận JSON kết quả rồi xóa. Handler chỉ chạy khi có task báo changed.",
    "Thử bằng --check --diff trước. Mã hóa secret bằng ansible-vault. Tránh module shell khi đã có module chuyên dụng, vì mất tính idempotent.",
    "For each task Ansible pushes a Python module over SSH, runs it, reads JSON back and removes it. Handlers run only when a task reports changed.",
    "Try --check --diff first. Encrypt secrets with ansible-vault. Avoid the shell module when a dedicated one exists, or you lose idempotency."),
  netlify: D("Mỗi commit tạo một deploy bất biến với URL riêng, publish chỉ là trỏ domain sang deploy đó nên rollback tức thì. File _redirects xử lý rewrite ở edge.",
    "Với SPA, thêm rule /* /index.html 200. Đặt giới hạn chi tiêu và theo dõi hạn mức của gói.",
    "Each commit creates an immutable deploy with its own URL, and publishing just points the domain at it, so rollback is instant. A _redirects file handles rewrites at the edge.",
    "For SPAs add the rule /* /index.html 200. Set spending limits and watch your plan's quota."),
  heroku: D("Buildpack nhận diện ngôn ngữ và đóng gói thành slug, Procfile khai báo process web, worker. Router phân request tới các dyno.",
    "Filesystem của dyno là tạm thời, file upload phải đưa ra S3. Dyno khởi động lại hằng ngày, nên app phải tắt sạch khi nhận SIGTERM.",
    "Buildpacks detect the language and package a slug, and the Procfile declares web and worker processes. A router spreads requests over dynos.",
    "A dyno's filesystem is temporary, so store uploads in S3. Dynos restart daily, so shut down cleanly on SIGTERM."),
  appwrite: D("Các dịch vụ chạy thành nhiều container sau một API chung. Quyền đặt trên collection hoặc document theo user, team, role.",
    "Mặc định không ai có quyền, nên khai báo tối thiểu cần thiết. Khi self-host phải tự lo backup, SMTP và nâng cấp từng phiên bản.",
    "Services run as several containers behind one API. Permissions attach to collections or documents by user, team or role.",
    "Nobody has access by default, so grant the minimum. When self-hosting you handle backups, SMTP and stepwise upgrades."),
  debian: D("Package đi từ unstable sang testing rồi đóng băng thành stable khoảng hai năm một lần. Bản vá bảo mật được backport thay vì nâng phiên bản.",
    "Cần bản mới thì dùng backports, đừng trộn repo testing vào stable. Bật unattended-upgrades cho security.",
    "Packages move from unstable to testing and freeze into stable about every two years. Security fixes are backported rather than bumping versions.",
    "For newer versions use backports; don't mix testing into stable. Enable unattended-upgrades for security."),
  redhat: D("Tính năng thử ở Fedora, qua CentOS Stream rồi vào RHEL. dnf quản lý gói RPM, Application Stream cho chọn phiên bản runtime.",
    "Gặp permission denied khó hiểu thì xem SELinux bằng ausearch, sửa context thay vì tắt SELinux.",
    "Features are tried in Fedora, pass through CentOS Stream and land in RHEL. dnf manages RPM packages, and Application Streams offer runtime versions.",
    "For puzzling permission denied errors, check SELinux with ausearch and fix the context instead of disabling it."),
  arch: D("pacman đồng bộ database và nâng cấp toàn hệ thống một lượt. PKGBUILD mô tả cách build, makepkg tạo package từ đó.",
    "Luôn chạy pacman -Syu trọn vẹn, partial upgrade không được hỗ trợ. Đọc PKGBUILD trước khi cài từ AUR vì ai cũng đăng được.",
    "pacman syncs its database and upgrades the whole system at once. A PKGBUILD describes a build, and makepkg turns it into a package.",
    "Always run a full pacman -Syu; partial upgrades aren't supported. Read the PKGBUILD before installing from the AUR, since anyone can upload."),
  nixos: D("Hash của mọi input quyết định đường dẫn trong /nix/store, nên build cùng input cho cùng kết quả hoặc tải từ binary cache. Mỗi lần đổi cấu hình tạo một generation mới.",
    "Khóa nixpkgs bằng flake.lock. Chạy nix-collect-garbage định kỳ vì store phình nhanh. Bắt đầu với dev shell trước khi chuyển cả hệ điều hành.",
    "A hash of all inputs sets the /nix/store path, so identical inputs give the same result or a binary cache hit. Every change creates a new generation.",
    "Lock nixpkgs with flake.lock. Run nix-collect-garbage regularly, as the store grows fast. Start with dev shells before switching your OS."),
  kali: D("Metapackage như kali-linux-default gom công cụ theo nhóm. Dịch vụ mạng tắt sẵn để tránh lộ máy khi khởi động.",
    "Chỉ quét hệ thống của bạn hoặc có văn bản cho phép. Chạy trong VM và chụp snapshot trước mỗi đợt.",
    "Metapackages such as kali-linux-default group tools. Network services are off by default so the machine isn't exposed at boot.",
    "Scan only systems you own or have written permission for. Run it in a VM and take a snapshot before each engagement."),
  vite: D("Ở dev, trình duyệt import từng module, Vite chỉ transform file được yêu cầu. Dependency được pre-bundle và cache. Khi sửa file, HMR chỉ thay module liên quan.",
    "Chỉ biến có tiền tố VITE_ mới lộ ra client, đừng đặt secret vào đó. Vite không type-check, chạy tsc --noEmit riêng.",
    "In dev the browser imports modules one by one and Vite transforms only what's requested. Dependencies are pre-bundled and cached. On edits, HMR swaps only affected modules.",
    "Only variables prefixed VITE_ reach the client, so keep secrets out. Vite doesn't type-check; run tsc --noEmit separately."),
  webpack: D("Loader biến file thành module JavaScript, plugin móc vào vòng đời compile. Kết quả chia thành chunk, runtime của webpack nạp chunk khi cần.",
    "Đặt contenthash trong tên file để cache lâu dài. Dùng webpack-bundle-analyzer để tìm dependency nặng, bật cache filesystem cho build lại nhanh.",
    "Loaders turn files into JavaScript modules, and plugins hook into the compile lifecycle. Output splits into chunks that webpack's runtime loads on demand.",
    "Put contenthash in file names for long caching. Find heavy dependencies with webpack-bundle-analyzer and enable the filesystem cache."),
  rollup: D("Rollup phân tích import và export tĩnh, loại phần không dùng rồi ghép module vào chung một scope. Package CommonJS cần plugin để chuyển sang ESM.",
    "Khai báo external cho peer dependency để không gói React vào thư viện. Đặt sideEffects: false khi package thực sự không có side effect.",
    "Rollup statically analyses imports and exports, drops unused code and joins modules in one scope. CommonJS packages need a plugin.",
    "Mark peer dependencies external so React isn't bundled into your library. Set sideEffects: false only if that's true."),
  gradle: D("Pha configuration dựng task graph, pha execution chạy task cần thiết. Mỗi task khai báo input, output, không đổi thì bỏ qua. Daemon giữ JVM sống giữa các lần build.",
    "Luôn chạy qua ./gradlew để cố định phiên bản. Bật configuration cache và tránh làm việc nặng trong pha configuration.",
    "Configuration builds the task graph, and execution runs what's needed. Tasks declare inputs and outputs and are skipped if unchanged. A daemon keeps the JVM alive between builds.",
    "Always run ./gradlew to pin the version. Enable the configuration cache and avoid heavy work during configuration."),
  maven: D("Gọi một phase như package sẽ chạy mọi phase trước nó, plugin gắn goal vào từng phase. Khi trùng dependency, phiên bản gần gốc nhất trong cây được chọn.",
    "Dùng mvn dependency:tree khi xung đột phiên bản, quản lý tập trung bằng BOM. Commit Maven Wrapper để CI dùng đúng bản.",
    "Calling a phase such as package runs every phase before it, with plugin goals bound to phases. On conflicts, the version nearest the root of the tree wins.",
    "Use mvn dependency:tree for version conflicts and manage versions with a BOM. Commit the Maven Wrapper so CI matches."),
  "gnu-make": D("make so thời gian sửa của file đích với các file nó phụ thuộc: file nguồn mới hơn thì chạy lại lệnh. Mỗi dòng lệnh chạy trong một shell riêng, nên cd ở dòng này không ảnh hưởng dòng sau.",
    "Khai báo .PHONY cho đích không phải là file như test, clean. Chạy make -j để build song song. Với C, dùng cờ -MMD -MP để compiler tự ghi phụ thuộc vào file header.",
    "make compares the modification time of a target with the files it depends on: if a source is newer, the command runs again. Each command line runs in its own shell, so cd on one line doesn't affect the next.",
    "Declare .PHONY for targets that aren't files, such as test and clean. Run make -j to build in parallel. For C, use the -MMD -MP flags so the compiler records header dependencies for you.",
    ["Makefile", "CFLAGS = -Wall -O2\n\nshop: main.o cart.o\n\t$(CC) -o $@ $^\n\n.PHONY: clean\nclean:\n\trm -f shop *.o"]),
  cmake: D("Bước configure dò compiler và thư viện, bước generate ghi file build. Target mang theo include, flag, dependency, và truyền sang target khác qua PUBLIC, INTERFACE.",
    "Viết theo target (target_link_libraries), tránh lệnh toàn cục như include_directories. Chia sẻ cấu hình bằng CMakePresets.json.",
    "Configure probes compilers and libraries, and generate writes build files. Targets carry includes, flags and dependencies, passing them on through PUBLIC and INTERFACE.",
    "Write per target (target_link_libraries) and avoid global commands such as include_directories. Share configuration with CMakePresets.json."),
  jest: D("Mỗi file test chạy trong một vm context riêng với module registry riêng. jest.mock được Babel đưa lên đầu file, trước các import.",
    "Giữ snapshot nhỏ và review như code. Gọi restoreAllMocks sau mỗi test để tránh test ảnh hưởng nhau.",
    "Each test file runs in its own vm context with its own module registry. Babel hoists jest.mock above the imports.",
    "Keep snapshots small and review them like code. Call restoreAllMocks after each test so tests don't affect each other."),
  vitest: D("Vitest dùng module graph của Vite để biết test nào bị ảnh hưởng khi một file đổi, rồi chỉ chạy lại các test đó trong worker.",
    "Chuyển từ Jest thường chỉ cần đổi jest thành vi. Component phụ thuộc layout thật nên test bằng browser mode, vì jsdom không tính layout.",
    "Vitest uses Vite's module graph to know which tests a changed file affects and reruns only those in workers.",
    "Migrating from Jest often just means replacing jest with vi. Test layout-dependent components in browser mode, since jsdom has no layout."),
  cypress: D("Lệnh cy.* được xếp hàng rồi chạy bất đồng bộ, truy vấn tự thử lại tới khi thỏa assertion hoặc hết giờ. Một process Node.js làm proxy cho network.",
    "Không gán kết quả cy.get vào biến như code đồng bộ. Chọn phần tử bằng data-cy, và tránh cy.wait theo thời gian cố định.",
    "cy.* commands queue and run asynchronously, and queries retry until assertions pass or time out. A Node.js process proxies the network.",
    "Don't assign cy.get results to variables like synchronous code. Select with data-cy and avoid fixed cy.wait times."),
  selenium: D("Binding gửi lệnh HTTP tới driver của từng trình duyệt như chromedriver, driver điều khiển trình duyệt. Selenium Manager tự tải driver phù hợp.",
    "Dùng explicit wait thay cho sleep và không trộn với implicit wait. Gom selector theo Page Object để dễ bảo trì.",
    "Bindings send HTTP commands to each browser's driver, such as chromedriver, which controls the browser. Selenium Manager fetches the right driver.",
    "Use explicit waits instead of sleep and don't mix them with implicit waits. Group selectors in Page Objects."),
  postman: D("Biến được thay theo thứ tự ưu tiên từ local, environment tới collection, global. Script chạy trước request và sau response trong sandbox JavaScript.",
    "Đặt token vào biến không đồng bộ hoặc Vault, đừng ghi thẳng vào collection chia sẻ. Import file OpenAPI để khỏi tạo tay.",
    "Variables resolve by precedence from local and environment to collection and global. Scripts run before requests and after responses in a JavaScript sandbox.",
    "Keep tokens in unsynced variables or the Vault, never in shared collections. Import an OpenAPI file rather than building by hand."),
  playwright: D("Test runner giữ kết nối liên tục tới trình duyệt. Mỗi test có một browser context riêng, cô lập cookie và storage mà không phải mở trình duyệt mới.",
    "Chọn phần tử bằng getByRole, getByLabel thay cho CSS. Bật trace khi retry trong CI, và lưu storageState để khỏi đăng nhập lại.",
    "The runner keeps a persistent connection to the browser. Each test gets its own browser context, isolating cookies and storage without launching a new browser.",
    "Select with getByRole and getByLabel rather than CSS. Record traces on CI retries and save storageState to skip logins."),
  pytorch: D("Mỗi phép toán ghi vào graph động, backward() đi ngược graph để tính gradient, optimizer cập nhật tham số. Vì graph dựng lại mỗi lần, vòng lặp và rẽ nhánh Python dùng thoải mái.",
    "Nhớ zero_grad, model.eval() và torch.no_grad() khi suy luận. Chỉ nạp file model từ nguồn tin cậy, ưu tiên safetensors vì pickle chạy được code.",
    "Operations record into a dynamic graph, backward() walks it for gradients and the optimiser updates parameters. Since the graph is rebuilt each time, Python loops and branches just work.",
    "Remember zero_grad, plus model.eval() and torch.no_grad() for inference. Load models only from trusted sources and prefer safetensors, since pickle can run code."),
  tensorflow: D("tf.function trace hàm Python thành graph theo shape và dtype của input, sau đó chạy graph đã tối ưu. SavedModel đóng gói graph kèm trọng số để deploy.",
    "Code Python thuần trong tf.function chỉ chạy lúc trace, nên print không như mong đợi. Input đổi shape liên tục gây retrace và chậm.",
    "tf.function traces Python into a graph per input shape and dtype, then runs the optimised graph. SavedModel packages graph and weights for deployment.",
    "Plain Python inside tf.function runs only while tracing, so print misleads. Constantly changing shapes cause slow retracing."),
  sklearn: D("Mọi thuật toán là estimator có fit, bộ biến đổi có thêm transform. Pipeline nối các bước nên cross-validation fit lại toàn bộ trên từng fold.",
    "Đặt preprocessing trong Pipeline để tránh data leakage. Lưu model kèm phiên bản thư viện vì file pickle không tương thích giữa các bản.",
    "Every algorithm is an estimator with fit, and transformers add transform. Pipelines chain steps so cross-validation refits everything per fold.",
    "Keep preprocessing inside the Pipeline to avoid data leakage. Record the library version with saved models, since pickles aren't portable across versions."),
  opencv: D("Ảnh là mảng NumPy height x width x channel ở Python, là cv::Mat ở C++. Hàm gọi xuống C++ nên nhanh hơn nhiều so với lặp từng pixel.",
    "Kênh màu mặc định là BGR, phải đổi sang RGB trước khi đưa vào model hoặc matplotlib. Trên server dùng gói opencv-python-headless.",
    "Images are NumPy arrays of height x width x channel in Python and cv::Mat in C++. Functions run in C++, far faster than per-pixel loops.",
    "Channels default to BGR, so convert to RGB for models or matplotlib. On servers use the opencv-python-headless package."),
  miniconda: D("Bộ cài đặt conda và Python vào environment base. Mỗi environment sau đó là một thư mục riêng trong envs, có Python riêng. Package tải về nằm trong cache chung rồi hard link sang, nên nhiều environment không tốn gấp nhiều lần đĩa.",
    "Giữ base sạch, mỗi dự án một environment. Tắt tự bật base bằng conda config --set auto_activate_base false. Ghi environment.yml vào repo. Tổ chức trên 200 người nên dùng conda-forge qua Miniforge hoặc mua giấy phép.",
    "The installer puts conda and Python in the base environment. Each later environment is its own folder under envs with its own Python. Downloaded packages sit in a shared cache and are hard linked, so several environments don't multiply disk use.",
    "Keep base clean and give each project an environment. Stop base from activating by itself with conda config --set auto_activate_base false. Commit environment.yml to the repository. Organisations over 200 people should use conda-forge through Miniforge or buy a licence."),
  anaconda: D("Solver tìm tập phiên bản thỏa mọi ràng buộc, kể cả thư viện C, rồi hard link package từ cache vào environment riêng.",
    "Dùng Miniforge với kênh conda-forge để tránh điều khoản thương mại. Cài hết bằng conda trước rồi mới pip, và không cài vào environment base.",
    "A solver finds versions meeting every constraint, C libraries included, then hard-links packages from the cache into an environment.",
    "Use Miniforge with conda-forge to avoid the commercial terms. Install everything with conda before pip, and never into base."),
  "claude-desktop": D("App đóng vai trò MCP host: khởi động từng MCP server thành process con, lấy danh sách tool rồi đưa cho model. Tab Code dùng cùng engine và cấu hình với Claude Code CLI.",
    "MCP server chạy với quyền của bạn, nên chỉ cài từ nguồn tin cậy và giới hạn thư mục được truy cập. Đọc kỹ yêu cầu duyệt trước khi cho agent sửa file.",
    "The app is an MCP host: it starts each MCP server as a child process, lists its tools and offers them to the model. The Code tab shares its engine and configuration with the Claude Code CLI.",
    "MCP servers run with your permissions, so install only trusted ones and limit their folders. Read approval prompts before letting an agent edit files."),
  chatgpt: D("Chế độ Codex giao tác vụ cho agent làm việc trên repo, mỗi tác vụ có thể tách bằng worktree, rồi trả diff để bạn duyệt. Chế độ Work dành cho tài liệu và công việc ngoài code.",
    "Kiểm tra cài đặt dùng dữ liệu để train trước khi dán code công ty. Tách branch cho từng tác vụ và chạy test trước khi merge.",
    "Codex mode hands tasks to an agent working on your repo, isolated with worktrees if you like, and returns a diff to review. Work mode covers documents and non-code tasks.",
    "Check the training-data setting before pasting company code. Keep a branch per task and run tests before merging."),
  "pi-roam": D("Mỗi người có một server riêng trên máy mình, mỗi phiên làm việc chạy trong một process riêng. App desktop chỉ bọc lại trang web đó. Agent chạy lệnh trên chính máy này, trên máy khác qua SSH, hoặc trên máy nối qua Radius.",
    "Đặt trên máy ảo hoặc server riêng vì chưa có sandbox. Sao lưu thư mục dữ liệu trước khi cập nhật. Chỉ cho vai trò vừa đủ khi mời người, và nhớ rằng ai điều khiển được agent là chạy được lệnh trên máy đó.",
    "Each person has their own server on their own machine, with a separate process per session. The desktop app only wraps the same web page. Agents run commands on that machine, on others over SSH, or on machines connected through Radius.",
    "Put it on a virtual machine or separate server, since there is no sandbox. Back up the data folder before updating. Give invited people the smallest role that works, and remember that anyone who can direct the agent can run commands on that machine."),
  "cherry-studio": D("App giữ API key và lịch sử trên máy, gửi câu hỏi thẳng tới hãng model bạn chọn, hoặc tới Ollama đang chạy trên máy. Kho tài liệu được lập chỉ mục trước, khi hỏi thì đoạn liên quan được gửi kèm.",
    "Hỏi model cloud thì câu hỏi và đoạn tài liệu vẫn ra khỏi máy. Tài liệu mật thì dùng model local. Tạo API key riêng cho app này và đặt hạn mức chi tiêu.",
    "The app keeps API keys and history on your device and sends questions straight to the vendor you picked, or to Ollama running locally. Documents are indexed first, then relevant passages are sent along with each question.",
    "With a cloud model, your question and the matching passages still leave your machine. Use a local model for confidential files. Create a separate API key for this app with a spending limit.",
    ["Terminal", `# local models for Cherry Studio to use
ollama pull gemma3
ollama serve`]),
  gemini: D("Web, app điện thoại và app desktop đều gọi cùng một dịch vụ, model chạy trên cloud. Nó chỉ thấy thứ bạn gửi hoặc cho phép, như file, màn hình, Gmail. Phím tắt mặc định của app desktop là Option + Space trên macOS và Alt + Space trên Windows.",
    "Bản web đủ cho đa số người. App desktop chỉ đáng cài khi bạn hay cần gọi nhanh. Bản macOS cần Apple silicon và macOS 15 trở lên. Alt + Space có thể trùng phím tắt của app khác trên Windows, đổi trong phần cài đặt. Gemini Live là cách nói chuyện bằng giọng ngay trong Gemini, không phải app riêng.",
    "The website, phone app and desktop app all use the same service, with models running in the cloud. It sees only what you send or allow, such as files, your screen or Gmail. The desktop app's default shortcut is Option + Space on macOS and Alt + Space on Windows.",
    "The website is enough for most people. The desktop app is worth it if you often want quick access. The macOS build needs Apple silicon and macOS 15 or later. Alt + Space may clash with other Windows apps; change it in settings. Gemini Live is the voice mode inside Gemini, not a separate app."),
  devin: D("Agent local làm việc trực tiếp trên repo của bạn, còn Devin cloud chạy trong máy ảo riêng, tự mở pull request. Command Center gom trạng thái, diff và ngữ cảnh của các agent.",
    "Chia việc nhỏ, có tiêu chí nghiệm thu rõ. Cấp cho agent cloud quyền repo tối thiểu và luôn review pull request.",
    "Local agents work directly on your repo, while cloud Devin runs in its own virtual machine and opens pull requests. The Command Center gathers agents' status, diffs and context.",
    "Split work into small tasks with clear acceptance criteria. Give cloud agents minimal repo access and always review their pull requests."),
  epic: D("Upload build qua BuildPatchTool, chỉ gửi phần thay đổi. Epic Online Services cung cấp matchmaking, achievement, cloud save qua SDK độc lập với engine.",
    "Mức 100% tính theo từng năm dương lịch và từng sản phẩm. Đọc điều khoản First Run trước khi nhận độc quyền, vì trong thời gian đó không được bán ở store PC khác.",
    "BuildPatchTool uploads builds and sends only changes. Epic Online Services offers matchmaking, achievements and cloud saves in an engine-independent SDK.",
    "The 100% tier counts per calendar year and per product. Read the First Run terms before accepting exclusivity, since you can't sell on other PC stores during it."),
  prometheus: D("Server gọi từng target theo chu kỳ và ghi mẫu vào TSDB dưới dạng chuỗi theo tên metric và label. Rule được đánh giá định kỳ, cảnh báo gửi sang Alertmanager để gom nhóm và định tuyến.",
    "Không đưa user ID hay URL đầy đủ vào label vì mỗi giá trị tạo một series mới. Dùng rate() cho counter và cảnh báo theo triệu chứng người dùng gặp.",
    "The server polls targets on an interval and stores samples in the TSDB as series keyed by metric name and labels. Rules are evaluated periodically, and alerts go to Alertmanager for grouping and routing.",
    "Keep user IDs and full URLs out of labels, since each value creates a new series. Use rate() on counters and alert on symptoms users feel.",
    ["PromQL", `# error rate over 5 minutes
sum(rate(http_requests_total{status=~"5.."}[5m]))
  / sum(rate(http_requests_total[5m]))

# p95 latency
histogram_quantile(0.95,
  sum by (le) (rate(http_request_duration_seconds_bucket[5m])))`]),
  grafana: D("Mỗi panel gửi truy vấn qua backend tới data source rồi biến đổi và vẽ kết quả. Dashboard là JSON, nên đưa vào Git và nạp tự động bằng provisioning.",
    "Đổi mật khẩu admin mặc định trước khi mở ra ngoài. Quản lý dashboard bằng file thay vì sửa tay trên UI.",
    "Each panel sends queries through the backend to a data source, then transforms and draws the result. Dashboards are JSON, so keep them in Git and load them with provisioning.",
    "Change the default admin password before exposing it. Manage dashboards as files instead of editing in the UI."),
  numpy: D("Mảng là một vùng nhớ liền kề kèm shape, stride và dtype. Transpose hay slice chỉ đổi stride nên không sao chép dữ liệu. Phép nhân ma trận gọi xuống BLAS như OpenBLAS hoặc MKL.",
    "Slice là view, sửa nó là sửa mảng gốc, cần tách thì gọi copy(). Chú ý tràn số với dtype nhỏ như int8, uint8.",
    "An array is a contiguous block with a shape, strides and a dtype. Transposing or slicing only changes strides, so no data is copied. Matrix products call BLAS libraries such as OpenBLAS or MKL.",
    "A slice is a view and editing it edits the original, so call copy() to detach. Watch for overflow with small dtypes such as int8 and uint8."),
  matplotlib: D("Một hình là một Figure, chứa một hay nhiều Axes, mỗi Axes là một khung biểu đồ có trục riêng. Mọi thứ thấy trên hình đều là object gọi là Artist. Backend lo phần xuất: ra cửa sổ, ra notebook hoặc ra file.",
    "Bắt đầu bằng fig, ax = plt.subplots() rồi gọi hàm trên ax, đừng trộn với kiểu plt.plot. Đặt tên trục kèm đơn vị. Vẽ nhiều hình trong vòng lặp thì gọi plt.close để khỏi tốn RAM. Dùng SVG hoặc PDF khi cần phóng to.",
    "A drawing is a Figure holding one or more Axes, each a chart area with its own axes. Everything visible is an object called an Artist. A backend handles output: to a window, a notebook or a file.",
    "Start with fig, ax = plt.subplots() and call methods on ax, without mixing in the plt.plot style. Label axes with units. When drawing many figures in a loop, call plt.close to free memory. Use SVG or PDF when people will zoom in."),
  seaborn: D("Seaborn đọc bảng ở dạng dài: mỗi dòng một lần đo, mỗi cột một đại lượng. Nó gom nhóm theo cột bạn chỉ, tính thống kê rồi gọi Matplotlib vẽ. Có hai loại hàm: loại vẽ lên một ax như scatterplot, và loại tạo cả hình nhiều khung như relplot, lmplot.",
    "Bảng đang ở dạng rộng thì dùng melt của pandas chuyển sang dạng dài trước. Đọc kỹ vạch sai số nghĩa là gì trước khi kết luận, vì mỗi hàm có mặc định riêng. Dữ liệu quá nhiều điểm thì vẽ histplot hoặc lấy mẫu bớt.",
    "Seaborn reads long tables: one row per measurement, one column per quantity. It groups by the columns you name, computes statistics, then asks Matplotlib to draw. Some functions draw on one ax, such as scatterplot; others build a whole multi-panel figure, such as relplot and lmplot.",
    "If your table is wide, use pandas melt to make it long first. Check what the error bars mean before drawing conclusions, since each function has its own default. With too many points, use histplot or take a sample."),
  scipy: D("SciPy chia thành các module theo việc: optimize, integrate, stats, signal, sparse, linalg. Hàm Python kiểm tra đầu vào rồi giao phần tính cho code biên dịch như LAPACK. Nhiều thuật toán gọi lại hàm Python của bạn rất nhiều lần.",
    "Viết hàm của bạn bằng phép tính NumPy, vì SciPy sẽ gọi nó nhiều lần. Luôn xem result.success khi tối ưu, vì thuật toán có thể dừng mà chưa tìm ra. Ma trận gần như toàn số 0 thì dùng scipy.sparse.",
    "SciPy is split into modules by task: optimize, integrate, stats, signal, sparse and linalg. Python functions check the input, then hand the work to compiled code such as LAPACK. Many algorithms call your Python function over and over.",
    "Write your function with NumPy operations, since SciPy calls it many times. Always check result.success when optimising, because the algorithm may stop without an answer. For matrices that are nearly all zeros, use scipy.sparse."),
  pandas: D("Mỗi cột lưu riêng bằng mảng NumPy hoặc Arrow. Phép tính tự căn theo index, nên cộng hai Series lệch index sẽ ra NaN. Từ bản 3, copy-on-write là mặc định.",
    "Tránh apply theo từng dòng, hãy dùng phép tính trên cả cột. Khai báo dtype khi đọc file, và lưu Parquet thay cho CSV để giữ kiểu.",
    "Each column is stored separately in NumPy or Arrow arrays. Operations align on the index, so adding Series with different indices gives NaN. Copy-on-write is the default since version 3.",
    "Avoid row-wise apply and use whole-column operations. Declare dtypes when reading files, and save Parquet instead of CSV to keep types."),
  keras: D("Layer gọi các phép trong keras.ops, lớp này chuyển sang backend đang chọn. fit lo việc chia batch, tính loss, cập nhật trọng số và gọi callback.",
    "Đặt KERAS_BACKEND trước khi import keras. Dùng callback EarlyStopping và ModelCheckpoint để tránh overfit và giữ bản tốt nhất.",
    "Layers call keras.ops, which dispatches to the chosen backend. fit handles batching, loss, weight updates and callbacks.",
    "Set KERAS_BACKEND before importing keras. Use the EarlyStopping and ModelCheckpoint callbacks against overfitting and to keep the best model."),
  jax: D("jit chạy hàm một lần với giá trị giả để ghi lại các phép tính, rồi XLA tối ưu và biên dịch. Bản đã biên dịch được dùng lại khi shape và dtype không đổi.",
    "if và for phụ thuộc giá trị mảng phải viết bằng lax.cond, lax.scan khi dùng jit. Số ngẫu nhiên cần truyền key tường minh. Trên Windows, GPU chỉ chạy qua WSL2.",
    "jit runs a function once with placeholder values to record operations, then XLA optimises and compiles them. The result is reused while shapes and dtypes stay the same.",
    "Under jit, if and for on array values must use lax.cond and lax.scan. Random numbers need explicit keys. On Windows, GPUs work only through WSL2."),
  huggingface: D("from_pretrained đọc file cấu hình để biết kiến trúc, tải trọng số về cache rồi dựng model. Từ Transformers v5, PyTorch là backend chính thức duy nhất.",
    "Đọc model card và giấy phép trước. Cố định revision để kết quả không đổi. Tránh trust_remote_code với nguồn lạ vì nó chạy code của người đăng.",
    "from_pretrained reads a config to learn the architecture, downloads weights to a cache and builds the model. Since Transformers v5, PyTorch is the only official backend.",
    "Read the model card and licence first. Pin a revision for stable results. Avoid trust_remote_code from unknown sources, since it runs the uploader's code."),
  cuda: D("CPU gửi kernel xuống GPU, kernel chạy trên hàng nghìn thread chia thành block. Dữ liệu phải chép từ RAM sang VRAM. Lệnh xếp vào stream và chạy bất đồng bộ.",
    "Cài PyTorch bằng pip đã kèm thư viện CUDA, chỉ cần driver mới. Chỉ cài CUDA Toolkit khi tự biên dịch code. Đo thời gian phải gọi synchronize trước.",
    "The CPU sends kernels to the GPU, where they run on thousands of threads grouped in blocks. Data must be copied from RAM to VRAM. Commands queue in streams and run asynchronously.",
    "PyTorch wheels bundle CUDA libraries, so you need only a recent driver. Install the CUDA Toolkit only to compile code. Call synchronize before timing anything."),
  cudnn: D("Với mỗi phép, cuDNN có nhiều thuật toán và chọn theo kích thước tensor cùng loại GPU. Framework gọi nó mỗi khi chạy layer tương ứng.",
    "Đặt torch.backends.cudnn.benchmark = True khi kích thước đầu vào cố định để nó dò thuật toán nhanh nhất. Cần tái lập kết quả thì bật deterministic, đổi lại chậm hơn.",
    "For each operation cuDNN has several algorithms and picks by tensor size and GPU. Frameworks call it whenever the matching layer runs.",
    "Set torch.backends.cudnn.benchmark = True for fixed input sizes so it finds the fastest algorithm. For reproducible results enable deterministic mode, at some cost in speed."),
  rocm: D("Chương trình HIP chép dữ liệu từ RAM sang VRAM rồi gửi kernel chạy song song trên GPU, đúng cách CUDA làm, chỉ đổi tiền tố cuda thành hip. PyTorch bản ROCm vẫn giữ tên torch.cuda để code cũ khỏi phải sửa.",
    "Tra bảng GPU và hệ điều hành được hỗ trợ trước khi mua card. Dùng Docker image có sẵn ROCm để khỏi lệch phiên bản. Chuyển code CUDA thì chạy HIPIFY trước, rồi sửa tay phần còn lại và đo lại tốc độ.",
    "A HIP program copies data from RAM to VRAM and sends a kernel to run in parallel on the GPU, just as CUDA does, with the cuda prefix changed to hip. PyTorch's ROCm build keeps the name torch.cuda so existing code needs no edits.",
    "Check the supported GPU and operating system tables before buying a card. Use a Docker image with ROCm included to avoid version mismatches. To port CUDA code, run HIPIFY first, fix the rest by hand, then measure speed again."),
  openvino: D("Model được đổi thành dạng IR gồm file .xml mô tả graph và .bin chứa trọng số. Lúc compile_model, plugin của từng thiết bị gộp phép tính và chọn kernel hợp với chip đó. Thiết bị AUTO tự chọn chip phù hợp trên máy.",
    "Lưu model đã chuyển để lần sau khỏi chuyển lại, và bật cache để mở nhanh hơn. Thử INT8 bằng NNCF rồi đo lại độ chính xác. Chọn gợi ý LATENCY cho app một người dùng, THROUGHPUT cho server.",
    "A model becomes IR: an .xml file describing the graph and a .bin file with the weights. In compile_model, each device's plugin merges operations and picks kernels suited to that chip. The AUTO device chooses a suitable chip on the machine.",
    "Save the converted model so you don't convert again, and turn on caching for faster start-up. Try INT8 with NNCF, then recheck accuracy. Use the LATENCY hint for single-user apps and THROUGHPUT for servers."),
  tensorrt: D("Lúc build, TensorRT gộp các layer, thử nhiều kernel ngay trên GPU rồi ghi cách nhanh nhất vào file engine. Lúc chạy chỉ nạp engine và đẩy kernel vào CUDA stream.",
    "Build engine trên cùng loại GPU sẽ chạy thật. So lại độ chính xác sau khi lượng tử hóa INT8. Với PyTorch, thử Torch-TensorRT trước vì ít phải sửa code.",
    "At build time TensorRT fuses layers, times kernels on the GPU and saves the fastest plan in an engine file. At runtime it loads the engine and queues kernels on a CUDA stream.",
    "Build engines on the same GPU type you deploy to. Recheck accuracy after INT8 quantisation. With PyTorch, try Torch-TensorRT first because it needs few code changes.")
};
