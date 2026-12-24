// ============================================================
// CHƯƠNG 17: Hình học & Số học (6 bài) — Chương cuối
// ============================================================

// --- Bài 17.1: Số học cơ bản: UCLN, BCNN, sieve ---
LESSONS["17.1"] = {
  title: "Bài 17.1 — Số học cơ bản: UCLN, BCNN, sàng Eratosthenes",
  objectives: [
    "UCLN bằng thuật toán Oclid, BCNN = a*b / UCLN",
    "Sàng Eratosthenes để tìm số nguyên tố",
    "Kiểm tra nguyên tố O(sqrt(n))"
  ],
  content: `
<h1>Số học cơ bản</h1>

<h2>1. UCLN (Greatest Common Divisor)</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">gcd</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    <span class="kw">while</span> (b) {
        <span class="kw">int</span> tmp = a % b;
        a = b;
        b = tmp;
    }
    <span class="kw">return</span> a;
}`)}

<h2>2. BCNN (Least Common Multiple)</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">lcm</span>(<span class="kw">long</span> <span class="kw">long</span> a, <span class="kw">long</span> <span class="kw">long</span> b) {
    <span class="kw">return</span> a / <span class="fn">gcd</span>(a, b) * b;  <span class="cmt">// chia trước để tránh tràn</span>
}`)}

<h2>3. Sàng Eratosthenes</h2>
${code('cpp', `<span class="kw">bool</span> isPrime[<span class="num">1000005</span>];

<span class="kw">void</span> <span class="fn">sieve</span>(<span class="kw">int</span> n) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">2</span>; i <= n; i++) isPrime[i] = <span class="kw">true</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">2</span>; i * i <= n; i++) {
        <span class="kw">if</span> (isPrime[i]) {
            <span class="kw">for</span> (<span class="kw">int</span> j = i * i; j <= n; j += i)
                isPrime[j] = <span class="kw">false</span>;
        }
    }
}`)}

<h2>4. Kiểm tra nguyên tố O(sqrt(n))</h2>
${code('cpp', `<span class="kw">bool</span> <span class="fn">isPrime</span>(<span class="kw">long</span> <span class="kw">long</span> n) {
    <span class="kw">if</span> (n < <span class="num">2</span>) <span class="kw">return</span> <span class="kw">false</span>;
    <span class="kw">for</span> (<span class="kw">long</span> <span class="kw">long</span> i = <span class="num">2</span>; i * i <= n; i++)
        <span class="kw">if</span> (n % i == <span class="num">0</span>) <span class="kw">return</span> <span class="kw">false</span>;
    <span class="kw">return</span> <span class="kw">true</span>;
}`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>UCLN: dùng std::gcd (C++17) hoặc viết thủ công như trên</li>
<li>BCNN: chia a/gcd(a,b) trước rồi nhân b, tránh tràn số</li>
<li>Sàng: n ≤ 10^7 là giới hạn thực tế trong 1 giây</li>
<li>Kiểm tra nguyên tố lẻ: O(sqrt(n)) đủ khi n ≤ 10^9</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int gcd(int a, int b) { return b ? gcd(b, a % b) : a; }

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b; cin >> a >> b;
    cout << "UCLN: " << gcd(a, b) << endl;
    cout << "BCNN: " << (long long)a / gcd(a, b) * b << endl;
    return 0;
}
`
};

