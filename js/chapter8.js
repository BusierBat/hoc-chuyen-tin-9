// ============================================================
// CHƯƠNG 8: Con trỏ & Tham chiếu (5 bài)
// ============================================================

// --- Bài 8.1: Con trỏ ---
LESSONS["8.1"] = {
  title: "Bài 8.1 — Con trỏ",
  objectives: [
    "Hiểu con trỏ là gì",
    "Biết cách khai báo và dùng con trỏ",
    "Hiểu toán tử * và &"
  ],
  content: `
<h1>Con trỏ</h1>

<h2>1. Con trỏ là gì?</h2>
<p><strong>Con trỏ</strong> (pointer) là biến lưu <strong>địa chỉ</strong> của một biến khác trong bộ nhớ.</p>

<h2>2. Cú pháp</h2>
${code('cpp', `<span class="kw">int</span> a = <span class="num">10</span>;
<span class="kw">int</span>* p = &amp;a;  <span class="cmt">// p là con trỏ trỏ tới a</span>

cout &lt;&lt; p;    <span class="cmt">// in ra địa chỉ của a (số hex)</span>
cout &lt;&lt; *p;   <span class="cmt">// in ra giá trị tại địa chỉ p → 10 (deref)</span>
cout &lt;&lt; &amp;a;   <span class="cmt">// in ra địa chỉ của a (address)</span>`)}

<h2>3. Gán qua con trỏ</h2>
${code('cpp', `*p = <span class="num">20</span>;  <span class="cmt">// đổi giá trị tại địa chỉ p → a = 20</span>
cout &lt;&lt; a;   <span class="cmt">// 20 (a bị đổi)</span>`)}

<h2>4. Con trỏ NULL</h2>
${code('cpp', `<span class="kw">int</span>* p = <span class="kw">nullptr</span>;  <span class="cmt">// C++11 (khuyến dùng)</span>
<span class="cmt">// Không được deref con trỏ nullptr → crash</span>`)}

<div class="callout bad">
<b>Bẫy con trỏ</b>
<ul>
<li>Deref con trỏ nullptr → segmentation fault</li>
<li>Con trỏ "dangling" (trỏ tới bộ nhớ đã free) → undefined behavior</li>
<li>Con trỏ phải trỏ tới kiểu đúng: <code>int*</code> không trỏ tới <code>double</code></li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int a = 42;
    int* p = &a;
    cout << "Dia chi: " << p << endl;
    cout << "Gia tri: " << *p << endl;

    return 0;
}`
};

// --- Bài 8.2: Con trỏ & mảng ---
LESSONS["8.2"] = {
  title: "Bài 8.2 — Con trỏ &amp; mảng",
  objectives: [
    "Hiểu mối quan hệ giữa con trỏ và mảng",
    "Biết cách duyệt mảng bằng con trỏ",
    "Hiểu tại sao mảng truyền vào hàm thành con trỏ"
  ],
  content: `
<h1>Con trỏ &amp; mảng</h1>

<h2>1. Mảng thực chất là con trỏ</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>, <span class="num">50</span>};

<span class="kw">int</span>* p = a;  <span class="cmt">// p trỏ tới a[0]</span>
cout &lt;&lt; *p;     <span class="cmt">// 10 (a[0])</span>
cout &lt;&lt; *(p + <span class="num">2</span>);  <span class="cmt">// 30 (a[2])</span>

<span class="cmt">// a[i] ≡ *(a + i) — cùng một thứ</span>`)}

<h2>2. Duyệt mảng bằng con trỏ</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>, <span class="num">5</span>};
<span class="kw">int</span>* p = a;

<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">5</span>; i++) {
    cout &lt;&lt; *(p + i) &lt;&lt; <span class="str">" "</span>;  <span class="cmt">// hoặc p[i]</span>
}`)}

<h2>3. Truyền mảng vào hàm</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">in_mang</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n) {  <span class="cmt">// a[] ≡ int* a</span>
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) {
        cout &lt;&lt; a[i] &lt;&lt; <span class="str">" "</span>;
    }
}

<span class="cmt">// Khi truyền mảng vào hàm, chỉ truyền con trỏ (địa chỉ đầu)</span>
<span class="cmt">// Không có copy, không có size — cần truyền n đi kèm</span>`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li><code>arr[i]</code> và <code>*(arr + i)</code> là giống nhau</li>
<li>Truyền mảng vào hàm: luôn truyền thêm <code>int n</code> (độ dài)</li>
<li>Khai báo <code>void f(int a[])</code> và <code>void f(int* a)</code> là giống nhau</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

