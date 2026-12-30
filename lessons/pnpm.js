LESSONS["pnpm"] = [
    ["Dùng pnpm", "Using pnpm", [
      ["Khác npm ở đâu", "How it differs from npm",
        "Gói nằm ở một kho chung trên máy và được liên kết vào dự án, nên tiết kiệm đĩa. Code chỉ import được gói đã khai báo, lộ ra dependency bị thiếu.",
        "Packages live in one store on disk and are linked into projects, which saves space. Code can import only declared packages, exposing missing dependencies.",
        [[`pnpm add zod
pnpm add -D vitest
pnpm install --frozen-lockfile
pnpm why react
pnpm dlx create-vite`, "", "sh"]]],
      ["Workspace", "Workspaces",
        "Monorepo khai trong `pnpm-workspace.yaml`. `catalog` giữ một phiên bản dùng chung cho mọi gói.",
        "Declare a monorepo in `pnpm-workspace.yaml`. A `catalog` keeps one shared version across packages.",
        [[`packages:
  - "apps/*"
  - "packages/*"
catalog:
  react: ^19.0.0`, ""],
        [`pnpm --filter web dev
pnpm --filter "./packages/*" build
pnpm -r test`, "", "sh"]]],
      ["Script cài đặt", "Install scripts",
        "Từ bản 10, pnpm không chạy script cài đặt của dependency trừ khi bạn cho phép, để giảm rủi ro chuỗi cung ứng.",
        "Since version 10 pnpm doesn't run dependency install scripts unless you approve them, which reduces supply chain risk.",
        [[`pnpm approve-builds
pnpm store prune`, "", "sh"]]]
    ]]
];
