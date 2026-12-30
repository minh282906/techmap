LESSONS["orbstack"] = [
    ["Dùng OrbStack", "Using OrbStack", [
      ["Thay Docker Desktop", "Replacing Docker Desktop",
        "Cài xong là lệnh `docker` chạy với OrbStack. Mỗi container có tên miền dạng `tên.orb.local`, không cần mở cổng.",
        "After installing, the `docker` command uses OrbStack. Each container gets a domain such as `web.orb.local` with no published port.",
        [[`brew install orbstack
docker run -d --name web nginx
curl http://web.orb.local
docker context use orbstack`, "", "sh"]]],
      ["Máy Linux", "Linux machines",
        "Tạo máy Linux trong vài giây để thử lệnh hoặc service. Thư mục home của Mac được mount sẵn.",
        "Create a Linux machine in seconds to try commands or services. Your Mac home folder is mounted in it.",
        [[`orb create ubuntu dev
orb -m dev
ssh dev@orb
orb delete dev`, "", "sh"]]]
    ]]
];
