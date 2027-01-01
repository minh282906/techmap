LESSONS["qemu"] = [
    ["Dùng QEMU/KVM", "Using QEMU/KVM", [
      ["Kiểm tra và cài trên Ubuntu", "Checking and installing on Ubuntu",
        "Lệnh đầu in ra số lớn hơn 0 là chip có hỗ trợ.",
        "A number above 0 from the first command means the chip supports it.",
        [[`grep -Ec '(vmx|svm)' /proc/cpuinfo
sudo apt install qemu-system-x86 libvirt-daemon-system virtinst virt-manager
sudo usermod -aG libvirt $USER`, "", "sh"]]],
      ["Chạy thẳng bằng QEMU", "Running QEMU directly",
        "`-accel kvm` là phần giúp chạy nhanh.",
        "`-accel kvm` is what makes it fast.",
        [[`qemu-img create -f qcow2 dev.qcow2 40G
qemu-system-x86_64 -accel kvm -cpu host -smp 2 -m 4G \\
  -drive file=dev.qcow2,if=virtio -cdrom ubuntu.iso`, "", "sh"]]],
      ["Quản lý bằng virsh", "Managing with virsh",
        "libvirt nhớ cấu hình nên lần sau chỉ cần gọi tên.",
        "libvirt remembers the settings, so next time the name is enough.",
        [[`virt-install --name dev --memory 4096 --vcpus 2 --disk size=40 \\
  --cdrom ubuntu.iso --osinfo detect=on,require=off
virsh list --all
virsh start dev
virsh shutdown dev`, "", "sh"]]]
    ]]
];
