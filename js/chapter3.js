// ============================================================
// CHƯƠNG 3: Cấu trúc điều kiện (if/switch) (6 bài)
// ============================================================

// --- Bài 3.1: if cơ bản ---
LESSONS["3.1"] = {
  title: "Bài 3.1 — if cơ bản",
  objectives: [
    "Hiểu cấu trúc if",
    "Biết cách viết điều kiện",
    "Ứng dụng if trong bài toán thực tế"
  ],
  content: `
<h1>if cơ bản</h1>

<h2>1. Cú pháp if</h2>
${code('cpp', `<span class="kw">if</span> (điều_kiện) {
    <span class="cmt">// Code chạy khi điều kiện đúng</span>
}`)}

<h2>2. Ví dụ cơ bản</h2>
${code('cpp', `<span class="kw">int</span> n;
cin &gt;&gt; n;
<span class="kw">if</span> (n &gt; 0) {
    cout &lt;&lt; <span class="str">"So duong"</span>;
}`)}

<h2>3. Điều kiện có thể dùng</h2>
<ul>
<li><code>&gt;</code>, <code>&lt;</code>, <code>==</code>, <code>!=</code>, <code>&gt;=</code>, <code>&lt;=</code> — so sánh</li>
<li><code>&amp;&amp;</code> — VÀ (both true)</li>
<li><code>||</code> — HOẶC (at least one true)</li>
<li><code>!</code> — PHỦ ĐỊNH</li>
</ul>

<div class="callout bad">
<b>Bẫy phổ biến</b>
<ul>
<li><code>=</code> là GÁN, <code>==</code> là SO SÁNH</li>
<li>Không được viết <code>if (n = 5)</code> — sẽ luôn đúng</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết if để kiểm tra số dương/âm
    
    return 0;
}`
};

// --- Bài 3.2: if-else ---
LESSONS["3.2"] = {
  title: "Bài 3.2 — if-else",
  objectives: [
    "Hiểu cấu trúc if-else",
    "Biết khi nào dùng if-else",
    "Ứng dụng if-else trong bài toán thực tế"
  ],
  content: `
<h1>if-else</h1>

<h2>1. Cú pháp if-else</h2>
${code('cpp', `<span class="kw">if</span> (điều_kiện) {
    <span class="cmt">// Code chạy khi điều kiện đúng</span>
} <span class="kw">else</span> {
    <span class="cmt">// Code chạy khi điều kiện sai</span>
}`)}

<h2>2. Ví dụ thực tế</h2>
${code('cpp', `<span class="kw">int</span> n;
cin &gt;&gt; n;
<span class="kw">if</span> (n % <span class="num">2</span> == <span class="num">0</span>) {
    cout &lt;&lt; <span class="str">"Chan"</span>;
} <span class="kw">else</span> {
    cout &lt;&lt; <span class="str">"Le"</span>;
}`)}

<h2>3. Nhúng if trong if</h2>
${code('cpp', `<span class="kw">if</span> (n &gt; 0) {
    <span class="kw">if</span> (n &lt; <span class="num">10</span>) {
        cout &lt;&lt; <span class="str">"Trong doan [1, 9]"</span>;
    }
}`)}

<div class="callout good">
<b>Lưu ý</b>
Luôn dùng ngoặc nhọn <code>{ }</code> cho thân if/else, kể cả khi chỉ có một dòng lệnh — tránh lỗi logic khi thêm code sau này.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết if-else để kiểm tra số chẵn/lẻ
    
    return 0;
}`
};

