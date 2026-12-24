// ============================================================
// CHƯƠNG 10: STL - vector, deque, stack, queue (6 bài)
// ============================================================

// --- Bài 10.1: vector ---
LESSONS["10.1"] = {
  title: "Bài 10.1 — vector",
  objectives: [
    "Hiểu vector là gì và khi nào dùng thay mảng",
    "Biết cách khai báo, thêm/xóa phần tử",
    "Ứng dụng vector trong bài toán"
  ],
  content: `
<h1>vector</h1>

<h2>1. vector là gì?</h2>
<p><strong>vector</strong> là mảng động — size thay đổi được, tự quản lý bộ nhớ. Dùng <code>#include &lt;vector&gt;</code>.</p>

<h2>2. Khai báo &amp; khởi tạo</h2>
${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; v;                  <span class="cmt">// vector rỗng</span>
<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; w(<span class="num">5</span>, <span class="num">0</span>);       <span class="cmt">// 5 phần tử, giá trị 0</span>
<span class="kw">vector</span>&lt;<span class="kw">string</span>&gt; s = {<span class="str">"a"</span>, <span class="str">"b"</span>, <span class="str">"c"</span>};`)}

<h2>3. Thêm &amp; xóa phần tử</h2>
${code('cpp', `v.push_back(<span class="num">1</span>);    <span class="cmt">// thêm vào cuối (O(1) amortized)</span>
v.pop_back();       <span class="cmt">// xóa cuối (O(1))</span>
v.insert(v.begin() + <span class="num">1</span>, <span class="num">99</span>);  <span class="cmt">// chèn vào giữa (O(n))</span>
v.erase(v.begin() + <span class="num">1</span>);       <span class="cmt">// xóa vị trí 1 (O(n))</span>`)}

<h2>4. Truy cập &amp; size</h2>
${code('cpp', `v[<span class="num">0</span>];              <span class="cmt">// truy cập như mảng</span>
v.at(<span class="num">0</span>);           <span class="cmt">// có kiểm tra bounds (an toàn hơn)</span>
v.size();          <span class="cmt">// số phần tử</span>
v.empty();         <span class="cmt">// rỗng không?</span>`)}

<div class="callout good">
<b>Mẹo trong thi</b>
<ul>
<li>Dùng <code>vector&lt;int&gt;</code> thay <code>int a[100000]</code> — an toàn hơn</li>
<li><code>push_back</code> O(1) amortized — nhanh</li>
<li>Độ phức tạp: truy cập O(1), chèn/xóa giữa O(n)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Vector int, push_back, in ra

    return 0;
}`
};

// --- Bài 10.2: deque ---
LESSONS["10.2"] = {
  title: "Bài 10.2 — deque",
  objectives: [
    "Hiểu deque khác vector thế nào",
    "Biết cách thêm/xóa cả hai đầu",
    "Ứng dụng deque trong bài toán"
  ],
  content: `
<h1>deque</h1>

<h2>1. deque là gì?</h2>
<p><strong>deque</strong> (double-ended queue) cho phép thêm/xóa <strong>cả đầu và cuối</strong> đều O(1). Vector chỉ có cuối O(1).</p>

<h2>2. Cú pháp</h2>
${code('cpp', `#include &lt;deque&gt;
<span class="kw">deque</span>&lt;<span class="kw">int</span>&gt; d;

d.push_back(<span class="num">3</span>);   <span class="cmt">// thêm cuối O(1)</span>
d.push_front(<span class="num">1</span>);  <span class="cmt">// thêm đầu O(1)</span>
d.pop_back();      <span class="cmt">// xóa cuối O(1)</span>
d.pop_front();     <span class="cmt">// xóa đầu O(1)</span>`)}

