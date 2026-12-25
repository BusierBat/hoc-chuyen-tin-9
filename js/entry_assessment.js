// ============================================================
// ENTRY ASSESSMENT — bài đánh giá đầu vào khi chọn chương khởi đầu
// Câu hỏi thiên về toán học & tư duy giải quyết vấn đề, phù hợp kiến thức các chương trước.
// Không trùng câu hỏi giữa các chương.
// ============================================================

const ENTRY_ASSESSMENTS = {};

// Chương 3: cần hiểu số nguyên, chia hết (chương 1-2)
ENTRY_ASSESSMENTS[3] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 3",
  desc: "Kiểm tra kiến thức về số nguyên, phép chia cần thiết để học cấu trúc điều kiện.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap3",
    text: "Cho số nguyên dương n (n ≤ 1000). Hãy tìm số lớn nhất không quá n chia hết cho cả 6 và 9. Nếu không tồn tại số nào, kết quả là 0. Nếu n = 60, kết quả là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int n = 60; return 0; }",
      python: "n = 60\n",
      java: "public class Main { public static void main(String[] args) { int n = 60; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '54' }
    ],
    points: 10,
    hint: {
      cpp: 'Số chia hết cho cả 6 và 9 là số chia hết cho 18. Tìm bội lớn nhất của 18 không quá 60.',
      python: 'Số chia hết cho cả 6 và 9 là số chia hết cho 18. Tìm bội lớn nhất của 18 không quá 60.',
      java: 'Số chia hết cho cả 6 và 9 là số chia hết cho 18. Tìm bội lớn nhất của 18 không quá 60.'
    },
    rubric: [ { desc: "Code đúng kết quả 54", weight: 100 } ]
  }
};

// Chương 5: cần hiểu vòng lặp (chương 1-4)
ENTRY_ASSESSMENTS[5] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 5",
  desc: "Kiểm tra kiến thức về vòng lặp và xử lý dãy số cần thiết để học mảng.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap5",
    text: "Cho dãy số từ 1 đến 100. Tính tổng tất cả các số trong dãy chia hết cho 3 hoặc chia hết cho 5 (không tính hai lần số chia hết cho cả hai). Kết quả là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int sum = 0; return 0; }",
      python: "sum = 0\n",
      java: "public class Main { public static void main(String[] args) { int sum = 0; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '2418' }
    ],
    points: 10,
    hint: {
      cpp: 'Dùng vòng lặp for từ 1 đến 100, kiểm tra i % 3 == 0 || i % 5 == 0, cộng vào sum.',
      python: 'Dùng vòng lặp for từ 1 đến 100, kiểm tra i % 3 == 0 or i % 5 == 0, cộng vào sum.',
      java: 'Dùng vòng lặp for từ 1 đến 100, kiểm tra i % 3 == 0 || i % 5 == 0, cộng vào sum.'
    },
    rubric: [ { desc: "Code đúng kết quả 2418", weight: 100 } ]
  }
};

// Chương 7: cần hiểu hàm (chương 1-6)
ENTRY_ASSESSMENTS[7] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 7",
  desc: "Kiểm tra kiến thức về định nghĩa và gọi hàm cần thiết để học chương Hàm.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap7",
    text: "Viết hàm tính tổng các chữ số của một số nguyên dương n. Nếu n = 12345, kết quả trả về là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint sumDigits(int n) { return 0; }\nint main() { return 0; }",
      python: "def sum_digits(n):\n    pass\n",
      java: "public class Main { static int sumDigits(int n) { return 0; } public static void main(String[] args) {} }",
      scratch: null
    },
    tests: [
      { input: '', expected: '15' }
    ],
    points: 10,
    hint: {
      cpp: 'Dùng vòng lặp while, lấy n % 10 là chữ số cuối, cộng vào tổng, rồi n /= 10.',
      python: 'Dùng vòng lặp while, lấy n % 10 là chữ số cuối, cộng vào tổng, rồi n //= 10.',
      java: 'Dùng vòng lặp while, lấy n % 10 là chữ số cuối, cộng vào tổng, rồi n /= 10.'
    },
    rubric: [ { desc: "Code đúng kết quả 15", weight: 100 } ]
  }
};

// Chương 8: cần hiểu hàm, mảng (chương 1-7)
ENTRY_ASSESSMENTS[8] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 8",
  desc: "Kiểm tra kiến thức về hàm và mảng một chiều cần thiết để học con trỏ và tham chiếu.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap8",
    text: "Cho mảng a có 5 phần tử: [10, 20, 30, 40, 50]. Tính trung bình cộng các phần tử trong mảng. Kết quả là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[5] = {10, 20, 30, 40, 50}; return 0; }",
      python: "a = [10, 20, 30, 40, 50]\n",
      java: "public class Main { public static void main(String[] args) { int[] a = {10, 20, 30, 40, 50}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '30' }
    ],
    points: 10,
    hint: {
      cpp: 'Dùng vòng lặp for để tính tổng các phần tử, rồi chia cho 5.',
      python: 'Dùng vòng lặp for để tính tổng các phần tử, rồi chia cho 5.',
      java: 'Dùng vòng lặp for để tính tổng các phần tử, rồi chia cho 5.'
    },
    rubric: [ { desc: "Code đúng kết quả 30", weight: 100 } ]
  }
};

