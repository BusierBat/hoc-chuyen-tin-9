// ============================================================
// CHƯƠNG 4: Vòng lặp (for, while, do-while) (6 bài)
// ============================================================

// --- Bài 4.1: for ---
LESSONS["4.1"] = {
  title: "Bài 4.1 — for",
  objectives: [
    "Hiểu cấu trúc for",
    "Biết cách viết vòng lặp for",
    "Ứng dụng for trong bài toán thực tế"
  ],
  content: `
<h1>for</h1>

<h2>1. Cú pháp for</h2>
${code('cpp', `<span class="kw">for</span> (khởi_tạo; điều_kiện; bước_cập_nhật) {
    <span class="cmt">// Code chạy mỗi vòng lặp</span>
}`)}

<h2>2. Ví dụ cơ bản</h2>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">10</span>; i++) {
    cout &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// In ra: 1 2 3 4 5 6 7 8 9 10</span>`)}

<h2>3. Duyệt mảng với for</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">5</span>] = {<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>, <span class="num">5</span>};
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">5</span>; i++) {
    cout &lt;&lt; a[i] &lt;&lt; <span class="str">" "</span>;
}`)}

<h2>4. Bước nhảy tùy chỉnh</h2>
${code('cpp', `<span class="cmt">// In các số chẵn từ 1 đến 10</span>
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">2</span>; i &lt;= <span class="num">10</span>; i += <span class="num">2</span>) {
    cout &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// In ra: 2 4 6 8 10</span>`)}

<div class="callout good">
<b>Định dạng for chuẩn</b>
<ul>
<li>Khởi tạo: <code>int i = start;</code></li>
<li>Điều kiện: <code>i &lt;= end</code> hoặc <code>i &lt; end</code></li>
<li>Cập nhật: <code>i++</code> hoặc <code>i += step</code></li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết for để in số từ 1 đến 100
    
    return 0;
}`
};

// --- Bài 4.2: while ---
LESSONS["4.2"] = {
  title: "Bài 4.2 — while",
  objectives: [
    "Hiểu cấu trúc while",
    "Biết khi nào dùng while thay vì for",
    "Ứng dụng while trong bài toán thực tế"
  ],
  content: `
<h1>while</h1>

<h2>1. Cú pháp while</h2>
${code('cpp', `<span class="kw">while</span> (điều_kiện) {
    <span class="cmt">// Code chạy khi điều kiện đúng</span>
}`)}

<h2>2. Ví dụ cơ bản</h2>
${code('cpp', `<span class="kw">int</span> i = <span class="num">1</span>;
<span class="kw">while</span> (i &lt;= <span class="num">10</span>) {
    cout &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
    i++;
}
<span class="cmt">// In ra: 1 2 3 4 5 6 7 8 9 10</span>`)}

<h2>3. So sánh for vs while</h2>
<table>
<tr><th>for</th><th>while</th></tr>
<tr><td>Biết rõ số vòng lặp</td><td>Không biết trước số vòng lặp</td></tr>
<tr><td>Khởi tạo, điều kiện, cập nhật trong 1 dòng</td><td>Phân tách rõ ràng</td></tr>
<tr><td>Phù hợp với duyệt mảng, vòng lặp cố định</td><td>Phù hợp với xử lý đến khi thỏa mãn điều kiện</td></tr>
</table>

<h2>4. Ứng dụng thực tế</h2>
${code('cpp', `<span class="kw">int</span> n;
cin &gt;&gt; n;

<span class="cmt">// Đếm số chữ số</span>
<span class="kw">int</span> dem = <span class="num">0</span>;
<span class="kw">while</span> (n &gt; <span class="num">0</span>) {
    dem++;
    n /= <span class="num">10</span>;
}
cout &lt;&lt; <span class="str">"So chu so: "</span> &lt;&lt; dem;`)}

<div class="callout bad">
<b>Vòng lặp vô hạn</b>
Nếu điều kiện trong while không bao giờ sai, vòng lặp sẽ chạy mãi mãi. Luôn đảm bảo có cách thoát ra.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết while để đếm số chữ số của n
    
    return 0;
}`
};

// --- Bài 4.3: do-while ---
LESSONS["4.3"] = {
  title: "Bài 4.3 — do-while",
  objectives: [
    "Hiểu cấu trúc do-while",
    "Biết khác biệt giữa do-while và while",
    "Ứng dụng do-while trong bài toán thực tế"
  ],
  content: `
