LESSONS["virtualbox"] = [
    ["Dùng VirtualBox", "Using VirtualBox", [
      ["Tạo máy ảo Linux", "Creating a Linux machine",
        "Tải file ISO từ trang chủ của bản Linux.",
        "Download the ISO from the Linux distribution's own site.",
        [[`1. New > choose the ISO file
2. Memory: 4096 MB, CPUs: 2, disk: 25 GB
3. Start, then follow the installer
4. Remove the ISO and restart
5. Devices > Insert Guest Additions CD image
6. Take a snapshot named "clean"`, "", "text"]]],
      ["Điều khiển bằng lệnh", "Controlling it from the command line",
        "Chạy không cần cửa sổ, hợp với server thử.",
        "Runs without a window, handy for a test server.",
        [[`VBoxManage list vms
VBoxManage startvm "ubuntu" --type headless
VBoxManage snapshot "ubuntu" take "before-test"
VBoxManage controlvm "ubuntu" acpipowerbutton
VBoxManage snapshot "ubuntu" restore "before-test"`, "", "sh"]]],
      ["SSH vào máy ảo", "SSH into the machine",
        "Chuyển cổng 2222 của máy thật vào cổng 22 của máy ảo. Ghi `127.0.0.1` để người khác trong mạng không vào được.",
        "Sends port 2222 on your machine to port 22 inside. `127.0.0.1` keeps others on the network out.",
        [[`VBoxManage modifyvm "ubuntu" --natpf1 "ssh,tcp,127.0.0.1,2222,,22"
ssh -p 2222 user@127.0.0.1`, "", "sh"]]]
    ]]
];
