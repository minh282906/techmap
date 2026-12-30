LESSONS["emacs"] = [
    ["Dùng Emacs", "Using Emacs", [
      ["Phím và khái niệm", "Keys and concepts",
        "`C-` là Ctrl, `M-` là Alt. Buffer là nội dung đang mở, window là khung chia trong cửa sổ. `C-g` hủy lệnh đang dở.",
        "`C-` is Ctrl and `M-` is Alt. A buffer is open content and a window is a pane. `C-g` cancels anything in progress.",
        [[`C-x C-f   open a file       C-x C-s   save
C-x b     switch buffer     C-x 2 / 3 split
M-x       run a command     C-s       search
C-h k     describe a key    C-h f     describe a function
C-space   set the mark      C-w / M-w / C-y   cut, copy, paste`, "", "text"]]],
      ["init.el và package", "init.el and packages",
        "`use-package` có sẵn từ Emacs 29. Eglot là LSP client đi kèm.",
        "`use-package` is built in since Emacs 29, and Eglot is the bundled LSP client.",
        [[`(require 'package)
(add-to-list 'package-archives '("melpa" . "https://melpa.org/packages/") t)

(use-package vertico :ensure t :init (vertico-mode))
(use-package magit :ensure t :bind ("C-x g" . magit-status))
(use-package eglot :hook ((python-mode typescript-ts-mode) . eglot-ensure))

(setq-default indent-tabs-mode nil)
(global-display-line-numbers-mode 1)`, ""]]],
      ["Org và Magit", "Org and Magit",
        "Org mode giữ ghi chú, việc cần làm và chạy được code trong file. Magit thao tác Git bằng phím đơn: `s` để stage, `c c` để commit, `P p` để push.",
        "Org mode holds notes and tasks and can run code in the file. Magit drives Git with single keys: `s` stages, `c c` commits and `P p` pushes.",
        [[`* TODO Release 1.2
  DEADLINE: <2026-06-01 Mon>
  - [X] changelog
  - [ ] tag
#+begin_src python :results output
print(1 + 2)
#+end_src`, ""]]]
    ]]
];
