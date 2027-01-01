LESSONS["hyper-v"] = [
    ["Dùng Hyper-V", "Using Hyper-V", [
      ["Bật lên", "Turning it on",
        "Mở PowerShell bằng quyền quản trị, chạy xong thì khởi động lại máy.",
        "Open PowerShell as administrator, run this, then restart.",
        [[`Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All`, "", "powershell"]]],
      ["Tạo máy ảo bằng PowerShell", "Creating a machine with PowerShell",
        "`Default Switch` là mạng có sẵn trên Windows 10, 11.",
        "`Default Switch` is the network included with Windows 10 and 11.",
        [[`New-VM -Name dev -Generation 2 -MemoryStartupBytes 4GB \`
  -NewVHDPath C:\\VMs\\dev.vhdx -NewVHDSizeBytes 40GB -SwitchName "Default Switch"
Add-VMDvdDrive -VMName dev -Path C:\\ISO\\ubuntu.iso
Set-VMFirmware -VMName dev -FirstBootDevice (Get-VMDvdDrive -VMName dev)
Set-VMFirmware -VMName dev -SecureBootTemplate MicrosoftUEFICertificateAuthority
Start-VM dev
vmconnect localhost dev`, "", "powershell"]]],
      ["Checkpoint", "Checkpoints",
        "Chụp trước khi thử, hỏng thì quay lại.",
        "Take one before experiments and go back if things break.",
        [[`Checkpoint-VM -Name dev -SnapshotName clean
Restore-VMCheckpoint -VMName dev -Name clean -Confirm:$false`, "", "powershell"]]]
    ]]
];