void inMang(int* a, int n) {
    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << endl;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int a[] = {5, 3, 8, 1, 9};
    inMang(a, 5);

    return 0;
}`
};

// --- Bài 8.3: Con trỏ động (new/delete) ---
LESSONS["8.3"] = {
  title: "Bài 8.3 — Con trỏ động (new/delete)",
  objectives: [
    "Hiểu bộ nhớ động là gì",
    "Biết cách dùng new/delete",
    "Tránh memory leak"
  ],
  content: `
<h1>Con trỏ động (new/delete)</h1>

<h2>1. Bộ nhớ động là gì?</h2>
<p>Bộ nhớ động (heap) được cấp phát khi chạy, không cần biết size trước. Dùng <code>new</code> để cấp, <code>delete</code> để trả về.</p>

<h2>2. Cấp phát &amp; giải phóng</h2>
${code('cpp', `<span class="kw">int</span>* p = <span class="kw">new</span> <span class="kw">int</span>(<span class="num">42</span>);  <span class="cmt">// Cấp 1 ô int, gán 42</span>
cout &lt;&lt; *p;  <span class="cmt">// 42</span>
delete p;    <span class="cmt">// Trả bộ nhớ</span>

<span class="kw">int</span>* arr = <span class="kw">new</span> <span class="kw">int</span>[<span class="num">100</span>];  <span class="cmt">// Cấp mảng 100 phần tử</span>
arr[<span class="num">0</span>] = <span class="num">5</span>;
delete[] arr;  <span class="cmt">// Trả mảng (phải có [])</span>`)}

<h2>3. Memory leak</h2>
${code('cpp', `<span class="kw">int</span>* p = <span class="kw">new</span> <span class="kw">int</span>(<span class="num">10</span>);
<span class="cmt">// Quên delete p → memory leak!</span>
<span class="cmt">// Bộ nhớ không được trả về, chạy nhiều lần sẽ hết RAM</span>`)}

<div class="callout bad">
<b>Nguyên tắc vàng</b>
<ul>
<li><code>new</code> → phải có <code>delete</code> tương ứng</li>
<li><code>new[]</code> → phải có <code>delete[]</code> (khác <code>delete</code>)</li>
<li>Sau <code>delete</code>, đặt <code>p = nullptr</code> để tránh "dangling pointer"</li>
<li>Không gọi <code>delete</code> 2 lần trên cùng một con trỏ</li>
</ul>
</div>

<div class="callout good">
<b>Trong thi</b>
Hầu hết không cần <code>new/delete</code> — dùng <code>vector</code> (tự quản lý bộ nhớ) thay vì mảng con trỏ động.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int* p = new int(42);
    cout << *p << endl;
    delete p;
    p = nullptr;

    return 0;
}`
};

// --- Bài 8.4: Tham chiếu ---
LESSONS["8.4"] = {
  title: "Bài 8.4 — Tham chiếu",
  objectives: [
    "Hiểu tham chiếu là gì",
    "Biết khác nhau giữa tham chiếu và con trỏ",
    "Ứng dụng tham chiếu trong code"
  ],
  content: `
<h1>Tham chiếu (reference)</h1>

<h2>1. Tham chiếu là gì?</h2>
<p><strong>Tham chiếu</strong> là "biệt danh" của biến khác. Dùng <code>&amp;</code> khi khai báo.</p>

<h2>2. Cú pháp</h2>
${code('cpp', `<span class="kw">int</span> a = <span class="num">10</span>;
<span class="kw">int</span>&amp; ref = a;  <span class="cmt">// ref là biệt danh của a</span>

ref = <span class="num">20</span>;  <span class="cmt">// đổi a (ref và a là cùng một ô)</span>
cout &lt;&lt; a;  <span class="cmt">// 20</span>`)}

