LESSONS["aspnet"] = [
    ["Dùng ASP.NET Core", "Using ASP.NET Core", [
      ["Minimal API", "Minimal APIs",
        "Mỗi endpoint là một hàm, tham số tự lấy từ route, query, body hoặc dependency injection. `TypedResults` giữ kiểu trả về cho OpenAPI.",
        "Each endpoint is a function whose parameters bind from the route, query, body or dependency injection. `TypedResults` keeps return types for OpenAPI.",
        [[`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Db")));
var app = builder.Build();

app.MapGet("/users/{id:int}", async Task<Results<Ok<User>, NotFound>> (int id, AppDb db) =>
    await db.Users.FindAsync(id) is { } user ? TypedResults.Ok(user) : TypedResults.NotFound());

app.Run();`, ""]]],
      ["Vòng đời service", "Service lifetimes",
        "Singleton sống suốt app, Scoped theo request, Transient mỗi lần lấy. Không đưa service Scoped như `DbContext` vào Singleton.",
        "Singletons live for the app, scoped services per request and transient ones per resolve. Never inject a scoped service such as `DbContext` into a singleton.",
        [[`builder.Services.AddSingleton<IClock, SystemClock>();
builder.Services.AddScoped<OrderService>();
builder.Services.AddHttpClient<GitHubClient>(c => c.BaseAddress = new("https://api.github.com"));`, ""]]],
      ["EF Core", "EF Core",
        "Thêm `AsNoTracking` khi chỉ đọc. Chọn đúng cột bằng `Select` thay vì kéo cả entity.",
        "Add `AsNoTracking` for read-only queries. Pick columns with `Select` instead of loading whole entities.",
        [[`var recent = await db.Orders.AsNoTracking()
    .Where(o => o.CreatedAt > since)
    .OrderByDescending(o => o.CreatedAt)
    .Select(o => new { o.Id, Customer = o.Customer.Name, o.Total })
    .Take(20).ToListAsync();`, ""],
        [`dotnet ef migrations add AddOrders
dotnet ef database update`, "", "sh"]]]
    ]]
];
