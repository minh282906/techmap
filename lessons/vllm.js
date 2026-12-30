LESSONS["vllm"] = [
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
];