<h2>3. So sánh vector vs deque</h2>
<table>
<tr><th>vector</th><th>deque</th></tr>
<tr><td>Truy cập index O(1)</td><td>Truy cập index O(1)</td></tr>
<tr><td>Thêm/xóa cuối O(1)</td><td>Thêm/xóa cả đầu &amp; cuối O(1)</td></tr>
<tr><td>Liên tục bộ nhớ</td><td>Khối nhỏ, có thể không liên tục</td></tr>
<tr><td>Nhẹ hơn (memory)</td><td>Nặng hơn (memory)</td></tr>
</table>

<h2>4. Ứng dụng</h2>
<ul>
<li>Cần thêm/xóa cả hai đầu → deque</li>
<li>Cần chỉ cuối → vector (nhanh hơn, tiết kiệm memory)</li>
</ul>

<div class="callout good">
<b>Mẹo</b>
Trong thi, đa số dùng <code>vector</code>. Dùng <code>deque</code> khi bài yêu cầu thêm/xóa cả hai đầu.
</div>
`,
  starterCode: `#include <iostream>
#include <deque>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    deque<int> d;
    d.push_back(1);
    d.push_front(0);
    d.push_back(2);
    for (int x : d) cout << x << " ";

    return 0;
}`
};

// --- Bài 10.3: stack ---
LESSONS["10.3"] = {
  title: "Bài 10.3 — stack",
  objectives: [
    "Hiểu stack là gì (LIFO)",
    "Biết cách dùng push/pop/top",
    "Ứng dụng stack trong bài toán"
  ],
  content: `
<h1>stack</h1>

<h2>1. stack là gì?</h2>
<p><strong>stack</strong> (ngăn xếp) — nguyên tắc <strong>LIFO</strong> (Last In, First Out). Chỉ thêm/xóa ở đầu (top).</p>

<h2>2. Cú pháp</h2>
${code('cpp', `#include &lt;stack&gt;
<span class="kw">stack</span>&lt;<span class="kw">int</span>&gt; st;

st.push(<span class="num">1</span>);   <span class="cmt">// thêm vào top</span>
st.push(<span class="num">2</span>);
st.push(<span class="num">3</span>);   <span class="cmt">// top = 3</span>

<span class="kw">int</span> t = st.top();  <span class="cmt">// xem top (không xóa) → 3</span>
st.pop();            <span class="cmt">// xóa top → top = 2</span>
st.empty();          <span class="cmt">// rỗng không?</span>`)}

<h2>3. Ứng dụng thực tế</h2>
<ul>
<li>Ngăn xếp gọi hàm (function call stack)</li>
<li>Undo/Redo (editor)</li>
<li>Kiểm tra ngoặc: <code>([)]</code> — stack</li>
<li>Depth-first search (DFS) không đệ quy</li>
</ul>

<h2>4. Ví dụ: kiểm tra ngoặc</h2>
${code('cpp', `<span class="kw">bool</span> <span class="fn">check</span>(<span class="kw">string</span> s) {
    <span class="kw">stack</span>&lt;<span class="kw">char</span>&gt; st;
    <span class="kw">for</span> (<span class="kw">char</span> c : s) {
        <span class="kw">if</span> (c == <span class="str">'('</span> || c == <span class="str">'['</span>) st.push(c);
        <span class="kw">else</span> {
            <span class="kw">if</span> (st.empty()) <span class="kw">return</span> <span class="kw">false</span>;
            <span class="kw">char</span> top = st.top(); st.pop();
            <span class="kw">if</span> ((c == <span class="str">')'</span> &amp;&amp; top != <span class="str">'('</span>) ||
                (c == <span class="str">']'</span> &amp;&amp; top != <span class="str">'['</span>)) <span class="kw">return</span> <span class="kw">false</span>;
        }
    }
    <span class="kw">return</span> st.empty();
}`)}

<div class="callout good">
<b>Mẹo</b>
Stack rất mạnh trong: kiểm tra ngoặc, DFS, biểu thức postfix, monotonic stack.
</div>
`,
  starterCode: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    cin >> s;
    // Kiểm tra ngoặc bằng stack

    return 0;
}`
};

