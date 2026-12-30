LESSONS["terraform"] = [
    ["Dùng Terraform", "Using Terraform", [
      ["Resource và plan", "Resources and plans",
        "Khai báo hạ tầng cần có, `plan` cho xem sẽ thêm, sửa, xóa gì. Đọc kỹ dòng `must be replaced` vì nó nghĩa là xóa rồi tạo lại.",
        "Declare the infrastructure you want and `plan` shows what will be added, changed or destroyed. Watch for `must be replaced`: it means delete and recreate.",
        [[`terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
}
provider "aws" { region = "ap-southeast-1" }

variable "env" { type = string }

resource "aws_s3_bucket" "assets" {
  bucket = "shop-assets-\${var.env}"
  lifecycle { prevent_destroy = true }
}
output "bucket" { value = aws_s3_bucket.assets.id }`, ""],
        [`terraform init
terraform fmt && terraform validate
terraform plan -var env=dev -out=tf.plan
terraform apply tf.plan`, "", "sh"]]],
      ["State", "State",
        "State ghi lại tài nguyên thật đang được quản lý, có thể chứa mật khẩu, nên không commit. Để ở backend chung có khóa để hai người không apply cùng lúc.",
        "State records the real resources being managed and may contain passwords, so never commit it. Keep it in a shared backend with locking so two people can't apply at once.",
        [[`terraform {
  backend "s3" {
    bucket       = "shop-tfstate"
    key          = "prod/terraform.tfstate"
    region       = "ap-southeast-1"
    encrypt      = true
    use_lockfile = true
  }
}`, ""]]],
      ["Module, for_each, import", "Modules, for_each, import",
        "`for_each` tạo nhiều tài nguyên theo khóa, thêm bớt không làm lệch phần còn lại như `count`. Khối `import` đưa tài nguyên tạo tay vào quản lý.",
        "`for_each` creates resources by key, so adding or removing one doesn't shift the rest as `count` does. An `import` block brings hand-made resources under management.",
        [[`module "bucket" {
  source   = "./modules/bucket"
  for_each = toset(["images", "backups"])
  name     = "shop-\${each.key}"
}
import {
  to = aws_s3_bucket.legacy
  id = "shop-legacy"
}`, ""]]]
    ]]
];
