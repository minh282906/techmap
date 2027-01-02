LESSONS["brave"] = [
    ["Brave với người làm web", "Brave for web developers", [
      ["Trang vẫn chạy khi bị chặn script", "Surviving blocked scripts",
        "Nút vẫn phải hoạt động dù thư viện đo lường không tải được.",
        "Buttons must keep working even when the analytics library never loads.",
        [[`function track(name, data) {
  // window.analytics is missing when a blocker is on
  window.analytics?.track(name, data);
}

buyButton.addEventListener('click', () => {
  track('buy_click', { sku: 'A-42' });
  startCheckout();
});`, "", "js"]]],
      ["Nhận biết Brave khi cần sửa lỗi", "Detecting Brave when debugging",
        "Brave khai mình là Chrome trong user agent. Chỉ dùng cách này để ghi log lỗi.",
        "Brave reports itself as Chrome in the user agent. Use this only for error logs.",
        [[`const isBrave = Boolean(await navigator.brave?.isBrave?.());
console.log({ isBrave });`, "", "js"]]]
    ]]
];
