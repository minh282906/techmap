LESSONS["django"] = [
    ["Dùng Django", "Using Django", [
      ["Model và migration", "Models and migrations",
        "Model là bảng, thuộc tính là cột. Sửa model xong thì tạo migration và commit file đó. `on_delete` bắt buộc với khóa ngoại.",
        "A model is a table and its attributes are columns. After editing one, create a migration and commit the file. Foreign keys require `on_delete`.",
        [[`class Post(models.Model):
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="posts")
    title = models.CharField(max_length=200)
    published_at = models.DateTimeField(null=True, blank=True, db_index=True)

    class Meta:
        ordering = ["-published_at"]`, ""],
        [`python manage.py makemigrations
python manage.py migrate`, "", "sh"]]],
      ["Truy vấn và N+1", "Queries and N+1",
        "QuerySet chỉ chạy khi được duyệt. Truy cập quan hệ trong vòng lặp gây N+1: dùng `select_related` cho khóa ngoại, `prefetch_related` cho quan hệ nhiều.",
        "A QuerySet runs only when iterated. Touching relations in a loop causes N+1: use `select_related` for foreign keys and `prefetch_related` for many relations.",
        [[`posts = (Post.objects.filter(published_at__isnull=False, title__icontains="python")
         .select_related("author").prefetch_related("tags")[:20])
top = User.objects.annotate(n=Count("posts")).order_by("-n")[:5]
Post.objects.filter(pk=1).update(views=F("views") + 1)   # atomic in SQL`, ""]]],
      ["View, form, admin", "Views, forms, admin",
        "Form kiểm tra dữ liệu và chống CSRF qua `{% csrf_token %}`. Đăng ký model vào admin là có ngay trang quản trị.",
        "Forms validate input, and `{% csrf_token %}` protects against CSRF. Register a model with the admin to get a management page.",
        [[`@login_required
def create(request):
    form = PostForm(request.POST or None)
    if form.is_valid():
        post = form.save(commit=False)
        post.author = request.user
        post.save()
        return redirect("post", pk=post.pk)
    return render(request, "post_form.html", {"form": form})

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ["title", "author", "published_at"]
    search_fields = ["title"]`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Đếm số truy vấn", "Counting queries",
        "Vòng lặp này trông vô hại, nhưng mỗi `book.author` là một lần hỏi database. 5 sách là 6 truy vấn, 1000 sách là 1001. Khi đọc view, tìm chỗ truy cập quan hệ bên trong vòng lặp hoặc template.",
        "This loop looks harmless, but each `book.author` asks the database again. 5 books take 6 queries and 1000 take 1001. When reading a view, look for relations used inside loops or templates.",
        [[`def names(books):
    return [f"{b.title}: {b.author.name}" for b in books]

print(count(lambda: names(Book.objects.all())))
print(count(lambda: names(Book.objects.select_related("author"))))`, `6
1`]]],
      ["Đọc rồi ghi lại", "Read, then write back",
        "Hai người mua cùng lúc đều đọc được số 10, rồi cùng ghi số 9. Một đơn hàng biến mất khỏi kho. `F()` để database tự trừ, còn `filter(stock__gt=0)` chặn bán quá số lượng.",
        "Two buyers both read 10 and both write 9, so one sale never leaves the stock. `F()` lets the database subtract, and `filter(stock__gt=0)` stops overselling.",
        [[`a, b = Book.objects.get(pk=1), Book.objects.get(pk=1)   # two requests at once
a.stock -= 1; a.save()
b.stock -= 1; b.save()
print("read then write:", Book.objects.get(pk=1).stock)

for _ in range(2):
    Book.objects.filter(pk=2, stock__gt=0).update(stock=F("stock") - 1)
print("with F():", Book.objects.get(pk=2).stock)`, `read then write: 9
with F(): 8`]]],
      ["Quên kiểm tra chủ sở hữu", "Forgetting the owner check",
        "`@login_required` chỉ biết người dùng đã đăng nhập, không biết hóa đơn có phải của họ không. Đổi số trên URL là xem được của người khác. Mọi view nhận id từ URL đều phải lọc theo người dùng.",
        "`@login_required` only knows someone is signed in, not that the invoice is theirs. Changing the number in the URL shows someone else's. Every view that takes an id must filter by user.",
        [[`@login_required
def invoice(request, pk):
    invoice = get_object_or_404(Invoice, pk=pk)                       # anyone's invoice
    invoice = get_object_or_404(Invoice, pk=pk, owner=request.user)   # only mine
    return render(request, "invoice.html", {"invoice": invoice})`, ""]]],
      ["Trước khi đưa lên server", "Before it goes live",
        "`fields = \"__all__\"` cho người dùng gửi cả trường như `is_staff`, nên liệt kê từng trường. Kiểm tra `DEBUG`, `SECRET_KEY`, `ALLOWED_HOSTS`, và chạy lệnh có sẵn để Django tự chỉ ra phần thiếu.",
        "`fields = \"__all__\"` accepts fields such as `is_staff` from users, so list them one by one. Check `DEBUG`, `SECRET_KEY` and `ALLOWED_HOSTS`, and let Django's own command point out what's missing.",
        [[`class ProfileForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ["first_name", "email"]     # not "__all__"

DEBUG = os.environ.get("DEBUG") == "1"       # off unless asked for
SECRET_KEY = os.environ["SECRET_KEY"]        # fail loudly when missing`, ""],
        [`python manage.py check --deploy
python manage.py makemigrations --check --dry-run
python manage.py sqlmigrate shop 0004`, "", "sh"]]]
    ]]
];
