// ============================================================
// CHƯƠNG 16: Đồ thị (6 bài)
// ============================================================

// --- Bài 16.1: Giới thiệu đồ thị & DFS/BFS ---
LESSONS["16.1"] = {
  title: "Bài 16.1 — Giới thiệu đồ thị: biểu diễn, DFS, BFS",
  objectives: [
    "Hiểu đồ thị: đỉnh, cạnh, hướng/vô hướng, trọng số",
    "Biểu diễn: danh sách kề và ma trận kề",
    "DFS và BFS trên đồ thị"
  ],
  content: `
<h1>Đồ thị: biểu diễn, DFS, BFS</h1>

<h2>1. Đồ thị là gì?</h2>
<p>Đồ thị G = (V, E) gồm tập đỉnh V và tập cạnh E.</p>
<ul>
<li><strong>Vô hướng</strong>: cạnh u-v đi được cả 2 hướng</li>
<li><strong>Có hướng</strong>: cạnh u→v chỉ đi một chiều</li>
<li><strong>Có trọng số</strong>: mỗi cạnh có trọng số w (khoảng cách, chi phí...)</li>
</ul>

<h2>2. Biểu diễn đồ thị</h2>
<h3>Danh sách kề (Adjacency List)</h3>
${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; adj[<span class="num">100005</span>];  <span class="cmt">// adj[u] chứa các đỉnh kề u</span>
<span class="cmt">// Thêm cạnh u-v: adj[u].push_back(v); adj[v].push_back(u); (vô hướng)</span>`)}

<h3>Ma trận kề</h3>
${code('cpp', `<span class="kw">int</span> adj[<span class="num">505</span>][<span class="num">505</span>];  <span class="cmt">// adj[u][v] = 1 nếu có cạnh, 0 nếu không</span>
<span class="cmt">// Dùng khi n nhỏ (≤500), tra cứu O(1)</span>`)}

<table>
<tr><th></th><th>Danh sách kề</th><th>Ma trận kề</th></tr>
<tr><td>Bộ nhớ</td><td>O(V + E)</td><td>O(V^2)</td></tr>
<tr><td>Duyệt kề u</td><td>O(deg(u))</td><td>O(V)</td></tr>
<tr><td>Tra cứu cạnh u-v</td><td>O(deg(u))</td><td>O(1)</td></tr>
</table>

<h2>3. DFS trên đồ thị</h2>
${code('cpp', `<span class="kw">bool</span> visited[<span class="num">100005</span>];

<span class="kw">void</span> <span class="fn">dfs</span>(<span class="kw">int</span> u) {
    visited[u] = <span class="kw">true</span>;
    <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
        <span class="kw">if</span> (!visited[v]) <span class="fn">dfs</span>(v);
    }
}`)}

