LESSONS["supabase"] = [
    ["Dùng Supabase", "Using Supabase", [
      ["Truy vấn từ client", "Querying from the client",
        "Supabase là PostgreSQL có API sinh sẵn. Khóa publishable được phép nằm trong web, còn secret key thì chỉ dùng ở server.",
        "Supabase is PostgreSQL with a generated API. The publishable key may appear in a web page; the secret key belongs only on a server.",
        [[`import { createClient } from "@supabase/supabase-js";
const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_KEY);

const { data, error } = await supabase.from("posts")
  .select("id, title, author:profiles(name)")
  .eq("published", true)
  .order("created_at", { ascending: false })
  .limit(20);
if (error) throw error;`, ""]]],
      ["Row Level Security", "Row Level Security",
        "Vì client gọi thẳng database, RLS là lớp bảo vệ chính. Bảng chưa bật RLS thì ai có khóa công khai cũng đọc được. Viết policy cho từng loại thao tác.",
        "Because clients query the database directly, RLS is the main protection. Without it, anyone with the public key can read a table. Write a policy for each operation.",
        [[`alter table posts enable row level security;

create policy "read published" on posts for select
  using (published or (select auth.uid()) = author_id);

create policy "insert own" on posts for insert to authenticated
  with check ((select auth.uid()) = author_id);`, ""]]],
      ["Auth, realtime, chạy local", "Auth, realtime, local setup",
        "CLI dựng cả hệ thống trên máy bằng Docker. Thay đổi schema lưu thành migration và commit.",
        "The CLI runs the whole stack locally with Docker. Save schema changes as migrations and commit them.",
        [[`await supabase.auth.signInWithOtp({ email });
supabase.channel("posts")
  .on("postgres_changes", { event: "INSERT", schema: "public", table: "posts" }, (p) => add(p.new))
  .subscribe();`, ""],
        [`npx supabase start
npx supabase migration new add_posts
npx supabase db push
npx supabase gen types typescript --local > database.types.ts`, "", "sh"]]]
    ]]
];
