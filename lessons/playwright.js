LESSONS["playwright"] = [
    ["Dùng Playwright", "Using Playwright", [
      ["Locator và kiểm tra", "Locators and assertions",
        "Locator tự chờ phần tử sẵn sàng. `expect` của Playwright thử lại tới khi đúng hoặc hết giờ, nên không cần chờ bằng số giây cố định.",
        "Locators wait for elements to be ready. Playwright's `expect` retries until it passes or times out, so there's no need for fixed sleeps.",
        [[`import { expect, test } from "@playwright/test";

test("user can sign in", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("an@example.com");
  await page.getByLabel("Password").fill("test-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});`, ""]]],
      ["Giả API", "Mocking APIs",
        "`page.route` chặn request để thử trạng thái khó tạo như lỗi 500. Dùng `request` để chuẩn bị dữ liệu nhanh hơn bấm qua giao diện.",
        "`page.route` intercepts requests to reach hard states such as a 500. Use `request` to set up data faster than clicking through the UI.",
        [[`test("shows an error", async ({ page }) => {
  await page.route("**/api/orders", (route) => route.fulfill({ status: 500 }));
  await page.goto("/orders");
  await expect(page.getByRole("alert")).toContainText("Try again");
});`, ""]]],
      ["Cấu hình và gỡ lỗi", "Configuration and debugging",
        "Trace ghi lại từng bước, DOM và mạng, mở ra xem được lỗi xảy ra trên CI.",
        "Traces record every step, the DOM and the network, so you can inspect failures that happened in CI.",
        [[`export default defineConfig({
  use: { baseURL: "http://localhost:3000", trace: "on-first-retry" },
  retries: process.env.CI ? 2 : 0,
  webServer: { command: "npm run start", url: "http://localhost:3000", reuseExistingServer: !process.env.CI },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }, { name: "mobile", use: devices["Pixel 7"] }]
});`, ""],
        [`npx playwright test --ui
npx playwright codegen http://localhost:3000
npx playwright show-trace trace.zip`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Test luôn xanh", "Tests that always pass",
        "Thiếu `await` trước `expect` thì test kết thúc trước khi kiểm tra xong. Cách thử chắc nhất: cố ý làm hỏng tính năng, test phải đỏ. Không đỏ thì test đó không có tác dụng.",
        "Without `await` before `expect`, the test ends before the check finishes. The surest way to know is to break the feature on purpose: the test must fail. If it doesn't, it's useless.",
        [[`expect(page.getByText("Saved")).toBeVisible();          // never checked
await expect(page.getByText("Saved")).toBeVisible();

if (await page.getByText("Error").isVisible()) { }      // checks once, no waiting
await expect(page.getByText("Error")).toBeHidden();`, ""]]],
      ["Chờ bằng số giây", "Waiting by the clock",
        "`wait_for_timeout` làm test chậm khi máy nhanh và hỏng khi máy chậm. `expect` tự chờ tới khi đúng. Ví dụ này chạy thật với một trang hiện chữ sau 0,3 giây.",
        "`wait_for_timeout` is slow on fast machines and fails on slow ones. `expect` waits until the condition holds. This ran against a page that shows its text after 0.3 seconds.",
        [[`from playwright.sync_api import expect, sync_playwright

page_html = "<p></p><script>setTimeout(() => document.querySelector('p').textContent = 'Saved', 300)</script>"
with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page()
    page.set_content(page_html)
    print("right away:", page.get_by_text("Saved").count())
    expect(page.get_by_text("Saved")).to_be_visible()
    print("after expect:", page.get_by_text("Saved").count())
    browser.close()`, `right away: 0
after expect: 1`]]],
      ["Selector dễ gãy", "Brittle selectors",
        "`codegen` và AI hay sinh selector theo vị trí hoặc class. Đổi giao diện một chút là hỏng cả loạt test. Tìm theo vai trò và nhãn thì test còn báo luôn khi trang thiếu nhãn.",
        "`codegen` and AI often produce selectors based on position or class. A small design change breaks many tests. Finding by role and label also tells you when a label is missing.",
        [[`page.locator("div.css-1x2y3 > div:nth-child(3) > button")   // breaks often
page.getByRole("button", { name: "Save" })
page.getByRole("row", { name: "An" }).getByRole("button", { name: "Delete" })`, ""]]]
    ]]
];
