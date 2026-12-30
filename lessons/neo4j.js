LESSONS["neo4j"] = [
    ["Dùng Neo4j", "Using Neo4j", [
      ["Node và relationship", "Nodes and relationships",
        "Ngoặc tròn là node, mũi tên là relationship. `MERGE` tìm trước, chưa có mới tạo, nên chạy lại không bị trùng.",
        "Round brackets are nodes and arrows are relationships. `MERGE` looks first and creates only if missing, so running it again makes no duplicates.",
        [[`CREATE CONSTRAINT person_id IF NOT EXISTS
FOR (p:Person) REQUIRE p.id IS UNIQUE;

MERGE (an:Person {id: 1}) SET an.name = 'An'
MERGE (binh:Person {id: 2}) SET binh.name = 'Binh'
MERGE (an)-[:FOLLOWS {since: 2026}]->(binh);`, ""]]],
      ["Truy vấn quan hệ", "Querying relationships",
        "Vẽ ra hình dạng cần tìm rồi lấy kết quả. Ví dụ này gợi ý người mà bạn bè của An theo dõi nhưng An chưa theo dõi.",
        "Draw the shape you want, then return the parts you need. This one suggests people followed by those An follows, but not yet by An.",
        [[`MATCH (me:Person {id: $id})-[:FOLLOWS]->()-[:FOLLOWS]->(other)
WHERE other <> me AND NOT (me)-[:FOLLOWS]->(other)
RETURN other.name AS name, count(*) AS mutual
ORDER BY mutual DESC
LIMIT 10;`, ""]]],
      ["Đường đi", "Paths",
        "`{1,4}` nghĩa là đi từ một tới bốn bước. Luôn đặt giới hạn trên, vì số đường tăng rất nhanh theo mỗi bước.",
        "`{1,4}` means one to four steps. Always set an upper limit, since the number of paths grows quickly with each step.",
        [[`MATCH p = SHORTEST 1 (a:Person {id: 1})-[:FOLLOWS]->{1,4}(b:Person {id: 9})
RETURN [n IN nodes(p) | n.name] AS route;`, ""]]]
    ]]
];
