LESSONS["actix"] = [
    ["Dùng Actix Web", "Using Actix Web", [
      ["Handler và extractor", "Handlers and extractors",
        "Tham số của handler tự trích từ request theo kiểu: `Path`, `Query`, `Json`, `Data`. Sai kiểu thì trả 400 trước khi vào handler.",
        "Handler parameters are extracted by type: `Path`, `Query`, `Json`, `Data`. A mismatch returns 400 before the handler runs.",
        [[`use actix_web::{get, web, App, HttpResponse, HttpServer, Responder};

#[get("/users/{id}")]
async fn find(id: web::Path<i64>, db: web::Data<sqlx::PgPool>) -> impl Responder {
    match find_user(&db, *id).await {
        Ok(Some(user)) => HttpResponse::Ok().json(user),
        Ok(None) => HttpResponse::NotFound().finish(),
        Err(_) => HttpResponse::InternalServerError().finish(),
    }
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let pool = web::Data::new(connect().await);
    HttpServer::new(move || App::new().app_data(pool.clone()).service(find))
        .bind(("127.0.0.1", 8080))?.run().await
}`, ""]]],
      ["Lỗi", "Errors",
        "Cài `ResponseError` cho kiểu lỗi của mình rồi dùng `?` trong handler. Mỗi lỗi ứng với một mã HTTP.",
        "Implement `ResponseError` for your error type and use `?` in handlers. Each error maps to one HTTP status.",
        [[`#[derive(Debug, thiserror::Error)]
enum ApiError {
    #[error("not found")] NotFound,
    #[error("database error")] Db(#[from] sqlx::Error),
}

impl actix_web::ResponseError for ApiError {
    fn status_code(&self) -> StatusCode {
        match self {
            ApiError::NotFound => StatusCode::NOT_FOUND,
            ApiError::Db(_) => StatusCode::INTERNAL_SERVER_ERROR,
        }
    }
}`, ""]]],
      ["State dùng chung", "Shared state",
        "Tạo `web::Data` bên ngoài closure, vì closure chạy một lần cho mỗi worker. Tạo bên trong thì mỗi worker có một bản riêng. Việc chặn thread đưa vào `web::block`.",
        "Create `web::Data` outside the closure, because the closure runs once per worker. Inside it, each worker gets its own copy. Put blocking work in `web::block`.",
        [[`let hits = web::Data::new(AtomicU64::new(0));
HttpServer::new(move || App::new().app_data(hits.clone()));

let hash = web::block(move || hash_password(&password)).await??;`, ""]]]
    ]]
];
