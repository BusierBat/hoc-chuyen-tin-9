// ============================================================
// CHƯƠNG 5: Mảng 1 chiều & 2 chiều (6 bài)
// ============================================================

// --- Bài 5.1: Mảng 1 chiều ---
LESSONS["5.1"] = {
  title: "Bài 5.1 — Mảng 1 chiều",
  objectives: [
    "Hiểu mảng 1 chiều là gì",
    "Biết cách khai báo, khởi tạo mảng",
    "Ứng dụng mảng 1 chiều trong bài toán thực tế"
  ],
  content: `
<h1>Mảng 1 chiều</h1>

<h2>1. Mảng 1 chiều là gì?</h2>
<p><strong>Mảng 1 chiều</strong> là tập hợp các phần tử cùng kiểu, lưu liên tiếp trong bộ nhớ. Truy cập bằng chỉ số (index).</p>

<h2>2. Khai báo & khởi tạo mảng</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>];                    <span class="cmt">// Mảng 5 phần tử int</span>
<span class="kw">int</span> b[<span class="num">5</span>] = {<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>, <span class="num">5</span>};  <span class="cmt">// Khởi tạo</span>
<span class="kw">int</span> c[<span class="num">5</span>] = {<span class="num">0</span>};                  <span class="cmt">// Chỉ phần tử đầu, phần còn lại = 0</span>
<span class="kw">int</span> d[<span class="num">5</span>];                          <span class="cmt">// Không khởi tạo, giá trị rác</span>
<span class="kw">int</span> e[<span class="num">5</span>] = {};                       <span class="cmt">// C++: khởi tạo tất cả bằng 0</span>`)}

<h2>3. Truy cập phần tử mảng</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>, <span class="num">50</span>};
cout &lt;&lt; a[<span class="num">0</span>];  <span class="cmt">// 10 (chỉ số bắt đầu từ 0)</span>
cout &lt;&lt; a[<span class="num">4</span>];  <span class="cmt">// 50 (phần tử cuối)</span>
a[<span class="num">2</span>] = <span class="num">99</span>;     <span class="cmt">// Thay đổi phần tử</span>`)}

<h2>4. Nhập/xuất mảng</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>];
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">5</span>; i++) {
    cin &gt;&gt; a[i];  <span class="cmt">// Nhập</span>
}
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">5</span>; i++) {
    cout &lt;&lt; a[i] &lt;&lt; <span class="str">" "</span>;  <span class="cmt">// Xuất</span>
}`)}

<div class="callout bad">
<b>Vượt ngoài phạm vi mảng</b>
Mảng 5 phần tử chỉ có chỉ số từ 0 đến 4. Truy cập a[5] hoặc a[-1] là lỗi runtime (segmentation fault).
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Khai báo mảng 5 phần tử, nhập và xuất
    
    return 0;
}`
};

// --- Bài 5.2: Duyệt mảng & tìm kiếm ---
LESSONS["5.2"] = {
  title: "Bài 5.2 — Duyệt mảng &amp; tìm kiếm",
  objectives: [
    "Hiểu cách duyệt mảng",
    "Biết cách tìm kiếm phần tử trong mảng",
    "Ứng dụng trong bài toán thực tế"
  ],
  content: `
<h1>Duyệt mảng &amp; tìm kiếm</h1>

<h2>1. Duyệt mảng (truy cập từng phần tử)</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>, <span class="num">50</span>};
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">5</span>; i++) {
    cout &lt;&lt; a[i] &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// In ra: 10 20 30 40 50</span>`)}

