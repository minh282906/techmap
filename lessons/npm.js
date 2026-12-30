LESSONS["npm"] = [
    ["Dùng npm", "Using npm", [
      ["Dependency và lock file", "Dependencies and the lock file",
        "`^1.2.0` nhận mọi bản 1.x mới hơn. `package-lock.json` ghi đúng bản đã cài và phải commit. CI dùng `npm ci` để cài đúng theo lock.",
        "`^1.2.0` accepts any newer 1.x. `package-lock.json` records exact versions and must be committed. CI uses `npm ci` to install exactly the lock.",
        [[`npm install express
npm install --save-dev vitest
npm ci
npm outdated
npm ls react`, "", "sh"]]],
      ["Script", "Scripts",
        "Lệnh trong `scripts` thấy được các binary trong `node_modules/.bin`. Tham số đặt sau `--`.",
        "Commands in `scripts` can see binaries in `node_modules/.bin`. Pass arguments after `--`.",
        [[`{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "test": "vitest run"
  },
  "engines": { "node": ">=22" }
}`, ""],
        [`npm run dev -- --port 4000
npx create-vite@latest`, "", "sh"]]],
      ["An toàn và xuất bản", "Safety and publishing",
        "Script cài đặt của gói chạy với quyền của bạn, nên xem kỹ gói lạ. `npm pack --dry-run` cho biết chính xác file nào sẽ được đưa lên.",
        "Package install scripts run with your permissions, so look closely at unfamiliar packages. `npm pack --dry-run` lists exactly which files would be published.",
        [[`npm audit
npm ci --ignore-scripts
npm version minor
npm pack --dry-run
npm publish --access public`, "", "sh"]]]
    ]]
];
