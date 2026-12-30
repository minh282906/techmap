LESSONS["podman"] = [
    ["Dùng Podman", "Using Podman", [
      ["Thay cho Docker", "In place of Docker",
        "Lệnh gần như giống hệt Docker nhưng không có daemon và chạy bằng user thường. Nên ghi đủ tên registry của image.",
        "Commands match Docker's almost exactly, with no daemon and no root. Write the full registry name of images.",
        [[`podman run -d --name web -p 8080:80 docker.io/library/nginx
podman ps
podman build -t shop .
podman machine init && podman machine start    # macOS, Windows`, "", "sh"]]],
      ["Rootless", "Rootless",
        "Root trong container được ánh xạ thành user thường ở máy chủ. Cổng dưới 1024 cần quyền. Trên máy có SELinux, thêm `:Z` khi mount để container đọc được.",
        "Root inside the container maps to a normal user on the host. Ports below 1024 need extra permission. On SELinux hosts add `:Z` to mounts so the container can read them.",
        [[`podman run --rm -v ./data:/data:Z alpine ls -l /data
podman unshare cat /proc/self/uid_map`, "", "sh"]]],
      ["Quadlet", "Quadlet",
        "Quadlet biến file `.container` thành service systemd, container tự chạy lại sau khi khởi động máy.",
        "Quadlet turns a `.container` file into a systemd service, so the container comes back after a reboot.",
        [[`# ~/.config/containers/systemd/web.container
[Container]
Image=docker.io/library/nginx:1.29
PublishPort=8080:80
[Service]
Restart=always
[Install]
WantedBy=default.target`, ""],
        [`systemctl --user daemon-reload
systemctl --user start web
loginctl enable-linger $USER`, "", "sh"]]]
    ]]
];
