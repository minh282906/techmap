LESSONS["gazebo"] = [
    ["Dùng Gazebo", "Using Gazebo", [
      ["Mở thế giới mẫu", "Opening a sample world",
        "`-s` chạy phần tính toán không cần cửa sổ, hợp cho server.",
        "`-s` runs only the calculations with no window, good for servers.",
        [[`gz sim shapes.sdf
gz sim -s shapes.sdf -v 4`, "", "sh"]]],
      ["Viết một thế giới", "Writing a world",
        "Mặt đất, ánh sáng có thể thêm sau. Đây là một cái hộp nặng 1 kg rơi từ độ cao 2 m.",
        "Ground and light can come later. This is a 1 kg box dropped from 2 m.",
        [[`<sdf version="1.10">
  <world name="demo">
    <model name="box">
      <pose>0 0 2 0 0 0</pose>
      <link name="link">
        <inertial><mass>1</mass></inertial>
        <collision name="c"><geometry><box><size>1 1 1</size></box></geometry></collision>
        <visual name="v"><geometry><box><size>1 1 1</size></box></geometry></visual>
      </link>
    </model>
  </world>
</sdf>`, "", "xml"]]],
      ["Nối với ROS 2", "Connecting to ROS 2",
        "Cầu nối chuyển tin qua lại, code điều khiển dùng chung cho robot ảo và robot thật.",
        "The bridge passes messages both ways, so the same control code drives the virtual and the real robot.",
        [[`ros2 run ros_gz_bridge parameter_bridge \\
  /cmd_vel@geometry_msgs/msg/Twist@gz.msgs.Twist`, "", "sh"]]]
    ]]
];