// Chương 10: cần hiểu mảng (chương 1-9)
ENTRY_ASSESSMENTS[10] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 10",
  desc: "Kiểm tra kiến thức về mảng và tìm kiếm tuyến tính cần thiết để học STL vector, stack, queue.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap10",
    text: "Cho mảng a có 6 phần tử: [3, 7, 2, 9, 5, 1]. Tìm vị trí (index, bắt đầu từ 0) của phần tử đầu tiên có giá trị 9. Nếu không tìm thấy trả về -1. Kết quả là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[6] = {3, 7, 2, 9, 5, 1}; return 0; }",
      python: "a = [3, 7, 2, 9, 5, 1]\n",
      java: "public class Main { public static void main(String[] args) { int[] a = {3, 7, 2, 9, 5, 1}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '3' }
    ],
    points: 10,
    hint: {
      cpp: 'Dùng vòng lặp for duyệt mảng, khi tìm thấy a[i] == 9 thì in i và thoát.',
      python: 'Dùng vòng lặp for duyệt mảng, khi tìm thấy a[i] == 9 thì in i và thoát.',
      java: 'Dùng vòng lặp for duyệt mảng, khi tìm thấy a[i] == 9 thì in i và thoát.'
    },
    rubric: [ { desc: "Code đúng kết quả 3", weight: 100 } ]
  }
};

// Chương 12: cần hiểu mảng, sắp xếp (chương 1-11)
ENTRY_ASSESSMENTS[12] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 12",
  desc: "Kiểm tra kiến thức về mảng và sắp xếp cần thiết để học thuật toán sắp xếp và tìm kiếm.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap12",
    text: "Cho mảng a có 5 phần tử: [40, 10, 30, 20, 50]. Sắp xếp mảng tăng dần. Phần tử ở vị trí index 2 (bắt đầu từ 0) sau khi sắp xếp là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[5] = {40, 10, 30, 20, 50}; return 0; }",
      python: "a = [40, 10, 30, 20, 50]\n",
      java: "public class Main { public static void main(String[] args) { int[] a = {40, 10, 30, 20, 50}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '30' }
    ],
    points: 10,
    hint: {
      cpp: 'Sắp xếp mảng tăng dần, sau đó in a[2].',
      python: 'Sắp xếp mảng tăng dần, sau đó in a[2].',
      java: 'Sắp xếp mảng tăng dần, sau đó in a[2].'
    },
    rubric: [ { desc: "Code đúng kết quả 30", weight: 100 } ]
  }
};

// Chương 14: cần hiểu mảng 2 chiều (chương 1-13)
ENTRY_ASSESSMENTS[14] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 14",
  desc: "Kiểm tra kiến thức về mảng hai chiều cần thiết để học quy hoạch động.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap14",
    text: "Cho ma trận 3x3: [[1,2,3],[4,5,6],[7,8,9]]. Tính tổng đường chéo chính (các phần tử a[i][i]). Kết quả là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}}; return 0; }",
      python: "a = [[1,2,3],[4,5,6],[7,8,9]]\n",
      java: "public class Main { public static void main(String[] args) { int[][] a = {{1,2,3},{4,5,6},{7,8,9}}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '15' }
    ],
    points: 10,
    hint: {
      cpp: 'Dùng vòng lặp for, cộng a[i][i] với i chạy từ 0 đến 2.',
      python: 'Dùng vòng lặp for, cộng a[i][i] với i chạy từ 0 đến 2.',
      java: 'Dùng vòng lặp for, cộng a[i][i] với i chạy từ 0 đến 2.'
    },
    rubric: [ { desc: "Code đúng kết quả 15", weight: 100 } ]
  }
};

