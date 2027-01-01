LESSONS["proxmox"] = [
    ["Dùng Proxmox", "Using Proxmox", [
      ["Cài đặt", "Installing",
        "Xóa sạch ổ đĩa được chọn, nên sao lưu trước.",
        "It wipes the chosen disk, so back up first.",
        [[`1. Write the ISO to a USB stick
2. Boot the server from it and choose the disk
3. Set a fixed IP address and a strong password
4. Open https://SERVER-IP:8006 from another computer`, "", "text"]]],
      ["Máy ảo bằng lệnh", "Virtual machines by command",
        "Chạy trên chính server Proxmox. Mỗi máy ảo có một số riêng.",
        "Run these on the Proxmox server. Each machine has its own number.",
        [[`qm list
qm start 101
qm snapshot 101 before-update
qm shutdown 101
qm migrate 101 node2 --online`, "", "sh"]]],
      ["Container và sao lưu", "Containers and backups",
        "Container LXC hợp với dịch vụ nhỏ, khởi động trong vài giây.",
        "LXC containers suit small services and start in seconds.",
        [[`pveam update
pveam available --section system
pct list
pct start 201
pct enter 201

vzdump 101 --mode snapshot --storage backup --compress zstd`, "", "sh"]]]
    ]]
];
