// ============================================================
// CHƯƠNG 13: Đệ Quy & Quay Lui (6 bài)
// ============================================================

// --- Bài 13.1: Đệ quy cơ bản ---
LESSONS["13.1"] = {
  title: "Bài 13.1 — Đệ quy cơ bản",
  objectives: [
    "Hiểu khái niệm đệ quy và base case",
    "Viết các hàm đệ quy: giai thừa, Fibonacci",
    "Hiểu stack và giới hạn đệ quy"
  ],
  content: `
<h1>Đệ quy cơ bản</h1>

<h2>1. Đệ quy là gì?</h2>
<p><strong>Đệ quy</strong> là kỹ thuật trong đó một hàm gọi chính nó. Cần:</p>
<ul>
<li><strong>Base case</strong> (trường hợp dừng) — không gọi đệ quy nữa</li>
<li><strong>Recursive case</strong> (trường hợp đệ quy) — gọi lại với bài toán nhỏ hơn</li>
</ul>

<h2>2. Ví dụ: Giai thừa</h2>
<p>$n! = n \times (n-1)!$, với $0! = 1$</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">fact</span>(<span class="kw">long</span> <span class="kw">long</span> n) {
    <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;  <span class="cmt">// base case</span>
    <span class="kw">return</span> n * <span class="fn">fact</span>(n - <span class="num">1</span>);  <span class="cmt">// recursive case</span>
}`)}

<h2>3. Ví dụ: Fibonacci</h2>
<p>$F(n) = F(n-1) + F(n-2)$, với $F(1) = F(2) = 1$</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">fib</span>(<span class="kw">int</span> n) {
    <span class="kw">if</span> (n <= <span class="2</span>) <span class="kw">return</span> <span class="num">1</span>;  <span class="cmt">// base case</span>
    <span class="kw">return</span> <span class="fn">fib</span>(n - <span class="num">1</span>) + <span class="fn">fib</span>(n - <span class="num">2</span>);  <span class="cmt">// O(2^n) — rất chậm!</span>
}`)}

<h2>4. Stack frame &amp; giới hạn</h2>
<p>Mỗi lần gọi đệ quy, một <strong>stack frame</strong> được tạo trên heap stack. Stack thường giới hạn ~$10^6$ frame → đệ quy sâu hơn $10^6$ mức sẽ stack overflow.</p>

${code('cpp', `<span class="cmt">// Đệ quy sâu (rủi ro stack overflow):</span>
<span class="cmt">// fib(100000) sẽ tràn stack</span>

<span class="cmt">// Chuyển đệ quy thành lặp (dùng stack tự chứa hoặc quy nạp):</span>
<span class="kw">long</span> <span class="kw">long</span> <span class="fn">fibIter</span>(<span class="kw">int</span> n) {
    <span class="kw">if</span> (n <= <span class="num">2</span>) <span class="kw">return</span> <span class="num">1</span>;
    <span class="kw">long</span> <span class="kw">long</span> a = <span class="num">1</span>, b = <span class="num">1</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">3</span>; i <= n; i++) {
        <span class="kw">long</span> <span class="kw">long</span> c = a + b;
        a = b;
        b = c;
    }
    <span class="kw">return</span> b;
}`)}

<div class="callout bad">
<b>Lưu ý</b>
<ul>
<li>Fibonacci đệ quy đơn giản: $O(2^n)$ — không dùng khi n > 30</li>
<li>Dùng Fibonacci lặp hoặc ma trận để xử lý n lớn</li>
<li>Kiểm tra base case trước để tránh vòng lặp vô hạn</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết fact(), fibIter()

    return 0;
}`
};

