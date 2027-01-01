LESSONS["github-desktop"] = [
    ["Dùng GitHub Desktop", "Using GitHub Desktop", [
      ["Từ lúc mở tới lúc đẩy lên", "From opening to pushing",
        "Dòng trong ngoặc là lệnh git tương ứng.",
        "The git command is shown in brackets.",
        [[`1. File > Clone repository          (git clone)
2. Current branch > New branch      (git switch -c)
3. Edit files in your editor
4. Changes tab: tick what belongs   (git add)
5. Write a summary, press Commit    (git commit)
6. Publish branch / Push origin     (git push)
7. Preview Pull Request`, "", "text"]]],
      ["Khi hai người sửa cùng chỗ", "When two people edit the same place",
        "Mở file trong editor, giữ phần đúng rồi xóa ba dòng đánh dấu.",
        "Open the file, keep the right part and delete the three marker lines.",
        [[`<<<<<<< HEAD
price = 90
=======
price = 95
>>>>>>> new-price`, "", "text"]]],
      ["Hoàn tác an toàn", "Undoing safely",
        "Chọn theo việc commit đã đẩy lên hay chưa.",
        "It depends on whether the commit was pushed.",
        [[`Not committed yet     right-click the file > Discard changes (goes to the trash)
Committed, not pushed Undo, at the bottom of the Changes tab
Already pushed        History > right-click > Revert changes in commit`, "", "text"]]]
    ]]
];
