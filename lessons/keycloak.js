LESSONS["keycloak"] = [
    ["Dùng Keycloak", "Using Keycloak", [
      ["Chạy thử", "Trying it",
        "Mở `http://localhost:8080`, tạo một realm riêng, đừng dùng realm `master` cho app.",
        "Open `http://localhost:8080` and create your own realm; don't use `master` for apps.",
        [[`docker run --rm -p 127.0.0.1:8080:8080 \\
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin \\
  -e KC_BOOTSTRAP_ADMIN_PASSWORD=change-me \\
  quay.io/keycloak/keycloak:latest start-dev`, "", "sh"]]],
      ["Đường đi của một lần đăng nhập", "What happens at login",
        "App không bao giờ chạm tới mật khẩu.",
        "The app never touches the password.",
        [[`1. App sends the browser to Keycloak, with a random state and a PKCE challenge
2. The user signs in on Keycloak's page
3. Keycloak sends the browser back with a short-lived code
4. The app swaps the code for an ID token and an access token
5. The app calls the API with the access token
6. The API checks signature, issuer, audience and expiry`, "", "text"]]],
      ["API kiểm tra token", "An API checking a token",
        "Khóa công khai lấy từ Keycloak. Phải kiểm tra cả `issuer` và `audience`, không chỉ chữ ký.",
        "The public key comes from Keycloak. Check `issuer` and `audience` too, not only the signature.",
        [[`import jwt

ISSUER = "http://localhost:8080/realms/shop"
keys = jwt.PyJWKClient(f"{ISSUER}/protocol/openid-connect/certs")


def read_token(token):
    key = keys.get_signing_key_from_jwt(token).key
    return jwt.decode(
        token, key, algorithms=["RS256"], audience="shop-api", issuer=ISSUER
    )`, "", "python"]]]
    ]]
];
