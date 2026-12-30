LESSONS["ruby"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chạy Ruby", "Running Ruby",
        "Ruby đề cao code đọc như câu văn. Mọi thứ đều là object, kể cả số. Ngoặc tròn khi gọi phương thức thường bỏ được. `irb` mở chế độ gõ thử từng dòng.",
        "Ruby aims for code that reads like prose. Everything is an object, numbers included. Parentheses on method calls are usually optional. `irb` opens an interactive prompt.",
        [[`name = "Ruby"
puts "Hello #{name}"
puts 5.even?, 3.7.round, -4.abs`, `Hello Ruby
false
4
4`]]],
      ["Chuỗi và symbol", "Strings and symbols",
        "Nháy kép chèn được `#{}`, nháy đơn thì không. Symbol `:name` là tên bất biến, dùng làm khóa. Phương thức kết thúc bằng `!` thường sửa tại chỗ, bằng `?` trả về đúng sai.",
        "Double quotes allow `#{}` and single quotes don't. A symbol `:name` is an immutable name used for keys. Methods ending in `!` usually modify in place and those ending in `?` return true or false.",
        [[`city = +"tokyo"
puts city.upcase, city[0, 3], city[-1], city.include?("ky")
city << "!"
city.capitalize!
puts city, city.length
puts "a,b,c".split(",").join("-"), "ab" * 2, format("%05.1f|%03d", 3.14159, 7)
puts :name.class, "42".to_i + 1, 7 / 2, 7.fdiv(2)`, `TOKYO
tok
o
true
Tokyo!
6
a-b-c
abab
003.1|007
Symbol
43
3
3.5`]]],
      ["nil và truthy", "nil and truthiness",
        "Chỉ `nil` và `false` là sai; `0` và chuỗi rỗng đều đúng. `&.` gọi an toàn khi có thể là `nil`, `||=` gán nếu đang trống.",
        "Only `nil` and `false` are falsy; `0` and the empty string are true. `&.` calls safely when something may be `nil`, and `||=` assigns if empty.",
        [[`user = nil
puts user&.name.inspect
title = user || "guest"
count ||= 10
puts title, count
puts "zero is true" if 0`, `nil
guest
10
zero is true`]]]
    ]],
    ["Điều kiện, vòng lặp, collection", "Conditions, loops, collections", [
      ["if, unless, case", "if, unless, case",
        "Điều kiện đặt được sau câu lệnh. `unless` là `if not`. `case ... in` khớp theo cấu trúc dữ liệu.",
        "A condition can follow the statement. `unless` means `if not`. `case ... in` matches the structure of data.",
        [[`score = 72
grade = case score
        when 80.. then "A"
        when 65...80 then "B"
        else "C"
        end
puts grade
puts "pass" unless score < 50

config = { db: { user: "an", port: 5432 } }
case config
in { db: { user: String => user, port: Integer => port } } if port > 1000
  puts "#{user} #{port}"
end`, `B
pass
an 5432`]]],
      ["Vòng lặp và block", "Loops and blocks",
        "Ruby ít dùng `for`, thay vào đó gọi phương thức kèm block. Block là đoạn code trong `do ... end` hoặc `{ }`, nhận tham số giữa hai dấu gạch đứng.",
        "Ruby rarely uses `for`; you call methods with a block instead. A block is code in `do ... end` or `{ }`, taking parameters between vertical bars.",
        [[`3.times { |i| print i, " " }
1.step(10, 3) { |i| print i, " " }
%w[a b].each_with_index { |s, i| print i, s, " " }

n, steps = 27, 0
until n == 1
  n = n.even? ? n / 2 : 3 * n + 1
  steps += 1
end
puts steps`, `0 1 2 1 4 7 10 0a 1b 111`]]],
      ["Array", "Arrays",
        "Mảng chứa được mọi kiểu. `map`, `select`, `reject`, `sum`, `sort_by` có sẵn. `&:name` là viết gọn cho block chỉ gọi một phương thức.",
        "Arrays hold any type. `map`, `select`, `reject`, `sum` and `sort_by` are built in. `&:name` is shorthand for a block calling one method.",
        [[`nums = [3, 1, 2]
nums << 5
p nums.sort, nums.first, nums[1..], nums.include?(5)
p nums.select(&:odd?).map { |n| n * n }, nums.sum, nums.max
p nums.partition { |n| n > 2 }, nums.each_slice(2).to_a
first, *rest = nums
p first, rest`, `[1, 2, 3, 5]
3
[1, 2, 5]
true
[9, 1, 25]
11
5
[[3, 5], [1, 2]]
[[3, 1], [2, 5]]
3
[1, 2, 5]`]]],
      ["Hash", "Hashes",
        "Hash giữ thứ tự thêm vào. `fetch` báo lỗi khi thiếu khóa, `[]` trả về `nil`. `Hash.new(0)` đặt giá trị mặc định.",
        "Hashes keep insertion order. `fetch` raises when a key is missing, `[]` returns `nil`. `Hash.new(0)` sets a default value.",
        [[`user = { name: "An", age: 20 }
user[:city] = "Hue"
p user[:phone], user.fetch(:phone, "none"), user.keys
user.each { |key, value| print key, "=", value, " " }
puts

count = Hash.new(0)
"to be or not to be".split.each { |w| count[w] += 1 }
p count, count.max_by { |_, n| n }, user.transform_values(&:to_s)
p %w[a b a].tally, (1..4).group_by(&:even?)`, `nil
"none"
[:name, :age, :city]
name=An age=20 city=Hue 
{"to" => 2, "be" => 2, "or" => 1, "not" => 1}
["to", 2]
{name: "An", age: "20", city: "Hue"}
{"a" => 2, "b" => 1}
{false => [1, 3], true => [2, 4]}`]]],
      ["Enumerable: xử lý danh sách","Enumerable: working with lists","Hầu như việc gì trên danh sách cũng có sẵn hàm: `group_by`, `tally` để đếm, `partition` chia đôi, `each_slice` cắt nhóm, `sum`, `minmax`. Viết `&:ten` khi khối lệnh chỉ gọi đúng một phương thức.","There is a method for almost anything on a list: `group_by`, `tally` to count, `partition` to split in two, `each_slice` to cut into groups, `sum`, `minmax`. Write `&:name` when the block only calls one method.",[["cities = %w[Kyoto Nara Osaka Kobe]\nputs cities.group_by(&:size).to_a.inspect\nputs \"banana\".chars.tally.sort_by { |c, n| [-n, c] }.inspect\nputs (1..7).each_slice(3).to_a.inspect\n\neven, odd = (1..6).partition(&:even?)\nputs even.sum, odd.minmax.inspect\nputs cities.each_with_index.map { |c, i| \"#{i + 1}.#{c}\" }.join(\" \")\nputs (1..).lazy.map { _1 * _1 }.select(&:even?).first(3).inspect","[[5, [\"Kyoto\", \"Osaka\"]], [4, [\"Nara\", \"Kobe\"]]]\n[[\"a\", 3], [\"n\", 2], [\"b\", 1]]\n[[1, 2, 3], [4, 5, 6], [7]]\n12\n[1, 5]\n1.Kyoto 2.Nara 3.Osaka 4.Kobe\n[4, 16, 36]"]]],
      ["Pattern matching với case in","Pattern matching with case in","`case ... in` khớp theo hình dạng của hash và mảng rồi lấy giá trị ra cùng lúc, rất tiện với JSON. Không nhánh nào khớp và không có `else` thì báo lỗi.","`case ... in` matches the shape of hashes and arrays and pulls values out at the same time, handy for JSON. If nothing matches and there is no `else`, it raises an error.",[["def describe(event)\n  case event\n  in { type: \"click\", at: [x, y] } then \"click at #{x},#{y}\"\n  in { type: \"key\", key: \"a\"..\"z\" => key } then \"letter #{key}\"\n  in { type: String => type } then \"other: #{type}\"\n  in [] then \"empty\"\n  end\nend\n\nputs describe({ type: \"click\", at: [3, 9] })\nputs describe({ type: \"key\", key: \"q\" })\nputs describe({ type: \"scroll\", by: 10 })\nputs describe([])","click at 3,9\nletter q\nother: scroll\nempty"]]]
    ]],
    ["Phương thức và object", "Methods and objects", [
      ["Phương thức", "Methods",
        "Giá trị của dòng cuối được trả về tự động. Tham số có tên giúp lời gọi rõ ràng. `yield` chạy block được truyền vào.",
        "The last line's value is returned automatically. Keyword arguments make calls clear. `yield` runs the block passed in.",
        [[`def greet(name, prefix: "Hi", **extra)
  "#{prefix} #{name} #{extra.size}"
end
puts greet("An"), greet("Binh", prefix: "Yo", vip: true)

def timed(label)
  result = yield 10
  "#{label}: #{result}"
end
puts timed("sum") { |n| (1..n).sum }

square = ->(x) { x * x }
puts square.call(5), square.(6), [1, 2].map(&square).inspect`, `Hi An 0
Yo Binh 1
sum: 55
25
36
[1, 4]`]]],
      ["Class", "Classes",
        "Biến bắt đầu bằng `@` thuộc về object và luôn kín. `attr_reader`, `attr_accessor` sinh phương thức đọc ghi. `self.` khai báo phương thức của class.",
        "Variables starting with `@` belong to the object and are always private. `attr_reader` and `attr_accessor` generate accessors. `self.` defines a class method.",
        [[`class Account
  attr_reader :owner, :balance

  def initialize(owner)
    @owner = owner
    @balance = 0
  end

  def self.open(owner) = new(owner)

  def deposit(amount)
    raise ArgumentError, "amount must be positive" unless amount.positive?
    @balance += amount
    self
  end

  def to_s = "#{owner}: #{balance}"
end

puts Account.open("An").deposit(50).deposit(20)`, `An: 70`]]],
      ["Kế thừa và module", "Inheritance and modules",
        "Mỗi class kế thừa một class, nhưng `include` được nhiều module (mixin). `Comparable`, `Enumerable` cho rất nhiều phương thức chỉ từ một phương thức bạn viết. `Data.define` tạo class dữ liệu bất biến.",
        "A class inherits from one class but can `include` many modules (mixins). `Comparable` and `Enumerable` give many methods from the single one you write. `Data.define` creates an immutable data class.",
        [[`module Greets
  def hello = "I am #{name}"
end

class Animal
  include Greets
  include Comparable
  attr_reader :name, :size
  def initialize(name, size) = (@name, @size = name, size)
  def <=>(other) = size <=> other.size
end

class Dog < Animal
  def hello = super + ", woof"
end

rex = Dog.new("Rex", 5)
puts rex.hello, rex > Animal.new("Cat", 3)

Point = Data.define(:x, :y)
p Point.new(x: 1, y: 2).with(y: 9), Point.new(1, 2) == Point.new(1, 2)`, `I am Rex, woof
true
#<data Point x=1, y=9>
true`]]],
      ["Lỗi", "Errors",
        "`begin ... rescue ... ensure`. Trong phương thức có thể viết thẳng `rescue`. Nên kế thừa `StandardError` khi tạo lỗi riêng; `rescue` trống chỉ bắt nhóm này.",
        "Use `begin ... rescue ... ensure`; inside a method you can write `rescue` directly. Inherit from `StandardError` for your own errors, which is what a bare `rescue` catches.",
        [[`class ConfigError < StandardError; end

def port(text)
  n = Integer(text)
  raise ConfigError, "#{n} is out of range" unless (1..65535).cover?(n)
  n
rescue ArgumentError
  "not a number"
ensure
  print "checked "
end

puts port("80"), port("x")
begin
  port("99999")
rescue ConfigError => e
  puts "error: #{e.message}"
end`, `checked checked 80
not a number
checked error: 99999 is out of range`]]],
      ["Metaprogramming", "Metaprogramming",
        "Class vẫn mở, có thể thêm phương thức cho cả kiểu có sẵn. `define_method` sinh phương thức lúc chạy. Rails dựa nhiều vào cơ chế này; trong code thường hãy dùng ít thôi vì khó tìm nguồn gốc.",
        "Classes stay open, so you can add methods even to built-in types. `define_method` creates methods at runtime. Rails relies on this heavily; use it sparingly in ordinary code because origins become hard to trace.",
        [[`class Integer
  def minutes = self * 60
end
puts 5.minutes

class Settings
  %w[host port].each do |key|
    define_method("#{key}=") { |v| (@data ||= {})[key] = v }
    define_method(key) { @data&.fetch(key, nil) }
  end
end
s = Settings.new
s.host = "localhost"
puts s.host, s.respond_to?(:port), s.public_send(:host)`, `300
localhost
true
localhost`]]],
      ["Struct, Data và Comparable","Struct, Data and Comparable","`Data.define` tạo nhanh một class dữ liệu không sửa được, `with` tạo bản mới đổi vài trường. Chỉ cần viết `<=>` rồi thêm `Comparable` là có đủ mọi phép so sánh. `Struct` thì sửa được.","`Data.define` quickly makes a read-only data class, and `with` creates a copy with some fields changed. Write `<=>`, include `Comparable`, and every comparison works. `Struct` is the version you can modify.",[["Trip = Data.define(:city, :days) do\n  include Comparable\n  def <=>(other) = [days, city] <=> [other.days, other.city]\nend\n\na = Trip.new(city: \"Nara\", days: 1)\nb = a.with(days: 4)\nputs a < b, [b, a].min.days\nbegin\n  a.instance_variable_set(:@days, 9)\nrescue FrozenError => e\n  puts e.class\nend","true\n1\nFrozenError"]]],
      ["Block, proc, lambda","Blocks, procs, lambdas","Block là đoạn code đưa kèm vào hàm, `yield` để chạy nó. Muốn cất vào biến thì dùng lambda. Khác biệt cần nhớ: `return` trong lambda chỉ thoát lambda, trong proc thì thoát luôn hàm bên ngoài.","A block is code handed to a method, run with `yield`. To keep one in a variable, use a lambda. The difference to remember: `return` in a lambda leaves only the lambda, while in a proc it leaves the surrounding method.",[["def timed(label)\n  result = yield 21\n  puts \"#{label}: #{result}\"\nend\ntimed(\"double\") { |n| n * 2 }\n\nadd = ->(a, b) { a + b }\nputs add.(2, 3), add.curry[10][5]\nputs (method(:Integer) >> ->(n) { n + 1 }).call(\"41\")\n\ndef with_lambda = [-> { return 1 }.call, 2].last\ndef with_proc\n  Proc.new { return 1 }.call\n  2\nend\nputs with_lambda, with_proc","double: 42\n5\n15\n42\n2\n1"]]]
    ]],
    ["Dùng trong dự án thật", "In real projects", [
      ["Gem và Bundler", "Gems and Bundler",
        "Thư viện gọi là gem. `Gemfile` khai báo, `Gemfile.lock` ghi phiên bản chính xác và phải commit. Chạy lệnh qua `bundle exec` để dùng đúng phiên bản.",
        "Libraries are called gems. The `Gemfile` declares them and `Gemfile.lock` records exact versions, so commit it. Run commands through `bundle exec` to use the right versions.",
        [[`bundle init
bundle add rspec
bundle install
bundle exec rspec`, "", "sh"]]],
      ["Ruby on Rails", "Ruby on Rails",
        "Rails theo nguyên tắc quy ước thay cho cấu hình: đặt tên đúng thì các phần tự nối với nhau. Active Record biến mỗi bảng thành một class.",
        "Rails favours convention over configuration: name things right and the parts connect themselves. Active Record turns each table into a class.",
        [[`# app/models/post.rb
class Post < ApplicationRecord
  belongs_to :user
  has_many :comments, dependent: :destroy
  validates :title, presence: true, length: { maximum: 100 }
  scope :recent, -> { order(created_at: :desc).limit(10) }
end

# app/controllers/posts_controller.rb
class PostsController < ApplicationController
  def create
    @post = current_user.posts.build(params.expect(post: [:title, :body]))
    if @post.save
      redirect_to @post
    else
      render :new, status: :unprocessable_entity
    end
  end
end`, ""]]]
    ]]
];