<h2>2. Tìm kiếm tuyến tính (linear search)</h2>
<p>Tìm giá trị x trong mảng a (n phần tử), trả về chỉ số hoặc -1:</p>
${code('cpp', `<span class="kw">int</span> <span class="fn">search</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n, <span class="kw">int</span> x) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) {
        <span class="kw">if</span> (a[i] == x) {
            <span class="kw">return</span> i;  <span class="cmt">// Tìm thấy, trả về chỉ số</span>
        }
    }
    <span class="kw">return</span> -<span class="num">1</span>;  <span class="cmt">// Không tìm thấy</span>
}

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>, <span class="num">50</span>};
    <span class="kw">int</span> pos = search(a, <span class="num">5</span>, <span class="num">30</span>);
    <span class="kw">if</span> (pos != -<span class="num">1</span>) {
        cout &lt;&lt; <span class="str">"Tim thay o vi tri: "</span> &lt;&lt; pos;
    }
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>3. Tìm kiếm trên mảng đã sắp xếp (binary search)</h2>
<p>Sẽ học chi tiết ở chương 12. Độ phức tạp O(log n) thay vì O(n).</p>

<div class="callout good">
<b>Độ phức tạp</b>
<ul>
<li>Linear search: O(n) — duyệt từng phần tử</li>
<li>Binary search: O(log n) — chia đôi không gian tìm kiếm</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Tìm kiếm tuyến tính trong mảng
    
    return 0;
}`
};

// --- Bài 5.3: Min/Max &amp; đếm ---
LESSONS["5.3"] = {
  title: "Bài 5.3 — Min/Max &amp; đếm",
  objectives: [
    "Hiểu cách tìm giá trị lớn nhất, nhỏ nhất",
    "Biết cách đếm số lượng phần tử thỏa điều kiện",
    "Ứng dụng trong bài toán thực tế"
  ],
  content: `
<h1>Min/Max &amp; đếm</h1>

<h2>1. Tìm Min/Max trong mảng</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">5</span>, <span class="num">40</span>, <span class="num">30</span>};
<span class="kw">int</span> min = a[<span class="num">0</span>];
<span class="kw">int</span> max = a[<span class="num">0</span>];
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt; <span class="num">5</span>; i++) {
    <span class="kw">if</span> (a[i] &lt; min) min = a[i];
    <span class="kw">if</span> (a[i] &gt; max) max = a[i];
}
cout &lt;&lt; <span class="str">"Min: "</span> &lt;&lt; min &lt;&lt; <span class="str">" Max: "</span> &lt;&lt; max;
<span class="cmt">// Min: 5, Max: 40</span>`)}

<h2>2. Dùng min/max của std (C++17)</h2>
${code('cpp', `#include &lt;algorithm&gt;
<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">5</span>, <span class="num">40</span>, <span class="num">30</span>};
<span class="kw">int</span> minVal = *<span class="kw">std</span>::min_element(a, a + <span class="num">5</span>);
<span class="kw">int</span> maxVal = *<span class="kw">std</span>::max_element(a, a + <span class="num">5</span>);`)}

<h2>3. Đếm số lượng phần tử</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">10</span>] = {<span class="num">1</span>, <span class="num">3</span>, <span class="num">5</span>, <span class="num">2</span>, <span class="num">4</span>, <span class="num">1</span>, <span class="num">3</span>, <span class="num">5</span>, <span class="num">2</span>, <span class="num">4</span>};
<span class="kw">int</span> dem = <span class="num">0</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">10</span>; i++) {
    <span class="kw">if</span> (a[i] &gt; <span class="num">3</span>) dem++;
}
cout &lt;&lt; <span class="str">"So phan tu &gt; 3: "</span> &lt;&lt; dem;  <span class="cmt">// 4</span>`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Khai báo min = INT_MAX, max = INT_MIN để tránh lỗi khi mảng rỗng</li>
<li>Dùng std::min_element, std::max_element cho code gọn hơn</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Tìm min/max và đếm phần tử
    
    return 0;
}`
};

// --- Bài 5.4: Mảng 2 chiều ---
LESSONS["5.4"] = {
  title: "Bài 5.4 — Mảng 2 chiều",
  objectives: [
    "Hiểu mảng 2 chiều là gì",
    "Biết cách khai báo, truy cập mảng 2 chiều",
    "Ứng dụng mảng 2 chiều trong bài toán thực tế"
  ],
  content: `
<h1>Mảng 2 chiều</h1>

<h2>1. Mảng 2 chiều là gì?</h2>
<p><strong>Mảng 2 chiều</strong> (ma trận) là mảng của các mảng. Có <code>m</code> hàng × <code>n</code> cột.</p>

<h2>2. Khai báo & truy cập</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">3</span>][<span class="num">4</span>];  <span class="cmt">// 3 hàng, 4 cột</span>

a[<span class="num">0</span>][<span class="num">0</span>] = <span class="num">1</span>;  <span class="cmt">// Hàng 0, cột 0</span>
a[<span class="num">1</span>][<span class="num">2</span>] = <span class="num">2</span>;  <span class="cmt">// Hàng 1, cột 2</span>

<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">3</span>; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; <span class="num">4</span>; j++) {
        cout &lt;&lt; a[i][j] &lt;&lt; <span class="str">" "</span>;
    }
    cout &lt;&lt; endl;
}`)}

<h2>3. Nhập/xuất ma trận</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">3</span>][<span class="num">4</span>];
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">3</span>; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; <span class="num">4</span>; j++) {
        cin &gt;&gt; a[i][j];
    }
}`)}

<h2>4. Ứng dụng thực tế</h2>
<ul>
<li>Cờ vua, cờ caro (ma trận 8×8)</li>
<li>Đồ thị (ma trận kề)</li>
<li>Ảnh (mỗi pixel là 1 phần tử)</li>
</ul>