// Chương 16: cần hiểu mảng (chương 1-15)
ENTRY_ASSESSMENTS[16] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 16",
  desc: "Kiểm tra kiến thức về mảng và duyệt phần tử cần thiết để học đồ thị.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap16",
    text: "Cho mảng a có 5 phần tử: [5, 3, 8, 1, 9]. Đếm có bao nhiêu phần tử lớn hơn 5. Kết quả là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[5] = {5, 3, 8, 1, 9}; return 0; }",
      python: "a = [5, 3, 8, 1, 9]\n",
      java: "public class Main { public static void main(String[] args) { int[] a = {5, 3, 8, 1, 9}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '2' }
    ],
    points: 10,
    hint: {
      cpp: 'Dùng vòng lặp for, đếm số phần tử a[i] > 5.',
      python: 'Dùng vòng lặp for, đếm số phần tử a[i] > 5.',
      java: 'Dùng vòng lặp for, đếm số phần tử a[i] > 5.'
    },
    rubric: [ { desc: "Code đúng kết quả 2", weight: 100 } ]
  }
};



// Chương 2: cần hiểu cú pháp chương trình C++ cơ bản (chương 1)
ENTRY_ASSESSMENTS[2] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 2",
  desc: "Kiểm tra kiến thức về kiểu dữ liệu và phép chia số nguyên cần thiết để học Biến & Toán tử.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap2",
    text: "Trong C++, với int a = 7, int b = 2, kết quả của biểu thức a / b là bao nhiêu? (Lưu ý: đây là phép chia số nguyên, kết quả được làm tròn xuống.)",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a = 7, b = 2; return 0; }",
      python: "a = 7\nb = 2\n",
      java: "public class Main { public static void main(String[] args) { int a = 7, b = 2; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '3' }
    ],
    points: 10,
    hint: {
      cpp: 'Phép chia số nguyên C++ chỉ lấy phần nguyên: 7 / 2 = 3 (bỏ phần thập phân).',
      python: 'Lưu ý: Python // mới là chia lấy phần nguyên (7 // 2 = 3). Dấu / trong Python cho 3.5.',
      java: 'Phép chia số nguyên Java chỉ lấy phần nguyên: 7 / 2 = 3.'
    },
    rubric: [ { desc: "Đúng kết quả 3", weight: 100 } ]
  }
};

// Chương 4: cần hiểu biến & điều kiện (chương 1-3)
ENTRY_ASSESSMENTS[4] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 4",
  desc: "Kiểm tra tư duy truy vết tuần tự, nền tảng để học vòng lặp.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap4",
    text: "Hộp số x có giá trị ban đầu là 1. Bạn lặp lại đúng 5 lần: x = x * 2. Sau khi kết thúc, giá trị của x là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int x = 1; return 0; }",
      python: "x = 1\n",
      java: "public class Main { public static void main(String[] args) { int x = 1; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '32' }
    ],
    points: 10,
    hint: {
      cpp: 'Truy vết: 1 → 2 → 4 → 8 → 16 → 32. Mỗi lần lặp x nhân đôi.',
      python: 'Truy vết: 1 → 2 → 4 → 8 → 16 → 32.',
      java: 'Truy vết: 1 → 2 → 4 → 8 → 16 → 32.'
    },
    rubric: [ { desc: "Đúng kết quả 32", weight: 100 } ]
  }
};

// Chương 6: cần hiểu vòng lặp & xử lý tuần tự (chương 1-5)
ENTRY_ASSESSMENTS[6] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 6",
  desc: "Kiểm tra tư duy đếm và duyệt phần tử, nền tảng để học xâu ký tự.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap6",
    text: "Xét xâu 'PentiumStudio'. Có bao nhiêu chữ cái in hoa trong xâu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main(){ string s = \"PentiumStudio\"; return 0; }",
      python: "s = \"PentiumStudio\"\n",
      java: "public class Main { public static void main(String[] args) { String s = \"PentiumStudio\"; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '2' }
    ],
    points: 10,
    hint: {
      cpp: 'Duyệt từng ký tự, kiểm tra toupper(c) == c. P và S là hai chữ in hoa.',
      python: 'Duyệt chuỗi, kiểm tra c.isupper(). P và S là hai chữ in hoa.',
      java: 'Duyệt chuỗi, kiểm tra Character.isUpperCase(c). P và S là hai chữ in hoa.'
    },
    rubric: [ { desc: "Đúng kết quả 2", weight: 100 } ]
  }
};

// Chương 9: cần hiểu mảng & duyệt phần tử (chương 1-8)
ENTRY_ASSESSMENTS[9] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 9",
  desc: "Kiểm tra kỹ năng tìm min/max trên mảng, nền tảng để học Struct & Pair.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap9",
    text: "Cho mảng 4 phần tử: [8, 3, 1, 4]. Chênh lệch giữa phần tử lớn nhất và phần tử nhỏ nhất trong mảng là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[4] = {8, 3, 1, 4}; return 0; }",
      python: "a = [8, 3, 1, 4]\n",
      java: "public class Main { public static void main(String[] args) { int[] a = {8, 3, 1, 4}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '7' }
    ],
    points: 10,
    hint: {
      cpp: 'max = 8, min = 1 → 8 - 1 = 7.',
      python: 'max(a) - min(a) = 8 - 1 = 7.',
      java: 'Tìm max và min rồi trừ: 8 - 1 = 7.'
    },
    rubric: [ { desc: "Đúng kết quả 7", weight: 100 } ]
  }
};

