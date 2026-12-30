LESSONS["apache"] = [
    ["Dùng Apache HTTP Server", "Using Apache HTTP Server", [
      ["Virtual host", "Virtual hosts",
        "Một server phục vụ nhiều tên miền. Trên Debian, bật site bằng `a2ensite`, bật module bằng `a2enmod`.",
        "One server hosts many domains. On Debian, enable sites with `a2ensite` and modules with `a2enmod`.",
        [[`<VirtualHost *:80>
    ServerName shop.example.com
    DocumentRoot /srv/shop/public
    <Directory /srv/shop/public>
        AllowOverride None
        Require all granted
        FallbackResource /index.php
    </Directory>
    <FilesMatch "\\.php$">
        SetHandler "proxy:unix:/run/php/php-fpm.sock|fcgi://localhost"
    </FilesMatch>
</VirtualHost>`, ""],
        [`sudo a2enmod proxy_fcgi headers
sudo a2ensite shop && sudo apachectl configtest && sudo systemctl reload apache2`, "", "sh"]]],
      [".htaccess và rewrite", ".htaccess and rewrites",
        "`.htaccess` tiện cho shared hosting nhưng bị đọc lại ở mỗi request. Quản lý được server thì đưa rule vào virtual host.",
        "`.htaccess` is handy on shared hosting but is read on every request. If you control the server, move rules into the virtual host.",
        [[`RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

<FilesMatch "^\\.env">
    Require all denied
</FilesMatch>`, ""]]],
      ["Reverse proxy và MPM", "Reverse proxy and MPMs",
        "Dùng MPM `event` cùng PHP-FPM thay cho `mod_php` để chịu nhiều kết nối hơn.",
        "Use the `event` MPM with PHP-FPM instead of `mod_php` to handle more connections.",
        [[`ProxyPreserveHost On
ProxyPass        /api/ http://127.0.0.1:3000/
ProxyPassReverse /api/ http://127.0.0.1:3000/`, ""],
        [`apachectl -V | grep MPM
apachectl -S`, "", "sh"]]]
    ]]
];