// --- Bài 17.2: Số học: hiệu chính phương, CRT, phân tích ---
LESSONS["17.2"] = {
  title: "Bài 17.2 — Hiệu chính phương, CRT, phân tích thừa số",
  objectives: [
    "Hiệu chính phương: a^2 - b^2 = (a-b)(a+b)",
    "Chinese Remainder Theorem (CRT) cơ bản",
    "Phân tích thừa số nguyên tố"
  ],
  content: `
<h1>Hiệu chính phương & CRT & phân tích</h1>

<h2>1. Hiệu chính phương</h2>
<p>$a^2 - b^2 = (a-b)(a+b)$. Dùng để phân tích số hoặc giải phương trình.</p>
${code('cpp', `<span class="cmt">// Tìm số cặp (a, b) sao cho a^2 - b^2 = n</span>
<span class="cmt">// (a-b)(a+b) = n → duyệt các ước của n</span>`)}

<h2>2. Chinese Remainder Theorem (CRT)</h2>
<p>Tìm x sao cho:</p>
<ul>
<li>$x \equiv a_1 \pmod{n_1}$</li>
<li>$x \equiv a_2 \pmod{n_2}$</li>
<li>...</li>
</ul>
<p>Với $n_i$ đôi một Coprime, có nghiệm duy nhất modulo $n_1 \times n_2 \times \dots$</p>
${code('cpp', `<span class="cmt">// CRT cơ bản cho 2 congruences (n1, n2 coprime)</span>
<span class="kw">long</span> <span class="kw">long</span> <span class="fn">extgcd</span>(<span class="kw">long</span> <span class="kw">long</span> a, <span class="kw">long</span> <span class="kw">long</span> b,
                    <span class="kw">long</span> <span class="kw">long</span> &amp;x, <span class="kw">long</span> <span class="kw">long</span> &amp;y) {
    <span class="kw">if</span> (b == <span class="num">0</span>) { x = <span class="num">1</span>; y = <span class="num">0</span>; <span class="kw">return</span> a; }
    <span class="kw">long</span> <span class="kw">long</span> x1, y1;
    <span class="kw">long</span> <span class="kw">long</span> g = <span class="fn">extgcd</span>(b, a % b, x1, y1);
    x = y1; y = x1 - (a / b) * y1;
    <span class="kw">return</span> g;
}`)}

<h2>3. Phân tích thừa số nguyên tố</h2>
${code('cpp', `<span class="kw">void</span> <span class="fn">factorize</span>(<span class="kw">long</span> <span class="kw">long</span> n) {
    <span class="kw">for</span> (<span class="kw">long</span> <span class="kw">long</span> i = <span class="num">2</span>; i * i <= n; i++) {
        <span class="kw">while</span> (n % i == <span class="num">0</span>) {
            <span class="kw">cout</span> &lt;&lt; i &lt;&lt; " ";
            n /= i;
        }
    }
    <span class="kw">if</span> (n > <span class="num">1</span>) <span class="kw">cout</span> &lt;&lt; n;  <span class="cmt">// n là số nguyên tố lớn nhất còn lại</span>
}`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Hiệu chính phương dùng trong bài "tìm số cặp" hoặc "kiểm tra số chính phương"</li>
<li>CRT: cần n_i đôi một coprime, không thì dùng general CRT</li>
<li>Phân tích: chỉ duyệt đến sqrt(n), n > 1 sau khi duyệt là nguyên tố</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

void factorize(long long n) {
    // Viết phân tích thừa số
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n; cin >> n;
    factorize(n);
    return 0;
}
`
};

// --- Bài 17.3: Hình học cơ bản: tích vectơ, tích lũy ---
LESSONS["17.3"] = {
  title: "Bài 17.3 — Hình học cơ bản: tích vectơ, tích lũy",
  objectives: [
    "Tích vectơ: cross product, diện tích tam giác",
    "Tích lũy (shoelace): diện tích đa giác",
    "Xét hướng quay (ccw/cw)"
  ],
  content: `
<h1>Hình học cơ bản</h1>

<h2>1. Tích vectơ (Cross product)</h2>
<p>Vectơ OA = (ax, ay), OB = (bx, by). Tích vectơ:</p>
<p>$\text{cross}(OA, OB) = ax \cdot by - ay \cdot bx$</p>
${code('cpp', `<span class="kw">struct</span> Point {
    <span class="kw">long</span> <span class="kw">long</span> x, y;
    Point operator-(<span class="kw">const</span> Point&amp; o) <span class="kw">const</span> { <span class="kw">return</span> {x - o.x, y - o.y}; }
};

<span class="kw">long</span> <span class="kw">long</span> <span class="fn">cross</span>(Point a, Point b) {
    <span class="kw">return</span> a.x * b.y - a.y * b.x;
}`)}

<h2>2. Hướng quay (ccw/cw)</h2>
<ul>
<li>cross > 0: B quay ngược clockwise so với A (trái)</li>
<li>cross < 0: B quay thuận clockwise so với A (phải)</li>
<li>cross = 0: A, O, B thẳng hàng</li>
</ul>

<h2>3. Diện tích tam giác</h2>
<p>$S = \frac{1}{2} |\text{cross}(B - A, C - A)|$</p>

<h2>4. Tích lũy (Shoelace) — diện tích đa giác</h2>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">polygonArea</span>(<span class="kw">vector</span>&lt;Point&gt;&amp; p) {
    <span class="kw">int</span> n = p.size();
    <span class="kw">long</span> <span class="kw">long</span> area = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i < n; i++) {
        <span class="kw">int</span> j = (i + <span class="num">1</span>) % n;
        area += p[i].x * p[j].y - p[j].x * p[i].y;
    }
    <span class="kw">return</span> <span class="fn">abs</span>(area) / <span class="num">2</span>;  <span class="cmt">// nhân 2 để tránh float</span>
}`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Dùng long long để tránh tràn (tọa độ lên đến 10^9 → cross lên đến 10^18)</li>
<li>Tính diện tích × 2 để giữ nguyên số nguyên, chia 2 ở cuối</li>
<li>cross = 0 dùng để kiểm tra 3 điểm thẳng hàng</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <vector>
#include <cmath>
using namespace std;

struct Point { long long x, y; };

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    vector&lt;Point&gt; p(n);
    for (int i = 0; i < n; i++) cin >> p[i].x >> p[i].y;
    // Tính diện tích đa giác (shoelace)

    return 0;
}
`
};

