LESSONS["gitbucket"] = [
    ["Dùng GitBucket", "Using GitBucket", [
      ["Chạy server", "Running the server",
        "GitBucket là một file WAR, chỉ cần Java. Tài khoản đầu tiên là `root`, mật khẩu `root`, đổi ngay sau khi đăng nhập. Dữ liệu nằm trong một thư mục nên sao lưu cả thư mục đó.",
        "GitBucket is one WAR file and needs only Java. The first account is `root` with password `root`: change it right after signing in. Data sits in one folder, so back up that folder.",
        [[`java -jar gitbucket.war --port=8080 --gitbucket.home=/srv/gitbucket
docker run -d -p 8080:8080 -v gitbucket:/gitbucket gitbucket/gitbucket`, "", "sh"]]],
      ["API và CI", "API and CI",
        "API đi theo dạng của GitHub với đường dẫn `/api/v3`, nên nhiều công cụ dùng lại được. GitBucket không có CI sẵn, thường nối webhook sang Jenkins.",
        "The API follows GitHub's at `/api/v3`, so many tools work with it. There's no built-in CI, so a webhook to Jenkins is the usual setup.",
        [[`curl -H "Authorization: token $TOKEN" http://git.internal:8080/api/v3/repos/an/shop
git clone http://git.internal:8080/git/an/shop.git`, "", "sh"]]]
    ]]
];
