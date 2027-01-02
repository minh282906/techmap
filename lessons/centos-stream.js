LESSONS["centos-stream"] = [
    ["Dùng CentOS Stream", "Using CentOS Stream", [
      ["Thử trong container", "Trying it in a container",
        "Không cần cài máy ảo, chỉ cần Podman hoặc Docker.",
        "No virtual machine needed, only Podman or Docker.",
        [[`podman run -it --rm quay.io/centos/centos:stream10 bash
cat /etc/os-release`, "", "sh"]]],
      ["Bật kho CRB và EPEL", "Enabling CRB and EPEL",
        "CRB chứa gói để build phần mềm, EPEL có thêm nhiều gói cộng đồng. Chạy trên máy đã cài CentOS Stream.",
        "CRB holds packages for building software, and EPEL adds many community ones. Run this on an installed CentOS Stream.",
        [[`sudo dnf config-manager --set-enabled crb
sudo dnf install epel-release
sudo dnf upgrade --refresh`, "", "sh"]]]
    ]]
];
