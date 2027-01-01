LESSONS["vmware"] = [
    ["Dùng VMware Workstation", "Using VMware Workstation", [
      ["Tạo máy ảo Linux", "Creating a Linux machine",
        "Tải file ISO của Linux trước. Chừa ít nhất nửa RAM cho máy thật.",
        "Download the Linux ISO first. Leave at least half the memory for the host.",
        [[`File > New Virtual Machine > Typical
Installer disc image file (iso): ubuntu.iso
Disk: 40 GB
Customize Hardware: Memory 4 GB, Processors 2`, "", "text"]]],
      ["Chọn kiểu mạng", "Choosing a network type",
        "NAT là mặc định và đủ cho đa số.",
        "NAT is the default and enough for most.",
        [[`NAT        guest reaches the internet through the host
Bridged    guest gets its own address on your network
Host-only  guest talks only to the host`, "", "text"]]],
      ["Điều khiển bằng lệnh", "Controlling it from the command line",
        "`vmrun` cài kèm Workstation, tiện để chụp và quay lại snapshot tự động.",
        "`vmrun` comes with Workstation and is handy for automating snapshots.",
        [[`vmrun -T ws start "C:\\VMs\\dev\\dev.vmx" nogui
vmrun -T ws snapshot "C:\\VMs\\dev\\dev.vmx" clean
vmrun -T ws revertToSnapshot "C:\\VMs\\dev\\dev.vmx" clean
vmrun -T ws stop "C:\\VMs\\dev\\dev.vmx" soft`, "", "powershell"]]]
    ]]
];
