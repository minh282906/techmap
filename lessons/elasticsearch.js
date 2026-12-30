LESSONS["elasticsearch"] = [
    ["Dùng Elasticsearch", "Using Elasticsearch", [
      ["Mapping", "Mappings",
        "`text` được tách từ để tìm kiếm, `keyword` giữ nguyên để lọc và gom nhóm. Kiểu của trường đã có không đổi được, phải tạo index mới rồi reindex.",
        "`text` is analysed for search, while `keyword` stays exact for filters and grouping. You can't change an existing field's type: create a new index and reindex.",
        [[`PUT /products
{
  "mappings": { "properties": {
    "name":  { "type": "text", "fields": { "raw": { "type": "keyword" } } },
    "brand": { "type": "keyword" },
    "price": { "type": "double" }
  } }
}`, ""]]],
      ["Tìm kiếm", "Searching",
        "`must` tính điểm liên quan, `filter` chỉ lọc nên nhanh hơn và cache được. `fuzziness` chấp nhận gõ sai.",
        "`must` affects the relevance score; `filter` only filters, so it's faster and cacheable. `fuzziness` tolerates typos.",
        [[`GET /products/_search
{
  "query": { "bool": {
    "must":   [{ "match": { "name": { "query": "wireles mouse", "fuzziness": "AUTO" } } }],
    "filter": [{ "term": { "brand": "logi" } }, { "range": { "price": { "lte": 50 } } }]
  } },
  "aggs": { "brands": { "terms": { "field": "brand" } } }
}`, ""]]],
      ["Đưa dữ liệu vào", "Indexing data",
        "Dùng `_bulk` cho nhiều document. Dữ liệu mới tìm thấy sau khoảng một giây. Giữ dữ liệu gốc ở database chính, Elasticsearch là bản sao để tìm.",
        "Use `_bulk` for many documents. New data becomes searchable after about a second. Keep the source of truth in your main database and treat Elasticsearch as a search copy.",
        [[`POST /_bulk
{ "index": { "_index": "products", "_id": "1" } }
{ "name": "Wireless mouse", "brand": "logi", "price": 25 }
{ "delete": { "_index": "products", "_id": "2" } }`, ""]]]
    ]]
];
