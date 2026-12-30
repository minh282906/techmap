LESSONS["kafka"] = [
    ["Dùng Kafka", "Using Kafka", [
      ["Topic, partition, consumer group", "Topics, partitions, consumer groups",
        "Thứ tự chỉ đảm bảo trong một partition. Cùng key vào cùng partition. Mỗi partition chỉ do một consumer trong group đọc, nên số partition là giới hạn song song.",
        "Order holds only within a partition, and equal keys go to the same one. Each partition is read by one consumer per group, so partitions cap parallelism.",
        [[`kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 6 --replication-factor 3
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing`, "", "sh"]]],
      ["Producer", "Producers",
        "`acks=all` cùng producer idempotent tránh mất và tránh trùng do gửi lại. `send` là bất đồng bộ, phải xem kết quả trong callback.",
        "`acks=all` with an idempotent producer avoids loss and duplicates from retries. `send` is asynchronous, so check the callback.",
        [[`props.put("acks", "all");
props.put("enable.idempotence", "true");
try (var producer = new KafkaProducer<String, String>(props)) {
    producer.send(new ProducerRecord<>("orders", order.customerId(), json), (meta, error) -> {
        if (error != null) log.error("send failed", error);
    });
}`, ""]]],
      ["Consumer", "Consumers",
        "Commit offset sau khi xử lý xong thì được at-least-once, nghĩa là có thể nhận trùng. Xử lý phải idempotent, ví dụ upsert theo id của event.",
        "Committing offsets after processing gives at-least-once delivery, so duplicates can happen. Make processing idempotent, for example by upserting on the event id.",
        [[`props.put("enable.auto.commit", "false");
consumer.subscribe(List.of("orders"));
while (running) {
    for (var record : consumer.poll(Duration.ofMillis(500))) {
        repository.upsert(record.key(), record.value());
    }
    consumer.commitSync();
}`, ""]]]
    ]]
];
