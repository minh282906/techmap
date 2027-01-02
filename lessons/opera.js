LESSONS["opera"] = [
    ["Opera với người làm web", "Opera for web developers", [
      ["Nhận ra các trình duyệt cùng nhân", "Telling Chromium browsers apart",
        "Chỉ nên dùng để thống kê. Muốn bật tắt tính năng thì kiểm tra chính tính năng đó.",
        "Use this for statistics only. To switch features on or off, test for the feature itself.",
        [[`const ua = navigator.userAgent;
const name = ua.includes('OPR/') ? 'Opera'
  : ua.includes('Edg/') ? 'Edge'
  : ua.includes('Chrome/') ? 'Chrome or other Chromium'
  : 'Other';

// Better for features:
const canShare = 'share' in navigator;`, "", "js"]]],
      ["Nhẹ máy khi người dùng chơi game", "Being light while users play",
        "Dừng hoạt họa khi tab bị ẩn, trình duyệt nào cũng được lợi.",
        "Pause animation in hidden tabs. Every browser benefits.",
        [[`document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAnimation();
  else startAnimation();
});`, "", "js"]]]
    ]]
];
