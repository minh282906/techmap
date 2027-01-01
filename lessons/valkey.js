LESSONS["valkey"] = [
    ["Dùng Valkey", "Using Valkey", [
      ["Chạy thử", "Trying it",
        "Lệnh y như Redis. `EX 60` là tự xóa sau 60 giây.",
        "Commands are the same as in Redis. `EX 60` deletes the key after 60 seconds.",
        [[`docker run -d --name valkey -p 127.0.0.1:6379:6379 valkey/valkey
docker exec -it valkey valkey-cli`, "", "sh"],
        [`SET session:42 "an" EX 60
TTL session:42
INCR visits
HSET user:1 name "An" city "Hanoi"
HGETALL user:1`, "", "text"]]],
      ["Nối từ Python", "Connecting from Python",
        "Thư viện `valkey` viết giống `redis`. Code cũ dùng thư viện `redis` cũng nối vào được.",
        "The `valkey` package mirrors `redis`. Existing code on the `redis` package connects too.",
        [[`import valkey

db = valkey.Valkey(host="localhost", port=6379, decode_responses=True)
db.set("greeting", "xin chao", ex=60)
print(db.get("greeting"))`, "", "python"]]],
      ["Dùng làm cache", "Using it as a cache",
        "Hỏi cache trước, không có mới hỏi database rồi cất lại. Giới hạn RAM và cho xóa key ít dùng.",
        "Ask the cache first; on a miss, query the database and store the result. Cap the memory and let rarely used keys go.",
        [[`CONFIG SET maxmemory 256mb
CONFIG SET maxmemory-policy allkeys-lru`, "", "text"],
        [`import json

def get_product(db, cache, id):
    key = f"product:{id}"
    if (hit := cache.get(key)) is not None:
        return json.loads(hit)
    row = db.find_product(id)
    cache.set(key, json.dumps(row), ex=300)
    return row`, "", "python"]]]
    ]]
];
