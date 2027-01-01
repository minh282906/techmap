LESSONS["trivy"] = [
    ["Dùng Trivy", "Using Trivy", [
      ["Quét image và thư mục", "Scanning images and folders",
        "Lần đầu Trivy tải database lỗ hổng nên hơi lâu.",
        "The first run takes a while because Trivy downloads its vulnerability database.",
        [[`trivy image my-app:latest
trivy fs --scanners vuln,secret,misconfig .`, "", "sh"]]],
      ["Chỉ chặn lỗi đáng chặn", "Blocking only what matters",
        "Mức cao, đã có bản vá thì mới làm CI dừng.",
        "Fail CI only on serious holes that already have a fix.",
        [[`trivy image --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 my-app:latest`, "", "sh"]]],
      ["Giảm lỗ hổng từ gốc", "Fewer holes from the start",
        "Image nền càng nhỏ càng ít thứ để hở. Chạy bằng người dùng thường thay vì root.",
        "The smaller the base image, the less there is to go wrong. Run as an ordinary user instead of root.",
        [[`FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "server.js"]`, "", "docker"]]],
      ["Bài học chuỗi cung ứng", "The supply chain lesson",
        "Công cụ bảo mật cũng có thể bị đầu độc. Ghim theo mã commit thì tag bị đổi cũng không ảnh hưởng bạn.",
        "Security tools can be poisoned too. Pinned to a commit hash, a moved tag can't reach you.",
        [[`# A tag can be moved to other code
- uses: some-org/some-action@v1

# A full commit hash always means the same code
- uses: some-org/some-action@<40-character commit hash>`, "", "yaml"]]]
    ]]
];