// --- Bài 3.3: if-else-if (ladder) ---
LESSONS["3.3"] = {
  title: "Bài 3.3 — if-else-if (ladder)",
  objectives: [
    "Hiểu cấu trúc if-else-if",
    "Biết khi nào dùng so với switch",
    "Ứng dụng if-else-if trong bài toán thực tế"
  ],
  content: `
<h1>if-else-if (ladder)</h1>

<h2>1. Cú pháp if-else-if</h2>
${code('cpp', `<span class="kw">if</span> (điều_kiện_1) {
    <span class="cmt">// Code 1</span>
} <span class="kw">else if</span> (điều_kiện_2) {
    <span class="cmt">// Code 2</span>
} <span class="kw">else if</span> (điều_kiện_3) {
    <span class="cmt">// Code 3</span>
} <span class="kw">else</span> {
    <span class="cmt">// Code mặc định</span>
}`)}

<h2>2. Ví dụ thực tế: Điểm học tập</h2>
${code('cpp', `<span class="kw">int</span> diem;
cin &gt;&gt; diem;
<span class="kw">if</span> (diem &gt;= <span class="num">90</span>) {
    cout &lt;&lt; <span class="str">"Xuat sac"</span>;
} <span class="kw">else if</span> (diem &gt;= <span class="num">80</span>) {
    cout &lt;&lt; <span class="str">"Gioi"</span>;
} <span class="kw">else if</span> (diem &gt;= <span class="num">70</span>) {
    cout &lt;&lt; <span class="str">"Kha"</span>;
} <span class="kw">else</span> {
    cout &lt;&lt; <span class="str">"Trung binh"</span>;
}`)}

<h2>3. So sánh với switch</h2>
<ul>
<li><strong>if-else-if</strong>: dùng khi điều kiện phức tạp (phép toán, so sánh, logic)</li>
<li><strong>switch</strong>: dùng khi so sánh giá trị cố định (int, char, enum)</li>
</ul>

<div class="callout good">
<b>Khi nào dùng if-else-if?</b>
Khi có nhiều điều kiện liên tiếp và cần kiểm tra tuần tự. Ví dụ: kiểm tra khoảng, phân loại, v.v.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết if-else-if để phân loại điểm
    
    return 0;
}`
};

// --- Bài 3.4: switch-case ---
LESSONS["3.4"] = {
  title: "Bài 3.4 — switch-case",
  objectives: [
    "Hiểu cấu trúc switch-case",
    "Biết khi nào dùng switch thay vì if-else-if",
    "Ứng dụng switch trong bài toán thực tế"
  ],
  content: `
<h1>switch-case</h1>

<h2>1. Cú pháp switch-case</h2>
${code('cpp', `<span class="kw">switch</span> (biến_số_nguyên) {
    <span class="kw">case</span> giá_trị_1:
        <span class="cmt">// Code 1</span>
        <span class="kw">break</span>;
    <span class="kw">case</span> giá_trị_2:
        <span class="cmt">// Code 2</span>
        <span class="kw">break</span>;
    <span class="kw">default</span>:
        <span class="cmt">// Code mặc định</span>
        <span class="kw">break</span>;
}`)}

<h2>2. Ví dụ thực tế: Menu</h2>
${code('cpp', `<span class="kw">int</span> chon;
cin &gt;&gt; chon;
<span class="kw">switch</span> (chon) {
    <span class="kw">case</span> <span class="num">1</span>:
        cout &lt;&lt; <span class="str">"Them"</span>;
        <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">2</span>:
        cout &lt;&lt; <span class="str">"Sua"</span>;
        <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">3</span>:
        cout &lt;&lt; <span class="str">"Xoa"</span>;
        <span class="kw">break</span>;
    <span class="kw">default</span>:
        cout &lt;&lt; <span class="str">"Lanh"</span>;
        <span class="kw">break</span>;
}`)}

<h2>3. fall-through (không dùng break)</h2>
<p>Nếu không dùng <code>break</code>, code sẽ "trượt" sang case tiếp theo:</p>
${code('cpp', `<span class="kw">switch</span> (n) {
    <span class="kw">case</span> <span class="num">5</span>:
        cout &lt;&lt; <span class="str">"A"</span>;
    <span class="kw">case</span> <span class="num">6</span>:
        cout &lt;&lt; <span class="str">"B"</span>;
    <span class="kw">case</span> <span class="num">7</span>:
        cout &lt;&lt; <span class="str">"C"</span>;
        <span class="kw">break</span>;
}`)}

<div class="callout bad">
<b>Lưu ý quan trọng</b>
<ul>
<li>Biến trong switch chỉ được là kiểu số nguyên (int, char, enum)</li>
<li>Không dùng với float, double, string</li>
<li>Luôn dùng <code>break</code> ở cuối mỗi case để tránh fall-through không mong muốn</li>
</ul>
</div>

<div class="callout good">
<b>Khi nào dùng switch?</b>
Khi so sánh giá trị cố định và có nhiều case. Nếu chỉ có 2-3 case, if-else đơn giản hơn.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết switch để xử lý menu
    
    return 0;
}`
};

