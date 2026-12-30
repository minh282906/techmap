LESSONS["appwrite"] = [
    ["Dùng Appwrite", "Using Appwrite", [
      ["Tự host và nối client", "Self-hosting and connecting",
        "Appwrite có bản cloud và bản tự host bằng Docker. Web phải được thêm vào danh sách platform trong Console, nếu không sẽ bị chặn CORS.",
        "Appwrite comes as a cloud service or self-hosted with Docker. Add your site as a platform in the Console or CORS blocks it.",
        [[`import { Client, Account, ID } from "appwrite";

const client = new Client().setEndpoint("https://cloud.appwrite.io/v1").setProject("shop");
const account = new Account(client);
await account.create({ userId: ID.unique(), email, password, name });
await account.createEmailPasswordSession({ email, password });`, ""]]],
      ["Quyền", "Permissions",
        "Quyền gắn vào bảng hoặc từng dòng theo vai trò: `any`, `users`, `user:ID`, `team:ID`. Khóa API của server bỏ qua các quyền này nên không đưa xuống client.",
        "Permissions attach to a table or a row by role: `any`, `users`, `user:ID`, `team:ID`. Server API keys bypass them, so never ship one to a client.",
        [[`import { Permission, Role } from "appwrite";

const permissions = [
  Permission.read(Role.any()),
  Permission.update(Role.user(userId)),
  Permission.delete(Role.team("admins"))
];`, ""]]]
    ]]
];