// --- Bài 17.4: Hình học: khoảng cách, tích vô hướng ---
LESSONS["17.4"] = {
  title: "Bài 17.4 — Khoảng cách & tích vô hướng",
  objectives: [
    "Khoảng cách 2 điểm, điểm đến đường thẳng",
    "Tích vô hướng (dot product)",
    "Tỉa nghiệm và chiếu vectơ"
  ],
  content: `
<h1>Khoảng cách & tích vô hướng</h1>

<h2>1. Khoảng cách 2 điểm</h2>
${code('cpp', `<span class="kw">double</span> <span class="fn">dist</span>(Point a, Point b) {
    <span class="kw">return</span> <span class="fn">sqrt</span>((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
}}
`)}

<h2>2. Tích vô hướng (Dot product)</h2>
<p>$\text{dot}(a, b) = a.x \cdot b.x + a.y \cdot b.y$</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">dot</span>(Point a, Point b) {
    <span class="kw">return</span> a.x * b.x + a.y * b.y;
}}
`)}

<h2>3. Ứng dụng</h2>
<ul>
<li>Dot > 0: góc nhọn, dot < 0: góc tù, dot = 0: góc vuông</li>
<li>Chiếu vectơ: độ dài chiếu của a lên b = dot(a, b) / |b|</li>
<li>Kiểm tra tam giác vuông: dot(B-A, C-A) == 0</li>
</ul>

