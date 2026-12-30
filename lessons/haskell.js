LESSONS["haskell"] = [
    ["Cú pháp và kiểu dữ liệu", "Syntax and types", [
      ["Chương trình đầu tiên", "A first program",
        "Haskell là ngôn ngữ hàm thuần: hàm chỉ phụ thuộc tham số, tác dụng phụ như in ra màn hình phải ghi rõ trong kiểu `IO`. Giá trị chỉ được tính khi cần. GHC là compiler, `ghci` để gõ thử.",
        "Haskell is a purely functional language: a function depends only on its arguments, and side effects such as printing are marked with the `IO` type. Values are computed only when needed. GHC is the compiler and `ghci` the interactive prompt.",
        [[`main :: IO ()
main = do
  let name = "Haskell"
  putStrLn ("Hello " ++ name)`, `Hello Haskell`],
        [`runghc Main.hs
ghc -O2 Main.hs -o main`, "", "sh"]]],
      ["Kiểu và biểu thức", "Types and expressions",
        "Dòng `::` khai báo kiểu, compiler tự suy ra được nhưng nên viết cho hàm chính. Không có biến gán lại. Gọi hàm không cần ngoặc. `$` thay cho cặp ngoặc tới cuối dòng.",
        "A `::` line declares a type; the compiler can infer it, but write it for top-level functions. There is no reassignment. Function calls need no parentheses. `$` replaces parentheses up to the end of the line.",
        [[`square :: Int -> Int
square x = x * x

average :: Double -> Double -> Double
average a b = (a + b) / 2

main :: IO ()
main = do
  print (7 \`div\` 2, 7 \`mod\` 2, 7 / 2, 2 ^ 10)
  print $ square 5 + 1
  print $ average 3 (fromIntegral (square 2))
  print (if square 3 > 8 then "big" else "small", 'a' < 'b', not True)`, `(3,1,3.5,1024)
26
3.5
("big",True,False)`]]],
      ["List và chuỗi", "Lists and strings",
        "List là danh sách liên kết cùng kiểu. `:` thêm vào đầu, `++` nối. `String` là list ký tự, chương trình thật nên dùng `Data.Text`. List comprehension giống ký hiệu tập hợp trong toán.",
        "A list is linked and holds one type. `:` adds to the front and `++` joins. `String` is a list of characters; real programs should use `Data.Text`. List comprehensions resemble set notation in maths.",
        [[`import Data.Char (toUpper)

main :: IO ()
main = do
  let nums = [3, 1, 2]
  print (0 : nums ++ [9], length nums, sum nums, maximum nums)
  print [(x, y) | x <- [1 .. 3], y <- [1 .. 3], x < y]
  print (map toUpper "tokyo", take 3 "tokyo", reverse "tokyo", words "a b c")
  print (take 5 (iterate (* 2) 1), takeWhile (< 20) [x * x | x <- [1 ..]])`, `([0,3,1,2,9],3,6,3)
[(1,2),(1,3),(2,3)]
("TOKYO","tok","oykot",["a","b","c"])
([1,2,4,8,16],[1,4,9,16])`]]]
    ]],
    ["Hàm và dữ liệu", "Functions and data", [
      ["Khớp mẫu và guard", "Pattern matching and guards",
        "Định nghĩa hàm bằng nhiều dòng, mỗi dòng một mẫu. Guard `|` chọn theo điều kiện. Thay vì vòng lặp thì dùng đệ quy hoặc hàm có sẵn. `where` đặt tên cho phần phụ.",
        "Define a function with several lines, one pattern each. A guard `|` chooses by condition. Instead of loops use recursion or library functions. `where` names helper parts.",
        [[`grade :: Int -> Char
grade s
  | s >= 80 = 'A'
  | s >= 65 = 'B'
  | otherwise = 'C'

total :: [Int] -> Int
total [] = 0
total (x : xs) = x + total xs

collatz :: Int -> Int
collatz n = go n 0
  where
    go 1 steps = steps
    go m steps
      | even m = go (m \`div\` 2) (steps + 1)
      | otherwise = go (3 * m + 1) (steps + 1)

main :: IO ()
main = print (grade 72, total [1, 2, 3], collatz 27)`, `('B',6,111)`]]],
      ["Hàm bậc cao", "Higher-order functions",
        "Mọi hàm thật ra nhận một tham số, nên truyền thiếu sẽ được hàm mới. Dấu chấm ghép hai hàm. `foldr`, `foldl'` gộp list thành một giá trị.",
        "Every function really takes one parameter, so passing fewer gives a new function. The dot composes two functions. `foldr` and `foldl'` reduce a list to a value.",
        [[`import Data.List (sortBy, foldl')
import Data.Ord (comparing, Down (..))
import qualified Data.Map as Map

main :: IO ()
main = do
  let addTen = (+ 10)
      shout = (++ "!") . concatMap (replicate 2)
  print (map addTen [1, 2], filter even [1 .. 6], shout "ab")
  print (foldr (\\x acc -> x * 10 + acc) 0 [1, 2, 3])

  let count = foldl' (\\m w -> Map.insertWith (+) w (1 :: Int) m) Map.empty (words "to be or not to be")
  print (Map.toList count)
  print (sortBy (comparing (Down . snd)) (Map.toList count) !! 0, Map.lookup "xyz" count)`, `([11,12],[2,4,6],"aabb!")
60
[("be",2),("not",1),("or",1),("to",2)]
(("be",2),Nothing)`]]],
      ["Kiểu dữ liệu riêng", "Custom data types",
        "`data` mô tả các dạng mà giá trị có thể có. Cú pháp record đặt tên cho trường và tạo bản sao có sửa. `deriving` tự sinh so sánh, in ra. `newtype` bọc một kiểu mà không tốn gì khi chạy.",
        "`data` lists the forms a value can take. Record syntax names the fields and makes changed copies. `deriving` generates comparison and printing. `newtype` wraps a type at no runtime cost.",
        [[`data Shape = Circle Double | Rect Double Double deriving (Show, Eq)

data User = User {name :: String, age :: Int} deriving (Show, Eq)

data Tree a = Leaf | Node (Tree a) a (Tree a)

insert :: Ord a => a -> Tree a -> Tree a
insert x Leaf = Node Leaf x Leaf
insert x t@(Node l v r)
  | x < v = Node (insert x l) v r
  | x > v = Node l v (insert x r)
  | otherwise = t

toList :: Tree a -> [a]
toList Leaf = []
toList (Node l v r) = toList l ++ [v] ++ toList r

area :: Shape -> Double
area (Circle r) = 3.14 * r * r
area (Rect w h) = w * h

main :: IO ()
main = do
  print (map area [Circle 1, Rect 2 3])
  let an = User {name = "An", age = 20}
  print (an {age = 21})
  print (toList (foldr insert Leaf [3, 1, 2, 3 :: Int]))`, `[3.14,6.0]
User {name = "An", age = 21}
[1,2,3]`]]],
      ["Type class", "Type classes",
        "Type class là nhóm hàm mà một kiểu cam kết có, giống interface nhưng cài được cho kiểu có sẵn. `Eq`, `Ord`, `Show`, `Num` đều là type class.",
        "A type class is a set of functions a type promises to have, like an interface that can be added to existing types. `Eq`, `Ord`, `Show` and `Num` are all type classes.",
        [[`class Describe a where
  describe :: a -> String
  describe _ = "something"
  shout :: a -> String
  shout x = describe x ++ "!"

instance Describe Bool where
  describe True = "yes"
  describe False = "no"

instance Describe Int

instance Describe a => Describe [a] where
  describe xs = concatMap describe xs

largest :: Ord a => [a] -> a
largest = foldr1 max

main :: IO ()
main = do
  putStrLn (shout True ++ " " ++ describe (1 :: Int) ++ " " ++ describe [True, False])
  print (largest [3, 9, 4 :: Int], largest "tokyo")`, `yes! something yesno
(9,'y')`]]],
      ["Lười tính và danh sách vô hạn","Laziness and endless lists","Haskell chỉ tính khi thật sự cần kết quả, nên viết được danh sách vô hạn rồi lấy vài phần tử đầu. Mặt trái: `foldl` tích lại rất nhiều phép tính chưa làm và tốn bộ nhớ, hãy dùng `foldl'`.","Haskell computes only what is really needed, so you can write an endless list and take the first few items. The downside: `foldl` piles up unfinished sums and eats memory, so use `foldl'`.",[["import Data.List (foldl')\n\nprimes :: [Int]\nprimes = sieve [2 ..]\n  where\n    sieve (p : xs) = p : sieve [x | x <- xs, x `mod` p /= 0]\n    sieve [] = []\n\nfibs :: [Integer]\nfibs = 0 : 1 : zipWith (+) fibs (drop 1 fibs)\n\nmain :: IO ()\nmain = do\n  print (take 10 primes)\n  print (takeWhile (< 50) fibs)\n  print (foldl' (+) 0 [1 .. 100000 :: Int])","[2,3,5,7,11,13,17,19,23,29]\n[0,1,1,2,3,5,8,13,21,34]\n5000050000"]]],
      ["Data.Map và gấp danh sách","Data.Map and folds","`Data.Map` là từ điển có thứ tự và không sửa được: thêm khóa là ra một map mới, dùng lại phần lớn map cũ. `foldr` là công thức chung đằng sau `sum`, `map`, `filter`.","`Data.Map` is an ordered dictionary that never changes: adding a key gives a new map that reuses most of the old one. `foldr` is the general recipe behind `sum`, `map` and `filter`.",[["import qualified Data.Map.Strict as Map\n\ncount :: Ord a => [a] -> Map.Map a Int\ncount = foldr (\\x -> Map.insertWith (+) x 1) Map.empty\n\nmain :: IO ()\nmain = do\n  let m = count (words \"to be or not to be\")\n  print (Map.toList m)\n  print (Map.lookup \"be\" m, Map.findWithDefault 0 \"sea\" m)\n  print (foldr (\\x acc -> x * 2 : acc) [] [1, 2, 3 :: Int])","[(\"be\",2),(\"not\",1),(\"or\",1),(\"to\",2)]\n(Just 2,0)\n[2,4,6]"]]]
    ]],
    ["Maybe, monad, IO", "Maybe, monads, IO", [
      ["Maybe và Either", "Maybe and Either",
        "Không có null: `Maybe` là `Just x` hoặc `Nothing`. `Either` mang lý do lỗi ở `Left`. Khối `do` nối nhiều bước, gặp lỗi đầu tiên là dừng.",
        "There is no null: `Maybe` is `Just x` or `Nothing`. `Either` carries the failure reason in `Left`. A `do` block chains steps and stops at the first failure.",
        [[`import Text.Read (readMaybe)

port :: String -> Either String Int
port text = do
  n <- maybe (Left ("not a number: " ++ text)) Right (readMaybe text)
  if n > 0 && n < 65536 then Right n else Left (show n ++ " is out of range")

main :: IO ()
main = do
  mapM_ (print . port) ["80", "x", "99999"]
  print (fmap (* 2) (Just 4), (+) <$> Just 1 <*> Nothing)
  print (lookup "a" [("a", 1), ("b", 2)] >>= \\x -> if x > 0 then Just (x + 1) else Nothing)`, `Right 80
Left "not a number: x"
Left "99999 is out of range"
(Just 8,Nothing)
Just 2`]]],
      ["Functor, Applicative, Monad", "Functor, Applicative, Monad",
        "`fmap` áp hàm vào giá trị trong hộp. Applicative áp hàm khi cả hai đều ở trong hộp. Monad (`>>=`) cho bước sau phụ thuộc kết quả bước trước. List, `Maybe`, `IO` đều theo cùng luật này.",
        "`fmap` applies a function to a value in a box. Applicative applies a function when both are boxed. Monad (`>>=`) lets the next step depend on the previous result. Lists, `Maybe` and `IO` all follow the same laws.",
        [[`safeDiv :: Int -> Int -> Maybe Int
safeDiv _ 0 = Nothing
safeDiv a b = Just (a \`div\` b)

main :: IO ()
main = do
  print (Just 100 >>= (\`safeDiv\` 5) >>= (\`safeDiv\` 2))
  print (Just 100 >>= (\`safeDiv\` 0) >>= (\`safeDiv\` 2))
  print (do x <- [1, 2]; y <- "ab"; pure (x, y))
  print (traverse (safeDiv 60) [2, 3], traverse (safeDiv 60) [2, 0])`, `Just 10
Nothing
[(1,'a'),(1,'b'),(2,'a'),(2,'b')]
(Just [30,20],Nothing)`]]],
      ["IO", "IO",
        "`<-` lấy kết quả ra khỏi hành động IO, `let` cho giá trị thuần. Nên giữ phần tính toán là hàm thuần, chỉ vỏ ngoài mới dùng IO. Biến đổi được có `IORef`, đồng thời an toàn có `STM`.",
        "`<-` takes a result out of an IO action and `let` names pure values. Keep the computation in pure functions and only the outer shell in IO. `IORef` gives mutable variables and `STM` safe concurrency.",
        [[`import Control.Exception (evaluate, try, ArithException)
import Control.Monad (forM_, when)
import Data.IORef

main :: IO ()
main = do
  counter <- newIORef (0 :: Int)
  forM_ [1 .. 10] $ \\i -> when (even i) (modifyIORef counter (+ i))
  readIORef counter >>= print

  result <- try (evaluate (1 \`div\` (0 :: Int))) :: IO (Either ArithException Int)
  putStrLn (either (\\e -> "error: " ++ show e) show result)`, `30
error: divide by zero`]]],
      ["Cabal và Stack", "Cabal and Stack",
        "Thư viện nằm trên Hackage. GHCup cài GHC, Cabal, Stack và language server. Một cách dùng phổ biến là viết công cụ xử lý ngôn ngữ, như Pandoc và ShellCheck.",
        "Libraries live on Hackage. GHCup installs GHC, Cabal, Stack and the language server. A common use is language-processing tools such as Pandoc and ShellCheck.",
        [[`ghcup tui
cabal init
cabal build
cabal run
cabal test`, "", "sh"]]],
      ["traverse và foldM","traverse and foldM","`traverse` chạy một hàm có thể hỏng trên cả danh sách: tất cả đều được thì có danh sách kết quả, hỏng một cái là hỏng hết. `foldM` là gấp danh sách mà mỗi bước đều có thể dừng.","`traverse` runs a function that may fail over a whole list: if all succeed you get the list, and one failure fails everything. `foldM` is a fold where any step may stop.",[["import Control.Monad (foldM, forM_, when)\nimport Text.Read (readMaybe)\n\nwithdraw :: Int -> Int -> Either String Int\nwithdraw balance amount\n  | amount > balance = Left (\"short by \" ++ show (amount - balance))\n  | otherwise = Right (balance - amount)\n\nmain :: IO ()\nmain = do\n  print (traverse readMaybe [\"1\", \"2\"] :: Maybe [Int])\n  print (traverse readMaybe [\"1\", \"x\"] :: Maybe [Int])\n  print (foldM withdraw 100 [30, 50])\n  print (foldM withdraw 100 [30, 90, 10])\n  forM_ [1 .. 4 :: Int] $ \\n -> when (even n) (print n)","Just [1,2]\nNothing\nRight 20\nLeft \"short by 20\"\n2\n4"]]]
    ]]
];
