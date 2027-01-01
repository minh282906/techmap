LESSONS["xgboost"] = [
    ["Dùng XGBoost", "Using XGBoost", [
      ["Huấn luyện và chấm điểm", "Training and scoring",
        "Dùng y như một model của scikit-learn. `early_stopping_rounds` dừng khi 20 vòng liền không tốt hơn.",
        "It works just like a scikit-learn model. `early_stopping_rounds` stops after 20 rounds with no gain.",
        [[`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)
X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, random_state=0)

model = XGBClassifier(
    n_estimators=1000, learning_rate=0.05, max_depth=4, early_stopping_rounds=20
)
model.fit(X_fit, y_fit, eval_set=[(X_val, y_val)], verbose=False)
print(model.score(X_test, y_test))`, "", "python"]]],
      ["Cột nào quan trọng", "Which columns matter",
        "Xem để hiểu model, không phải để kết luận nguyên nhân.",
        "Use this to understand the model, not to claim causes.",
        [[`import matplotlib.pyplot as plt
from xgboost import plot_importance

plot_importance(model, max_num_features=10, importance_type="gain")
plt.tight_layout()
plt.show()`, "", "python"]]],
      ["Lưu và dùng lại", "Saving and reusing",
        "Lưu JSON thì bản XGBoost mới hơn vẫn đọc được, khác với pickle.",
        "JSON files stay readable in newer versions of XGBoost, unlike pickle.",
        [[`from xgboost import XGBClassifier

model.save_model("model.json")

loaded = XGBClassifier()
loaded.load_model("model.json")
print(loaded.predict(X_test[:5]))`, "", "python"]]]
    ]]
];
