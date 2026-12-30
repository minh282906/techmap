LESSONS["kiri"] = [
    ["Dùng Kiri", "Using Kiri", [
      ["Chạy container đầu tiên", "The first container",
        "Kiri dùng lại Docker CLI qua một context riêng. Lệnh `kiri run`, `kiri ps` luôn gọi vào Kiri, còn `docker` theo context đang chọn.",
        "Kiri reuses the Docker CLI through its own context. `kiri run` and `kiri ps` always target Kiri, while `docker` follows the current context.",
        [[`brew install --cask libracoder/kiri/kiri      # macOS
kiri run --rm hello-world
docker context use kiri
docker compose up -d`, "", "sh"]]],
      ["Kubernetes và chia sẻ cổng", "Kubernetes and sharing a port",
        "`kiri k8s start` dựng cluster k3s một node. `kiri share` tạo địa chỉ HTTPS công khai, nên đặt mật khẩu và tắt khi dùng xong.",
        "`kiri k8s start` brings up a single-node k3s cluster. `kiri share` creates a public HTTPS address, so set a password and stop it when you're done.",
        [[`kiri k8s start
kubectl --context kiri get nodes
kiri share 3000 --auth an:choose-a-password`, "", "sh"]]],
      ["Khi có lỗi, quay lại Docker", "Troubleshooting and going back",
        "Kiri còn ở bản 0.x, nên giữ sẵn đường quay về. Đổi context là đủ, image và volume của hai bên tách riêng.",
        "Kiri is still at 0.x, so keep a way back. Switching the context is enough; images and volumes are separate on each side.",
        [[`kiri doctor
docker context ls
docker context use desktop-linux`, "", "sh"]]]
    ]]
];