// --- Bài 10.4: queue ---
LESSONS["10.4"] = {
  title: "Bài 10.4 — queue",
  objectives: [
    "Hiểu queue là gì (FIFO)",
    "Biết cách dùng push/pop/front",
    "Ứng dụng queue trong bài toán"
  ],
  content: `
<h1>queue</h1>

<h2>1. queue là gì?</h2>
<p><strong>queue</strong> (hàng đợi) — nguyên tắc <strong>FIFO</strong> (First In, First Out). Thêm cuối, xóa đầu.</p>

<h2>2. Cú pháp</h2>
${code('cpp', `#include &lt;queue&gt;
<span class="kw">queue</span>&lt;<span class="kw">int</span>&gt; q;

q.push(<span class="num">1</span>);  <span class="cmt">// thêm vào cuối</span>
q.push(<span class="num">2</span>);
q.push(<span class="num">3</span>);  <span class="cmt">// hàng đợi: [1, 2, 3]</span>

<span class="kw">int</span> f = q.front();  <span class="cmt">// xem đầu (không xóa) → 1</span>
q.pop();              <span class="cmt">// xóa đầu → hàng đợi: [2, 3]</span>
q.back();             <span class="cmt">// xem cuối → 3</span>`)}

<h2>3. Ứng dụng thực tế</h2>
<ul>
<li>Breadth-first search (BFS) — rất quan trọng</li>
<li>Hàng đợi in máy, hàng đợi mạng</li>
<li>Bài toán hàng đợi (waiting line)</li>
</ul>

<h2>4. Ví dụ: BFS đơn giản</h2>
${code('cpp', `#include &lt;queue&gt;
<span class="kw">void</span> <span class="fn">bfs</span>(<span class="kw">int</span> u, <span class="kw">int</span> n, <span class="kw">vector</span>&lt;<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt;&gt;&amp; adj) {
    <span class="kw">queue</span>&lt;<span class="kw">int</span>&gt; q;
    q.push(u);
    <span class="kw">while</span> (!q.empty()) {
        <span class="kw">int</span> v = q.front(); q.pop();
        cout &lt;&lt; v &lt;&lt; <span class="str">" "</span>;
        <span class="kw">for</span> (<span class="kw">int</span> to : adj[v]) {
            q.push(to);
        }
    }
}`)}

<div class="callout good">
<b>Mẹo</b>
Queue là công cụ chính của BFS. Khi nào bài yêu cầu "đi từ A đến B ngắn nhất" → dùng queue.
</div>
`,
  starterCode: `#include <iostream>
#include <queue>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    queue<int> q;
    q.push(1);
    q.push(2);
    q.push(3);
    while (!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }

    return 0;
}`
};

// --- Bài 10.5: priority_queue ---
LESSONS["10.5"] = {
  title: "Bài 10.5 — priority_queue",
  objectives: [
    "Hiểu priority_queue là gì (heap)",
    "Biết cách tạo priority_queue tăng/giảm",
    "Ứng dụng priority_queue trong bài toán"
  ],
  content: `
<h1>priority_queue</h1>

<h2>1. priority_queue là gì?</h2>
<p><strong>priority_queue</strong> là hàng đợi ưu tiên, thực hiện bằng <strong>heap</strong>. Phần tử "lớn nhất" luôn ở top. Thêm/xóa O(log n).</p>

<h2>2. Cú pháp</h2>
${code('cpp', `#include &lt;queue&gt;  <span class="cmt">// priority_queue có trong &lt;queue&gt;</span>
<span class="kw">priority_queue</span>&lt;<span class="kw">int</span>&gt; pq;  <span class="cmt">// Max-heap (mặc định)</span>

pq.push(<span class="num">3</span>);
pq.push(<span class="num">1</span>);
pq.push(<span class="num">5</span>);
cout &lt;&lt; pq.top();  <span class="cmt">// 5 (lớn nhất)</span>
pq.pop();           <span class="cmt">// xóa 5</span>`)}