<h1>do-while</h1>

<h2>1. Cú pháp do-while</h2>
${code('cpp', `<span class="kw">do</span> {
    <span class="cmt">// Code chạy ít nhất 1 lần</span>
} <span class="kw">while</span> (điều_kiện);`)}

<h2>2. Khác biệt với while</h2>
<ul>
<li><strong>while</strong>: kiểm tra điều kiện TRƯỚC, có thể không chạy lần nào</li>
<li><strong>do-while</strong>: chạy TRƯỚC, sau đó kiểm tra điều kiện — đảm bảo chạy ít nhất 1 lần</li>
</ul>

<h2>3. Ví dụ thực tế</h2>
${code('cpp', `<span class="kw">int</span> chon;
<span class="kw">do</span> {
    cin &gt;&gt; chon;
    <span class="kw">if</span> (chon &lt; <span class="num">1</span> || chon &gt; <span class="num">10</span>) {
        cout &lt;&lt; <span class="str">"Nhap lai"</span>;
    }
} <span class="kw">while</span> (chon &lt; <span class="num">1</span> || chon &gt; <span class="num">10</span>);

<span class="cmt">// Sau khi thoát, chon nằm trong [1, 10]</span>`)}

<h2>4. Ứng dụng trong menu</h2>
${code('cpp', `<span class="kw">int</span> chon;
<span class="kw">do</span> {
    cout &lt;&lt; <span class="str">"Menu:\n1. Them\n2. Xoa\n3. Thoat\n">;
    cin &gt;&gt; chon;
    <span class="kw">switch</span> (chon) {
        <span class="kw">case</span> <span class="num">1</span>: cout &lt;&lt; <span class="str">"Them"</span>; <span class="kw">break</span>;
        <span class="kw">case</span> <span class="num">2</span>: cout &lt;&lt; <span class="str">"Xoa"</span>; <span class="kw">break</span>;
        <span class="kw">case</span> <span class="num">3</span>: <span class="cmt">// thoát</span> <span class="kw">break</span>;
    }
} <span class="kw">while</span> (chon != <span class="num">3</span>);`)}

<div class="callout good">
<b>Khi nào dùng do-while?</b>
Khi bạn muốn code chạy ít nhất 1 lần rồi mới kiểm tra điều kiện. Phổ biến trong menu, nhập dữ liệu.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết do-while để nhập cho đến khi thỏa điều kiện
    
    return 0;
}`
};

// --- Bài 4.4: Vòng lặp lồng nhau ---
LESSONS["4.4"] = {
  title: "Bài 4.4 — Vòng lặp lồng nhau",
  objectives: [
    "Hiểu vòng lặp lồng nhau",
    "Biết cách đếm số vòng lặp",
    "Ứng dụng vòng lặp lồng trong bài toán thực tế"
  ],
  content: `
<h1>Vòng lặp lồng nhau</h1>

<h2>1. Cú pháp</h2>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= m; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j &lt;= n; j++) {
        cout &lt;&lt; i &lt;&lt; <span class="str">" "</span> &lt;&lt; j &lt;&lt; <span class="str">"\n"</span>;
    }
}`)}

<h2>2. Số vòng lặp</h2>
<p>Vòng lặp lồng nhau m × n sẽ chạy tổng cộng <code>m × n</code> lần.</p>

<h2>3. Ví dụ thực tế: Bảng cửu chương</h2>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">9</span>; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j &lt;= <span class="num">9</span>; j++) {
        cout &lt;&lt; i &lt;&lt; <span class="str">"x"</span> &lt;&lt; j &lt;&lt; <span class="str">" = "</span> &lt;&lt; i * j &lt;&lt; <span class="str">"\n"</span>;
    }
    cout &lt;&lt; <span class="str">"----</span>" &lt;&lt; endl;
}`)}

<h2>4. Duyệt ma trận</h2>
${code('cpp', `<span class="kw">int</span> a[<span class="num">3</span>][<span class="num">4</span>];
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">3</span>; i++) {
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; <span class="num">4</span>; j++) {
        cin &gt;&gt; a[i][j];
    }
}`)}

