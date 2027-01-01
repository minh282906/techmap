LESSONS["gunicorn"] = [
    ["Dùng Gunicorn", "Using Gunicorn", [
      ["Chạy app", "Running an app",
        "`app:app` nghĩa là file `app.py`, biến `app`.",
        "`app:app` means the file `app.py` and the variable `app`.",
        [[`pip install gunicorn
gunicorn app:app --workers 3 --bind 127.0.0.1:8000

# Django
gunicorn mysite.wsgi:application --workers 3`, "", "sh"]]],
      ["Chạy cùng máy, tự bật lại", "Starting with the server",
        "Dùng systemd. Server khởi động lại thì app tự chạy.",
        "With systemd, the app returns after a reboot.",
        [[`# /etc/systemd/system/shop.service
[Unit]
Description=Shop
After=network.target

[Service]
User=deploy
WorkingDirectory=/srv/shop
EnvironmentFile=/srv/shop/.env
ExecStart=/srv/shop/.venv/bin/gunicorn app:app --workers 3 --bind 127.0.0.1:8000
ExecReload=/bin/kill -s HUP $MAINPID
Restart=on-failure

[Install]
WantedBy=multi-user.target`, "", "text"],
        [`sudo systemctl daemon-reload
sudo systemctl enable --now shop
journalctl -u shop -f`, "", "sh"]]],
      ["Đặt sau Nginx", "Behind Nginx",
        "Nginx lo file tĩnh và HTTPS, còn lại chuyển cho Gunicorn.",
        "Nginx handles static files and HTTPS and passes the rest on.",
        [[`server {
    listen 80;
    server_name shop.example.com;

    location /static/ { alias /srv/shop/static/; }

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`, "", "text"]]]
    ]]
];
