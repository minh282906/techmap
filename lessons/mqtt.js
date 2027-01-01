LESSONS["mqtt"] = [
    ["Dùng MQTT", "Using MQTT", [
      ["Thử bằng hai cửa sổ", "Trying it in two windows",
        "`+` thay cho một cấp, `#` thay cho mọi cấp phía sau.",
        "`+` stands for one level and `#` for everything after it.",
        [[`docker run --rm -p 127.0.0.1:1883:1883 eclipse-mosquitto:2 \\
  mosquitto -c /mosquitto-no-auth.conf`, "", "sh"],
        [`mosquitto_sub -h localhost -t "home/+/temp" -v
mosquitto_pub -h localhost -t "home/kitchen/temp" -m "27.4"`, "", "sh"]]],
      ["Nhận tin bằng Python", "Receiving in Python",
        "Đăng ký trong `on_connect` để nối lại là tự đăng ký lại.",
        "Subscribe in `on_connect`, so a reconnect subscribes again.",
        [[`import paho.mqtt.client as mqtt


def on_connect(client, userdata, flags, reason_code, properties):
    client.subscribe("home/#", qos=1)


def on_message(client, userdata, msg):
    print(msg.topic, msg.payload.decode())


client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.on_connect = on_connect
client.on_message = on_message
client.connect("localhost", 1883)
client.loop_forever()`, "", "python"]]],
      ["Biết thiết bị còn sống", "Knowing a device is alive",
        "Last will là tin broker gửi hộ khi thiết bị mất kết nối đột ngột. `retain` giữ tin cuối cho người vào sau.",
        "A last will is sent by the broker when a device drops suddenly. `retain` keeps the last message for late arrivals.",
        [[`import paho.mqtt.client as mqtt

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id="sensor-01")
client.will_set("home/sensor-01/status", "offline", qos=1, retain=True)
client.connect("localhost", 1883)
client.loop_start()
client.publish("home/sensor-01/status", "online", qos=1, retain=True).wait_for_publish()`, "", "python"]]]
    ]]
];
