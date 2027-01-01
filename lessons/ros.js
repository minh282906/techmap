LESSONS["ros"] = [
    ["Dùng ROS 2", "Using ROS 2", [
      ["Thử hai node có sẵn", "Trying two ready-made nodes",
        "Mở hai terminal. Một bên nói, một bên nghe.",
        "Open two terminals. One talks, the other listens.",
        [[`source /opt/ros/lyrical/setup.bash
ros2 run demo_nodes_cpp talker

# second terminal
source /opt/ros/lyrical/setup.bash
ros2 run demo_nodes_py listener`, "", "bash"]]],
      ["Viết một node", "Writing a node",
        "Node này gửi lệnh tốc độ mười lần mỗi giây. Robot nghe topic `/cmd_vel` sẽ chạy tới.",
        "This node sends a speed command ten times a second. A robot listening to `/cmd_vel` will drive forward.",
        [[`import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist

class Drive(Node):
    def __init__(self):
        super().__init__('drive')
        self.pub = self.create_publisher(Twist, '/cmd_vel', 10)
        self.create_timer(0.1, self.tick)

    def tick(self):
        msg = Twist()
        msg.linear.x = 0.2   # metres per second
        self.pub.publish(msg)

rclpy.init()
rclpy.spin(Drive())`, "", "python"]]],
      ["Xem robot đang nói gì", "Seeing what the robot says",
        "Ghi lại dữ liệu rồi phát lại ở nhà, khỏi cần robot bên cạnh.",
        "Record the data and replay it at home without the robot.",
        [[`ros2 topic list
ros2 topic echo /cmd_vel
ros2 bag record -a
ros2 bag play <folder>`, "", "sh"]]]
    ]]
];
