LESSONS["gcp"] = [
    ["Dùng Google Cloud", "Using Google Cloud", [
      ["Project và IAM", "Projects and IAM",
        "Project gom tài nguyên, quyền và hóa đơn, nên tách dev và production thành hai project. Mỗi dịch vụ dùng service account riêng, không tải file khóa về.",
        "A project groups resources, permissions and billing, so separate dev and production. Give each service its own service account and avoid downloading key files.",
        [[`gcloud auth login
gcloud config set project shop-dev
gcloud auth application-default login
gcloud projects add-iam-policy-binding shop-dev \\
  --member="serviceAccount:api@shop-dev.iam.gserviceaccount.com" --role="roles/cloudsql.client"`, "", "sh"]]],
      ["Cloud Run", "Cloud Run",
        "Cloud Run chạy container và co về 0 khi không có request. Container phải nghe ở cổng trong biến `PORT`.",
        "Cloud Run runs a container and scales to zero when idle. The container must listen on `PORT`.",
        [[`gcloud run deploy api --source . --region asia-southeast1 --allow-unauthenticated \\
  --set-secrets DATABASE_URL=database-url:latest --max-instances 10
gcloud run services logs tail api --region asia-southeast1
gcloud run services update-traffic api --region asia-southeast1 --to-revisions api-00012=100`, "", "sh"]]],
      ["BigQuery", "BigQuery",
        "BigQuery tính tiền theo lượng dữ liệu quét, không theo số dòng trả về, nên `LIMIT` không giúp tiết kiệm. Chọn đúng cột và chia bảng theo ngày.",
        "BigQuery bills by data scanned, not rows returned, so `LIMIT` saves nothing. Select only needed columns and partition tables by date.",
        [[`bq query --use_legacy_sql=false --dry_run \\
  'SELECT country, COUNT(*) FROM shop.orders WHERE DATE(created_at) = "2026-05-01" GROUP BY country'`, "", "sh"]]]
    ]]
];
