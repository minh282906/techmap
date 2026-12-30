LESSONS["langchain"] = [
    ["Dùng LangChain", "Using LangChain", [
      ["Gọi model", "Calling a model",
        "Tên model viết dạng `hãng:model`. API key đọc từ biến môi trường, đừng ghi vào code.",
        "Model names use `provider:model`. API keys are read from environment variables, so keep them out of the code.",
        [[`# pip install langchain langchain-anthropic
from langchain.chat_models import init_chat_model

model = init_chat_model("anthropic:claude-sonnet-5-6")
reply = model.invoke("Explain a database index in one sentence.")
print(reply.text)`, ""]]],
      ["Agent có tool", "An agent with a tool",
        "Docstring nói cho model biết khi nào nên dùng tool, nên viết rõ. Hàm chạy trên máy bạn, vì vậy phải tự kiểm tra tham số.",
        "The docstring tells the model when to use the tool, so write it clearly. The function runs on your machine, so check its arguments yourself.",
        [[`from langchain.agents import create_agent

STOCK = {"mouse": 12, "keyboard": 0}

def check_stock(product: str) -> str:
    """Return how many units of a product are in stock."""
    if product not in STOCK:
        return "Unknown product"
    return str(STOCK[product])

agent = create_agent("anthropic:claude-sonnet-5-6", tools=[check_stock])
result = agent.invoke({"messages": [{"role": "user", "content": "Any keyboards left?"}]})
print(result["messages"][-1].text)`, ""]]]
    ]]
];
