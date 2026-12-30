LESSONS["aws"] = [
    ["Dùng AWS", "Using AWS", [
      ["Tài khoản và IAM", "Accounts and IAM",
        "Bật MFA cho tài khoản root rồi không dùng nó nữa. Người dùng đăng nhập qua IAM Identity Center, dịch vụ dùng role. Tránh khóa truy cập dài hạn. Đặt cảnh báo ngân sách ngay ngày đầu.",
        "Enable MFA on the root account, then stop using it. People sign in through IAM Identity Center and services use roles. Avoid long-lived access keys. Set a budget alert on day one.",
        [[`{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::shop-assets/*"
  }]
}`, ""],
        [`aws configure sso
aws sts get-caller-identity`, "", "sh"]]],
      ["Chọn dịch vụ chạy app", "Choosing compute",
        "Lambda cho việc ngắn theo sự kiện, ECS Fargate cho container chạy liên tục, EC2 khi cần toàn quyền trên máy. S3 giữ file, RDS giữ database.",
        "Lambda suits short event-driven work, ECS Fargate long-running containers and EC2 full control of the machine. S3 holds files and RDS databases.",
        [[`import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
const s3 = new S3Client({});

export const handler = async (event) => {
  const body = JSON.parse(event.body ?? "{}");
  await s3.send(new PutObjectCommand({ Bucket: process.env.BUCKET, Key: \`\${body.id}.json\`, Body: event.body }));
  return { statusCode: 201, body: JSON.stringify({ ok: true }) };
};`, ""]]],
      ["Mạng và chi phí", "Networking and cost",
        "Security group là tường lửa cho từng tài nguyên, database chỉ nên cho phép group của app. Khoản hay bị bất ngờ: NAT Gateway, lưu lượng ra Internet, ổ đĩa và IP bỏ quên.",
        "A security group is a per-resource firewall: a database should admit only the app's group. Common surprises on the bill are NAT Gateways, outbound traffic and forgotten disks and IPs.",
        [[`aws ec2 authorize-security-group-ingress --group-id sg-db --protocol tcp --port 5432 --source-group sg-app
aws ce get-cost-and-usage --time-period Start=2026-05-01,End=2026-06-01 \\
  --granularity MONTHLY --metrics UnblendedCost --group-by Type=DIMENSION,Key=SERVICE
aws logs tail /aws/lambda/shop --follow`, "", "sh"]]]
    ]]
];