// Chương 11: cần hiểu vector, queue (chương 1-10)
ENTRY_ASSESSMENTS[11] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 11",
  desc: "Kiểm tra tư duy khử trùng lặp (set/map), nền tảng để học STL set, map.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap11",
    text: "Cho dãy [5, 3, 5, 1, 3, 5, 1]. Có bao nhiêu giá trị KHÁC NHAU xuất hiện trong dãy?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a[7] = {5, 3, 5, 1, 3, 5, 1}; return 0; }",
      python: "a = [5, 3, 5, 1, 3, 5, 1]\n",
      java: "public class Main { public static void main(String[] args) { int[] a = {5, 3, 5, 1, 3, 5, 1}; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '3' }
    ],
    points: 10,
    hint: {
      cpp: 'Các giá trị khác nhau: 5, 3, 1 → đúng 3 giá trị.',
      python: 'len(set(a)) = 3.',
      java: 'Các giá trị khác nhau: 5, 3, 1 → đúng 3 giá trị.'
    },
    rubric: [ { desc: "Đúng kết quả 3", weight: 100 } ]
  }
};

// Chương 13: cần hiểu duyệt, lặp, chia nhỏ vấn đề (chương 1-12)
ENTRY_ASSESSMENTS[13] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 13",
  desc: "Kiểm tra tư duy tích lũy tuần tự (nền móng của đệ quy), cần thiết để học Đệ quy & Quay lui.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap13",
    text: "Giai thừa 6! = 1 × 2 × 3 × 4 × 5 × 6. Giá trị của 6! là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int res = 1; return 0; }",
      python: "res = 1\n",
      java: "public class Main { public static void main(String[] args) { int res = 1; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '720' }
    ],
    points: 10,
    hint: {
      cpp: 'Tích lũy trong vòng lặp: 1 → 2 → 6 → 24 → 120 → 720.',
      python: 'Tích lũy trong vòng lặp: 1 → 2 → 6 → 24 → 120 → 720.',
      java: 'Tích lũy trong vòng lặp: 1 → 2 → 6 → 24 → 120 → 720.'
    },
    rubric: [ { desc: "Đúng kết quả 720", weight: 100 } ]
  }
};

// Chương 15: cần hiểu DP cơ bản, mảng (chương 1-14)
ENTRY_ASSESSMENTS[15] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 15",
  desc: "Kiểm tra tư duy truy vết công thức đệ hồi, nền tảng để học Quy hoạch động nâng cao.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap15",
    text: "Dãy Fibonacci: F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2) với n ≥ 3. Giá trị của F(10) là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a = 1, b = 1; return 0; }",
      python: "a, b = 1, 1\n",
      java: "public class Main { public static void main(String[] args) { int a = 1, b = 1; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '55' }
    ],
    points: 10,
    hint: {
      cpp: 'Truy vết: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 → F(10) = 55.',
      python: 'Truy vết: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 → F(10) = 55.',
      java: 'Truy vết: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 → F(10) = 55.'
    },
    rubric: [ { desc: "Đúng kết quả 55", weight: 100 } ]
  }
};

// Chương 17: cần hiểu tổng hợp kiến thức (chương 1-16)
ENTRY_ASSESSMENTS[17] = {
  title: "Đánh giá kiến thức nền tảng để bắt đầu Chương 17",
  desc: "Kiểm tra tư duy hình học cơ bản (định lý Py-ta-go), nền tảng để học Hình học tính toán.",
  timeLimit: null,
  lang: null,
  question: {
    id: "q_chap17",
    text: "Cho hình chữ nhật có chiều rộng a = 3 và chiều cao b = 4. Độ dài đường chéo của hình chữ nhật là bao nhiêu?",
    type: "code",
    starterCode: {
      cpp: "#include <iostream>\nusing namespace std;\nint main(){ int a = 3, b = 4; return 0; }",
      python: "a, b = 3, 4\n",
      java: "public class Main { public static void main(String[] args) { int a = 3, b = 4; } }",
      scratch: null
    },
    tests: [
      { input: '', expected: '5' }
    ],
    points: 10,
    hint: {
      cpp: 'Định lý Py-ta-go: c = sqrt(a*a + b*b) = sqrt(9 + 16) = 5.',
      python: 'Định lý Py-ta-go: c = (a**2 + b**2)**0.5 = 5.',
      java: 'Định lý Py-ta-go: c = Math.sqrt(a*a + b*b) = 5.'
    },
    rubric: [ { desc: "Đúng kết quả 5", weight: 100 } ]
  }
};
