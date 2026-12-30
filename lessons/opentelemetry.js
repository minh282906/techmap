LESSONS["opentelemetry"] = [
    ["Dùng OpenTelemetry", "Using OpenTelemetry", [
      ["Không cần sửa code", "Without changing code",
        "Công cụ này tự gắn vào các thư viện đã cài như Flask, Django, requests. In ra màn hình trước để xem dữ liệu có gì.",
        "This tool hooks into installed libraries such as Flask, Django and requests. Print to the screen first to see what the data looks like.",
        [[`pip install opentelemetry-distro opentelemetry-exporter-otlp
opentelemetry-bootstrap -a install

opentelemetry-instrument \\
  --service_name shop \\
  --traces_exporter console \\
  --metrics_exporter none \\
  python app.py`, "", "sh"]]],
      ["Tự tạo span", "Your own spans",
        "Bọc đoạn quan trọng trong một span và gắn vài thông tin để tìm lại. Span lồng nhau tự thành quan hệ cha con.",
        "Wrap an important section in a span and attach a few details so you can find it later. Nested spans become parent and child.",
        [[`from opentelemetry import trace

tracer = trace.get_tracer("shop.checkout")

def checkout(order_id: int, items: list[str]) -> None:
    with tracer.start_as_current_span("checkout") as span:
        span.set_attribute("order.id", order_id)
        span.set_attribute("order.items", len(items))
        with tracer.start_as_current_span("charge-card"):
            ...  # call the payment service`, ""]]]
    ]]
];
