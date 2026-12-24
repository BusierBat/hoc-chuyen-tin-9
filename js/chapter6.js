// ============================================================
// CHƯƠNG 6: Xâu ký tự (string) (6 bài)
// ============================================================

// --- Bài 6.1: string cơ bản ---
LESSONS["6.1"] = {
  title: "Bài 6.1 — string cơ bản",
  objectives: [
    "Hiểu string là gì và cách khai báo",
    "Biết cách truy cập ký tự trong string",
    "Ứng dụng string trong bài toán thực tế"
  ],
  content: `
<h1>string cơ bản</h1>

<h2>1. string là gì?</h2>
<p><strong>string</strong> (chuỗi ký tự) là dãy các ký tự, dùng để lưu tên, từ, câu. C++ có 2 cách lưu chuỗi:</p>
<ul>
<li><code>char[]</code> (C-style): <code>char s[] = "Hello"</code> — cần quản lý ký tự null</li>
<li><code>string</code> (C++11+): <code>string s = "Hello"</code> — <strong>khuyến dùng</strong></li>
</ul>

<h2>2. Khai báo &amp; gán string</h2>
${code('cpp', `<span class="kw">string</span> s;              <span class="cmt">// Chuỗi rỗng</span>
s = <span class="str">"Xin chao"</span>;     <span class="cmt">// Gán giá trị</span>
<span class="kw">string</span> t = s;        <span class="cmt">// Copy chuỗi</span>
<span class="kw">string</span> u = <span class="str">"Hello"</span>;  <span class="cmt">// Khai báo kèm giá trị</span>`)}

<h2>3. Truy cập ký tự</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"ABC"</span>;
cout &lt;&lt; s[<span class="num">0</span>];  <span class="cmt">// A</span>
cout &lt;&lt; s[<span class="num">1</span>];  <span class="cmt">// B</span>
cout &lt;&lt; s[<span class="num">2</span>];  <span class="cmt">// C</span>`)}

<h2>4. Độ dài &amp; nối chuỗi</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Hello"</span>;
<span class="kw">int</span> len = s.length();  <span class="cmt">// 5</span>

<span class="kw">string</span> t = s + <span class="str">" World"</span>;  <span class="cmt">// "Hello World"</span>
s += <span class="str">"!"</span>;                  <span class="cmt">// s = "Hello World!"</span>`)}

<h2>5. So sánh chuỗi</h2>
${code('cpp', `<span class="kw">string</span> a = <span class="str">"ABC"</span>;
<span class="kw">string</span> b = <span class="str">"ABD"</span>;

<span class="kw">if</span> (a == b) <span class="cmt">// false</span>
<span class="kw">if</span> (a &lt; b)  <span class="cmt">// true (lexicographic order)</span>`)}

<div class="callout bad">
<b>Bẫy khi dùng char[]</b>
<ul>
<li><code>char s[10]</code> chỉ chứa được 9 ký tự + null <code>\0</code></li>
<li>Vượt giới hạn → segmentation fault (không có kiểm tra)</li>
<li><code>string</code> tự động quản lý bộ nhớ, an toàn hơn nhiều</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Tạo string, in ra, đo độ dài

    return 0;
}`
};

// --- Bài 6.2: Hàm string thường dùng ---
LESSONS["6.2"] = {
  title: "Bài 6.2 — Hàm string thường dùng",
  objectives: [
    "Biết các hàm string quan trọng",
    "Dùng find(), substr(), replace()",
    "Ứng dụng trong bài toán thực tế"
  ],
  content: `
<h1>Hàm string thường dùng</h1>

<h2>1. Các hàm quan trọng</h2>
<table>
<tr><th>Hàm</th><th>Công dụng</th><th>Ví dụ</th></tr>
<tr><td><code>length()</code></td><td>Đo độ dài</td><td><code>s.length() = 5</code></td></tr>
<tr><td><code>empty()</code></td><td>Chuỗi rỗng?</td><td><code>s.empty() = true</code></td></tr>
<tr><td><code>substr(pos, len)</code></td><td>Cắt đoạn</td><td><code>s.substr(1,3) = "ell"</code></td></tr>
<tr><td><code>find(sub)</code></td><td>Tìm vị trí</td><td><code>s.find("o") = 4</code></td></tr>
<tr><td><code>replace(from, len, str)</code></td><td>Thay đoạn</td><td><code>s.replace(0,5,"Hi")</code></td></tr>
</table>

<h2>2. Tìm kiếm từ trong chuỗi</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Xin chao, toi la Bao"</span>;
<span class="kw">size_t</span> pos = s.find(<span class="str">"Bao"</span>);
<span class="kw">if</span> (pos != <span class="kw">string</span>::npos) {
    cout &lt;&lt; <span class="str">"Tim thay o vi tri: "</span> &lt;&lt; pos;
}
<span class="cmt">// In ra: Tim thay o vi tri: 16</span>`)}

