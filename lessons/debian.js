LESSONS["debian"] = [
    ["Debian và Ubuntu", "Debian and Ubuntu", [
      ["Phiên bản và cập nhật", "Releases and updates",
        "Bản stable giữ nguyên phiên bản phần mềm và chỉ vá lỗi, nên hợp cho server. Cần gói mới hơn thì lấy từ backports thay vì trộn kho của testing.",
        "Stable keeps software versions fixed and only patches them, which suits servers. For newer packages use backports rather than mixing in testing.",
        [[`cat /etc/os-release
sudo apt update && sudo apt full-upgrade
sudo apt install -t trixie-backports golang
sudo dpkg-reconfigure -plow unattended-upgrades`, "", "sh"]]],
      ["Mạng và tường lửa", "Networking and firewall",
        "Ubuntu Server cấu hình mạng bằng Netplan. `netplan try` tự quay lại nếu bạn không xác nhận, tránh mất kết nối.",
        "Ubuntu Server configures networking with Netplan. `netplan try` reverts unless you confirm, so you don't lose the connection.",
        [[`network:
  version: 2
  ethernets:
    eth0:
      addresses: [10.0.0.5/24]
      routes: [{ to: default, via: 10.0.0.1 }]
      nameservers: { addresses: [1.1.1.1] }`, ""],
        [`sudo netplan try
sudo ufw status verbose`, "", "sh"]]]
    ]]
];
