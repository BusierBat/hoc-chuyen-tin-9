// ============================================================
// CHƯƠNG 12: Sắp xếp & Tìm kiếm (6 bài)
// ============================================================

// --- Bài 12.1: Sắp xếp nổi bọt (Bubble Sort) ---
LESSONS["12.1"] = {
  title: "Bài 12.1 — Sắp xếp nổi bọt (Bubble Sort)",
  objectives: [
    "Hiểu nguyên tắc sắp xếp",
    "Viết Bubble Sort và hiểu độ phức tạp O(n^2)",
    "Hiểu tại sao cần các thuật toán nhanh hơn"
  ],
  content: `
<h1>Sắp xếp nổi bọt (Bubble Sort)</h1>

<h2>1. Sắp xếp là gì?</h2>
<p><strong>Sắp xếp</strong> là bài toán xếp các phần tử theo thứ tự (tăng/giảm). Mọi thuật toán sắp xếp đều dựa trên việc <strong>so sánh</strong> hai phần tử.</p>

<h2>2. Nguyên tắc Bubble Sort</h2>
<p>Quét từng cặp phần tử liền kề, nếu sai thứ tự thì <strong>đổi chỗ</strong>. Mỗi lượt đẩy phần tử lớn nhất "nổi" lên cuối (giống bọt khí).</p>

${code('cpp', `<span class="kw">void</span> <span class="fn">bubbleSort</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n - <span class="num">1</span>; i++) {
        <span class="kw">bool</span> doc = <span class="kw">true</span>;  <span class="cmt">// tối ưu: dừng sớm nếu đã trật tự</span>
        <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; n - <span class="num">1</span> - i; j++) {
            <span class="kw">if</span> (a[j] &gt; a[j + <span class="num">1</span>]) {
                <span class="kw">swap</span>(a[j], a[j + <span class="num">1</span>]);
                doc = <span class="kw">false</span>;
            }
        }
        <span class="kw">if</span> (doc) <span class="kw">break</span>;  <span class="cmt">// không có swap nào → xong</span>
    }
}`)}

<h2>3. Độ phức tạp</h2>
<table>
<tr><th>Trường hợp</th><th>Độ phức tạp</th></tr>
<tr><td>Tệ nhất (ngược thứ tự)</td><td>O(n^2)</td></tr>
<tr><td>Trung bình</td><td>O(n^2)</td></tr>
<tr><td>Tốt nhất (đã sắp)</td><td>O(n) (có tối ưu dừng sớm)</td></tr>
</table>

<h2>4. Theo dõi từng bước</h2>
${code('cpp', `<span class="cmt">// a = {5, 2, 9, 1}</span>
<span class="cmt">// Lượt 1: 5 2 9 1 → 2 5 9 1 → 2 5 9 1 → 2 5 1 9</span>
<span class="cmt">// 9 nổi lên cuối</span>
<span class="cmt">// Lượt 2: 2 5 1 9 → 2 5 1 9 → 2 1 5 9</span>
<span class="cmt">// Kết quả: 1 2 5 9</span>`)}

<div class="callout bad">
<b>Lưu ý</b>
<ul>
<li>Bubble Sort chỉ dùng để <strong>hiểu nguyên lý</strong> — n lớn sẽ TLE</li>
<li>Trong thi: dùng <code>sort()</code> (O(n log n)) thay vì tự viết O(n^2)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết bubbleSort, so sánh với sort()

    return 0;
}`
};

// --- Bài 12.2: Selection Sort & Insertion Sort ---
LESSONS["12.2"] = {
  title: "Bài 12.2 — Selection Sort &amp; Insertion Sort",
  objectives: [
    "Viết Selection Sort (chọn phần tử nhỏ nhất)",
    "Viết Insertion Sort (chèn như xếp bài)",
    "So sánh 3 thuật toán O(n^2)"
  ],
  content: `
<h1>Selection Sort &amp; Insertion Sort</h1>