<h2>4. BFS trên đồ thị</h2>
${code('cpp', `<span class="kw">queue</span>&lt;<span class="kw">int</span>&gt; q;
<span class="kw">int</span> dist[<span class="num">100005</span>];

<span class="kw">void</span> <span class="fn">bfs</span>(<span class="kw">int</span> start) {
    q.push(start);
    dist[start] = <span class="num">0</span>;
    visited[start] = <span class="kw">true</span>;
    <span class="kw">while</span> (!q.empty()) {
        <span class="kw">int</span> u = q.front(); q.pop();
        <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
            <span class="kw">if</span> (!visited[v]) {
                visited[v] = <span class="kw">true</span>;
                dist[v] = dist[u] + <span class="num">1</span>;
                q.push(v);
            }
        }
    }
}`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>DFS: dùng để kiểm tra liên thông, tìm cycle, topological sort</li>
<li>BFS: đường đi ngắn nhất trên đồ thị vô trọng số</li>
<li>Đồ thị có nhiều thành phần liên thông: gọi DFS/BFS từ mỗi đỉnh chưa thăm</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector&lt;int&gt; adj[100005];
bool visited[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m; cin >> n >> m;
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // DFS/BFS từ đỉnh 1

    return 0;
}`
};

// --- Bài 16.2: Dijkstra (đường đi ngắn nhất) ---
LESSONS["16.2"] = {
  title: "Bài 16.2 — Dijkstra: đường đi ngắn nhất (có trọng số)",
  objectives: [
    "Hiểu Dijkstra trên đồ thị có trọng số không âm",
    "Dùng priority_queue để tối ưu",
    "Độ phức tạp O((V+E) log V)"
  ],
  content: `
<h1>Dijkstra</h1>

<h2>1. Đề bài</h2>
<p>Đồ thị có trọng số không âm. Tìm đường đi ngắn nhất từ đỉnh nguồn s đến tất cả các đỉnh khác.</p>

<h2>2. Code Dijkstra</h2>
${code('cpp', `<span class="kw">typedef</span> <span class="kw">pair</span>&lt;<span class="kw">long</span> <span class="kw">long</span>, <span class="kw">int</span>&gt; pli;  <span class="cmt">// (khoảng cách, đỉnh)</span>
<span class="kw">const</span> <span class="kw">long</span> <span class="kw">long</span> INF = <span class="num">1e18</span>;

<span class="kw">void</span> <span class="fn">dijkstra</span>(<span class="kw">int</span> s, <span class="kw">int</span> n) {
    <span class="kw">vector</span>&lt;<span class="kw">long</span> <span class="kw">long</span>&gt; dist(n + <span class="num">1</span>, INF);
    <span class="kw">priority</span>_<span class="kw">queue</span>&lt;pli, <span class="kw">vector</span>&lt;pli&gt;, <span class="kw">greater</span>&lt;pli&gt;&gt; pq;

    dist[s] = <span class="num">0</span>;
    pq.push({<span class="num">0</span>, s});

    <span class="kw">while</span> (!pq.empty()) {
        <span class="kw">auto</span> [d, u] = pq.top(); pq.pop();
        <span class="kw">if</span> (d > dist[u]) <span class="kw">continue</span>;  <span class="cmt">// bài lỗi thời, bỏ qua</span>
        <span class="kw">for</span> (<span class="kw">auto</span> [v, w] : adj[u]) {
            <span class="kw">if</span> (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
}`)}

<h2>3. Lưu ý</h2>
<ul>
<li>Chỉ dùng khi <strong>trọng số không âm</strong> (có trọng số âm → Bellman-Ford)</li>
<li>Dùng <code>priority_queue</code> với <code>greater</code> để lấy đỉnh có khoảng cách nhỏ nhất</li>
<li>Kiểm tra <code>d > dist[u]</code> để bỏ qua entry cũ trong heap</li>
</ul>

<h2>4. Biến thể</h2>
<ul>
<li>Đường đi ngắn nhất từ s đến t: dừng khi pop t</li>
<li>Đường đi ngắn nhất giữa mọi cặp: Floyd-Warshall (chương sau)</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>adj[u] lưu <code>pair&lt;int, int&gt;</code> = (đỉnh kề, trọng số)</li>
<li>INF lớn enough: 1e18 với long long</li>
<li>Đồ thị không liên thông → một số đỉnh dist = INF</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

typedef pair&lt;long long, int&gt; pli;
vector&lt;pair&lt;int, int&gt;&gt; adj[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s; cin >> n >> m >> s;
    for (int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }
    // Dijkstra từ s

    return 0;
}`
};

// --- Bài 16.3: Floyd-Warshall (mọi cặp) ---
LESSONS["16.3"] = {
  title: "Bài 16.3 — Floyd-Warshall: đường đi ngắn nhất mọi cặp",
  objectives: [
    "Hiểu Floyd-Warshall: dp[k][i][j] qua đỉnh trung gian k",
    "Triple loop O(n^3)",
    "Phát hiện chu trình âm"
  ],
  content: `
<h1>Floyd-Warshall</h1>

<h2>1. Đề bài</h2>
<p>Tìm đường đi ngắn nhất giữa <strong>mọi cặp</strong> đỉnh trong đồ thị có trọng số (có thể âm, không có chu trình âm).</p>

<h2>2. Code</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> dist[<span class="num">505</span>][<span class="num">505</span>];

<span class="cmt">// Khởi tạo: dist[i][j] = trọng số cạnh i-j, INF nếu không có cạnh, dist[i][i] = 0</span>

<span class="kw">for</span> (<span class="kw">int</span> k = <span class="num">1</span>; k <= n; k++) {        <span class="cmt">// đỉnh trung gian</span>
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
        <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j <= n; j++) {
            <span class="kw">if</span> (dist[i][k] < INF &amp;&amp; dist[k][j] < INF) {
                dist[i][j] = <span class="fn">min</span>(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }
}`)}

<h2>3. Độ phức tạp</h2>
<ul>
<li>O(n^3) thời gian, O(n^2) bộ nhớ</li>
<li>n ≤ 400~500 là giới hạn thực tế</li>
</ul>

<h2>4. Phát hiện chu trình âm</h2>
<p>Sau Floyd, nếu <code>dist[i][i] < 0</code> → có chu trình âm đi qua i.</p>

<h2>5. So sánh Dijkstra vs Floyd</h2>
<table>
<tr><th></th><th>Dijkstra</th><th>Floyd-Warshall</th></tr>
<tr><td>Từ nguồn</td><td>1 đỉnh</td><td>Mọi cặp</td></tr>
<tr><td>Trọng số âm</td><td>Không</td><td>Có (không chu trình âm)</td></tr>
<tr><td>Độ phức tạp</td><td>O((V+E) log V)</td><td>O(V^3)</td></tr>
<tr><td>n giới hạn</td><td>~10^5</td><td>~400</td></tr>
</table>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Floyd ngắn, dễ ghi nhớ, dùng khi n nhỏ và cần mọi cặp</li>
<li>Khởi tạo dist[i][i] = 0, dist[i][j] = INF nếu i≠j không có cạnh trực tiếp</li>
<li>Kiểm tra tràn: dist[i][k] + dist[k][j] có thể vượt INF → kiểm tra < INF trước khi cộng</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

long long dist[505][505];
const long long INF = 1e18;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m; cin >> n >> m;
    // Khởi tạo dist, chạy Floyd-Warshall

    return 0;
}`
};

// --- Bài 16.4: Prim & Kruskal (cây khung nhỏ nhất) ---
LESSONS["16.4"] = {
  title: "Bài 16.4 — Prim & Kruskal: cây khung nhỏ nhất (MST)",
  objectives: [
    "Hiểu MST: nối hết đỉnh, tổng trọng số nhỏ nhất",
    "Prim: O(E log V) với priority_queue",
    "Kruskal: O(E log E) với DSU (disjoint set union)"
  ],
  content: `
<h1>Cây khung nhỏ nhất (MST)</h1>

<h2>1. Đề bài</h2>
<p>Đồ thị liên thông có trọng số. Chọn n-1 cạnh để nối tất cả n đỉnh, tổng trọng số nhỏ nhất, không tạo chu trình.</p>

<h2>2. Kruskal (dùng DSU)</h2>
${code('cpp', `<span class="kw">struct</span> Edge {
    <span class="kw">int</span> u, v, w;
    <span class="kw">bool</span> <span class="kw">operator</span>&lt;(<span class="kw">const</span> Edge&amp; o) <span class="kw">const</span> { <span class="kw">return</span> w < o.w; }
};

<span class="kw">int</span> parent[<span class="num">100005</span>];
<span class="kw">int</span> <span class="fn">find</span>(<span class="kw">int</span> x) { <span class="kw">return</span> parent[x] == x ? x : parent[x] = <span class="fn">find</span>(parent[x]); }
<span class="kw">bool</span> <span class="fn">unite</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    a = <span class="fn">find</span>(a); b = <span class="fn">find</span>(b);
    <span class="kw">if</span> (a == b) <span class="kw">return</span> <span class="kw">false</span>;
    parent[a] = b;
    <span class="kw">return</span> <span class="kw">true</span>;
}

<span class="kw">long</span> <span class="kw">long</span> <span class="fn">kruskal</span>(<span class="kw">vector</span>&lt;Edge&gt;&amp; edges, <span class="kw">int</span> n) {
    <span class="kw">sort</span>(edges.begin(), edges.end());  <span class="cmt">// theo trọng số tăng dần</span>
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) parent[i] = i;
    <span class="kw">long</span> <span class="kw">long</span> total = <span class="num">0</span>;
    <span class="kw">for</span> (auto [u, v, w] : edges) {
        <span class="kw">if</span> (<span class="fn">unite</span>(u, v)) total += w;
    }
    <span class="kw">return</span> total;
}`)}

<h2>3. Prim (dùng priority_queue)</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">prim</span>(<span class="kw">int</span> start, <span class="kw">int</span> n) {
    <span class="kw">priority</span>_<span class="kw">queue</span>&lt;pli, <span class="kw">vector</span>&lt;pli&gt;, <span class="kw">greater</span>&lt;pli&gt;&gt; pq;
    <span class="kw">vector</span>&lt;<span class="kw">bool</span>&gt; inMST(n + <span class="num">1</span>, <span class="kw">false</span>);
    pq.push({<span class="num">0</span>, start});
    <span class="kw">long</span> <span class="kw">long</span> total = <span class="num">0</span>;

    <span class="kw">while</span> (!pq.empty()) {
        <span class="kw">auto</span> [w, u] = pq.top(); pq.pop();
        <span class="kw">if</span> (inMST[u]) <span class="kw">continue</span>;
        inMST[u] = <span class="kw">true</span>;
        total += w;
        <span class="kw">for</span> (auto [v, weight] : adj[u]) {
            <span class="kw">if</span> (!inMST[v]) pq.push({weight, v});
        }
    }
    <span class="kw">return</span> total;
}`)}

