// ============================================================
// CHƯƠNG 11: STL - set, map, unordered (6 bài)
// ============================================================

// --- Bài 11.1: set ---
LESSONS["11.1"] = {
  title: "Bài 11.1 — set",
  objectives: [
    "Hiểu set là gì (tập hợp, không lặp)",
    "Biết cách thêm/xóa/tìm phần tử trong set",
    "Ứng dụng set trong bài toán đếm khác nhau"
  ],
  content: `
<h1>set</h1>

<h2>1. set là gì?</h2>
<p><strong>set</strong> là tập hợp các phần tử <strong>không lặp</strong>, <strong>sắp xếp tăng dần</strong>. Mỗi giá trị chỉ có một bản. O(log n) cho mọi thao tác.</p>

<h2>2. Cú pháp</h2>
${code('cpp', `#include &lt;set&gt;
<span class="kw">set</span>&lt;<span class="kw">int</span>&gt; s;

s.insert(<span class="num">3</span>);
s.insert(<span class="num">1</span>);
s.insert(<span class="num">5</span>);
s.insert(<span class="num">3</span>);  <span class="cmt">// không thêm (đã có)</span>

<span class="kw">for</span> (<span class="kw">int</span> x : s) cout &lt;&lt; x &lt;&lt; <span class="str">" "</span>;
<span class="cmt">// 1 3 5 (tự sắp xếp)</span>`)}

<h2>3. Các thao tác</h2>
${code('cpp', `s.find(<span class="num">3</span>);        <span class="cmt">// tìm, trả iterator (O(log n))</span>
s.count(<span class="num">3</span>);       <span class="cmt">// 0 hoặc 1 (O(log n))</span>
s.erase(<span class="num">3</span>);       <span class="cmt">// xóa (O(log n))</span>
s.size();         <span class="cmt">// số phần tử</span>`)}

<h2>4. Ứng dụng: đếm số phần tử khác nhau</h2>
${code('cpp', `<span class="kw">int</span> a[] = {<span class="num">3</span>, <span class="num">1</span>, <span class="num">4</span>, <span class="num">1</span>, <span class="num">5</span>, <span class="num">9</span>};
<span class="kw">set</span>&lt;<span class="kw">int</span>&gt; s(a, a + <span class="num">6</span>);  <span class="cmt">// tạo set từ mảng</span>
cout &lt;&lt; s.size();  <span class="cmt">// 4 (3,1,4,5,9 → khác nhau: 1,3,4,5,9 = 5)</span>
<span class="cmt">// Thực ra: 1,3,4,5,9 = 5 phần tử khác nhau</span>`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Set tự sắp xếp → duyệt set là duyệt tăng dần</li>
<li><code>set&lt;int&gt; s;</code> — dùng cho đếm khác nhau, kiểm tra tồn tại</li>
<li><code>multiset</code> — cho phép phần tử lặp (sẽ học ở 11.2)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <set>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    set<int> s;
    // Thêm và duyệt set

    return 0;
}`
};

// --- Bài 11.2: multiset & map ---
LESSONS["11.2"] = {
  title: "Bài 11.2 — multiset &amp; map",
  objectives: [
    "Hiểu multiset khác set thế nào",
    "Hiểu map là gì (key-value)",
    "Ứng dụng map trong bài toán"
  ],
  content: `
<h1>multiset &amp; map</h1>

<h2>1. multiset</h2>
<p><strong>multiset</strong> giống set nhưng cho phép <strong>phần tử lặp</strong>. Dùng khi cần đếm tần suất.</p>
${code('cpp', `#include &lt;set&gt;
<span class="kw">multiset</span>&lt;<span class="kw">int</span>&gt; ms;

ms.insert(<span class="num">3</span>);
ms.insert(<span class="num">3</span>);  <span class="cmt">// thêm được (khác set)</span>
ms.insert(<span class="num">3</span>);

cout &lt;&lt; ms.size();  <span class="cmt">// 3</span>
ms.erase(ms.find(<span class="num">3</span>));  <span class="cmt">// xóa MỘT bản 3</span>`)}

<h2>2. map (key-value)</h2>
<p><strong>map</strong> là bảng tra, lưu cặp (key, value). Key tự sắp xếp, không lặp.</p>
${code('cpp', `#include &lt;map&gt;
<span class="kw">map</span>&lt;<span class="kw">string</span>, <span class="kw">int</span>&gt; m;

m[<span class="str">"Bao"</span>] = <span class="num">95</span>;
m[<span class="str">"Lan"</span>] = <span class="num">88</span>;
m[<span class="str">"Bao"</span>]++;  <span class="cmt">// m["Bao"] = 96</span>

<span class="kw">for</span> (<span class="kw">auto</span>&amp; p : m) {
    cout &lt;&lt; p.first &lt;&lt; <span class="str">": "</span> &lt;&lt; p.second &lt;&lt; <span class="str">"\n"</span>;
}
<span class="cmt">// Bao: 96</span>
<span class="cmt">// Lan: 88</span>
<span class="cmt">// (tự sắp theo key)</span>`)}

<h2>3. Ứng dụng map: đếm tần suất từ</h2>
${code('cpp', `<span class="kw">map</span>&lt;<span class="kw">string</span>, <span class="kw">int</span>&gt; freq;
<span class="kw">string</span> s;
<span class="kw">while</span> (cin &gt;&gt; s) {
    freq[s]++;  <span class="cmt">// tự thêm nếu chưa có, +1 nếu có</span>
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Set: đếm phần tử khác nhau</li>
<li>multiset: đếm tần suất (nhưng không cần value)</li>
<li>map: bảng tra (key → value), đếm tần suất từ</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <map>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Map để đếm tần suất

    return 0;
}`
};

// --- Bài 11.3: unordered_set & unordered_map ---
LESSONS["11.3"] = {
  title: "Bài 11.3 — unordered_set &amp; unordered_map",
  objectives: [
    "Hiểu unordered khác set/map thế nào",
    "Biết khi nào dùng unordered (nhanh hơn)",
    "Ứng dụng unordered trong bài toán"
  ],
  content: `
<h1>unordered_set &amp; unordered_map</h1>

<h2>1. unordered là gì?</h2>
<p><strong>unordered</strong> dùng <strong>hash table</strong> thay vì cây cân bằng. Trung bình O(1) cho mọi thao tác, nhưng <strong>không sắp xếp</strong>.</p>

<h2>2. So sánh</h2>
<table>
<tr><th>set/map</th><th>unordered_set/unordered_map</th></tr>
<tr><td>Cây cân bằng (AVL/Red-Black)</td><td>Hash table</td></tr>
<tr><td>O(log n)</td><td>O(1) trung bình</td></tr>
<tr><td>Tự sắp xếp</td><td>Không sắp xếp</td></tr>
<tr><td>Ít memory hơn</td><td>Nhiều memory hơn</td></tr>
</table>

<h2>3. Cú pháp</h2>
${code('cpp', `#include &lt;unordered_set&gt;
#include &lt;unordered_map&gt;

<span class="kw">unordered_set</span>&lt;<span class="kw">int</span>&gt; us;
us.insert(<span class="num">3</span>);
us.find(<span class="num">3</span>);  <span class="cmt">// O(1) trung bình</span>

<span class="kw">unordered_map</span>&lt;<span class="kw">int</span>, <span class="kw">string</span>&gt; um;
um[<span class="num">1</span>] = <span class="str">"one"</span>;
um[<span class="num">2</span>] = <span class="str">"two"</span>;`)}

<h2>4. Khi nào dùng unordered?</h2>
<ul>
<li>Cần <strong>tốc độ</strong> hơn thứ tự → unordered (O(1) vs O(log n))</li>
<li>Cần <strong>thứ tự</strong> → set/map (O(log n) nhưng duyệt theo thứ tự)</li>
<li>Trong thi: unordered_map nhanh hơn map khi n lớn</li>
</ul>

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Dùng <code>unordered_map</code> khi n &gt; 10^5 và cần speed</li>
<li>Không cần duyệt theo thứ tự → dùng unordered</li>
<li>Cần duyệt theo thứ tự → dùng set/map</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <unordered_map>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    unordered_map<int, int> m;
    m[1] = 10;
    m[2] = 20;
    for (auto&amp; p : m) cout << p.first << ":" << p.second << endl;

    return 0;
}`
};

// --- Bài 11.4: Tổng hợp STL ---
LESSONS["11.4"] = {
  title: "Bài 11.4 — Tổng hợp STL",
  objectives: [
    "Chọn đúng cấu trúc dữ liệu STL cho bài toán",
    "Biết độ phức tạp của mỗi CSDL",
    "Ứng dụng tổng hợp trong bài toán"
  ],
  content: `
<h1>Tổng hợp STL</h1>

<h2>1. Bảng chọn CSDL</h2>
<table>
<tr><th>Bài toán</th><th>CSDL phù hợp</th></tr>
<tr><td>Danh sách, mảng động</td><td><code>vector</code></td></tr>
<tr><td>Thêm/xóa cả hai đầu</td><td><code>deque</code></td></tr>
<tr><td>LIFO (ngăn xếp)</td><td><code>stack</code></td></tr>
<tr><td>FIFO (hàng đợi)</td><td><code>queue</code></td></tr>
<tr><td>Lấy lớn/nhỏ nhất</td><td><code>priority_queue</code></td></tr>
<tr><td>Đếm phần tử khác nhau</td><td><code>set</code> / <code>unordered_set</code></td></tr>
<tr><td>Đếm tần suất</td><td><code>map</code> / <code>unordered_map</code></td></tr>
<tr><td>Kiểm tra tồn tại (nhanh)</td><td><code>unordered_set</code> / <code>unordered_map</code></td></tr>
</table>

<h2>2. Độ phức tạp</h2>
<table>
<tr><th>CSDL</th><th>Thêm/Xóa</th><th>Tìm kiếm</th><th>Duyệt</th></tr>
<tr><td>vector</td><td>O(1) cuối, O(n) giữa</td><td>O(n)</td><td>O(n)</td></tr>
<tr><td>set/map</td><td>O(log n)</td><td>O(log n)</td><td>O(n)</td></tr>
<tr><td>unordered_set/map</td><td>O(1) tb</td><td>O(1) tb</td><td>O(n)</td></tr>
<tr><td>priority_queue</td><td>O(log n)</td><td>top O(1)</td><td>O(n)</td></tr>
</table>

<h2>3. Ví dụ tổng hợp</h2>
${code('cpp', `<span class="cmt">// Đếm số cặp (i, j) có a[i] + a[j] = target</span>
<span class="kw">int</span> <span class="fn">countPairs</span>(<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt;&amp; a, <span class="kw">int</span> target) {
    <span class="kw">unordered_map</span>&lt;<span class="kw">int</span>, <span class="kw">int</span>&gt; cnt;  <span class="cmt">// giá trị → tần suất</span>
    <span class="kw">int</span> ans = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> x : a) {
        ans += cnt[target - x];  <span class="cmt">// số phần tử cần thêm</span>
        cnt[x]++;                 <span class="cmt">// thêm x vào</span>
    }
    <span class="kw">return</span> ans;
}`)}

<div class="callout good">
<b>Nguyên tắc chọn CSDL</b>
<ul>
<li>Nhiều thao tác thêm/xóa + duyệt → vector</li>
<li>Cần kiểm tra tồn tại nhanh → set / unordered_set</li>
<li>Cần mapping key → value → map / unordered_map</li>
<li>Cần lớn nhất/nhỏ nhất → priority_queue</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài toán: đếm cặp có tổng bằng target

    return 0;
}`
};

// --- Bài 11.5: Bài tập STL ---
LESSONS["11.5"] = {
  title: "Bài 11.5 — Bài tập STL",
  objectives: [
    "Luyện tập các cấu trúc dữ liệu STL",
    "Giải bài toán bằng STL hợp lý"
  ],
  content: `
<h1>Bài tập STL</h1>

<h2>1. Bài tập 1: Xóa phần tử trùng lặp</h2>
${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; <span class="fn">unique</span>(<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; v) {
    <span class="kw">set</span>&lt;<span class="kw">int</span>&gt; s;
    <span class="kw">for</span> (<span class="kw">int</span> x : v) s.insert(x);
    <span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; res(s.begin(), s.end());
    <span class="kw">return</span> res;
}`)}

<h2>2. Bài tập 2: Top-K phần tử lớn nhất</h2>
${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; <span class="fn">topK</span>(<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt;&amp; a, <span class="kw">int</span> k) {
    <span class="kw">priority_queue</span>&lt;<span class="kw">int</span>&gt; pq;
    <span class="kw">for</span> (<span class="kw">int</span> x : a) pq.push(x);
    <span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; res;
    <span class="kw">while</span> (k-- &gt; <span class="num">0</span>) { res.push_back(pq.top()); pq.pop(); }
    <span class="kw">return</span> res;
}`)}

<h2>3. Bài tập 3: Đếm từ xuất hiện nhiều nhất</h2>
${code('cpp', `<span class="kw">string</span> <span class="fn">mostFreq</span>(<span class="kw">string</span> s) {
    <span class="kw">map</span>&lt;<span class="kw">string</span>, <span class="kw">int</span>&gt; freq;
    istringstream iss(s);
    <span class="kw">string</span> word;
    <span class="kw">while</span> (iss &gt;&gt; word) freq[word]++;

    <span class="kw">string</span> best; <span class="kw">int</span> maxCnt = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">auto</span>&amp; p : freq) {
        <span class="kw">if</span> (p.second &gt; maxCnt) { maxCnt = p.second; best = p.first; }
    }
    <span class="kw">return</span> best;
}`)}

<div class="callout good">
<b>Lưu ý</b>
<ul>
<li>Luôn include đúng header: <code>&lt;vector&gt;</code>, <code>&lt;set&gt;</code>, <code>&lt;map&gt;</code>, <code>&lt;queue&gt;</code></li>
<li>Hoặc dùng <code>&lt;bits/stdc++.h&gt;</code> (GCC, dùng trong thi)</li>
<li>unordered_map/set: không bảo đảm thứ tự khi duyệt</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <map>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Giải bài tập STL

    return 0;
}`
};

