LESSONS["docker"] = [
    ["Image và container", "Images and containers", [
      ["Chạy container", "Running containers",
        "Image là bản mẫu chỉ đọc, container là tiến trình chạy từ image. `-p 127.0.0.1:...` chỉ mở cổng cho máy mình, còn `-p 5432:5432` mở ra mọi địa chỉ mạng.",
        "An image is a read-only template and a container is a process started from it. `-p 127.0.0.1:...` exposes a port only locally, while `-p 5432:5432` opens it on every interface.",
        [[`docker run -d --name db -p 127.0.0.1:5432:5432 -e POSTGRES_PASSWORD=dev -v pgdata:/var/lib/postgresql postgres:18
docker logs -f db
docker exec -it db psql -U postgres
docker stop db && docker rm db`, "", "sh"]]],
      ["Dockerfile", "Dockerfile",
        "Mỗi lệnh tạo một layer được cache. Chép file dependency trước rồi mới chép code, sửa code sẽ không phải cài lại. Multi-stage giữ image cuối nhỏ, và chạy bằng user thường thay vì root.",
        "Each instruction is a cached layer. Copy dependency files before the code so code edits don't trigger a reinstall. Multi-stage builds keep the final image small, and run as a normal user instead of root.",
        [[`FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`, ""]]],
      ["Volume và .dockerignore", "Volumes and .dockerignore",
        "Dữ liệu trong container mất khi xóa container, nên để ở volume. `.dockerignore` giữ `node_modules` và khóa bí mật ngoài image.",
        "Data inside a container goes away with it, so keep it in a volume. `.dockerignore` keeps `node_modules` and secrets out of the image.",
        [[`node_modules
dist
.git
.env*`, ""],
        [`docker volume ls
docker system df
docker image prune`, "", "sh"]]]
    ]],
    ["Compose và production", "Compose and production", [
      ["Docker Compose", "Docker Compose",
        "Các service gọi nhau bằng tên, ở đây `api` nối tới host `db`. `depends_on` kèm `service_healthy` chờ tới khi database sẵn sàng thật.",
        "Services reach each other by name: here `api` connects to host `db`. `depends_on` with `service_healthy` waits until the database is really ready.",
        [[`services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://postgres:dev@db:5432/postgres
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:18
    environment: { POSTGRES_PASSWORD: dev }
    volumes: ["pgdata:/var/lib/postgresql"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
volumes:
  pgdata:`, ""],
        [`docker compose up -d --build
docker compose logs -f api
docker compose down`, "", "sh"]]],
      ["Dừng đúng cách và bí mật khi build", "Clean shutdown and build secrets",
        "Dùng `CMD` dạng mảng để app nhận được SIGTERM. Không truyền token qua `ARG` vì nó nằm lại trong lịch sử image, dùng secret mount.",
        "Use the array form of `CMD` so the app receives SIGTERM. Don't pass tokens through `ARG`, since they stay in the image history; use a secret mount.",
        [[`RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`, ""],
        [`docker build --secret id=npmrc,src=$HOME/.npmrc -t shop:1.2.0 .
docker run --init --memory 512m --read-only --tmpfs /tmp shop:1.2.0`, "", "sh"]]],
      ["Build nhiều kiến trúc", "Multi-platform builds",
        "Máy Mac chip ARM build ra image ARM, server x86 không chạy được. Chỉ rõ platform và gắn tag theo phiên bản, đừng chỉ dựa vào `latest`.",
        "An ARM Mac builds ARM images that x86 servers can't run. State the platform and tag by version rather than relying on `latest`.",
        [[`docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/an/shop:1.2.0 --push .
docker scout cves shop:1.2.0`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đọc một file Compose", "Reading a Compose file",
        "Với mỗi service, trả lời bốn câu: image nào, cổng mở cho ai, dữ liệu lưu ở đâu, mật khẩu từ đâu tới. File dưới đây có ba vấn đề: database mở ra Internet, dữ liệu mất khi xóa container, và mật khẩu nằm trong Git.",
        "For each service answer four questions: which image, who can reach the port, where data lives and where passwords come from. The file below has three problems: the database is open to the Internet, data disappears with the container and the password sits in Git.",
        [[`services:
  db:
    image: postgres:latest          # which version tomorrow?
    ports: ["5432:5432"]            # open on every interface
    environment:
      POSTGRES_PASSWORD: admin123   # committed to Git
    # no volume: data is lost with the container`, ""],
        [`services:
  db:
    image: postgres:18
    ports: ["127.0.0.1:5432:5432"]
    env_file: .env                  # listed in .gitignore
    volumes: ["pgdata:/var/lib/postgresql"]
volumes:
  pgdata:`, ""]]],
      ["Lệnh xóa dữ liệu", "Commands that delete data",
        "AI hay đề nghị `down -v` hoặc `system prune` để \"làm sạch rồi thử lại\". Chữ `-v` xóa volume, tức là xóa cả database. Xem danh sách trước khi đồng ý.",
        "AI often suggests `down -v` or `system prune` to \"clean up and retry\". The `-v` deletes volumes, which means the database. Look at the list before agreeing.",
        [[`docker compose down           # containers only, data stays
docker compose down -v        # deletes the volumes too
docker volume ls
docker run --rm -v shop_pgdata:/data -v .:/out alpine tar czf /out/pgdata.tgz /data`, "", "sh"]]],
      ["Container không chạy", "When a container won't start",
        "Trước khi sửa Dockerfile theo cảm tính, lấy đủ thông tin: mã thoát và log. 137 là hết bộ nhớ hoặc bị kill, 127 là không thấy lệnh, 126 là không có quyền chạy.",
        "Before editing the Dockerfile by guesswork, collect the facts: the exit code and the logs. 137 means out of memory or killed, 127 command not found, and 126 not executable.",
        [[`docker ps -a --format "{{.Names}} {{.Status}}"
docker logs --tail 50 api
docker inspect api --format "{{.State.ExitCode}} {{.State.OOMKilled}}"
docker run --rm -it --entrypoint sh shop`, "", "sh"]]]
    ]]
];