<h2>3. Cắt chuỗi thành các từ</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Xin chao the gioi"</span>;
stringstream ss(s);
<span class="kw">string</span> word;
<span class="kw">while</span> (ss &gt;&gt; word) {
    cout &lt;&lt; word &lt;&lt; <span class="str">"\n"</span>;
}`)}

<h2>4. Thay thế trong chuỗi</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Hello World"</span>;
s.replace(<span class="num">0</span>, <span class="num">5</span>, <span class="str">"Hi"</span>);
<span class="cmt">// s = "Hi World"</span>`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Dùng <code>find()</code> khi chỉ cần kiểm tra tồn tại (nhanh)</li>
<li><code>substr(pos, len)</code> — cắt từ vị trí pos, lấy len ký tự</li>
<li><code>string::npos</code> là giá trị đặc biệt, không phải -1</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Dùng find(), substr() để xử lý chuỗi

    return 0;
}`
};

// --- Bài 6.3: Duyệt &amp; tìm kiếm trong string ---
LESSONS["6.3"] = {
  title: "Bài 6.3 — Duyệt &amp; tìm kiếm trong string",
  objectives: [
    "Duyệt từng ký tự trong string",
    "Đếm số lần xuất hiện của ký tự",
    "Tìm kiếm thủ công và bằng find()"
  ],
  content: `
<h1>Duyệt &amp; tìm kiếm trong string</h1>

<h2>1. Duyệt từng ký tự</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Hello"</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; s.length(); i++) {
    cout &lt;&lt; s[i] &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// In ra: H e l l o</span>

<span class="cmt">// Cách C++11 (range-based for)</span>
<span class="kw">for</span> (<span class="kw">char</span> c : s) {
    cout &lt;&lt; c &lt;&lt; <span class="str">" "</span>;
}`)}

<h2>2. Đếm số lần xuất hiện</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Hello"</span>;
<span class="kw">char</span> c = <span class="str">'o'</span>;
<span class="kw">int</span> dem = <span class="num">0</span>;
<span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; s.length(); i++) {
    <span class="kw">if</span> (s[i] == c) dem++;
}
cout &lt;&lt; <span class="str">"So lan xuat hien: "</span> &lt;&lt; dem;
<span class="cmt">// So lan xuat hien: 1</span>`)}

<h2>3. Tìm kiếm xâu con (substring)</h2>
${code('cpp', `<span class="kw">string</span> text = <span class="str">"Xin chao, toi la Bao"</span>;
<span class="kw">string</span> sub = <span class="str">"Bao"</span>;

<span class="cmt">// Cách 1: Dùng find()</span>
<span class="kw">if</span> (text.find(sub) != <span class="kw">string</span>::npos) {
    cout &lt;&lt; <span class="str">"Tim thay"</span>;
}`)}

<div class="callout good">
<b>Mẹo</b>
<ul>
<li>Duyệt bằng index khi cần vị trí: <code>for (int i = 0; i &lt; s.length(); i++)</code></li>
<li>Duyệt bằng range-based for khi chỉ cần giá trị: <code>for (char c : s)</code></li>
<li><code>find()</code> trả về <code>string::npos</code> nếu không tìm thấy</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Duyệt và tìm kiếm trong string

    return 0;
}`
};

// --- Bài 6.4: Xâu con &amp; prefix ---
LESSONS["6.4"] = {
  title: "Bài 6.4 — Xâu con &amp; prefix",
  objectives: [
    "Hiểu xâu con (substring) là gì",
    "Biết cách kiểm tra prefix, suffix",
    "Ứng dụng trong bài toán thực tế"
  ],
  content: `
<h1>Xâu con &amp; prefix</h1>

<h2>1. Xâu con (substring)</h2>
<p><strong>Xâu con</strong> là đoạn liên tiếp của chuỗi gốc.</p>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Xin chao"</span>;
<span class="kw">string</span> sub = s.substr(<span class="num">4</span>, <span class="num">4</span>);  <span class="cmt">// "chao"</span>
<span class="kw">string</span> prefix = s.substr(<span class="num">0</span>, <span class="num">3</span>); <span class="cmt">// "Xin"</span>
<span class="kw">string</span> suffix = s.substr(<span class="num">4</span>);     <span class="cmt">// "chao" (từ index 4 đến cuối)</span>`)}

<h2>2. Kiểm tra prefix/suffix</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"Xin chao"</span>;
<span class="kw">string</span> p = <span class="str">"Xin"</span>;
<span class="kw">string</span> q = <span class="str">"chao"</span>;

<span class="kw">bool</span> isPrefix = (s.substr(<span class="num">0</span>, p.length()) == p);
<span class="kw">bool</span> isSuffix = (s.substr(s.length() - q.length()) == q);

cout &lt;&lt; isPrefix &lt;&lt; <span class="str">" "</span> &lt;&lt; isSuffix;
<span class="cmt">// 1 1</span>`)}

