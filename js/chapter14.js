// ============================================================
// CHƯƠNG 14: Quy hoạch động (DP) cơ bản (6 bài)
// ============================================================

// --- Bài 14.1: Giới thiệu DP & Fibonacci memoization ---
LESSONS["14.1"] = {
  title: "Bài 14.1 — Giới thiệu DP: Fibonacci memoization",
  objectives: [
    "Hiểu khái niệm DP (lưu trạng thái tránh tính lại)",
    "So sánh đệ quy thuần vs DP memoization",
    "Viết top-down (memoization)"
  ],
  content: `
<h1>Quy hoạch động (DP) cơ bản — Fibonacci memoization</h1>

<h2>1. ĐP là gì?</h2>
<p><strong>Quy hoạch động</strong> (DP) chia bài lớn thành <strong>các bài nhỏ chồng chéo</strong>, lưu kết quả từng bài để không tính lại. Hai trạng thái:</p>
<ul>
<li><strong>Top-down</strong> (memoization): đệ quy + lưu cache</li>
<li><strong>Bottom-up</strong>: lặp từ nhỏ đến lớn</li>
</ul>

<h2>2. Fibonacci — đệ quy thuần (SẤY)</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">fib</span>(<span class="kw">int</span> n) {
    <span class="kw">if</span> (n <= <span class="num">2</span>) <span class="kw">return</span> <span class="num">1</span>;
    <span class="kw">return</span> <span class="fn">fib</span>(n - <span class="num">1</span>) + <span class="fn">fib</span>(n - <span class="num">2</span>);  <span class="cmt">// O(2^n), tính lại nhiều lần</span>
}`)}

<h2>3. Fibonacci — memoization (top-down)</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> memo[<span class="num">100005</span>];

<span class="kw">long</span> <span class="kw">long</span> <span class="fn">fib</span>(<span class="kw">int</span> n) {
    <span class="kw">if</span> (n <= <span class="num">2</span>) <span class="kw">return</span> <span class="num">1</span>;
    <span class="kw">if</span> (memo[n] != <span class="num">0</span>) <span class="kw">return</span> memo[n];  <span class="cmt">// đã tính → dùng lại</span>
    <span class="kw">return</span> memo[n] = <span class="fn">fib</span>(n - <span class="num">1</span>) + <span class="fn">fib</span>(n - <span class="num">2</span>);  <span class="cmt">// O(n)</span>
}`)}

<h2>4. Bottom-up (lặp)</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> dp[<span class="num">100005</span>];
dp[<span class="num">1</span>] = dp[<span class="num">2</span>] = <span class="num">1</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">3</span>; i <= n; i++) {
    dp[i] = dp[i - <span class="num">1</span>] + dp[i - <span class="num">2</span>];  <span class="cmt">// O(n), không stack overflow</span>
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>DP = đệ quy + ghi nhớ</li>
<li>Memoization: đệ quy + check cache</li>
<li>Bottom-up: lặp từ nhỏ lên lớn, tránh stack overflow</li>
<li>Mỗi bài DP thường có <strong>bài con chồng chéo</strong> (overlapping subproblems)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

long long memo[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    // Viết fib memoization

    return 0;
}`
};

// --- Bài 14.2: DP trên mảng 1 chiều (tổng đoạn) ---
LESSONS["14.2"] = {
  title: "Bài 14.2 — DP trên mảng 1 chiều: tổng đoạn",
  objectives: [
    "DP trạng thái: dp[i] = kết quả cho prefix i",
    "Bài toán: chia mảng thành đoạn bằng nhau / chia tiền",
    "Suy luận transition"
  ],
  content: `
<h1>DP trên mảng 1 chiều: tổng đoạn</h1>

<h2>1. Đề bài</h2>
<p>Cho mảng a[1..n]. Chia mảng thành 2 đoạn sao cho tổng 2 đoạn bằng nhau (nếu có).</p>

<h2>2. DP trạng thái</h2>
<p><code>dp[i]</code> = tổng prefix đến i (tổng các phần từ 1..i).</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> dp[<span class="num">100005</span>];
dp[<span class="num">0</span>] = <span class="num">0</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    dp[i] = dp[i - <span class="num">1</span>] + a[i];  <span class="cmt">// transition: prefix i = prefix i-1 + a[i]</span>
}

// Tổng đoạn từ l..r:
<span class="cmt">// sum(l..r) = dp[r] - dp[l-1]</span>
<span class="kw">bool</span> <span class="fn">canSplit</span>(<span class="kw">long</span> <span class="kw">long</span> total) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i < n; i++) {
        <span class="kw">if</span> (dp[i] == total - dp[i]) <span class="kw">return</span> <span class="kw">true</span>;  <span class="cmt">// đoạn trái = đoạn phải</span>
    }
    <span class="kw">return</span> <span class="kw">false</span>;
}`)}