// --- Bài 13.2: Đệ quy trên cấu trúc (mảng, cây) ---
LESSONS["13.2"] = {
  title: "Bài 13.2 — Đệ quy trên cấu trúc",
  objectives: [
    "Sử dụng đệ quy trên mảng (chia trị và trị)",
    "Đệ quy trên cây (DFS theo cây)",
    "Hiểu invariant trong đệ quy"
  ],
  content: `
<h1>Đệ quy trên cấu trúc</h1>

<h2>1. Chia trị và trị (Divide &amp; Conquer)</h2>
<p>Chia bài toán thành 2 (hoặc nhiều) phần con độc lập, giải từng phần, gộp kết quả.</p>

${code('cpp', `<span class="cmt">// Tìm max trong mảng bằng đệ quy (chia đôi)</span>
<span class="kw">int</span> <span class="fn">findMax</span>(<span class="kw">int</span> a[], <span class="kw">int</span> l, <span class="kw">int</span> r) {
    <span class="kw">if</span> (l == r) <span class="kw">return</span> a[l];  <span class="cmt">// base: 1 phần tử</span>
    <span class="kw">int</span> m = (l + r) / <span class="num">2</span>;
    <span class="kw">return</span> <span class="fn">max</span>(<span class="fn">findMax</span>(a, l, m),
             <span class="fn">findMax</span>(a, m + <span class="num">1</span>, r));  <span class="cmt">// gộp 2 nửa</span>
}`)}

<h2>2. Đệ quy trên cây (DFS)</h2>
<p>Duyệt cây nhị phân bằng đệ quy — mỗi node gọi đệ quy cho con trái rồi con phải.</p>

${code('cpp', `<span class="kw">struct</span> Node {
    <span class="kw">int</span> val;
    Node *left, *right;
};

<span class="cmt">// In preorder: root → left → right</span>
<span class="kw">void</span> <span class="fn">preorder</span>(Node* node) {
    <span class="kw">if</span> (!node) <span class="kw">return</span>;  <span class="cmt">// base case: null</span>
    <span class="kw">cout</span> &lt;&lt; node-&gt;val &lt;&lt; endl;  <span class="cmt">// thăm root</span>
    <span class="fn">preorder</span>(node-&gt;left);   <span class="cmt">// đệ quy trái</span>
    <span class="fn">preorder</span>(node-&gt;right);  <span class="cmt">// đệ quy phải</span>
}`)}

<h2>3. Invariant (điều bất biến)</h2>
<p>Trong đệ quy, giữ nguyên <strong>invariant</strong> (điều bất biến) tại mọi mức đệ quy để chứng minh tính đúng.</p>

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Đệ quy trên mảng: chia đôi → O(n) hoặc O(n log n) tùy thao tác gộp</li>
<li>Đệ quy trên cây: mỗi node xử lý O(1) → O(n) tổng (n = số node)</li>
<li>Khi đệ quy trên cây, nhớ kiểm tra null trước khi truy cập con</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int a[1000];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Đọc n và mảng a, gọi findMax

    return 0;
}`
};

// --- Bài 13.3: Quay lui (Backtracking) cơ bản ---
LESSONS["13.3"] = {
  title: "Bài 13.3 — Quay lui (Backtracking) cơ bản",
  objectives: [
    "Hiểu nguyên tắc quay lui: thử - kiểm tra - lùi",
    "Ứng dụng: in hoán vị, tổ hợp",
    "Hiểu pruning (cắt tỉa)"
  ],
  content: `
<h1>Quay lui (Backtracking) cơ bản</h1>

<h2>1. Nguyên tắc</h2>
<p>Quay lui là <strong>thử từng lựa chọn</strong>, nếu đúng thì tiếp tục, sai thì <strong>lùi lại</strong> và thử lựa chọn khác. Tương tự chơi cờ vua: thử nước đi, nếu thua thì rút lại.</p>

${code('cpp', `<span class="kw">bool</span> used[<span class="num">10</span>];  <span class="cmt">// dùng chưa?</span>

<span class="cmt">// In hoán vị của 1..n</span>
<span class="kw">void</span> <span class="fn">backtrack</span>(<span class="kw">int</span> n, <span class="kw">int</span> depth) {
    <span class="kw">if</span> (depth == n + <span class="num">1</span>) {  <span class="cmt">// in ra hoán vị</span>
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= n; i++) <span class="kw">cout</span> &lt;&lt; used[i] &lt;&lt; " ";
        <span class="kw">cout</span> &lt;&lt; endl;
        <span class="kw">return</span>;
    }
    <span class="kw">for</span> (<span class="kw">int</span> x = <span class="num">1</span>; x &lt;= n; x++) {
        <span class="kw">if</span> (!used[x]) {
            used[x] = <span class="kw">true</span>;  <span class="cmt">// thử</span>
            used[depth] = x;  <span class="cmt">// gán</span>
            <span class="fn">backtrack</span>(n, depth + <span class="num">1</span>);  <span class="cmt">// đệ quy</span>
            used[x] = <span class="kw">false</span>;  <span class="cmt">// lùi (un-try)</span>
        }
    }
}`)}

<h2>2. In tất cả tổ hợp k từ n</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">comb</span>(<span class="kw">int</span> n, <span class="kw">int</span> k, <span class="kw">int</span> start) {
    <span class="kw">if</span> (k == <span class="num">0</span>) {  <span class="cmt">// in tổ hợp hiện tại</span>
        <span class="kw">return</span>;
    }
    <span class="kw">for</span> (<span class="kw">int</span> i = start; i &lt;= n; i++) {
        <span class="kw">cout</span> &lt;&lt; i &lt;&lt; " ";
        <span class="fn">comb</span>(n, k - <span class="num">1</span>, i + <span class="num">1</span>);  <span class="cmt">// chọn i, tiếp từ i+1</span>
    }
}`)}