<h2>3. Ứng dụng thực tế</h2>
<ul>
<li>Kiểm tra email: <code>user@domain.com</code> — prefix <code>"user@"</code>, suffix <code>".com"</code></li>
<li>Tìm URL trong text: kiểm tra prefix <code>"http://"</code> hoặc <code>"https://"</code></li>
<li>Parse log: đọc prefix (timestamp), suffix (message)</li>
</ul>

<div class="callout good">
<b>Mẹo</b>
<ul>
<li><code>substr(0, len)</code> → lấy prefix</li>
<li><code>substr(s.length() - len)</code> → lấy suffix</li>
<li>So sánh bằng <code>==</code> để kiểm tra</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Kiểm tra prefix và suffix

    return 0;
}`
};

// --- Bài 6.5: Xâu &amp; số ---
LESSONS["6.5"] = {
  title: "Bài 6.5 — Xâu &amp; số",
  objectives: [
    "Chuyển string sang số và ngược lại",
    "Xử lý string chứa số",
    "Ứng dụng parse số từ chuỗi"
  ],
  content: `
<h1>Xâu &amp; số</h1>

<h2>1. Số → string</h2>
${code('cpp', `<span class="kw">int</span> n = <span class="num">42</span>;
<span class="kw">string</span> s = to_string(n);  <span class="cmt">// "42"</span>

<span class="kw">double</span> d = <span class="num">3.14</span>;
<span class="kw">string</span> s2 = to_string(d);  <span class="cmt">// "3.140000" (6 chữ số thập phân)</span>`)}

<h2>2. String → số</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"123"</span>;
<span class="kw">int</span> n = stoi(s);  <span class="cmt">// 123</span>

<span class="kw">string</span> s2 = <span class="str">"3.14"</span>;
<span class="kw">double</span> d = stod(s2);  <span class="cmt">// 3.14</span>

<span class="kw">string</span> s3 = <span class="str">"9999999999"</span>;
<span class="kw">long</span> <span class="kw">long</span> n2 = stoll(s3);  <span class="cmt">// 9999999999</span>`)}

<h2>3. Parse số từ chuỗi có dấu</h2>
${code('cpp', `<span class="kw">string</span> s = <span class="str">"1,234,567"</span>;
<span class="kw">string</span> t = <span class="str">""</span>;
<span class="kw">for</span> (<span class="kw">char</span> c : s) {
    <span class="kw">if</span> (isdigit(c)) t += c;
}
<span class="kw">int</span> n = stoi(t);  <span class="cmt">// 1234567</span>`)}

<h2>4. Ứng dụng thực tế</h2>
<ul>
<li>Parse số từ input có dấu phẩy</li>
<li>Định dạng số (thousands separator)</li>
<li>Convert mã số (ID, mã bưu chính) thành số</li>
</ul>

<div class="callout good">
<b>Mẹo</b>
<ul>
<li><code>to_string(n)</code> — số → string</li>
<li><code>stoi(s)</code> — string → int, <code>stod(s)</code> — string → double</li>
<li>Lọc ký tự số bằng <code>isdigit(c)</code> trước khi convert</li>
</ul>
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Chuyển đổi string sang số và ngược lại

    return 0;
}`
};

// --- Bài 6.6: Tổng kết chương 6 ---
LESSONS["6.6"] = {
  title: "Bài 6.6 — Tổng kết chương 6",
  objectives: [
    "Ôn tập xâu ký tự",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 6</h1>

<h2>Bảng tóm tắt</h2>
<table>
<tr><th>Khái niệm</th><th>Cú pháp</th><th>Dùng khi nào</th></tr>
<tr><td>string</td><td><code>string s = "abc"</code></td><td>Lưu chuỗi</td></tr>
<tr><td>length()</td><td><code>s.length()</code></td><td>Đo độ dài</td></tr>
<tr><td>substr()</td><td><code>s.substr(1, 3)</code></td><td>Cắt đoạn</td></tr>
<tr><td>find()</td><td><code>s.find("o")</code></td><td>Tìm vị trí</td></tr>
<tr><td>stoi()</td><td><code>stoi("123")</code></td><td>String → int</td></tr>
<tr><td>to_string()</td><td><code>to_string(42)</code></td><td>int → string</td></tr>
</table>

<h2>Bài tập tổng hợp</h2>
<ol>
<li>Nhập tên, in ra chữ hoa (dùng <code>toupper</code>)</li>
<li>Kiểm tra email có chứa <code>@</code> và <code>.</code> không</li>
<li>Đếm số từ trong câu (tách bằng khoảng trắng)</li>
<li>Parse chuỗi <code>"1,234,567"</code> thành số 1234567</li>
</ol>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 6. Sang chương 7, chúng ta sẽ học về <strong>hàm (function)</strong>.
</div>
`,
  starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết chương trình xử lý string

    return 0;
}`
};
