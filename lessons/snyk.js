LESSONS["snyk"] = [
    ["Dùng Snyk", "Using Snyk", [
      ["Cài và đăng nhập", "Installing and signing in",
        "CLI cài bằng npm. Lệnh auth mở trình duyệt để đăng nhập.",
        "The CLI installs through npm. The auth command opens a browser to sign in.",
        [[`npm install -g snyk
snyk auth`, "", "sh"]]],
      ["Quét dự án", "Scanning a project",
        "Mỗi lệnh lo một phần. `monitor` lưu lại danh sách thư viện để báo khi có lỗ hổng mới.",
        "Each command covers one part. `monitor` stores the list of libraries and alerts you about new holes.",
        [[`snyk test              # libraries
snyk code test         # your own code
snyk container test my-app:latest
snyk monitor`, "", "sh"]]],
      ["Không có Snyk thì sao", "Without Snyk",
        "Trình quản lý gói cũng có lệnh kiểm tra sẵn. Dependabot của GitHub thì tự mở pull request nâng cấp.",
        "Package managers have their own audit command. GitHub's Dependabot opens upgrade pull requests by itself.",
        [[`npm audit
npm audit fix`, "", "sh"],
        [`# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly`, "", "yaml"]]]
    ]]
];
