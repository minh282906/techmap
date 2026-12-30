LESSONS["laravel"] = [
    ["Dùng Laravel", "Using Laravel", [
      ["Route, validate, Eloquent", "Routes, validation, Eloquent",
        "Khai kiểu model ở tham số thì Laravel tự tìm theo id và trả 404 nếu không có. `validate` lỗi thì tự quay lại form.",
        "Type-hint a model and Laravel finds it by id or returns 404. If `validate` fails, it redirects back to the form.",
        [[`Route::get('/posts/{post}', fn (Post $post) => view('posts.show', compact('post')));

Route::post('/posts', function (Request $request) {
    $data = $request->validate(['title' => 'required|max:200', 'body' => 'required']);
    $post = $request->user()->posts()->create($data);
    return redirect("/posts/{$post->id}");
})->middleware('auth');`, ""]]],
      ["Quan hệ và N+1", "Relationships and N+1",
        "Dùng `with` để nạp trước quan hệ. Bật `preventLazyLoading` ở môi trường dev để N+1 báo lỗi ngay.",
        "Eager load relations with `with`. Turn on `preventLazyLoading` in development so N+1 fails loudly.",
        [[`class Post extends Model
{
    protected $fillable = ['title', 'body'];
    public function author() { return $this->belongsTo(User::class, 'user_id'); }
}
$posts = Post::with('author')->latest()->paginate(20);

Model::preventLazyLoading(! app()->isProduction());   // AppServiceProvider::boot`, ""]]],
      ["Queue và lịch chạy", "Queues and scheduling",
        "Việc chậm như gửi mail đưa vào queue. Production cần một process chạy `queue:work` và khởi động lại nó sau mỗi lần deploy.",
        "Push slow work such as email to a queue. Production needs a running `queue:work` process, restarted after each deploy.",
        [[`class SendInvoice implements ShouldQueue
{
    use Queueable;
    public int $tries = 3;
    public function __construct(public Order $order) {}
    public function handle(): void { Mail::to($this->order->email)->send(new InvoiceMail($this->order)); }
}
SendInvoice::dispatch($order);
Schedule::command('reports:daily')->dailyAt('07:00');`, ""]]]
    ]]
];
