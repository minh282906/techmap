LESSONS["jira"] = [
    ["Dùng Jira", "Using Jira", [
      ["Lọc việc bằng JQL", "Filtering with JQL",
        "Lưu bộ lọc hay dùng để dựng bảng và nhận thông báo.",
        "Save filters you use often to build boards and alerts.",
        [[`project = SHOP AND assignee = currentUser() AND statusCategory != Done ORDER BY priority DESC

project = SHOP AND type = Bug AND created >= -7d`, "", "text"]]],
      ["Cập nhật việc ngay từ commit", "Updating tasks from a commit",
        "Cần nối repo với Jira trước. Email trong Git phải trùng với email tài khoản Jira.",
        "Connect the repo to Jira first. Your Git email must match your Jira account.",
        [[`git switch -c SHOP-42-fix-cart-total
git commit -m "SHOP-42 #comment Round after adding tax #time 1h 30m"`, "", "sh"]]]
    ]]
];
