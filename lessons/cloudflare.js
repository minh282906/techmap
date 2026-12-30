LESSONS["cloudflare"] = [
    ["Dùng Cloudflare", "Using Cloudflare", [
      ["DNS và proxy", "DNS and the proxy",
        "Đám mây cam nghĩa là traffic đi qua Cloudflare, có CDN và chống DDoS. Chọn SSL ở chế độ Full (strict), vì Flexible để đoạn tới server không mã hóa và hay gây lặp redirect.",
        "An orange cloud means traffic passes through Cloudflare, with its CDN and DDoS protection. Set SSL to Full (strict): Flexible leaves the hop to your server unencrypted and often causes redirect loops.",
        [[`A      shop      203.0.113.10          proxied
CNAME  www       shop.example.com      proxied
MX     @         mail.example.com      DNS only`, "", "text"]]],
      ["Workers", "Workers",
        "Worker chạy ở nhiều điểm trên thế giới theo từng request, tính theo thời gian CPU. Dữ liệu nối qua binding: KV, D1, R2.",
        "A Worker runs per request in many locations and is billed by CPU time. Data comes through bindings: KV, D1, R2.",
        [[`export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/notes") {
      const { results } = await env.DB.prepare("SELECT id, body FROM notes LIMIT ?").bind(20).all();
      return Response.json(results);
    }
    return env.ASSETS.fetch(request);
  }
};`, ""],
        [`{
  "name": "notes",
  "main": "src/index.js",
  "compatibility_date": "2026-01-01",
  "assets": { "directory": "./public", "binding": "ASSETS" },
  "d1_databases": [{ "binding": "DB", "database_name": "notes", "database_id": "<id>" }]
}`, ""]]],
      ["Wrangler và Tunnel", "Wrangler and Tunnel",
        "Wrangler chạy thử và deploy Worker. Tunnel đưa server trong nhà ra Internet mà không mở cổng nào.",
        "Wrangler runs and deploys Workers. Tunnel publishes a home server without opening any port.",
        [[`npx wrangler dev
npx wrangler deploy
npx wrangler secret put API_KEY
npx wrangler tail
cloudflared tunnel --url http://localhost:3000`, "", "sh"]]]
    ]]
];