<h2>1. Selection Sort (sắp xếp chọn)</h2>
<p>Mỗi lượt <strong>chọn phần tử nhỏ nhất</strong> từ phần chưa sắp, đổi vào vị trí cần. Số lần swap tối đa n-1.</p>
${code('cpp', `<span class="kw">void</span> <span class="fn">selectionSort</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n - <span class="num">1</span>; i++) {
        <span class="kw">int</span> minIdx = i;
        <span class="kw">for</span> (<span class="kw">int</span> j = i + <span class="num">1</span>; j &lt; n; j++) {
            <span class="kw">if</span> (a[j] &lt; a[minIdx]) minIdx = j;
        }
        <span class="kw">swap</span>(a[i], a[minIdx]);  <span class="cmt">// đặt phần tử nhỏ nhất về vị trí i</span>
    }
}`)}

<h2>2. Insertion Sort (sắp xếp chèn)</h2>
<p>Như <strong>xếp bài</strong>: lấy từng thẻ, chèn vào vị trí đúng trong phần đã sắp. Nhanh khi mảng gần sắp.</p>
${code('cpp', `<span class="kw">void</span> <span class="fn">insertionSort</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt; n; i++) {
        <span class="kw">int</span> x = a[i], j = i - <span class="num">1</span>;
        <span class="kw">while</span> (j &gt;= <span class="num">0</span> &amp;&amp; a[j] &gt; x) {
            a[j + <span class="num">1</span>] = a[j];  <span class="cmt">// dịch phải</span>
            j--;
        }
        a[j + <span class="num">1</span>] = x;  <span class="cmt">// chèn x vào vị trí đúng</span>
    }
}`)}

<h2>3. So sánh 3 thuật toán O(n^2)</h2>
<table>
<tr><th></th><th>Bubble</th><th>Selection</th><th>Insertion</th></tr>
<tr><td>Số swap</td><td>Nhiều (O(n^2))</td><td>Ít (O(n))</td><td>Trung bình</td></tr>
<tr><td>Đã sắp sẵn</td><td>O(n) (có tối ưu)</td><td>O(n^2)</td><td><strong>O(n)</strong></td></tr>
<tr><td>Ổn định (stable)</td><td>Có</td><td>Có</td><td>Có</td></tr>
</table>

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>n &lt; ~1000: Insertion Sort có thể nhanh hơn Quick Sort (cache-friendly)</li>
<li>STL <code>sort()</code> dùng <strong>introsort</strong>: Quick + Heap + Insertion kết hợp</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết insertionSort và so sánh tốc độ với sort()

    return 0;
}`
};

// --- Bài 12.3: Quick Sort ---
LESSONS["12.3"] = {
  title: "Bài 12.3 — Quick Sort",
  objectives: [
    "Hiểu Quick Sort (chia trị và trị)",
    "Viết partition và quickSort đệ quy",
    "Biết điểm yếu: dữ liệu đã sắp → O(n^2)"
  ],
  content: `
<h1>Quick Sort</h1>

<h2>1. Nguyên tắc</h2>
<p><strong>Quick Sort</strong> dùng kỹ thuật <strong>chia trị và trị</strong> (divide &amp; conquer):</p>
<ol>
<li>Chọn <strong>pivot</strong> (thường là phần tử cuối hoặc giữa)</li>
<li><strong>Partition</strong>: chia mảng thành 2 phần — nhỏ hơn pivot | lớn hơn pivot</li>
<li>Đệ quy sắp 2 phần con</li>
</ol>

<h2>2. Code</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">partition</span>(<span class="kw">int</span> a[], <span class="kw">int</span> l, <span class="kw">int</span> r) {
    <span class="kw">int</span> pivot = a[r], i = l;  <span class="cmt">// pivot = phần tử cuối</span>
    <span class="kw">for</span> (<span class="kw">int</span> j = l; j &lt; r; j++) {
        <span class="kw">if</span> (a[j] &lt;= pivot) {
            <span class="kw">swap</span>(a[i], a[j]);
            i++;
        }
    }
    <span class="kw">swap</span>(a[i], a[r]);  <span class="cmt">// đặt pivot về đúng chỗ</span>
    <span class="kw">return</span> i;
}

