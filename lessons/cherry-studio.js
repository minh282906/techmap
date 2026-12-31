LESSONS["cherry-studio"] = [
    ["Dùng Cherry Studio", "Using Cherry Studio", [
      ["Nối model đầu tiên", "Connecting the first model",
        "Vào Settings, Model Provider, dán API key, bấm Sync models rồi thêm một model chat. Tạo key riêng cho app này để khi cần thì thu hồi mà không ảnh hưởng chỗ khác.",
        "Open Settings, Model Provider, paste an API key, press Sync models and add a chat model. Use a separate key for this app so you can revoke it without breaking anything else.",
        [[`Settings > Model Provider
  1. paste the API key
  2. Sync models
  3. add a chat model, enable the provider
Chat > pick the model > send a message`, "", "text"]]],
      ["So model bằng câu hỏi của bạn", "Comparing models on your own task",
        "Bảng xếp hạng không biết app của bạn làm gì. Lấy câu hỏi thật, gửi cho vài model, chấm theo tiêu chí viết sẵn từ trước.",
        "Leaderboards don't know what your app does. Take real questions, send them to a few models, and score them on criteria you wrote beforehand.",
        [[`Question: A customer wants to return shoes after 40 days. Our limit is 30.
Good answer: says no politely, gives the rule, offers one next step.
Bad answer:  promises a refund, or invents a rule.`, "", "text"]]],
      ["Dùng model trên máy", "Using a local model",
        "Cài Ollama, tải một model rồi bật Ollama trong phần Model Provider. Cách này không cần API key, và câu hỏi không rời khỏi máy.",
        "Install Ollama, download a model, then enable Ollama under Model Provider. No API key is needed and your questions stay on your machine.",
        [[`ollama pull gemma3
ollama list`, "", "sh"]]],
      ["Hỏi trên tài liệu riêng", "Asking about your own documents",
        "Tạo Knowledge Base từ file hoặc thư mục rồi chọn nó khi chat. Yêu cầu chỉ rõ đoạn đã dùng để bạn kiểm tra lại.",
        "Build a Knowledge Base from files or a folder, then select it while chatting. Ask for the passage it used so you can check.",
        [[`Answer only from the attached handbook.
Quote the sentence you used and name the file.
If the handbook does not say, answer "not in the handbook".`, "", "text"]]]
    ]]
];