<h2>3. Đề bài mở rộng: chia tiền tối thiểu</h2>
<p>Nếu không chia bằng được, tìm khoảng cách nhỏ nhất giữa tổng 2 đoạn.</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> minDiff = <span class="num">1e18</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i < n; i++) {
    <span class="kw">long</span> <span class="kw">long</span> left = dp[i], right = total - left;
    minDiff = <span class="fn">min</span>(minDiff, <span class="fn">abs</span>(left - right));
}`)}

<h2>4. Luật vàng DP</h2>
<ul>
<li>Xác định <strong>trạng thái</strong> (dp[i] = gì?)</li>
<li>Xác định <strong>transition</strong> (dp[i] phụ thuộc vào dp[j] nào?)</li>
<li>Xác định <strong>base case</strong> (dp[0] = ...)</li>
</ul>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Dùng prefix sum để tính tổng đoạn O(1)</li>
<li>Long long nếu tổng có thể vượt 10^9</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

long long dp[100005];
int a[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    long long total = 0;
    for (int i = 1; i <= n; i++) { cin >> a[i]; total += a[i]; }
    // Viết dp prefix sum

    return 0;
}`
};

// --- Bài 14.3: DP: con thú nhảy (cách leo thang) ---
LESSONS["14.3"] = {
  title: "Bài 14.3 — Con thú nhảy / leo thang",
  objectives: [
    "DP: dp[i] = số cách đến bước i",
    "Transition: dp[i] = dp[i-1] + dp[i-2] (bước 1 hoặc 2)",
    "Modulo để tránh tràn"
  ],
  content: `
<h1>Con thú nhảy / leo thang</h1>

<h2>1. Đề bài</h2>
<p>Con thú đứng ở bậc 0, muốn lên bậc n. Mỗi lần nhảy 1 hoặc 2 bậc. Có bao nhiêu cách nhảy lên?</p>

<h2>2. DP trạng thái &amp; transition</h2>
${code('cpp', `<span class="cmt">// dp[i] = số cách đến bậc i</span>
dp[<span class="num">0</span>] = <span class="num">1</span>;  <span class="cmt">// base: đứng tại bậc 0 → 1 cách (không nhảy)</span>
dp[<span class="num">1</span>] = <span class="num">1</span>;  <span class="cmt">// base: lên bậc 1 → 1 cách (nhảy 1 bậc)</span>

<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">2</span>; i <= n; i++) {
    <span class="cmt">// đến i có thể từ i-1 (nhảy 1) hoặc i-2 (nhảy 2)</span>
    dp[i] = (dp[i - <span class="num">1</span>] + dp[i - <span class="num">2</span>]) % <span class="num">1000000007</span>;
}`)}

<h2>3. Giải thích transition</h2>
<ul>
<li>Từ bậc i-1: nhảy 1 bậc → đến i</li>
<li>Từ bậc i-2: nhảy 2 bậc → đến i</li>
<li>Tổng: dp[i] = dp[i-1] + dp[i-2]</li>
</ul>

<h2>4. Mở rộng: nhảy 1, 2, hoặc 3 bậc</h2>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    <span class="cmt">// dp[i] = dp[i-1] + dp[i-2] + dp[i-3]</span>
    dp[i] = dp[i - <span class="num">1</span>];
    <span class="kw">if</span> (i >= <span class="num">2</span>) dp[i] = (dp[i] + dp[i - <span class="num">2</span>]) % <span class="num">1000000007</span>;
    <span class="kw">if</span> (i >= <span class="num">3</span>) dp[i] = (dp[i] + dp[i - <span class="num">3</span>]) % <span class="num">1000000007</span>;
}`)}

