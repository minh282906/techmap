LESSONS["comfyui"] = [
    ["Dùng ComfyUI", "Using ComfyUI", [
      ["Cài và mở", "Installing and opening",
        "Có bản cài sẵn cho Windows, macOS. Cách dưới là chạy từ mã nguồn, mở `http://127.0.0.1:8188`.",
        "There are desktop installers for Windows and macOS. This runs it from source; open `http://127.0.0.1:8188`.",
        [[`git clone https://github.com/Comfy-Org/ComfyUI
cd ComfyUI
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python main.py`, "", "sh"]]],
      ["Quy trình cơ bản", "The basic workflow",
        "Đọc từ trái sang phải. `cfg` cao thì bám mô tả hơn, `seed` giống nhau thì ra ảnh giống nhau.",
        "Read it left to right. A higher `cfg` follows the prompt more closely, and the same `seed` gives the same image.",
        [[`Load Checkpoint ─┬─ CLIP Text Encode (what you want) ──┐
                 ├─ CLIP Text Encode (what to avoid) ──┤
                 └─ model ─────────────────────────────┤
Empty Latent Image ────────────────────────────────────┤
                                                 KSampler ─ VAE Decode ─ Save Image
KSampler: seed 42, steps 25, cfg 7`, "", "text"]]],
      ["Gọi từ code", "Running it from code",
        "Xuất quy trình bằng Export (API) rồi gửi vào hàng đợi. Số `\"6\"` và `\"3\"` là mã khối trong file của bạn.",
        "Save the workflow with Export (API) and send it to the queue. `\"6\"` and `\"3\"` are node numbers from your own file.",
        [[`import json
import urllib.request

with open("workflow_api.json", encoding="utf-8") as f:
    flow = json.load(f)
flow["6"]["inputs"]["text"] = "a quiet train station at dawn"
flow["3"]["inputs"]["seed"] = 42

req = urllib.request.Request(
    "http://127.0.0.1:8188/prompt",
    data=json.dumps({"prompt": flow}).encode(),
    headers={"Content-Type": "application/json"},
)
print(urllib.request.urlopen(req).read())`, "", "python"]]]
    ]]
];
