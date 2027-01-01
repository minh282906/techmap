LESSONS["posthog"] = [
    ["Dùng PostHog", "Using PostHog", [
      ["Gửi sự kiện", "Sending events",
        "Khóa dự án được phép để ở trình duyệt. Gửi mã người dùng, đừng gửi mật khẩu hay số thẻ.",
        "The project key may sit in the browser. Send a user ID, never passwords or card numbers.",
        [[`import posthog from "posthog-js";

posthog.init("phc_your_project_key", {
  api_host: "https://eu.i.posthog.com",
  person_profiles: "identified_only",
  session_recording: { maskAllInputs: true },
});

posthog.identify("user_42");
posthog.capture("order_completed", { items: 3, payment: "card" });

// on logout
posthog.reset();`, "", "js"]]],
      ["Bật tính năng cho một phần người dùng", "Turning on a feature for some users",
        "Đổi tỉ lệ trên trang quản lý, không phải đăng lại app.",
        "Change the share in the dashboard without releasing again.",
        [[`posthog.onFeatureFlags(() => {
  if (posthog.isFeatureEnabled("new-checkout")) {
    showNewCheckout();
  } else {
    showOldCheckout();
  }
});`, "", "js"]]],
      ["Đọc phễu", "Reading a funnel",
        "Tìm bước rơi nhiều nhất rồi xem lại màn hình của những người bỏ ở đó.",
        "Find the biggest drop, then watch replays of people who left there.",
        [[`view_product      1000   100%
add_to_cart        300    30%
start_checkout     240    24%
order_completed     60     6%   <- 3 in 4 leave here: look at this step`, "", "text"]]]
    ]]
];
