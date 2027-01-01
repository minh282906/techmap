LESSONS["digitalocean"] = [
    ["Dùng DigitalOcean", "Using DigitalOcean", [
      ["Tạo server bằng lệnh", "Creating a server by command",
        "Máy bắt đầu tính tiền ngay khi tạo.",
        "Billing starts as soon as it is created.",
        [[`doctl auth init
doctl compute ssh-key list
doctl compute droplet create web-1 \\
  --region sgp1 --size s-1vcpu-1gb --image ubuntu-24-04-x64 \\
  --ssh-keys YOUR_KEY_ID --enable-backups --wait
doctl compute droplet list`, "", "sh"]]],
      ["Việc đầu tiên trên server mới", "First steps on a new server",
        "Tạo người dùng riêng, mở tường lửa. Thử đăng nhập bằng người mới trước khi khóa root.",
        "Create your own user and set the firewall. Test the new login before locking root.",
        [[`adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy

ufw allow OpenSSH
ufw allow 80,443/tcp
ufw enable

apt update && apt upgrade -y`, "", "sh"]]],
      ["Xóa khi không dùng", "Deleting what you don't need",
        "Chụp snapshot nếu còn cần, rồi xóa. Xóa xong không lấy lại được.",
        "Take a snapshot if you may need it, then delete. Deletion is final.",
        [[`doctl compute droplet-action snapshot DROPLET_ID --snapshot-name web-1-final --wait
doctl compute droplet delete DROPLET_ID`, "", "sh"]]]
    ]]
];
