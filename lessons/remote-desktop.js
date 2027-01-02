LESSONS["remote-desktop"] = [
    ["Dùng Remote Desktop", "Using Remote Desktop", [
      ["Kết nối tới một máy", "Connecting to a computer",
        "Nhấn Windows + R rồi gõ mstsc cũng mở được. Thay địa chỉ mẫu bằng IP hoặc tên máy của bạn.",
        "You can also press Windows + R and type mstsc. Replace the sample address with your computer's IP or name.",
        [[`mstsc /v:203.0.113.10`, "", "powershell"]]],
      ["Cho phép máy khác vào", "Accepting connections",
        "Chạy trên máy muốn được điều khiển, bằng PowerShell quyền quản trị. Cần Windows Pro, Enterprise, Education hoặc Windows Server. Cũng bật được trong Settings, mục System, Remote Desktop.",
        "Run this on the computer to be controlled, in PowerShell as administrator. It needs Windows Pro, Enterprise, Education or Windows Server. You can also turn it on in Settings under System, Remote Desktop.",
        [[`Set-ItemProperty -Path 'HKLM:\\System\\CurrentControlSet\\Control\\Terminal Server' \`
  -Name fDenyTSConnections -Value 0
Enable-NetFirewallRule -DisplayGroup "Remote Desktop"`, "", "powershell"]]],
      ["Chỉ cho vào qua Tailscale", "Allowing only Tailscale",
        "Dải 100.64.0.0/10 là địa chỉ của Tailscale. Thử vào được qua Tailscale trước đã, không thì bạn tự khóa mình ở ngoài.",
        "The range 100.64.0.0/10 is used by Tailscale. Check that you can connect through Tailscale first, or you will lock yourself out.",
        [[`Set-NetFirewallRule -DisplayGroup "Remote Desktop" -RemoteAddress 100.64.0.0/10`, "", "powershell"]]]
    ]]
];