<h2>4. So sánh</h2>
<table>
<tr><th></th><th>Kruskal</th><th>Prim</th></tr>
<tr><td>Cấu trúc</td><td>DSU + sort cạnh</td><td>Priority queue + đỉnh</td></tr>
<tr><td>Độ phức tạp</td><td>O(E log E)</td><td>O(E log V)</td></tr>
<tr><td>Dễ viết</td><td>Rất dễ (nếu có DSU)</td><td>Trung bình</td></tr>
</table>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Kruskal: dễ viết hơn, phổ biến hơn trong thi</li>
<li>Prim: tốt hơn khi đồ thị đặc dense (nhiều cạnh)</li>
<li>MST kết quả không nhất định duy nhất, nhưng tổng trọng số là duy nhất</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { int u, v, w; };
int parent[100005];
int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m; cin >> n >> m;
    vector&lt;Edge&gt; edges(m);
    for (int i = 0; i < m; i++) cin >> edges[i].u >> edges[i].v >> edges[i].w;
    // Viết Kruskal

    return 0;
}`
};

// --- Bài 16.5: Topological Sort & SCC ---
LESSONS["16.5"] = {
  title: "Bài 16.5 — Topological Sort & Strongly Connected Components",
  objectives: [
    "Topological sort trên DAG (đồ thị vô chu trình)",
    "Kahn's algorithm (BFS) và DFS-based",
    "SCC: Kosaraju hoặc Tarjan"
  ],
  content: `
