LESSONS["sklearn"] = [
    ["Quy trình", "The workflow", [
      ["fit, predict, score", "fit, predict, score",
        "Mọi model có chung cách gọi: `fit` để học, `predict` để đoán. Đặc trưng là bảng `X` (hàng là mẫu, cột là đặc trưng), nhãn là `y`. Luôn để riêng tập test và chỉ dùng nó một lần ở cuối.",
        "Every model shares one interface: `fit` learns and `predict` guesses. Features are a table `X` (rows are samples, columns are features) and labels are `y`. Always hold out a test set and use it only once, at the end.",
        [[`from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

model = RandomForestClassifier(n_estimators=300, random_state=42)
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`, ""]]],
      ["Tiền xử lý và Pipeline", "Preprocessing and Pipeline",
        "Model tuyến tính, SVM, kNN cần đưa các cột về cùng thang đo; model dạng cây thì không. Đặt mọi bước vào `Pipeline` để thông tin tập test không lọt vào lúc huấn luyện (data leakage).",
        "Linear models, SVMs and kNN need columns on the same scale; tree models don't. Put every step in a `Pipeline` so nothing from the test set leaks into training.",
        [[`from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

prepare = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["age", "income"]),
    ("text", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = make_pipeline(prepare, LogisticRegression(max_iter=1000))
model.fit(train_df, train_df["bought"])`, ""]]],
      ["Cross-validation và chọn tham số", "Cross-validation and tuning",
        "Chia dữ liệu thành k phần, lần lượt lấy một phần để kiểm tra, cho kết quả đáng tin hơn một lần chia. `RandomizedSearchCV` thử tham số ngẫu nhiên, nhanh hơn thử hết mọi tổ hợp.",
        "Splitting data into k parts and testing on each in turn is more reliable than a single split. `RandomizedSearchCV` tries random settings and is faster than trying every combination.",
        [[`from scipy.stats import randint
from sklearn.model_selection import RandomizedSearchCV, cross_val_score

print(cross_val_score(model, X_train, y_train, cv=5, scoring="f1").mean())

search = RandomizedSearchCV(
    RandomForestClassifier(random_state=42),
    {"max_depth": randint(3, 20), "min_samples_leaf": randint(1, 10)},
    n_iter=20, cv=5, scoring="f1", n_jobs=-1, random_state=42,
)
search.fit(X_train, y_train)
print(search.best_params_, search.best_score_)`, ""]]]
    ]],
    ["Chọn model", "Choosing a model", [
      ["Phân loại và hồi quy", "Classification and regression",
        "Bắt đầu bằng model đơn giản làm mốc so sánh. Với dữ liệu bảng, gradient boosting thường tốt nhất và nhận luôn giá trị thiếu.",
        "Begin with a simple model as a baseline. On tabular data gradient boosting is usually best, and it accepts missing values directly.",
        [[`from sklearn.dummy import DummyClassifier
from sklearn.ensemble import HistGradientBoostingClassifier, HistGradientBoostingRegressor
from sklearn.linear_model import LogisticRegression, Ridge

candidates = {
    "always the most common": DummyClassifier(),
    "linear": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "boosting": HistGradientBoostingClassifier(),
}
for name, m in candidates.items():
    print(name, cross_val_score(m, X_train, y_train, cv=5).mean())`, ""]]],
      ["Đo kết quả", "Measuring results",
        "Accuracy gây hiểu lầm khi dữ liệu lệch: 99% mẫu âm thì đoán toàn âm cũng đạt 99%. Precision trả lời \"báo dương thì đúng bao nhiêu\", recall trả lời \"tìm được bao nhiêu mẫu dương\". Chọn ngưỡng theo cái giá của từng loại sai.",
        "Accuracy misleads on unbalanced data: with 99% negatives, always guessing negative scores 99%. Precision asks how many positive calls are right, and recall how many positives are found. Choose the threshold by the cost of each mistake.",
        [[`from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score

pred = model.predict(X_test)
print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))

prob = model.predict_proba(X_test)[:, 1]
print(roc_auc_score(y_test, prob))
strict = prob > 0.8                   # fewer false alarms, more misses`, ""]]],
      ["Không có nhãn", "Without labels",
        "`KMeans` chia nhóm khi biết trước số nhóm, `HDBSCAN` tự tìm số nhóm. `PCA` rút bớt số cột mà giữ phần lớn thông tin. Nhớ chuẩn hóa thang đo trước.",
        "`KMeans` groups data when you know the number of groups, and `HDBSCAN` finds it. `PCA` reduces columns while keeping most of the information. Scale the data first.",
        [[`from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

Z = StandardScaler().fit_transform(X)
flat = PCA(n_components=2).fit(Z)
print(flat.explained_variance_ratio_)
labels = KMeans(n_clusters=3, random_state=42).fit_predict(Z)`, ""]]]
    ]],
    ["Dùng thật", "In production", [
      ["Hiểu model", "Understanding the model",
        "`permutation_importance` xáo trộn từng cột rồi xem điểm giảm bao nhiêu. Cột quan trọng bất thường thường là dấu hiệu rò rỉ đáp án vào dữ liệu.",
        "`permutation_importance` shuffles each column and measures the drop in score. A suspiciously important column often means the answer leaked into the data.",
        [[`from sklearn.inspection import permutation_importance

r = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=42)
for i in r.importances_mean.argsort()[::-1][:5]:
    print(i, r.importances_mean[i])`, ""]]],
      ["Lưu và triển khai", "Saving and deploying",
        "Lưu cả pipeline chứ không chỉ model. File joblib chạy được code khi mở, nên chỉ mở file của mình, và phải dùng đúng phiên bản scikit-learn lúc lưu.",
        "Save the whole pipeline, not only the model. A joblib file can run code when opened, so load only your own, with the same scikit-learn version that saved it.",
        [[`import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel

model = joblib.load("model.joblib")       # saved with joblib.dump(model, "model.joblib")
app = FastAPI()

class Customer(BaseModel):
    age: int
    income: float
    city: str

@app.post("/predict")
def predict(c: Customer):
    return {"probability": float(model.predict_proba(pd.DataFrame([c.model_dump()]))[0, 1])}`, ""]]]
    ]]
];
