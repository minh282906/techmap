LESSONS["github"] = [
    ["Dùng GitHub", "Using GitHub", [
      ["Pull request", "Pull requests",
        "Pull request nhỏ được review nhanh và kỹ hơn. Ghi rõ vì sao thay đổi và cách kiểm tra. `Closes #12` tự đóng issue khi merge.",
        "Small pull requests get faster, better reviews. Say why the change is needed and how to test it. `Closes #12` closes the issue on merge.",
        [[`gh pr create --fill --draft
gh pr checks --watch
gh pr checkout 42
gh pr merge --squash --delete-branch`, "", "sh"]]],
      ["Bảo vệ nhánh", "Protecting branches",
        "Ruleset bắt buộc pull request, review và CI xanh trước khi vào `main`. `CODEOWNERS` tự gán người review theo thư mục.",
        "Rulesets require pull requests, reviews and green CI before `main`. `CODEOWNERS` assigns reviewers by folder.",
        [[`# .github/CODEOWNERS
*            @org/web
/infra/      @org/platform
/docs/       @org/writers`, ""]]],
      ["Dòng lệnh và API", "CLI and API",
        "`gh api` gọi thẳng API với tài khoản đã đăng nhập. Release kèm file build tạo được bằng một lệnh.",
        "`gh api` calls the API with your login. One command creates a release with build files.",
        [[`gh issue list --label bug --state open
gh api repos/{owner}/{repo}/actions/runs --jq '.workflow_runs[0].conclusion'
gh release create v1.2.0 dist/*.zip --generate-notes
gh secret set DEPLOY_KEY < key.txt`, "", "sh"]]]
    ]]
];
