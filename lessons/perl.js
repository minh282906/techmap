LESSONS["perl"] = [
    ["Cơ bản", "Basics", [
      ["Một dòng lệnh xử lý văn bản", "One-line text processing",
        "`-n` chạy lệnh cho từng dòng, `-p` chạy rồi in lại dòng đó, `-i.bak` sửa thẳng file và giữ bản sao.",
        "`-n` runs the code on every line, `-p` also prints the line, and `-i.bak` edits the file in place while keeping a copy.",
        [[`perl -ne 'print if /error/i' app.log
perl -pe 's/http:/https:/g' links.txt
perl -i.bak -pe 's/8080/3000/' config.txt`, "", "sh"]]],
      ["Biến, mảng, hash", "Variables, arrays, hashes",
        "Lấy một phần tử thì dùng `$`, kể cả khi nó nằm trong mảng hay hash, vì kết quả là một giá trị.",
        "A single element uses `$`, even inside an array or hash, because the result is one value.",
        [[`use strict;
use warnings;

my @names = ("An", "Binh");
my %age = (An => 20, Binh => 22);

for my $name (@names) {
    print "$name: $age{$name}\\n";
}`, "", "text"]]],
      ["Đếm từ trong file", "Counting words in a file",
        "Hash tự tạo khóa mới khi gặp lần đầu, nên đếm chỉ cần `++`.",
        "A hash creates a missing key on first use, so counting is just `++`.",
        [[`use strict;
use warnings;

my %count;
while (my $line = <>) {
    $count{lc $1}++ while $line =~ /(\\w+)/g;
}
for my $word (sort { $count{$b} <=> $count{$a} } keys %count) {
    print "$word $count{$word}\\n";
}`, "", "text"],
        [`perl count.pl article.txt | head`, "", "sh"]]]
    ]]
];
