LESSONS["graphql"] = [
    ["Dùng GraphQL", "Using GraphQL", [
      ["Schema và truy vấn", "Schemas and queries",
        "Schema khai báo kiểu, dấu `!` là không null. Client chọn đúng trường cần và truyền giá trị qua biến.",
        "The schema declares types, and `!` means non-null. Clients choose exactly the fields they need and pass values as variables.",
        [[`type User { id: ID!  name: String!  posts(first: Int = 10): [Post!]! }
type Post { id: ID!  title: String!  author: User! }
type Query { user(id: ID!): User }
type Mutation { addPost(title: String!): Post! }`, ""],
        [`query UserPage($id: ID!) {
  user(id: $id) { name posts(first: 5) { title } }
}`, ""]]],
      ["Resolver và DataLoader", "Resolvers and DataLoader",
        "Mỗi trường có một resolver. Lấy tác giả cho 20 bài sẽ thành 20 truy vấn, DataLoader gom lại thành một. Tạo loader mới cho mỗi request.",
        "Each field has a resolver. Fetching authors for 20 posts becomes 20 queries; DataLoader batches them into one. Create loaders per request.",
        [[`const context = () => ({
  users: new DataLoader(async (ids) => {
    const rows = await db.users.findMany({ where: { id: { in: ids } } });
    return ids.map((id) => rows.find((r) => r.id === id));
  })
});
const resolvers = {
  Query: { user: (_, { id }, ctx) => ctx.users.load(id) },
  Post: { author: (post, _, ctx) => ctx.users.load(post.authorId) }
};`, ""]]],
      ["Bảo vệ API", "Protecting the API",
        "Một truy vấn lồng sâu có thể làm sập server. Giới hạn độ sâu và độ phức tạp, dùng danh sách truy vấn được duyệt nếu chỉ có client của mình. Lỗi trả về trong mảng `errors`, thường vẫn kèm HTTP 200.",
        "A deeply nested query can take a server down. Limit depth and complexity, and use an allow-list if only your own clients connect. Errors arrive in an `errors` array, often with HTTP 200.",
        []]
    ]]
];
