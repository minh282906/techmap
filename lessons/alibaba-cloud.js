LESSONS["alibaba-cloud"] = [
    ["Dùng Alibaba Cloud", "Using Alibaba Cloud", [
      ["Đăng nhập bằng CLI","Signing in with the CLI","Đăng nhập bằng OAuth thì không phải lưu AccessKey lâu dài trên máy. Tên lệnh theo đúng tên API, ví dụ `DescribeInstances`.","Signing in with OAuth avoids storing a long-lived AccessKey on your machine. Commands follow the API names, such as `DescribeInstances`.",[["aliyun configure --mode OAuth --profile default\naliyun ecs DescribeRegions\naliyun ecs DescribeInstances --RegionId ap-southeast-1","","sh"]]],
      ["Lưu file trên OSS","Storing files in OSS","OSS tương đương S3: file nằm trong bucket, tên bucket không trùng ai. Để bucket ở chế độ riêng tư và phát file qua CDN.","OSS is the equivalent of S3: files live in buckets with globally unique names. Keep buckets private and serve files through a CDN.",[["aliyun oss mb oss://shop-assets\naliyun oss cp ./dist oss://shop-assets/ -r\naliyun oss ls oss://shop-assets","","sh"]]]
    ]]
];
