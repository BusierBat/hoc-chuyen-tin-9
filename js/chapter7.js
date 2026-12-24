// ============================================================
// CHƯƠNG 7: Hàm (function) (6 bài)
// ============================================================

// --- Bài 7.1: Hàm cơ bản ---
LESSONS["7.1"] = {
  title: "Bài 7.1 — Hàm cơ bản",
  objectives: [
    "Hiểu cú pháp khai báo hàm",
    "Biết cách gọi hàm và truyền tham số",
    "Hiểu giá trị trả về của hàm"
  ],
  content: `
<h1>Hàm cơ bản</h1>

<h2>1. Cú pháp khai báo hàm</h2>
${code('cpp', `<span class="kw">kiểu_trả_về</span> <span class="fn">tên_hàm</span>(<span class="kw">list</span>_<span class="kw">tham_số</span>) {
    <span class="cmt">// thân hàm</span>
    <span class="kw">return</span> giá_trị;
}`)}

<h2>2. Ví dụ cơ bản</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">cong</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    <span class="kw">return</span> a + b;
}

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> x = cong(<span class="num">3</span>, <span class="num">5</span>);  <span class="cmt">// x = 8</span>
    cout &lt;&lt; x;
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>3. Hàm không có giá trị trả về</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">in_ra</span>(<span class="kw">int</span> x) {
    cout &lt;&lt; x &lt;&lt; <span class="str">"\n"</span>;
}

<span class="kw">void</span> <span class="fn">main</span>() {
    in_ra(<span class="num">42</span>);
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Dùng <code>void</code> khi hàm không trả về giá trị</li>
<li>Đặt khai báo hàm TRƯỚC <code>main()</code> hoặc dùng prototype</li>
<li>Tham số nên có tên dễ hiểu</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int cong(int a, int b) {
    return a + b;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết hàm tính tích và gọi

    return 0;
}`
};

// --- Bài 7.2: Tham số (truyền giá trị & tham chiếu) ---
LESSONS["7.2"] = {
  title: "Bài 7.2 — Tham số (truyền giá trị &amp; tham chiếu)",
  objectives: [
    "Hiểu sự khác nhau giữa pass by value và pass by reference",
    "Biết khi nào dùng tham chiếu",
    "Ứng dụng trong bài toán thực tế"
  ],
  content: `
<h1>Tham số: giá trị &amp; tham chiếu</h1>

<h2>1. Pass by value (mặc định)</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">doi_tham_số</span>(<span class="kw">int</span> x) {  <span class="cmt">// x là bản copy</span>
    x = x * <span class="num">2</span>;  <span class="cmt">// Chỉ đổi bản copy, không ảnh hưởng bên ngoài</span>
}

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> a = <span class="num">5</span>;
    doi_tham_số(a);
    cout &lt;&lt; a;  <span class="cmt">// 5 (không đổi)</span>
}`)}

<h2>2. Pass by reference (tham chiếu)</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">doi_tham_chiếu</span>(<span class="kw">int</span>&amp; x) {  <span class="cmt">// x là reference</span>
    x = x * <span class="num">2</span>;  <span class="cmt">// Đổi trực tiếp biến gốc</span>
}

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> a = <span class="num">5</span>;
    doi_tham_chiếu(a);
    cout &lt;&lt; a;  <span class="cmt">// 10 (đã đổi)</span>
}`)}

<h2>3. So sánh</h2>
<table>
<tr><th>Pass by value</th><th>Pass by reference</th></tr>
<tr><td><code>void f(int x)</code></td><td><code>void f(int&amp; x)</code></td></tr>
<tr><td>Bản copy, không ảnh hưởng gốc</td><td>Reference, đổi trực tiếp gốc</td></tr>
<tr><td>An toàn nhưng tốn bộ nhớ (với struct/lớn)</td><td>Nhanh, không copy</td></tr>
</table>

<div class="callout good">
<b>Khi nào dùng tham chiếu?</b>
<ul>
<li>Đổi giá trị trong hàm (cần sửa biến gốc)</li>
<li>Truyền struct/vector lớn (tránh copy tốn kém)</li>
<li>Dùng <code>const T&amp;</code> khi chỉ đọc, không sửa (an toàn + nhanh)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

void doi_trao(int&amp; a, int&amp; b) {
    int tmp = a;
    a = b;
    b = tmp;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết hàm tính max bằng tham chiếu

    return 0;
}`
};

