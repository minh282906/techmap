LESSONS["shadcn"] = [
    ["Dùng shadcn/ui", "Using shadcn/ui", [
      ["Thêm component", "Adding components",
        "`init` chạy một lần cho mỗi dự án. File được ghi vào `components/ui`, mở ra sửa như code của bạn.",
        "Run `init` once per project. Files go into `components/ui`; open and edit them like your own code.",
        [[`npx shadcn@latest init
npx shadcn@latest add button dialog`, "", "sh"]]],
      ["Dùng trong trang", "Using them in a page",
        "`variant` đổi kiểu, `className` thêm class Tailwind. Muốn có kiểu nút mới thì thêm variant ngay trong `button.tsx`.",
        "`variant` switches style and `className` adds Tailwind classes. For a new button style, add a variant in `button.tsx`.",
        [[`import { Button } from "@/components/ui/button";

export function CartActions({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex gap-2">
      <Button type="submit">Checkout</Button>
      <Button variant="outline" onClick={onClear}>Clear cart</Button>
    </div>
  );
}`, ""]]]
    ]]
];
