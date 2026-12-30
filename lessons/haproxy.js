LESSONS["haproxy"] = [
    ["Dùng HAProxy", "Using HAProxy", [
      ["Frontend và backend", "Frontends and backends",
        "Frontend nhận kết nối, ACL chọn backend, backend chia tải và kiểm tra sức khỏe từng server.",
        "Frontends accept connections, ACLs pick a backend, and backends balance load and health-check servers.",
        [[`defaults
    mode http
    timeout connect 5s
    timeout client 30s
    timeout server 30s

frontend web
    bind :443 ssl crt /etc/haproxy/certs/ alpn h2,http/1.1
    acl is_api path_beg /api
    use_backend api if is_api
    default_backend site

backend api
    balance leastconn
    option httpchk GET /health
    server api1 10.0.0.11:3000 check
    server api2 10.0.0.12:3000 check`, ""]]],
      ["Chia tải TCP", "TCP load balancing",
        "Chế độ `tcp` dùng cho database và giao thức khác HTTP. Server có `backup` chỉ nhận khi server chính hỏng.",
        "`tcp` mode serves databases and other non-HTTP protocols. A `backup` server takes over only when the main ones fail.",
        [[`listen postgres
    bind :5432
    mode tcp
    option pgsql-check user haproxy
    server db1 10.0.0.21:5432 check
    server db2 10.0.0.22:5432 check backup`, ""]]],
      ["Theo dõi và rút server", "Monitoring and draining",
        "Rút server về trạng thái `drain` trước khi bảo trì để kết nối cũ chạy xong. Lệnh gửi qua runtime socket, không cần reload.",
        "Set a server to `drain` before maintenance so existing connections finish. Commands go through the runtime socket with no reload.",
        [[`haproxy -c -f /etc/haproxy/haproxy.cfg
echo "show stat" | sudo socat stdio /run/haproxy/admin.sock | cut -d, -f1,2,18
echo "set server api/api1 state drain" | sudo socat stdio /run/haproxy/admin.sock`, "", "sh"]]]
    ]]
];
