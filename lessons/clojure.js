LESSONS["clojure"] = [
    ["Cơ bản", "Basics", [
      ["Gọi hàm và tạo hàm", "Calling and defining functions",
        "Tên hàm đứng đầu trong ngoặc, rồi tới các giá trị.",
        "The function name comes first inside the parentheses, followed by its values.",
        [[`(+ 1 2 3)              ; 6

(defn greet [name]
  (str "Hello, " name))

(greet "An")           ; "Hello, An"`, "", "text"]]],
      ["Xử lý danh sách", "Working with lists",
        "`->>` đưa kết quả của bước trước vào cuối bước sau, đọc từ trên xuống.",
        "`->>` passes each result to the end of the next step, so you read from top to bottom.",
        [[`(def orders [{:item "Pen" :price 5 :paid true}
             {:item "Book" :price 20 :paid false}
             {:item "Bag" :price 50 :paid true}])

(->> orders
     (filter :paid)
     (map :price)
     (reduce +))       ; 55`, "", "text"]]],
      ["Trạng thái thay đổi được", "State that changes",
        "`atom` giữ một giá trị, `swap!` đổi nó an toàn khi nhiều luồng cùng chạy.",
        "An `atom` holds a value, and `swap!` updates it safely across threads.",
        [[`(def visits (atom {}))

(defn visit! [page]
  (swap! visits update page (fnil inc 0)))

(visit! "/home")
(visit! "/home")
@visits                ; {"/home" 2}`, "", "text"]]]
    ]]
];
