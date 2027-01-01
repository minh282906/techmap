LESSONS["rocky"] = [
    ["Dùng Rocky Linux", "Using Rocky Linux", [
      ["Việc đầu tiên trên server mới", "First tasks on a new server",
        "Cập nhật rồi tạo người dùng riêng có quyền sudo, không làm việc bằng root.",
        "Update, then create your own user with sudo rights instead of working as root.",
        [[`sudo dnf upgrade --refresh
sudo useradd -m dev
sudo passwd dev
sudo usermod -aG wheel dev`, "", "sh"]]],
      ["Bật cập nhật bảo mật tự động", "Automatic security updates",
        "Server để lâu mà không vá là rủi ro lớn nhất.",
        "An unpatched server left running is the biggest risk.",
        [[`sudo dnf install dnf-automatic
# in /etc/dnf/automatic.conf set:
#   upgrade_type = security
#   apply_updates = yes
sudo systemctl enable --now dnf-automatic.timer`, "", "sh"]]],
      ["Xem dịch vụ và nhật ký", "Services and logs",
        "Hai lệnh này trả lời được phần lớn câu hỏi vì sao app không chạy.",
        "These two commands answer most questions about why an app is down.",
        [[`systemctl status nginx
journalctl -u nginx --since "1 hour ago"`, "", "sh"]]],
      ["Chuyển từ bản khác sang", "Converting another system",
        "Sao lưu trước. Đọc README của migrate2rocky để biết bản nào được hỗ trợ.",
        "Back up first. Read the migrate2rocky README to see which releases it supports.",
        [[`curl -O https://raw.githubusercontent.com/rocky-linux/rocky-tools/main/migrate2rocky/migrate2rocky.sh
less migrate2rocky.sh
sudo bash migrate2rocky.sh -r`, "", "sh"]]]
    ]]
];
