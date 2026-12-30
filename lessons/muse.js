LESSONS["muse"] = [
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
];
