LESSONS["git"] = [
    ["Git hằng ngày", "Everyday Git", [
      ["Ba vùng", "The three areas",
        "File đi từ thư mục làm việc, qua staging, rồi vào commit. `git add -p` cho chọn từng đoạn, nhờ đó mỗi commit chỉ chứa một việc.",
        "Files move from the working tree to staging, then into a commit. `git add -p` picks individual hunks, so each commit does one thing.",
        [[`git status --short
git add -p
git diff --staged
git commit -m "Fix rounding in cart total"
git log --oneline --graph --all`, "", "sh"]]],
      ["Nhánh và merge", "Branches and merging",
        "Nhánh chỉ là con trỏ tới một commit nên tạo rất nhẹ. Khi conflict, sửa phần nằm giữa các dấu, `add` lại rồi tiếp tục.",
        "A branch is just a pointer to a commit, so it's cheap. On a conflict, fix the text between the markers, `add` the file and continue.",
        [[`git switch -c fix-cart
git fetch origin
git rebase origin/main
git push -u origin fix-cart`, "", "sh"],
        [`<<<<<<< HEAD
const tax = 0.1;
=======
const tax = config.tax;
>>>>>>> fix-cart`, ""]]],
      ["Sửa sai", "Undoing things",
        "`restore` bỏ thay đổi trong file, `revert` tạo commit đảo ngược và an toàn cho nhánh chung, `reset` dời nhánh nên chỉ dùng với commit chưa push. Lỡ mất commit thì tìm trong `reflog`.",
        "`restore` discards file changes, `revert` adds a reversing commit and is safe on shared branches, and `reset` moves the branch, so use it only on unpushed commits. `reflog` finds lost commits.",
        [[`git restore src/cart.js
git restore --staged .env
git commit --amend --no-edit
git revert a1b2c3d
git reset --soft HEAD~1
git reflog`, "", "sh"]]]
    ]],
    ["Làm việc với lịch sử", "Working with history", [
      ["Rebase tương tác", "Interactive rebase",
        "Gộp và sắp xếp commit trước khi mở pull request. Không rebase nhánh mà người khác đang dùng. Khi push lại thì dùng `--force-with-lease` để không đè lên commit của người khác.",
        "Squash and reorder commits before opening a pull request. Don't rebase branches others are using. Push with `--force-with-lease` so you don't overwrite someone's commits.",
        [[`git rebase -i origin/main
git push --force-with-lease`, "", "sh"],
        [`pick   a1b2c3d Add discount field
fixup  d4e5f6a typo
reword 0a1b2c3 wip`, "", "text"]]],
      ["Tìm commit gây lỗi", "Finding a bad commit",
        "`bisect` tìm nhị phân giữa bản tốt và bản lỗi. `log -S` tìm commit thêm hoặc xóa một đoạn chữ.",
        "`bisect` does a binary search between a good and a bad version. `log -S` finds commits that added or removed a string.",
        [[`git bisect start HEAD v1.2.0
git bisect run npm test
git bisect reset
git log -S "calculateTax" --oneline
git blame -L 10,20 src/cart.js`, "", "sh"]]],
      ["Stash, worktree, .gitignore", "Stash, worktrees, .gitignore",
        "Worktree mở nhánh thứ hai ở thư mục khác, tiện hơn stash khi cần sửa gấp. `.gitignore` không có tác dụng với file đã được theo dõi. Khóa bí mật đã lỡ push thì phải thu hồi, xóa khỏi lịch sử là chưa đủ.",
        "A worktree checks out a second branch in another folder, handier than stash for urgent fixes. `.gitignore` doesn't affect files already tracked. Revoke any secret you pushed: removing it from history isn't enough.",
        [[`git worktree add ../shop-hotfix main
git stash push -m "half done" && git stash pop
git rm --cached .env`, "", "sh"]]],
      ["Git LFS cho file nặng", "Git LFS for large files",
        "Git giữ mọi phiên bản của mọi file, nên ảnh, model 3D hay video sửa vài lần là repo phình to. Git LFS là phần mở rộng của Git: repo chỉ giữ một file con trỏ nhỏ, file thật nằm ở kho riêng. Bật trước khi commit file nặng, vì file đã nằm trong lịch sử thì không tự chuyển sang.",
        "Git keeps every version of every file, so images, 3D models or videos bloat the repo after a few edits. Git LFS is a Git extension: the repo holds a small pointer file and the real file lives in separate storage. Turn it on before committing large files, since files already in history don't move over by themselves.",
        [[`git lfs install                    # once per machine
git lfs track "*.fbx" "*.psd"      # writes the rules to .gitattributes
git add .gitattributes model.fbx
git commit -m "Add model"
git lfs ls-files                   # lists files stored in LFS`, "", "sh"]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Xem AI đã sửa gì", "Seeing what AI changed",
        "Commit trước khi giao việc, thì `git diff` chính là toàn bộ những gì AI đã làm. Đọc danh sách file trước: file nào không liên quan tới yêu cầu là phải hỏi. Sau đó xem kỹ phần bị xóa.",
        "Commit before handing over, and `git diff` is exactly what AI did. Read the file list first and question anything unrelated to the request. Then look closely at what was deleted.",
        [[`git commit -am "Before AI changes"
git diff --stat
git diff --diff-filter=D --name-only      # deleted files
git diff -- '*test*'                      # were tests weakened?
git restore src/unrelated.js              # drop one file's changes`, "", "sh"]]],
      ["Lệnh cần dừng lại đọc", "Commands to stop at",
        "Những lệnh này xóa thứ chưa commit và `reflog` không cứu được. Có bản an toàn hơn cho từng lệnh.",
        "These commands delete uncommitted work, and `reflog` can't bring it back. Each has a safer version.",
        [[`git reset --hard       ->  git stash push -u
git clean -fdx         ->  git clean -ndx   (only lists)
git checkout .         ->  git diff, then git restore FILE
git push --force       ->  git push --force-with-lease`, "", "text"]]],
      ["Lỡ commit khóa bí mật", "A secret in a commit",
        "Xóa ở commit sau không đủ, khóa vẫn còn trong lịch sử. Việc đầu tiên là thu hồi khóa ở nơi cấp, rồi mới dọn Git. Tìm trước khi push.",
        "Deleting it in a later commit isn't enough: the key stays in history. First revoke it where it was issued, then clean up Git. Search before you push.",
        [[`git diff --cached | grep -nEi "(api|secret|token|password).{0,20}[=:]"
git log --all -p -S "sk-" --oneline | head
git ls-files | grep -E "\\.env|\\.pem|\\.key"`, "", "sh"]]]
    ]]
];
