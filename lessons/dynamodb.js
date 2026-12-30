LESSONS["dynamodb"] = [
    ["Dùng DynamoDB", "Using DynamoDB", [
      ["Khóa và truy vấn", "Keys and queries",
        "`Query` đọc trong một partition key và sắp theo sort key. `Scan` đọc cả bảng và tính tiền theo lượng đọc, chỉ dùng cho việc hiếm.",
        "`Query` reads within one partition key, ordered by the sort key. `Scan` reads the whole table and bills for it, so keep it for rare jobs.",
        [[`import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Items } = await client.send(new QueryCommand({
  TableName: "shop",
  KeyConditionExpression: "pk = :pk AND begins_with(sk, :sk)",
  ExpressionAttributeValues: { ":pk": "USER#1", ":sk": "ORDER#" },
  ScanIndexForward: false,
  Limit: 20
}));`, ""]]],
      ["Ghi có điều kiện", "Conditional writes",
        "Điều kiện được kiểm tra cùng lúc với việc ghi, nên tránh được ghi đè. Nhiều item cần đổi cùng nhau thì dùng `TransactWrite`.",
        "Conditions are checked together with the write, which prevents overwrites. Use `TransactWrite` when several items must change together.",
        [[`await client.send(new UpdateCommand({
  TableName: "shop",
  Key: { pk: "PRODUCT#7", sk: "STOCK" },
  UpdateExpression: "SET quantity = quantity - :n",
  ConditionExpression: "quantity >= :n",
  ExpressionAttributeValues: { ":n": 1 }
}));`, ""]]],
      ["Index phụ và chi phí", "Secondary indexes and cost",
        "GSI cho truy vấn theo khóa khác nhưng đọc trễ một chút và tính tiền ghi thêm. Chế độ on-demand hợp khi tải thất thường. Khóa phân bố lệch gây hot partition.",
        "A GSI queries by another key, with slightly stale reads and extra write cost. On-demand mode suits uneven load. Skewed keys create hot partitions.",
        [[`aws dynamodb create-table --table-name shop --billing-mode PAY_PER_REQUEST \\
  --attribute-definitions AttributeName=pk,AttributeType=S AttributeName=sk,AttributeType=S \\
  --key-schema AttributeName=pk,KeyType=HASH AttributeName=sk,KeyType=RANGE`, "", "sh"]]]
    ]]
];
