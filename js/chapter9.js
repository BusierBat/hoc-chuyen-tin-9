// ============================================================
// CHƯƠNG 9: Cấu trúc dữ liệu: Struct & Pair (5 bài)
// ============================================================

// --- Bài 9.1: Struct ---
LESSONS["9.1"] = {
  title: "Bài 9.1 — Struct",
  objectives: [
    "Hiểu struct là gì",
    "Biết cách khai báo và dùng struct",
    "Ứng dụng struct trong bài toán"
  ],
  content: `
<h1>Struct</h1>

<h2>1. Struct là gì?</h2>
<p><strong>Struct</strong> (cấu trúc) là nhóm các biến cùng liên quan, đặt trong một kiểu dữ liệu tự định nghĩa.</p>

<h2>2. Khai báo &amp; dùng struct</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">HocSinh</span> {
    <span class="kw">string</span> ten;
    <span class="kw">int</span> diem;
    <span class="kw">char</span> gioi_tinh;
};

<span class="kw">int</span> <span class="fn">main</span>() {
    HocSinh a;
    a.ten = <span class="str">"Bao"</span>;
    a.diem = <span class="num">95</span>;
    cout &lt;&lt; a.ten &lt;&lt; <span class="str">": "</span> &lt;&lt; a.diem;

    <span class="cmt">// Khởi tạo nhanh (C++ aggregate)</span>
    HocSinh b = {<span class="str">"Lan"</span>, <span class="num">88</span>, <span class="str">'N'</span>};
}`)}

<h2>3. Mảng struct</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">Diem</span> { <span class="kw">int</span> toan, ly, hoa; };
Diem d[<span class="num">5</span>];  <span class="cmt">// Mảng 5 phần tử struct</span>

<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">5</span>; i++) {
    cin &gt;&gt; d[i].toan &gt;&gt; d[i].ly &gt;&gt; d[i].hoa;
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Struct là cách nhóm dữ liệu liên quan (khác <code>class</code> — struct default public)</li>
<li>Dùng struct cho "điểm" (x,y), "học sinh", "môn học", v.v.</li>
<li>Khởi tạo nhanh: <code>T a = {val1, val2, ...}</code></li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

struct HocSinh {
    string ten;
    int diem;
};

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Khai báo mảng struct, nhập và tính tổng điểm

    return 0;
}`
};

// --- Bài 9.2: Struct & hàm ---
LESSONS["9.2"] = {
  title: "Bài 9.2 — Struct &amp; hàm",
  objectives: [
    "Biết cách viết hàm nhận/trả về struct",
    "Hiểu khi nào truyền struct bằng value vs reference",
    "Ứng dụng struct với vector"
  ],
  content: `
<h1>Struct &amp; hàm</h1>

<h2>1. Hàm nhận struct</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">Diem</span> { <span class="kw">int</span> toan, ly, hoa; };

<span class="kw">int</span> <span class="fn">tong</span>(<span class="kw">const</span> Diem&amp; d) {  <span class="cmt">// const ref — tránh copy</span>
    <span class="kw">return</span> d.toan + d.ly + d.hoa;
}`)}

<h2>2. Hàm trả về struct</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">KetQua</span> { <span class="kw">int</span> tong, trung_binh; };

KetQua <span class="fn">tinh</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    <span class="kw">return</span> {a + b, (a + b) / <span class="num">2</span>};  <span class="cmt">// C++11: brace init</span>
}`)}

