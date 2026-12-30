LESSONS["tmux"] = [
    ["Dùng tmux", "Using tmux", [
      ["Session", "Sessions",
        "Session chạy tiếp khi bạn thoát hoặc rớt mạng, rất hợp với việc dài qua SSH. Bấm `Ctrl+b` rồi `d` để rời ra.",
        "Sessions keep running when you leave or lose the connection, which suits long jobs over SSH. Press `Ctrl+b` then `d` to detach.",
        [[`tmux new -s work
tmux ls
tmux attach -t work
tmux kill-session -t work`, "", "sh"]]],
      ["Cửa sổ và pane", "Windows and panes",
        "Mọi phím tắt bắt đầu bằng prefix `Ctrl+b`.",
        "Every shortcut starts with the `Ctrl+b` prefix.",
        [[`c        new window          n / p    next / previous window
%        split left-right    "        split top-bottom
arrows   move between panes  z        zoom the pane
[        scroll mode         q        leave scroll mode`, "", "text"]]],
      ["Cấu hình và tự động", "Configuration and scripting",
        "Bật chuột, đánh số từ 1, lưu nhiều dòng hơn. Script dưới đây dựng sẵn môi trường làm việc.",
        "Turn on the mouse, count from 1 and keep more history. The script below sets up a workspace.",
        [[`# ~/.tmux.conf
set -g mouse on
set -g base-index 1
set -g history-limit 50000
bind r source-file ~/.tmux.conf`, ""],
        [`tmux new -d -s dev 'npm run dev'
tmux split-window -h -t dev 'npm test -- --watch'
tmux attach -t dev`, "", "sh"]]]
    ]]
];
