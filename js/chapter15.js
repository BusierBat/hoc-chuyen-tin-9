// ============================================================
// CHƯƠNG 15: Quy hoạch động nâng cao (6 bài)
// ============================================================

// --- Bài 15.1: DP trên khoảng (Interval DP) ---
LESSONS["15.1"] = {
  title: "Bài 15.1 — DP trên khoảng (Interval DP)",
  objectives: [
    "Hiểu DP trên khoảng: dp[l][r] cho đoạn từ l đến r",
    "Bài toán: nhân ma trận / bọc thẻ",
    "Transition: chia đoạn tại k"
  ],
  content: `
<h1>DP trên khoảng (Interval DP)</h1>

<h2>1. Đề bài</h2>
<p>Cho n số trên hàng. Mỗi lần lấy hai số liền kề, cộng chúng, chi phí = tổng hai số. Tìm chi phí nhỏ nhất để gộp hết thành 1 số.</p>

<h2>2. DP trạng thái</h2>
<p><code>dp[l][r]</code> = chi phí nhỏ nhất để gộp đoạn từ l đến r thành 1 số.</p>

<h2>3. Transition</h2>
${code('cpp', `<span class="cmt">// dp[l][r] = min(dp[l][k] + dp[k+1][r] + cost(l, r))</span>
<span class="cmt">// chia đoạn [l, r] thành [l, k] và [k+1, r], rồi gộp 2 phần</span>

<span class="kw">for</span> (<span class="kw">int</span> len = <span class="num">2</span>; len <= n; len++) {        <span class="cmt">// độ dài đoạn</span>
    <span class="kw">for</span> (<span class="kw">int</span> l = <span class="num">1</span>; l + len - <span class="num">1</span> <= n; l++) {
        <span class="kw">int</span> r = l + len - <span class="num">1</span>;
        dp[l][r] = <span class="num">INF</span>;
        <span class="kw">for</span> (<span class="kw">int</span> k = l; k < r; k++) {
            <span class="cmt">// chia tại k: [l, k] và [k+1, r]</span>
            <span class="kw">long</span> <span class="kw">long</span> cost = dp[l][k] + dp[k + <span class="num">1</span>][r] + (prefix[r] - prefix[l - <span class="num">1</span>]);
            dp[l][r] = <span class="fn">min</span>(dp[l][r], cost);
        }
    }
}`)}

<h2>4. Độ phức tạp</h2>
<ul>
<li>Trạng thái: O(n^2) khoảng</li>
<li>Transition: O(n) cho mỗi khoảng → tổng O(n^3)</li>
<li>n ≤ 400~500 là đủ cho O(n^3)</li>
</ul>

<h2>5. Biến thể</h2>
<ul>
<li>Nhân ma trận chain: dp[i][j] = số phép nhân ít nhất</li>
<li>Bọc thẻ (Stone Merge): gộp dải thẻ, chi phí = tổng</li>
<li>Palindrome partitioning: chia chuỗi thành các đoạn palindrome</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Luôn tính theo độ dài đoạn tăng dần (len từ 2 đến n)</li>
<li>Dùng prefix sum để tính tổng đoạn O(1)</li>
<li>Khởi tạo dp[l][l] = 0 (đoạn 1 phần tử không cần gộp)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

long long dp[505][505];
long long prefix[505];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    // Viết interval DP

    return 0;
}`
};

