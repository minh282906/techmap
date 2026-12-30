LESSONS["vscodium"] = [
    ["Dùng VSCodium", "Using VSCodium", [
      ["Cài và chuyển từ VS Code", "Installing and moving from VS Code",
        "Cùng mã nguồn với VS Code nhưng build không có telemetry và nhãn hiệu Microsoft. Setting và phím tắt chép sang là dùng được.",
        "It's the same source as VS Code, built without Microsoft telemetry and branding. Copy your settings and keybindings across and they work.",
        [[`winget install -e --id VSCodium.VSCodium
brew install --cask vscodium
code --list-extensions > extensions.txt
xargs -n1 codium --install-extension < extensions.txt`, "", "sh"]]],
      ["Extension từ Open VSX", "Extensions from Open VSX",
        "VSCodium lấy extension từ Open VSX. Một số extension của Microsoft như Pylance, Remote SSH, C# Dev Kit chỉ được cấp phép cho VS Code. Thường có bản thay thế, ví dụ basedpyright. File `.vsix` cài tay cũng được.",
        "VSCodium uses Open VSX. Some Microsoft extensions, such as Pylance, Remote SSH and C# Dev Kit, are licensed only for VS Code. Alternatives often exist, such as basedpyright. You can also install a `.vsix` by hand.",
        [[`codium --install-extension detachhead.basedpyright
codium --install-extension ./my-extension.vsix`, "", "sh"]]]
    ]]
];
