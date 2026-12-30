LESSONS["github-pages"] = [
    ["Dùng GitHub Pages", "Using GitHub Pages", [
      ["Xuất bản từ nhánh", "Publishing from a branch",
        "Web tĩnh không cần build thì chọn nhánh `main` là xong. Trang dự án nằm ở `user.github.io/repo/`, nên link phải là tương đối. Thêm file `.nojekyll` nếu có thư mục bắt đầu bằng dấu gạch dưới.",
        "For a static site with no build, choose the `main` branch. Project sites live at `user.github.io/repo/`, so links must be relative. Add `.nojekyll` if folders start with an underscore.",
        [[`touch .nojekyll
gh api -X POST repos/{owner}/{repo}/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/{owner}/{repo}/pages --jq '.status, .html_url'`, "", "sh"]]],
      ["Build bằng Actions", "Building with Actions",
        "Dự án cần build thì đổi nguồn sang GitHub Actions. App một trang nên có `404.html` giống `index.html` để tải lại không lỗi.",
        "If the project needs a build, switch the source to GitHub Actions. Single-page apps should copy `index.html` to `404.html` so reloads work.",
        [[`permissions: { contents: read, pages: write, id-token: write }
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm run build && cp dist/index.html dist/404.html
      - uses: actions/upload-pages-artifact@v5
        with: { path: dist }
      - uses: actions/deploy-pages@v5`, ""]]],
      ["Tên miền riêng", "Custom domains",
        "Tên miền phụ dùng bản ghi CNAME trỏ tới `user.github.io`. Xác minh tên miền trong cài đặt tài khoản để người khác không chiếm được, rồi bật Enforce HTTPS.",
        "A subdomain uses a CNAME record pointing at `user.github.io`. Verify the domain in your account settings so nobody else can claim it, then turn on Enforce HTTPS.",
        [[`docs.example.com.   CNAME   an.github.io.`, "", "text"]]]
    ]]
];