<h2>5. Lưu ý modulo</h2>
<p>Số cách tăng rất nhanh → dùng <code>mod = 10^9 + 7</code> để tránh tràn số.</p>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>dp[i] = sum của các trạng thái có thể chuyển đến i</li>
<li>Kiểm tra i >= k trước khi truy cập dp[i-k]</li>
<li>Modulo sau mỗi phép cộng</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

long long dp[100005];

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    // Viết dp leo thang

    return 0;
}`
};

// --- Bài 14.4: DP: Longest Increasing Subsequence (LIS) ---
LESSONS["14.4"] = {
  title: "Bài 14.4 — Chuỗi con tăng dài nhất (LIS)",
  objectives: [
    "Hiểu LIS: dp[i] = dài nhất kết thúc tại i",
    "Viết O(n^2) DP và O(n log n) tối ưu",
    "Ứng dụng thực tế"
  ],
  content: `
<h1>Longest Increasing Subsequence (LIS)</h1>

<h2>1. Đề bài</h2>
<p>Tìm độ dài của chuỗi con (không nhất thiết liên tiếp) tăngStrict nhất dài nhất.</p>

<h2>2. DP O(n^2)</h2>
${code('cpp', `<span class="cmt">// dp[i] = độ dài LIS kết thúc tại i</span>
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    dp[i] = <span class="num">1</span>;  <span class="cmt">// ít nhất chính nó</span>
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j < i; j++) {
        <span class="kw">if</span> (a[j] < a[i]) {
            <span class="cmt">// có thể nối a[i] sau chuỗi kết thúc tại j</span>
            dp[i] = <span class="fn">max</span>(dp[i], dp[j] + <span class="num">1</span>);
        }
    }
}`)}

<h2>3. Tối ưu O(n log n) (dùng lower_bound)</h2>
${code('cpp', `<span class="kw">vector</span>&lt;<span class="kw">int</span>&gt; tails;  <span class="cmt">// tails[len] = kết尾 nhỏ nhất của chuỗi dài len</span>

<span class="kw">for</span> (<span class="kw">int</span> x : a) {
    <span class="kw">auto</span> it = <span class="fn">lower_bound</span>(tails.begin(), tails.end(), x);
    <span class="kw">if</span> (it == tails.end()) tails.push_back(x);  <span class="cmt">// x lớn hơn hết → kéo dài</span>
    <span class="kw">else</span> *it = x;  <span class="cmt">// thay thế → giữ tails nhỏ hơn</span>
}
<span class="cmt">// Đáp án = tails.size()</span>`)}

<h2>4. Bảng so sánh</h2>
<table>
<tr><th>Phương pháp</th><th>Độ phức tạp</th></tr>
<tr><td>DP O(n^2)</td><td>O(n^2)</td></tr>
<tr><td>Tối ưu + lower_bound</td><td>O(n log n)</td></tr>
</table>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>LIS thường xuất hiện trong bài "sắp xếp gần đúng", "xóa ít nhất để tăng"</li>
<li>n < 5000 → dùng O(n^2); n lớn hơn → dùng O(n log n)</li>
<li>Lưu mảng prev[] để khôi phục lại chuỗi thực tế</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    vector&lt;int&gt; a(n);
    for (int &amp;x : a) cin >> x;

    // Viết LIS O(n^2) hoặc O(n log n)

    return 0;
}`
};

// --- Bài 14.5: DP: Barn / Money change (tối thiểu) ---
LESSONS["14.5"] = {
  title: "Bài 14.5 — Đổi tiền / tích lũy số",
  objectives: [
    "DP: dp[i] = giá trị tối ưu cho tổng i",
    "Transition: dp[i] = min(dp[i - coin] + 1)",
    "Hiểu khác biệt min/max DP"
  ],
  content: `
<h1>Đổi tiền / tích lũy số (DP min/max)</h1>

<h2>1. Đề bài</h2>
<p>Cho các mệnh值 coin[1..m]. Tìm số đồng coin ít nhất để tạo tổng bằng n (hoặc báo -1 nếu không thể).</p>

