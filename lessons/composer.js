LESSONS["composer"] = [
    ["Dùng Composer", "Using Composer", [
      ["Thêm thư viện", "Adding a library",
        "`--dev` là thư viện chỉ cần lúc phát triển.",
        "`--dev` marks libraries needed only in development.",
        [[`composer init
composer require monolog/monolog
composer require --dev phpunit/phpunit`, "", "sh"]]],
      ["Dùng trong code", "Using it in code",
        "Nạp một file autoload là dùng được mọi class.",
        "Load one autoload file and every class is available.",
        [[`<?php
require __DIR__ . "/vendor/autoload.php";

use Monolog\\Handler\\StreamHandler;
use Monolog\\Logger;

$log = new Logger("app");
$log->pushHandler(new StreamHandler("app.log"));
$log->info("Started");`, "", "php"]]],
      ["install khác update", "install versus update",
        "`install` cài đúng bản đã khóa. `update` tìm bản mới rồi sửa composer.lock.",
        "`install` uses the locked versions. `update` looks for newer ones and rewrites composer.lock.",
        [[`composer install
composer update monolog/monolog
composer audit`, "", "sh"]]]
    ]]
];
