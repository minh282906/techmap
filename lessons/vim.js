LESSONS["vim"] = [
    ["Dùng Vim", "Using Vim", [
      ["Chế độ và di chuyển", "Modes and movement",
        "Normal để ra lệnh, Insert để gõ, Visual để chọn. Bấm `Esc` về Normal. Bản thực hành đi kèm là lệnh `vimtutor`.",
        "Normal is for commands, Insert for typing and Visual for selecting. `Esc` returns to Normal. Practise with the bundled `vimtutor`.",
        [[`i a o        insert before, after, on a new line
w b e        next word, back, end of word
0 ^ $        line start, first character, line end
gg G 42G     top, bottom, line 42
/text n N    search, next, previous
:w :q :q!    save, quit, quit without saving`, "", "text"]]],
      ["Toán tử và text object", "Operators and text objects",
        "Lệnh ghép từ động từ và phạm vi: `d` xóa, `c` sửa, `y` chép. `i` là bên trong, `a` là cả phần bao quanh. Dấu `.` lặp lại lần sửa cuối.",
        "Commands combine a verb and a range: `d` deletes, `c` changes, `y` copies. `i` means inside and `a` includes the surroundings. `.` repeats the last change.",
        [[`dw           delete to the next word
ciw          change the word under the cursor
ci"          change text inside quotes
da(          delete parentheses and contents
yap          copy a paragraph
>i{          indent a block`, "", "text"]]],
      ["Thay thế và macro", "Replace and macros",
        "Thêm `c` cuối lệnh thay thế để xác nhận từng chỗ. Macro ghi thao tác vào thanh ghi rồi chạy lại.",
        "Add `c` to a substitution to confirm each match. A macro records actions in a register and replays them.",
        [[`:%s/old/new/gc
:g/debug/d              delete lines containing debug
qa ... q                record into register a
10@a                    run it ten times`, "", "text"]]],
      ["File .vimrc", "The .vimrc file",
        "Vài dòng này đủ cho phần lớn việc sửa file trên server.",
        "A few lines cover most editing on servers.",
        [[`syntax on
filetype plugin indent on
set number relativenumber
set expandtab shiftwidth=2 tabstop=2
set ignorecase smartcase incsearch hlsearch
set undofile undodir=~/.vim/undo
nnoremap <Space>w :w<CR>`, ""]]]
    ]]
];
