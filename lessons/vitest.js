LESSONS["vitest"] = [
    ["Dùng Vitest", "Using Vitest", [
      ["Viết test", "Writing tests",
        "API gần giống Jest, dùng chung cấu hình với Vite nên hiểu sẵn TypeScript, JSX và alias.",
        "The API is close to Jest and shares Vite's config, so TypeScript, JSX and aliases already work.",
        [[`import { expect, test, vi } from "vitest";
import { debounce } from "./debounce";

test("runs once after the delay", () => {
  vi.useFakeTimers();
  const fn = vi.fn();
  const run = debounce(fn, 100);
  run(); run();
  vi.advanceTimersByTime(100);
  expect(fn).toHaveBeenCalledTimes(1);
  vi.useRealTimers();
});`, ""]]],
      ["Test component", "Testing components",
        "Chạy trong `jsdom` cùng Testing Library. Tìm phần tử theo vai trò và nhãn như người dùng thấy, không theo class.",
        "Run in `jsdom` with Testing Library. Find elements by role and label, as users do, not by class.",
        [[`// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("counts clicks", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Count: 1")).toBeTruthy();
});`, ""]]],
      ["Cấu hình và lệnh", "Configuration and commands",
        "`vitest` ở chế độ theo dõi, `vitest run` chạy một lần cho CI.",
        "`vitest` watches for changes; `vitest run` runs once for CI.",
        [[`import { defineConfig } from "vitest/config";
export default defineConfig({
  test: { setupFiles: "./test/setup.ts", coverage: { provider: "v8", thresholds: { lines: 80 } } }
});`, ""],
        [`npx vitest
npx vitest run --coverage
npx vitest --ui`, "", "sh"]]]
    ]]
];