<h1>Topological Sort & SCC</h1>

<h2>1. Topological Sort</h2>
<p>Xếp đỉnh của DAG sao cho mọi cạnh u→v có u đứng trước v. Dùng để lập lịch công việc có phụ thuộc.</p>

<h2>2. Kahn's algorithm (BFS)</h2>
${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; <span class="fn">topoSort</span>(<span class="kw">int</span> n) {
    <span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; indeg(n + <span class="num">1</span>, <span class="num">0</span>);
    <span class="kw">for</span> (<span class="kw">int</span> u = <span class="num">1</span>; u <= n; u++)
        <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) indeg[v]++;

    <span class="kw">queue</span>&lt;<span class="kw">int</span>&gt; q;
    <span class="kw">for</span> (<span class="kw">int</span> u = <span class="num">1</span>; u <= n; u++)
        <span class="kw">if</span> (indeg[u] == <span class="num">0</span>) q.push(u);

    <span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; order;
    <span class="kw">while</span> (!q.empty()) {
        <span class="kw">int</span> u = q.front(); q.pop();
        order.push_back(u);
        <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
            <span class="kw">if</span> (--indeg[v] == <span class="num">0</span>) q.push(v);
        }
    }
    <span class="kw">return</span> order;  <span class="cmt">// nếu order.size() != n → có chu trình</span>
}`)}

<h2>3. Strongly Connected Components (SCC)</h2>
<p>SCC = tập hợp đỉnh mà mọi cặp đều đi luyến nhau (đồ thị có hướng).</p>

${code('cpp', `<span class="cmt">// Kosaraju: 2 lần DFS</span>
<span class="cmt">// 1. DFS trên đồ thị gốc, ghi lại thứ tự ra (post-order)</span>
<span class="cmt">// 2. DFS trên đồ thị ngược theo thứ tự ra ngược → mỗi cây là 1 SCC</span>`)}

