LESSONS["storybook"] = [
    ["Dùng Storybook", "Using Storybook", [
      ["Thêm vào dự án", "Adding it to a project",
        "Lệnh tự nhận ra framework bạn đang dùng.",
        "The command detects the framework you use.",
        [[`npm create storybook@latest
npm run storybook
npm run build-storybook`, "", "sh"]]],
      ["Viết story", "Writing stories",
        "Mỗi `export` là một trạng thái. `args` là props, sửa được ngay trên trang.",
        "Each `export` is a state. `args` are props you can edit on the page.",
        [[`import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = { component: Button, args: { children: "Save" } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Normal: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const LongText: Story = { args: { children: "Save and send to everyone on the team" } };`, "", "ts"]]],
      ["Thử thao tác", "Testing an interaction",
        "Hàm `play` chạy sau khi component hiện ra, giống người dùng bấm.",
        "`play` runs after the component appears, acting like a user.",
        [[`import { expect, fn } from "storybook/test";

export const Clicked: Story = {
  args: { onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};`, "", "ts"]]]
    ]]
];
