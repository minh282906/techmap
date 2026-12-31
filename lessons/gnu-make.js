LESSONS["gnu-make"] = [
    ["Dùng GNU Make", "Using GNU Make", [
      ["Đích, nguồn, lệnh", "Target, source, command",
        "Dòng đầu nói `greeting.txt` làm từ `name.txt`. Dòng lệnh bắt buộc thụt vào bằng phím Tab. Chạy lần hai thì make thấy không có gì đổi nên không làm lại.",
        "The first line says `greeting.txt` is made from `name.txt`. Command lines must start with a Tab. On the second run nothing has changed, so make does nothing.",
        [["greeting.txt: name.txt\n\techo Hello > greeting.txt\n\tcat name.txt >> greeting.txt", "$ make\necho Hello > greeting.txt\ncat name.txt >> greeting.txt\n$ make\nmake: 'greeting.txt' is up to date."]]],
      ["Gom lệnh của dự án", "Collecting project commands",
        "`.PHONY` nói đây là tên việc chứ không phải tên file, để lỡ có thư mục tên `test` thì lệnh vẫn chạy. Người mới vào dự án chỉ cần nhớ `make test`.",
        "`.PHONY` says these are task names, not files, so the command still runs if a folder called `test` exists. Newcomers only need to remember `make test`.",
        [[".PHONY: run test clean\n\nrun:\n\tpython app.py\n\ntest:\n\tpython -m pytest -q\n\nclean:\n\trm -rf build", ""]]],
      ["Build chương trình C", "Building a C program",
        "`%.o: %.c` là quy tắc chung cho mọi file `.c`. `$@` là đích, `$<` là nguồn đầu tiên, `$^` là mọi nguồn. `-MMD -MP` ghi lại file header để sửa header thì build lại đúng chỗ.",
        "`%.o: %.c` is one rule for every `.c` file. `$@` is the target, `$<` the first source and `$^` all sources. `-MMD -MP` records headers, so editing one rebuilds the right files.",
        [["CC = gcc\nCFLAGS = -Wall -Wextra -O2 -MMD -MP\nOBJ = main.o cart.o\n\nshop: $(OBJ)\n\t$(CC) -o $@ $^\n\n%.o: %.c\n\t$(CC) $(CFLAGS) -c $< -o $@\n\n-include $(OBJ:.o=.d)", ""]]],
      ["Chạy và xem trước", "Running and previewing",
        "`-n` in lệnh ra mà không chạy, tiện khi đọc Makefile lạ. `-j` chạy song song, `-B` build lại tất cả.",
        "`-n` prints commands without running them, useful for an unfamiliar Makefile. `-j` runs in parallel and `-B` rebuilds everything.",
        [["make -n shop\nmake -j4 shop\nmake -B shop", "", "sh"]]]
    ]]
];
