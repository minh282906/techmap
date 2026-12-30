LESSONS["spring-boot"] = [
    ["Dùng Spring Boot", "Using Spring Boot", [
      ["REST và constructor injection", "REST and constructor injection",
        "Khai dependency qua constructor để dễ test và để trường là `final`. `@Valid` kiểm tra body theo annotation.",
        "Take dependencies through the constructor so fields can be `final` and tests are easy. `@Valid` checks the body against annotations.",
        [[`record NewUser(@Email String email, @Min(13) int age) {}

@RestController
@RequestMapping("/users")
class UserController {
    private final UserService users;
    UserController(UserService users) { this.users = users; }

    @GetMapping("/{id}")
    User find(@PathVariable long id) {
        return users.find(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    User create(@Valid @RequestBody NewUser body) { return users.create(body); }
}`, ""]]],
      ["Data và transaction", "Data and transactions",
        "Spring Data sinh truy vấn từ tên hàm. `@Transactional` hoạt động qua proxy, nên gọi hàm đó từ trong cùng class sẽ không mở transaction.",
        "Spring Data derives queries from method names. `@Transactional` works through a proxy, so calling the method from inside the same class starts no transaction.",
        [[`interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    @Query("select u from User u join fetch u.orders where u.id = :id")
    Optional<User> withOrders(long id);
}

@Service
class TransferService {
    @Transactional
    public void transfer(long from, long to, BigDecimal amount) { /* both or neither */ }
}`, ""]]],
      ["Cấu hình và Actuator", "Configuration and Actuator",
        "Giá trị trong `application.yml` bị biến môi trường ghi đè. Actuator cho health check và metrics, chỉ mở endpoint cần thiết.",
        "Environment variables override `application.yml`. Actuator provides health checks and metrics; expose only the endpoints you need.",
        [[`spring:
  datasource:
    url: \${DATABASE_URL}
  threads:
    virtual:
      enabled: true
management:
  endpoints:
    web:
      exposure:
        include: health,prometheus`, ""]]]
    ]]
];
