LESSONS["kilo-code"] = [
    ["Dùng Kilo Code", "Using Kilo Code", [
      ["Cài bản terminal", "Installing the terminal version",
        "Trong VS Code thì tìm \"Kilo Code\" ở mục Extensions. Ở terminal, gõ `/connect` để nối hãng model, `/models` để đổi model.",
        "In VS Code, search for \"Kilo Code\" under Extensions. In the terminal, type `/connect` to add a provider and `/models` to switch models.",
        [[`npm install -g @kilocode/cli
cd my-project
kilo`, "", "sh"]]],
      ["Chạy trong CI", "Running in CI",
        "Không hỏi gì, tự làm tới khi xong. Chỉ dùng ở máy tách riêng.",
        "Asks nothing and works until done. Use it only on an isolated machine.",
        [[`kilo run --auto "run tests and fix any failures"`, "", "sh"]]]
    ]]
];
