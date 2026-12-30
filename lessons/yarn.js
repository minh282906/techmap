LESSONS["yarn"] = [
    ["Dùng Yarn", "Using Yarn", [
      ["Bản mới và Corepack", "Modern Yarn and Corepack",
        "Yarn 1 đã ngừng phát triển tính năng. Dự án mới dùng bản 4, khai phiên bản trong `packageManager` để cả đội giống nhau.",
        "Yarn 1 no longer gets features. New projects use version 4, with `packageManager` pinning it for the whole team.",
        [[`corepack enable
yarn init -2
yarn add express
yarn add -D vitest
yarn install --immutable`, "", "sh"]]],
      ["Plug'n'Play hay node_modules", "Plug'n'Play or node_modules",
        "PnP bỏ thư mục `node_modules` và đọc gói từ file zip, cài nhanh hơn nhưng editor và vài công cụ cần thiết lập thêm. Muốn cách cũ thì đổi một dòng.",
        "PnP drops `node_modules` and reads packages from zip files. It's faster to install, but editors and some tools need setup. One line switches back.",
        [[`# .yarnrc.yml
nodeLinker: node-modules
enableGlobalCache: true`, ""]]],
      ["Workspace", "Workspaces",
        "Gói trong cùng repo tham chiếu nhau bằng `workspace:`. `foreach` chạy lệnh ở nhiều gói, `-t` giữ đúng thứ tự phụ thuộc.",
        "Packages in the same repo refer to each other with `workspace:`. `foreach` runs a command across them, and `-t` respects dependency order.",
        [[`yarn workspace web add ui@workspace:*
yarn workspaces foreach -At run build
yarn up "@types/*"`, "", "sh"]]]
    ]]
];
