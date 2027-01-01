LESSONS["vault"] = [
    ["Dùng Vault", "Using Vault", [
      ["Chạy thử", "Trying it",
        "Chế độ dev giữ mọi thứ trong RAM. Không dùng cho hệ thống thật.",
        "Dev mode keeps everything in memory. Never use it for real systems.",
        [[`vault server -dev

# in another terminal (copy the values it printed)
export VAULT_ADDR=http://127.0.0.1:8200
vault status`, "", "sh"]]],
      ["Cất và lấy secret", "Storing and reading secrets",
        "Dấu `-` đọc từ bàn phím nên mật khẩu không nằm trong lịch sử lệnh.",
        "`-` reads from standard input, so the password stays out of your shell history.",
        [[`vault kv put secret/shop/db username=shop password=-
vault kv get secret/shop/db
vault kv get -field=username secret/shop/db
vault kv metadata get secret/shop/db     # older versions`, "", "sh"]]],
      ["Policy cho app", "A policy for an app",
        "App chỉ đọc được đúng phần của nó.",
        "The app can read only its own part.",
        [[`# shop.hcl
path "secret/data/shop/*" {
  capabilities = ["read"]
}`, "", "text"],
        [`vault policy write shop shop.hcl
vault token create -policy=shop -ttl=1h`, "", "sh"]]]
    ]]
];
