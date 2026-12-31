LESSONS["zapier"] = [
    ["Dùng Zapier", "Using Zapier", [
      ["Zap đầu tiên", "A first Zap",
        "Nói thành một câu trước khi dựng: khi điều này xảy ra thì làm việc kia. Câu càng rõ thì dựng càng nhanh.",
        "Say it as one sentence before building: when this happens, do that. The clearer the sentence, the faster the build.",
        [["When   a new response arrives in Google Forms\nOnly   if the rating is 3 or lower\nDo     create a Trello card\nThen   message the support channel in Slack", ""]]],
      ["Ước tính số task", "Estimating tasks",
        "Mỗi bước hành động chạy xong thường tính một task, trigger và Filter thì không. Tính trước để khỏi bất ngờ về tiền.",
        "Each completed action usually counts as one task; triggers and Filters don't. Work it out first to avoid a surprise bill.",
        [["500 responses a month\n100 pass the filter\n2 actions each\n= 200 tasks a month\n\nwithout the filter: 1,000 tasks", ""]]],
      ["Thêm chút code", "Adding a little code",
        "Bước Code by Zapier nhận dữ liệu qua `inputData`, trả kết quả qua `output`. Mọi giá trị vào đều là chữ. Code dài thì nên chuyển sang backend.",
        "A Code by Zapier step gets its data in `inputData` and returns it in `output`. All inputs are text. Longer code belongs in a backend.",
        [["// Code by Zapier, JavaScript\nconst total = Number(inputData.total);\noutput = { label: total > 1000000 ? \"VIP\" : \"Standard\" };", "", "js"]]],
      ["Gửi từ app của bạn", "Sending from your own app",
        "Webhooks by Zapier cho một địa chỉ để app của bạn gửi dữ liệu vào. Coi địa chỉ này như mật khẩu, vì ai có nó cũng gửi được.",
        "Webhooks by Zapier gives you an address your app can send data to. Treat it like a password, since anyone who has it can post.",
        [["curl -X POST \"$ZAPIER_HOOK_URL\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"customer\": \"An\", \"total\": 1500000}'", "", "sh"]]]
    ]]
];
