LESSONS["opentofu"] = [
    ["Dùng OpenTofu", "Using OpenTofu", [
      ["Ba lệnh chính", "The three main commands",
        "Luôn đọc `plan` trước khi `apply`.",
        "Always read the `plan` before you `apply`.",
        [[`tofu init
tofu plan -out=tfplan
tofu apply tfplan`, "", "sh"]]],
      ["Khai báo hạ tầng", "Describing infrastructure",
        "Ví dụ chạy Nginx bằng Docker, thử được ngay trên máy.",
        "This runs Nginx in Docker, so you can try it locally.",
        [[`terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

resource "docker_image" "nginx" {
  name = "nginx:alpine"
}

resource "docker_container" "web" {
  name  = "web"
  image = docker_image.nginx.image_id
  ports {
    internal = 80
    external = 8080
    ip       = "127.0.0.1"
  }
}`, "", "text"]]],
      ["Chuyển từ Terraform", "Moving from Terraform",
        "Kế hoạch phải báo không có gì thay đổi. Nếu có thì dừng lại xem.",
        "The plan should report no changes. If it does, stop and look.",
        [[`cp terraform.tfstate terraform.tfstate.backup
tofu init
tofu plan        # expect: No changes`, "", "sh"]]]
    ]]
];
