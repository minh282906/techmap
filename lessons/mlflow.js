LESSONS["mlflow"] = [
    ["Dùng MLflow", "Using MLflow", [
      ["Ghi một lần chạy", "Logging a run",
        "Ghi tham số trước, điểm số sau. Mọi thứ trong khối `with` thuộc cùng một lần chạy.",
        "Log settings first, then scores. Everything in the `with` block belongs to one run.",
        [[`import mlflow

mlflow.set_experiment("price-model")
with mlflow.start_run(run_name="baseline"):
    mlflow.log_params({"depth": 4, "learning_rate": 0.05})
    for step, loss in enumerate([0.9, 0.5, 0.3]):
        mlflow.log_metric("loss", loss, step=step)`, "", "python"]]],
      ["Để nó tự ghi", "Letting it log for you",
        "`autolog` ghi tham số, điểm và cả model mà không phải viết từng dòng.",
        "`autolog` records settings, scores and the model without extra lines.",
        [[`import mlflow
from sklearn.datasets import load_diabetes
from sklearn.ensemble import RandomForestRegressor

mlflow.autolog()
X, y = load_diabetes(return_X_y=True)
with mlflow.start_run():
    RandomForestRegressor(n_estimators=100, random_state=0).fit(X, y)`, "", "python"]]],
      ["Xem và so sánh", "Viewing and comparing",
        "Mở `http://localhost:5000`, chọn nhiều lần chạy rồi bấm Compare.",
        "Open `http://localhost:5000`, select several runs and press Compare.",
        [[`pip install mlflow
mlflow ui --port 5000`, "", "sh"]]]
    ]]
];
