LESSONS["kong"] = [
    ["Dùng Kong", "Using Kong", [
      ["Chạy không cần database", "Running without a database",
        "Cổng 8000 cho khách. Cổng quản lý không mở ra ngoài.",
        "Port 8000 is for visitors. The admin port stays closed.",
        [[`docker run --rm --name kong \\
  -v "$PWD/kong.yml:/kong/kong.yml:ro" \\
  -e KONG_DATABASE=off \\
  -e KONG_DECLARATIVE_CONFIG=/kong/kong.yml \\
  -p 127.0.0.1:8000:8000 kong:3.9`, "", "sh"]]],
      ["Khai báo API", "Declaring an API",
        "Mọi đường dẫn `/products` chuyển tới service phía sau, mỗi phút tối đa 60 lần.",
        "Every `/products` path goes to the service behind it, at most 60 times a minute.",
        [[`_format_version: "3.0"
services:
  - name: products
    url: http://host.docker.internal:3000
    routes:
      - name: products
        paths: ["/products"]
        strip_path: false
    plugins:
      - name: rate-limiting
        config:
          minute: 60
          policy: local`, "", "yaml"]]],
      ["Bắt phải có khóa", "Requiring a key",
        "Gọi không có khóa sẽ nhận lỗi 401.",
        "Calls with no key get a 401 error.",
        [[`# add to the service's plugins
- name: key-auth

# at the top level of kong.yml
consumers:
  - username: mobile-app
    keyauth_credentials:
      - key: change-me`, "", "yaml"],
        [`curl -i http://localhost:8000/products
curl -i -H "apikey: change-me" http://localhost:8000/products`, "", "sh"]]]
    ]]
];
