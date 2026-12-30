LESSONS["bitbucket"] = [
    ["Dùng Bitbucket", "Using Bitbucket", [
      ["Pipelines", "Pipelines",
        "Mỗi step chạy trong một container riêng, truyền file cho nhau bằng `artifacts`.",
        "Each step runs in its own container and passes files along through `artifacts`.",
        [[`image: node:22

pipelines:
  pull-requests:
    '**':
      - step:
          name: Test
          caches: [node]
          script: [npm ci, npm test]
  branches:
    main:
      - step:
          name: Build
          script: [npm ci, npm run build]
          artifacts: [dist/**]
      - step:
          name: Deploy
          deployment: production
          trigger: manual
          script: [./deploy.sh]`, ""]]],
      ["Nối với Jira", "Connecting to Jira",
        "Ghi mã issue vào tên nhánh, commit hoặc tiêu đề pull request, Jira tự hiện trạng thái. Smart Commit ghi được cả thời gian và chuyển trạng thái.",
        "Put the issue key in the branch name, commit or pull request title and Jira shows the status. Smart Commits can also log time and move the issue.",
        [[`git switch -c SHOP-42-fix-cart
git commit -m "SHOP-42 #time 1h #comment Fix rounding"`, "", "sh"]]]
    ]]
];