// --- Bài 11.6: Tổng kết chương 11 ---
LESSONS["11.6"] = {
  title: "Bài 11.6 — Tổng kết chương 11",
  objectives: [
    "Ôn tập STL: set, map, unordered",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 11</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>CSDL</th><th>Đặc điểm</th><th>Độ phức tạp</th></tr>
<tr><td>set</td><td>Tập hợp, không lặp, sắp xếp</td><td>O(log n)</td></tr>
<tr><td>multiset</td><td>Tập hợp, cho phép lặp</td><td>O(log n)</td></tr>
<tr><td>map</td><td>Key-value, sắp xếp theo key</td><td>O(log n)</td></tr>
<tr><td>unordered_set</td><td>Hash, không sắp xếp</td><td>O(1) tb</td></tr>
<tr><td>unordered_map</td><td>Hash key-value</td><td>O(1) tb</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Đếm số phần tử khác nhau trong mảng (set)</li>
<li>Đếm tần suất từ trong câu (map)</li>
<li>Tìm phần tử xuất hiện nhiều nhất (map)</li>
<li>Xác định số cặp có tổng bằng target (unordered_map)</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 11. Sang chương 12, chúng ta sẽ học về <strong>sắp xếp &amp; tìm kiếm</strong>.
</div>
`,
  starterCode: `#include <iostream>
#include <set>
#include <map>
#include <unordered_map>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp STL

    return 0;
}`
};
