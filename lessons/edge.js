LESSONS["edge"] = [
    ["Edge cho người làm web", "Edge for web developers", [
      ["Chạy test tự động trên Edge", "Running tests on Edge",
        "Playwright dùng bản Edge đã cài trên máy nhờ `channel`.",
        "Playwright uses the Edge installed on your machine through `channel`.",
        [[`import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } }
  ]
});`, "", "ts"]]],
      ["Mở trang cũ bằng IE mode", "Opening an old site in IE mode",
        "Chỉ dùng cho trang nội bộ bạn biết rõ, vì nhân cũ kém an toàn hơn.",
        "Use it only for internal sites you know, because the old engine is less secure.",
        [[`Settings > Default browser
  Allow sites to be reloaded in Internet Explorer mode: Allow
  Restart the browser

Open the site, then menu ... > Reload in Internet Explorer mode`, "", "text"]]]
    ]]
];