// --- Bài 15.2: DP bitmask (TSP / gán việc) ---
LESSONS["15.2"] = {
  title: "Bài 15.2 — DP bitmask (TSP)",
  objectives: [
    "Hiểu bitmask biểu diễn tập hợp đã dùng",
    "DP bitmask: dp[mask][last] = chi phí tốt nhất",
    "Bài toán TSP (du lịch công tác viên)"
  ],
  content: `
<h1>DP bitmask (TSP / gán việc)</h1>

<h2>1. Bitmask là gì?</h2>
<p>Dùng số nguyên để biểu diễn tập hợp: bit i = 1 có nghĩa là phần tử i đã được chọn/dùng.</p>
${code('cpp', `<span class="cmt">// mask = 5 (binary 101): đã dùng phần tử 0 và 2</span>
<span class="kw">int</span> mask = <span class="num">0b101</span>;
<span class="cmt">// Kiểm tra bit i: (mask >> i) & 1</span>
<span class="cmt">// Bật bit i: mask | (1 << i)</span>
<span class="cmt">// Tắt bit i: mask & ~(1 << i)</span>`)}

<h2>2. DP bitmask cho TSP</h2>
<p><code>dp[mask][last]</code> = chi phí nhỏ nhất để thăm các thành phố trong <code>mask</code>, kết thúc tại <code>last</code>.</p>
${code('cpp', `<span class="cmt">// n thành phố, dist[i][j] = chi phí từ i đến j</span>
<span class="kw">int</span> dp[<span class="num">1</span> << <span class="num">20</span>][<span class="num">20</span>];

<span class="cmt">// Khởi tạo: chỉ thăm thành phố i, kết thúc tại i</span>
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i < n; i++) {
    dp[<span class="num">1</span> << i][i] = <span class="num">0</span>;
}

<span class="cmt">// Duyệt mask tăng dần</span>
<span class="kw">for</span> (<span class="kw">int</span> mask = <span class="num">1</span>; mask < (<span class="num">1</span> << n); mask++) {
    <span class="kw">for</span> (<span class="kw">int</span> last = <span class="num">0</span>; last < n; last++) {
        <span class="kw">if</span> (!(mask & (<span class="num">1</span> << last))) <span class="kw">continue</span>;  <span class="cmt">// last chưa trong mask</span>
        <span class="kw">for</span> (<span class="kw">int</span> nxt = <span class="num">0</span>; nxt < n; nxt++) {
            <span class="kw">if</span> (mask & (<span class="num">1</span> << nxt)) <span class="kw">continue</span>;  <span class="cmt">// nxt đã thăm</span>
            <span class="kw">int</span> nmask = mask | (<span class="num">1</span> << nxt);
            dp[nmask][nxt] = <span class="fn">min</span>(dp[nmask][nxt],
                         dp[mask][last] + dist[last][nxt]);
        }
    }
}

// Đáp án: dp[(1<<n)-1][last] + dist[last][start]`)}

<h2>3. Độ phức tạp</h2>
<ul>
<li>Trạng thái: O(2^n × n)</li>
<li>Transition: O(n) → tổng O(2^n × n^2)</li>
<li>n ≤ 20 là giới hạn thực tế</li>
</ul>

<h2>4. Ứng dụng</h2>
<ul>
<li>TSP: thăm hết thành phố, quay về điểm xuất発</li>
<li>Gán việc (assignment): n công, n người, mỗi người 1 công</li>
<li>Chọn subset thoả mãn điều kiện</li>
</ul>

<div class="callout bad">
<b>Lưu ý</b>
<ul>
<li>2^20 ≈ 1 triệu trạng thái → nhớ ~40MB với mảng int[1<<20]</li>
<li>n > 20 → không dùng bitmask, phải dùng khác (branch and bound, heuristics)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int n;
int dist[20][20];
int dp[1 << 20][20];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    // Viết DP bitmask TSP

    return 0;
}`
};

// --- Bài 15.3: DP trên cây ---
LESSONS["15.3"] = {
  title: "Bài 15.3 — DP trên cây",
  objectives: [
    "Hiểu DP trên cây: dp[u][0/1] cho gốc cây u",
    "Bài toán: chọn nút tối đa/ tối thiểu (independent set)",
    "Transition từ con lên cha"
  ],
  content: `
<h1>DP trên cây</h1>

<h2>1. Đề bài</h2>
<p>Cho cây n nút. Chọn số nút nhiều nhất sao cho không hai nút nào kề nhau (Maximum Independent Set trên cây).</p>

<h2>2. DP trạng thái</h2>
<p>Duyệt DFS từ gốc. Mỗi nút u có 2 trạng thái:</p>
<ul>
<li><code>dp[u][0]</code>: không chọn u, kết quả tốt nhất của cây con gốc u</li>
<li><code>dp[u][1]</code>: chọn u, kết quả tốt nhất của cây con gốc u</li>
</ul>

<h2>3. Transition</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">dfs</span>(<span class="kw">int</span> u, <span class="kw">int</span> p) {
    dp[u][<span class="num">1</span>] = <span class="num">1</span>;   <span class="cmt">// chọn u: đếm u rồi</span>
    dp[u][<span class="num">0</span>] = <span class="num">0</span>;   <span class="cmt">// không chọn u</span>
    <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
        <span class="kw">if</span> (v == p) <span class="kw">continue</span>;
        <span class="fn">dfs</span>(v, u);
        <span class="cmt">// Nếu chọn u → không thể chọn v (v kề u)</span>
        dp[u][<span class="num">1</span>] += dp[v][<span class="num">0</span>];
        <span class="cmt">// Nếu không chọn u → v có thể chọn hoặc không, lấy max</span>
        dp[u][<span class="num">0</span>] += <span class="fn">max</span>(dp[v][<span class="num">0</span>], dp[v][<span class="num">1</span>]);
    }
}

