LESSONS["jest"] = [
    ["Dùng Jest", "Using Jest", [
      ["Test và matcher", "Tests and matchers",
        "`toBe` so bằng `Object.is`, `toEqual` so nội dung. Test bất đồng bộ phải `await`, nếu quên thì test luôn qua.",
        "`toBe` compares with `Object.is` and `toEqual` by content. `await` async assertions; forget it and the test always passes.",
        [[`describe("cart", () => {
  test("adds up prices", () => {
    expect(total([{ price: 2 }, { price: 3 }])).toBe(5);
  });
  test.each([[0, "0.00"], [1.5, "1.50"]])("formats %p", (value, text) => {
    expect(format(value)).toBe(text);
  });
  test("rejects an unknown id", async () => {
    await expect(load("nope")).rejects.toThrow("Not found");
  });
});`, ""]]],
      ["Mock", "Mocks",
        "`jest.fn` ghi lại lần gọi, `jest.mock` thay cả module. Chỉ giả phần ở ranh giới như mạng và thời gian, giả quá nhiều thì test không còn ý nghĩa.",
        "`jest.fn` records calls and `jest.mock` replaces a module. Fake only the edges, such as network and time; too many mocks make a test meaningless.",
        [[`jest.mock("./mailer");
const { send } = require("./mailer");

test("emails the buyer", async () => {
  send.mockResolvedValue({ ok: true });
  await checkout({ email: "an@example.com" });
  expect(send).toHaveBeenCalledWith("an@example.com", expect.any(String));
});
afterEach(() => jest.clearAllMocks());`, ""]]],
      ["Dòng lệnh", "Command line",
        "`--watch` chỉ chạy test liên quan tới file vừa sửa. Kiểm tra kỹ snapshot trước khi cập nhật bằng `-u`.",
        "`--watch` runs only tests related to changed files. Review snapshots before updating them with `-u`.",
        [[`npx jest --watch
npx jest cart -t "adds up"
npx jest --coverage
npx jest -u`, "", "sh"]]]
    ]]
];
