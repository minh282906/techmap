LESSONS["hibernate"] = [
    ["Dùng Hibernate", "Using Hibernate", [
      ["Entity và dirty checking", "Entities and dirty checking",
        "Entity lấy trong transaction thì được theo dõi: sửa thuộc tính là Hibernate tự sinh `UPDATE` khi commit, không cần gọi lưu.",
        "Entities loaded in a transaction are tracked: change a property and Hibernate issues the `UPDATE` at commit without a save call.",
        [[`@Entity
class Book {
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE) Long id;
    String title;
    @ManyToOne(fetch = FetchType.LAZY) Author author;
    @Version int version;          // optimistic locking
}

sessionFactory.inTransaction(session -> {
    Book book = session.find(Book.class, 1L);
    book.title = "New title";      // UPDATE on commit
});`, ""]]],
      ["N+1 và LazyInitializationException", "N+1 and LazyInitializationException",
        "`@ManyToOne` mặc định là EAGER, nên đổi sang LAZY. Lấy quan hệ cần dùng bằng `join fetch` ngay trong truy vấn, thay vì để session mở tới tận view.",
        "`@ManyToOne` is EAGER by default, so switch it to LAZY. Load the relations you need with `join fetch` instead of keeping the session open until the view.",
        [[`List<Book> books = session.createSelectionQuery(
        "from Book b join fetch b.author where b.title like :q", Book.class)
    .setParameter("q", "%java%")
    .setMaxResults(20)
    .getResultList();`, ""]]],
      ["Ghi hàng loạt", "Bulk writes",
        "Bật batch và xả session theo từng đợt để không giữ hàng nghìn entity trong bộ nhớ. ID kiểu `IDENTITY` làm mất batch insert.",
        "Enable batching and clear the session periodically so it doesn't hold thousands of entities. `IDENTITY` ids disable batched inserts.",
        [[`// hibernate.jdbc.batch_size=50, hibernate.order_inserts=true
for (int i = 0; i < rows.size(); i++) {
    session.persist(rows.get(i));
    if (i % 50 == 49) { session.flush(); session.clear(); }
}`, ""]]]
    ]]
];
