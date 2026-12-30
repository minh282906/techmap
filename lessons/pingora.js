LESSONS["pingora"] = [
    ["Dùng Pingora", "Using Pingora", [
      ["Proxy tối thiểu", "A minimal proxy",
        "Bạn cài trait `ProxyHttp`. Hàm bắt buộc là `upstream_peer`, trả về server đích cho từng request. API còn đổi trước bản 1.0, nên khóa phiên bản.",
        "You implement the `ProxyHttp` trait. The required function, `upstream_peer`, returns the target server per request. The API still changes before 1.0, so pin the version.",
        [[`use async_trait::async_trait;
use pingora::prelude::*;

struct App;

#[async_trait]
impl ProxyHttp for App {
    type CTX = ();
    fn new_ctx(&self) {}

    async fn upstream_peer(&self, _s: &mut Session, _ctx: &mut ()) -> Result<Box<HttpPeer>> {
        Ok(Box::new(HttpPeer::new(("127.0.0.1", 3000), false, String::new())))
    }
}

fn main() {
    let mut server = Server::new(None).unwrap();
    server.bootstrap();
    let mut proxy = http_proxy_service(&server.configuration, App);
    proxy.add_tcp("0.0.0.0:8080");
    server.add_service(proxy);
    server.run_forever();
}`, ""]]],
      ["Can thiệp vào request", "Hooking into requests",
        "`request_filter` chạy trước khi chuyển tiếp, trả `true` nghĩa là đã trả lời xong. `upstream_request_filter` sửa header gửi vào trong.",
        "`request_filter` runs before proxying, and returning `true` means the response has been sent. `upstream_request_filter` edits headers going to the backend.",
        [[`async fn request_filter(&self, session: &mut Session, _ctx: &mut ()) -> Result<bool> {
    if session.req_header().headers.get("x-api-key").is_none() {
        session.respond_error(401).await?;
        return Ok(true);
    }
    Ok(false)
}

async fn upstream_request_filter(&self, _s: &mut Session, req: &mut RequestHeader, _ctx: &mut ()) -> Result<()> {
    req.insert_header("X-Proxy", "pingora")
}`, ""]]],
      ["Chia tải", "Load balancing",
        "Feature `lb` thêm chia tải và kiểm tra sức khỏe. Đặt kiểm tra trong background service để nó chạy định kỳ.",
        "The `lb` feature adds load balancing and health checks. Put the check in a background service so it runs periodically.",
        [[`let mut upstreams = LoadBalancer::<RoundRobin>::try_from_iter(["10.0.0.11:3000", "10.0.0.12:3000"])?;
upstreams.set_health_check(TcpHealthCheck::new());
upstreams.health_check_frequency = Some(std::time::Duration::from_secs(5));
let background = background_service("health check", upstreams);
let upstreams = background.task();
// in upstream_peer: upstreams.select(b"", 256)`, ""]]]
    ]]
];
