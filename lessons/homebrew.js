LESSONS["homebrew"] = [
    ["Dùng Homebrew", "Using Homebrew", [
      ["Formula và cask", "Formulae and casks",
        "Formula là công cụ dòng lệnh, cask là app có giao diện. Trên Mac chip Apple, Homebrew nằm ở `/opt/homebrew`.",
        "Formulae are command-line tools and casks are GUI apps. On Apple silicon, Homebrew lives in `/opt/homebrew`.",
        [[`brew install ripgrep
brew install --cask visual-studio-code
brew update && brew upgrade
brew info postgresql@17
brew uninstall ripgrep && brew autoremove`, "", "sh"]]],
      ["Dịch vụ chạy nền", "Background services",
        "`brew services` khởi động database và để nó tự chạy khi đăng nhập.",
        "`brew services` starts databases and keeps them running at login.",
        [[`brew services start postgresql@17
brew services list
brew services stop postgresql@17`, "", "sh"]]],
      ["Brewfile", "Brewfile",
        "Ghi mọi thứ đã cài vào `Brewfile`, sang máy mới chỉ cần một lệnh.",
        "Record everything you've installed in a `Brewfile`, and a new machine takes one command.",
        [[`brew bundle dump --file=Brewfile
brew bundle install --file=Brewfile
brew cleanup
brew doctor`, "", "sh"]]]
    ]]
];
