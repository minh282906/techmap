LESSONS["caddy"] = [
    ["Dùng Caddy", "Using Caddy", [
      ["Caddyfile", "The Caddyfile",
        "Ghi tên miền là Caddy tự xin và gia hạn chứng chỉ. DNS phải trỏ đúng, cổng 80 và 443 phải mở.",
        "Name a domain and Caddy gets and renews its certificate. DNS must point to the server and ports 80 and 443 must be open.",
        [[`shop.example.com {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3000
}

docs.example.com {
	root * /srv/docs
	file_server
}`, ""]]],
      ["Chia route và header", "Routing and headers",
        "`handle_path` cắt tiền tố trước khi chuyển tiếp, `handle` thì giữ nguyên. App một trang dùng `try_files`.",
        "`handle_path` strips the prefix before proxying and `handle` keeps it. Single-page apps use `try_files`.",
        [[`example.com {
	header Strict-Transport-Security max-age=31536000
	handle_path /api/* {
		reverse_proxy api1:3000 api2:3000 {
			health_uri /health
		}
	}
	handle {
		root * /srv/app
		try_files {path} /index.html
		file_server
	}
}`, ""]]],
      ["Chạy và kiểm tra", "Running and checking",
        "Reload không làm rớt kết nối. Giữ thư mục dữ liệu của Caddy khi chạy bằng Docker, nếu mất thì phải xin lại chứng chỉ và dễ chạm giới hạn.",
        "Reloads don't drop connections. Persist Caddy's data folder in Docker, or it requests certificates again and may hit rate limits.",
        [[`caddy validate --config /etc/caddy/Caddyfile
caddy fmt --overwrite /etc/caddy/Caddyfile
sudo systemctl reload caddy
caddy reverse-proxy --from localhost:8443 --to localhost:3000`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đọc từng dòng", "Reading line by line",
        "Cấu hình này chặn trang quản trị từ Internet, giới hạn dung lượng tải lên rồi chuyển vào app. Lưu ý: chặn ở Caddy chỉ có tác dụng khi app nghe ở `127.0.0.1`. Nếu app nghe ở `0.0.0.0:8000` thì ai cũng vào thẳng được.",
        "This config hides the admin page from the Internet, limits upload size and proxies to the app. Note that blocking in Caddy only works if the app listens on `127.0.0.1`. If it listens on `0.0.0.0:8000`, anyone can go straight to it.",
        [[`shop.example.com {
	respond /admin/* 404
	request_body {
		max_size 20MB
	}
	reverse_proxy 127.0.0.1:8000
}`, ""],
        [`curl -I https://shop.example.com/admin/
sudo ss -tlnp | grep 8000`, "", "sh"]]],
      ["Đường dẫn không khớp", "Paths that don't match",
        "`/admin/*` không khớp `/admin` không có dấu gạch chéo cuối, nên khai cả hai. App chạy sau proxy còn phải tin header `X-Forwarded-Proto`, nếu không sẽ tạo link `http`. Với Django là hai dòng dưới.",
        "`/admin/*` doesn't match `/admin` with no trailing slash, so list both. An app behind a proxy must also trust `X-Forwarded-Proto`, or it creates `http` links. In Django that's the two lines below.",
        [[`@admin path /admin /admin/*
respond @admin 404`, ""],
        [`SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
CSRF_TRUSTED_ORIGINS = ["https://shop.example.com"]`, ""]]]
    ]]
];
