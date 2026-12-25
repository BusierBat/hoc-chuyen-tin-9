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
      { input: '', expected: '54' },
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
      { input: '', expected: '2418' },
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
      { input: '', expected: '15' },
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
      { input: '', expected: '30' },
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
      { input: '', expected: '3' },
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
      { input: '', expected: '30' },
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
      { input: '', expected: '15' },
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
      { input: '', expected: '2' },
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
