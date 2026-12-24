// ============================================================
// CHƯƠNG 2: Biến, kiểu dữ liệu & Toán tử (bài 2.3-2.6)
// ============================================================

// --- Bài 2.3: Ép kiểu và chuyển đổi ---
LESSONS["2.3"] = {
  title: "Bài 2.3 — Ép kiểu và chuyển đổi",
  objectives: [
    "Hiểu ép kiểu là gì và tại sao cần dùng",
    "Biết ép kiểu ngầm định và tường minh",
    "Ép kiểu số sang số, số sang chuỗi"
  ],
  content: `
<h1>Ép kiểu và chuyển đổi</h1>

<h2>1. Ép kiểu là gì?</h2>
<p><strong>Ép kiểu</strong> (type casting) là chuyển đổi giá trị từ kiểu này sang kiểu khác. C++ có hai loại ép kiểu:</p>
<ul>
<li><strong>Ép kiểu ngầm định</strong>: tự động, an toàn (ví dụ: <code>int</code> → <code>double</code>)</li>
<li><strong>Ép kiểu tường minh</strong>: phải viết rõ, có thể mất dữ liệu (ví dụ: <code>double</code> → <code>int</code>)</li>
</ul>

<h2>2. Ép kiểu tường minh</h2>
${code('cpp', `<span class="kw">double</span> d = <span class="num">5.7</span>;
<span class="kw">int</span> i = (<span class="kw">int</span>)d;      <span class="cmt">// ép kiểu tường minh → i = 5 (lập phần thập phân)</span>
<span class="kw">int</span> j = <span class="kw">int</span>(d);        <span class="cmt">// C++11: cách viết tương đương</span>`)}

<h2>3. Ép kiểu ngầm định</h2>
<p>Không cần viết rõ, C++ tự động chuyển:</p>
${code('cpp', `<span class="kw">int</span> a = <span class="num">5</span>;
<span class="kw">double</span> b = a;          <span class="cmt">// a → double, b = 5.0</span>
<span class="kw">int</span> c = b + <span class="num">0.5</span>;      <span class="cmt">// b → int, c = 5</span>`)}

<h2>4. Ép kiểu số sang chuỗi</h2>
${code('cpp', `<span class="kw">int</span> n = <span class="num">42</span>;
<span class="kw">string</span> s = to_string(n);   <span class="cmt">// C++11: int → string</span>
<span class="kw">double</span> d = <span class="num">3.14</span>;
s = to_string(d);`)}

<div class="callout bad">
<b>Cảnh báo mất dữ liệu</b>
Ép <code>double</code> → <code>int</code> sẽ mất phần thập phân: <code>5.9</code> → <code>5</code>.
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Ép kiểu 5.7 thành int
    
    return 0;
}`
};

// --- Bài 2.4: Hằng số và enum ---
LESSONS["2.4"] = {
  title: "Bài 2.4 — Hằng số và enum",
  objectives: [
    "Hiểu hằng số là gì và tại sao cần dùng",
    "Biết dùng const và #define",
    "Hiểu enum để định nghĩa hằng số có tên"
  ],
  content: `
<h1>Hằng số và enum</h1>

<h2>1. Hằng số với const</h2>
<p><code>const</code> định nghĩa hằng số - giá trị không thể thay đổi:</p>
${code('cpp', `<span class="kw">const</span> <span class="kw">int</span> MAX_N = <span class="num">1000000</span>;
<span class="kw">const</span> <span class="kw">double</span> PI = <span class="num">3.141592653589793</span>;
<span class="kw">const</span> <span class="kw">int</span> MOD = <span class="num">1000000007</span>;

<span class="cmt">// Sai: MAX_N = 2000000;  // Lỗi biên dịch!</span>`)}

<h2>2. Hằng số với #define</h2>
<p><code>#define</code> là chỉ thị tiền xử lý, thay thế trực tiếp:</p>
${code('cpp', `<span class="cmt">#define MAX_N 1000000</span>
<span class="cmt">#define PI 3.141592653589793</span>
<span class="cmt">#define MOD 1000000007</span>`)}

<div class="callout">
<b>const vs #define</b>
<ul>
<li><code>const</code>: kiểu dữ liệu rõ ràng, an toàn</li>
<li><code>#define</code>: không kiểu, không an toàn nhưng nhanh hơn</li>
</ul>
</div>

