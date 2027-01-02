LESSONS["power-automate"] = [
    ["Dùng Power Automate", "Using Power Automate", [
      ["Một flow duyệt đơn", "An approval flow",
        "Dựng bằng cách chọn từng bước, không cần viết code.",
        "Built by picking steps, with no code.",
        [[`Trigger     Microsoft Forms: when a new response is submitted
Action      Get response details
Action      Start and wait for an approval (manager)
Condition   Outcome is equal to Approve
  Yes       Add a row into an Excel table
  No        Send an email to the requester`, "", "text"]]],
      ["Biểu thức hay dùng", "Useful expressions",
        "Gõ ở thẻ Expression khi điền một ô. Power Automate và Azure Logic Apps dùng chung bộ hàm này.",
        "Type these on the Expression tab when filling in a field. Power Automate and Azure Logic Apps share the functions.",
        [[`formatDateTime(utcNow(), 'yyyy-MM-dd')
concat('Invoice-', triggerBody()?['number'])
if(empty(triggerBody()?['email']), 'none', triggerBody()?['email'])`, "", "text"]]]
    ]]
];
