LESSONS["grok-bot"] = [
    ["Dùng Grok Bot", "Using Grok Bot", [
      ["Chia vai cho bot", "Giving bots roles",
        "Mỗi bot một việc rõ ràng, có đầu ra cụ thể. Hai bot trùng việc thì sẽ sửa đè lên nhau.",
        "Give each bot one clear job with a definite output. Two bots with the same job overwrite each other.",
        [["Researcher   collects 5 competitor prices into prices.csv\nWriter       turns prices.csv into a one-page summary\nChecker      compares every number with its source", ""]]],
      ["Đặt giới hạn", "Setting limits",
        "Nói rõ được làm gì và dừng ở đâu. Câu dặn chỉ là lời dặn, nên thêm luật Ask first trong phần cài đặt cho việc quan trọng.",
        "Say what is allowed and where to stop. A request is only a request, so add Ask first rules in settings for important actions.",
        [["You may: read the campaign data, write drafts.\nAsk first: sending, publishing, deleting, buying.\nNever: change permissions.", ""]]],
      ["Đọc thẻ duyệt", "Reading an approval card",
        "Kiểm tra ba thứ: làm với cái gì, phạm vi bao nhiêu, có hoàn lại được không. Không hiểu thì bấm Deny rồi hỏi lại.",
        "Check three things: the target, the scope and whether it can be undone. If unsure, press Deny and ask.",
        [["Allow once     this action only\nAlways allow   this action, and similar ones from now on\nDeny           skip it", ""]]]
    ]]
];
