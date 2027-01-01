LESSONS["passkey"] = [
    ["Thêm passkey vào web", "Adding passkeys to a site", [
      ["Lúc đăng ký", "Registering",
        "Trình duyệt hiện hộp thoại của máy. Server lưu khóa công khai, dùng cho lần sau. Chỉ chạy trên HTTPS hoặc localhost.",
        "The browser shows the device's dialog. The server stores the public key for next time. It works only over HTTPS or on localhost.",
        [[`const cred = await navigator.credentials.create({
  publicKey: {
    challenge,                       // random bytes from your server
    rp: { name: 'My shop', id: 'example.com' },
    user: { id: userId, name: 'an@example.com', displayName: 'An' },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }],
  },
});`, "", "js"]]],
      ["Lúc đăng nhập", "Signing in",
        "Thiết bị ký chuỗi ngẫu nhiên. Server kiểm tra chữ ký, chuỗi và tên miền.",
        "The device signs the challenge. The server checks the signature, the challenge and the domain.",
        [[`const assertion = await navigator.credentials.get({
  publicKey: { challenge, rpId: 'example.com' },
});
await fetch('/login/passkey', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(assertion),
});`, "", "js"]]],
      ["Vì sao trang giả thua", "Why fake sites lose",
        "Mật khẩu thì người ta gõ vào đâu cũng được. Passkey thì trình duyệt tự so tên miền.",
        "People can type a password anywhere. With a passkey, the browser compares the domain itself.",
        [[`example.com         passkey found, sign in
examp1e.com         no passkey for this domain, nothing happens`, "", "text"]]]
    ]]
];
