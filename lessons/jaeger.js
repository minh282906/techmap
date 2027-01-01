LESSONS["jaeger"] = [
    ["Dùng Jaeger", "Using Jaeger", [
      ["Chạy thử", "Trying it",
        "Mở `http://localhost:16686`. Cổng 4318 nhận dữ liệu OpenTelemetry.",
        "Open `http://localhost:16686`. Port 4318 takes OpenTelemetry data.",
        [[`docker run --rm --name jaeger \\
  -p 127.0.0.1:16686:16686 \\
  -p 127.0.0.1:4318:4318 \\
  cr.jaegertracing.io/jaegertracing/jaeger:2.23.0`, "", "sh"]]],
      ["Gửi trace từ Python", "Sending traces from Python",
        "Hai span lồng nhau, trong Jaeger hiện thành hai thanh.",
        "Two nested spans appear in Jaeger as two bars.",
        [[`# pip install opentelemetry-sdk opentelemetry-exporter-otlp-proto-http
import time
from opentelemetry import trace
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor

provider = TracerProvider(resource=Resource.create({"service.name": "shop"}))
provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter()))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("shop")

with tracer.start_as_current_span("checkout"):
    with tracer.start_as_current_span("query-database"):
        time.sleep(0.2)

provider.shutdown()  # send what is left`, "", "python"]]],
      ["Đọc một trace", "Reading a trace",
        "Ba hình dạng hay gặp.",
        "Three common shapes.",
        [[`One long bar            that step itself is slow
Many short bars in a row  N+1 queries: fetch them together
Gap between bars        waiting for a queue, a lock or the network`, "", "text"]]]
    ]]
];
