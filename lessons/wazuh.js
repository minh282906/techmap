LESSONS["wazuh"] = [
    ["Hiểu Wazuh", "Understanding Wazuh", [
      ["Bốn phần", "Four parts",
        "Ba phần trung tâm nằm trên server, agent nằm trên từng máy cần canh.",
        "Three central parts live on a server, and an agent lives on each machine you watch.",
        [[`agent       on each machine, sends events
manager     checks events against rules
indexer     stores and searches
dashboard   web page on port 443`, "", "text"]]],
      ["Cần máy cỡ nào", "How big a server",
        "Cài chung một máy cho tối đa 25 agent, tài liệu khuyên 4 vCPU, 8 GB RAM và 120 GB ổ đĩa. Dùng Ubuntu 24.04 trở lên cho dễ.",
        "For up to 25 agents on one server, the docs suggest 4 vCPU, 8 GB RAM and 120 GB of disk. Ubuntu 24.04 or later is the easy choice.",
        [[`Agents    vCPU   RAM     Disk
1-25      4      8 GB    120 GB
26-50     8      16 GB   160 GB
51-100    8      16 GB   230 GB`, "", "text"]]],
      ["Khi có cảnh báo", "When an alert comes in",
        "Có sẵn các bước thì lúc gấp không bị cuống. Đừng tắt máy ngay, vì dấu vết trong bộ nhớ sẽ mất.",
        "With the steps ready you won't panic. Don't switch the machine off at once, because traces in memory would be lost.",
        [[`1. Is it real? Check who, when, from where
2. Contain: cut the machine off the network
3. Keep evidence: copy logs and a disk snapshot
4. Fix the cause, change affected passwords
5. Write down what happened and what changes`, "", "text"]]]
    ]]
];