<h2>4. Khoảng cách điểm đến đường thẳng</h2>
<p>Khoảng cách từ điểm P đến đường thẳng qua A và B:</p>
${code('cpp', `<span class="cmt">// S = |cross(B-A, P-A)| / |B-A|</span>
<span class="kw">double</span> <span class="fn">pointToLine</span>(Point P, Point A, Point B) {
    Point AB = B - A, AP = P - A;
    <span class="kw">return</span> <span class="fn">abs</span>((<span class="kw">double</span>)cross(AB, AP)) / dist(A, B);
}}
`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>So sánh khoảng cách: dùng khoảng cách bình phương (tránh sqrt)</li>
<li>Góc vuông: dot product = 0</li>
<li>Khoảng cách điểm đến đoạn thẳng: kiểm tra xem hình chiếu có nằm trong đoạn hay không</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <cmath>
using namespace std;

struct Point { long long x, y; };
Point operator-(const Point &a, const Point &b) { return {a.x - b.x, a.y - b.y}; }
long long cross(Point a, Point b) { return a.x * b.y - a.y * b.x; }

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    Point A, B, P;
    cin >> A.x >> A.y >> B.x >> B.y >> P.x >> P.y;
    // Khoảng cách P đến đường thẳng AB

    return 0;
}
`
};

// --- Bài 17.5: Số học: lũy thừa nhanh, modulo ---
LESSONS["17.5"] = {
  title: "Bài 17.5 — Lũy thừa nhanh & modulo",
  objectives: [
    "Lũy thừa nhanh (binary exponentiation): O(log n)",
    "Modulo: (a+b)%m, (a*b)%m, (a-b)%m",
    "Ngổn modulo (Fermat's little theorem)"
  ],
  content: `
<h1>Lũy thừa nhanh & modulo</h1>

<h2>1. Lũy thừa nhanh</h2>
<p>Tính $a^n pmod m$ trong O(log n) thay vì O(n).</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">power</span>(<span class="kw">long</span> <span class="kw">long</span> a, <span class="kw">long</span> <span class="kw">long</span> n, <span class="kw">long</span> <span class="kw">long</span> mod) {
    a %= mod;
    <span class="kw">long</span> <span class="kw">long</span> res = <span class="num">1</span>;
    <span class="kw">while</span> (n > <span class="num">0</span>) {
        <span class="kw">if</span> (n & <span class="num">1</span>) res = res * a % mod;  <span class="cmt">// n lẻ: nhân res *= a</span>
        a = a * a % mod;  <span class="cmt">// a bình phương</span>
        n >>= <span class="num">1</span>;  <span class="cmt">// n /= 2</span>
    }
    <span class="kw">return</span> res;
}}
`)}

<h2>2. Quy tắc modulo</h2>
${code('cpp', `<span class="cmt">// (a + b) % m</span>
<span class="cmt">// (a - b + m) % m  ← luôn cộng m để tránh âm</span>
<span class="cmt">// (a * b) % m  ← dùng long long trước khi modulo</span>
`)}

<h2>3. Nghịch đảo modulo (Fermat)</h2>
<p>Nếu m là số nguyên tố: $a^{-1} \equiv a^{m-2} \pmod m$</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> <span class="fn">inv</span>(<span class="kw">long</span> <span class="kw">long</span> a, <span class="kw">long</span> <span class="kw">long</span> mod) {
    <span class="kw">return</span> <span class="fn">power</span>(a, mod - <span class="num">2</span>, mod);
}}
`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Lũy thừa nhanh: O(log n), dùng khi n lên đến 10^18</li>
<li>Trừ modulo: luôn <code>(a - b + m) % m</code> để tránh số âm</td>
<li>Phép chia modulo: nhân với nghịch đảo modulo (chỉ khi mod là NT)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

long long power(long long a, long long n, long long mod) {
    // Viết lũy thừa nhanh
    return 1;
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, n, m; cin >> a >> n >> m;
    cout << power(a, n, m) << endl;
    return 0;
}
`
};

// --- Bài 17.6: Tổng kết chương 17 & toàn khóa học ---
LESSONS["17.6"] = {
  title: "Bài 17.6 — Tổng kết chương 17 & toàn khóa học",
  objectives: [
    "Ôn tập số học & hình học",
    "Tổng kết toàn bộ 99 bài học C++",
    "Lộ trình thi đấu lập trình"
  ],
  content: `
<h1>Tổng kết chương 17 & toàn khóa học</h1>