<h2>3. Pruning (cắt tỉa)</h2>
<p>Cắt tỉa giúp bỏ bớt nhánh không có cơ hội giải:</p>
<ul>
<li>Đề bài có ràng buộc (ví dụ: tổng &gt; limit) → cắt ngay khi vi phạm</li>
<li>Đề bài có tính đối xứng (ví dụ: tổ hợp không lặp) → chỉ duyệt 1 nhánh</li>
</ul>

${code('cpp', `<span class="cmt">// Tìm bộ 3 số trong mảng có tổng bằng x (3SUM - pruning)</span>
<span class="kw">void</span> <span class="fn">threeSum</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n, <span class="kw">int</span> x, <span class="kw">int</span> idx, <span class="kw">int</span> sum) {
    <span class="kw">if</sum == x &amp;&amp; idx == n) { <span class="cmt">// tìm thấy</span>
        <span class="kw">return</span>;
    }
    <span class="kw">if</span> (idx == n) <span class="kw">return</span>;
    <span class="kw">if</span> (sum &gt; x &amp;&amp; a[idx] &gt; <span class="num">0</span>) <span class="kw">return</span>;  <span class="cmt">// pruning: sum đã vượt</span>
    <span class="kw">for</span> (<span class="kw">int</span> i = idx; i &lt; n; i++) {
        <span class="fn">threeSum</span>(a, n, x, i + <span class="num">1</span>, sum + a[i]);  <span class="cmt">// chọn a[i]</span>
        <span class="fn">threeSum</span>(a, n, x, i + <span class="num">1</span>, sum);  <span class="cmt">// không chọn a[i]</span>
    }
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Backtracking = DFS trên cây lựa chọn</li>
<li>Luôn nhớ "un-try" (lùi lại) sau khi đệ quy</li>
<li>Pruning càng sớm càng hiệu quả</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

bool used[10];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // In tất cả hoán vị của 1..n

    return 0;
}`
};

// --- Bài 13.4: Quay lui: N-Queen ---
LESSONS["13.4"] = {
  title: "Bài 13.4 — N-Queen (Quay lui kinh điển)",
  objectives: [
    "Giải bài toán N-Queen bằng quay lui",
    "Tối ưu với tập hợp (set) để kiểm tra O(1)",
    "Hiểu cách áp dụng vào bài toán thực tế"
  ],
  content: `
<h1>N-Queen (Quay lui kinh điển)</h1>

<h2>1. Đề bài</h2>
<p>Đặt N quân hậu trên bàn cờ N×N sao cho không quân nào tấn công quân nào (không cùng hàng, cột, hoặc đường chéo).</p>

<h2>2. Code</h2>
${code('cpp', `<span class="kw">int</span> n, ans = <span class="num">0</span>;
<span class="kw">bool</span> col[<span class="num">15</span>], diag1[<span class="num">30</span>], diag2[<span class="num">30</span>];
<span class="kw">int</span> queen[<span class="num">15</span>];  <span class="cmt">// queen[row] = col</span>

<span class="kw">void</span> <span class="fn">solve</span>(<span class="kw">int</span> row) {
    <span class="kw">if</span> (row == n) {
        ans++;
        <span class="kw">return</span>;
    }
    <span class="kw">for</span> (<span class="kw">int</span> c = <span class="num">0</span>; c &lt; n; c++) {
        <span class="kw">int</span> d1 = row + c, d2 = row - c + n;  <span class="cmt">// chỉ số đường chéo</span>
        <span class="kw">if</span> (!col[c] &amp;&amp; !diag1[d1] &amp;&amp; !diag2[d2]) {
            col[c] = diag1[d1] = diag2[d2] = <span class="kw">true</span>;
            queen[row] = c;
            <span class="fn">solve</span>(row + <span class="num">1</span>);
            col[c] = diag1[d1] = diag2[d2] = <span class="kw">false</span>;
        }
    }
}`)}

<h2>3. Kết quả cho N = 1 đến 8</h2>
<table>
<tr><th>N</th><th>Số cách</th></tr>
<tr><td>1</td><td>1</td></tr>
<tr><td>4</td><td>2</td></tr>
<tr><td>5</td><td>10</td></tr>
<tr><td>6</td><td>4</td></tr>
<tr><td>7</td><td>40</td></tr>
<tr><td>8</td><td>92</td></tr>
</table>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Kiểm tra chéo: d1 = row + col (đường chéo ↘), d2 = row - col (đường chéo ↙)</li>
<li>Dùng set thay array nếu n lớn (n &gt; 1000)</li>
<li>Pruning: nếu col[c] đã dùng thì bỏ qua ngay → tiết kiệm thời gian</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int n, ans;
bool col[15], diag1[30], diag2[30];

void solve(int row) {
    if (row == n) { ans++; return; }
    for (int c = 0; c < n; c++) {
        int d1 = row + c, d2 = row - c + n;
        if (!col[c] &amp;&amp; !diag1[d1] &amp;&amp; !diag2[d2]) {
            col[c] = diag1[d1] = diag2[d2] = true;
            solve(row + 1);
            col[c] = diag1[d1] = diag2[d2] = false;
        }
    }
}

int main(){
    cin &gt;&gt; n;
    solve(0);
    cout &lt;&lt; ans &lt;&lt; endl;
    return 0;
}`
};

// --- Bài 13.5: DFS &amp; BFS trên cây ---
LESSONS["13.5"] = {
  title: "Bài 13.5 — DFS &amp; BFS trên cây",
  objectives: [
    "Đệ quy DFS (dùng đệ quy) và BFS (dùng hàng đợi)",
    "Ứng dụng: tìm đường đi, tính độ cao, kiểm tra liên thông",
    "Hiểu khác biệt DFS và BFS"
  ],
  content: `
<h1>DFS &amp; BFS trên cây</h1>

<h2>1. DFS (Depth-First Search) bằng đệ quy</h2>
<p>DFS đi <strong>sâu trước</strong>: duyệt hết một nhánh trước khi quay lại. Dùng đệ quy tự nhiên.</p>

${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; adj[<span class="num">100005</span>];  <span class="cmt">// danh sách kề</span>
<span class="kw">bool</span> visited[<span class="num">100005</span>];

<span class="kw">void</span> <span class="fn">dfs</span>(<span class="kw">int</span> u) {
    visited[u] = <span class="kw">true</span>;
    <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
        <span class="kw">if</span> (!visited[v]) {
            <span class="fn">dfs</span>(v);  <span class="cmt">// đệ quy đi sâu</span>
        }
    }
}`)}

