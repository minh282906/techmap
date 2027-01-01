LESSONS["fortran"] = [
    ["Cơ bản", "Basics", [
      ["Chương trình đầu tiên", "A first program",
        "Lấy `real64` từ module có sẵn để có số thực 64 bit, compiler nào cũng hiểu.",
        "Take `real64` from the built-in module for 64-bit numbers, as below; it works on every compiler.",
        [[`program circle
  use iso_fortran_env, only: real64
  implicit none
  real(real64), parameter :: pi = 3.141592653589793_real64
  real(real64) :: r

  r = 2.5_real64
  print *, "Area:", pi * r**2
end program circle`, "", "text"],
        [`gfortran -O2 -Wall circle.f90 -o circle
./circle`, "", "sh"]]],
      ["Tính trên cả mảng", "Whole-array maths",
        "Không cần vòng lặp cho phép tính từng phần tử. Mảng bắt đầu từ 1.",
        "Element-wise maths needs no loop. Arrays start at 1.",
        [[`program arrays
  implicit none
  real :: a(5)
  integer :: i

  a = [(real(i), i = 1, 5)]
  a = a * 2.0 + 1.0
  print *, sum(a), maxval(a)
  print *, a(2:4)
end program arrays`, "", "text"]]],
      ["Gọi từ Python", "Calling it from Python",
        "Khai báo `intent` để f2py biết đâu là đầu vào, đâu là kết quả.",
        "Declare `intent` so f2py knows which values go in and which come out.",
        [[`subroutine scale(x, n, factor, y)
  implicit none
  integer, intent(in) :: n
  real(8), intent(in) :: x(n), factor
  real(8), intent(out) :: y(n)
  y = x * factor
end subroutine scale`, "", "text"],
        [`python -m numpy.f2py -c fast.f90 -m fast`, "", "sh"],
        [`import numpy as np
import fast

print(fast.scale(np.array([1.0, 2.0, 3.0]), 2.0))`, "", "python"]]]
    ]]
];
