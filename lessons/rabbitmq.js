LESSONS["rabbitmq"] = [
    ["Dùng RabbitMQ", "Using RabbitMQ", [
      ["Exchange và queue", "Exchanges and queues",
        "Producer gửi vào exchange, exchange chuyển tới queue theo binding. `direct` khớp chính xác, `topic` khớp theo mẫu, `fanout` gửi tất cả.",
        "Producers publish to an exchange, which routes to queues by bindings. `direct` matches exactly, `topic` by pattern and `fanout` sends everywhere.",
        [[`import pika

channel = pika.BlockingConnection(pika.ConnectionParameters("localhost")).channel()
channel.exchange_declare("events", exchange_type="topic", durable=True)
channel.queue_declare("emails", durable=True, arguments={"x-queue-type": "quorum"})
channel.queue_bind("emails", "events", routing_key="order.*")
channel.basic_publish("events", "order.created", b'{"id": 1}',
                      pika.BasicProperties(delivery_mode=2))`, ""]]],
      ["Ack và prefetch", "Acks and prefetch",
        "Chỉ ack sau khi làm xong. Worker chết trước khi ack thì message được giao lại. `prefetch` giới hạn số message mỗi worker giữ, nhờ đó chia việc đều.",
        "Ack only when the work is done. If a worker dies first, the message is redelivered. `prefetch` caps how many each worker holds, which spreads work evenly.",
        [[`def handle(ch, method, properties, body):
    try:
        send_email(body)
        ch.basic_ack(method.delivery_tag)
    except Exception:
        ch.basic_nack(method.delivery_tag, requeue=False)   # to the dead letter exchange

channel.basic_qos(prefetch_count=10)
channel.basic_consume("emails", handle)
channel.start_consuming()`, ""]]],
      ["Dead letter", "Dead letters",
        "Message bị từ chối hoặc quá hạn được chuyển sang exchange dự phòng để xem lại, thay vì lặp vô hạn. Theo dõi độ dài queue vì hàng đợi dài lên là dấu hiệu worker không kịp.",
        "Rejected or expired messages move to a fallback exchange for inspection instead of looping forever. Watch queue length: growth means workers can't keep up.",
        [[`rabbitmqctl set_policy dlx "^emails$" '{"dead-letter-exchange":"failed"}' --apply-to queues
rabbitmqctl list_queues name messages consumers`, "", "sh"]]]
    ]]
];
