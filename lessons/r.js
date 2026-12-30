LESSONS["r"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy R", "Running R",
        "R là ngôn ngữ cho thống kê và vẽ biểu đồ, thường dùng trong RStudio. Gán bằng `<-`. Chỉ số đếm từ 1. Mọi số đơn thực ra là vector dài 1.",
        "R is a language for statistics and plotting, usually used in RStudio. Assign with `<-`. Indexes start at 1. A single number is really a vector of length 1.",
        [[`name <- "R"
cat("Hello", name, "\\n")
print(7 %/% 2)
print(c(7 / 2, 7 %% 2, 2^10, length(name)))`, `Hello R 
[1] 3
[1]    3.5    1.0 1024.0    1.0`]]],
      ["Vector", "Vectors",
        "Phép toán áp cho cả vector, không cần vòng lặp. Lọc bằng điều kiện trong ngoặc vuông. Chỉ số âm là bỏ phần tử đó. Vector ngắn được lặp lại cho đủ độ dài, đôi khi gây lỗi khó thấy.",
        "Operations apply to whole vectors, so no loop is needed. Filter with a condition in square brackets. A negative index drops that element. A shorter vector is recycled to fit, which can hide bugs.",
        [[`x <- c(3, 9, 4, 1)
x * 2
x[x > 3]
x[-1]
c(sum = sum(x), mean = mean(x), sd = sd(x))
sort(x, decreasing = TRUE)
seq(0, 1, by = 0.25)
which.max(x)`, `[1]  6 18  8  2
[1] 9 4
[1] 9 4 1
     sum     mean       sd 
17.00000  4.25000  3.40343 
[1] 9 4 3 1
[1] 0.00 0.25 0.50 0.75 1.00
[1] 2`]]],
      ["Kiểu và giá trị thiếu", "Types and missing values",
        "Kiểu cơ bản: numeric, integer (`5L`), character, logical. `NA` là thiếu dữ liệu và lan ra mọi phép tính, nên phải có `na.rm = TRUE`. `NULL` là không có gì.",
        "Basic types are numeric, integer (`5L`), character and logical. `NA` means missing data and spreads through every calculation, hence `na.rm = TRUE`. `NULL` is nothing at all.",
        [[`sapply(list(3.5, 5L, "a", TRUE, NULL), class)
v <- c(1, NA, 3)
mean(v)
mean(v, na.rm = TRUE)
is.na(v)
c(1, "a", TRUE)
as.numeric("42") + 1`, `[1] "numeric"   "integer"   "character" "logical"   "NULL"     
[1] NA
[1] 2
[1] FALSE  TRUE FALSE
[1] "1"    "a"    "TRUE"
[1] 43`]]],
      ["Chuỗi và factor", "Strings and factors",
        "`paste0` nối chuỗi, áp được cho cả vector. Factor lưu dữ liệu phân loại với các mức có thứ tự, ảnh hưởng tới thứ tự trên biểu đồ.",
        "`paste0` joins text and works on whole vectors. A factor stores categories with ordered levels, which controls the order on charts.",
        [[`paste0("item_", 1:3)
toupper("tokyo")
substr("tokyo", 1, 3)
strsplit("a,b,c", ",")[[1]]
sprintf("%.2f and %03d", 3.14159, 7L)
gsub("[aeiou]", "*", "tokyo")

size <- factor(c("L", "S", "M", "S"), levels = c("S", "M", "L"))
table(size)`, `[1] "item_1" "item_2" "item_3"
[1] "TOKYO"
[1] "tok"
[1] "a" "b" "c"
[1] "3.14 and 007"
[1] "t*ky*"
size
S M L 
2 1 1`]]]
    ]],
    ["Điều khiển và hàm", "Control flow and functions", [
      ["if và vòng lặp", "if and loops",
        "`if` chỉ nhận một giá trị; với cả vector dùng `ifelse`. Có `for`, `while`, nhưng thường thay bằng phép toán vector vì nhanh và gọn hơn.",
        "`if` takes a single value; for a whole vector use `ifelse`. There are `for` and `while`, but vector operations are usually faster and shorter.",
        [[`score <- 72
grade <- if (score >= 80) "A" else if (score >= 65) "B" else "C"
grade
ifelse(c(80, 40, 65) >= 50, "pass", "fail")

for (s in c("a", "b")) cat(s, "")
n <- 27; steps <- 0
while (n != 1) {
  n <- if (n %% 2 == 0) n / 2 else 3 * n + 1
  steps <- steps + 1
}
cat(steps, "\\n")`, `[1] "B"
[1] "pass" "fail" "pass"
a b 111`]]],
      ["Hàm và apply", "Functions and apply",
        "Biểu thức cuối là giá trị trả về. `sapply`, `lapply` áp hàm lên từng phần tử. `|>` đưa kết quả sang hàm tiếp theo. `\\(x)` là hàm viết gọn.",
        "The last expression is the return value. `sapply` and `lapply` apply a function to each element. `|>` passes a result to the next function. `\\(x)` is a short function.",
        [[`bmi <- function(weight, height = 1.7) {
  stopifnot(weight > 0)
  round(weight / height^2, 1)
}
bmi(60)
bmi(height = 1.8, weight = 75)

sapply(1:4, \\(x) x^2)
c(5, 2, 8) |> sort() |> rev() |> head(2)

result <- tryCatch(bmi(-1), error = function(e) "invalid weight")
result`, `[1] 20.8
[1] 23.1
[1]  1  4  9 16
[1] 8 5
[1] "invalid weight"`]]],
      ["List", "Lists",
        "List chứa được nhiều kiểu khác nhau. `$tên` và `[[\"tên\"]]` lấy phần tử, `[\"tên\"]` trả về list con.",
        "A list holds mixed types. `$name` and `[[\"name\"]]` fetch an element, while `[\"name\"]` returns a smaller list.",
        [[`user <- list(name = "An", age = 20, tags = c("dev", "data"))
user$name
user[["tags"]][2]
user$city <- "Hue"
names(user)
str(user)`, `[1] "An"
[1] "data"
[1] "name" "age"  "tags" "city"
List of 4
 $ name: chr "An"
 $ age : num 20
 $ tags: chr [1:2] "dev" "data"
 $ city: chr "Hue"`]]],
      ["Xử lý chuỗi với regex","Text with regular expressions","`gsub` thay hết, `sub` chỉ thay chỗ đầu tiên, `grepl` hỏi có khớp không. Mọi hàm đều chạy trên cả vector. Trong R dấu `\\` phải viết đôi, hoặc dùng `r\"(...)\"`.","`gsub` replaces all matches, `sub` only the first, and `grepl` asks whether there is a match. Every function works on whole vectors. In R a `\\` must be doubled, or use `r\"(...)\"`.",[["logs <- c(\"09:15 ERROR disk\", \"09:17 INFO ok\", \"09:20 ERROR net\")\nprint(grepl(\"ERROR\", logs))\nprint(sub(r\"(^(\\d\\d:\\d\\d) \\w+ (.+)$)\", r\"(\\1=\\2)\", logs))\nprint(unlist(strsplit(\"An,Binh,Chi\", \",\")))\ncat(sprintf(\"%-6s|%5.1f\\n\", c(\"pen\", \"book\"), c(1.25, 10)), sep = \"\")\ncat(toupper(\"kyoto\"), nchar(\"kyoto\"), substr(\"kyoto\", 1, 3), \"\\n\")","[1]  TRUE FALSE  TRUE\n[1] \"09:15=disk\" \"09:17=ok\"   \"09:20=net\"\n[1] \"An\"   \"Binh\" \"Chi\"\npen   |  1.2\nbook  | 10.0\nKYOTO 5 kyo"]]],
      ["Ngày tháng","Dates","Đổi chuỗi thành `Date` rồi mới tính: trừ nhau ra số ngày, `seq` tạo dãy theo tháng, `format` in ra. Tên thứ và tháng theo ngôn ngữ của máy, nên cần kết quả giống nhau ở mọi nơi thì dùng số.","Turn text into a `Date` before calculating: subtraction gives days, `seq` steps by month, `format` prints. Day and month names follow the computer's language, so use numbers when results must be the same everywhere.",[["day <- as.Date(\"2026-12-31\")\nprint(as.numeric(as.Date(\"2027-02-06\") - day))\nprint(format(day + 1, \"%d/%m/%Y\"))\nprint(seq(as.Date(\"2026-10-01\"), by = \"month\", length.out = 3))\nprint(as.Date(\"05/02/2026\", format = \"%d/%m/%Y\"))","[1] 37\n[1] \"01/01/2027\"\n[1] \"2026-10-01\" \"2026-11-01\" \"2026-12-01\"\n[1] \"2026-02-05\""]]],
      ["Class kiểu S3","S3 classes","Class của R chỉ là một nhãn gắn vào dữ liệu. Gọi `print(x)` thì R tìm hàm `print.<nhãn>`. Nhờ vậy `summary` và `plot` hiểu được mọi loại mô hình. Tự viết hàm riêng chỉ cần `UseMethod`.","An R class is just a label on data. Call `print(x)` and R looks for `print.<label>`. That is how `summary` and `plot` understand every kind of model. Your own generic needs only `UseMethod`.",[["trip <- function(city, days) structure(list(city = city, days = days), class = \"trip\")\nprint.trip <- function(x, ...) cat(\"<trip:\", x$city, x$days, \"days>\\n\")\n\ncost <- function(x, ...) UseMethod(\"cost\")\ncost.trip <- function(x, ...) x$days * 100\ncost.default <- function(x, ...) stop(\"don't know the cost\")\n\nt <- trip(\"Kyoto\", 3)\nprint(t)\nprint(cost(t))\nprint(tryCatch(cost(5), error = conditionMessage))","<trip: Kyoto 3 days>\n[1] 300\n[1] \"don't know the cost\""]]]
    ]],
    ["Phân tích dữ liệu", "Data analysis", [
      ["Data frame", "Data frames",
        "Bảng dữ liệu, mỗi cột là một vector cùng độ dài. Truy cập dạng `df[hàng, cột]`. `summary` cho cái nhìn đầu tiên. Đọc file bằng `read.csv`.",
        "A table where each column is a vector of equal length. Access it as `df[rows, columns]`. `summary` gives a first look. Read files with `read.csv`.",
        [[`df <- data.frame(
  city = c("Hue", "Hanoi", "Hue", "Hanoi"),
  month = c(1, 1, 2, 2),
  sales = c(10, 25, 14, 31)
)
df[df$sales > 12, c("city", "sales")]
df$tax <- df$sales * 0.1
nrow(df)
aggregate(sales ~ city, data = df, FUN = sum)
df[order(-df$sales), ][1:2, ]
summary(df$sales)`, `   city sales
2 Hanoi    25
3   Hue    14
4 Hanoi    31
[1] 4
   city sales
1 Hanoi    56
2   Hue    24
   city month sales tax
4 Hanoi     2    31 3.1
2 Hanoi     1    25 2.5
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
   10.0    13.0    19.5    20.0    26.5    31.0`]]],
      ["dplyr", "dplyr",
        "Bộ tidyverse là cách làm phổ biến hiện nay: mỗi động từ một việc, nối bằng `|>`. Tên cột viết thẳng, không cần nháy.",
        "The tidyverse is today's common approach: one verb per job, joined with `|>`. Column names are written directly without quotes.",
        [[`library(dplyr)

sales |>
  filter(year == 2026, amount > 0) |>
  mutate(tax = amount * 0.1) |>
  group_by(city) |>
  summarise(total = sum(amount), orders = n()) |>
  arrange(desc(total)) |>
  left_join(regions, by = "city")`, ""]]],
      ["Biểu đồ với ggplot2", "Charts with ggplot2",
        "Ghép biểu đồ từ nhiều lớp: dữ liệu, ánh xạ cột vào trục và màu (`aes`), rồi hình vẽ (`geom_`). Các lớp nối bằng dấu `+`.",
        "Build a chart from layers: data, a mapping of columns to axes and colours (`aes`), then shapes (`geom_`). Layers join with `+`.",
        [[`library(ggplot2)

ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  geom_smooth(method = "lm", se = FALSE) +
  labs(x = "Weight", y = "Miles per gallon", colour = "Cylinders") +
  theme_minimal()

ggsave("cars.png", width = 7, height = 4)`, ""]]],
      ["Thống kê", "Statistics",
        "R có sẵn kiểm định và hồi quy. Công thức `y ~ x` đọc là y phụ thuộc x. `mtcars` là bộ dữ liệu có sẵn để tập.",
        "Tests and regression are built in. The formula `y ~ x` reads as y depends on x. `mtcars` is a built-in practice dataset.",
        [[`model <- lm(mpg ~ wt, data = mtcars)
round(coef(model), 2)
round(summary(model)$r.squared, 3)
round(predict(model, data.frame(wt = 3)), 1)

test <- t.test(mpg ~ am, data = mtcars)
test$p.value < 0.05
round(cor(mtcars$mpg, mtcars$wt), 2)

set.seed(1)
round(quantile(rnorm(1000), c(0.025, 0.975)), 1)`, `(Intercept)          wt 
      37.29       -5.34 
[1] 0.753
   1 
21.3 
[1] TRUE
[1] -0.87
 2.5% 97.5% 
 -2.1   2.0`]]],
      ["Gói và báo cáo", "Packages and reports",
        "Gói tải từ CRAN. `renv` khóa phiên bản cho từng dự án. Quarto trộn chữ, code và biểu đồ thành báo cáo HTML, PDF. Shiny làm ứng dụng web từ R.",
        "Packages come from CRAN. `renv` pins versions per project. Quarto mixes text, code and charts into HTML or PDF reports. Shiny builds web apps from R.",
        [[`install.packages("tidyverse")

install.packages("renv")
renv::init()
renv::snapshot()

library(shiny)
ui <- fluidPage(
  sliderInput("n", "Samples", 10, 500, 100),
  plotOutput("hist")
)
server <- function(input, output) {
  output$hist <- renderPlot(hist(rnorm(input$n)))
}
shinyApp(ui, server)`, ""]]]
    ]],
    ["Đọc code AI viết", "Reading AI-written code", [
      ["Vector tự lặp lại","Silent recycling","Cộng hai vector khác độ dài, R lặp lại vector ngắn mà thường không báo gì. `x == c(\"a\", \"b\")` cũng vậy: nó so lần lượt chứ không hỏi \"có nằm trong\". Muốn lọc theo danh sách thì dùng `%in%`.","When adding vectors of different lengths, R repeats the shorter one, usually without a word. The same goes for `x == c(\"a\", \"b\")`: it compares position by position rather than asking \"is it one of\". To filter by a list, use `%in%`.",[["print(c(1, 2, 3, 4) + c(10, 20))\n\ncity <- c(\"Nara\", \"Kyoto\", \"Kyoto\", \"Nara\")\nprint(sum(city == c(\"Kyoto\", \"Nara\")))\nprint(sum(city %in% c(\"Kyoto\", \"Nara\")))","[1] 11 22 13 24\n[1] 2\n[1] 4"]]],
      ["1:length(x) khi x rỗng","1:length(x) on an empty x","`1:0` không rỗng mà là `1 0`, nên vòng lặp chạy hai lần trên dữ liệu không tồn tại. Dùng `seq_along(x)`. Tương tự, lấy một cột của ma trận trả về vector, thêm `drop = FALSE` để giữ ma trận.","`1:0` isn't empty, it is `1 0`, so the loop runs twice on data that isn't there. Use `seq_along(x)`. Similarly, taking one column of a matrix returns a vector; add `drop = FALSE` to keep a matrix.",[["x <- c()\nprint(1:length(x))\nprint(length(seq_along(x)))\n\nm <- matrix(1:4, nrow = 2)\nprint(is.matrix(m[, 1]))\nprint(is.matrix(m[, 1, drop = FALSE]))","[1] 1 0\n[1] 0\n[1] FALSE\n[1] TRUE"]]]
    ]]
];
