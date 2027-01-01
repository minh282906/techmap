LESSONS["drizzle"] = [
    ["Dùng Drizzle", "Using Drizzle", [
      ["Khai báo bảng", "Declaring tables",
        "Kiểu của mỗi dòng được suy ra từ đây.",
        "The type of each row is worked out from this.",
        [[`import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
  price: integer().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;`, "", "ts"]]],
      ["Truy vấn", "Querying",
        "Thứ tự giống câu SQL.",
        "The order matches SQL.",
        [[`import { desc, lt } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { products } from "./schema";

const db = drizzle(process.env.DATABASE_URL!);

await db.insert(products).values({ name: "Pen", price: 5 });

const cheap = await db
  .select()
  .from(products)
  .where(lt(products.price, 100))
  .orderBy(desc(products.createdAt))
  .limit(10);`, "", "ts"]]],
      ["Migration", "Migrations",
        "`generate` so khai báo với lần trước rồi viết file SQL, `migrate` mới chạy file đó.",
        "`generate` compares with last time and writes a SQL file; `migrate` runs it.",
        [[`npx drizzle-kit generate
npx drizzle-kit migrate
npx drizzle-kit studio`, "", "sh"]]]
    ]]
];
