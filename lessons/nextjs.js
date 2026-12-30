LESSONS["nextjs"] = [
    ["App Router", "The App Router", [
      ["File và route", "Files and routes",
        "Thư mục trong `app/` là URL, `page.tsx` là trang, `layout.tsx` bọc các trang con và giữ nguyên khi chuyển trang. `[id]` là tham số, và `params` là Promise nên phải `await`.",
        "Folders in `app/` are URLs, `page.tsx` is the page and `layout.tsx` wraps children and persists across navigation. `[id]` is a parameter, and `params` is a Promise you must `await`.",
        [[`// app/posts/[id]/page.tsx
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await db.post.findUnique({ where: { id } });
  if (!post) notFound();
  return <article><h1>{post.title}</h1>{post.body}</article>;
}`, ""]]],
      ["Server và Client Component", "Server and Client Components",
        "Component mặc định chạy ở server: đọc database được, không gửi JavaScript xuống. Cần state, sự kiện hoặc API trình duyệt thì thêm `\"use client\"`. Đặt ranh giới này càng gần lá càng tốt.",
        "Components run on the server by default: they can read the database and ship no JavaScript. Add `\"use client\"` for state, events or browser APIs. Push that boundary as close to the leaves as possible.",
        [[`"use client";
import { useState } from "react";

export function LikeButton({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial);
  return <button onClick={() => setLikes(likes + 1)}>{likes}</button>;
}`, ""]]],
      ["Server Action và cache", "Server Actions and caching",
        "Server Action là hàm server gọi được từ form. Nó là một endpoint công khai, nên phải kiểm tra đăng nhập và dữ liệu ngay trong hàm. Sửa xong thì `revalidatePath` để trang lấy dữ liệu mới.",
        "A Server Action is a server function called from a form. It's a public endpoint, so check the session and the input inside it. Call `revalidatePath` afterwards so the page fetches fresh data.",
        [[`"use server";
import { revalidatePath } from "next/cache";

export async function addPost(form: FormData) {
  const user = await requireUser();
  const title = String(form.get("title") ?? "").trim();
  if (!title) return { error: "Title is required" };
  await db.post.create({ data: { title, authorId: user.id } });
  revalidatePath("/posts");
}`, ""]]]
    ]]
];