<div class="callout bad">
<b>Phân tích độ phức tạp</b>
Vòng lặp lồng nhau O(m × n). Nếu m = n = N, độ phức tạp O(N²) — rất quan trọng trong thi.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết vòng lặp lồng nhau in bảng cửu chương
    
    return 0;
}`
};

// --- Bài 4.5: break & continue ---
LESSONS["4.5"] = {
  title: "Bài 4.5 — break & continue",
  objectives: [
    "Hiểu break và continue",
    "Biết khi nào dùng mỗi lệnh",
    "Ứng dụng break & continue trong bài toán thực tế"
  ],
  content: `
<h1>break &amp; continue</h1>

<h2>1. break</h2>
<p>Thoát khỏi vòng lặp ngay lập tức:</p>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">100</span>; i++) {
    <span class="kw">if</span> (i == <span class="num">50</span>) {
        <span class="kw">break</span>;  <span class="cmt">// Thoát vòng lặp khi i = 50</span>
    }
    cout &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// In ra: 1 2 3 ... 49</span>`)}

<h2>2. continue</h2>
<p>Nhảy sang vòng lặp tiếp theo, bỏ qua phần còn lại:</p>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">10</span>; i++) {
    <span class="kw">if</span> (i % <span class="num">2</span> == <span class="num">0</span>) {
        <span class="kw">continue</span>;  <span class="cmt">// Bỏ qua số chẵn</span>
    }
    cout &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// In ra: 1 3 5 7 9</span>`)}

<h2>3. So sánh break vs continue</h2>
<table>
<tr><th>break</th><th>continue</th></tr>
<tr><td>Thoát hoàn toàn khỏi vòng lặp</td><td>Nhảy sang vòng lặp tiếp theo</td></tr>
<tr><td>Dùng khi tìm thấy kết quả</td><td>Dùng khi muốn bỏ qua 1 trường hợp</td></tr>
</table>

<h2>4. Ứng dụng thực tế: Tìm số nguyên tố</h2>
${code('cpp', `<span class="kw">for</span> (<span class="kw">int</span> n = <span class="num">1</span>; n &lt;= <span class="num">20</span>; n++) {
    <span class="kw">bool</span> nguyen_to = <span class="kw">true</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">2</span>; i * i &lt;= n; i++) {
        <span class="kw">if</span> (n % i == <span class="num">0</span>) {
            nguyen_to = <span class="kw">false</span>;
            <span class="kw">break</span>;
        }
    }
    <span class="kw">if</span> (nguyen_to &amp;&amp; n &gt;= <span class="num">2</span>) {
        cout &lt;&lt; n &lt;&lt; <span class="str">" "</span>;
    }
}`)}

<div class="callout good">
<b>Mẹo</b>
Dùng <code>break</code> khi đã tìm thấy kết quả, dùng <code>continue</code> để bỏ qua các trường hợp không quan tâm.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Dùng break để tìm số nguyên tố đầu tiên
    
    return 0;
}`
};

// --- Bài 4.6: Tổng kết chương 4 ---
LESSONS["4.6"] = {
  title: "Bài 4.6 — Tổng kết chương 4",
  objectives: [
    "Ôn tập chương 4",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 4</h1>

<h2>Bảng so sánh các loại vòng lặp</h2>
<table>
<tr><th>Vòng lặp</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>for</td><td><code>for (i = start; i &lt; end; i++)</code></td><td>Biết rõ số lần lặp</td></tr>
<tr><td>while</td><td><code>while (đk)</code></td><td>Không biết trước số lần lặp</td></tr>
<tr><td>do-while</td><td><code>do { ... } while (đk)</code></td><td>Chạy ít nhất 1 lần</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Vết vòng lặp for để tính tổng từ 1 đến n</li>
<li>Dùng while để đếm số chữ số của n</li>
<li>Dùng do-while cho menu 3 lựa chọn</li>
<li>Dùng vòng lặp lồng nhau in hình tam giác sao</li>
<li>Dùng break để tìm ước số nhỏ nhất của n</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 4. Sang chương 5, chúng ta sẽ học về <strong>mảng (1 chiều & 2 chiều)</strong>.
</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Viết chương trình sử dụng vòng lặp
    
    return 0;
}`
};
