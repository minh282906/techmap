LESSONS["nginx"] = [
    ["Dùng Nginx", "Using Nginx", [
      ["Reverse proxy", "Reverse proxy",
        "Nginx nhận HTTPS rồi chuyển vào app chạy ở localhost. Truyền header để app biết địa chỉ thật và giao thức gốc.",
        "Nginx takes HTTPS and forwards to an app on localhost. Pass headers so the app knows the real address and original protocol.",
        [[`server {
    listen 443 ssl;
    http2 on;
    server_name shop.example.com;
    ssl_certificate     /etc/letsencrypt/live/shop.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/shop.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`, ""]]],
      ["File tĩnh và location", "Static files and location",
        "`=` khớp chính xác, `^~` ưu tiên tiền tố, `~` là regex, còn lại lấy tiền tố dài nhất. Có dấu `/` ở cuối `proxy_pass` thì phần tiền tố bị cắt đi.",
        "`=` matches exactly, `^~` prefers a prefix, `~` is a regex, and otherwise the longest prefix wins. A trailing `/` on `proxy_pass` strips the matched prefix.",
        [[`root /srv/shop/dist;
location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
location /api/    { proxy_pass http://127.0.0.1:3000/; }
location /        { try_files $uri $uri/ /index.html; }`, ""]]],
      ["WebSocket và giới hạn request", "WebSockets and rate limits",
        "WebSocket cần chuyển header `Upgrade`. `limit_req` chặn bớt request dồn dập theo IP.",
        "WebSockets need the `Upgrade` header forwarded. `limit_req` slows bursts per IP.",
        [[`limit_req_zone $binary_remote_addr zone=login:10m rate=5r/s;

location /login { limit_req zone=login burst=10 nodelay; proxy_pass http://127.0.0.1:3000; }
location /ws {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 1h;
}`, ""]]],
      ["Kiểm tra và tìm lỗi", "Testing and troubleshooting",
        "Luôn chạy `nginx -t` trước khi reload. 502 là app không trả lời, 504 là app quá chậm, 413 là file tải lên vượt `client_max_body_size`.",
        "Always run `nginx -t` before reloading. 502 means the app isn't answering, 504 that it's too slow, and 413 that an upload exceeds `client_max_body_size`.",
        [[`sudo nginx -t && sudo systemctl reload nginx
sudo tail -f /var/log/nginx/error.log
sudo certbot --nginx -d shop.example.com
curl -I https://shop.example.com`, "", "sh"]]]
    ]]
];