<h2>4. Ứng dụng</h2>
<ul>
<li>Topological sort: lập lịch, chuẩn hóa đánh giá công thức</li>
<li>SCC: rút gọn đồ thị thành DAG của các SCC (component graph)</li>
<li>2-SAT: giải bằng SCC</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Kahn's algorithm dễ hơn DFS-based topological sort</li>
<li>Nếu topo sort không lấy hết n đỉnh → đồ thị có chu trình</li>
<li>SCC dùng Kosaraju dễ ghi nhớ hơn Tarjan</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector&lt;int&gt; adj[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m; cin >> n >> m;
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
    }
    // Topological sort (Kahn)

    return 0;
}`
};

// --- Bài 16.6: Tổng kết chương 16 ---
LESSONS["16.6"] = {
  title: "Bài 16.6 — Tổng kết chương 16",
  objectives: [
    "Ôn tập biểu diễn, DFS/BFS, Dijkstra, Floyd, MST, topo sort, SCC",
    "Nhận diện bài toán đồ thị",
    "Bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 16: Đồ thị</h1>

<h2>1. Bảng tổng kết</h2>
<table>
<tr><th>Kỹ thuật</th><th>Ứng dụng</th><th>Độ phức tạp</th></tr>
<tr><td>DFS/BFS</td><td>Duyệt, liên thông, đường ngắn nhất (unweighted)</td><td>O(V + E)</td></tr>
<tr><td>Dijkstra</td><td>Đường ngắn nhất 1 nguồn, trọng số không âm</td><td>O((V+E) log V)</td></tr>
<tr><td>Floyd-Warshall</td><td>Đường ngắn nhất mọi cặp</td><td>O(V^3)</td></tr>
<tr><td>Kruskal / Prim</td><td>Cây khung nhỏ nhất</td><td>O(E log E) / O(E log V)</td></tr>
<tr><td>Topological sort</td><td>Lập lịch DAG, phát hiện chu trình</td><td>O(V + E)</td></tr>
<tr><td>SCC</td><td>Trung lập fortemente liên thông</td><td>O(V + E)</td></tr>
</table>

<h2>2. Cách nhận diện bài đồ thị</h2>
<ul>
<li><strong>Đường đi ngắn nhất + trọng số không âm</strong> → Dijkstra</li>
<li><strong>Đường đi ngắn nhất mọi cặp + n nhỏ</strong> → Floyd</li>
<li><strong>N nối tất cả, tổng trọng số nhỏ nhất</strong> → Kruskal/Prim</li>
<li><strong>Công việc có thứ tự phải làm trước</strong> → Topological sort</li>
<li><strong>Nhóm đỉnh đi luyến nhau</strong> → SCC</li>
</ul>

<h2>3. Bài tập tổng hợp</h2>
<ol>
<li>DFS/BFS từ đỉnh 1, in khoảng cách tới các đỉnh (BFS unweighted)</li>
<li>Dijkstra từ nguồn s đến t</li>
<li>Kruskal tìm MST tổng trọng số</li>
<li>Topological sort n công việc có phụ thuộc</li>
</ol>

<h2>4. Chuyển tiếp</h2>
<p>Chương 17: <strong>Hình học &amp; số học</strong> — tích vectơ, tích lũy, UCLN/BCNN, số nguyên tố, hiệu chính phương, CRT.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Hoàn thành chương 16. Sang chương 17 (chương cuối): Hình học &amp; số học.
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp đồ thị

    return 0;
}`
};
