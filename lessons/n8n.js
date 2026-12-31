LESSONS["n8n"] = [
    ["Dùng n8n", "Using n8n", [
      ["Chạy thử trên máy", "Trying it locally",
        "Volume `n8n_data` giữ quy trình và khóa mã hóa, xóa container vẫn còn. Mở `localhost:5678` để tạo tài khoản chủ.",
        "The `n8n_data` volume keeps workflows and the encryption key even if the container is removed. Open `localhost:5678` to create the owner account.",
        [["docker volume create n8n_data\ndocker run -it --rm --name n8n -p 5678:5678 \\\n  -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n", "", "sh"]]],
      ["Nhận dữ liệu bằng webhook", "Receiving data with a webhook",
        "Node Webhook có hai địa chỉ. Địa chỉ test chỉ nghe khi bạn đang bấm chạy thử, địa chỉ thật hoạt động sau khi publish quy trình.",
        "The Webhook node has two addresses. The test one only listens while you run a test; the production one works once the workflow is published.",
        [["curl -X POST http://localhost:5678/webhook-test/orders \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"customer\": \"An\", \"total\": 1500000}'", "", "sh"]]],
      ["Chèn code vào giữa", "Adding code in the middle",
        "Node Code nhận danh sách item, mỗi item có dữ liệu trong `json`, và phải trả về đúng dạng đó.",
        "The Code node receives a list of items, each with its data in `json`, and must return the same shape.",
        [["// Code node, mode: Run Once for All Items\nconst big = $input.all().filter((item) => item.json.total > 1000000);\nreturn big.map((item) => ({\n  json: { ...item.json, label: \"VIP\" }\n}));", "", "js"]]],
      ["Đưa AI vào cho đúng chỗ", "Putting AI in the right place",
        "AI hợp với việc đọc hiểu như phân loại email. Điều kiện rõ ràng thì dùng node IF cho rẻ và chắc. Việc gửi tiền, xóa dữ liệu cần người duyệt.",
        "AI suits reading tasks such as sorting email. For clear conditions an IF node is cheaper and more reliable. Payments and deletions need a person to approve.",
        [["Gmail trigger: new email\n  > AI: refund, question or spam?\n  > Switch on the answer\n      refund    > wait for approval > create refund task\n      question  > draft a reply (do not send)\n      spam      > archive", ""]]]
    ]]
];
