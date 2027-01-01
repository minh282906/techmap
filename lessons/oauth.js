LESSONS["oauth"] = [
    ["Hiểu OAuth", "Understanding OAuth", [
      ["Đường đi của một lần đăng nhập", "The path of one sign-in",
        "Để ý rằng app không bao giờ thấy mật khẩu Google.",
        "Notice that the app never sees the Google password.",
        [[`1. App      sends you to accounts.google.com
2. You      sign in there and press Allow
3. Google   sends you back with a one-time code
4. Server   trades code + PKCE verifier for tokens
5. App      reads the ID token: this is An`, "", "text"]]],
      ["Bước 1: gửi người dùng đi", "Step 1: sending the user",
        "`state` chống giả mạo yêu cầu, `code_challenge` là phần của PKCE, `scope` nói rõ xin quyền gì.",
        "`state` stops forged requests, `code_challenge` belongs to PKCE and `scope` says what you ask for.",
        [[`https://accounts.google.com/o/oauth2/v2/auth
  ?client_id=YOUR_CLIENT_ID
  &redirect_uri=https://app.example.com/callback
  &response_type=code
  &scope=openid email
  &state=RANDOM
  &code_challenge=HASH_OF_VERIFIER
  &code_challenge_method=S256`, "", "text"]]],
      ["Tạo PKCE", "Creating PKCE values",
        "Giữ `verifier` lại, chỉ gửi bản băm đi. Lúc đổi mã mới đưa `verifier` ra.",
        "Keep the `verifier` and send only its hash. Reveal the `verifier` when exchanging the code.",
        [[`import { randomBytes, createHash } from 'node:crypto';

const verifier = randomBytes(32).toString('base64url');
const challenge = createHash('sha256').update(verifier).digest('base64url');`, "", "js"]]],
      ["Nên tự viết không", "Should you write it yourself",
        "Hiểu để dùng cho đúng, còn chạy thật thì dùng thư viện hoặc dịch vụ đã được kiểm tra.",
        "Learn it so you use it well, but in production rely on a reviewed library or service.",
        [[`Auth0      hosted service
Keycloak   self-hosted, open source
Library    Auth.js, Passport, Spring Security`, "", "text"]]]
    ]]
];
