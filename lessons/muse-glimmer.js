LESSONS["muse-glimmer"] = [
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
];