// --- Bài 7.3: Đệ quy (dẫn nhập) ---
LESSONS["7.3"] = {
  title: "Bài 7.3 — Đệ quy (dẫn nhập)",
  objectives: [
    "Hiểu đệ quy là gì",
    "Biết cách viết hàm đệ quy với base case",
    "Ứng dụng đệ quy trong bài toán thực tế"
  ],
  content: `
<h1>Đệ quy (dẫn nhập)</h1>

<h2>1. Đệ quy là gì?</h2>
<p><strong>Đệ quy</strong> là hàm gọi chính nó để giải bài toán nhỏ hơn, rồi kết hợp kết quả.</p>

<h2>2. Ví dụ: Tính giai thừa</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">giai_thua</span>(<span class="kw">int</span> n) {
    <span class="kw">if</span> (n &lt;= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;  <span class="cmt">// Base case</span>
    <span class="kw">return</span> n * giai_thua(n - <span class="num">1</span>);  <span class="cmt">// Recursive case</span>
}

<span class="cmt">// giai_thua(5) = 5 * 4 * 3 * 2 * 1 = 120</span>`)}

<h2>3. Ví dụ: Tổng 1..n</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">tong</span>(<span class="kw">int</span> n) {
    <span class="kw">if</span> (n == <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;  <span class="cmt">// Base case</span>
    <span class="kw">return</span> n + tong(n - <span class="num">1</span>);  <span class="cmt">// Recursive case</span>
}`)}

<div class="callout bad">
<b>Nguyên tắc đệ quy</b>
<ul>
<li>BẮT BUỘC có <strong>base case</strong> (điều kiện dừng)</li>
<li>Mỗi lần gọi đệ quy phải tiến gần hơn tới base case</li>
<li>Không có base case → stack overflow (vô hạn)</li>
</ul>
</div>

<div class="callout good">
<b>Độ phức tạp</b>
<ul>
<li>Đệ quy tuyến tính: O(n) thời gian, O(n) stack</li>
<li>Đệ quy phân rã (nhiều nhánh): có thể O(2^n) — cần memo (sẽ học ở DP)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int fib(int n) {
    if (n <= 1) return n;
    return fib(n-1) + fib(n-2);
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << fib(10); // 55

    return 0;
}`
};

// --- Bài 7.4: Overloading ---
LESSONS["7.4"] = {
  title: "Bài 7.4 — Overloading",
  objectives: [
    "Hiểu hàm overloading là gì",
    "Biết cách khai báo nhiều hàm cùng tên",
    "Ứng dụng overloading trong code"
  ],
  content: `
<h1>Overloading</h1>

<h2>1. Overloading là gì?</h2>
<p>Viết nhiều hàm cùng tên nhưng <strong>khác số lượng/kiểu tham số</strong>. Compiler chọn đúng hàm dựa trên tham số truyền vào.</p>

<h2>2. Ví dụ</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">tong</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    <span class="kw">return</span> a + b;
}

<span class="kw">int</span> <span class="fn">tong</span>(<span class="kw">int</span> a, <span class="kw">int</span> b, <span class="kw">int</span> c) {
    <span class="kw">return</span> a + b + c;
}

<span class="kw">double</span> <span class="fn">tong</span>(<span class="kw">double</span> a, <span class="kw">double</span> b) {
    <span class="kw">return</span> a + b;
}

<span class="kw">int</span> <span class="fn">main</span>() {
    cout &lt;&lt; tong(<span class="num">1</span>, <span class="num">2</span>);        <span class="cmt">// gọi hàm 2 tham số int</span>
    cout &lt;&lt; tong(<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>);  <span class="cmt">// gọi hàm 3 tham số int</span>
    cout &lt;&lt; tong(<span class="num">1.5</span>, <span class="num">2.5</span>);   <span class="cmt">// gọi hàm 2 tham số double</span>
}`)}

<h2>3. Nguyên tắc</h2>
<ul>
<li>Cùng tên, khác <strong>số lượng</strong> hoặc <strong>kiểu</strong> tham số</li>
<li>Không thể overloading chỉ bằng giá trị trả về</li>
<li>Compiler chọn hàm "gần nhất" với tham số truyền vào</li>
</ul>

