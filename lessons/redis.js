LESSONS["redis"] = [
    ["Dùng Redis", "Using Redis", [
      ["Cache có hạn", "Caching with expiry",
        "Luôn đặt thời gian hết hạn cho cache. Quy trình cache-aside: đọc Redis, không có thì đọc database rồi ghi lại vào Redis.",
        "Always give cache entries an expiry. Cache-aside means reading Redis first, then the database on a miss, then writing back.",
        [[`async function getUser(id) {
  const key = \`user:\${id}\`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);
  const user = await db.users.find(id);
  await redis.set(key, JSON.stringify(user), { EX: 300 });
  return user;
}`, ""]]],
      ["Kiểu dữ liệu", "Data types",
        "Hash cho object, list cho hàng đợi, set cho tập không trùng, sorted set cho bảng xếp hạng. Mỗi lệnh là atomic nên đếm không bị sai khi nhiều nơi cùng ghi.",
        "Hashes suit objects, lists queues, sets unique items and sorted sets leaderboards. Each command is atomic, so counters stay right under concurrent writes.",
        [[`redis-cli HSET user:1 name An city Hue
redis-cli INCR page:home:views
redis-cli ZADD scores 120 an 95 binh
redis-cli ZRANGE scores 0 9 REV WITHSCORES`, "", "sh"]]],
      ["Giới hạn tần suất và khóa", "Rate limits and locks",
        "Đếm theo khung thời gian để giới hạn request. Khóa bằng `SET NX` cần thời hạn và giá trị ngẫu nhiên, để chỉ người giữ khóa mới mở được.",
        "Count per time window to limit requests. A `SET NX` lock needs an expiry and a random value, so only the holder can release it.",
        [[`const key = \`rate:\${ip}:\${Math.floor(Date.now() / 60000)}\`;
const [count] = await redis.multi().incr(key).expire(key, 60).exec();
if (count > 100) return res.status(429).end();

const token = crypto.randomUUID();
const locked = await redis.set("lock:report", token, { NX: true, PX: 30000 });`, ""]]],
      ["Bộ nhớ và lưu xuống đĩa", "Memory and persistence",
        "Đặt `maxmemory` cùng chính sách xóa, nếu không Redis sẽ báo lỗi hoặc bị hệ điều hành tắt khi hết RAM. AOF giữ dữ liệu tốt hơn snapshot RDB. Không chạy `KEYS *` trên production, dùng `SCAN`.",
        "Set `maxmemory` with an eviction policy, or Redis fails writes or gets killed when RAM runs out. AOF loses less data than RDB snapshots. Use `SCAN`, never `KEYS *`, in production.",
        [[`maxmemory 512mb
maxmemory-policy allkeys-lru
appendonly yes
appendfsync everysec`, ""]]]
    ]]
];