<h2>3. Struct trong vector</h2>
${code('cpp', `<span class="kw">vector</span>&lt;Diem&gt; ds;
ds.push_back({<span class="num">9</span>, <span class="num">8</span>, <span class="num">7</span>});
ds.push_back({<span class="num">5</span>, <span class="num">10</span>, <span class="num">8</span>});

<span class="kw">for</span> (<span class="kw">auto</span>&amp; d : ds) {
    cout &lt;&lt; d.toan + d.ly + d.hoa &lt;&lt; <span class="str">"\n"</span>;
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Truyền struct lớn: dùng <code>const T&amp;</code> (tránh copy)</li>
<li>Trả về struct: dùng brace init <code>{val1, val2}</code></li>
<li>Struct trong vector: <code>vector&lt;Struct&gt; v;</code> — rất phổ biến trong thi</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
using namespace std;

struct Nguoi {
    string ten;
    int tuoi;
};

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Vector struct, tìm người nhỏ tuổi nhất

    return 0;
}`
};

// --- Bài 9.3: Pair ---
LESSONS["9.3"] = {
  title: "Bài 9.3 — Pair",
  objectives: [
    "Hiểu pair là gì",
    "Biết cách dùng pair để trả về 2 giá trị",
    "Ứng dụng pair trong bài toán"
  ],
  content: `
<h1>Pair</h1>

<h2>1. Pair là gì?</h2>
<p><strong>pair</strong> là struct có sẵn trong STL, lưu <strong>2 giá trị</strong> cùng kiểu hoặc khác kiểu.</p>

<h2>2. Cú pháp</h2>
${code('cpp', `#include &lt;utility&gt;

<span class="kw">pair</span>&lt;<span class="kw">int</span>, <span class="kw">int</span>&gt; p = {<span class="num">3</span>, <span class="num">7</span>};
cout &lt;&lt; p.first &lt;&lt; <span class="str">" "</span> &lt;&lt; p.second;  <span class="cmt">// 3 7</span>

<span class="cmt">// pair khác kiểu</span>
<span class="kw">pair</span>&lt;<span class="kw">int</span>, <span class="kw">string</span>&gt; q = {<span class="num">1</span>, <span class="str">"Bao"</span>};`)}

<h2>3. So sánh pair</h2>
${code('cpp', `<span class="kw">pair</span>&lt;<span class="kw">int</span>, <span class="kw">int</span>&gt; a = {<span class="num">1</span>, <span class="num">5</span>};
<span class="kw">pair</span>&lt;<span class="kw">int</span>, <span class="kw">int</span>&gt; b = {<span class="num">1</span>, <span class="num">3</span>};

<span class="kw">if</span> (a &gt; b) cout &lt;&lt; <span class="str">"a lon hon"</span>;  <span class="cmt">// true: first bằng, second a&gt;b</span>`)}

<h2>4. Trả về nhiều giá trị từ hàm</h2>
${code('cpp', `<span class="kw">pair</span>&lt;<span class="kw">int</span>, <span class="kw">int</span>&gt; <span class="fn">doi_trao</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    <span class="kw">return</span> {a + b, a * b};  <span class="cmt">// [0] = tổng, [1] = tích</span>
}

<span class="kw">auto</span> [tong, tich] = doi_trao(<span class="num">3</span>, <span class="num">5</span>);  <span class="cmt">// C++17 structured binding</span>
cout &lt;&lt; tong &lt;&lt; <span class="str">" "</span> &lt;&lt; tich;  <span class="cmt">// 8 15</span>`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li><code>pair&lt;int,int&gt;</code> — dùng khi cần trả về 2 giá trị</li>
<li>So sánh: first trước, nếu bằng thì so second</li>
<li>C++17: <code>auto [a, b] = p;</code> — rất gọn</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <utility>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Dùng pair để lưu (x, y) và so sánh

    return 0;
}`
};

// --- Bài 9.4: Sort struct ---
LESSONS["9.4"] = {
  title: "Bài 9.4 — Sort struct",
  objectives: [
    "Biết cách sort vector struct theo trường",
    "Viết comparator cho struct",
    "Ứng dụng trong bài toán"
  ],
  content: `
<h1>Sort struct</h1>

<h2>1. Sort vector struct theo 1 trường</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">HocSinh</span> { <span class="kw">string</span> ten; <span class="kw">int</span> diem; };
<span class="kw">vector</span>&lt;HocSinh&gt; v = {{<span class="str">"A"</span>, <span class="num">5</span>}, {<span class="str">"B"</span>, <span class="num">9</span>}, {<span class="str">"C"</span>, <span class="num">7</span>}};

<span class="cmt">// Sort giảm dần theo điểm</span>
<span class="kw">sort</span>(v.begin(), v.end(), [](const HocSinh&amp; a, const HocSinh&amp; b) {
    <span class="kw">return</span> a.diem &gt; b.diem;  <span class="cmt">// giảm dần</span>
});`)}

<h2>2. Sort theo nhiều trường</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">Diem</span> { <span class="kw">int</span> toan, ly, hoa; };

<span class="kw">sort</span>(v.begin(), v.end(), [](const Diem&amp; a, const Diem&amp; b) {
    <span class="kw">if</span> (a.toan != b.toan) <span class="kw">return</span> a.toan &gt; b.toan;  <span class="cmt">// toan giảm</span>
    <span class="kw">if</span> (a.ly != b.ly) <span class="kw">return</span> a.ly &gt; b.ly;             <span class="cmt">// ly giảm</span>
    <span class="kw">return</span> a.hoa &gt; b.hoa;                               <span class="cmt">// hoa giảm</span>
});`)}

<h2>3. Dùng operator&lt; để sort mặc định</h2>
${code('cpp', `<span class="kw">struct</span> <span class="fn">Diem</span> {
    <span class="kw">int</span> diem;
    <span class="kw">bool</span> <span class="fn">operator</span>&lt;(<span class="kw">const</span> Diem&amp; o) <span class="kw">const</span> {
        <span class="kw">return</span> diem &lt; o.diem;
    }
};
<span class="cmt">// sort(v.begin(), v.end()) — dùng operator&lt; mặc định</span>`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Comparator lambda: <code>[a, b] { return a.x &gt; b.x; }</code></li>
<li>Sort nhiều trường: so sánh lần lượt, mỗi trường 1 if</li>
<li>Dùng <code>operator&lt;</code> khi muốn sort mặc định (giảm dần: đổi &lt; thành &gt;)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct HocSinh {
    string ten;
    int diem;
};

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Sort vector HocSinh theo điểm giảm dần

    return 0;
}`
};

// --- Bài 9.5: Tổng kết chương 9 ---
LESSONS["9.5"] = {
  title: "Bài 9.5 — Tổng kết chương 9",
  objectives: [
    "Ôn tập struct &amp; pair",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 9</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>Khái niệm</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>Struct</td><td><code>struct T { int x; string s; };</code></td><td>Nhóm dữ liệu</td></tr>
<tr><td>Mảng struct</td><td><code>T a[5];</code></td><td>Danh sách cùng kiểu</td></tr>
<tr><td>Vector struct</td><td><code>vector&lt;T&gt; v;</code></td><td>Danh sách động</td></tr>
<tr><td>Pair</td><td><code>pair&lt;int,int&gt; p = {3,7};</code></td><td>2 giá trị</td></tr>
<tr><td>Sort struct</td><td><code>sort(v, [](a,b){return a.x&gt;b.x;})</code></td><td>Xếp thứ tự</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Nhập n học sinh (tên, điểm), sort giảm dần theo điểm</li>
<li>Dùng pair để lưu (x, y) và tính khoảng cách</li>
<li>Struct 2D: <code>{int x, y}</code> — sort theo x rồi y</li>
<li>Vector pair, tìm pair có tổng lớn nhất</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 9. Sang chương 10, chúng ta sẽ học về <strong>STL: vector, deque, stack, queue</strong>.
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp struct & pair

    return 0;
}`
};
