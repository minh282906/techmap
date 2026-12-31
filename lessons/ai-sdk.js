LESSONS["ai-sdk"] = [
    ["Dùng AI SDK", "Using AI SDK", [
      ["Gọi model", "Calling a model",
        "Cài gói `ai` và gói của hãng. API key đọc từ biến môi trường `ANTHROPIC_API_KEY`. Muốn đổi hãng thì đổi gói và dòng `model`, phần còn lại giữ nguyên.",
        "Install `ai` and the vendor's package. The API key is read from the `ANTHROPIC_API_KEY` environment variable. To switch vendors, change the package and the `model` line; the rest stays the same.",
        [[`// npm install ai @ai-sdk/anthropic
import { generateText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

const { text } = await generateText({
  model: anthropic("claude-sonnet-5-6"),
  prompt: "Explain a database index in one sentence."
});
console.log(text);`, ""]]],
      ["Hiện chữ dần", "Showing text as it arrives",
        "Câu trả lời dài mà đợi xong mới hiện thì người dùng tưởng app bị treo. `streamText` trả từng đoạn chữ ngay khi model viết ra.",
        "If a long answer only appears once finished, people think the app has frozen. `streamText` hands over each piece as the model writes it.",
        [[`import { streamText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

const result = streamText({
  model: anthropic("claude-sonnet-5-6"),
  prompt: "Write a short welcome message for a bookshop."
});
for await (const part of result.textStream) {
  process.stdout.write(part);
}`, ""]]],
      ["Lấy JSON đúng schema", "Getting JSON that fits a schema",
        "Khi code cần đọc kết quả, hãy mô tả schema bằng Zod thay vì dặn model trả JSON. Kết quả đã được kiểm tra và có sẵn kiểu TypeScript, nhưng nội dung vẫn có thể sai.",
        "When your code has to read the result, describe a schema with Zod instead of asking for JSON in the prompt. The result is checked and typed, though its content can still be wrong.",
        [[`import { generateText, Output } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { z } from "zod";

const { output } = await generateText({
  model: anthropic("claude-sonnet-5-6"),
  output: Output.object({
    schema: z.object({ product: z.string(), quantity: z.number() })
  }),
  prompt: "Order: two wireless mice, please."
});
console.log(output.product, output.quantity);`, ""]]],
      ["Agent có giới hạn và bước duyệt", "An agent with limits and approval",
        "Tool đọc thì cho chạy luôn, tool tốn tiền thì chờ người duyệt. `stopWhen` chặn agent chạy mãi.",
        "Let read-only tools run, and make tools that spend money wait for a person. `stopWhen` keeps the agent from running forever.",
        [[`import { ToolLoopAgent, tool, isStepCount } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { z } from "zod";

const STOCK = { mouse: 12, keyboard: 0 };
const input = z.object({ product: z.enum(["mouse", "keyboard"]) });

const agent = new ToolLoopAgent({
  model: anthropic("claude-sonnet-5-6"),
  tools: {
    checkStock: tool({
      description: "Units of a product in stock",
      inputSchema: input,
      execute: async ({ product }) => STOCK[product]
    }),
    reorder: tool({
      description: "Order more units from the supplier",
      inputSchema: input,
      execute: async ({ product }) => "Ordered " + product
    })
  },
  toolApproval: { reorder: "user-approval" },
  stopWhen: isStepCount(5)
});
const { text } = await agent.generate({ prompt: "Any keyboards left?" });
console.log(text);`, ""]]]
    ]]
];
