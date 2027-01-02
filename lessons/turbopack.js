LESSONS["turbopack"] = [
    ["Dùng Turbopack", "Using Turbopack", [
      ["Chạy với Next.js", "Running it with Next.js",
        "Từ Next.js 16, hai lệnh quen thuộc đã dùng Turbopack. Muốn quay về webpack thì thêm cờ.",
        "From Next.js 16 the usual two commands already use Turbopack. Add a flag to go back to webpack.",
        [[`npx next dev
npx next build

# go back to webpack
npx next dev --webpack
npx next build --webpack`, "", "sh"]]],
      ["Dùng loader của webpack", "Using a webpack loader",
        "Khai báo loader theo đuôi file trong `turbopack.rules`. Chỉ loader dùng được, plugin thì không.",
        "Map file patterns to loaders under `turbopack.rules`. Loaders work, plugins do not.",
        [[`import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.svg": { loaders: ["@svgr/webpack"], as: "*.js" }
    }
  }
};

export default nextConfig;`, "", "ts"]]],
      ["Đặt tên tắt cho thư mục, thư viện", "Aliases",
        "`resolveAlias` thay chỗ cho `resolve.alias` của webpack.",
        "`resolveAlias` takes the place of `resolve.alias` in webpack.",
        [[`const nextConfig = {
  turbopack: {
    resolveAlias: {
      underscore: "lodash"
    }
  }
};

export default nextConfig;`, "", "js"]]]
    ]]
];
