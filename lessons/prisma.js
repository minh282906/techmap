LESSONS["prisma"] = [
    ["Dùng Prisma", "Using Prisma", [
      ["Schema và migration", "Schema and migrations",
        "Model khai trong `schema.prisma`. `migrate dev` sinh file SQL để xem lại, `migrate deploy` chạy trên production.",
        "Models live in `schema.prisma`. `migrate dev` generates SQL you can review, and `migrate deploy` runs in production.",
        [[`model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  posts Post[]
}

model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id])
  authorId Int
  @@index([authorId])
}`, ""],
        [`npx prisma migrate dev --name init
npx prisma migrate deploy
npx prisma studio`, "", "sh"]]],
      ["Truy vấn có kiểu", "Typed queries",
        "Kiểu trả về thay đổi theo `select` và `include`. Chỉ chọn cột cần để giảm dữ liệu.",
        "The return type follows `select` and `include`. Pick only the columns you need.",
        [[`const user = await prisma.user.findUnique({
  where: { email },
  select: { id: true, posts: { where: { title: { contains: "sql" } }, take: 5 } }
});`, ""]]],
      ["Transaction và SQL thuần", "Transactions and raw SQL",
        "`$transaction` với một hàm sẽ rollback khi có lỗi. `$queryRaw` dạng template tự tham số hóa, còn `$queryRawUnsafe` thì không.",
        "`$transaction` with a function rolls back on error. The `$queryRaw` template parameterises values; `$queryRawUnsafe` doesn't.",
        [[`await prisma.$transaction(async (tx) => {
  const from = await tx.account.update({ where: { id: a }, data: { balance: { decrement: 100 } } });
  if (from.balance < 0) throw new Error("Insufficient funds");
  await tx.account.update({ where: { id: b }, data: { balance: { increment: 100 } } });
});
const rows = await prisma.$queryRaw\`SELECT date_trunc('day', "createdAt") d, count(*) FROM "Post" GROUP BY 1\`;`, ""]]]
    ]]
];