<h2>2. DP trạng thái &amp; transition</h2>
${code('cpp', `<span class="cmt">// dp[i] = số đồng coin ít nhất để tạo tổng i</span>
dp[<span class="num">0</span>] = <span class="num">0</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) dp[i] = <span class="num">INF</span>;  <span class="cmt">// INF = vô cùng lớn</span>

<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= n; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> c : coins) {
        <span class="kw">if</span> (i >= c) {
            dp[i] = <span class="fn">min</span>(dp[i], dp[i - c] + <span class="num">1</span>);
        }
    }
}

// dp[n] là đáp án (nếu dp[n] == INF → không thể)`)}

<h2>3. Ví dụ</h2>
<ul>
<li>Coins: {1, 3, 4}, n = 6 → đáp án = 2 (4 + 2? không, 3+3 = 2 đồng)</li>
<li>Coins: {2}, n = 3 → không thể → -1</li>
</ul>

<h2>4. Biến thể: số cách tạo tổng</h2>
${code('cpp', `<span class="cmt">// dp[i] = số cách tạo tổng i (mỗi coin dùng được nhiều lần)</span>
dp[<span class="num">0</span>] = <span class="num">1</span>;
<span class="kw">for</span> (<span class="kw">int</span> c : coins) {
    <span class="kw">for</span> (<span class="kw">int</span> i = c; i <= n; i++) {
        dp[i] += dp[i - c];  <span class="cmt">// chọn coin c, còn lại tạo i-c</span>
    }
}`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>DP min: khởi tạo INF, lấy min</li>
<li>DP max: khởi tạo -INF, lấy max</li>
<li>DP số cách: khởi tạo dp[0] = 1, cộng dồn</li>
<li>Lưu ý thứ tự vòng lặp: coin ngoài vs tổng trong thay đổi kết quả (không lặp/lặp được coin)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m; cin >> n >> m;
    vector&lt;int&gt; coins(m);
    for (int &amp;x : coins) cin >> x;

    // Viết dp đổi tiền

    return 0;
}`
};

// --- Bài 14.6: Tổng kết chương 14 ---
LESSONS["14.6"] = {
  title: "Bài 14.6 — Tổng kết chương 14",
  objectives: [
    "Ôn tập các bài DP cơ bản",
    "Nhận diện bài DP: trạng thái & transition",
    "Bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 14: Quy hoạch động cơ bản</h1>

<h2>1. Bảng tổng kết</h2>
<table>
<tr><th>Bài toán</th><th>Trạng thái dp</th><th>Transition</th></tr>
<tr><td>Fibonacci</td><td>dp[i] = fib(i)</td><td>dp[i] = dp[i-1] + dp[i-2]</td></tr>
<tr><td>Tổng đoạn / prefix</td><td>dp[i] = sum prefix i</td><td>dp[i] = dp[i-1] + a[i]</td></tr>
<tr><td>Leo thang</td><td>dp[i] = số cách đến i</td><td>dp[i] = dp[i-1] + dp[i-2]</td></tr>
<tr><td>LIS</td><td>dp[i] = LIS kết thúc i</td><td>dp[i] = max(dp[j]+1) với a[j] < a[i]</td></tr>
<tr><td>Đổi tiền (min)</td><td>dp[i] = coin ít nhất cho i</td><td>dp[i] = min(dp[i-c]+1)</td></tr>
<tr><td>Đổi tiền (số cách)</td><td>dp[i] = số cách tạo i</td><td>dp[i] += dp[i-c]</td></tr>
</table>

<h2>2. Cách nhận diện DP</h2>
<ul>
<li>Có <strong>bài con chồng chéo</strong> (tính lại nhiều lần)</td>
<li>Có <strong>cấu trúc tối ưu</strong> (đáp án lớn từ đáp án nhỏ)</li>
<li>Có thể chia thành <strong>tiền tố</strong> (prefix) hoặc <strong>tổng</strong> (sum)</li>
</ul>

<h2>3. Bài tập tổng hợp</h2>
<ol>
<li>Fibonacci memoization (n ≤ 10^5)</li>
<li>Leo thang nhảy 1, 2 hoặc 3 bậc</li>
<li>LIS O(n^2) (n ≤ 5000)</li>
<li>Đổi tiền số đồng ít nhất</li>
</ol>

<h2>4. Chuyển tiếp</h2>
<p>Chương 15: <strong>DP nâng cao</strong> — DP trên khoảng (interval), DP bitmask, DP trên cây.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Hoàn thành chương 14. Sang chương 15: DP nâng cao.
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp DP cơ bản

    return 0;
}`
};
