LESSONS["flask"] = [
    ["Dùng Flask", "Using Flask", [
      ["Route và template", "Routes and templates",
        "Jinja tự escape biến nên chống XSS mặc định. `request` là của riêng từng request dù trông như biến toàn cục.",
        "Jinja escapes variables, which prevents XSS by default. `request` belongs to each request even though it looks global.",
        [[`from flask import Flask, abort, redirect, render_template, request, url_for

app = Flask(__name__)

@app.get("/posts/<int:post_id>")
def show(post_id):
    post = find_post(post_id) or abort(404)
    return render_template("post.html", post=post)

@app.post("/posts")
def create():
    post = add_post(request.form["title"])
    return redirect(url_for("show", post_id=post.id))`, ""]]],
      ["create_app và blueprint", "create_app and blueprints",
        "Hàm tạo app giúp test dùng cấu hình riêng và tránh import vòng. Blueprint chia app thành từng phần.",
        "An app factory lets tests use their own config and avoids circular imports. Blueprints split the app into parts.",
        [[`def create_app(config=None):
    app = Flask(__name__)
    app.config.from_prefixed_env()      # FLASK_SECRET_KEY, FLASK_DATABASE_URL
    app.config.update(config or {})
    db.init_app(app)
    app.register_blueprint(auth_bp, url_prefix="/auth")
    return app`, ""]]],
      ["Test và chạy thật", "Testing and production",
        "`flask run` chỉ để phát triển. Production chạy qua Gunicorn sau reverse proxy.",
        "`flask run` is for development only. In production use Gunicorn behind a reverse proxy.",
        [[`def test_home():
    client = create_app({"TESTING": True}).test_client()
    assert client.get("/").status_code == 200`, ""],
        [`flask --app shop run --debug
gunicorn "shop:create_app()" --workers 4 --bind 127.0.0.1:8000`, "", "sh"]]]
    ]]
];