<span class="kw">void</span> <span class="fn">quickSort</span>(<span class="kw">int</span> a[], <span class="kw">int</span> l, <span class="kw">int</span> r) {
    <span class="kw">if</span> (l &gt;= r) <span class="kw">return</span>;
    <span class="kw">int</span> p = partition(a, l, r);
    quickSort(a, l, p - <span class="num">1</span>);
    quickSort(a, p + <span class="num">1</span>, r);
}`)}

<h2>3. Độ phức tạp</h2>
<table>
<tr><th>Trường hợp</th><th>Độ phức tạp</th></tr>
<tr><td>Trung bình / tốt nhất</td><td>O(n log n)</td></tr>
<tr><td>Tệ nhất (pivot luôn cực đại/cực tiểu)</td><td>O(n^2)</td></tr>
</table>

<h2>4. Tránh trường hợp tệ nhất</h2>
${code('cpp', `<span class="cmt">// Chọn pivot ngẫu nhiên → giảm xác suất O(n^2)</span>
<span class="kw">void</span> <span class="fn">quickSort</span>(<span class="kw">int</span> a[], <span class="kw">int</span> l, <span class="kw">int</span> r) {
    <span class="kw">if</span> (l &gt;= r) <span class="kw">return</span>;
    <span class="kw">int</span> rnd = l + <span class="kw">int</span>(<span class="kw">rand</span>() % (r - l + <span class="num">1</span>));
    <span class="kw">swap</span>(a[rnd], a[r]);  <span class="cmt">// đổi pivot ngẫu nhiên về cuối</span>
    <span class="kw">int</span> p = partition(a, l, r);
    quickSort(a, l, p - <span class="num">1</span>);
    quickSort(a, p + <span class="num">1</span>, r);
}`)}

<div class="callout good">
<b>Đặc điểm</b>
<ul>
<li><strong>Không ổn định</strong>: 2 phần tử bằng nhau có thể đổi thứ tự</li>
<li>Sắp <strong>in-place</strong>: chỉ dùng O(log n) stack, không cần mảng phụ lớn</li>
<li>Thực tế nhanh hơn Merge Sort nhờ cache-friendly</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
#include <cstdlib>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    srand(time(0));

    // Viết quickSort với pivot ngẫu nhiên

    return 0;
}`
};

// --- Bài 12.4: Merge Sort ---
LESSONS["12.4"] = {
  title: "Bài 12.4 — Merge Sort",
  objectives: [
    "Hiểu Merge Sort (chia đôi, sắp, gộp)",
    "Viết merge và mergeSort",
    "Hiểu tại sao Merge Sort luôn O(n log n)"
  ],
  content: `
<h1>Merge Sort</h1>

<h2>1. Nguyên tắc</h2>
<p><strong>Merge Sort</strong> chia mảng đôi, sắp mỗi nửa đệ quy, rồi <strong>merge</strong> (gộp) 2 nửa đã sắp thành 1 nửa sắp. Luôn O(n log n) — không phụ thuộc dữ liệu.</p>

<h2>2. Code</h2>
${code('cpp', `<span class="kw">int</span> tmp[<span class="num">200005</span>];

<span class="kw">void</span> <span class="fn">merge</span>(<span class="kw">int</span> a[], <span class="kw">int</span> l, <span class="kw">int</span> m, <span class="kw">int</span> r) {
    <span class="kw">int</span> i = l, j = m + <span class="num">1</span>, k = l;
    <span class="kw">while</span> (i &lt;= m &amp;&amp; j &lt;= r) {
        <span class="kw">if</span> (a[i] &lt;= a[j]) tmp[k++] = a[i++];
        <span class="kw">else</span> tmp[k++] = a[j++];
    }
    <span class="kw">while</span> (i &lt;= m) tmp[k++] = a[i++];
    <span class="kw">while</span> (j &lt;= r) tmp[k++] = a[j++];
    <span class="kw">for</span> (<span class="kw">int</span> t = l; t &lt;= r; t++) a[t] = tmp[t];
}

<span class="kw">void</span> <span class="fn">mergeSort</span>(<span class="kw">int</span> a[], <span class="kw">int</span> l, <span class="kw">int</span> r) {
    <span class="kw">if</span> (l &gt;= r) <span class="kw">return</span>;
    <span class="kw">int</span> m = (l + r) / <span class="num">2</span>;
    mergeSort(a, l, m);
    mergeSort(a, m + <span class="num">1</span>, r);
    merge(a, l, m, r);
}`)}

<h2>3. Độ phức tạp</h2>
<table>
<tr><th></th><th>Thời gian</th><th>Bộ nhớ</th></tr>
<tr><td>Mọi trường hợp</td><td>O(n log n)</td><td>O(n) (mảng phụ)</td></tr>
</table>

<h2>4. Ứng dụng đặc biệt: đếm đảo (inversion)</h2>
<p>Đếm số cặp (i, j) sao cho i &lt; j nhưng a[i] &gt; a[j] — làm trong quá trình merge, O(n log n).</p>
${code('cpp', `<span class="kw">long</span> <span class="kw">long</span> inv = <span class="num">0</span>;
<span class="cmt">// trong merge: mỗi lần a[j] &lt; a[i] (j ở nửa phải)</span>
<span class="cmt">// → a[j] nhỏ hơn (i - i + 1) phần tử của nửa trái còn lại</span>
<span class="cmt">// inv += (m - i + 1);</span>`)}

<div class="callout good">
<b>Mẹo thi</b>
<ul>
<li>Đề yêu cầu "đếm số cặp đảo ngược" → Merge Sort đếm trong khi gộp</li>
<li>Đề yêu cầu "sắp xếp ổn định" → Merge Sort (Quick Sort không stable)</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

long long inv = 0;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Merge Sort + đếm số cặp đảo ngược

    return 0;
}`
};

// --- Bài 12.5: Binary Search ---
LESSONS["12.5"] = {
  title: "Bài 12.5 — Binary Search",
  objectives: [
    "Hiểu Binary Search trên mảng đã sắp",
    "Viết đúng boundary (tránh vòng lặp vô hạn)",
    "Ứng dụng binary search trên đáp án"
  ],
  content: `