<h2>3. Min-heap (ngược lại)</h2>
${code('cpp', `<span class="cmt">// Min-heap: phần tử nhỏ nhất ở top</span>
<span class="kw">priority_queue</span>&lt;<span class="kw">int</span>, <span class="kw">vector</span>&lt;<span class="kw">int</span>&gt;, <span class="kw">greater</span>&lt;<span class="kw">int</span>&gt;&gt; minheap;

minheap.push(<span class="num">3</span>);
minheap.push(<span class="num">1</span>);
minheap.push(<span class="num">5</span>);
cout &lt;&lt; minheap.top();  <span class="cmt">// 1 (nhỏ nhất)</span>`)}

<h2>4. priority_queue với struct/pair</h2>
${code('cpp', `<span class="cmt">// Max-heap pair: so thứ tự (first, second)</span>
<span class="kw">priority_queue</span>&lt;<span class="kw">pair</span>&lt;<span class="kw">int</span>,<span class="kw">int</span>&gt;&gt; pq;
pq.push({<span class="num">5</span>, <span class="num">2</span>});
pq.push({<span class="num">3</span>, <span class="num">9</span>});
cout &lt;&lt; pq.top().first;  <span class="cmt">// 5 (first lớn nhất)</span>`)}

<div class="callout good">
<b>Mẹo trong thi</b>
<ul>
<li><code>priority_queue&lt;int&gt;</code> — max-heap (mặc định)</li>
<li>Min-heap: <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code></li>
<li>Dùng cho: Dijkstra, chọn n phần tử nhỏ nhất, bài toán "gộp file", v.v.</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <queue>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    priority_queue<int> pq;
    pq.push(3);
    pq.push(1);
    pq.push(5);
    while (!pq.empty()) {
        cout << pq.top() << " ";
        pq.pop();
    }

    return 0;
}`
};

// --- Bài 10.6: Tổng kết chương 10 ---
LESSONS["10.6"] = {
  title: "Bài 10.6 — Tổng kết chương 10",
  objectives: [
    "Ôn tập vector, deque, stack, queue, priority_queue",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 10</h1>

<h2>Bảng so sánh cấu trúc dữ liệu STL</h2>
<table>
<tr><th>CSDL</th><th>Thêm đầu</th><th>Xóa đầu</th><th>Thêm cuối</th><th>Xóa cuối</th><th>Truy cập</th></tr>
<tr><td>vector</td><td>O(n)</td><td>O(n)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>
<tr><td>deque</td><td>O(1)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>
<tr><td>stack</td><td>—</td><td>pop O(1)</td><td>—</td><td>push O(1)</td><td>top O(1)</td></tr>
<tr><td>queue</td><td>pop O(1)</td><td>—</td><td>push O(1)</td><td>—</td><td>front O(1)</td></tr>
<tr><td>prio_q</td><td>pop O(log n)</td><td>—</td><td>push O(log n)</td><td>—</td><td>top O(1)</td></tr>
</table>

<h2>Khi nào dùng cái gì?</h2>
<ul>
<li><strong>vector</strong>: danh sách, mảng động — dùng nhiều nhất</li>
<li><strong>deque</strong>: thêm/xóa cả hai đầu</li>
<li><strong>stack</strong>: LIFO — kiểm tra ngoặc, DFS</li>
<li><strong>queue</strong>: FIFO — BFS</li>
<li><strong>priority_queue</strong>: cần lấy lớn/nhỏ nhất — Dijkstra, gộp file</li>
</ul>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Nhập n số, dùng vector + sort, in số lớn nhất</li>
<li>Dùng stack kiểm tra ngoặc cân bằng</li>
<li>Dùng queue duyệt đồ thị (BFS đơn giản)</li>
<li>Dùng priority_queue chọn 3 số nhỏ nhất trong mảng</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 10. Sang chương 11, chúng ta sẽ học về <strong>STL: set, map, priority_queue</strong>.
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp STL

    return 0;
}`
};
