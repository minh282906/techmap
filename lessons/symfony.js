LESSONS["symfony"] = [
    ["Dùng Symfony", "Using Symfony", [
      ["Controller và autowiring", "Controllers and autowiring",
        "Route khai bằng attribute. Container nhìn kiểu tham số để truyền service vào, hầu như không cần cấu hình.",
        "Routes are declared with attributes. The container passes services by parameter type with almost no configuration.",
        [[`final class PostController extends AbstractController
{
    #[Route('/posts/{id}', methods: ['GET'])]
    public function show(Post $post): Response
    {
        return $this->render('post/show.html.twig', ['post' => $post]);
    }

    #[Route('/api/posts', methods: ['POST'])]
    public function create(#[MapRequestPayload] NewPost $input, PostService $posts): JsonResponse
    {
        return $this->json($posts->create($input), 201);
    }
}`, ""]]],
      ["Doctrine", "Doctrine",
        "Entity là class PHP thường. `persist` đánh dấu, `flush` mới ghi xuống database trong một transaction.",
        "Entities are plain PHP classes. `persist` marks them and `flush` writes everything in one transaction.",
        [[`#[ORM\\Entity(repositoryClass: PostRepository::class)]
class Post
{
    #[ORM\\Id, ORM\\GeneratedValue, ORM\\Column] private ?int $id = null;
    public function __construct(#[ORM\\Column(length: 200)] private string $title) {}
}
$em->persist(new Post('Hello'));
$em->flush();`, ""]]],
      ["Messenger và lệnh console", "Messenger and the console",
        "Messenger gửi message sang worker chạy nền. Lệnh `make` sinh khung code, `debug` cho xem route và service.",
        "Messenger hands messages to background workers. `make` commands scaffold code and `debug` lists routes and services.",
        [[`php bin/console make:entity Post
php bin/console make:migration && php bin/console doctrine:migrations:migrate
php bin/console debug:router
php bin/console messenger:consume async --time-limit=3600`, "", "sh"]]]
    ]]
];
