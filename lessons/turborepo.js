LESSONS["turborepo"] = [
    ["Dùng Turborepo", "Using Turborepo", [
      ["Tạo monorepo", "Creating a monorepo",
        "App để trong `apps`, phần dùng chung để trong `packages`.",
        "Apps go in `apps` and shared parts in `packages`.",
        [[`npx create-turbo@latest

# or add it to an existing workspace
npm install turbo --save-dev`, "", "sh"],
        [`apps/web          a Next.js site
apps/docs         another site
packages/ui       shared components
packages/config   shared settings
turbo.json`, "", "text"]]],
      ["Khai báo việc", "Declaring tasks",
        "`^build` là build các gói phụ thuộc trước. `outputs` là thứ cần lưu lại.",
        "`^build` builds dependencies first. `outputs` is what gets cached.",
        [[`{
  "$schema": "https://turborepo.com/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"],
      "env": ["API_URL"]
    },
    "test": { "dependsOn": ["^build"] },
    "dev": { "cache": false, "persistent": true }
  }
}`, "", "json"]]],
      ["Chạy đúng phần cần", "Running only what you need",
        "Chạy lần hai sẽ thấy `FULL TURBO` vì mọi thứ lấy từ cache.",
        "Run it twice and you see `FULL TURBO`, as everything came from the cache.",
        [[`npx turbo run build test
npx turbo run build --filter=web       # web and what it needs
npx turbo run test --affected          # only changed packages
npx turbo run build --dry              # show the plan`, "", "sh"]]]
    ]]
];