<div class="callout bad">
<b>Vượt ngoài phạm vi ma trận</b>
Ma trận 3×4: hàng 0-2, cột 0-3. Truy cập a[3][0] hoặc a[0][4] là lỗi.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Khai báo ma trận 3x4, nhập và xuất
    
    return 0;
}`
};

// --- Bài 5.5: Sắp xếp mảng ---
LESSONS["5.5"] = {
  title: "Bài 5.5 — Sắp xếp mảng",
  objectives: [
    "Hiểu các thuật toán sắp xếp",
    "Biết cách dùng std::sort",
    "Ứng dụng sắp xếp trong bài toán thực tế"
  ],
  content: `
<h1>Sắp xếp mảng</h1>

<h2>1. Sắp xếp tay (bubble sort)</h2>
<p>Đổi chỗ các phần tử liền kề cho đến khi đúng thứ tự:</p>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">3</span>, <span class="num">1</span>, <span class="num">4</span>, <span class="num">1</span>, <span class="num">5</span>};
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">4</span>; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; <span class="num">4</span> - i; j++) {
        <span class="kw">if</span> (a[j] &gt; a[j + <span class="num">1</span>]) {
            <span class="kw">int</span> temp = a[j];
            a[j] = a[j + <span class="num">1</span>];
            a[j + <span class="num">1</span>] = temp;
        }
    }
}
<span class="cmt">// Mảng: 1 1 3 4 5</span>`)}

<h2>2. Dùng std::sort (khuyến dùng)</h2>
<p>Sắp xếp nhanh, hiệu quả (O(n log n)):</p>
${code('cpp', `#include &lt;algorithm&gt;
<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">3</span>, <span class="num">1</span>, <span class="num">4</span>, <span class="num">1</span>, <span class="num">5</span>};
<span class="kw">std</span>::sort(a, a + <span class="num">5</span>);  <span class="cmt">// Tăng dần</span>
<span class="kw">std</span>::sort(a, a + <span class="num">5</span>, <span class="kw">greater</span>&lt;<span class="kw">int</span>&gt;());  <span class="cmt">// Giảm dần</span>
<span class="cmt">// Mảng: 5 4 3 1 1</span>`)}

<h2>3. So sánh độ phức tạp</h2>
<table>
<tr><th>Thuật toán</th><th>Độ phức tạp</th><th>Hình ảnh</th></tr>
<tr><td>Bubble sort</td><td>O(n²)</td><td>Đổi chỗ liên tiếp</td></tr>
<tr><td>Insertion sort</td><td>O(n²)</td><td>Chèn vào đúng vị trí</td></tr>
<tr><td>Selection sort</td><td>O(n²)</td><td>Chọn nhỏ nhất, đặt đầu</td></tr>
<tr><td>std::sort</td><td>O(n log n)</td><td>Quick sort (nhanh)</td></tr>
</table>

<div class="callout good">
<b>Quy tắc vàng</b>
<ul>
<li><strong>Luôn dùng std::sort</strong> — không tự viết bubble sort trong thi</li>
<li>Khi cần sắp xếp theo tiêu chí riêng, dùng comparator (sẽ học ở chương Sắp xếp)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Sắp xếp mảng tăng dần
    
    return 0;
}`
};

// --- Bài 5.6: Tổng kết chương 5 ---
LESSONS["5.6"] = {
  title: "Bài 5.6 — Tổng kết chương 5",
  objectives: [
    "Ôn tập chương 5",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 5</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>Khái niệm</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>Mảng 1D</td><td><code>int a[5];</code></td><td>Danh sách phần tử</td></tr>
<tr><td>Mảng 2D</td><td><code>int a[3][4];</code></td><td>Ma trận</td></tr>
<tr><td>Duyệt mảng</td><td><code>for (i = 0; i &lt; n; i++)</code></td><td>Xử lý từng phần tử</td></tr>
<tr><td>Min/Max</td><td><code>std::min_element</code></td><td>Tìm giá trị cực trị</td></tr>
<tr><td>Sắp xếp</td><td><code>std::sort</code></td><td>Đưa về thứ tự</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Nhập mảng n phần tử, tìm min, max, tính trung bình</li>
<li>Đếm số phần tử lẻ trong mảng</li>
<li>Nhập ma trận m×n, tính tổng mỗi hàng</li>
<li>Sắp xếp mảng tăng dần, in ra mảng</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 5. Sang chương 6, chúng ta sẽ học về <strong>xâu ký tự (string)</strong>.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết chương trình xử lý mảng
    
    return 0;
}`
};
