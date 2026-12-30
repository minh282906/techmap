LESSONS["xcode"] = [
    ["Dùng Xcode", "Using Xcode", [
      ["Target, scheme, ký app", "Targets, schemes, signing",
        "Target là một sản phẩm, scheme chọn cách build, chạy, test. Bật Automatically manage signing và chọn team là chạy được trên iPhone của mình, kể cả tài khoản miễn phí.",
        "A target is a product and a scheme chooses how to build, run and test. Turn on Automatically manage signing and pick a team to run on your own iPhone, even with a free account.",
        [[`Cmd+R          run              Cmd+B          build
Cmd+U          test             Cmd+Shift+O    open quickly
Cmd+Shift+K    clean            Cmd+Ctrl+E     edit all in scope`, "", "text"]]],
      ["Debug và Instruments", "Debugging and Instruments",
        "Lệnh `po` trong LLDB in object. Time Profiler tìm chỗ tốn CPU, Leaks tìm bộ nhớ không được giải phóng. Bật Thread Sanitizer trong scheme để bắt data race.",
        "`po` in LLDB prints an object. Time Profiler finds CPU hot spots and Leaks finds memory that's never freed. Enable Thread Sanitizer in the scheme to catch data races.",
        [[`(lldb) po user
(lldb) expression count = 5
(lldb) bt`, ""]]],
      ["Dòng lệnh", "Command line",
        "CI dùng `xcodebuild`. `simctl` điều khiển simulator.",
        "CI uses `xcodebuild`, and `simctl` controls simulators.",
        [[`xcodebuild test -scheme Shop -destination 'platform=iOS Simulator,name=iPhone 17'
xcodebuild archive -scheme Shop -archivePath build/Shop.xcarchive
xcrun simctl list devices booted
xcrun simctl openurl booted "shop://cart"`, "", "sh"]]]
    ]]
];
