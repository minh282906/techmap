LESSONS["gitleaks"] = [
    ["Dùng Gitleaks", "Using Gitleaks", [
      ["Quét repo", "Scanning a repo",
        "Lệnh đầu quét lịch sử commit, lệnh sau quét file trong thư mục.",
        "The first command scans commit history, the second scans files in a folder.",
        [[`gitleaks git -v
gitleaks dir -v .`, "", "sh"]]],
      ["Chặn trước khi commit", "Blocking before the commit",
        "Thêm file dưới vào gốc repo rồi chạy `pre-commit install` một lần.",
        "Add this file to the repo root and run `pre-commit install` once.",
        [[`# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.30.1
    hooks:
      - id: gitleaks`, "", "yaml"]]],
      ["Lỡ đẩy khóa lên rồi", "When a key is already pushed",
        "Làm đúng thứ tự này. Bot dò khóa lộ trên GitHub chỉ mất vài phút.",
        "Follow this order. Bots find leaked keys on GitHub within minutes.",
        [[`1. Revoke the key at the provider
2. Create a new key, store it outside the repo
3. Check the provider's logs for strange use
4. Remove it from Git history
5. Add .env to .gitignore`, "", "text"]]]
    ]]
];