// --- Bài 3.5: Toán tử 3 ngôi ---
LESSONS["3.5"] = {
  title: "Bài 3.5 — Toán tử 3 ngôi (ternary)",
  objectives: [
    "Hiểu toán tử 3 ngôi",
    "Biết khi nào dùng so với if-else",
    "Ứng dụng toán tử 3 ngôi trong bài toán thực tế"
  ],
  content: `
<h1>Toán tử 3 ngôi (ternary)</h1>

<h2>1. Cú pháp</h2>
${code('cpp', `điều_kiện ? giá_trị_nếu_đúng : giá_trị_nếu_sai;`)}

<h2>2. Ví dụ cơ bản</h2>
${code('cpp', `<span class="kw">int</span> a = <span class="num">5</span>, b = <span class="num">10</span>;
<span class="kw">int</span> max = (a &gt; b) ? a : b;   <span class="cmt">// max = 10</span>
<span class="kw">int</span> min = (a &lt; b) ? a : b;   <span class="cmt">// min = 5</span>`)}

<h2>3. Kết hợp với if-else</h2>
${code('cpp', `<span class="kw">int</span> x = <span class="num">7</span>;
<span class="kw">if</span> (x &gt; <span class="num">5</span>) {
    cout &lt;&lt; (x % <span class="num">2</span> == <span class="num">0</span> ? <span class="str">"chan"</span> : <span class="str">"le"</span>);
}`)}

<h2>4. Ứng dụng thực tế</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">abs</span>(<span class="kw">int</span> x) {
    <span class="kw">return</span> x &gt;= <span class="num">0</span> ? x : -x;
}`)}

<div class="callout good">
<b>Khi nào dùng toán tử 3 ngôi?</b>
Khi cần gán giá trị dựa trên điều kiện đơn giản. Nếu điều kiện phức tạp, nên dùng if-else cho dễ đọc hơn.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Dùng toán tử 3 ngôi để tìm số lớn nhất trong 3 số
    
    return 0;
}`
};

// --- Bài 3.6: Tổng kết chương 3 ---
LESSONS["3.6"] = {
  title: "Bài 3.6 — Tổng kết chương 3",
  objectives: [
    "Ôn tập chương 3",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 3</h1>

<h2>Bảng so sánh các cấu trúc điều kiện</h2>
<table>
<tr><th>Cấu trúc</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>if</td><td><code>if (đk) { ... }</code></td><td>1 điều kiện</td></tr>
<tr><td>if-else</td><td><code>if (đk) { ... } else { ... }</code></td><td>2 nhánh</td></tr>
<tr><td>if-else-if</td><td><code>if (đk1) { ... } else if (đk2) { ... }</code></td><td>Nhiều điều kiện phức tạp</td></tr>
<tr><td>switch</td><td><code>switch (x) { case 1: ... case 2: ... }</code></td><td>Nhiều giá trị cố định</td></tr>
<tr><td>Ternary</td><td><code>đk ? a : b</code></td><td>Gán giá trị đơn giản</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<p>Viết chương trình:</p>
<ol>
<li>Nhập số nguyên n</li>
<li> Kiểm tra n có chia hết cho 3 không (if)</li>
<li>Kiểm tra n có nằm trong khoảng [10, 20] không (if-else)</li>
<li>Phân loại n: nhỏ hơn 0, bằng 0, lớn hơn 0 (if-else-if)</li>
<li>Dùng switch để xử lý n = 1, 2, 3 (case 1: cộng, case 2: trừ, case 3: nhân)</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 3. Sang chương 4, chúng ta sẽ học về <strong>vòng lặp (for, while, do-while)</strong>.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết chương trình kiểm tra và xử lý số nguyên
    
    return 0;
}`
};
