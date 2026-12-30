LESSONS["macos"] = [
    ["macOS cho dev", "macOS for developers", [
      ["Công cụ và khác biệt với Linux", "Tools and Linux differences",
        "Command Line Tools cho `git`, `clang`. Lệnh trên macOS là bản BSD, ví dụ `sed -i` cần thêm tham số rỗng. Muốn giống Linux thì cài bản GNU qua Homebrew.",
        "Command Line Tools provide `git` and `clang`. macOS ships BSD commands: `sed -i`, for example, needs an empty argument. Install GNU versions with Homebrew to match Linux.",
        [[`xcode-select --install
sed -i '' 's/old/new/g' file.txt
brew install coreutils gnu-sed
lsof -nP -iTCP:3000 -sTCP:LISTEN`, "", "sh"]]],
      ["Gatekeeper và quyền", "Gatekeeper and permissions",
        "App tải về bị gắn cờ quarantine. Chỉ bỏ cờ với phần mềm bạn chắc về nguồn gốc. Terminal cần quyền Full Disk Access để đọc một số thư mục.",
        "Downloaded apps carry a quarantine flag. Remove it only for software whose origin you're sure of. Terminal needs Full Disk Access to read some folders.",
        [[`xattr -l MyTool.app
xattr -d com.apple.quarantine MyTool.app
codesign -dv --verbose=2 MyTool.app
spctl --assess --verbose MyTool.app`, "", "sh"]]],
      ["launchd và thiết lập", "launchd and settings",
        "launchd chạy tác vụ nền, thay cho cron. `defaults` sửa thiết lập từ dòng lệnh.",
        "launchd runs background jobs in place of cron. `defaults` changes settings from the command line.",
        [[`defaults write com.apple.finder AppleShowAllFiles -bool true && killall Finder
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.example.backup.plist
launchctl list | grep example
caffeinate -i npm run build`, "", "sh"]]]
    ]]
];