<h2>1. Bảng tổng kết chương 17</h2>
<table>
<tr><th>Chủ đề</th><th>Kỹ thuật chính</th><th>Ứng dụng</th></tr>
<tr><td>UCLN/BCNN</td><td>Thuật toán Oclid</td><td>Tối giản phân số, đếm lưới</td></tr>
<tr><td>Sàng nguyên tố</td><td>Eratosthenes O(n log log n)</td><td>Kiểm tra NT, phân tích</td></tr>
<tr><td>CRT</td><td>Nhiều đồng dư</td><td>Tìm x thỏa nhiều điều kiện</td></tr>
<tr><td>Tích vectơ</td><td>Cross product</td><td>Diện tích, hướng quay</td></tr>
<tr><td>Shoelace</td><td>Tích lũy đa giác</td><td>Diện tích đa giác</td></tr>
<tr><td>Lũy thừa nhanh</td><td>Binary exponentiation O(log n)</td><td>a^n mod m, nghịch đảo modulo</td></tr>
</table>

<h2>2. Tổng kết toàn bộ khóa học (99 bài)</h2>
<table>
<tr><th>Chương</th><th>Nội dung</th><th>Số bài</th></tr>
<tr><td>1</td><td>Giới thiệu C++, biến, kiểu dữ liệu, I/O</td><td>6</td></tr>
<tr><td>2</td><td>Điều khiển luồng: if, switch, vòng lặp</td><td>6</td></tr>
<tr><td>3</td><td>Hàm, con trỏ, tham chiếu, struct</td><td>6</td></tr>
<tr><td>4</td><td>Mảng, vector, chuỗi</td><td>6</td></tr>
<tr><td>5</td><td>Lớp (class), đối tượng, OOP cơ bản</td><td>6</td></tr>
<tr><td>6</td><td>Kế thừa, đa hình, abstract class</td><td>6</td></tr>
<tr><td>7</td><td>File I/O, exception, STL cơ bản</td><td>6</td></tr>
<tr><td>8</td><td>STL nâng cao: vector, string, algorithm</td><td>5</td></tr>
<tr><td>9</td><td>STL: stack, queue, priority_queue, deque</td><td>5</td></tr>
<tr><td>10</td><td>STL: set, map, unordered_set, unordered_map</td><td>6</td></tr>
<tr><td>11</td><td>Template, lambda, function object</td><td>6</td></tr>
<tr><td>12</td><td>Sắp xếp &amp; tìm kiếm</td><td>6</td></tr>
<tr><td>13</td><td>Đệ quy &amp; quay lui</td><td>6</td></tr>
<tr><td>14</td><td>Quy hoạch động cơ bản</td><td>6</td></tr>
<tr><td>15</td><td>Quy hoạch động nâng cao</td><td>6</td></tr>
<tr><td>16</td><td>Đồ thị</td><td>6</td></tr>
<tr><td>17</td><td>Hình học &amp; số học</td><td>6</td></tr>
<tr><th>Tổng</th><th></th><th>99</th></tr>
</table>

<h2>3. Lộ trình ôn thi</h2>
<ol>
<li><strong>Tuần 1:</strong> Chương 1-7 — lập trình cơ bản, OOP</li>
<li><strong>Tuần 2:</strong> Chương 8-11 — STL, template</li>
<li><strong>Tuần 3:</strong> Chương 12-13 — sắp xếp, tìm kiếm, đệ quy, quay lui</li>
<li><strong>Tuần 4:</strong> Chương 14-17 — DP, đồ thị, số học, hình học</li>
</ol>

<h2>4. Bài tập cuối khóa</h2>
<ol>
<li>Viết một chương trình quản lý sách (class, file I/O, vector)</li>
<li>Giải bài toán đường đi ngắn nhất trên bản đồ thành phố (Dijkstra)</li>
<li>Tính diện tích vùng đất đa giác (shoelace)</li>
<li>Đếm số cách chia tiền (DP koalo)</li>
</ol>

<div class="callout good">
<b>Chúc mừng bạn đã hoàn thành toàn bộ 99 bài học C++!</b>
Từ biến đầu tiên đến thuật toán phức tạp, bạn đã trải qua hành trình lập trình đầy thách thức. Hãy tiếp tục luyện tập, tham gia các cuộc thi lập trình và xây dựng những dự án thực tế. Chúc bạn thành công!
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Chúc mừng bạn đã hoàn thành khóa học!

    return 0;
}
`
};