<h1>Binary Search</h1>

<h2>1. Nguyên tắc</h2>
<p>Tìm giá trị trong <strong>mảng đã sắp</strong>: so với phần tử giữa, loại bỏ nửa không chứa đáp án. O(log n).</p>

<h2>2. Code (thủ công — hiểu rõ)</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">binarySearch</span>(<span class="kw">int</span> a[], <span class="kw">int</span> n, <span class="kw">int</span> x) {
    <span class="kw">int</span> l = <span class="num">0</span>, r = n - <span class="num">1</span>;
    <span class="kw">while</span> (l &lt;= r) {
        <span class="kw">int</span> mid = (l + r) / <span class="num">2</span>;
        <span class="kw">if</span> (a[mid] == x) <span class="kw">return</span> mid;
        <span class="kw">if</span> (a[mid] &lt; x) l = mid + <span class="num">1</span>;
        <span class="kw">else</span> r = mid - <span class="num">1</span>;
    }
    <span class="kw">return</span> -<span class="num">1</span>;  <span class="cmt">// không tìm thấy</span>
}`)}

<h2>3. Code (dùng STL)</h2>
${code('cpp', `<span class="cmt">// Tìm vị trí đầu tiên của x (hoặc nơi chèn)</span>
<span class="kw">auto</span> it = <span class="fn">lower_bound</span>(a, a + n, x);
<span class="kw">if</span> (it != a + n &amp;&amp; *it == x) <span class="cmt">// tìm thấy</span>
<span class="cmt">// upper_bound: vị trí đầu tiên LỚN HƠN x</span>
<span class="kw">auto</span> it2 = <span class="fn">upper_bound</span>(a, a + n, x);
<span class="cmt">// Số phần tử bằng x: it2 - it</span>`)}

<h2>4. Binary Search trên đáp án (tham số hóa)</h2>
<p>Nhiều bài: "tìm giá trị lớn nhất/nhỏ nhất thỏa điều kiện" — duyệt trên <strong>đáp án</strong> thay vì mảng.</p>
${code('cpp', `<span class="cmt">// Tìm số LỚN NHẤT x sao cho check(x) = true</span>
<span class="kw">int</span> l = <span class="num">0</span>, r = <span class="num">1000000000</span>;
<span class="kw">while</span> (l &lt; r) {
    <span class="kw">int</span> mid = (l + r + <span class="num">1</span>) / <span class="num">2</span>;  <span class="cmt">// làm tròn LÊN (tìm lớn nhất)</span>
    <span class="kw">if</span> (<span class="fn">check</span>(mid)) l = mid;      <span class="cmt">// mid được → thử lớn hơn</span>
    <span class="kw">else</span> r = mid - <span class="num">1</span>;
}
<span class="cmt">// l là đáp án</span>

<span class="cmt">// Tìm số NHỎ NHẤT x sao cho check(x) = true</span>
<span class="cmt">// while (l &lt; r) { mid = (l+r)/2; if (check(mid)) r = mid; else l = mid+1; }</span>`)}

