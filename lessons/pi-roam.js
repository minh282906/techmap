LESSONS["pi-roam"] = [
    ["Dùng Pi Roam", "Using Pi Roam", [
      ["Cài và mở", "Installing and opening",
        "macOS có app tải về, Linux cài bằng lệnh dưới đây. Windows mới có bản thử nghiệm. Lệnh `pi-roam` chạy server dưới nền rồi in ra link dành cho chủ máy.",
        "macOS has an app to download, and Linux installs with the command below. Windows only has an experimental build. `pi-roam` starts the server in the background and prints a link for the owner.",
        [[`curl -fsSL https://pi.dev/roam/install.sh -o install.sh
less install.sh && sh install.sh
pi-roam           # start the server, print the owner link
pi-roam status    # port, version, data folder
pi-roam stop`, "", "sh"]]],
      ["Khoanh vùng trước khi mời người", "Limit it before inviting people",
        "Bản này chưa có sandbox: agent chạy lệnh với toàn quyền trên máy được giao. Vai trò chỉ giới hạn việc làm trong Roam, không chặn được lệnh trong shell. Nên chạy trên máy ảo hoặc server riêng, không có mật khẩu hay dữ liệu quan trọng.",
        "There is no sandbox yet: agents run commands with full access to the machine they are given. Roles limit what happens inside Roam, not what a shell command can do. Use a virtual machine or separate server with no passwords or important data on it.",
        [[`Viewer         lowest role, for looking
Participant    takes part, for example in a session
Editor         changes things in that place
Admin          highest role below the owner
Owner          full power, installs plugins`, "", "text"]]],
      ["Cho máy khác mở được", "Opening it from another device",
        "Mặc định server chỉ nghe ở `127.0.0.1`, tức là chỉ máy đó mở được. Muốn mở từ điện thoại hay mời người khác thì tự dựng đường vào có HTTPS, hoặc dùng Radius, dịch vụ trả phí của hãng.",
        "By default the server listens on `127.0.0.1`, so only that machine can open it. To use a phone or invite others, set up your own way in with HTTPS, or use Radius, the company's paid service.",
        [[`pi-roam login --link      # new owner link for this machine
pi-roam login --radius    # sign in to Radius to open it anywhere`, "", "sh"]]],
      ["Thêm plugin", "Adding plugins",
        "Gần như mọi thứ trong Roam là plugin, kể cả phần viết code. Bạn cài plugin có sẵn, tự tạo, hoặc nhờ agent viết. Plugin chạy trong server của bạn, nên chỉ cài nguồn bạn tin.",
        "Almost everything in Roam is a plugin, even the coding part. Install an existing one, make your own or ask the agent to write it. Plugins run in your server, so install only from sources you trust.",
        [[`pi-roam plugin new reading-list --name acme.reading-list --description "Books to read"
pi-roam plugin check      # run inside the plugin folder
pi-roam apply             # load the changes
pi-roam plugin list`, "", "sh"]]]
    ]]
];
