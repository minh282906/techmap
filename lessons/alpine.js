LESSONS["alpine"] = [
    ["Dùng Alpine", "Using Alpine", [
      ["Vào thử", "A quick look",
        "`--rm` xóa container khi thoát. `apk` là lệnh cài gói.",
        "`--rm` deletes the container on exit. `apk` is the package command.",
        [[`docker run --rm -it alpine:3.23 sh`, "", "sh"],
        [`cat /etc/alpine-release
apk add --no-cache curl git
apk info`, "", "sh"]]],
      ["Image nhỏ cho app Go", "A small image for a Go app",
        "Dựng ở bước đầu, bước sau chỉ chép đúng một file. `CGO_ENABLED=0` để không cần thư viện C.",
        "Build in the first stage; the second copies a single file. `CGO_ENABLED=0` removes the need for a C library.",
        [[`FROM golang:1.26-alpine AS build
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /app .

FROM alpine:3.23
RUN adduser -D web
USER web
COPY --from=build /app /app
CMD ["/app"]`, "", "text"]]],
      ["Lỗi \"not found\" dù file có đó", "\"not found\" when the file is there",
        "Thường do chương trình cần glibc. Xem nó đòi thư viện nào, rồi build lại cho musl hoặc đổi sang Debian.",
        "Usually the program expects glibc. See which libraries it wants, then rebuild for musl or switch to Debian.",
        [[`ldd ./app
# /lib64/ld-linux-x86-64.so.2 (not found)  -> built for glibc`, "", "sh"]]]
    ]]
];