<h2>2. BFS (Breadth-First Search) bằng hàng đợi</h2>
<p>BFS duyệt <strong>ngang</strong>: xử lý hết tầng hiện tại trước khi xuống tầng sau. Dùng queue.</p>

${code('cpp', `<span class="kw">queue</span>&lt;<span class="kw">int</span>&gt; q;
<span class="kw">int</span> dist[<span class="num">100005</span>];  <span class="cmt">// khoảng cách từ node gốc</span>

<span class="kw">void</span> <span class="fn">bfs</span>(<span class="kw">int</span> start) {
    q.push(start);
    dist[start] = <span class="num">0</span>;
    visited[start] = <span class="kw">true</span>;

    <span class="kw">while</span> (!q.empty()) {
        <span class="kw">int</span> u = q.front(); q.pop();
        <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
            <span class="kw">if</span> (!visited[v]) {
                visited[v] = <span class="kw">true</span>;
                dist[v] = dist[u] + <span class="num">1</span>;  <span class="cmt">// BFS = ngắn nhất trên cây</span>
                q.push(v);
            }
        }
    }
}`)}

<h2>3. So sánh DFS vs BFS</h2>
<table>
<tr><th></th><th>DFS (đệ quy)</th><th>BFS (queue)</th></tr>
<tr><td>Kỹ thuật</td><td>Stack (ngầm)</td><td>Queue (hiển thị)</td></tr>
<tr><td>Đi</td><td>Sâu trước</td><td>Ngang (theo tầng)</td></tr>
<tr><td>Độ phức tạp</td><td>O(V + E)</td><td>O(V + E)</td></tr>
<tr><td>Ứng dụng</td><td>Kiểm tra cycle, topological sort</td><td>Đường đi ngắn nhất (unweighted)</td></tr>
</table>

