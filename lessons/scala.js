LESSONS["scala"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Scala chạy trên JVM, kết hợp hướng đối tượng với lập trình hàm, là ngôn ngữ của Apache Spark và Akka. Scala 3 cho phép dùng thụt lề thay ngoặc nhọn. Các ví dụ dùng Scala 3; nhiều dự án Spark vẫn ở Scala 2.",
        "Scala runs on the JVM and combines object-oriented with functional programming; Apache Spark and Akka are written in it. Scala 3 allows indentation instead of braces. These examples use Scala 3; many Spark projects are still on Scala 2.",
        [[`@main def hello(): Unit =
  val name = "Scala"
  println(s"Hello $name")`, `Hello Scala`],
        [`scala run hello.scala
sbt new scala/scala3.g8`, "", "sh"]]],
      ["val, var, chuỗi", "val, var, strings",
        "`val` không gán lại được và là mặc định, `var` ít dùng. Kiểu tự suy ra. `s\"...\"` chèn biểu thức, `f\"...\"` có định dạng. `==` so sánh nội dung.",
        "`val` can't be reassigned and is the default; `var` is rare. Types are inferred. `s\"...\"` embeds expressions and `f\"...\"` formats. `==` compares contents.",
        [[`@main def run(): Unit =
  val a = 7
  var total = 0.0
  total += a / 2.0
  val city = "tokyo"
  println(s"\${a / 2} $total \${city.capitalize} \${city.take(3)} \${city.reverse}")
  println(f"\${3.14159}%.2f \${7}%03d")
  println("a,b,c".split(",").mkString("-") + " " + "42".toInt + " " + "4x".toIntOption)`, `3 3.5 Tokyo tok oykot
3.14 007
a-b-c 42 None`]]],
      ["if, match, vòng lặp", "if, match, loops",
        "Gần như mọi thứ là biểu thức có giá trị. `match` tách được cấu trúc dữ liệu. `for ... yield` tạo collection mới, viết gọn cho `map` và `flatMap`.",
        "Nearly everything is an expression with a value. `match` takes data structures apart. `for ... yield` builds a new collection and is shorthand for `map` and `flatMap`.",
        [[`def describe(x: Any): String = x match
  case n: Int if n > 40 => s"big $n"
  case n: Int => s"int $n"
  case first :: _ => s"list from $first"
  case (a, b) => s"pair $a $b"
  case _ => "other"

@main def run(): Unit =
  val score = 72
  println(if score >= 80 then "A" else if score >= 65 then "B" else "C")
  println(List(42, 7, List(1, 2), (1, "x"), "text").map(describe))

  val pairs = for
    x <- 1 to 3
    y <- 1 to 3
    if x < y
  yield (x, y)
  println(pairs)
  for i <- 0 until 3 do print(s"$i ")`, `B
List(big 42, int 7, list from 1, pair 1 x, other)
Vector((1,2), (1,3), (2,3))
0 1 2`]]]
    ]],
    ["Lập trình hàm", "Functional programming", [
      ["Hàm", "Functions",
        "Hàm là giá trị. `_` là tham số ngắn gọn. Hàm nhiều nhóm tham số có thể gọi từng phần. Đệ quy đuôi ghi `@tailrec` để compiler bảo đảm không tràn stack.",
        "Functions are values. `_` is a short parameter. A function with several parameter lists can be applied in parts. Mark tail recursion with `@tailrec` so the compiler guarantees no stack overflow.",
        [[`import scala.annotation.tailrec

def greet(name: String, prefix: String = "Hi") = s"$prefix $name"
def scale(factor: Int)(x: Int) = x * factor

@tailrec
def gcd(a: Int, b: Int): Int = if b == 0 then a else gcd(b, a % b)

@main def run(): Unit =
  val triple = scale(3)
  val addThenTriple = ((x: Int) => x + 1).andThen(triple)
  println(greet(prefix = "Yo", name = "An"))
  println(s"\${triple(5)} \${addThenTriple(1)} \${gcd(48, 18)}")`, `Yo An
15 6 6`]]],
      ["Collection", "Collections",
        "Mặc định bất biến: mỗi phép biến đổi trả về collection mới. `List` nhanh ở đầu, `Vector` truy cập ngẫu nhiên tốt. `LazyList` tính khi cần.",
        "Collections are immutable by default, so every operation returns a new one. `List` is fast at the front and `Vector` is good for random access. `LazyList` computes on demand.",
        [[`case class Item(name: String, kind: String, price: Int)

@main def run(): Unit =
  val items = List(Item("pen", "office", 2), Item("lamp", "home", 30), Item("desk", "office", 90))
  println(items.filter(_.price > 10).sortBy(-_.price).map(_.name))
  println(s"\${items.map(_.price).sum} \${items.maxBy(_.price).name} \${items.exists(_.price > 50)}")
  println(items.groupMapReduce(_.kind)(_ => 1)(_ + _))

  val ages = Map("An" -> 20) + ("Binh" -> 25)
  println(s"\${ages.getOrElse("Chi", 0)} \${0 :: List(1, 2)} \${Vector(1, 2) :+ 3} \${Set(1, 1, 2)}")
  println(LazyList.iterate(1)(_ * 2).takeWhile(_ < 50).toList)`, `List(desk, lamp)
122 desk true
Map(office -> 2, home -> 1)
0 List(0, 1, 2) Vector(1, 2, 3) Set(1, 2)
List(1, 2, 4, 8, 16, 32)`]]],
      ["Option, Either, Try", "Option, Either, Try",
        "Scala tránh `null` và exception: `Option` là có hoặc không, `Either` mang lỗi bên trái và kết quả bên phải, `Try` bọc code có thể ném lỗi. Nối các bước bằng `for`.",
        "Scala avoids `null` and exceptions: `Option` is present or absent, `Either` holds an error on the left and a result on the right, and `Try` wraps code that may throw. Chain steps with `for`.",
        [[`import scala.util.Try

def number(text: String): Either[String, Int] =
  Try(text.toInt).toOption.toRight(s"not a number: $text")

def port(text: String): Either[String, Int] =
  for
    n <- number(text)
    ok <- Either.cond(n > 0 && n < 65536, n, s"$n is out of range")
  yield ok

@main def run(): Unit =
  println(List("80", "x", "99999").map(port))
  println(Map("a" -> 1).get("b").map(_ * 2).getOrElse(0))
  port("443") match
    case Right(p) => println(s"port $p")
    case Left(error) => println(error)`, `List(Right(80), Left(not a number: x), Left(99999 is out of range))
0
port 443`]]],
      ["for là phép ghép nhiều bước","for combines steps","`for ... yield` không chỉ để lặp: với `Option`, `Either`, `Future`, nó nối các bước và dừng ngay ở bước đầu tiên không có kết quả. Đây là cách viết gọn của `flatMap` và `map` lồng nhau.","`for ... yield` isn't only a loop: with `Option`, `Either` and `Future` it chains steps and stops at the first one without a result. It is shorthand for nested `flatMap` and `map`.",[["def number(s: String): Either[String, Int] = s.toIntOption.toRight(s\"'$s' is not a number\")\ndef divide(a: Int, b: Int): Either[String, Int] =\n  if b == 0 then Left(\"division by zero\") else Right(a / b)\n\ndef run(a: String, b: String) =\n  for\n    x <- number(a)\n    y <- number(b)\n    result <- divide(x, y)\n  yield result\n\n@main def main() =\n  println(run(\"84\", \"2\"))\n  println(run(\"84\", \"zero\"))\n  println(run(\"84\", \"0\"))\n  println(for x <- 1 to 3; y <- 'a' to 'b' if x != 2 yield s\"$x$y\")","Right(42)\nLeft('zero' is not a number)\nLeft(division by zero)\nVector(1a, 1b, 3a, 3b)"]]],
      ["foldLeft, groupMap, LazyList","foldLeft, groupMap, LazyList","`foldLeft` gom cả danh sách thành một giá trị, `groupMapReduce` gom nhóm và tính ngay trong một lượt. `LazyList` chỉ tính phần tử khi cần nên có thể dài vô hạn.","`foldLeft` turns a whole list into one value, and `groupMapReduce` groups and computes in one pass. A `LazyList` computes items only when needed, so it can be endless.",[["@main def main() =\n  val words = \"to be or not to be\".split(' ').toList\n  println(words.groupMapReduce(identity)(_ => 1)(_ + _).toList.sorted)\n  println(List(4, 2, 7).foldLeft(\"start\")((acc, n) => s\"$acc-$n\"))\n  println(List(4, 2, 7).scanLeft(0)(_ + _))\n\n  lazy val fib: LazyList[BigInt] =\n    BigInt(0) #:: BigInt(1) #:: fib.zip(fib.tail).map(_ + _)\n  println(fib.take(10).toList)\n  println(fib(100))","List((be,2), (not,1), (or,1), (to,2))\nstart-4-2-7\nList(0, 4, 6, 13)\nList(0, 1, 1, 2, 3, 5, 8, 13, 21, 34)\n354224848179261915075"]]]
    ]],
    ["Kiểu dữ liệu", "Types", [
      ["Class, case class, object", "Classes, case classes, objects",
        "`case class` là dữ liệu bất biến, tự có so sánh, `copy` và tách được trong `match`. `object` là singleton, thường đặt cùng tên với class để chứa hàm tạo.",
        "A `case class` is immutable data with equality, `copy` and pattern matching. `object` is a singleton, often named after a class to hold its constructors.",
        [[`class Account(val owner: String):
  private var _balance = 0
  def balance = _balance
  def deposit(amount: Int): this.type =
    require(amount > 0, "amount must be positive")
    _balance += amount
    this

object Account:
  def apply(owner: String) = new Account(owner)

case class User(name: String, age: Int = 18)

@main def run(): Unit =
  println(Account("An").deposit(50).deposit(20).balance)
  val a = User("An")
  val User(name, age) = a
  println(s"\${a.copy(age = 21)} \${a == User("An")} $name $age")`, `70
User(An,21) true An 18`]]],
      ["Trait và enum", "Traits and enums",
        "Trait giống interface nhưng có sẵn code và trộn được nhiều cái. `enum` trong Scala 3 mô tả gọn kiểu dữ liệu gồm nhiều dạng, `match` cảnh báo khi thiếu dạng nào.",
        "A trait is like an interface that can contain code, and several can be mixed in. `enum` in Scala 3 neatly describes a type with several forms, and `match` warns when one is missing.",
        [[`enum Shape:
  case Circle(r: Double)
  case Rect(w: Double, h: Double)

  def area: Double = this match
    case Circle(r) => 3.14 * r * r
    case Rect(w, h) => w * h

trait Named { def name: String; def hello = s"I am $name" }
trait Loud extends Named { override def hello = super.hello.toUpperCase + "!" }
class Dog(val name: String) extends Named, Loud

@main def run(): Unit =
  println(List(Shape.Circle(1), Shape.Rect(2, 3)).map(_.area))
  println(Dog("Rex").hello)`, `List(3.14, 6.0)
I AM REX!`]]],
      ["given, using, extension", "given, using, extension",
        "Compiler tự tìm và truyền giá trị `given` vào tham số `using`. Đây là cách làm type class: thêm khả năng cho kiểu có sẵn mà không sửa nó. Trong Scala 2 là `implicit`.",
        "The compiler finds a `given` value and passes it to a `using` parameter. This is how type classes work: adding an ability to an existing type without changing it. In Scala 2 the keyword is `implicit`.",
        [[`trait Json[T]:
  def write(value: T): String

given Json[Int] with
  def write(value: Int) = value.toString
given Json[String] with
  def write(value: String) = "\\"" + value + "\\""
given [T](using j: Json[T]): Json[List[T]] with
  def write(value: List[T]) = value.map(j.write).mkString("[", ",", "]")

extension [T](value: T)(using j: Json[T]) def toJson = j.write(value)

@main def run(): Unit =
  println(List("a", "b").toJson)
  println(42.toJson)`, `["a","b"]
42`]]],
      ["Opaque type và union","Opaque and union types","`opaque type` làm mã người dùng và số thường thành hai kiểu khác nhau mà lúc chạy không tốn thêm gì. Kiểu `A | B` nhận một trong hai, không cần class cha chung.","An `opaque type` makes a user id and a plain number different types at no run-time cost. The type `A | B` accepts either one, with no shared parent class needed.",[["object Ids:\n  opaque type UserId = Int\n  object UserId:\n    def apply(n: Int): Option[UserId] = Option.when(n > 0)(n)\n  extension (id: UserId) def show: String = s\"user #$id\"\nimport Ids.*\n\ndef size(x: String | List[Int]): Int = x match\n  case s: String    => s.length\n  case l: List[Int] => l.size\n\n@main def main() =\n  println(UserId(42).map(_.show))\n  println(UserId(-1))\n  println(size(\"tokyo\") + size(List(1, 2)))","Some(user #42)\nNone\n7"]]]
    ]],
    ["Đồng thời và dữ liệu lớn", "Concurrency and big data", [
      ["Future", "Futures",
        "`Future` bắt đầu chạy ngay khi tạo, trên một `ExecutionContext`. Muốn chạy song song thì tạo trước rồi mới ghép bằng `for`. Dự án lớn hay dùng Cats Effect hoặc ZIO.",
        "A `Future` starts as soon as it is created, on an `ExecutionContext`. For parallel work create them first and combine with `for` afterwards. Large projects often use Cats Effect or ZIO.",
        [[`import scala.concurrent.*
import scala.concurrent.duration.*
import ExecutionContext.Implicits.global

def load(name: String, ms: Int) = Future { Thread.sleep(ms); s"$name done" }

@main def run(): Unit =
  val a = load("a", 40)
  val b = load("b", 20)
  val both = for x <- a; y <- b yield s"$x, $y"
  println(Await.result(both, 2.seconds))
  println(Await.result(Future(1 / 0).recover { case e => e.getMessage }, 1.second))`, `a done, b done
/ by zero`]]],
      ["Spark", "Spark",
        "Spark xử lý dữ liệu trên nhiều máy. Phép biến đổi chỉ lập kế hoạch, tới khi có hành động như `show` hay `write` mới chạy.",
        "Spark processes data across many machines. Transformations only build a plan; an action such as `show` or `write` runs it.",
        [[`import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder.appName("sales").getOrCreate()
import spark.implicits._

spark.read.option("header", "true").csv("s3://bucket/sales.csv")
  .withColumn("amount", $"amount".cast("double"))
  .where($"amount" > 0)
  .groupBy($"city")
  .agg(sum($"amount").as("total"), count("*").as("orders"))
  .orderBy($"total".desc)
  .write.parquet("s3://bucket/report")`, ""]]],
      ["sbt", "sbt",
        "Công cụ build phổ biến nhất của Scala. `%%` tự thêm phiên bản Scala vào tên thư viện.",
        "The most common Scala build tool. `%%` appends the Scala version to the library name.",
        [[`ThisBuild / scalaVersion := "3.9.0"

lazy val root = (project in file("."))
  .settings(
    name := "app",
    libraryDependencies += "org.scalameta" %% "munit" % "1.1.0" % Test
  )`, ""]]]
    ]]
];
