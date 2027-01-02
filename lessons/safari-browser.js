LESSONS["safari-browser"] = [
    ["Thử trang trên Safari", "Testing on Safari", [
      ["Mở trang trong iPhone giả lập", "Opening a page in the iPhone simulator",
        "Cần máy Mac có Xcode. Mở Simulator trước rồi chạy lệnh.",
        "Needs a Mac with Xcode. Start Simulator, then run the command.",
        [[`open -a Simulator
xcrun simctl openurl booted http://localhost:3000`, "", "sh"]]],
      ["Thử WebKit khi không có máy Mac", "Testing WebKit without a Mac",
        "Chạy được trên Windows và Linux.",
        "Works on Windows and Linux.",
        [[`npx playwright install webkit
npx playwright open --browser=webkit --device="iPhone 15" http://localhost:3000`, "", "sh"]]]
    ]]
];