<h2>4. DFS lặp (không đệ quy)</h2>
<p>Tránh stack overflow khi n lớn — dùng stack tự chứa:</p>

${code('cpp', `<span class="kw">void</span> <span class="fn">dfsIterative</span>(<span class="kw">int</span> start) {
    <span class="kw">stack</span>&lt;<span class="kw">int</span>&gt; st;
    st.push(start);
    visited[start] = <span class="kw">true</span>;

    <span class="kw">while</span> (!st.empty()) {
        <span class="kw">int</span> u = st.top(); st.pop();
        <span class="kw">cout</span> &lt;&lt; u &lt;&lt; " ";
        <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
            <span class="kw">if</span> (!visited[v]) {
                visited[v] = <span class="kw">true</span>;
                st.push(v);
            }
        }
    }
}`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>DFS đệ quy: dễ viết nhưng stack overflow khi n &gt; 10^5 (dùng DFS lặp thay)</li>
<li>BFS: khoảng cách trong cây = số layer (nhanh nhất)</li>
<li>Kiểm tra cycle: DFS + visited 2 trạng thái (0: chưa thăm, 1: đang xử lý, 2: xong)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <queue>
#include <stack>
using namespace std;

int n, m;
vector&lt;int&gt; adj[100005];
bool visited[100005];
int dist[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    cin &gt;&gt; n &gt;&gt; m;
    for (int i = 0; i < m; i++) {
        int u, v;
        cin &gt;&gt; u &gt;&gt; v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    // BFS từ node 1, in ra khoảng cách tới các node

    return 0;
}`
};

// --- Bài 13.6: Tổng kết chương 13 ---
LESSONS["13.6"] = {
  title: "Bài 13.6 — Tổng kết chương 13",
  objectives: [
    "Ôn tập đệ quy, quay lui, DFS, BFS",
    "Nhận diện bài toán: khi nào dùng quay lui vs DFS",
    "Bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 13: Đệ Quy &amp; Quay Lui</h1>

<h2>1. Bảng tổng kết</h2>
<table>
<tr><th>Kỹ thuật</th><th>Ứng dụng</th><th>Độ phức tạp</th></tr>
<tr><td>Đệ quy cơ bản</td><td>Giai thừa, Fibonacci, Merge Sort</td><td>Tùy bài</td></tr>
<tr><td>Quay lui (backtracking)</td><td>Hoán vị, N-Queen, 3SUM</td><td>O(n!) hoặc O(2^n)</td></tr>
<tr><td>DFS (đệ quy)</td><td>Duyệt đồ thị, kiểm tra cycle</td><td>O(V + E)</td></tr>
<tr><td>BFS (queue)</td><td>Đường đi ngắn nhất, layer</td><td>O(V + E)</td></tr>
<tr><td>DFS (lặp)</td><td>Tránh stack overflow khi n lớn</td><td>O(V + E)</td></tr>
</table>

<h2>2. Cách nhận diện bài toán</h2>
<ul>
<li><strong>Quay lui</strong>: đề bài yêu cầu in ra <strong>tất cả</strong> cấu hình (hoán vị, tổ hợp, subset...)</li>
<li><strong>DFS</strong>: duyệt hết một nhánh, kiểm tra liên thông, topological sort</li>
<li><strong>BFS</strong>: tìm đường đi <strong>ngắn nhất</strong> (unweighted graph), đếm tầng</li>
</ul>

<h2>3. Bài tập tổng hợp</h2>
<ol>
<li>Đếm số đường đi từ A đến B trong cây (DFS)</li>
<li>Tìm đường đi ngắn nhất từ A đến B (BFS + queue)</li>
<li>Đặt N-Queen trên bàn cờ N×N (Backtracking)</li>
<li>Kiểm tra cycle trong đồ thị có hướng (DFS 2 trạng thái)</li>
</ol>

<h2>4. Chuyển tiếp</h2>
<p>Từ chương 14, ta sẽ học <strong>Quy hoạch động (DP)</strong> — kỹ thuật ghi nhớ để tránh tính lại các trạng thái lặp.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Hoàn thành chương 13. Sang chương 14: Quy hoạch động cơ bản.
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
using namespace std;

int n, m;
vector&lt;int&gt; adj[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    cin &gt;&gt; n &gt;&gt; m;
    for (int i = 0; i < m; i++) {
        int u, v;
        cin &gt;&gt; u &gt;&gt; v;
        adj[u].push_back(v);
    }

    // Bài tập tổng hợp

    return 0;
}`
};
