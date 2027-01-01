LESSONS["cobol"] = [
    ["Cơ bản", "Basics", [
      ["Chương trình đầu tiên", "A first program",
        "`-free` cho phép viết không cần canh cột như thời thẻ đục lỗ.",
        "`-free` lets you ignore the column rules left over from punched cards.",
        [[`IDENTIFICATION DIVISION.
PROGRAM-ID. HELLO.
PROCEDURE DIVISION.
    DISPLAY "Hello from COBOL".
    STOP RUN.`, "", "text"],
        [`cobc -x -free hello.cob
./hello`, "", "sh"]]],
      ["Tính tiền chính xác", "Exact money maths",
        "`PIC 9(7)V99` là 7 chữ số và 2 số lẻ, chữ `V` là vị trí dấu phẩy ngầm. Trường để in dùng dấu thật.",
        "`PIC 9(7)V99` means 7 digits plus 2 decimals, with `V` marking an implied decimal point. The print field uses real punctuation.",
        [[`IDENTIFICATION DIVISION.
PROGRAM-ID. INTEREST.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 BALANCE   PIC 9(7)V99 VALUE 1500.75.
01 RATE      PIC V999    VALUE .045.
01 INTEREST  PIC 9(7)V99.
01 SHOWN     PIC Z,ZZZ,ZZ9.99.
PROCEDURE DIVISION.
    COMPUTE INTEREST ROUNDED = BALANCE * RATE.
    MOVE INTEREST TO SHOWN.
    DISPLAY "Interest: " SHOWN.
    STOP RUN.`, "", "text"]]],
      ["Vòng lặp và điều kiện", "Loops and conditions",
        "`PERFORM VARYING` là vòng lặp đếm, khối lệnh đóng bằng `END-`.",
        "`PERFORM VARYING` is a counting loop, and blocks close with `END-`.",
        [[`IDENTIFICATION DIVISION.
PROGRAM-ID. COUNTER.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 I PIC 99.
PROCEDURE DIVISION.
    PERFORM VARYING I FROM 1 BY 1 UNTIL I > 10
        IF FUNCTION MOD(I, 2) = 0
            DISPLAY I " is even"
        END-IF
    END-PERFORM.
    STOP RUN.`, "", "text"]]]
    ]]
];
