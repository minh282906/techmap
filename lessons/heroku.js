LESSONS["heroku"] = [
    ["Dùng Heroku", "Using Heroku", [
      ["Deploy bằng Git", "Deploying with Git",
        "Heroku nhận diện ngôn ngữ rồi tự build. `Procfile` khai lệnh chạy, app phải nghe ở cổng trong biến `PORT`.",
        "Heroku detects the language and builds the app. A `Procfile` declares the processes, and the app must listen on `PORT`.",
        [[`web: node server.js
worker: node worker.js
release: npx prisma migrate deploy`, ""],
        [`heroku create my-shop
git push heroku main
heroku logs --tail
heroku ps:scale web=1 worker=1`, "", "sh"]]],
      ["Cấu hình và add-on", "Config and add-ons",
        "Khóa để ở config vars. Đổi biến là app khởi động lại. Database thêm bằng add-on, địa chỉ nằm trong `DATABASE_URL` và có thể thay đổi, nên luôn đọc từ biến.",
        "Keep keys in config vars; changing one restarts the app. Add a database as an add-on. Its `DATABASE_URL` can change, so always read it from the environment.",
        [[`heroku addons:create heroku-postgresql:essential-0
heroku config:set API_KEY=change-me
heroku pg:psql
heroku rollback`, "", "sh"]]],
      ["Ổ đĩa tạm", "The ephemeral disk",
        "Dyno khởi động lại ít nhất mỗi ngày một lần và mất mọi file đã ghi. File người dùng tải lên phải để ở S3 hoặc dịch vụ tương đương.",
        "Dynos restart at least daily and lose any written files. Store user uploads in S3 or a similar service.",
        []]
    ]]
];
