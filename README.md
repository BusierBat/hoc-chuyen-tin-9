# AlgoPath — Luyện thi Tin học (C++)

Nền tảng web tự học + luyện đề thi chuyên Tin học: 17 chương, 99 bài lý thuyết
kèm bài tập tự luyện với IDE tích hợp (chạy, chấm điểm, theo dõi tiến độ).

## Tính năng

- **Lộ trình 17 chương** (đề cương chuyên tin học 9): mỗi bài có lý thuyết,
  code mẫu giải thích từng dòng và bài tập tự luyện.
- **IDE tích hợp** cho từng bài tập:
  - Tab **Code**: trình soạn thảo có gutter số dòng, auto-indent, tự đóng ngoặc.
  - Tab **Terminal**: nhập input tự do (không hard-code) + xem output của Run/Submit.
- **Nhiều ngôn ngữ**: C++ (g++ -O2 -std=c++17), Python, Java, Scratch
  (nộp file `.sb3` chấm theo rubric khối lệnh).
- **Chấm tự động**: Run để thử với input của bạn, Submit & Chấm để chạy bộ test
  chính thức. Đạt **≥ 6/10** mới qua được bài mới.
- **Tiến độ**: XP, streak, điểm bài tập — lưu localStorage (`cpp_progress`).

## Chạy

Mở `index.html` bằng trình duyệt (hoặc chạy `python -m http.server` rồi vào
`http://localhost:8000`). Không cần build, không có backend.

## Cấu trúc

```
index.html        Entry + CSS
js/icons.js       Bộ icon SVG
js/data.js        CHƯƠNG (CHAPTERS) + EXERCISES (99 bài, key "1.1"–"17.5")
js/lessons.js     Nội dung lý thuyết 99 bài
js/state.js       STATE + Progress (localStorage)
js/langs.js       Đa ngôn ngữ: C++ / Python / Java / Scratch, runner (Judge0/Wandbox/Godbolt)
js/views.js       Router + các view (home, lesson, bài tập, terminal)
js/ide.js         Editor nâng cấp + tab Code/Terminal
js/judge.js       Run / Submit / chấm điểm
js/sb3.js         Chấm file Scratch .sb3
js/main.js        Utilities, events, boot
```
