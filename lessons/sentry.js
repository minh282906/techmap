LESSONS["sentry"] = [
    ["Dùng Sentry", "Using Sentry", [
      ["Gửi lỗi", "Sending errors",
        "Khởi tạo sớm nhất có thể. DSN được phép công khai. Ghi `release` để biết lỗi bắt đầu từ bản nào.",
        "Initialise as early as possible. The DSN may be public. Set `release` to see which version introduced an error.",
        [[`import * as Sentry from "@sentry/browser";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  release: import.meta.env.VITE_COMMIT,
  environment: import.meta.env.MODE,
  tracesSampleRate: 0.1,
  beforeSend(event) {
    if (event.request?.headers) delete event.request.headers.Authorization;
    return event;
  }
});`, ""]]],
      ["Thêm ngữ cảnh", "Adding context",
        "Tag để lọc, context để đọc. Chỉ gửi id người dùng, không gửi email hay dữ liệu nhạy cảm nếu không cần.",
        "Tags are for filtering and context for reading. Send only a user id, not emails or sensitive data, unless you must.",
        [[`Sentry.setUser({ id: user.id });
Sentry.setTag("plan", user.plan);
try {
  await checkout(cart);
} catch (error) {
  Sentry.captureException(error, { extra: { cartId: cart.id } });
  throw error;
}`, ""]]],
      ["Source map", "Source maps",
        "Thiếu source map thì stack trace chỉ là code đã nén. Tải lên lúc build rồi xóa khỏi bản deploy.",
        "Without source maps, stack traces show minified code. Upload them at build time and drop them from the deployment.",
        [[`npx sentry-cli sourcemaps inject dist
npx sentry-cli sourcemaps upload --release "$COMMIT" dist
find dist -name "*.map" -delete`, "", "sh"]]]
    ]]
];