<h2>3. Enum - hằng số có tên</h2>
<p><code>enum</code> định nghĩa nhóm hằng số có tên:</p>
${code('cpp', `<span class="kw">enum</span> <span class="fn">MauSac</span> {
    DO, XANH, VANG, TIM, NEN
};

<span class="kw">enum</span> <span class="fn">Huong</span> {
    TAY = 1, DONG = 2, NAM = 3, BAC = 4
};

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> mau = DO;     <span class="cmt">// mau = 0</span>
    <span class="kw">int</span> huong = DONG; <span class="cmt">// huong = 2</span>
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>4. Enum có giá trị chỉ định</h2>
${code('cpp', `<span class="kw">enum</span> <span class="fn">UuTien</span> {
    THAP = 1, TRUNG = 5, CAO = 10
};`)}

<div class="callout good">
<b>Thói quen thi chuyên tin</b>
Luôn đặt tên hằng số viết hoa: <code>MAX_N</code>, <code>MOD</code>, <code>INF</code>. Dùng <code>const</code> cho hằng số hiện đại, <code>#define</code> cho hằng số đơn giản.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Định nghĩa hằng số cho bài toán
    
    return 0;
}`
};

// --- Bài 2.5: Toán tử bit ---
LESSONS["2.5"] = {
  title: "Bài 2.5 — Toán tử bit",
  objectives: [
    "Hiểu toán tử bit: &, |, ^, ~, <<, >>",
    "Biết cách dùng bit để tối ưu tốc độ",
    "Hiểu ứng dụng thực tế của toán tử bit"
  ],
  content: `
<h1>Toán tử bit</h1>

<h2>1. Các toán tử bit cơ bản</h2>
<table>
<tr><th>Toán tử</th><th>Tên</th><th>Ví dụ</th><th>Kết quả</th></tr>
<tr><td><code>&amp;</code></td><td>AND</td><td><code>5 &amp; 3</code></td><td><code>1</code> (0101 &amp; 0011 = 0001)</td></tr>
<tr><td><code>|</code></td><td>OR</td><td><code>5 | 3</code></td><td><code>7</code> (0101 | 0011 = 0111)</td></tr>
<tr><td><code>^</code></td><td>XOR</td><td><code>5 ^ 3</code></td><td><code>6</code> (0101 ^ 0011 = 0110)</td></tr>
<tr><td><code>~</code></td><td>NOT</td><td><code>~5</code></td><td><code>-6</code> (đảo bit)</td></tr>
<tr><td><code>&lt;&lt;</code></td><td>Left shift</td><td><code>5 &lt;&lt; 1</code></td><td><code>10</code> (0101 → 1010)</td></tr>
<tr><td><code>&gt;&gt;</code></td><td>Right shift</td><td><code>5 &gt;&gt; 1</code></td><td><code>2</code> (0101 → 0010)</td></tr>
</table>

<h2>2. Ứng dụng thực tế</h2>
<h3>Chia/ nhân với 2^n</h3>
${code('cpp', `<span class="kw">int</span> x = <span class="num">42</span>;
<span class="kw">int</span> y = x &lt;&lt; <span class="num">2</span>;    <span class="cmt">// x * 4 = 168</span>
<span class="kw">int</span> z = x &gt;&gt; <span class="num">1</span>;    <span class="cmt">// x / 2 = 21</span>`)}

<h3>Kiểm tra bit thứ i</h3>
${code('cpp', `<span class="kw">bool</span> <span class="fn">getBit</span>(<span class="kw">int</span> x, <span class="kw">int</span> i) {
    <span class="kw">return</span> (x &amp; (<span class="num">1</span> &lt;&lt; i)) != <span class="num">0</span>;
}`)}

<h3>Đặt bit thứ i thành 1</h3>
${code('cpp', `<span class="kw">int</span> <span class="fn">setBit</span>(<span class="kw">int</span> x, <span class="kw">int</span> i) {
    <span class="kw">return</span> x | (<span class="num">1</span> &lt;&lt; i);
}`)}

<h3>Đặt bit thứ i thành 0</h3>
${code('cpp', `<span class="kw">int</span> <span class="fn">clearBit</span>(<span class="kw">int</span> x, <span class="kw">int</span> i) {
    <span class="kw">return</span> x &amp; ~(<span class="num">1</span> &lt;&lt; i);
}`)}

<div class="callout good">
<b>Tại sao dùng bit?</b>
Toán tử bit <strong>siêu nhanh</strong> vì CPU xử lý bit trực tiếp. Trong các bài toán cần tối ưu tốc độ (thi HSG), thay vì dùng <code>if/else</code>, có thể dùng bit để tăng tốc.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Dùng toán tử bit để tính 5 * 8
    
    return 0;
}`
};

// --- Bài 2.6: Tổng kết chương 2 ---
LESSONS["2.6"] = {
  title: "Bài 2.6 — Tổng kết chương 2",
  objectives: [
    "Ôn tập chương 2",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 2</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>Khái niệm</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>Biến</td><td><code>int x = 5;</code></td><td>Lưu giá trị</td></tr>
<tr><td>Ép kiểu</td><td><code>(int)5.7</code></td><td>Chuyển kiểu dữ liệu</td></tr>
<tr><td>Hằng số</td><td><code>const int MAX = 100;</code></td><td>Giá trị không đổi</td></tr>
<tr><td>Enum</td><td><code>enum Color {RED, GREEN};</code></td><td>Hằng số có tên</td></tr>
<tr><td>Toán tử bit</td><td><code>x << 1</code></td><td>Tối ưu tốc độ</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<p>Viết chương trình:</p>
<ol>
<li>Nhập 2 số nguyên a, b</li>
<li>Tính tổng, hiệu, tích, thương</li>
<li>Kiểm tra a có chia hết cho b không</li>
<li>Ép a sang double và nhân với 2.5</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 2. Sang chương 3, chúng ta sẽ học về <strong>cấu trúc điều kiện (if/switch)</strong>.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Nhập 2 số và thực hiện các phép tính
    
    return 0;
}`
};