<div class="callout good">
<b>Ứng dụng</b>
Overloading phổ biến trong STL: <code>sort(a, b)</code>, <code>sort(a, b, cmp)</code>, <code>find(v, x)</code>, <code>find(v, x, y)</code>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int abs(int x) { return x >= 0 ? x : -x; }
double abs(double x) { return x >= 0 ? x : -x; }

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết hàm max overloading

    return 0;
}`
};

// --- Bài 7.5: Phạm vi biến ---
LESSONS["7.5"] = {
  title: "Bài 7.5 — Phạm vi biến",
  objectives: [
    "Hiểu phạm vi (scope) của biến",
    "Biết biến local, global, static",
    "Tránh lỗi do phạm vi biến"
  ],
  content: `
<h1>Phạm vi biến</h1>

<h2>1. Biến global (toàn cục)</h2>
${code('cpp', `<span class="kw">int</span> n = <span class="num">100</span>;  <span class="cmt">// Global — dùng được mọi nơi</span>

<span class="kw">int</span> <span class="fn">main</span>() {
    cout &lt;&lt; n;  <span class="cmt">// 100</span>
}`)}

<h2>2. Biến local (trong hàm)</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">f</span>() {
    <span class="kw">int</span> x = <span class="num">5</span>;  <span class="cmt">// Local — chỉ dùng trong f()</span>
    <span class="kw">return</span> x;
}

<span class="kw">int</span> <span class="fn">g</span>() {
    <span class="cmt">// Không thấy x ở đây</span>
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>3. Biến trong block (trong vòng lặp/if)</h2>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">10</span>; i++) {
    <span class="kw">int</span> x = i * <span class="num">2</span>;  <span class="cmt">// x chỉ tồn tại trong vòng lặp</span>
    cout &lt;&lt; x;
}
<span class="cmt">// i và x không tồn tại ở đây (i trong C++03, nhưng C++11 i vẫn dùng được)</span>`)}

<h2>4. static (giữ giá trị giữa các lần gọi)</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">dem</span>() {
    <span class="kw">static</span> <span class="kw">int</span> count = <span class="num">0</span>;  <span class="cmt">// Giữ giá trị giữa các lần gọi</span>
    count++;
    cout &lt;&lt; count;
}
<span class="cmt">// dem() → 1, dem() → 2, dem() → 3</span>`)}

<div class="callout good">
<b>Nguyên tắc</b>
<ul>
<li>Dùng biến local khi có thể (an toàn, không ảnh hưởng global)</li>
<li>Dùng global khi nhiều hàm cần dùng chung</li>
<li>Dùng <code>static</code> khi cần đếm/giữ trạng thái giữa các lần gọi</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

void showCount() {
    static int count = 0;
    count++;
    cout << "Lan goi thu " << count << endl;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    showCount();
    showCount();
    showCount();

    return 0;
}`
};

// --- Bài 7.6: Tổng kết chương 7 ---
LESSONS["7.6"] = {
  title: "Bài 7.6 — Tổng kết chương 7",
  objectives: [
    "Ôn tập hàm",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 7</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>Khái niệm</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>Hàm cơ bản</td><td><code>int f(int a) { return a; }</code></td><td>Tách logic</td></tr>
<tr><td>Pass by value</td><td><code>void f(int x)</code></td><td>Chỉ đọc, không sửa</td></tr>
<tr><td>Pass by ref</td><td><code>void f(int&amp; x)</code></td><td>Sửa biến gốc, truyền struct lớn</td></tr>
<tr><td>Đệ quy</td><td><code>int f(int n) { return n&lt;=1 ? 1 : n*f(n-1); }</code></td><td>Bài toán phân rã</td></tr>
<tr><td>Overloading</td><td><code>int f(int); int f(double);</code></td><td>Cùng tên, khác tham số</td></tr>
<tr><td>static</td><td><code>static int x = 0;</code></td><td>Giữ giá trị giữa các lần gọi</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Viết hàm tính lũy thừa <code>a^b</code> bằng đệ quy</li>
<li>Viết hàm kiểm tra số nguyên tố (dùng đệ quy)</li>
<li>Overload hàm <code>max</code> cho 2, 3 tham số</li>
<li>Dùng <code>static</code> để đếm số lần gọi hàm</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 7. Sang chương 8, chúng ta sẽ học về <strong>con trỏ &amp; tham chiếu</strong>.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết chương trình sử dụng hàm

    return 0;
}`
};
