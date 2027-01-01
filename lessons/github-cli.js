LESSONS["github-cli"] = [
    ["Dùng GitHub CLI", "Using GitHub CLI", [
      ["Đăng nhập, lấy repo", "Signing in and getting a repo",
        "`gh auth login` mở trình duyệt để xác nhận, không phải tạo khóa bằng tay.",
        "`gh auth login` confirms in the browser, with no key to create by hand.",
        [[`gh auth login
gh repo clone cli/cli
gh repo create my-app --private --source=. --push`, "", "sh"]]],
      ["Một vòng pull request", "A pull request from start to finish",
        "`--fill` lấy tiêu đề, mô tả từ commit.",
        "`--fill` takes the title and description from your commits.",
        [[`git switch -c fix-login
git commit -am "Fix login redirect"
git push -u origin fix-login

gh pr create --fill
gh pr checks --watch
gh pr merge --squash --delete-branch`, "", "sh"]]],
      ["Xem Actions và lấy dữ liệu", "Actions and data",
        "Xem đúng phần log bị lỗi, khỏi kéo cả trang.",
        "Shows only the failed part of the log.",
        [[`gh run list --limit 5
gh run view --log-failed

gh issue list --label bug --json number,title \\
  --jq '.[] | "\\(.number) \\(.title)"'`, "", "sh"]]]
    ]]
];
