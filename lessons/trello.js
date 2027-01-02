LESSONS["trello"] = [
    ["Dùng Trello", "Using Trello", [
      ["Một bảng đủ dùng", "A board that works",
        "Bốn cột là đủ cho đa số việc. Mỗi thẻ viết bằng một động từ.",
        "Four columns suit most work. Start every card with a verb.",
        [[`Ideas        anything, no promise
This week    chosen on Monday
Doing        three cards at most
Done         archive at the end of the month

Card: "Write the refund page"
  Checklist: text, review, publish
  Due: Friday`, "", "text"]]],
      ["Đọc bảng qua API", "Reading a board by API",
        "Tạo một Power-Up để lấy key, rồi tạo token. Token mở được cả tài khoản của bạn nên phải giữ kín.",
        "Create a Power-Up to get a key, then a token. The token opens your whole account, so keep it secret.",
        [[`curl "https://api.trello.com/1/members/me/boards?fields=name,url&key=$TRELLO_KEY&token=$TRELLO_TOKEN"`, "", "sh"]]]
    ]]
];
