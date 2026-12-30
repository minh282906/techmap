LESSONS["jetbrains"] = [
    ["Dùng IDE của JetBrains", "Using JetBrains IDEs", [
      ["Phím tắt", "Shortcuts",
        "Phím tắt giống nhau ở IntelliJ IDEA, PyCharm, WebStorm, Rider, GoLand. Bấm Shift hai lần để tìm mọi thứ.",
        "Shortcuts are the same across IntelliJ IDEA, PyCharm, WebStorm, Rider and GoLand. Press Shift twice to search everywhere.",
        [[`Shift Shift      search everywhere    Ctrl+Shift+A   find an action
Alt+Enter        fix or suggestion    Ctrl+B         go to declaration
Shift+F6         rename               Ctrl+Alt+L     reformat
Ctrl+W           extend selection     Alt+F7         find usages
Ctrl+Alt+M       extract method       Ctrl+Alt+V     extract variable`, "", "text"]]],
      ["Refactor và template", "Refactoring and templates",
        "IDE hiểu cấu trúc code nên đổi tên, tách hàm, chuyển class sửa đúng mọi nơi dùng. Postfix completion viết code từ biểu thức có sẵn.",
        "The IDE understands code structure, so renaming, extracting and moving update every usage. Postfix completion builds code from an existing expression.",
        [[`users.for     ->  for (User user : users) { }
name.nn       ->  if (name != null) { }
order.var     ->  Order order1 = order;
Ctrl+Alt+Shift+T   the full refactoring menu`, "", "text"]]],
      ["Debug và database", "Debugging and databases",
        "Evaluate Expression chạy code tại điểm dừng, Drop Frame quay lại đầu hàm. Các bản trả phí có công cụ database, nối thẳng rồi viết SQL có gợi ý. Lỡ tay xóa thì mở Local History, lấy lại được cả khi chưa commit.",
        "Evaluate Expression runs code at a breakpoint and Drop Frame returns to the start of a method. Paid editions include database tools with SQL completion. Local History recovers deleted work even if you never committed.",
        []]
    ]]
];