// Đáp án = max(dp[root][0], dp[root][1])`)}

<h2>4. Độ phức tạp</h2>
<ul>
<li>Mỗi nút được thăm 1 lần, mỗi cạnh xét 2 lần → O(n)</li>
<li>Rất hiệu quả so với bitmask (O(2^n))</li>
</ul>

<h2>5. Biến thể</h2>
<ul>
<li>Chọn nút sao cho tổng trọng số lớn nhất</li>
<li>Định vị trạm xăng trên cây (dominating set trên cây)</li>
<li>Tô màu cây ít màu nhất</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>DP trên cây luôn qua DFS + truyền tham số cha (p) để tránh quay ngược</li>
<li>dp[u][0/1] là pattern phổ biến nhất</li>
<li>Cây không có cycle → không cần mảng visited riêng, dùng p</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
using namespace std;

int n;
vector&lt;int&gt; adj[100005];
int dp[100005][2];

void dfs(int u, int p) {
    // Viết DP trên cây
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    for (int i = 1; i < n; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    dfs(1, 0);
    cout << max(dp[1][0], dp[1][1]) << endl;
    return 0;
}`
};

// --- Bài 15.4: LCS (chuỗi con chung dài nhất) ---
LESSONS["15.4"] = {
  title: "Bài 15.4 — Chuỗi con chung dài nhất (LCS)",
  objectives: [
    "DP hai xâu: dp[i][j] cho prefix xâu 1 đến i và xâu 2 đến j",
    "Transition: bằng → +1, khác → max",
    "Ứng dụng: so sánh xâu, diff"
  ],
  content: `
<h1>Longest Common Subsequence (LCS)</h1>

<h2>1. Đề bài</h2>
<p>Cho hai xâu A và B. Tìm độ dài của chuỗi con (không nhất thiết liên tiếp) chung dài nhất của A và B.</p>

<h2>2. DP trạng thái &amp; transition</h2>
<p><code>dp[i][j]</code> = LCS của A[1..i] và B[1..j].</p>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j <= m; j++) {
        <span class="kw">if</span> (A[i] == B[j]) {
            <span class="cmt">// ký tự cuối giống nhau → lấy LCS trước đó + 1</span>
            dp[i][j] = dp[i - <span class="num">1</span>][j - <span class="num">1</span>] + <span class="num">1</span>;
        } <span class="kw">else</span> {
            <span class="cmt">// khác → bỏ ký tự cuối của A hoặc của B, lấy max</span>
            dp[i][j] = <span class="fn">max</span>(dp[i - <span class="num">1</span>][j], dp[i][j - <span class="num">1</span>]);
        }
    }
}`)}

<h2>3. Ví dụ</h2>
<ul>
<li>A = "ABCBDAB", B = "BDCABA" → LCS = "BCBA" (độ dài 4)</li>
<li>A = "ABC", B = "DEF" → LCS = "" (độ dài 0)</li>
</ul>

<h2>4. Độ phức tạp</h2>
<ul>
<li>Thời gian: O(n × m)</li>
<li>Bộ nhớ: O(n × m) → có thể tối ưu O(min(n, m)) nếu chỉ cần độ dài</li>
</ul>

<h2>5. Biến thể</h2>
<ul>
<li>Edit distance (Levenshtein): thêm thao tác thay thế, xóa, chèn</li>
<li>Longest Common Substring (liên tiếp): reset về 0 khi khác</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>dp[0][*] = dp[*][0] = 0 (xâu rỗng → LCS = 0)</li>
<li>1-indexed xâu để tránh kiểm tra i-1 < 0</li>
<li>Lưu mảng prev để khôi phục xâu LCS thực tế</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int dp[1005][1005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    string A, B;
    cin >> A >> B;
    // Viết LCS

    return 0;
}`
};

