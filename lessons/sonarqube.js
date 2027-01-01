LESSONS["sonarqube"] = [
    ["Dùng SonarQube", "Using SonarQube", [
      ["Chạy server thử", "Running a trial server",
        "Mở `http://localhost:9000`, đăng nhập `admin` rồi đổi mật khẩu ngay.",
        "Open `http://localhost:9000`, sign in as `admin` and change the password at once.",
        [[`docker run -d --name sonarqube \\
  -p 127.0.0.1:9000:9000 sonarqube:community`, "", "sh"]]],
      ["Khai báo dự án", "Describing the project",
        "File `sonar-project.properties` ở thư mục gốc.",
        "`sonar-project.properties` sits in the project root.",
        [[`sonar.projectKey=shop
sonar.sources=src
sonar.tests=tests
sonar.exclusions=**/generated/**
sonar.javascript.lcov.reportPaths=coverage/lcov.info`, "", "text"],
        [`docker run --rm --network host \\
  -e SONAR_HOST_URL=http://localhost:9000 \\
  -e SONAR_TOKEN \\
  -v "$PWD:/usr/src" sonarsource/sonar-scanner-cli`, "", "sh"]]],
      ["Chạy trong GitHub Actions", "Running in GitHub Actions",
        "`fetch-depth: 0` để biết dòng nào là mới.",
        "`fetch-depth: 0` lets it tell which lines are new.",
        [[`name: sonar
on:
  push:
    branches: [main]
  pull_request:
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: SonarSource/sonarqube-scan-action@v6
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ vars.SONAR_HOST_URL }}`, "", "yaml"]]]
    ]]
];
