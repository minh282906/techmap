LESSONS["huggingface"] = [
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
];
