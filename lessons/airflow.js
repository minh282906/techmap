LESSONS["airflow"] = [
    ["Dùng Airflow 3", "Using Airflow 3", [
      ["Quy trình đầu tiên", "A first workflow",
        "Mỗi hàm `@task` là một bước. Gọi hàm này với kết quả hàm kia là khai báo thứ tự.",
        "Each `@task` function is a step. Passing one result into another declares the order.",
        [[`from datetime import datetime

from airflow.sdk import dag, task


@dag(schedule="@daily", start_date=datetime(2026, 1, 1), catchup=False)
def daily_sales():
    @task(retries=3)
    def extract():
        return [120, 80, 45]

    @task
    def summarize(totals):
        print("Revenue:", sum(totals))

    summarize(extract())


daily_sales()`, "", "python"]]],
      ["Chạy thử trên máy", "Trying it locally",
        "`standalone` bật mọi thứ cần có và in mật khẩu ra màn hình. Chỉ dùng để học.",
        "`standalone` starts everything and prints a password. For learning only.",
        [[`uv tool install apache-airflow
airflow standalone
airflow dags test daily_sales`, "", "sh"]]],
      ["Chạy lại những ngày đã lỡ", "Filling in missed days",
        "Backfill chạy quy trình cho từng ngày trong khoảng đã chọn.",
        "A backfill runs the workflow for each day in a range.",
        [[`airflow backfill create --dag-id daily_sales \\
  --from-date 2026-01-01 --to-date 2026-01-07`, "", "sh"]]]
    ]]
];