<div class="callout bad">
<b>Bẫy kinh điển</b>
<ul>
<li><code>while (l &lt; r)</code> + <code>mid = (l+r)/2</code> + <code>r = mid</code> → có thể vô hạn khi r-l=1</li>
<li>Tìm <strong>lớn nhất</strong>: <code>mid = (l+r+1)/2</code>, <code>l = mid</code></li>
<li>Tìm <strong>nhỏ nhất</strong>: <code>mid = (l+r)/2</code>, <code>r = mid</code></li>
<li>Luôn test với n=1, n=2, và mảng có phần tử lặp</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Binary search thủ công + lower_bound

    return 0;
}`
};

// --- Bài 12.6: Lower/Upper bound & tổng kết chương 12 ---
LESSONS["12.6"] = {
  title: "Bài 12.6 — Lower/Upper bound &amp; tổng kết chương 12",
  objectives: [
    "Hiểu lower_bound và upper_bound",
    "Đếm số phần tử bằng giá trị x",
    "Tổng kết các thuật toán sắp xếp & tìm kiếm"
  ],
  content: `
<h1>Lower/Upper bound &amp; tổng kết chương 12</h1>

<h2>1. lower_bound &amp; upper_bound</h2>
${code('cpp', `<span class="cmt">// a đã sắp: {1, 3, 3, 3, 5, 7}</span>
<span class="kw">int</span> lb = <span class="fn">lower_bound</span>(a, a + n, <span class="num">3</span>) - a;  <span class="cmt">// 1 (a[1] = 3, đầu tiên &gt;= 3)</span>
<span class="kw">int</span> ub = <span class="fn">upper_bound</span>(a, a + n, <span class="num">3</span>) - a;  <span class="cmt">// 4 (đầu tiên &gt; 3)</span>
<span class="kw">int</span> count = ub - lb;  <span class="cmt">// 3 (số phần tử == 3)</span>`)}

<h2>2. Đếm phần tử theo điều kiện</h2>
${code('cpp', `<span class="cmt">// Số phần tử &lt;= x: lower_bound(x + 1) - begin</span>
<span class="cmt">// Số phần tử &lt;  x: lower_bound(x)     - begin</span>
<span class="cmt">// Số phần tử &gt;  x: end - upper_bound(x)</span>
<span class="cmt">// Số phần tử &gt;= x: end - lower_bound(x)</span>

<span class="kw">auto</span> it = <span class="fn">lower_bound</span>(a, a + n, x + <span class="num">1</span>);
<span class="kw">int</span> leCount = it - a;  <span class="cmt">// số phần tử &lt;= x</span>`)}

<h2>3. Bảng tổng kết chương 12</h2>
<table>
<tr><th>Thuật toán</th><th>Thời gian</th><th>Đặc điểm</th></tr>
<tr><td>Bubble/Selection/Insertion</td><td>O(n^2)</td><td>Đơn giản, n nhỏ</td></tr>
<tr><td>Quick Sort</td><td>O(n log n) tb</td><td>In-place, không stable</td></tr>
<tr><td>Merge Sort</td><td>O(n log n)</td><td>Stable, O(n) memory</td></tr>
<tr><td>Binary Search</td><td>O(log n)</td><td>Mảng đã sắp</td></tr>
<tr><td>lower_bound/upper_bound</td><td>O(log n)</td><td>Đếm / tìm vị trí</td></tr>
</table>

<h2>4. Bài tập tổng hợp</h2>
<ol>
<li>Sắp xếp n số, tìm số lần xuất hiện của x (upper - lower)</li>
<li>Đếm số cặp (i,j) sao cho a[i]+a[j]=target (sắp + 2 con trỏ)</li>
<li>Binary search trên đáp án: tìm kích thước lớn nhất thỏa điều kiện</li>
<li>Merge Sort đếm số cặp đảo ngược</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 12. Sang chương 13, chúng ta sẽ học về <strong>đệ quy &amp; quay lui</strong>.
</div>
`,
  starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Bài tập tổng hợp sắp xếp & tìm kiếm

    return 0;
}`
};
