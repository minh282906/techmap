LESSONS["wireguard"] = [
    ["Dựng WireGuard", "Setting up WireGuard", [
      ["Tạo khóa", "Creating keys",
        "Làm trên từng máy. Khóa riêng ở lại máy đó, chỉ đưa khóa công khai cho máy kia.",
        "Do this on each machine. The private key stays there; only the public key goes to the other side.",
        [[`sudo apt install wireguard
umask 077
wg genkey | tee privatekey | wg pubkey > publickey`, "", "sh"]]],
      ["Cấu hình máy chủ", "Server config",
        "Lưu vào `/etc/wireguard/wg0.conf`. Mỗi máy khách là một mục Peer.",
        "Save as `/etc/wireguard/wg0.conf`. Each client is one Peer section.",
        [[`[Interface]
Address = 10.8.0.1/24
ListenPort = 51820
PrivateKey = <server private key>

[Peer]
PublicKey = <laptop public key>
AllowedIPs = 10.8.0.2/32`, "", "ini"]]],
      ["Cấu hình laptop và bật", "Laptop config and start",
        "Bật xong gõ `sudo wg show`, thấy dòng latest handshake là đã nối.",
        "Once it's up, run `sudo wg show`. A latest handshake line means you're connected.",
        [[`[Interface]
Address = 10.8.0.2/24
PrivateKey = <laptop private key>

[Peer]
PublicKey = <server public key>
Endpoint = vpn.example.com:51820
AllowedIPs = 10.8.0.0/24
PersistentKeepalive = 25`, "", "ini"],
        [`sudo wg-quick up wg0
sudo wg show`, "", "sh"]]]
    ]]
];
