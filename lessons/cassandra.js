LESSONS["cassandra"] = [
    ["Dùng Cassandra", "Using Cassandra", [
      ["Thiết kế theo truy vấn", "Query-first design",
        "Mỗi truy vấn có bảng riêng, chấp nhận lưu trùng. Partition key quyết định dữ liệu nằm ở node nào, clustering key quyết định thứ tự bên trong.",
        "Give each query its own table and accept duplicated data. The partition key decides which nodes hold the data, and clustering keys decide the order inside.",
        [[`CREATE KEYSPACE chat WITH replication = {'class': 'NetworkTopologyStrategy', 'dc1': 3};

CREATE TABLE chat.messages (
  room_id uuid,
  day     date,
  sent_at timeuuid,
  body    text,
  PRIMARY KEY ((room_id, day), sent_at)
) WITH CLUSTERING ORDER BY (sent_at DESC);`, ""]]],
      ["Đọc và ghi", "Reads and writes",
        "Truy vấn phải có đủ partition key. Cần `ALLOW FILTERING` thường là dấu hiệu thiếu bảng. `INSERT` thực chất là upsert.",
        "Queries must include the whole partition key. Needing `ALLOW FILTERING` usually means a table is missing. `INSERT` is really an upsert.",
        [[`INSERT INTO chat.messages (room_id, day, sent_at, body)
VALUES (62c36092-82a1-3a00-93d1-46196ee77204, '2026-05-01', now(), 'hi') USING TTL 2592000;

SELECT body FROM chat.messages
WHERE room_id = 62c36092-82a1-3a00-93d1-46196ee77204 AND day = '2026-05-01' LIMIT 50;`, ""]]],
      ["Consistency và tombstone", "Consistency and tombstones",
        "Với ba bản sao, ghi và đọc cùng ở mức `QUORUM` thì luôn thấy dữ liệu mới nhất. Xóa tạo tombstone và làm chậm đọc, nên tránh dùng bảng Cassandra làm hàng đợi.",
        "With three replicas, `QUORUM` writes plus `QUORUM` reads always see the latest data. Deletes create tombstones that slow reads, so don't use a Cassandra table as a queue.",
        [[`nodetool status
nodetool tablestats chat.messages
nodetool repair -pr chat`, "", "sh"]]]
    ]]
];
