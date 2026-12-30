LESSONS["nano"] = [
    ["Dùng nano", "Using nano", [
      ["Lưu, thoát, tìm", "Save, quit, search",
        "Dấu `^` ở cuối màn hình nghĩa là `Ctrl`, `M-` nghĩa là `Alt`.",
        "The `^` at the bottom of the screen means `Ctrl`, and `M-` means `Alt`.",
        [[`Ctrl+O, Enter   save
Ctrl+X          quit
Ctrl+W          search
Ctrl+\\          replace
Ctrl+K          cut the line
Ctrl+U          paste
Alt+U           undo
Alt+E           redo`, "", "text"]]],
      ["Cấu hình nanorc", "The nanorc file",
        "Đặt trong `~/.nanorc`. Dòng `include` bật tô màu cho các ngôn ngữ có sẵn, đường dẫn có thể khác tùy distro.",
        "Put this in `~/.nanorc`. The `include` line turns on colouring for bundled languages; the path can differ between distros.",
        [[`set linenumbers
set autoindent
set tabsize 4
set tabstospaces
include "/usr/share/nano/*.nanorc"`, "", "text"]]],
      ["Sửa file hệ thống", "Editing system files",
        "`+20` mở thẳng dòng 20. `sudoedit` sửa trên bản tạm rồi mới ghi lại bằng quyền root.",
        "`+20` opens at line 20. `sudoedit` edits a temporary copy, then writes it back as root.",
        [[`export EDITOR=nano
nano -l +20 app.conf
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
sudoedit /etc/ssh/sshd_config
git config --global core.editor nano`, "", "bash"]]]
    ]]
];