<h2>3. Con trỏ vs tham chiếu</h2>
<table>
<tr><th>Con trỏ</th><th>Tham chiếu</th></tr>
<tr><td><code>int* p = &amp;a;</code></td><td><code>int&amp; ref = a;</code></td></tr>
<tr><td>Phải deref: <code>*p</code></td><td>Dùng trực tiếp: <code>ref</code></td></tr>
<tr><td>Thay đổi được con trỏ</td><td>Không thay đổi được (ref gắn với a)</td></tr>
<tr><td>Null được</td><td>Không null được</td></tr>
</table>

<h2>4. Tham chiếu trong hàm</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">doi_trao</span>(<span class="kw">int</span>&amp; a, <span class="kw">int</span>&amp; b) {
    <span class="kw">int</span> tmp = a;
    a = b;
    b = tmp;
}

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> x = <span class="num">1</span>, y = <span class="num">2</span>;
    doi_trao(x, y);  <span class="cmt">// x=2, y=1</span>
}`)}

<h2>5. const reference (chỉ đọc)</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">in_ra</span>(<span class="kw">const</span> <span class="kw">int</span>&amp; x) {  <span class="cmt">// Không sửa được x</span>
    cout &lt;&lt; x;
}`)}

<div class="callout good">
<b>Khi nào dùng tham chiếu?</b>
<ul>
<li>Truyền struct/vector lớn (tránh copy)</li>
<li>Đổi giá trị trong hàm</li>
<li>Dùng <code>const T&amp;</code> khi chỉ đọc (nhanh + an toàn)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

void doiTrao(int&amp; a, int&amp; b) {
    int tmp = a;
    a = b;
    b = tmp;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int x = 5, y = 10;
    cout << x << " " << y << endl;
    doiTrao(x, y);
    cout << x << " " << y << endl;

    return 0;
}`
};

// --- Bài 8.5: Tổng kết chương 8 ---
LESSONS["8.5"] = {
  title: "Bài 8.5 — Tổng kết chương 8",
  objectives: [
    "Ôn tập con trỏ &amp; tham chiếu",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 8</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>Khái niệm</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>Con trỏ</td><td><code>int* p = &amp;a;</code></td><td>Cần truy cập địa chỉ, new/delete</td></tr>
<tr><td>Deref con trỏ</td><td><code>*p</code></td><td>Truy cập giá trị</td></tr>
<tr><td>Address</td><td><code>&amp;a</code></td><td>Lấy địa chỉ biến</td></tr>
<tr><td>Con trỏ nullptr</td><td><code>int* p = nullptr;</code></td><td>Con trỏ rỗng</td></tr>
<tr><td>Mảng = con trỏ</td><td><code>arr[i] ≡ *(arr+i)</code></td><td>Hiểu cơ chế mảng</td></tr>
<tr><td>new/delete</td><td><code>new int(10)</code> / <code>delete p</code></td><td>Bộ nhớ động</td></tr>
<tr><td>Tham chiếu</td><td><code>int&amp; ref = a;</code></td><td>Biệt danh biến</td></tr>
<tr><td>const ref</td><td><code>const int&amp; x</code></td><td>Chỉ đọc, không copy</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Viết hàm <code>int* tim(int a[], int n, int x)</code> trả về con trỏ tới x</li>
<li>Viết hàm đổi giá trị 2 biến bằng tham chiếu</li>
<li>Dùng <code>new/delete</code> để cấp phát mảng động size n</li>
<li>So sánh: truyền struct bằng value vs reference — cái nào nhanh hơn?</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 8. Sang chương 9, chúng ta sẽ học về <strong>struct &amp; pair</strong>.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

struct Hocsinh {
    string ten;
    int diem;
};

void inHocSinh(const Hocsinh&amp; hs) {
    cout << hs.ten << ": " << hs.diem << endl;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    Hocsinh hs = {"Bao", 95};
    inHocSinh(hs);

    return 0;
}`
};
