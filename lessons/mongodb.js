LESSONS["mongodb"] = [
    ["Dùng MongoDB", "Using MongoDB", [
      ["Đọc và ghi document", "Reading and writing documents",
        "Document là object kiểu JSON. Toán tử như `$set`, `$inc`, `$push` sửa đúng một phần và là atomic trên một document.",
        "A document is a JSON-like object. Operators such as `$set`, `$inc` and `$push` change one part and are atomic per document.",
        [[`db.posts.insertOne({ title: "Hello", tags: ["js"], views: 0, comments: [] });
db.posts.find({ tags: "js", views: { $gte: 10 } }, { title: 1 }).sort({ views: -1 }).limit(10);
db.posts.updateOne({ _id: id }, { $inc: { views: 1 }, $push: { comments: { by: "an", text: "Nice" } } });`, ""]]],
      ["Nhúng hay tham chiếu", "Embed or reference",
        "Dữ liệu luôn đọc cùng nhau thì nhúng. Danh sách tăng không giới hạn thì tách collection, vì một document tối đa 16 MB. Thêm schema validation để dữ liệu không lộn xộn dần.",
        "Embed data that's always read together. Put unbounded lists in their own collection, since a document is capped at 16 MB. Add schema validation so data doesn't drift.",
        [[`db.createCollection("users", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["email"],
    properties: { email: { bsonType: "string" }, age: { bsonType: "int", minimum: 0 } }
  } }
});
db.users.createIndex({ email: 1 }, { unique: true });`, ""]]],
      ["Aggregation", "Aggregation",
        "Pipeline xử lý dữ liệu qua từng bước. Đặt `$match` trước để dùng được index. `$lookup` nối collection nhưng tốn hơn dữ liệu nhúng.",
        "A pipeline processes data in stages. Put `$match` first so it can use an index. `$lookup` joins collections but costs more than embedded data.",
        [[`db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$customerId", total: { $sum: "$total" }, orders: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]);
db.orders.find({ status: "paid" }).explain("executionStats");`, ""]]]
    ]]
];
