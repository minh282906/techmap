LESSONS["apt"] = [
    ["Dùng APT", "Using APT", [
      ["Cài và cập nhật", "Installing and updating",
        "`update` chỉ tải danh sách gói, `upgrade` mới nâng cấp. `purge` xóa cả file cấu hình.",
        "`update` only refreshes the package lists; `upgrade` installs newer versions. `purge` also removes config files.",
        [[`sudo apt update && sudo apt upgrade
sudo apt install nginx
apt search postgres
apt show nginx
sudo apt purge nginx && sudo apt autoremove`, "", "sh"]]],
      ["Tra cứu và giữ phiên bản", "Inspecting and holding versions",
        "`apt policy` cho biết có những bản nào và đến từ kho nào. `hold` giữ nguyên một gói khi nâng cấp cả máy.",
        "`apt policy` shows available versions and where they come from. `hold` keeps a package back during upgrades.",
        [[`apt policy nginx
sudo apt install nginx=1.24.0-2ubuntu7
sudo apt-mark hold nginx
dpkg -L nginx              # files it installed
dpkg -S /usr/sbin/nginx    # package owning a file`, "", "sh"]]],
      ["Kho ngoài và script", "Extra repositories and scripts",
        "Gắn khóa riêng cho từng kho bằng `signed-by`. Trong script và Dockerfile dùng `apt-get` vì giao diện ổn định, rồi xóa danh sách để image nhỏ.",
        "Bind each repository to its own key with `signed-by`. In scripts and Dockerfiles use `apt-get`, whose interface is stable, and remove the lists to keep images small.",
        [[`# /etc/apt/sources.list.d/example.sources
Types: deb
URIs: https://packages.example.com/apt
Suites: stable
Components: main
Signed-By: /etc/apt/keyrings/example.gpg`, ""],
        [`apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*`, "", "sh"]]]
    ]]
];
