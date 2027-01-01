LESSONS["qdrant"] = [
    ["Dùng Qdrant", "Using Qdrant", [
      ["Chạy và tạo collection", "Running it and creating a collection",
        "`size` phải đúng bằng độ dài vector mà model của bạn trả về.",
        "`size` must equal the length of the vectors your model returns.",
        [[`docker run -p 127.0.0.1:6333:6333 -v qdrant_data:/qdrant/storage qdrant/qdrant`, "", "sh"],
        [`from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams

client = QdrantClient(url="http://localhost:6333")
client.create_collection(
    "docs",
    vectors_config=VectorParams(size=4, distance=Distance.COSINE),
)`, "", "python"]]],
      ["Thêm và tìm", "Adding and searching",
        "`payload` là thông tin đi kèm. Ví dụ dùng vector 4 số cho dễ nhìn, thực tế dài hàng trăm tới hàng nghìn số.",
        "`payload` is the information kept alongside. The example uses 4 numbers to stay readable; real vectors have hundreds or thousands.",
        [[`from qdrant_client.models import PointStruct

client.upsert("docs", points=[
    PointStruct(id=1, vector=[0.9, 0.1, 0.0, 0.2], payload={"title": "Refunds", "lang": "en"}),
    PointStruct(id=2, vector=[0.1, 0.8, 0.3, 0.0], payload={"title": "Delivery", "lang": "en"}),
])

hits = client.query_points("docs", query=[0.8, 0.2, 0.1, 0.1], limit=1).points
print(hits[0].payload["title"], hits[0].score)`, "", "python"]]],
      ["Lọc khi tìm", "Filtering a search",
        "Chỉ tìm trong phần người dùng được xem. Đây là chỗ nên kiểm tra quyền khi làm RAG.",
        "Search only what the user may see. This is the place to enforce permissions in RAG.",
        [[`from qdrant_client.models import FieldCondition, Filter, MatchValue

hits = client.query_points(
    "docs",
    query=[0.8, 0.2, 0.1, 0.1],
    query_filter=Filter(must=[
        FieldCondition(key="lang", match=MatchValue(value="en")),
    ]),
    limit=5,
).points`, "", "python"]]]
    ]]
];
