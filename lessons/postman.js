LESSONS["postman"] = [
    ["Dùng Postman", "Using Postman", [
      ["Collection và biến", "Collections and variables",
        "Gom request vào collection, đặt địa chỉ và token vào biến theo môi trường. Token để ở giá trị cục bộ, đừng chia sẻ lên workspace chung.",
        "Group requests in a collection and keep addresses and tokens in environment variables. Store tokens as local values, not in a shared workspace.",
        [[`GET {{baseUrl}}/users/{{userId}}
Authorization: Bearer {{token}}`, ""]]],
      ["Script kiểm tra", "Test scripts",
        "Script chạy sau phản hồi để kiểm tra và lưu giá trị cho request kế tiếp.",
        "Scripts run after the response to check it and save values for the next request.",
        [[`pm.test("status is 201", () => pm.response.to.have.status(201));
pm.test("has an id", () => {
  const body = pm.response.json();
  pm.expect(body.id).to.be.a("number");
  pm.environment.set("userId", body.id);
});`, ""]]],
      ["Chạy trong CI", "Running in CI",
        "Newman chạy collection từ dòng lệnh, trả mã lỗi khi có test hỏng.",
        "Newman runs a collection from the command line and exits non-zero when a test fails.",
        [[`npm install -g newman
newman run shop.postman_collection.json -e staging.postman_environment.json --reporters cli,junit`, "", "sh"]]]
    ]]
];
