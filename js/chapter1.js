// ============================================================
// CHƯƠNG 1: Nhập môn C++ & Cấu trúc chương trình (6 bài)
// ============================================================

// --- Bài 1.1: Làm quen với C++ và chương trình đầu tiên ---
LESSONS["1.1"] = {
  title: "Bài 1.1 — Làm quen với C++ và chương trình đầu tiên",
  objectives: [
    "Hiểu C++ là gì và tại sao dân chuyên Tin phải dùng C++",
    "Biết cấu trúc tối thiểu của một chương trình C++",
    "Viết, biên dịch và chạy chương trình \"Hello World\"",
    "Hiểu vai trò của hàm main(), thư viện, và lệnh return"
  ],
  content: `
<h1>Làm quen với C++ và chương trình đầu tiên</h1>

<h2>1. C++ là gì? Vì sao dân chuyên Tin chọn C++?</h2>
<p><strong>C++</strong> (đọc là \"C cộng cộng\") là ngôn ngữ lập trình do <em>Bjarne Stroustrup</em> phát triển từ năm 1979, kế thừa từ ngôn ngữ C. C++ là ngôn ngữ <strong>biên dịch</strong> (compiled): mã nguồn phải được dịch sang mã máy trước khi chạy.</p>

<div class="callout good">
<b>Vì sao C++ là \"vũ khí\" của dân chuyên Tin?</b>
<ul>
<li><strong>Tốc độ:</strong> C++ nhanh gần như C, chỉ chậm hơn assembly một chút. Trong các kỳ thi HSG, QG, IOI, thời gian chạy là yếu tố sống còn.</li>
<li><strong>Kiểm soát bộ nhớ:</strong> Bạn quyết định chính xác biến nào nằm trên stack, heap — rất quan trọng khi xử lý dữ liệu lớn.</li>
<li><strong>STL mạnh mẽ:</strong> Thư viện chuẩn cung cấp sẵn <code>vector</code>, <code>sort</code>, <code>map</code>, <code>set</code>... giúp code ngắn gọn mà vẫn nhanh.</li>
<li><strong>Đa nền tảng:</strong> Code C++ chạy được trên mọi hệ điều hành, mọi máy chấm thi.</li>
</ul>
</div>

<h2>2. Cấu trúc tối thiểu của một chương trình C++</h2>
<p>Mọi chương trình C++ hợp lệ đều cần có <strong>hàm <code>main()</code></strong>. Đây là điểm khởi đầu — khi bạn chạy file, máy tính sẽ tìm hàm <code>main</code> và thực thi từ đó.</p>

${code('cpp', `<span class="cmt">// Chương trình C++ nhỏ nhất có thể chạy</span>
<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<p>Giải thích từng dòng:</p>
<ul>
<li><code>int main()</code> — khai báo hàm chính, trả về kiểu <code>int</code> (số nguyên).</li>
<li><code>{ ... }</code> — cặp ngoặc nhọn bao thân hàm.</li>
<li><code>return 0;</code> — trả về 0, báo hiệu \"chương trình chạy thành công\".</li>
</ul>

<h2>3. Chương trình \"Hello World\"</h2>
${code('cpp', `<span class="cmt">#include &lt;iostream&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">int</span> <span class="fn">main</span>() {
    cout &lt;&lt; <span class="str">"Hello World"</span> &lt;&lt; endl;
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h3>Phân tích chi tiết từng dòng</h3>
<p><strong>Dòng 1: <code>#include &lt;iostream&gt;</code></strong> — chỉ thị tiền xử lý, nạp thư viện iostream để dùng <code>cout</code>, <code>cin</code>.</p>
<p><strong>Dòng 2: <code>using namespace std;</code></strong> — cho phép viết <code>cout</code> thay vì <code>std::cout</code>.</p>
<p><strong>Dòng 5: <code>cout &lt;&lt; "Hello World" &lt;&lt; endl;</code></strong></p>
<ul>
<li><code>cout</code> — đối tượng đại diện cho màn hình.</li>
<li><code>&lt;&lt;</code> — toán tử chèn, đẩy chuỗi "Hello World" vào màn hình.</li>
<li><code>endl</code> — xuống dòng (end line), tương đương <code>\\n</code>.</li>
</ul>

<h2>4. Biên dịch và chạy</h2>
<ol class="steps">
<div class="step"><strong>Biên dịch:</strong> <code>g++ -O2 -std=c++17 main.cpp -o main.exe</code> (Windows) hoặc <code>g++ -O2 -std=c++17 main.cpp -o main</code> (Linux/macOS).</div>
<div class="step"><strong>Chạy:</strong> <code>main.exe</code> (Windows) hoặc <code>./main</code> (Linux/macOS).</div>
</ol>

<div class="callout good">
<b>Cờ biên dịch chuẩn thi chuyên tin:</b>
<code>g++ -O2 -std=c++17</code> — <code>-O2</code> tối ưu tốc độ, <code>-std=c++17</code> dùng chuẩn C++17 (tiên tiến, phổ biến trong thi).</div>

<div class="callout bad">
<b>Không được quên:</b> Mọi chương trình C++ chạy được phải có hàm <code>main()</code>. Không có <code>main</code> thì chương trình không biết bắt đầu từ đâu.</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main() {
    // Viết chương trình in ra "Xin chào chuyên tin"

    return 0;
}`
};

// --- Bài 1.2: Nhập dữ liệu từ bàn phím với cin ---
LESSONS["1.2"] = {
  title: "Bài 1.2 — Nhập dữ liệu từ bàn phím với cin",
  objectives: [
    "Hiểu cách nhập dữ liệu bằng cin",
    "Biết nhập nhiều biến",
    "Xử lý lỗi nhập phổ biến"
  ],
  content: `
<h1>Nhập dữ liệu từ bàn phím với cin</h1>

<h2>1. Tại sao cần nhập dữ liệu?</h2>
<p>Chương trình cần <strong>nhận dữ liệu từ người dùng</strong> để xử lý. Trong C++, công cụ để nhập là <code>cin</code> (đọc là \"c-in\", viết tắt của character input).</p>

<h2>2. Cú pháp cơ bản</h2>
${code('cpp', `<span class="cmt">#include &lt;iostream&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> n;
    cin &gt;&gt; n;
    cout &lt;&lt; <span class="str">"Ban vua nhap: "</span> &lt;&lt; n &lt;&lt; endl;
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>3. Nhập nhiều biến</h2>
${code('cpp', `<span class="kw">int</span> a, b;
cin &gt;&gt; a &gt;&gt; b;
cout &lt;&lt; <span class="str">"Tong: "</span> &lt;&lt; a + b &lt;&lt; endl;`)}
<br>
<div class="callout">
<b>Cách cin hoạt động</b>
<code>cin</code> đọc dữ liệu theo <strong>khoảng trắng</strong>. Người dùng có thể nhập <code>5 10</code> hoặc mỗi số một dòng.</div>

<h2>4. Nhập từ file</h2>
<p>Trong các kỳ thi chuyên tin, đề thường yêu cầu đọp từ file <code>.INP</code> và ghi kết quả ra file <code>.OUT</code>. Dùng hai hàm sau:</p>
${code('cpp', `freopen(<span class="str">"CAU1.INP"</span>, <span class="str">"r"</span>, stdin);
freopen(<span class="str">"CAU1.OUT"</span>, <span class="str">"w"</span>, stdout);`)}
<br>
<div class="callout">
<b>Cách dùng</b>
Dặt hai dòng này ngay đầu hàm <code>main</code>. Sau đó, viết bình thường như dùng <code>cin</code> và <code>cout</code>, máy sẽ tự đọp/ghi file.</div>

<h2>5. Lỗi nhập phổ biến</h2>
<div class="callout bad">
<b>Nhập sai kiểu:</b>
Nếu khai báo <code>int n</code> nhưng nhập chữ <code>"abc"</code>, chương trình sẽ dừng hoặc sai kết quả. Luôn khớp kiểu biến với kiểu dữ liệu nhập vào.</div>
`,
  starterCode: `#include <iostream>
using namespace std;

int main() {
    // Nhập 2 số nguyên và in ra tổng

    return 0;
}`
};

// --- Bài 1.3: Comment, quy ước đặt tên & phong cách code ---
LESSONS["1.3"] = {
  title: "Bài 1.3 — Comment, quy ước đặt tên & phong cách code",
  objectives: [
    "Nắm vững cách viết comment",
    "Biết quy ước đặt tên chuẩn cho C++",
    "Hiểu tầm quan trọng của clean code"
  ],
  content: `
<h1>Comment, quy ước đặt tên & phong cách code</h1>

<h2>1. Comment là gì?</h2>
<p><strong>Comment</strong> (chú thích) là dòng code mà máy tính <strong>không chạy</strong>, chỉ để giải thích cho con người đọc hiểu.</p>

<table>
<tr><th>Loại</th><th>Cú pháp</th><th>Ví dụ</th></tr>
<tr><td>Comment 1 dòng</td><td><code>// ...</code></td><td><code>// Tính tổng hai số</code></td></tr>
<tr><td>Comment nhiều dòng</td><td><code>/* ... */</code></td><td><code>/* Hàm này tính lớn nhất của mảng */</code></td></tr>
</table>

${code('cpp', `<span class="cmt">// Đây là comment 1 dòng</span>
<span class="kw">int</span> tong = a + b;   <span class="cmt">// Tính tổng</span>

<span class="cm">/*
Đây là comment
nhiều dòng
*/</span>`)}

<h2>2. Quy ước đặt tên trong C++</h2>
<p>Để code dễ đọc, dễ bảo trì, bạn nên đặt tên biến, hàm có ý nghĩa:</p>

<table>
<tr><th>Đúng</th><th>Sai</th><th>Lý do</th></tr>
<tr><td><code>chieuDai</code></td><td><code>cd</code></td><td>quá ngắn, không rõ nghĩa</td></tr>
<tr><td><code>soHocSinh</code></td><td><code>n1</code></td><td>không nói lên ý nghĩa</td></tr>
<tr><td><code>tinhTong(a, b)</code></td><td><code>f(x, y)</code></td><td>không biết hàm làm gì</td></tr>
</table>

<div class="callout good">
<b>Quy tắc đặt tên:</b>
<ul>
<li>Biến, hàm: <strong>camelCase</strong> (viết hoa chữ cái đầu của từng từ từ từ thứ 2): <code>tongSoLe</code>, <code>demPhanTu</code>.</li>
<li>Hằng số: <strong>UPPER_SNAKE_CASE</strong>: <code>MAX_N</code>, <code>MOD</code>.</li>
<li>Tránh tên quá ngắn (<code>a</code>, <code>b</code>, <code>x</code>) trừ khi dùng trong vòng lặp ngắn.</li>
</ul>
</div>

<h2>3. Clean code — code sạch sẽ</h2>
<ul>
<li>Mỗi hàm chỉ làm <strong>một việc</strong> duy nhất.</li>
<li>Comment giải thích <em>tại sao</em>, không phải <em>cái gì</em> (code đã nói rõ cái gì rồi).</li>
<li>Thụt lề đều đẹp, một dòng không quá dài.</li>
</ul>
`
};

// --- Bài 1.4: Biên dịch, lỗi và debug ---
LESSONS["1.4"] = {
  title: "Bài 1.4 — Biên dịch, lỗi và debug",
  objectives: [
    "Hiểu quy trình biên dịch C++",
    "Phân biệt lỗi biên dịch và lỗi chạy",
    "Debug bằng in ra stderr"
  ],
  content: `
<h1>Biên dịch, lỗi và debug</h1>

<h2>1. Quy trình biên dịch</h2>
<p>Mã nguồn <code>.cpp</code> → <strong>bộ biên dịch (compiler)</strong> → mã máy <code>.exe</code> → chạy.</p>
<p>Bộ biên dịch phổ biến: <strong>g++</strong> (GCC), <strong>clang++</strong>.</p>

${code('bash', `g++ -O2 -std=c++17 main.cpp -o main
./main`)}

<h2>2. Hai loại lỗi</h2>
<h3>Lỗi biên dịch (Compile Error)</h3>
<p>Sai cú pháp, sai kiểu, thiếu thư viện... Bộ biên dịch từ chối tạo file <code>.exe</code>, chương trình <strong>không chạy được</strong>.</p>
${code('cpp', `<span class="kw">int</span> n = <span class="str">"abc"</span>;   <span class="cmt">// Lỗi: không thể gán chuỗi cho số nguyên</span>`)}

<h3>Lỗi chạy (Runtime Error)</h3>
<p>Chương trình biên dịch được nhưng bị giật khi chạy, ví dụ chia cho 0, truy cập mảng ngoài phạm vi.</p>

<table>
<tr><th>Lỗi</th><th>Nguyên nhân</th></tr>
<tr><td><code>Floating point exception</code></td><td>Chia cho 0</td></tr>
<tr><td><code>Segmentation fault</code></td><td>Truy cập bộ nhớ không được phép</td></tr>
<tr><td><code>Array out of bounds</code></td><td>Truy cập chỉ số ngoài mảng</td></tr>
</table>

<h2>3. Debug bằng in ra stderr</h2>
${code('cpp', `<span class="cmt">#include &lt;iostream&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">int</span> <span class="fn">main</span>() {
    <span class="kw">int</span> i = 5;
    cerr &lt;&lt; <span class="str">"[DEBUG] i = "</span> &lt;&lt; i &lt;&lt; endl;   <span class="cmt">// In ra stderr</span>
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<div class="callout good">
<b>Vì sao dùng cerr?</b>
Máy chấm chỉ đọc <strong>cout</strong> (stdout). In debug ra <code>cerr</code> thì thấy trên máy mình mà không làm bẩn output bài nộp.</div>
`
};

// --- Bài 1.5: Compiler Explorer (godbolt.org) ---
LESSONS["1.5"] = {
  title: "Bài 1.5 — Compiler Explorer (godbolt.org)",
  objectives: [
    "Biết dùng Compiler Explorer để xem mã assembly",
    "Hiểu bộ tối ưu hóa của compiler",
    "So sánh tốc độ các cách viết code"
  ],
  content: `
<h1>Compiler Explorer (godbolt.org)</h1>

<h2>1. Compiler Explorer là gì?</h2>
<p><strong>Compiler Explorer</strong> (godbolt.org) là trang web cho phép bạn viết code C++ và xem ngay mã assembly mà compiler sinh ra — cực kỳ hữu ích để hiểu compiler tối ưu code như thế nào.</p>

<h2>2. Cách dùng</h2>
<ol class="steps">
<div class="step"><strong>Bước 1:</strong> Truy cập <code>godbolt.org</code>.</div>
<div class="step"><strong>Bước 2:</strong> Chọn compiler (g++ 13.2, clang++...), chọn chuẩn <code>C++17</code>.</div>
<div class="step"><strong>Bước 3:</strong> Viết code bên trái, xem mã assembly bên phải.</div>
<div class="step"><strong>Bước 4:</strong> Bật/tắt cờ tối ưu (<code>-O0</code>, <code>-O1</code>, <code>-O2</code>, <code>-O3</code>) để so sánh.</div>
</ol>

<h2>3. Ví dụ thực tế</h2>
${code('cpp', `<span class="kw">int</span> <span class="fn">tinhTong</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
    <span class="kw">return</span> a + b;
}`)}
<br>
<p>Trên godbolt, bạn sẽ thấy hàm <code>tinhTong</code> được dịch thành mấy lệnh assembly duy nhất — compiler tối ưu sẵn sàng.</p>

<h2>4. Lợi ích khi thi chuyên tin</h2>
<ul>
<li>Hiểu sao đoạn code này chậm, đoạn kia nhanh.</li>
<li>Kiểm tra compiler có tối ưu vòng lặp hay không.</li>
<li>Học hỏi cách viết code hiệu quả hơn.</li>
</ul>
`
};

// --- Bài 1.6: Tổng kết chương 1 ---
LESSONS["1.6"] = {
  title: "Bài 1.6 — Tổng kết chương 1",
  objectives: [
    "Ôn tập chương 1",
    "Làm bài tập tổng hợp"
  ],
  content: `
<h1>Tổng kết chương 1</h1>

<h2>Template chuẩn cho bài thi</h2>
${code('cpp', `<span class="cmt">#include &lt;bits/stdc++.h&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">int</span> <span class="fn">main</span>() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // Code xử lý chính ở đây

    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>Bạn đã biết những gì?</h2>
<ul>
<li>C++ là ngôn ngữ biên dịch, nhanh, kiểm soát bộ nhớ tốt.</li>
<li>Mọi chương trình cần hàm <code>main()</code>.</li>
<li><code>cin</code> nhập dữ liệu, <code>cout</code> in ra màn hình.</li>
<li><code>#include &lt;iostream&gt;</code> nạp thư viện nhập/xuất.</li>
<li>Comment giúp code dễ đọc, đặt tên rõ nghĩa giúp bảo trì dễ dàng.</li>
<li><code>cerr</code> dùng để in debug không làm bài nộp bị sai.</li>
<li>Compiler Explorer giúp xem code được dịch thành gì.</li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 1. Sang chương 2, chúng ta sẽ học về <strong>biến, kiểu dữ liệu và toán tử</strong>.
</div>
`
};