// --- Bài 15.5: Knapsack (túi đồ) ---
LESSONS["15.5"] = {
  title: "Bài 15.5 — Túi đồ (Knapsack)",
  objectives: [
    "0/1 Knapsack: dp[i][w] = giá trị lớn nhất với i món đầu, trọng lượng w",
    "Transition: chọn hoặc không chọn món i",
    "Tối ưu bộ nhớ O(W)"
  ],
  content: `
<h1>Túi đồ (Knapsack)</h1>

<h2>1. Đề bài</h2>
<p>Có n món đồ, món i có trọng lượng w[i] và giá trị v[i]. Túi chứa được trọng lượng tối đa W. Chọn món để tổng giá trị lớn nhất, không vượt trọng lượng.</p>

<h2>2. DP trạng thái &amp; transition</h2>
${code('cpp', `<span class="cmt">// dp[i][w] = giá trị lớn nhất dùng i món đầu, trọng lượng w</span>
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> weight = <span class="num">0</span>; weight <= W; weight++) {
        <span class="cmt">// Không chọn món i:</span>
        dp[i][weight] = dp[i - <span class="num">1</span>][weight];
        <span class="cmt">// Chọn món i (nếu đủ chỗ):</span>
        <span class="kw">if</span> (weight >= w[i]) {
            dp[i][weight] = <span class="fn">max</span>(dp[i][weight],
                             dp[i - <span class="num">1</span>][weight - w[i]] + v[i]);
        }
    }
}`)}

<h2>3. Tối ưu bộ nhớ O(W)</h2>
${code('cpp', `<span class="cmt">// Dùng 1 mảng, duyệt weight ngược để không dùng lại món</span>
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> weight = W; weight >= w[i]; weight--) {
        dp[weight] = <span class="fn">max</span>(dp[weight], dp[weight - w[i]] + v[i]);
    }
}`)}

<h2>4. Biến thể</h2>
<ul>
<li>Unbounded knapsack: mỗi món dùng được nhiều lần → duyệt weight tăng dần</li>
<li>Fractional knapsack: thể tích chia được → tham lam (sort theo v/w)</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>0/1 knapsack: duyệt weight <strong>ngược</strong> (từ W về w[i])</li>
<li>Unbounded: duyệt weight <strong>thăng</strong></li>
<li>W lớn (10^9) → không dùng DP, phải dùng khác</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int dp[1005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W; cin >> n >> W;
    // Viết knapsack

    return 0;
}`
};

// --- Bài 15.6: Tổng kết chương 15 ---
LESSONS["15.6"] = {
  title: "Bài 15.6 — Tổng kết chương 15",
  objectives: [
    "Ôn tập DP nâng cao",
    "Nhận diện pattern DP: khoảng, bitmask, cây, hai xâu, túi đồ",
    "Bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 15: Quy hoạch động nâng cao</h1>

<h2>1. Bảng tổng kết</h2>
<table>
<tr><th>Kỹ thuật</th><th>Trạng thái</th><th>Độ phức tạp</th><th>n giới hạn</th></tr>
<tr><td>Interval DP</td><td>dp[l][r]</td><td>O(n^3)</td><td>~400</td></tr>
<tr><td>DP bitmask</td><td>dp[mask][last]</td><td>O(2^n × n^2)</td><td>~20</td></tr>
<tr><td>DP trên cây</td><td>dp[u][0/1]</td><td>O(n)</td><td>~10^5</td></tr>
<tr><td>LCS</td><td>dp[i][j]</td><td>O(n × m)</td><td>~1000</td></tr>
<tr><td>Knapsack</td><td>dp[w]</td><td>O(n × W)</td><td>W ~ 10^3-10^4</td></tr>
</table>

<h2>2. Cách nhận diện DP nâng cao</h2>
<ul>
<li><strong>Khoảng</strong>: bài toán trên đoạn, chia tại điểm giữa → interval DP</li>
<li><strong>Tập hợp nhỏ</strong>: n ≤ 20, chọn/xét subset → bitmask DP</li>
<li><strong>Cây</strong>: dfs từ gốc, trạng thái chọn/không chọn → tree DP</li>
<li><strong>Hai xâu</strong>: prefix của 2 xâu → LCS / edit distance</li>
<li><strong>Tối đa với trọng lượng</strong>: túi đồ → knapsack</li>
</ul>

<h2>3. Bài tập tổng hợp</h2>
<ol>
<li>Interval DP: gộp dải thẻ chi phí nhỏ nhất</li>
<li>Bitmask: TSP n thành phố</li>
<li>Tree DP: independent set trên cây</li>
<li>LCS của hai xâu</li>
<li>0/1 Knapsack</li>
</ol>

<h2>4. Chuyển tiếp</h2>
<p>Chương 16: <strong>Đồ thị</strong> — Dijkstra, Floyd-Warshall, Prim, Kruskal, topological sort, strongly connected components.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Hoàn thành chương 15. Sang chương 16: Đồ thị.
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp DP nâng cao

    return 0;
}`
};
