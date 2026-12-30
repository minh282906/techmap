LESSONS["traefik"] = [
    ["Dùng Traefik", "Using Traefik", [
      ["Tự nhận container", "Discovering containers",
        "Traefik đọc label của container để tạo route, thêm service mới không cần sửa cấu hình proxy. Để `exposedbydefault=false` cho chắc.",
        "Traefik reads container labels to create routes, so new services need no proxy changes. Set `exposedbydefault=false` to be safe.",
        [[`services:
  traefik:
    image: traefik:v3
    command:
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.websecure.address=:443
      - --certificatesresolvers.le.acme.tlschallenge=true
      - --certificatesresolvers.le.acme.email=admin@example.com
      - --certificatesresolvers.le.acme.storage=/acme/acme.json
    ports: ["443:443"]
    volumes: ["/var/run/docker.sock:/var/run/docker.sock:ro", "acme:/acme"]
  api:
    image: ghcr.io/an/shop:1.2.0
    labels:
      - traefik.enable=true
      - traefik.http.routers.api.rule=Host(\`shop.example.com\`)
      - traefik.http.routers.api.tls.certresolver=le
      - traefik.http.services.api.loadbalancer.server.port=3000
volumes:
  acme:`, ""]]],
      ["Middleware", "Middleware",
        "Middleware đứng giữa router và service: cắt tiền tố, giới hạn tần suất, đăng nhập. Khai một lần rồi gắn vào nhiều router.",
        "Middleware sits between router and service: prefix stripping, rate limits, authentication. Define it once and attach it to many routers.",
        [[`labels:
  - traefik.http.middlewares.api-strip.stripprefix.prefixes=/api
  - traefik.http.middlewares.api-limit.ratelimit.average=50
  - traefik.http.routers.api.middlewares=api-strip,api-limit`, ""]]],
      ["Khi route không chạy", "When a route doesn't work",
        "Xem dashboard hoặc log để biết router có được nhận không. Lỗi hay gặp: container khác mạng Docker, hoặc sai cổng. Không mở dashboard và Docker socket ra ngoài.",
        "Check the dashboard or logs to see whether the router was picked up. Common causes are a different Docker network or a wrong port. Never expose the dashboard or the Docker socket publicly.",
        [[`docker compose logs traefik | grep -i error
docker network inspect shop_default
curl -kI --resolve shop.example.com:443:127.0.0.1 https://shop.example.com`, "", "sh"]]]
    ]]
];
