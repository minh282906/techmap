LESSONS["coolify"] = [
    ["Dùng Coolify", "Using Coolify", [
      ["Cài lên VPS", "Installing on a VPS",
        "Tải script về đọc trước rồi mới chạy. Sau đó mở `http://IP:8000` tạo tài khoản ngay, vì ai vào trước sẽ là quản trị.",
        "Download and read the script before running it. Then open `http://IP:8000` and register at once, because the first visitor becomes the admin.",
        [[`curl -fsSL https://cdn.coollabs.io/coolify/install.sh -o install.sh
less install.sh
sudo bash install.sh`, "", "sh"]]],
      ["Đưa web lên", "Publishing a site",
        "Từ đó mỗi lần push là tự cập nhật.",
        "From then on, every push updates it.",
        [[`1. Point shop.example.com (A record) to the server
2. Projects > New > choose the Git repository
3. Build pack: Nixpacks, Dockerfile or Docker Compose
4. Domain: https://shop.example.com
5. Add environment variables, then Deploy`, "", "text"]]],
      ["Dùng Docker Compose", "With Docker Compose",
        "Không cần mở cổng, Coolify tự nối tên miền vào service.",
        "No ports to open, as Coolify connects the domain to the service.",
        [[`services:
  web:
    build: .
    environment:
      DATABASE_URL: postgres://shop:\${DB_PASSWORD}@db:5432/shop
    depends_on: [db]
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: shop
      POSTGRES_DB: shop
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes: [db-data:/var/lib/postgresql/data]
volumes:
  db-data:`, "", "yaml"]]]
    ]]
];
