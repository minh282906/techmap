LESSONS["metasploit"] = [
    ["Học với Metasploit", "Learning with Metasploit", [
      ["Dựng phòng lab", "Building a lab",
        "Metasploitable 2 là máy ảo Ubuntu cố tình để nhiều lỗ hổng. Chỉ nối nó vào mạng ảo nội bộ, tuyệt đối không mở ra Internet.",
        "Metasploitable 2 is an Ubuntu virtual machine left vulnerable on purpose. Connect it only to an internal virtual network and never to the Internet.",
        [[`VirtualBox > Settings > Network
  Kali            Host-only Adapter
  Metasploitable  Host-only Adapter`, "", "text"]]],
      ["Tra một lỗ hổng", "Looking up a vulnerability",
        "Trước khi thử, đọc thông tin module để biết lỗi ở phiên bản nào và tác giả dẫn nguồn gì.",
        "Before trying anything, read the module's details to see which versions are affected and what sources it cites.",
        [[`msfconsole -q
search cve:2021 type:auxiliary
info 0`, "", "sh"]]],
      ["Kết thúc bằng việc vá", "Finishing with a fix",
        "Mục đích là sửa. Với mỗi lỗi chứng minh được, ghi lại cách vá rồi thử lại để chắc là đã hết.",
        "The goal is to fix. For each proven hole, record the remedy and test again to be sure it's gone.",
        [[`Finding    Old FTP service with a published vulnerability
Proof      Reproduced in the lab on 10.0.0.5
Fix        Remove FTP, use SFTP over SSH
Retest     Port 21 closed, module reports not vulnerable`, "", "text"]]]
    ]]
];
