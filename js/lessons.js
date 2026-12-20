// ============================================================
// LESSONS CONTENT — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   LESSONS CONTENT
   ============================================================ */
const LESSONS = {
  "1.1": {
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
<p><strong>C++</strong> (đọc là "C cộng cộng") là ngôn ngữ lập trình do <em>Bjarne Stroustrup</em> phát triển từ năm 1979, kế thừa từ ngôn ngữ C. C++ là ngôn ngữ <strong>biên dịch</strong> (compiled), nghĩa là mã nguồn phải được dịch sang mã máy trước khi chạy.</p>

<div class="callout good">
<b>Vì sao C++ là "vũ khí" của dân chuyên Tin?</b>
<ul>
<li><strong>Tốc độ:</strong> C++ nhanh gần như C, chỉ chậm hơn assembly một chút. Trong các kỳ thi HSG, QG, IOI, thời gian chạy là yếu tố sống còn.</li>
<li><strong>Kiểm soát bộ nhớ:</strong> Bạn quyết định chính xác biến nào nằm trên stack, heap — rất quan trọng khi xử lý dữ liệu lớn.</li>
<li><strong>STL mạnh mẽ:</strong> Thư viện chuẩn cung cấp sẵn <code>vector</code>, <code>sort</code>, <code>map</code>, <code>set</code>... giúp code ngắn gọn mà vẫn nhanh.</li>
<li><strong>Đa nền tảng:</strong> Code C++ chạy được trên mọi hệ điều hành, mọi máy chấm thi.</li>
</ul>
</div>

<h2>2. Cấu trúc tối thiểu của một chương trình C++</h2>
<p>Mọi chương trình C++ hợp lệ đều cần có <strong>hàm <code>main()</code></strong>. Đây là điểm khởi đầu — khi bạn chạy file, máy tính sẽ tìm hàm <code>main</code> và thực thi từ đó.</p>

${code('cpp',`<span class="cmt">// Chương trình C++ nhỏ nhất có thể chạy</span>
<span class="kw">int</span> <span class="fn">main</span>(){
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<p>Giải thích từng dòng:</p>
<ul>
<li><code>int main()</code> — khai báo hàm chính, trả về kiểu <code>int</code> (số nguyên).</li>
<li><code>{ ... }</code> — cặp ngoặc nhọn bao thân hàm.</li>
<li><code>return 0;</code> — trả về 0, báo hiệu "chương trình chạy thành công".</li>
</ul>

<h2>3. Chương trình "Hello World"</h2>
${code('cpp',`<span class="cmt">#include &lt;iostream&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">int</span> <span class="fn">main</span>(){
    cout &lt;&lt; <span class="str">"Hello World"</span> &lt;&lt; endl;
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h3>Phân tích chi tiết từng dòng</h3>
<p><strong>Dòng 1: <code>#include &lt;iostream&gt;</code></strong> — chỉ thị tiền xử lý, nạp thư viện iostream để dùng <code>cout</code>, <code>cin</code>.</p>
<p><strong>Dòng 2: <code>using namespace std;</code></strong> — cho phép viết <code>cout</code> thay vì <code>std::cout</code>.</p>
<p><strong>Dòng 5: <code>cout &lt;&lt; "Hello World" &lt;&lt; endl;</code></strong></p>
<ul>
<li><code>cout</code> — đối tượng đại diện cho màn hình.</li>
<li><code>&lt;&lt;</code> — toán tử "chèn", đẩy dữ liệu vào luồng xuất.</li>
<li><code>"Hello World"</code> — chuỗi ký tự cần in.</li>
<li><code>endl</code> — xuống dòng mới.</li>
<li><code>;</code> — kết thúc câu lệnh. <strong>Thiếu dấu chấm phẩy là lỗi biên dịch phổ biến nhất!</strong></li>
</ul>

<h2>4. Biên dịch và chạy chương trình</h2>
<ol class="steps">
<div class="step"><strong>Biên dịch:</strong> <code>g++ main.cpp -o main</code></div>
<div class="step"><strong>Chạy:</strong> <code>./main</code> (Linux) hoặc <code>main.exe</code> (Windows).</div>
</ol>

<h2>5. Ghi chú (comment)</h2>
${code('cpp',`<span class="cmt">// Comment 1 dòng</span>

<span class="cm">/* Comment nhiều dòng */</span>`)}

<div class="callout good">
<b>Thói quen tốt</b>
Luôn viết comment giải thích <em>tại sao</em> bạn làm vậy.
</div>
`,
    starterCode: `#include <iostream>
using namespace std;

int main(){
    // Viết code của bạn ở đây
    
    return 0;
}`
  },

  "1.2": {
    title: "Bài 1.2 — Nhập dữ liệu từ bàn phím với cin",
    objectives: ["Hiểu cách nhập dữ liệu bằng cin","Biết nhập nhiều biến","Xử lý lỗi nhập phổ biến"],
    content: `
<h1>Nhập dữ liệu từ bàn phím với cin</h1>

<h2>1. Tại sao cần nhập dữ liệu?</h2>
<p>Chương trình cần <strong>nhận dữ liệu từ người dùng</strong> để xử lý. Trong C++, công cụ để nhập là <code>cin</code>.</p>

<h2>2. Cú pháp cơ bản</h2>
${code('cpp',`<span class="cmt">#include &lt;iostream&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">int</span> <span class="fn">main</span>(){
    <span class="kw">int</span> n;
    cin &gt;&gt; n;
    cout &lt;&lt; <span class="str">"Ban vua nhap: "</span> &lt;&lt; n &lt;&lt; endl;
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<h2>3. Nhập nhiều biến</h2>
${code('cpp',`<span class="kw">int</span> a, b;
cin &gt;&gt; a &gt;&gt; b;
cout &lt;&lt; <span class="str">"Tong: "</span> &lt;&lt; a + b &lt;&lt; endl;`)}

<div class="callout">
<b>Cách cin hoạt động</b>
<code>cin</code> đọc dữ liệu theo <strong>khoảng trắng</strong>. Người dùng có thể nhập <code>5 10</code> hoặc mỗi số một dòng.
</div>

<h2>4. Nhập từ file</h2>
${code('cpp',`freopen(<span class="str">"CAU1.INP"</span>, <span class="str">"r"</span>, stdin);
freopen(<span class="str">"CAU1.OUT"</span>, <span class="str">"w"</span>, stdout);`)}
`,
    starterCode: `#include <iostream>
using namespace std;

int main(){
    // Nhập 2 số nguyên và in ra tổng
    
    return 0;
}`
  },

  "1.3": {
    title: "Bài 1.3 — Comment, quy ước đặt tên & phong cách code",
    objectives: ["Nắm vững cách viết comment","Biết quy ước snake_case","Hiểu tầm quan trọng của clean code"],
    content: `
<h1>Comment, quy ước đặt tên & phong cách code</h1>

<h2>1. snake_case — chuẩn dân chuyên Tin</h2>
<table>
<tr><th>Đúng</th><th>Sai</th><th>Lý do</th></tr>
<tr><td><code>chieu_dai</code></td><td><code>cd</code></td><td>quá ngắn, không rõ nghĩa</td></tr>
<tr><td><code>so_hoc_sinh</code></td><td><code>n1</code></td><td>không nói lên ý nghĩa</td></tr>
</table>

<h2>2. Quy tắc chung</h2>
<ul>
<li><strong>Tên biến, hàm:</strong> snake_case → <code>dem_so_le</code></li>
<li><strong>Tên hằng:</strong> VIẾT HOA → <code>MAX_N</code></li>
<li><strong>Tên class:</strong> PascalCase → <code>Student</code></li>
</ul>

<h2>3. Template chuẩn</h2>
${code('cpp',`<span class="cmt">#include &lt;bits/stdc++.h&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">void</span> <span class="fn">solve</span>(){
    <span class="cmt">// Code xử lý</span>
}

<span class="kw">int</span> <span class="fn">main</span>(){
    ios_base::sync_with_stdio(<span class="kw">false</span>);
    cin.tie(<span class="kw">nullptr</span>);
    solve();
    <span class="kw">return</span> <span class="num">0</span>;
}`)}
`,
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}`
  },

  "1.4": {
    title: "Bài 1.4 — Biên dịch, lỗi và debug",
    objectives: ["Hiểu quy trình biên dịch","Đọc thông báo lỗi","Debug bằng cerr"],
    content: `
<h1>Biên dịch, lỗi và debug</h1>

<h2>1. Ba loại lỗi</h2>
<h3>Compile Error (CE)</h3>
<p>Sai cú pháp. Chương trình KHÔNG chạy được.</p>

<h3>Runtime Error (RE)</h3>
<table>
<tr><th>Lỗi</th><th>Nguyên nhân</th></tr>
<tr><td><code>Division by zero</code></td><td>Chia cho 0</td></tr>
<tr><td><code>Segmentation fault</code></td><td>Truy cập bộ nhớ sai</td></tr>
<tr><td><code>Stack overflow</code></td><td>Đệ quy quá sâu</td></tr>
</table>

<h2>2. Debug bằng cerr</h2>
${code('cpp',`cerr &lt;&lt; <span class="str">"[DEBUG] i="</span> &lt;&lt; i &lt;&lt; endl;`)}
<p><code>cerr</code> in ra màn hình nhưng KHÔNG bị chấm thi đọc.</p>
`,
    starterCode: `#include <iostream>
using namespace std;

int main(){
    return 0;
}`
  },

  "1.5": {
    title: "Bài 1.5 — Compiler Explorer (godbolt.org)",
    objectives: ["Biết dùng Compiler Explorer","Hiểu các cờ biên dịch"],
    content: `
<h1>Compiler Explorer</h1>

<h2>Các phiên bản C++</h2>
<table>
<tr><th>Chuẩn</th><th>Năm</th><th>Dùng khi nào</th></tr>
<tr><td>C++17</td><td>2017</td><td> Khuyên dùng khi thi</td></tr>
<tr><td>C++20</td><td>2020</td><td>Một số máy chấm chưa hỗ trợ</td></tr>
</table>

<h2>Các cờ biên dịch</h2>
${code('bash',`g++ -O2 main.cpp -o main
g++ -fsanitize=address,undefined main.cpp -o main`)}
`,
    starterCode: `#include <iostream>
using namespace std;

int main(){
    return 0;
}`
  },

  "1.6": {
    title: "Bài 1.6 — Tổng kết chương 1",
    objectives: ["Ôn tập chương 1","Làm bài tập tổng hợp"],
    content: `
<h1>Tổng kết chương 1</h1>

<h2>Template chuẩn</h2>
${code('cpp',`<span class="cmt">#include &lt;bits/stdc++.h&gt;</span>
<span class="kw">using namespace</span> std;

<span class="kw">void</span> <span class="fn">solve</span>(){
    <span class="cmt">// Code xử lý</span>
}

<span class="kw">int</span> <span class="fn">main</span>(){
    ios_base::sync_with_stdio(<span class="kw">false</span>);
    cin.tie(<span class="kw">nullptr</span>);
    solve();
    <span class="kw">return</span> <span class="num">0</span>;
}`)}

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 1. Sang chương 2, chúng ta sẽ học về <strong>biến, kiểu dữ liệu và toán tử</strong>.
</div>
`,
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main(){
    return 0;
}`
  },

  "2.1": {
    title: "Bài 2.1 — Biến và kiểu dữ liệu",
    objectives: ["Hiểu biến là gì","Phân biệt int, long long, double"],
    content: `
<h1>Biến và kiểu dữ liệu</h1>

<h2>Các kiểu số nguyên</h2>
<table>
<tr><th>Kiểu</th><th>Số byte</th><th>Giá trị lớn nhất</th></tr>
<tr><td><code>int</code></td><td>4</td><td>2×10⁹</td></tr>
<tr><td><code>long long</code></td><td>8</td><td>9×10¹⁸</td></tr>
</table>

<div class="callout bad">
<b>Tràn int khi:</b>
<ul>
<li>Nhân 2 số ~10⁵ × 10⁵ = 10¹⁰</li>
<li>Tính giai thừa: 13! = 6×10⁹</li>
</ul>
</div>

<h2>Hằng số</h2>
${code('cpp',`<span class="kw">const</span> <span class="kw">double</span> PI = <span class="num">3.14159265</span>;
<span class="kw">const</span> <span class="kw">int</span> MOD = <span class="num">1e9</span> + <span class="num">7</span>;`)}
`,
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main(){
    return 0;
}`
  },

  "2.2": {
    title: "Bài 2.2 — Các toán tử",
    objectives: ["Nắm toán tử số học, so sánh, logic","Tránh bẫy phổ biến"],
    content: `
<h1>Các toán tử</h1>

<h2>Toán tử số học</h2>
<table>
<tr><th>Toán tử</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td><code>+</code></td><td>Cộng</td><td><code>5 + 3 = 8</code></td></tr>
<tr><td><code>/</code></td><td>Chia</td><td><code>7 / 2 = 3</code> (nguyên!)</td></tr>
<tr><td><code>%</code></td><td>Chia lấy dư</td><td><code>7 % 2 = 1</code></td></tr>
</table>

<div class="callout bad">
<b>Bẫy chia nguyên</b>
<code>7 / 2</code> cho <code>3</code>, KHÔNG phải <code>3.5</code>!
${code('cpp',`cout &lt;&lt; (<span class="kw">double</span>)<span class="num">7</span> / <span class="num">2</span>;  <span class="cmt">// in ra 3.5</span>`)}
</div>

<h2>Toán tử so sánh</h2>
<div class="callout bad">
<b>= vs ==</b>
<code>=</code> là GÁN. <code>==</code> là SO SÁNH.
</div>

<h2>Toán tử logic</h2>
<ul>
<li><code>&amp;&amp;</code> — VÀ</li>
<li><code>||</code> — HOẶC</li>
<li><code>!</code> — PHỦ ĐỊNH</li>
</ul>
`,
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main(){
    return 0;
}`
  }
};

function generateDefaultLesson(chapId, lessId){
  const topicsByChapter = {
    1:["Làm quen C++","cin nhập dữ liệu","Phong cách code","Biên dịch & debug","Compiler Explorer","Tổng kết chương 1"],
    2:["Biến & kiểu dữ liệu","Toán tử","Ép kiểu","Hằng & enum","Toán tử bit","Tổng kết chương 2"],
    3:["if cơ bản","if-else","if-else-if","switch-case","Toán tử 3 ngôi","Tổng kết chương 3"],
    4:["for","while","do-while","Vòng lặp lồng","break & continue","Tổng kết chương 4"],
    5:["Mảng 1 chiều","Duyệt mảng","Min/Max","Mảng 2 chiều","Sắp xếp mảng","Tổng kết chương 5"],
    6:["string","Hàm string","Duyệt ký tự","Tìm kiếm","Xâu con","Tổng kết chương 6"],
    7:["Hàm cơ bản","Tham số","Đệ quy","Overloading","Phạm vi biến","Tổng kết chương 7"],
    8:["Con trỏ","Con trỏ & mảng","Con trỏ động","Tham chiếu","Tổng kết chương 8"],
    9:["Struct","Struct & hàm","Pair","Sort struct","Tổng kết chương 9"],
    10:["vector","deque","stack","queue","priority_queue","Tổng kết chương 10"],
    11:["set","map","unordered","Tổng hợp STL","Bài tập STL","Tổng kết chương 11"],
    12:["Sắp xếp nổi bọt","Quick sort","Merge sort","Binary search","Lower/Upper bound","Tổng kết chương 12"],
    13:["Đệ quy","Backtracking","Permutation","Combination","Pruning","Tổng kết chương 13"],
    14:["DP là gì","Fibonacci DP","Cái túi","Dãy con chung","Đường đi DP","Tổng kết chương 14"],
    15:["DP interval","DP digit","DP mask","DP tree","Tổng kết DP","Tổng kết chương 15"],
    16:["DFS","BFS","Dijkstra","Floyd","Cây khung","Tổng kết chương 16"],
    17:["Tích vô hướng","Bao lồi","Đường tròn","Hình học","Tổng kết khóa học"]
  };
  const topic = (topicsByChapter[chapId]||[])[lessId-1] || "Bài học";
  return {
    title: `Bài ${chapId}.${lessId} — ${topic}`,
    objectives:["Hiểu khái niệm","Áp dụng vào bài tập"],
    content:`<h1>${topic}</h1><div class="callout warn"><b>Bài học đang được biên soạn</b></div><p>Hãy làm bài tập bên dưới để thực hành.</p>`,
    starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}`
  };
}

function getLesson(chapId, lessId){
  const key = `${chapId}.${lessId}`;
  return LESSONS[key] || generateDefaultLesson(chapId, lessId);
}


// ============================================================
// AUTO HIGHLIGHTER — tô màu code mẫu tự động (không cần bọc span tay)
// ============================================================
function escHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function hlLang(src, lang){
  if (lang === 'scratch') return hlScratch(src);
  const K = {
    cpp: 'int|long|short|char|bool|float|double|void|if|else|for|while|do|switch|case|default|break|continue|return|struct|class|const|new|delete|true|false|using|namespace|include|auto|sizeof|static|unsigned|public|private|template|typename|throw|try|catch|vector|string|map|set|unordered_map|unordered_set|queue|stack|deque|priority_queue|multiset|pair|cin|cout|endl|cerr|std',
    python: 'def|return|if|elif|else|for|while|break|continue|import|from|as|in|not|and|or|is|None|True|False|lambda|pass|try|except|with|global|class|yield|raise|assert|del|async|await',
    java: 'public|private|protected|static|final|void|int|long|double|float|boolean|char|byte|short|class|interface|record|new|return|if|else|for|while|do|switch|case|default|break|continue|import|package|true|false|null|this|extends|implements|try|catch|throw|throws|enum',
    bash: 'python3|pypy3|javac|java|pip|cd|ls'
  }[lang] || '';
  const cmt = (lang === 'python' || lang === 'bash') ? '#[^\\n]*' : '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/';
  const kwPart = K ? '|\\b(' + K + ')\\b' : '';
  const re = new RegExp(
    '(' + cmt + ')' +
    '|("""[\\s\\S]*?"""|"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\')' +
    kwPart +
    '|\\b(\\d[\\d_]*(?:\\.\\d+)?)\\b', 'g');
  let out = '', last = 0, m;
  while((m = re.exec(src))){
    out += escHtml(src.slice(last, m.index));
    if(m[1]) out += '<span class="cmt">' + escHtml(m[1]) + '</span>';
    else if(m[2]) out += '<span class="str">' + escHtml(m[2]) + '</span>';
    else if(m[3]) out += '<span class="kw">' + escHtml(m[3]) + '</span>';
    else out += '<span class="num">' + escHtml(m[4]) + '</span>';
    last = m.index + m[0].length;
  }
  out += escHtml(src.slice(last));
  return out;
}
// ---- Scratch: tô khối đầu dòng + chuỗi + số + ghi chú ----
const SC_KW = new Set(['khi','nếu','thì','ngược','lặp','mãi','chờ','nói','nghĩ','hỏi',
  'đặt','thay','cộng','chèn','xóa','báo','định','gọi','dừng','mục','độ','đáp','trả']);
function hlInline(s){
  const re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(-?\d+(?:\.\d+)?)/g;
  let out = '', last = 0, m;
  while((m = re.exec(s))){
    out += escHtml(s.slice(last, m.index));
    if(m[1]) out += '<span class="cmt">' + escHtml(m[1]) + '</span>';
    else if(m[2]) out += '<span class="str">' + escHtml(m[2]) + '</span>';
    else out += '<span class="num">' + escHtml(m[3]) + '</span>';
    last = m.index + m[0].length;
  }
  return out + escHtml(s.slice(last));
}
function hlScratch(src){
  const lines = String(src).split('\n');
  let out = '';
  lines.forEach((line, i) => {
    const m = line.match(/^(\s*)([^\s\[\(][^\s\[\(]*)([\s\S]*)$/);
    if(m && SC_KW.has(m[2])){
      out += m[1] + '<span class="kw">' + escHtml(m[2]) + '</span>' + hlInline(m[3]);
    } else {
      out += hlInline(line);
    }
    if(i < lines.length - 1) out += '\n';
  });
  return out;
}
function codeAuto(lang, src){
  return '<pre><code class="language-' + lang + '">' + hlLang(src, lang) + '</code></pre>';
}

// ============================================================
// LESSONS VARIANTS — nội dung bài học theo từng ngôn ngữ
// C++ giữ nguyên trong LESSONS; đây là biến thể Python & Java.
// ============================================================
const LV_11 = {
  python: {
    title: "Bài 1.1 — Làm quen với Python và chương trình đầu tiên",
    objectives: [
      "Hiểu Python là gì và vì sao nó dễ học, dễ dùng cho thuật toán",
      "Biết cấu trúc tối thiểu của một chương trình Python",
      "Viết và chạy chương trình \"Hello World\" đầu tiên",
      "Hiểu cách Python thực thi mã nguồn (thông dịch) và cách viết comment"
    ],
    content: `
<h1>Làm quen với Python và chương trình đầu tiên</h1>

<h2>1. Python là gì? Vì sao nên học Python?</h2>
<p><strong>Python</strong> là ngôn ngữ lập trình do <em>Guido van Rossum</em> tạo ra năm 1991. Khác với C++ (biên dịch sang mã máy), Python là ngôn ngữ <strong>thông dịch</strong> (interpreted): mã nguồn được đọc và chạy trực tiếp từng dòng, không cần bước biên dịch riêng.</p>

<div class="callout good">
<b>Điểm mạnh của Python</b>
<ul>
<li><strong>Cú pháp ngắn gọn:</strong> cùng một bài toán, code Python thường ngắn hơn C++ 2–3 lần — không cần khai báo kiểu, không cần dấu chấm phẩy, không cần hàm main.</li>
<li><strong>Số nguyên không giới hạn:</strong> <code>int</code> của Python tự động phóng to khi số quá lớn — không bao giờ sợ tràn số như C++.</li>
<li><strong>Thư viện khổng lồ:</strong> <code>math</code>, <code>collections</code>, <code>itertools</code>... sẵn sàng dùng ngay.</li>
<li><strong>Chạy nhanh bằng PyPy:</strong> nhiều hệ thống luyện thuật toán (Codeforces, AtCoder...) hỗ trợ PyPy — bản Python biên dịch JIT, nhanh gần C++.</li>
</ul>
</div>

<h2>2. Chương trình Python nhỏ nhất có thể chạy</h2>
<p>Python không bắt buộc có hàm <code>main</code>. Toàn bộ dòng lệnh viết ở đâu sẽ được thực thi từ trên xuống dưới theo thứ tự.</p>

${code('python',`<span class="cmt"># Chương trình Python nhỏ nhất có thể chạy</span>
<span class="fn">print</span>(<span class="str">"Xin chao"</span>)`)}

<h2>3. Chương trình "Hello World"</h2>
${code('python',`<span class="fn">print</span>(<span class="str">"Hello World"</span>)`)}

<h3>Phân tích chi tiết</h3>
<ul>
<li><code>print(...)</code> — hàm in ra màn hình, là "bản chất" của <code>cout</code> trong C++.</li>
<li><code>"Hello World"</code> — chuỗi ký tự, dùng nháy kép hoặc nháy đơn đều được: <code>'Hello World'</code>.</li>
<li><code>print</code> tự động xuống dòng sau khi in — không cần <code>endl</code> hay <code>\\n</code>.</li>
<li><strong>Không có dấu chấm phẩy</strong> ở cuối dòng. Python dùng thụt lề (indent) để đánh dấu khối lệnh.</li>
</ul>

<div class="callout">
<b>Cẩn thận thụt lề!</b>
Trong Python, thụt lề là <strong>cú pháp</strong>, không phải việc làm đẹp. Các dòng cùng một khối phải thụt lề như nhau (chuẩn: 4 khoảng trắng). Thừa/thiếu một khoảng trắng là lỗi <code>IndentationError</code> ngay.
</div>

<h2>4. Chạy chương trình</h2>
<ol class="steps">
<div class="step"><strong>Chạy:</strong> <code>python3 main.py</code> (Linux/macOS) hoặc <code>python main.py</code> (Windows).</div>
<div class="step"><strong>Chạy nhanh hơn khi thi:</strong> <code>pypy3 main.py</code> nếu hệ thống hỗ trợ.</div>
</ol>

<h2>5. Ghi chú (comment)</h2>
${code('python',`<span class="cmt"># Comment 1 dòng</span>

<span class="cm">"""
Comment nhiều dòng
(docstring)
"""</span>`)}

<div class="callout good">
<b>Thói quen tốt</b>
Luôn viết comment giải thích <em>tại sao</em> bạn làm vậy, không phải <em>cái gì</em> (cái gì code tự nói rồi).
</div>
`
  },
  java: {
    title: "Bài 1.1 — Làm quen với Java và chương trình đầu tiên",
    objectives: [
      "Hiểu Java là gì và vì sao nó phổ biến trong dạy lập trình cơ sở",
      "Biết cấu trúc bắt buộc: class, hàm main",
      "Viết và chạy chương trình \"Hello World\" đầu tiên",
      "Hiểu quy trình biên dịch javac → bytecode → java"
    ],
    content: `
<h1>Làm quen với Java và chương trình đầu tiên</h1>

<h2>1. Java là gì? Vì sao nên biết Java?</h2>
<p><strong>Java</strong> do <em>James Gosling</em> tạo ra năm 1995. Java biên dịch mã nguồn sang <strong>bytecode</strong>, sau đó bytecode chạy trên <strong>JVM</strong> (máy ảo Java) — nên có khẩu hiệu "viết một lần, chạy mọi nơi". Java "biên dịch + thông dịch" nửa vời: nhanh hơn Python, chậm hơn C++ một chút (JVM khởi động mất ~0.2s).</p>

<div class="callout good">
<b>Điểm mạnh của Java</b>
<ul>
<li><strong>Chặt chẽ:</strong> mọi biến phải khai báo kiểu, sai kiểu là báo ngay khi biên dịch — phù hợp rèn nền tảng.</li>
<li><strong>Thư viện chuẩn cực mạnh:</strong> <code>ArrayList</code>, <code>HashMap</code>, <code>Arrays.sort</code>... đủ dùng cho thuật toán.</li>
<li><strong>OOP chuẩn mực:</strong> học Java xong chuyển sang C#/Kotlin rất dễ.</li>
</ul>
</div>

<h2>2. Cấu trúc bắt buộc của một chương trình Java</h2>
<p>Khác với Python (viết thẳng), Java bắt buộc mọi lệnh nằm trong <strong>class</strong>, và điểm khởi chạy là hàm <code>main</code> với chữ ký cố định:</p>

${code('java',`<span class="kw">public class</span> <span class="fn">Main</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {
        <span class="cmt">// chương trình bắt đầu từ đây</span>
    }
}`)}

<div class="callout">
<b>Tên file phải trùng tên class công khai!</b>
Class <code>Main</code> bắt buộc nằm trong file <code>Main.java</code>. Sai tên file là lỗi biên dịch ngay.
</div>

<h2>3. Chương trình "Hello World"</h2>
${code('java',`<span class="kw">public class</span> <span class="fn">Main</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {
        System.out.<span class="fn">println</span>(<span class="str">"Hello World"</span>);
    }
}`)}

<h3>Phân tích chi tiết từng dòng</h3>
<ul>
<li><code>public class Main</code> — khai báo lớp chính.</li>
<li><code>public static void main(String[] args)</code> — chữ ký hàm main bắt buộc đúng từng chữ; <code>void</code> nghĩa là không trả về giá trị (không cần <code>return 0</code> như C++).</li>
<li><code>System.out.println(...)</code> — in ra và xuống dòng; <code>print(...)</code> in không xuống dòng (tương đương <code>endl</code>). Bản gọn: <code>println</code> tự xuống dòng.</li>
<li><code>;</code> — kết thúc mỗi câu lệnh. <strong>Quên dấu chấm phẩy là lỗi biên dịch phổ biến nhất!</strong></li>
</ul>

<h2>4. Biên dịch và chạy</h2>
<ol class="steps">
<div class="step"><strong>Biên dịch:</strong> <code>javac Main.java</code> → tạo ra <code>Main.class</code> (bytecode).</div>
<div class="step"><strong>Chạy:</strong> <code>java Main</code> (không có .class, không có .java).</div>
</ol>

<h2>5. Ghi chú (comment)</h2>
${code('java',`<span class="cmt">// Comment 1 dòng</span>

<span class="cm">/* Comment
nhiều dòng */</span>`)}

<div class="callout good">
<b>Thói quen tốt</b>
Luôn viết comment giải thích <em>tại sao</em> bạn làm vậy — không phải <em>cái gì</em>.
</div>
`
  }
};

const LV_12 = {
  python: {
    title: "Bài 1.2 — Nhập dữ liệu từ bàn phím với input()",
    objectives: ["Hiểu cách nhập dữ liệu bằng input()","Chuyển chuỗi nhập vào thành số","Nhập nhiều giá trị trên một dòng"],
    content: `
<h1>Nhập dữ liệu từ bàn phím với input()</h1>

<h2>1. Tại sao cần nhập dữ liệu?</h2>
<p>Chương trình cần <strong>nhận dữ liệu từ người dùng</strong> để xử lý. Trong Python, công cụ nhập là hàm <code>input()</code>.</p>

<h2>2. Cú pháp cơ bản</h2>
${code('python',`n = <span class="fn">input</span>()             <span class="cmt"># input() LUÔN trả về chuỗi (str)</span>
n = <span class="fn">int</span>(n)                <span class="cmt"># đổi chuỗi thành số nguyên</span>
<span class="fn">print</span>(<span class="str">"Ban vua nhap:"</span>, n)`)}

<div class="callout bad">
<b>Bẫy kinh điển: input() trả về chuỗi!</b>
<code>"5"</code> + <code>"3"</code> = <code>"53"</code> (nối chuỗi), không phải 8. Trước khi tính toán, <strong>bắt buộc</strong> đổi kiểu: <code>int(input())</code> hoặc <code>float(input())</code>.
</div>

<h2>3. Nhập nhiều biến trên một dòng</h2>
${code('python',`a, b = <span class="fn">input</span>().<span class="fn">split</span>()     <span class="cmt"># "5 10" → ["5", "10"] → a="5", b="10"</span>
a, b = <span class="fn">int</span>(a), <span class="fn">int</span>(b)
<span class="fn">print</span>(<span class="str">"Tong:"</span>, a + b)`)}
<p>Cách gọn hơn khi nhập nhiều số:</p>
${code('python',`a, b = <span class="fn">map</span>(<span class="fn">int</span>, <span class="fn">input</span>().<span class="fn">split</span>())   <span class="cmt"># cách chuẩn dân thi</span>
<span class="fn">print</span>(<span class="str">"Tong:"</span>, a + b)`)}
<p><code>input().split()</code> tách chuỗi theo <strong>khoảng trắng</strong> — người dùng nhập <code>5 10</code> hoặc nhập 2 dòng riêng đều được xử lý trơn tru khi kết hợp <code>sys.stdin</code> (xem dưới).</p>

<h2>4. Nhập nhanh cho bài thi (sys.stdin)</h2>
${code('python',`<span class="kw">import</span> sys
data = sys.stdin.<span class="fn">read</span>().<span class="fn">split</span>()   <span class="cmt"># đọc TẤT CẢ input còn lại thành list token</span>
n = <span class="fn">int</span>(data[<span class="num">0</span>])`)}

<h2>5. Nhập/xuất theo file (dùng khi thi có file CAU1.INP)</h2>
${code('python',`<span class="kw">import</span> sys
sys.stdin  = <span class="fn">open</span>(<span class="str">"CAU1.INP"</span>)
sys.stdout = <span class="fn">open</span>(<span class="str">"CAU1.OUT"</span>, <span class="str">"w"</span>)`)}

<div class="callout good">
<b>Khác biệt với C++</b>
C++ có <code>cin &gt;&gt; n</code> tự hiểu kiểu; Python phải <strong>tự đổi kiểu</strong>. Đổi lại Python in rất tiện: <code>print("Tong:", a + b)</code> tự chèn khoảng trắng giữa các đối số.
</div>
`
  },
  java: {
    title: "Bài 1.2 — Nhập dữ liệu từ bàn phím với Scanner",
    objectives: ["Hiểu cách nhập dữ liệu bằng Scanner","Biết nextInt, nextLine và bẫy nextLine còn sót","Nhập nhiều biến và in kết quả"],
    content: `
<h1>Nhập dữ liệu từ bàn phím với Scanner</h1>

<h2>1. Tại sao cần nhập dữ liệu?</h2>
<p>Chương trình cần <strong>nhận dữ liệu từ người dùng</strong> để xử lý. Trong Java, công cụ nhập chuẩn cho bài thi là lớp <code>Scanner</code> trong thư viện <code>java.util</code>.</p>

<h2>2. Cú pháp cơ bản</h2>
${code('java',`<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="fn">Main</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {
        Scanner sc = <span class="kw">new</span> Scanner(System.in);
        <span class="kw">int</span> n = sc.<span class="fn">nextInt</span>();
        System.out.<span class="fn">println</span>(<span class="str">"Ban vua nhap: "</span> + n);
    }
}`)}

<h2>3. Nhập nhiều biến</h2>
${code('java',`Scanner sc = <span class="kw">new</span> Scanner(System.in);
<span class="kw">int</span> a = sc.<span class="fn">nextInt</span>();
<span class="kw">int</span> b = sc.<span class="fn">nextInt</span>();
System.out.<span class="fn">println</span>(<span class="str">"Tong: "</span> + (a + b));`)}

<div class="callout">
<b>Cách Scanner hoạt động</b>
<code>nextInt()</code> đọc dữ liệu theo <strong>khoảng trắng</strong> — nhập <code>5 10</code> trên một dòng hay mỗi số một dòng đều được.
</div>

<div class="callout bad">
<b>Bẫy nối chuỗi!</b>
<code>"Tong: " + a + b</code> in ra <code>Tong: 510</code> (nối chuỗi), không phải <code>Tong: 15</code>. Phải bọc phép tính trong ngoặc: <code>"Tong: " + (a + b)</code>.
</div>

<h2>4. Các hàm đọc phổ biến</h2>
<table>
<tr><th>Hàm</th><th>Đọc gì</th></tr>
<tr><td><code>nextInt()</code></td><td>số nguyên</td></tr>
<tr><td><code>nextLong()</code></td><td>số nguyên 8 byte (long long của C++)</td></tr>
<tr><td><code>nextDouble()</code></td><td>số thực</td></tr>
<tr><td><code>next()</code></td><td>một từ (đến khoảng trắng)</td></tr>
<tr><td><code>nextLine()</code></td><td>cả dòng (đến khi Enter)</td></tr>
</table>

<div class="callout good">
<b>Nhập nhanh hơn cho bài thi</b>
Scanner hơi chậm với input lớn. Bản nhanh gọn: <code>BufferedReader</code> + <code>StreamTokenizer</code> — sẽ học ở chương vòng lặp. Còn nhập/xuất từ file: chạy kèm <code>java Main &lt; CAU1.INP &gt; CAU1.OUT</code>, code không phải đổi gì.
</div>
`
  }
};

const LV_13 = {
  python: {
    title: "Bài 1.3 — Comment, quy ước đặt tên & phong cách code",
    objectives: ["Nắm vững cách viết comment","Biết quy ước đặt tên PEP 8 (snake_case)","Hiểu tầm quan trọng của clean code"],
    content: `
<h1>Comment, quy ước đặt tên & phong cách code</h1>

<h2>1. snake_case — chuẩn của Python (PEP 8)</h2>
<p>Python là ngôn ngữ duy nhất mà quy ước đặt tên được viết thành <strong>chuẩn chính thức</strong> (PEP 8). Đi thi hay đi làm cũng nên tuân theo.</p>
<table>
<tr><th>Đúng</th><th>Sai</th><th>Lý do</th></tr>
<tr><td><code>chieu_dai</code></td><td><code>cd</code></td><td>quá ngắn, không rõ nghĩa</td></tr>
<tr><td><code>so_hoc_sinh</code></td><td><code>n1</code></td><td>không nói lên ý nghĩa</td></tr>
</table>

<h2>2. Quy tắc chung (PEP 8)</h2>
<ul>
<li><strong>Tên biến, hàm:</strong> snake_case → <code>dem_so_le</code></li>
<li><strong>Tên hằng:</strong> VIẾT HOA → <code>MAX_N = 10**6</code></li>
<li><strong>Tên class:</strong> PascalCase → <code>Student</code></li>
<li><strong>Thụt lề:</strong> 4 khoảng trắng, không dùng Tab lẫn lộn với space</li>
</ul>

<h2>3. Template chuẩn cho bài thi</h2>
${code('python',`<span class="kw">import</span> sys

<span class="kw">def</span> <span class="fn">solve</span>():
    <span class="cmt"># Code xử lý chính</span>
    <span class="kw">pass</span>

<span class="kw">def</span> <span class="fn">main</span>():
    solve()

<span class="kw">if</span> __name__ == <span class="str">"__main__"</span>:
    main()`)}

<h2>4. Nhập/xuất nhanh trong template</h2>
${code('python',`<span class="kw">import</span> sys
input = sys.stdin.<span class="fn">readline</span>    <span class="cmt"># đọc nhanh từng dòng, gọn như input() thường</span>`)}

<div class="callout good">
<b>Khác biệt với C++</b>
C++ dùng <code>ios_base::sync_with_stdio(false)</code> để tăng tốc I/O. Python tương đương là đọc bằng <code>sys.stdin</code> thay vì <code>input()</code> chậm.
</div>
`
  },
  java: {
    title: "Bài 1.3 — Comment, quy ước đặt tên & phong cách code",
    objectives: ["Nắm vững cách viết comment","Biết quy ước camelCase của Java","Hiểu tầm quan trọng của clean code"],
    content: `
<h1>Comment, quy ước đặt tên & phong cách code</h1>

<h2>1. camelCase — chuẩn của Java</h2>
<p>Java có bộ quy ước đặt tên riêng, khác C++ và Python: biến/hàm dùng <strong>camelCase</strong>, class dùng <strong>PascalCase</strong>.</p>
<table>
<tr><th>Đúng</th><th>Sai</th><th>Lý do</th></tr>
<tr><td><code>chieuDai</code></td><td><code>cd</code></td><td>quá ngắn, không rõ nghĩa</td></tr>
<tr><td><code>soHocSinh</code></td><td><code>n1</code></td><td>không nói lên ý nghĩa</td></tr>
</table>

<h2>2. Quy tắc chung</h2>
<ul>
<li><strong>Tên biến, hàm:</strong> camelCase → <code>demSoLe</code></li>
<li><strong>Tên hằng:</strong> UPPER_SNAKE → <code>static final int MAX_N</code></li>
<li><strong>Tên class:</strong> PascalCase → <code>Student</code> (và file trùng tên class)</li>
</ul>

<h2>3. Template chuẩn cho bài thi</h2>
${code('java',`<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="fn">Main</span> {
    <span class="kw">static void</span> <span class="fn">solve</span>() {
        <span class="cmt">// Code xử lý chính</span>
    }

    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {
        solve();
    }
}`)}

<div class="callout good">
<b>Khác biệt với C++</b>
C++ có <code>ios_base::sync_with_stdio(false)</code> để tăng tốc I/O. Java tương đương là thay Scanner bằng <code>BufferedReader</code> (sẽ học ở chương vòng lặp) và in bằng <code>StringBuilder</code> rồi in một lần cuối bài.
</div>
`
  }
};

const LV_14 = {
  python: {
    title: "Bài 1.4 — Thông dịch, lỗi và debug",
    objectives: ["Hiểu quy trình chạy Python (thông dịch)","Đọc thông báo lỗi (traceback)","Debug bằng in ra stderr"],
    content: `
<h1>Thông dịch, lỗi và debug</h1>

<h2>1. Hai loại lỗi</h2>
<h3>Syntax Error</h3>
<p>Sai cú pháp. Python đọc <strong>từ trên xuống</strong>, gặp dòng sai là dừng ngay — chương trình KHÔNG chạy dòng nào cả.</p>
${code('python',`<span class="kw">if</span> x &gt; <span class="num">5</span>
    <span class="fn">print</span>(x)   <span class="cmt"># SyntaxError: thiếu dấu hai chấm ':'</span>`)}

<h3>Runtime Error (Exception)</h3>
<table>
<tr><th>Lỗi</th><th>Nguyên nhân</th></tr>
<tr><td><code>ZeroDivisionError</code></td><td>Chia cho 0</td></tr>
<tr><td><code>NameError</code></td><td>Dùng biến chưa khai báo</td></tr>
<tr><td><code>IndexError</code></td><td>Truy cập chỉ số ngoài list</td></tr>
<tr><td><code>RecursionError</code></td><td>Đệ quy quá sâu (mặc định ~1000 tầng)</td></tr>
<tr><td><code>ValueError</code></td><td>Đổi kiểu sai, ví dụ <code>int("abc")</code></td></tr>
</table>

<h2>2. Đọc Traceback</h2>
<p>Python in <strong>traceback</strong>: dòng nào lỗi, file nào, loại lỗi gì — đọc <strong>từ dòng cuối lên</strong>. Đây là "lời nhắc miễn phí" giúp bạn sửa lỗi cực nhanh.</p>

<h2>3. Debug bằng in ra stderr</h2>
${code('python',`<span class="kw">import</span> sys
<span class="fn">print</span>(<span class="str">"[DEBUG] i ="</span>, i, <span class="fn">file</span>=sys.stderr)`)}

<div class="callout good">
<b>Vì sao dùng stderr?</b>
Máy chấm chỉ đọc <strong>stdout</strong>. In debug ra <code>sys.stderr</code> thì thấy được trên máy mình mà không làm bẩn output bài nộp. Python cũng có <code>breakpoint()</code> (Python 3.7+) để dừng lại soi biến.
</div>
`
  },
  java: {
    title: "Bài 1.4 — Biên dịch, lỗi và debug",
    objectives: ["Hiểu quy trình javac → java","Đọc thông báo lỗi biên dịch","Debug bằng System.err.println"],
    content: `
<h1>Biên dịch, lỗi và debug</h1>

<h2>1. Hai loại lỗi</h2>
<h3>Compile Error</h3>
<p>Sai cú pháp hoặc sai kiểu — <code>javac</code> từ chối sinh file .class, chương trình KHÔNG chạy được. Java bắt kiểu nghiêm ngặt nên phần lớn lỗi bị bắt từ đây:</p>
${code('java',`<span class="kw">int</span> n = <span class="str">"abc"</span>;   <span class="cmt">// lỗi: không thể gán String cho int</span>`)}

<h3>Runtime Error (Exception)</h3>
<table>
<tr><th>Lỗi</th><th>Nguyên nhân</th></tr>
<tr><td><code>ArithmeticException</code></td><td>Chia cho 0 số nguyên</td></tr>
<tr><td><code>NullPointerException</code></td><td>Gọi hàm trên biến chưa trỏ vào đâu (null)</td></tr>
<tr><td><code>ArrayIndexOutOfBoundsException</code></td><td>Truy cập chỉ số ngoài mảng</td></tr>
<tr><td><code>StackOverflowError</code></td><td>Đệ quy quá sâu</td></tr>
<tr><td><code>NumberFormatException</code></td><td>Đổi chuỗi sai, ví dụ <code>Integer.parseInt("abc")</code></td></tr>
</table>

<h2>2. Đọc Stack Trace</h2>
<p>Java in <strong>stack trace</strong>: loại exception, thông điệp, và cả dòng code gây lỗi — đọc từ dòng đầu. Đây là "lời nhắc miễn phí" giúp sửa lỗi cực nhanh.</p>

<h2>3. Debug bằng System.err</h2>
${code('java',`System.err.<span class="fn">println</span>(<span class="str">"[DEBUG] i = "</span> + i);`)}

<div class="callout good">
<b>Vì sao dùng err?</b>
Máy chấm chỉ đọc <strong>stdout</strong> (System.out). In debug ra <code>System.err</code> thì thấy trên máy mình mà không làm bẩn output bài nộp. Java cũng có debugger chính thức <code>jdb</code> và chế độ assert.
</div>
`
  }
};

const LV_15 = {
  python: {
    title: "Bài 1.5 — Nơi luyện tập: trình thông dịch và môi trường chạy",
    objectives: ["Hiểu các phiên bản Python và khi nào dùng bản nào","Biết chạy thử code trực tuyến","Biết cách đọc input lớn cho bài thi"],
    content: `
<h1>Nơi luyện tập: trình thông dịch và môi trường chạy</h1>

<h2>Các phiên bản Python</h2>
<table>
<tr><th>Phiên bản</th><th>Năm</th><th>Dùng khi nào</th></tr>
<tr><td>Python 3.10+</td><td>2021+</td><td>Khuyên dùng — cú pháp mới (match-case, type hint)</td></tr>
<tr><td>PyPy 3</td><td>liên tục</td><td>Bài có thời gian gắt — nhanh gấp nhiều lần CPython</td></tr>
<tr><td>Python 2</td><td>2000</td><td>ĐÃ CHẾT — không dùng, cú pháp khác (print không có ngoặc)</td></tr>
</table>

<h2>Chạy thử trực tuyến</h2>
<p>Không cài máy cũng được: các trang như <code>onlinegdb.com</code>, <code>ide.usaco.guide</code> hoặc tab Python của <code>replit.com</code> chạy Python ngay trên trình duyệt — tiện để thử một ý tưởng nhanh.</p>

<h2>Lệnh chạy thường dùng</h2>
${code('bash',`python3 main.py
pypy3 main.py
python3 -X int_max_str_digits main.py   <span class="cmt"># tùy chọn hiếm dùng</span>`)}

<div class="callout good">
<b>Lưu ý khi thi</b>
Python đọc input chậm nếu dùng <code>input()</code> từng dòng. Với input lớn (10⁵ dòng trở lên), luôn đọc cả cụm bằng <code>sys.stdin.read().split()</code> như bài 1.3 đã học.
</div>
`
  },
  java: {
    title: "Bài 1.5 — Nơi luyện tập: JDK và môi trường chạy",
    objectives: ["Hiểu các phiên bản JDK và khi nào dùng bản nào","Biết chạy thử code trực tuyến","Biết các cờ javac/java hữu ích"],
    content: `
<h1>Nơi luyện tập: JDK và môi trường chạy</h1>

<h2>Các phiên bản JDK</h2>
<table>
<tr><th>Phiên bản</th><th>Năm</th><th>Dùng khi nào</th></tr>
<tr><td>JDK 21 (LTS)</td><td>2023</td><td>Khuyên dùng — có virtual threads, cú pháp mới</td></tr>
<tr><td>JDK 17 (LTS)</td><td>2021</td><td>Phổ biến trên nhiều máy chấm</td></tr>
<tr><td>JDK 8</td><td>2014</td><td>Một số máy chấm cũ vẫn dùng</td></tr>
</table>

<h2>Chạy thử trực tuyến</h2>
<p>Không cài máy cũng được: <code>onlinegdb.com</code> hay tab Java của <code>replit.com</code> chạy Java ngay trên trình duyệt — tiện để thử một ý tưởng nhanh.</p>

<h2>Lệnh biên dịch/chạy thường dùng</h2>
${code('bash',`javac Main.java
java Main
javac -Xlint:all Main.java        <span class="cmt"># bật cảnh báo chi tiết</span>
java -Xss256m Main                <span class="cmt"># tăng stack cho bài đệ quy sâu</span>`)}

<div class="callout good">
<b>Lưu ý khi thi</b>
JVM khởi động chậm (~0.2s) và Scanner chậm với input lớn. Với input lớn, dùng <code>BufferedReader</code> — sẽ học ở chương vòng lặp.
</div>
`
  }
};

const LV_16 = {
  python: {
    title: "Bài 1.6 — Tổng kết chương 1",
    objectives: ["Ôn tập chương 1","Làm bài tập tổng hợp"],
    content: `
<h1>Tổng kết chương 1</h1>

<h2>Template chuẩn</h2>
${code('python',`<span class="kw">import</span> sys
input = sys.stdin.<span class="fn">readline</span>

<span class="kw">def</span> <span class="fn">solve</span>():
    <span class="cmt"># Code xử lý chính</span>
    <span class="kw">pass</span>

<span class="kw">def</span> <span class="fn">main</span>():
    solve()

<span class="kw">if</span> __name__ == <span class="str">"__main__"</span>:
    main()`)}

<h2>Bạn đã biết những gì?</h2>
<ul>
<li><code>print()</code> — in ra, tự xuống dòng</li>
<li><code>input()</code> / <code>sys.stdin</code> — nhập dữ liệu (nhớ <code>int()</code> đổi kiểu!)</li>
<li><code>sys.stderr</code> — in debug không ảnh hưởng bài nộp</li>
<li>Thụt lề là cú pháp — 4 khoảng trắng</li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 1. Sang chương 2, chúng ta sẽ học về <strong>biến, kiểu dữ liệu và toán tử</strong>.
</div>
`
  },
  java: {
    title: "Bài 1.6 — Tổng kết chương 1",
    objectives: ["Ôn tập chương 1","Làm bài tập tổng hợp"],
    content: `
<h1>Tổng kết chương 1</h1>

<h2>Template chuẩn</h2>
${code('java',`<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="fn">Main</span> {
    <span class="kw">static void</span> <span class="fn">solve</span>() {
        <span class="cmt">// Code xử lý chính</span>
    }

    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {
        solve();
    }
}`)}

<h2>Bạn đã biết những gì?</h2>
<ul>
<li><code>System.out.println()</code> — in ra và xuống dòng</li>
<li><code>Scanner</code> — nhập dữ liệu (nextInt, nextDouble, nextLine...)</li>
<li><code>System.err.println()</code> — in debug không ảnh hưởng bài nộp</li>
<li>Class Main + hàm main cố định, file trùng tên class</li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã hoàn thành chương 1. Sang chương 2, chúng ta sẽ học về <strong>biến, kiểu dữ liệu và toán tử</strong>.
</div>
`
  }
};

const LV_21 = {
  python: {
    title: "Bài 2.1 — Biến và kiểu dữ liệu",
    objectives: ["Hiểu biến là gì trong Python (không khai báo kiểu)","Phân biệt int, float, str, bool","Hiểu vì sao Python không sợ tràn số"],
    content: `
<h1>Biến và kiểu dữ liệu</h1>

<h2>Biến trong Python: gán là có</h2>
<p>Python là ngôn ngữ <strong>kiểu động</strong> (dynamic typing): không cần khai báo kiểu, biến có loại nào là khi bạn gán giá trị đó:</p>

${code('python',`n = <span class="num">42</span>              <span class="cmt"># int</span>
pi = <span class="num">3.14159265</span>      <span class="cmt"># float</span>
name = <span class="str">"Nam"</span>         <span class="cmt"># str</span>
ok = <span class="kw">True</span>            <span class="cmt"># bool (chú ý viết hoa T/F)</span>
n = <span class="str">"bay muoi hai"</span>   <span class="cmt"># hợp lệ! biến đổi kiểu thoải mái</span>`)}

<h2>Số nguyên KHÔNG giới hạn — vũ khí bí mật</h2>
<div class="callout good">
<b>Python không bao giờ tràn số nguyên!</b>
<code>int</code> của Python tự động phóng to khi số lớn — tính <code>100!</code> (số 158 chữ số) vẫn ra kết quả chính xác. Trong khi C++ phải nhắc nhở dùng <code>long long</code>. Đây là lý do nhiều bài "tràn int" bóc tay người code C++ lại dễ thở với Python.
</div>
${code('python',`f = <span class="num">1</span>
<span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="num">101</span>):
    f = f * i          <span class="cmt"># 100! vẫn đúng, không tràn</span>`)}

<h2>float — số thực có giới hạn</h2>
<p><code>float</code> của Python tương đương <code>double</code> của C++ (8 byte) — vẫn có sai số làm tròn, vẫn có <code>inf</code> khi số quá lớn. Đừng so sánh float bằng <code>==</code>, hãy so sánh hiệu nhỏ hơn epsilon.</p>

<h2>Hằng số — quy ước UPPER_CASE</h2>
<p>Python không có từ khóa <code>const</code> như C++. Hằng số là <strong>quy ước đặt tên</strong> viết hoa:</p>
${code('python',`PI = <span class="num">3.14159265</span>
MOD = <span class="num">10</span>**<span class="num">9</span> + <span class="num">7</span>
MAX_N = <span class="num">10</span>**<span class="num">6</span>`)}
`
  },
  java: {
    title: "Bài 2.1 — Biến và kiểu dữ liệu",
    objectives: ["Hiểu biến là gì và khai báo kiểu tĩnh","Phân biệt int, long, double, boolean","Biết khi nào phải dùng long thay vì int"],
    content: `
<h1>Biến và kiểu dữ liệu</h1>

<h2>Biến trong Java: khai báo kiểu tĩnh</h2>
<p>Java giống C++: <strong>kiểu tĩnh</strong> — mỗi biến phải khai báo kiểu trước, sai kiểu là lỗi biên dịch ngay:</p>

${code('java',`<span class="kw">int</span> n = <span class="num">42</span>;              <span class="cmt">// số nguyên 4 byte</span>
<span class="kw">double</span> pi = <span class="num">3.14159265</span>;  <span class="cmt">// số thực 8 byte</span>
String name = <span class="str">"Nam"</span>;      <span class="cmt">// chuỗi (chú ý viết hoa S)</span>
<span class="kw">boolean</span> ok = <span class="kw">true</span>;        <span class="cmt">// true/false chữ thường</span>`)}

<h2>Các kiểu số nguyên</h2>
<table>
<tr><th>Kiểu</th><th>Số byte</th><th>Giá trị lớn nhất</th></tr>
<tr><td><code>int</code></td><td>4</td><td>2×10⁹</td></tr>
<tr><td><code>long</code></td><td>8</td><td>9×10¹⁸</td></tr>
</table>

<div class="callout bad">
<b>Tràn int khi:</b>
<ul>
<li>Nhân 2 số ~10⁵ × 10⁵ = 10¹⁰</li>
<li>Tính giai thừa: 13! = 6×10⁹</li>
</ul>
Cách né: dùng <code>long</code>. Nếu vẫn tràn (số quá lớn), dùng class <code>BigInteger</code> — số nguyên không giới hạn, giống int của Python.
</div>

<h2>Hằng số — final</h2>
<p>Java dùng từ khóa <code>final</code> (không đổi được sau khi gán), quy ước tên viết hoa:</p>
${code('java',`<span class="kw">final double</span> PI = <span class="num">3.14159265</span>;
<span class="kw">static final int</span> MOD = <span class="num">1_000_000_007</span>;   <span class="cmt">// dấu gạch dưới chỉ để đọc dễ</span>`)}
`
  }
};

const LV_22 = {
  python: {
    title: "Bài 2.2 — Các toán tử",
    objectives: ["Nắm toán tử số học, so sánh, logic","Hiểu khác biệt / và // (chia thực vs chia nguyên)","Tránh bẫy phổ biến"],
    content: `
<h1>Các toán tử</h1>

<h2>Toán tử số học</h2>
<table>
<tr><th>Toán tử</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td><code>+</code></td><td>Cộng</td><td><code>5 + 3 = 8</code></td></tr>
<tr><td><code>/</code></td><td><strong>Chia thực</strong> (luôn ra số thực)</td><td><code>7 / 2 = 3.5</code></td></tr>
<tr><td><code>//</code></td><td><strong>Chia nguyên</strong> (lấy phần nguyên)</td><td><code>7 // 2 = 3</code></td></tr>
<tr><td><code>%</code></td><td>Chia lấy dư</td><td><code>7 % 2 = 1</code></td></tr>
<tr><td><code>**</code></td><td>Lũy thừa</td><td><code>2 ** 10 = 1024</code></td></tr>
</table>

<div class="callout bad">
<b>Bẫy lớn nhất khi chuyển từ C++ sang Python: / và // là NGƯỢC NHAU!</b>
C++: <code>7/2</code> cho <code>3</code> (chia nguyên). Python: <code>7/2</code> cho <code>3.5</code> (chia thực) — muốn chia nguyên phải dùng <code>//</code>. Đề bài yêu cầu chia nguyên mà dùng nhầm <code>/</code> là sai số tức thì.
${code('python',`<span class="fn">print</span>(<span class="num">7</span> / <span class="num">2</span>)    <span class="cmt"># 3.5  (chia thực)</span>
<span class="fn">print</span>(<span class="num">7</span> // <span class="num">2</span>)   <span class="cmt"># 3    (chia nguyên — giống 7/2 trong C++)</span>
<span class="fn">print</span>(<span class="num">7</span> % <span class="num">2</span>)    <span class="cmt"># 1    (chia lấy dư)</span>`)}
</div>

<div class="callout">
<b>Lưu ý về // với số âm</b>
Python làm tròn <strong>xuống</strong>: <code>-7 // 2 = -4</code> (không phải -3 như C++). Làm tròn về 0 thì dùng <code>int(-7/2)</code> hoặc <code>math.trunc()</code>.
</div>

<h2>Toán tử so sánh</h2>
<div class="callout bad">
<b>= vs ==</b>
<code>=</code> là GÁN. <code>==</code> là SO SÁNH. (Python còn <code>is</code> — so sánh "chính là cùng một đối tượng", khác <code>==</code> so sánh giá trị.)
</div>

<h2>Toán tử logic — viết bằng chữ</h2>
<ul>
<li><code>and</code> — VÀ (C++ dùng <code>&amp;&amp;</code>)</li>
<li><code>or</code> — HOẶC (C++ dùng <code>||</code>)</li>
<li><code>not</code> — PHỦ ĐỊNH (C++ dùng <code>!</code>)</li>
</ul>
${code('python',`n = <span class="num">10</span>
<span class="kw">if</span> n % <span class="num">2</span> == <span class="num">0</span> <span class="kw">and</span> n &gt; <span class="num">5</span>:
    <span class="fn">print</span>(<span class="str">"chan va lon hon 5"</span>)`)}
`
  },
  java: {
    title: "Bài 2.2 — Các toán tử",
    objectives: ["Nắm toán tử số học, so sánh, logic","Hiểu bẫy chia nguyên giống C++","Tránh bẫy == với chuỗi"],
    content: `
<h1>Các toán tử</h1>

<h2>Toán tử số học</h2>
<table>
<tr><th>Toán tử</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td><code>+</code></td><td>Cộng</td><td><code>5 + 3 = 8</code></td></tr>
<tr><td><code>/</code></td><td>Chia</td><td><code>7 / 2 = 3</code> (nguyên! giống C++)</td></tr>
<tr><td><code>%</code></td><td>Chia lấy dư</td><td><code>7 % 2 = 1</code></td></tr>
</table>

<div class="callout bad">
<b>Bẫy chia nguyên</b>
<code>7 / 2</code> cho <code>3</code>, KHÔNG phải <code>3.5</code> — giống hệt C++!
${code('java',`System.out.<span class="fn">println</span>(<span class="num">7</span> / <span class="num">2</span>);              <span class="cmt">// 3  (chia nguyên)</span>
System.out.<span class="fn">println</span>((<span class="kw">double</span>)<span class="num">7</span> / <span class="num">2</span>);      <span class="cmt">// 3.5 (ép kiểu sang double)</span>
System.out.<span class="fn">println</span>(<span class="num">7</span> % <span class="num">2</span>);              <span class="cmt">// 1  (chia lấy dư)</span>`)}
</div>

<div class="callout bad">
<b>Bẫy chia nguyên cho 0</b>
<code>7 / 0</code> với số nguyên ném <code>ArithmeticException</code> (chương trình chết). Với số thực <code>7.0 / 0</code> cho <code>Infinity</code> — không chết, nhưng kết quả vô nghĩa.
</div>

<h2>Toán tử so sánh</h2>
<div class="callout bad">
<b>= vs ==, và bẫy so sánh chuỗi</b>
<code>=</code> là GÁN. <code>==</code> là SO SÁNH (đúng với số nguyên). Nhưng với <strong>String</strong> thì <code>==</code> so con trỏ — so nội dung phải dùng <code>.equals()</code>:
${code('java',`String a = sc.<span class="fn">next</span>(), b = sc.<span class="fn">next</span>();
<span class="cmt">// a == b       SAI — so địa chỉ, không so chữ</span>
<span class="kw">if</span> (a.<span class="fn">equals</span>(b)) { <span class="cmt">// ĐÚNG — so nội dung</span> }`)}
</div>

<h2>Toán tử logic</h2>
<ul>
<li><code>&amp;&amp;</code> — VÀ</li>
<li><code>||</code> — HOẶC</li>
<li><code>!</code> — PHỦ ĐỊNH</li>
</ul>
${code('java',`<span class="kw">int</span> n = <span class="num">10</span>;
<span class="kw">if</span> (n % <span class="num">2</span> == <span class="num">0</span> &amp;&amp; n &gt; <span class="num">5</span>) {
    System.out.<span class="fn">println</span>(<span class="str">"chan va lon hon 5"</span>);
}`)}
`
  }
};

// Bảng biến thể chương 1-2 (các chương sau được nối thêm rồi gộp ở lv_merge.js)
const LV_MAP = {
  '1.1': LV_11, '1.2': LV_12, '1.3': LV_13, '1.4': LV_14,
  '1.5': LV_15, '1.6': LV_16, '2.1': LV_21, '2.2': LV_22
};

// Trả về bản bài học theo ngôn ngữ đang chọn; thiếu biến thể thì dùng bản gốc (C++)
function lessonContent(key){
  const base = LESSONS[key] || generateDefaultLesson(
    Number(key.split('.')[0]), Number(key.split('.')[1]));
  const v = LESSONS_VARIANTS[key] && LESSONS_VARIANTS[key][getLang()];
  if(!v) return base;
  return {
    title: v.title || base.title,
    objectives: v.objectives || base.objectives,
    content: v.content || base.content
  };
}

const SC1 = {
  '1.1': {
    scratch: {
      title: "Bài 1.1 — Dự án Scratch đầu tiên (nói lời chào)",
      objectives: ["Dựng dự án Scratch đầu tiên","Dùng khối sự kiện khi cờ xanh được bấm","Dùng khối nói để in chữ"],
      content: `
<h1>Dự án Scratch đầu tiên</h1>

<h2>1. Chương trình Scratch chạy như thế nào?</h2>
<p>Scratch không viết dòng lệnh mà <strong>lắp ghép khối</strong>. Mọi kịch bản (script) đều bắt đầu bằng một khối sự kiện — phổ biến nhất là khối vàng <strong>khi cờ xanh được bấm</strong> trong mục <strong>Sự kiện</strong>:</p>
${codeAuto('scratch', `khi cờ xanh được bấm
nói [Xin chao ban!] trong (2) giây`)}

<h2>2. Hai khối nói</h2>
${codeAuto('scratch', `nói [Xin chao!]                // nói mãi, phải kéo khối nói trống để dừng
nói [Xin chao!] trong (2) giây  // nói rồi tự tắt sau 2 giây — thi dùng khối này`)}

<div class="callout bad">
<b>Bẫy: quên khối sự kiện</b>
Khối nói mà <strong>không có khối "khi cờ xanh được bấm"</strong> phía trên thì bấm cờ xanh không có gì xảy ra. Chương trình Scratch luôn bắt đầu từ khối sự kiện — đây là điều máy chấm .sb3 kiểm đầu tiên.
</div>

<div class="callout good">
<b>Chạy thử</b>
Bấm cờ xanh trên sân khấu để xem kết quả. Lưu dự án thành file <code>.sb3</code> (File → Lưu vào máy) để nộp vào bài tập của trang này.
</div>
`
    }
  },
  '1.2': {
    scratch: {
      title: "Bài 1.2 — Biến trong Scratch",
      objectives: ["Tạo biến và đặt giá trị","Phân biệt đặt và thay đổi","Hiện biến trên sân khấu"],
      content: `
<h1>Biến trong Scratch</h1>

<h2>1. Tạo biến</h2>
<p>Vào mục <strong>Biến</strong> → <strong>Tạo một biến</strong> → đặt tên (vd: <code>tuoi</code>). Sau đó dùng hai khối quan trọng nhất:</p>
${codeAuto('scratch', `đặt [tuoi] thành (16)      // gán giá trị mới
thay đổi [tuoi] bằng (1)    // tuoi = tuoi + 1 — cộng dồn`)}

<h2>2. Đặt khác thay đổi thế nào?</h2>
${codeAuto('scratch', `đặt [diem] thành (5)
thay đổi [diem] bằng (3)    // diem = 8 — CỘNG vào giá trị cũ
đặt [diem] thành (3)        // diem = 3 — GHI ĐÈ giá trị cũ`)}

<div class="callout bad">
<b>Bẫy số 1: quên reset biến</b>
Bấm cờ xanh lần 2, biến giữ giá trị cũ của lần chạy trước! Quy tắc sắt của Scratch: <strong>đặt lại mọi biến về 0 (hoặc giá trị đầu) ngay sau "khi cờ xanh được bấm"</strong>.
</div>

<h2>3. Hiện biến trên sân khấu</h2>
${codeAuto('scratch', `// Tích chọn ô vuông cạnh tên biến trong mục Biến
// → biến hiện góc sân khấu, quan sát được khi chạy — rất tiện khi kiểm bài`)}
<p>Chuột phải vào ô biến trên sân khấu → chọn <strong>large readout</strong> để hiển thị to hơn.</p>

<div class="callout good">
<b>Ghi nhớ</b>
Biến trong Scratch là "hộp có nhãn tên": khối tròn <code>(tuoi)</code> lấy giá trị ra dùng. Tên biến nên ngắn, không dấu, không khoảng trắng (vd: <code>tong</code>, <code>diemTB</code>).
</div>
`
    }
  },
  '1.3': {
    scratch: {
      title: "Bài 1.3 — Kiểu dữ liệu trong Scratch",
      objectives: ["Nhận biết 3 loại khối giá trị","Phân biệt khối tròn và khối lục giác","Hiểu Scratch tự xử lý số/chuỗi"],
      content: `
<h1>Kiểu dữ liệu trong Scratch</h1>

<h2>1. Ba loại khối giá trị</h2>
<p>Scratch không khai báo kiểu — kiểu thể hiện qua <strong>hình dáng khối</strong>:</p>
<table>
<tr><th>Hình</th><th>Kiểu</th><th>Ví dụ</th></tr>
<tr><td>Khối tròn</td><td>Số</td><td><code>(16)</code>, <code>(tuoi + 1)</code></td></tr>
<tr><td>Khối tròn</td><td>Chuỗi</td><td><code>[Xin chao]</code>, <code>(đáp án)</code></td></tr>
<tr><td>Khối lục giác</td><td>Boolean (đúng/sai)</td><td><code>&lt;(tuoi) &gt; (15)&gt;</code></td></tr>
</table>

<h2>2. Số và chuỗi — Scratch tự xử lý</h2>
${codeAuto('scratch', `đặt [x] thành [10]        // gõ 10 vào chuỗi — Scratch vẫn hiểu là số
thay đổi [x] bằng (5)     // x = 15 — tính được bình thường
nói (join [Tuoi: ] (x))   // ghép số vào chuỗi khi in`)}

<div class="callout bad">
<b>Bẫy: chuỗi "10" + chuỗi "5"</b>
Nếu biến chứa <strong>chữ kèm số</strong> (vd: đáp án người dùng gõ "10 tuoi") thì phép tính ra kết quả lạ. Nhập số thì yêu cầu <strong>chỉ gõ số</strong> vào khối hỏi.
</div>

<h2>3. Khối boolean — chỗ nào cần lục giác?</h2>
${codeAuto('scratch', `nếu <(x) > (10)> thì
  nói [Lon hon 10]
end
// Khối tròn KHÔNG cắm được vào "nếu" — Scratch chặn ngay, không sợ sai kiểu như C++`)}

<div class="callout good">
<b>Ghi nhớ</b>
Khối lục giác = trả về đúng/sai (chỉ cắm vào nếu/lặp cho đến khi). Khối tròn = giá trị (cắm vào nói, đặt, phép tính). Nhìn hình dáng là biết cắm được vào đâu — an toàn hơn C++ nhiều.
</div>
`
    }
  },
  '1.4': {
    scratch: {
      title: "Bài 1.4 — Nhập dữ liệu: hỏi và chờ",
      objectives: ["Dùng khối hỏi và chờ","Lấy giá trị từ khối đáp án","Lưu đáp án vào biến ngay"],
      content: `
<h1>Nhập dữ liệu — hỏi và chờ</h1>

<h2>1. Khối hỏi</h2>
<p>Mục <strong>Cảm biến</strong> có khối <strong>hỏi [] và chờ</strong>. Chạy tới khối này, sân khấu hiện ô nhập ở cuối — người dùng gõ rồi Enter:</p>
${codeAuto('scratch', `khi cờ xanh được bấm
hỏi [Ban ten gi?] và chờ
nói (join [Chao ban, ] (đáp án))`)}

<h2>2. đáp án — dùng ngay, lưu ngay</h2>
${codeAuto('scratch', `hỏi [Ban bao nhiêu tuoi?] và chờ
đặt [tuoi] thành (đáp án)          // LƯU NGAY vào biến!
hỏi [Truong ban ten gi?] và chờ
đặt [truong] thành (đáp án)`)}

<div class="callout bad">
<b>Bẫy lớn nhất: khối đáp án bị ghi đè</b>
<code>(đáp án)</code> chỉ giữ giá trị của <strong>câu hỏi gần nhất</strong>. Hỏi câu thứ hai là câu thứ nhất mất — nên <strong>đặt vào biến riêng ngay sau mỗi lần hỏi</strong>. Đây là lỗi mất điểm phổ biến nhất khi thi Scratch.
</div>

<h2>3. Nhập nhiều số liên tiếp</h2>
${codeAuto('scratch', `đặt [tong] thành (0)
hỏi [So thu nhat?] và chờ
thay đổi [tong] bằng (đáp án)      // cộng thẳng đáp án vào tổng
hỏi [So thu hai?] và chờ
thay đổi [tong] bằng (đáp án)
nói (join [Tong la: ] (tong))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Một khối hỏi = một ô input. Muốn nhập n số thì dùng n khối hỏi, mỗi khối lưu ngay vào một biến. Tin nhắn người gõ luôn nằm ở <code>(đáp án)</code> — như <code>input()</code> của Python hay <code>cin</code> của C++.
</div>
`
    }
  },
  '1.5': {
    scratch: {
      title: "Bài 1.5 — Xuất dữ liệu & nối chuỗi",
      objectives: ["In biến bằng khối nói","Ghép nhiều giá trị bằng join","In nhiều dòng thông tin"],
      content: `
<h1>Xuất dữ liệu &amp; nối chuỗi</h1>

<h2>1. In giá trị biến</h2>
${codeAuto('scratch', `nói (tong)                       // in một giá trị
nói (join [Tong la: ] (tong))    // in kèm nhãn — đẹp hơn`)}

<h2>2. join — nối chuỗi</h2>
<p>Khối <strong>join</strong> trong mục <strong>Toán tử</strong> ghép hai chuỗi thành một. Cần ghép 3 phần? <strong>Lồng khối</strong>:</p>
${codeAuto('scratch', `nói (join [Ten: ] (join (ten) (join [ - Tuoi: ] (tuoi))))
// → "Ten: Nam - Tuoi: 16"`)}

<div class="callout bad">
<b>Bẫy: join chỉ có 2 ô</b>
Muốn ghép 3-4 phần tử phải lồng khối join vào ô của khối join — kéo khối join mới <strong>vào trong ô</strong> chứ không thả cạnh ngoài. Người mới hay lồng nhầm ô.
</div>

<h2>3. In nhiều dòng — nhiều khối nói</h2>
${codeAuto('scratch', `nói (join [Ho ten: ] (hoTen)) trong (2) giây
nói (join [Lop: ] (lop)) trong (2) giây
nói (join [Truong: ] (truong)) trong (2) giây
// Mỗi khối nói = một lần hiện — máy chấm đếm theo SỐ KHỐI nói`)}
<p>Nhớ đi kèm <strong>khi cờ xanh được bấm</strong> ở đầu. Đặt thời gian đủ để nhìn rõ (1-2 giây mỗi dòng).</p>

<div class="callout good">
<b>Ghi nhớ</b>
Ba khối xuất của Scratch: <code>nói</code> (bubble), <code>nói trong n giây</code> (tự tắt), và ô biến trên sân khấu (luôn hiện). Bài thi in kết quả: dùng <strong>nói trong n giây</strong> cho từng dòng.
</div>
`
    }
  },
  '1.6': {
    scratch: {
      title: "Bài 1.6 — Tổng hợp chương 1: thẻ thông tin",
      objectives: ["Làm dự án hoàn chỉnh nhập + xuất","Luyện quy trình tạo dự án Scratch","Chuẩn bị nộp file .sb3"],
      content: `
<h1>Tổng hợp chương 1 — thẻ thông tin</h1>

<h2>1. Đề: hỏi tên, lớp, trường rồi giới thiệu lại đủ 3 dòng</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
hỏi [Ban ten gi?] và chờ
đặt [hoTen] thành (đáp án)
hỏi [Ban hoc lop nao?] và chờ
đặt [lop] thành (đáp án)
hỏi [Truong cua ban?] và chờ
đặt [truong] thành (đáp án)
nói (join [Ho ten: ] (hoTen)) trong (2) giây
nói (join [Lop: ] (lop)) trong (2) giây
nói (join [Truong: ] (truong)) trong (2) giây`)}

<h2>2. Checklist dự án hoàn chỉnh</h2>
<ul>
<li>Khi cờ xanh được bấm ở đầu kịch bản</li>
<li>Biến tạo trong mục Biến, tên không dấu không khoảng trắng</li>
<li>Mỗi khối hỏi lưu đáp án vào biến riêng NGAY</li>
<li>Kết quả in bằng khối nói — đủ số dòng yêu cầu đề</li>
<li>Chạy thử 2 lần liên tiếp — kết quả lần 2 đúng (biến được ghi đè đúng)</li>
</ul>

<div class="callout bad">
<b>Kiểm trước khi nộp .sb3</b>
Bấm cờ xanh chạy lại từ đầu — nếu kết quả lẫn dữ liệu lần trước nghĩa là có chỗ quên <strong>đặt</strong> lại biến. File nộp là <code>.sb3</code> (File → Lưu vào máy của bạn).
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn xong chương 1 — nhập, xuất, biến của Scratch. Chương 2: <strong>toán tử</strong> — cho chương trình biết tính toán.
</div>
`
    }
  }
};

const SC2 = {
  '2.1': {
    scratch: {
      title: "Bài 2.1 — Toán tử số học trong Scratch",
      objectives: ["Dùng các khối + - * / trong mục Toán tử","Dùng khối chia lấy dư (mod)","Tính tổng hai số nhập từ bàn phím"],
      content: `
<h1>Toán tử số học trong Scratch</h1>

<h2>1. Bốn phép tính cơ bản</h2>
<p>Mục <strong>Toán tử</strong> có các khối tròn màu xanh lục:</p>
${codeAuto('scratch', `nói (() + ())     // cộng
nói (() - ())     // trừ
nói (() * ())     // nhân
nói (() / ())     // chia — cho ra số THỰC: 7/2 = 3.5`)}

<div class="callout bad">
<b>Scratch KHÔNG có chia nguyên</b>
<code>(7) / (2)</code> cho 3.5, không phải 3. Muốn phần nguyên dùng khối <strong>() của ()</strong> rồi chọn <code>floor</code> trong menu: <code>(floor của ((7)/(2)))</code> = 3.
</div>

<h2>2. Chia lấy dư — mod</h2>
${codeAuto('scratch', `// Khối "() mod ()" — còn dư bao nhiêu khi chia
nói ((17) mod (5))       // 2
nếu <((x) mod (2)) = (0)> thì
  nói [So chan!]
end`)}

<h2>3. Bài kinh điển: tổng hai số nhập vào</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
đặt [tong] thành (0)
hỏi [So thu nhat?] và chờ
thay đổi [tong] bằng (đáp án)
hỏi [So thu hai?] và chờ
thay đổi [tong] bằng (đáp án)
nói (join [Tong: ] (tong))`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>thay đổi [tong] bằng (đáp án)</code> vừa lưu vừa cộng — gọn hơn C++ nhiều. Khối tính toán <strong>lồng vào nhau được</strong>: <code>((a) + ((b) * (c)))</code> — khối trong tính trước (bài 2.5 chi tiết).
</div>
`
    }
  },
  '2.2': {
    scratch: {
      title: "Bài 2.2 — Hàm toán học trong Scratch (abs, floor, sqrt)",
      objectives: ["Dùng khối () của () với abs, floor, sqrt","Giải phương trình bậc hai đơn giản","Hiểu round và floor khác nhau"],
      content: `
<h1>Hàm toán học trong Scratch</h1>

<h2>1. Khối "() của ()"</h2>
<p>Trong mục Toán tử, khối <strong>() của ()</strong> có menu chọn hàm: <code>abs</code>, <code>floor</code>, <code>ceiling</code>, <code>sqrt</code>, <code>sin</code>, <code>cos</code>...</p>
${codeAuto('scratch', `nói ((abs của (-7)))       // 7
nói ((sqrt của (16)))      // 4
nói ((floor của (7.8)))    // 7 — cắt phần thập phân
nói ((ceiling của (7.2)))  // 8 — làm tròn lên`)}

<h2>2. round khác floor</h2>
${codeAuto('scratch', `// round làm tròn GẦN NHẤT, floor cắt về dưới
nói ((round của (7.8)))    // 8
nói ((floor của (7.8)))    // 7`)}

<h2>3. Ví dụ: nghiệm phương trình x² = n</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
hỏi [Nhap n de giai x^2 = n?] và chờ
đặt [n] thành (đáp án)
nếu <(n) >= (0)> thì
  nói (join [x = ] ((sqrt của (n))))
không thì
  nói [Vo nghiem!]
end`)}

<div class="callout bad">
<b>Bẫy: sqrt của số âm</b>
Scratch trả về lỗi/NaN với căn số âm — luôn kiểm <code>&lt;(n) &gt;= (0)&gt;</code> trước khi sqrt, như kiểm điều kiện trong đề.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Bộ hàm toán Scratch: abs, floor, ceiling, sqrt, sin, cos, ln, log, e^, 10^. Đủ cho mọi bài số học lớp dưới thi Scratch.
</div>
`
    }
  },
  '2.3': {
    scratch: {
      title: "Bài 2.3 — Chuyển đổi kiểu trong Scratch (tự động)",
      objectives: ["Hiểu Scratch tự chuyển số ↔ chuỗi","Mẹo ép số khi đáp án là chuỗi","Kiểm dữ liệu nhập có phải số"],
      content: `
<h1>Chuyển đổi kiểu trong Scratch</h1>

<h2>1. Scratch tự chuyển — không cần hàm ép kiểu</h2>
${codeAuto('scratch', `đặt [x] thành [10]           // "10" dạng chuỗi
thay đổi [x] bằng (5)         // Scratch tự hiểu: x = 15
nói (join [x = ] (x))         // số tự thành chuỗi khi in`)}

<h2>2. Mẹo ép chắc chắn thành số</h2>
${codeAuto('scratch', `// Cộng (0) hoặc nhân (1) — ép chuỗi về số
đặt [so] thành ((đáp án) + (0))
// Nếu đáp án là "abc" thì kết quả 0 — có thể dùng để KIỂM TRA:
nếu <((đáp án) + (0)) = (0)> thì
  nói [Ban phai nhap so!]
end`)}

<div class="callout bad">
<b>Bẫy: đáp án rỗng hoặc có chữ</b>
Người dùng Enter mà không gõ gì: đáp án = chuỗi rỗng. Mọi phép tính sau ra kết quả sai ngầm. Bài thi nên luôn kiểm <code>&lt;(độ dài của (đáp án)) &gt; (0)&gt;</code> trước khi xử lý.
</div>

<h2>3. So sánh với Python/C++</h2>
${codeAuto('scratch', `// Python: int(input()) — ép thủ công
// C++: cin >> x — tự ép khi nhập số
// Scratch: TỰ ĐỘNG cả hai chiều — tiện nhất nhưng ít kiểm soát nhất
// → tự kiểm bằng mẹo (+0) khi đề yêu cầu dữ liệu hợp lệ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch "khoan dung" nhất về kiểu trong 3 ngôn ngữ — code ngắn nhất nhưng dễ lọt dữ liệu rác. Mẹo <code>+0</code> và kiểm độ dài đáp án là hai công cụ phòng thủ của bạn.
</div>
`
    }
  },
  '2.4': {
    scratch: {
      title: "Bài 2.4 — Gán rút gọn trong Scratch (thay đổi bằng)",
      objectives: ["Dùng thay đổi [x] bằng n thay cho x = x + n","Nhớ reset biến khi cờ xanh","Không có i++ — nhưng thay đổi bằng là đủ"],
      content: `
<h1>Gán rút gọn trong Scratch</h1>

<h2>1. thay đổi bằng — chính là +=</h2>
${codeAuto('scratch', `// C++/Java: tong += 5
// Python:   tong += 5
// Scratch:  thay đổi [tong] bằng (5)
thay đổi [tong] bằng (5)
thay đổi [tong] bằng (-2)     // trừ cũng được — dùng số âm
thay đổi [tong] bằng ((x) * (3))   // cộng vào một biểu thức tính sẵn`)}

<h2>2. Nhân/chia dồn — không có khối sẵn</h2>
${codeAuto('scratch', `// Scratch không có *= /= — phải đọc rồi đặt lại:
đặt [tong] thành ((tong) * (3))
đặt [tong] thành ((tong) / (2))`)}

<div class="callout bad">
<b>Bẫy: quên reset khi chạy lại</b>
<code>thay đổi</code> là cộng dồn — chạy dự án lần 2 mà không <strong>đặt</strong> lại biến về 0 thì tổng gấp đôi! Sau <code>khi cờ xanh được bấm</code> luôn có dòng <code>đặt [tong] thành (0)</code>.
</div>

<h2>3. Trong vòng lặp — mẫu chuẩn đếm</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
đặt [dem] thành (0)
đặt [tong] thành (0)
lặp lại (10) lần
  thay đổi [dem] bằng (1)
  thay đổi [tong] bằng (dem)
end
nói (join [Tong 1..10: ] (tong))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cặp mẫu: <code>đặt</code> để khởi tạo/reset, <code>thay đổi</code> để cộng dồn trong vòng lặp. Hai khối này thay thế toàn bộ +=, ++, i += 1 của C++/Python.
</div>
`
    }
  },
  '2.5': {
    scratch: {
      title: "Bài 2.5 — Thứ tự tính toán: lồng khối thay ngoặc",
      objectives: ["Hiểu khối trong tính trước","Lồng khối để tạo ngoặc","Tránh lồng quá sâu khó đọc"],
      content: `
<h1>Thứ tự tính toán trong Scratch</h1>

<h2>1. Khối trong cùng tính TRƯỚC</h2>
<p>C++/Python dùng ngoặc <code>(a + b) * 2</code>. Scratch dùng <strong>lồng khối</strong> — khối nằm trong ô của khối khác tính trước:</p>
${codeAuto('scratch', `// (a + b) * 2 trong Scratch:
đặt [kq] thành (((a) + (b)) * (2))
// khối (a + b) nằm TRONG ô trái của khối * — tự động tính trước`)}

<h2>2. Lồng nhiều tầng</h2>
${codeAuto('scratch', `// (a + b) / (c - d):
đặt [kq] thành (((a) + (b)) / ((c) - (d)))
// (n * (n + 1)) / 2:
đặt [tong] thành (((n) * ((n) + (1))) / (2))`)}

<div class="callout bad">
<b>Bẫy: thả khối sai ô</b>
Kéo khối <code>() / ()</code> vào, rồi kéo khối <code>() + ()</code> — phải thả <strong>vào trong ô số</strong> của khối chia, không phải cạnh ngoài. Khối dư ra ngoài = không cắm = bị bỏ khi chạy — kiểm sân khấu cho khối nào "rơi rạc".
</div>

<h2>3. Biểu thức dài — tách biến trung gian</h2>
${codeAuto('scratch', `// Quá 3 tầng lồng thì tách cho dễ đọc, dễ sửa:
đặt [phanTren] thành ((n) * ((n) + (1)))
đặt [tong] thành ((phanTren) / (2))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Nguyên tắc đọc: <strong>từ trong ra ngoài</strong>. Biểu thức Scratch phức tạp nên tách 2-3 biến trung gian có tên rõ — trong phòng thi, code dễ sửa quan trọng hơn code gọn.
</div>
`
    }
  },
  '2.6': {
    scratch: {
      title: "Bài 2.6 — Tổng kết chương 2 (Scratch)",
      objectives: ["Ôn toàn bộ khối toán của Scratch","Chốt bẫy riêng của Scratch","Bài tổng hợp: chỉ số BMI"],
      content: `
<h1>Tổng kết chương 2 (Scratch)</h1>

<h2>Bộ khối toán của Scratch</h2>
<table>
<tr><th>Khối</th><th>Ví dụ</th><th>Chú ý</th></tr>
<tr><td>() + () / () - () / () * ()</td><td>((a)+(b))</td><td>bình thường</td></tr>
<tr><td>() / ()</td><td>((7)/(2)) = 3.5</td><td>cho số thực, KHÔNG chia nguyên</td></tr>
<tr><td>() mod ()</td><td>((17) mod (5)) = 2</td><td>kiểm chẵn/lẻ</td></tr>
<tr><td>() của ()</td><td>abs, floor, sqrt, sin...</td><td>chọn hàm trong menu</td></tr>
<tr><td>round của ()</td><td>((round của (7.8))) = 8</td><td>khác floor</td></tr>
<tr><td>() &gt; () / () = () / () &lt; ()</td><td>lục giác boolean</td><td>cắm vào nếu/lặp</td></tr>
<tr><td>() và () / () hoặc () / không phải ()</td><td>lục giác</td><td>ghép điều kiện</td></tr>
</table>

<h2>Checklist bẫy Scratch</h2>
<ul>
<li>Chia "/" cho số thực — phần nguyên phải dùng floor</li>
<li>Biến quên <strong>đặt</strong> về 0 sau cờ xanh → chạy lại kết quả sai</li>
<li>(đáp án) bị ghi đè sau mỗi khối hỏi — lưu vào biến ngay</li>
<li>Lồng khối sai ô → khối "rơi rạc" ngoài kịch bản</li>
</ul>

${codeAuto('scratch', `// Bài tổng hợp: BMI = can_nang / (chieu_cao * chieu_cao)
khi cờ xanh được bấm
hỏi [Can nang (kg)?] và chờ
đặt [cn] thành (đáp án)
hỏi [Chieu cao (m)?] và chờ
đặt [cc] thành (đáp án)
đặt [bmi] thành ((cn) / ((cc) * (cc)))
nói (join [BMI: ] ((round của ((bmi) * (10))) / (10))) trong (3) giây
nếu <(bmi) < (18.5)> thì
  nói [Gay]
không thì
  nếu <(bmi) < (25)> thì
    nói [Binh thuong]
  không thì
    nói [Beo phi!]
  end
end`)}

<div class="callout good">
<b>Chúc mừng!</b>
Bạn xong chương 2 — Scratch tính toán thành thạo. Chương 3: <strong>cấu trúc điều kiện</strong> — khối nếu... thì chính là công cụ vừa dùng ở trên!
</div>
`
    }
  }
};

const SC3 = {
  '3.1': {
    scratch: {
      title: "Bài 3.1 — Khối nếu... thì (Scratch)",
      objectives: ["Dùng khối nếu... thì với điều kiện lục giác","Kiểm chẵn lẻ trong Scratch","Nhớ điều kiện phải là khối lục giác"],
      content: `
<h1>Khối nếu... thì trong Scratch</h1>

<h2>1. Cú pháp</h2>
<p>Mục <strong>Điều khiển</strong> có khối <strong>nếu &lt;&gt; thì</strong> — lỗ cắm hình lục giác chỉ nhận khối boolean:</p>
${codeAuto('scratch', `nếu <((x) mod (2)) = (0)> thì
  nói [So chan!] trong (2) giây
end`)}

<h2>2. Điều kiện ghép nhiều phép so sánh</h2>
${codeAuto('scratch', `nếu <(diem) >= (8)> thì
  nói [Gioi!]
end`)}

<div class="callout bad">
<b>Bẫy: khối tròn không cắm vào nếu</b>
Kéo khối tròn <code>(x + 1)</code> vào lỗ điều kiện là Scratch <strong>không cho thả</strong> — an toàn hơn C++ (nơi <code>if (x = 5)</code> biên dịch vẫn qua). Muốn so sánh, phải dùng khối lục giác <code>&lt;() = ()&gt;</code>.
</div>

<h2>3. Dấu = của Scratch</h2>
${codeAuto('scratch', `// Khối lục giác () = () là SO SÁNH, không phải gán!
nếu <(ten) = [Nam]> thì
  nói [Chao Nam!]
end
// So sánh chuỗi cũng dùng được — phân biệt HOA/thường`)}

<div class="callout good">
<b>Ghi nhớ</b>
Khối hình học chỉ dẫn kiểu: lục giác = đúng/sai, tròn = giá trị. Cắm nhầm là Scratch chặn ngay — Scratch "bắt lỗi kiểu" tốt hơn cả Java!
</div>
`
    }
  },
  '3.2': {
    scratch: {
      title: "Bài 3.2 — Nếu... thì... không thì (if-else)",
      objectives: ["Dùng khối if-else đầy đủ","Lồng nếu để tạo chuỗi điều kiện","Xếp loại điểm bằng Scratch"],
      content: `
<h1>Nếu... thì... không thì</h1>

<h2>1. Khối if-else</h2>
${codeAuto('scratch', `nếu <((n) mod (2)) = (0)> thì
  nói [CHAN]
không thì
  nói [LE]
end`)}

<h2>2. Chuỗi điều kiện — lồng nếu vào "không thì"</h2>
${codeAuto('scratch', `nếu <(diem) >= (9)> thì
  nói [XUAT SAC]
không thì
  nếu <(diem) >= (8)> thì
    nói [GIOI]
  không thì
    nếu <(diem) >= (6.5)> thì
      nói [KHA]
    không thì
      nói [TRUNG BINH]
    end
  end
end`)}

<div class="callout bad">
<b>Bẫy sắp xếp điều kiện</b>
Giống C++/Python: máy kiểm <strong>từ trên xuống</strong>, nhánh đúng đầu tiên thắng. Đặt <code>&lt;(diem) &gt;= (6.5)&gt;</code> lên trước <code>&gt;= (9)</code> thì điểm 9 vẫn rơi vào KHA — sai ngầm, Scratch không báo lỗi. Luôn sắp từ <strong>hẹp → rộng</strong>.
</div>

<h2>3. Nhánh cuối phủ phần còn lại</h2>
${codeAuto('scratch', `// "không thì" cuối cùng là cái rãnh — không cần điều kiện
nếu <(gio) < (12)> thì
  nói [SANG]
không thì
  nếu <(gio) < (18)> thì
    nói [CHIEU]
  không thì
    nói [TOI]
  end
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Lồng 3 tầng là giới hạn nên giữ — sâu hơn thì tách khối tùy chỉnh (chương 7). Thả khối <strong>vào đúng khoảng "không thì"</strong> (c-area màu nhạt dưới) chứ không thả sau end.
</div>
`
    }
  },
  '3.3': {
    scratch: {
      title: "Bài 3.3 — Điều kiện ghép: và / hoặc / không phải",
      objectives: ["Dùng khối và / hoặc / không phải","Gộp if lồng thành một điều kiện","Kiểm số trong khoảng"],
      content: `
<h1>Điều kiện ghép trong Scratch</h1>

<h2>1. Ba khối logic</h2>
${codeAuto('scratch', `nếu <<(x) > (0)> và <((x) mod (2)) = (0)>> thì
  nói [duong chan]
end
nếu <<(x) < (0)> hoặc <(x) = (0)>> thì
  nói [khong duong]
end
nếu <không phải <(x) = (99)>> thì
  nói [khong phai 99]
end`)}

<h2>2. Gộp if lồng thành một điều kiện</h2>
${codeAuto('scratch', `// Trước: nếu trong khoảng thì nếu chẵn...
nếu <(x) > (0)> thì
  nếu <((x) mod (2)) = (0)> thì
    nói [hop le - chan]
  end
end
// Sau — GỘP bằng và:
nếu <<(x) > (0)> và <((x) mod (2)) = (0)>> thì
  nói [hop le - chan]
end`)}

<div class="callout bad">
<b>Bẫy: kéo nhầm khối và/or</b>
Hai khối trông gần giống nhau — kéo <strong>hoặc</strong> thay <strong>và</strong> là logic đổi hẳn mà không báo lỗi. Kiểm kỹ chữ trên khối sau khi lắp.
</div>

<h2>3. Kiểm số nằm trong khoảng</h2>
${codeAuto('scratch', `// 1 <= n <= 100000 — C++ phải viết 2 phép so; Scratch cũng vậy:
nếu <<(n) >= (1)> và <(n) <= (100000)>> thì
  nói [hop le]
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Quy tắc như C++: <strong>và</strong> nghiêm ngặt hơn <strong>hoặc</strong>; khi lẫn lộn cả hai nên kiểm bằng mắt từng cặp lục giác — Scratch không có ngoặc logic, thứ tự cảm nhận bằng cách lồng khối vào khối.
</div>
`
    }
  },
  '3.4': {
    scratch: {
      title: "Bài 3.4 — Scratch không có switch: mô phỏng bằng chuỗi nếu",
      objectives: ["Hiểu switch của C++ tương ứng gì trong Scratch","Mô phỏng switch-case bằng lồng nếu","Gom nhiều giá trị vào một nhánh"],
      content: `
<h1>Switch trong Scratch?</h1>

<h2>1. switch-case của C++ → chuỗi nếu lồng</h2>
${codeAuto('scratch', `// C++: switch(thu) case 2: case 3: ...
nếu <(thu) = (8)> thì
  nói [Chu Nhat]
không thì
  nếu <(thu) = (7)> thì
    nói [Thu Bay]
  không thì
    nói [Ngay thuong]
  end
end`)}

<h2>2. Gom nhiều giá trị — dùng hoặc</h2>
${codeAuto('scratch', `// case 7: case 8: gộp chung
nếu <<(thu) = (7)> hoặc <(thu) = (8)>> thì
  nói [Cuoi tuan]
end`)}

<div class="callout bad">
<b>Bẫy: so sánh chuỗi phải đúng HOA/thường</b>
<code>&lt;(ten) = [nam]&gt;</code> KHÔNG khớp với "Nam" — Scratch so chuỗi phân biệt hoa/thường. Chuẩn hóa trước bằng cách tự quy ước nhập (vd luôn ghi HOA trong hướng dẫn đề) hoặc so cả hai bản.
</div>

<h2>3. Bảng tra nhanh — dùng danh sách</h2>
${codeAuto('scratch', `// Với nhiều giá trị: đặt sẵn danh sách "tenThu"
// mục (thu - 1) của [tenThu] → tra nhanh, không cần chuỗi nếu
nói (mục (thu) của [tenThu])`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mẹo dân thi Scratch: thay chuỗi switch dài bằng <strong>danh sách tra cứu</strong> — ít khối hơn, ít sai hơn, chạy nhanh hơn.
</div>
`
    }
  },
  '3.5': {
    scratch: {
      title: "Bài 3.5 — Không có toán tử ba ngôi: đặt biến hai nhánh",
      objectives: ["Hiểu toán tử ?: của C++ tương ứng gì trong Scratch","Mô hình đặt giá trị mặc định rồi sửa","Áp dụng cho chọn max hai số"],
      content: `
<h1>Không có ba ngôi — đặt rồi sửa</h1>

<h2>1. Mô hình chuẩn</h2>
${codeAuto('scratch', `// C++: string kq = (n % 2 == 0) ? "CHAN" : "LE";
// Scratch: đặt giá trị mặc định, nếu cần thì sửa:
đặt [kq] thành [LE]
nếu <((n) mod (2)) = (0)> thì
  đặt [kq] thành [CHAN]
end
nói (kq)`)}

<h2>2. Max hai số — mẫu kinh điển</h2>
${codeAuto('scratch', `đặt [mx] thành (a)
nếu <(b) > (mx)> thì
  đặt [mx] thành (b)
end
nói (join [Max: ] (mx))`)}

<div class="callout bad">
<b>Bẫy: đặt giá trị mặc định SAI chiều</b>
Chọn nhánh nào làm mặc định phải là nhánh <strong>có điều kiện đơn giản hơn để kiểm</strong>. Ví dụ max: mặc định a, chỉ cần kiểm b &gt; a. Đặt sai chiều vẫn chạy đúng nhưng rườm rà dễ sai khi sửa.
</div>

<h2>3. Dùng cho nhiều biến</h2>
${codeAuto('scratch', `// Ba số — lặp mô hình:
đặt [mx] thành (a)
nếu <(b) > (mx)> thì
  đặt [mx] thành (b)
end
nếu <(c) > (mx)> thì
  đặt [mx] thành (c)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
"Đặt mặc định → nếu thỏa thì ghi đè" là bản Scratch của toán tử ba ngôi — ngắn, rõ, không cần lồng if-else đầy đủ. Dùng nó cho mọi bài "chọn một trong hai giá trị".
</div>
`
    }
  },
  '3.6': {
    scratch: {
      title: "Bài 3.6 — Lỗi thường gặp & mẹo điều kiện (Scratch)",
      objectives: ["Nhận diện các lỗi logic của Scratch","Checklist test biên","Mẹo trình bày khối sạch"],
      content: `
<h1>Lỗi thường gặp &amp; mẹo (Scratch)</h1>

<h2>Sáu lỗi kinh điển</h2>
<table>
<tr><th>Lỗi</th><th>Biểu hiện</th><th>Cách tránh</th></tr>
<tr><td>Quên khi cờ xanh</td><td>chạy không có gì xảy ra</td><td>mọi kịch bản mở bằng khối sự kiện</td></tr>
<tr><td>Sai thứ tự nếu lồng</td><td>điểm 9 rơi nhánh KHA</td><td>sắp từ hẹp đến rộng</td></tr>
<tr><td>Đáp án là chuỗi so với số</td><td>sai ngầm</td><td>lưu đáp án + kiểm hợp lệ</td></tr>
<tr><td>So chuỗi HOA/thường</td><td>"nam" không khớp "Nam"</td><td>quy ước nhập thống nhất</td></tr>
<tr><td>Khối thả nhầm ô</td><td>khối rơi rạc ngoài kịch bản</td><td>kiểm không còn khối lơ lửng</td></tr>
<tr><td>Thiếu nhánh phủ hết</td><td>một số input không in gì</td><td>test: nhỏ nhất, lớn nhất, biên mốc</td></tr>
</table>

<h2>Checklist test trước khi nộp</h2>
${codeAuto('scratch', `// 1. Bấm cờ xanh 2 LẦN — kết quả ổn định chưa? (biến reset đủ?)
// 2. Mỗi nhánh chạy ít nhất 1 lần chưa?
// 3. Giá trị biên: 0, 1, số lớn nhất đề cho?
// 4. Nhập chữ vào ô số — chương trình còn hợp lý không?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương điều kiện. Chương 4: <strong>vòng lặp</strong> — khối lặp lại, lặp cho đến khi, lặp mãi mãi của Scratch.
</div>
`
    }
  }
};

const SC4 = {
  '4.1': {
    scratch: {
      title: "Bài 4.1 — Khối lặp lại (n) lần",
      objectives: ["Dùng khối lặp lại như for của C++","Đếm và cộng dồn trong vòng lặp","Nhớ reset biến trước vòng lặp"],
      content: `
<h1>Khối lặp lại (n) lần</h1>

<h2>1. Cú pháp</h2>
${codeAuto('scratch', `lặp lại (5) lần
  nói (join [Lan thu: ] (i))
  thay đổi [i] bằng (1)
end`)}

<h2>2. Hai mẫu kinh điển thi HSG</h2>
${codeAuto('scratch', `// Cộng dồn tổng 1..n:
khi cờ xanh được bấm
đặt [tong] thành (0)
lặp lại (n) lần
  thay đổi [tong] bằng (i)
  thay đổi [i] bằng (1)
end
nói (join [Tong: ] (tong))`)}

<div class="callout bad">
<b>Bẫy số 1: quên reset biến</b>
<code>i</code> và <code>tong</code> phải <strong>đặt thành 0 ngay sau cờ xanh</strong>. Chạy lại lần 2 mà quên reset — tổng gấp đôi, đếm sai lệch hoàn toàn. Lỗi phổ biến nhất của Scratch!
</div>

<h2>3. Lặp qua từng phần tử danh sách</h2>
${codeAuto('scratch', `đặt [i] thành (1)
lặp lại (độ dài của [DS]) lần
  thay đổi [tong] bằng (mục (i) của [DS])
  thay đổi [i] bằng (1)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Khối <strong>lặp lại</strong> = <code>for (i=0; i&lt;n; i++)</code> của C++ nhưng Scratch không có biến đếm tự động — bạn tự tạo biến i và <strong>thay đổi bằng 1</strong> trong vòng lặp.
</div>
`
    }
  },
  '4.2': {
    scratch: {
      title: "Bài 4.2 — Khối lặp cho đến khi (repeat until)",
      objectives: ["Dùng lặp cho đến khi như while","Chuẩn bị điều kiện DỪNG đúng","Tránh vòng lặp vô hạn"],
      content: `
<h1>Khối lặp cho đến khi</h1>

<h2>1. Cú pháp — lặp khi điều kiện CHƯA đúng</h2>
${codeAuto('scratch', `lặp cho đến khi <(n) = (0)>
  nói (join [n = ] (n))
  đặt [n] thành ((floor của ((n) / (2))))
end
// in các bước chia đôi n về 0`)}

<h2>2. Khi nào dùng lặp cho đến khi?</h2>
${codeAuto('scratch', `// Không biết trước số lần lặp — giống while của C++:
// Tìm số đầu tiên chia hết cả 7 và 11 lớn hơn 1000:
đặt [x] thành (1001)
lặp cho đến khi <<((x) mod (7)) = (0)> và <((x) mod (11)) = (0)>>
  thay đổi [x] bằng (1)
end
nói (x)`)}

<div class="callout bad">
<b>Bẫy vòng lặp vô hạn</b>
<code>lặp cho đến khi</code> yêu cầu thân lặp làm <strong>điều kiện tiến về đúng</strong>. Quên <code>thay đổi [x] bằng (1)</code> → x không đổi → vòng lặp chạy mãi, dự án treo. Nghi ngờ: bấm nút dừng đỏ, kiểm biến trong điều kiện có đổi không.
</div>

<h2>3. So sánh ba khối lặp</h2>
<table>
<tr><th>Khối</th><th>Ứng với</th><th>Dùng khi</th></tr>
<tr><td>lặp lại (n) lần</td><td>for</td><td>biết trước số lần</td></tr>
<tr><td>lặp cho đến khi &lt;&gt;</td><td>while (!dk)</td><td>lặp đến khi đạt</td></tr>
<tr><td>lặp mãi mãi</td><td>while(true)</td><td>game, đợi liên tục</td></tr>
</table>

<div class="callout good">
<b>Ghi nhớ</b>
Câu hỏi khi chọn khối lặp: <strong>"biết trước bao nhiêu vòng?"</strong> — biết: lặp lại; không biết: lặp cho đến khi.
</div>
`
    }
  },
  '4.3': {
    scratch: {
      title: "Bài 4.3 — Lặp mãi mãi & mô phỏng do-while",
      objectives: ["Dùng lặp mãi mãi đúng chỗ","Mô phỏng do-while bằng lặp 1 lần + repeat until","Chú ý thời gian chờ trong vòng lặp"],
      content: `
<h1>Lặp mãi mãi &amp; do-while</h1>

<h2>1. Lặp mãi mãi — cho game, không cho bài tính</h2>
${codeAuto('scratch', `lặp mãi mãi
  nếu <phím [space] được nhấn?> thì
    thay đổi [diem] bằng (1)
  end
end`)}

<div class="callout bad">
<b>Bài tính toán KHÔNG dùng lặp mãi mãi</b>
Vòng lặp vô hạn trong bài toán thi làm chương trình không bao giờ in kết quả — máy chấm không chấm được. Lặp mãi mãi chỉ dùng cho tương tác game/đợi sự kiện.
</div>

<h2>2. do-while — chạy ít nhất 1 lần</h2>
${codeAuto('scratch', `// C++: do { nhap } while (n <= 0);
// Scratch: hỏi 1 lần trước, rồi lặp cho đến khi hợp lệ:
hỏi [Nhap n > 0:] và chờ
đặt [n] thành (đáp án)
lặp cho đến khi <(n) > (0)>
  nói [Ban phai nhap lai!] trong (1) giây
  hỏi [Nhap n > 0:] và chờ
  đặt [n] thành (đáp án)
end`)}

<h2>3. Chờ 1 giây trong vòng lặp dài</h2>
${codeAuto('scratch', `// Vòng lặp nói liên tục → bubble nhảy loạn. Thêm chờ:
lặp lại (3) lần
  nói (join [Dong: ] (i)) trong (1) giây
  thay đổi [i] bằng (1)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
do-while = "làm trước, kiểm sau" — Scratch mô phỏng bằng <strong>thực hiện 1 lần ngoài + lặp cho đến khi</strong>. Mọi do-while đều mô phỏng được cách này.
</div>
`
    }
  },
  '4.4': {
    scratch: {
      title: "Bài 4.4 — break & continue trong Scratch (không có sẵn!)",
      objectives: ["Hiểu Scratch không có break/continue","Mô phỏng break bằng repeat until + điều kiện thêm","Mô phỏng continue bằng nếu... thì bao quanh"],
      content: `
<h1>break &amp; continue — Scratch không có!</h1>

<h2>1. Mô phỏng break — thoát sớm</h2>
${codeAuto('scratch', `// C++: tìm số đầu tiên chia hết 3 và 7, break khi thấy
// Scratch: thêm điều kiện "chưa tìm thấy" vào vòng lặp:
đặt [timThay] thành (không)
đặt [i] thành (1)
lặp cho đến khi <<(i) > (1000)> hoặc <(timThay) = (có)>>
  nếu <<((i) mod (3)) = (0)> và <((i) mod (7)) = (0)>> thì
    đặt [timThay] thành (có)
    nói (i)
  end
  nếu <(timThay) = (không)> thì
    thay đổi [i] bằng (1)          // continue: chỉ tăng khi CHƯA tìm thấy
  end
end`)}

<h2>2. Mô phỏng continue — bỏ qua vòng hiện tại</h2>
${codeAuto('scratch', `// In các số KHÔNG chia hết cho 3:
lặp lại (10) lần
  nếu <không phải <((i) mod (3)) = (0)>> thì
    nói (join [ ] (i))
  end
  thay đổi [i] bằng (1)
end
// Khối bỏ qua nằm TRONG "nếu không phải" — đó chính là continue`)}

<div class="callout bad">
<b>Bẫy: biến cờ dùng đúng hai giá trị</b>
Mô phỏng break luôn cần <strong>biến cờ</strong> (timThay = có/không). Quên khởi tạo cờ trước vòng lặp là lần chạy thứ 2 sai ngay. Dùng chuỗi "có"/"không" hoặc 1/0 — nhất quán trong cả kịch bản.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Công thức nhớ: <strong>break = thêm điều kiện cờ vào lặp cho đến khi</strong>; <strong>continue = bọc phần việc trong nếu-không-phải</strong>. Hai mô hình thay thế break/continue trong 100% bài thi Scratch.
</div>
`
    }
  },
  '4.5': {
    scratch: {
      title: "Bài 4.5 — Vòng lặp lồng nhau trong Scratch",
      objectives: ["Lồng khối lặp vào khối lặp","Bảng cửu chương bằng Scratch","Ghép chuỗi dòng rồi nói một lần"],
      content: `
<h1>Vòng lặp lồng nhau</h1>

<h2>1. Cú pháp — kéo khối lặp vào thân lặp ngoài</h2>
${codeAuto('scratch', `đặt [i] thành (1)
lặp lại (3) lần
  đặt [j] thành (1)
  lặp lại (3) lần
    nói (join (i) (join [x] (j))) trong (0.5) giây
    thay đổi [j] bằng (1)
  end
  thay đổi [i] bằng (1)
end
// i ngoài, j trong — j chạy đủ 1..3 mỗi giá trị i`)}

<div class="callout bad">
<b>Bẫy: đặt lại j đúng chỗ</b>
<code>đặt [j] thành (1)</code> phải nằm <strong>TRƯỚC vòng trong, trong vòng ngoài</strong>. Đặt ngoài cùng thì j chỉ reset một lần — lần i thứ 2 chạy j từ 4, 5, 6... Sai vị trí 1 khối là cả bài sai.
</div>

<h2>2. Bảng cửu chương</h2>
${codeAuto('scratch', `lặp lại (8) lần               // i = 2..9
  đặt [j] thành (1)
  lặp lại (10) lần            // j = 1..10
    nói (join (i) (join [ x ] (join (j) (join [ = ] ((i) * (j)))))) trong (0.3) giây
    thay đổi [j] bằng (1)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>3. Mẹo: ghép chuỗi thay nói nhiều lần</h2>
${codeAuto('scratch', `// Nói 100 lần là bubble giật — ghép hết vào MỘT chuỗi rồi nói một lần:
đặt [dong] thành [ ]
lặp lại (3) lần
  đặt [dong] thành (join (dong) (join [***] [ ]))
  thay đổi [i] bằng (1)
end
nói (dong)   // "****** *** ***"`)}

<div class="callout good">
<b>Ghi nhớ</b>
Tổng số lần lồng = tích hai vòng (giống mọi ngôn ngữ). Scratch chậm — giới hạn thực tế ~10⁵ phép. Bài in nhiều dòng: ghép chuỗi + nói một lần cho mượt.
</div>
`
    }
  },
  '4.6': {
    scratch: {
      title: "Bài 4.6 — Đếm số lần lặp & tối ưu trong Scratch",
      objectives: ["Tính tổng số phép trước khi code","Hiểu ngưỡng chậm của Scratch","Thay vòng lặp bằng công thức"],
      content: `
<h1>Đếm số lần lặp &amp; tối ưu (Scratch)</h1>

<h2>1. Scratch chậm nhất trong 4 ngôn ngữ</h2>
<table>
<tr><th>Tổng phép</th><th>C++</th><th>Python</th><th>Scratch</th></tr>
<tr><td>10⁴</td><td>0.0001s</td><td>~ms</td><td>~vài chục ms</td></tr>
<tr><td>10⁶</td><td>~0.01s</td><td>~0.3s</td><td>~vài giây</td></tr>
<tr><td>10⁸</td><td>~1s</td><td>chết</td><td>chết chắc</td></tr>
</table>
<p>Quy tắc thi Scratch: tổng phép lặp <strong>≤ 10⁵-10⁶</strong>. Đề n lớn hơn → phải tìm công thức.</p>

<h2>2. Thay vòng lặp bằng công thức</h2>
${codeAuto('scratch', `// Tổng 1..n: vòng lặp n bước → công thức 1 bước!
đặt [tong] thành (((n) * ((n) + (1))) / (2))
// Đếm số chia hết cho 3 trong 1..n:
đặt [dem] thành ((floor của ((n) / (3))))`)}

<h2>3. Cắt sớm — thực hiện break bằng biến cờ</h2>
${codeAuto('scratch', `// Kiểm nguyên tố: chỉ lặp đến sqrt(n), tìm thấy ước là dừng
đặt [nt] thành (có)
đặt [i] thành (2)
lặp cho đến khi <<((i) * (i)) > (n)> hoặc <(nt) = (không)>>
  nếu <((n) mod (i)) = (0)> thì
    đặt [nt] thành (không)
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương vòng lặp — trái tim thuật toán Scratch. Chương 5: <strong>danh sách (list)</strong> — mảng của Scratch.
</div>
`
    }
  }
};

const SC5 = {
  '5.1': {
    scratch: {
      title: "Bài 5.1 — Danh sách (list): mảng của Scratch",
      objectives: ["Tạo danh sách và thêm phần tử","Truy cập mục theo chỉ số","Nhớ danh sách đánh số TỪ 1"],
      content: `
<h1>Danh sách — mảng của Scratch</h1>

<h2>1. Tạo &amp; thêm phần tử</h2>
<p>Mục <strong>Biến</strong> → <strong>Tạo một danh sách</strong>. Các khối thao tác:</p>
${codeAuto('scratch', `xóa tất cả khỏi [DS]
cộng vào [DS] (7)
cộng vào [DS] (3)
cộng vào [DS] (5)
// DS = [7, 3, 5]`)}

<h2>2. Truy cập theo chỉ số — BẮT ĐẦU TỪ 1!</h2>
${codeAuto('scratch', `nói (mục (1) của [DS])          // 7 — phần tử ĐẦU
nói (mục (3) của [DS])          // 5 — phần tử CUỐI
nói (độ dài của [DS])           // 3`)}

<div class="callout bad">
<b>Bẫy lớn nhất: chỉ số từ 1, không phải 0!</b>
C++/Python/Java đều bắt đầu từ 0 — <strong>danh sách Scratch bắt đầu từ 1</strong>. Chuyển code từ Python sang Scratch mà giữ <code>mục (0)</code> là lỗi ngay. Phần tử cuối: <code>mục (độ dài của [DS])</code>.
</div>

<h2>3. Xóa &amp; thay thế</h2>
${codeAuto('scratch', `xóa mục (2) của [DS]                          // xóa phần tử thứ 2
thay thế mục (1) của [DS] bằng (99)            // sửa phần tử đầu thành 99
// Xem toàn bộ danh sách: tích chọn ô hiển thị trên sân khấu`)}

<div class="callout good">
<b>Ghi nhớ</b>
Danh sách Scratch hiện giá trị ngay trên sân khấu — công cụ debug tốt nhất. Thi Scratch thường nhập mảng bằng vòng lặp hỏi + cộng vào.
</div>
`
    }
  },
  '5.2': {
    scratch: {
      title: "Bài 5.2 — Duyệt danh sách: tổng, max, min",
      objectives: ["Duyệt toàn bộ danh sách bằng lặp lại","Tìm max/min của danh sách","Đếm theo điều kiện"],
      content: `
<h1>Duyệt danh sách</h1>

<h2>1. Tổng các phần tử</h2>
${codeAuto('scratch', `đặt [tong] thành (0)
đặt [i] thành (1)
lặp lại (độ dài của [DS]) lần
  thay đổi [tong] bằng (mục (i) của [DS])
  thay đổi [i] bằng (1)
end
nói (join [Tong: ] (tong))`)}

<h2>2. Max / min — mô hình đặt rồi sửa</h2>
${codeAuto('scratch', `đặt [mx] thành (mục (1) của [DS])       // KHỞI TẠO bằng phần tử đầu!
đặt [i] thành (2)
lặp lại ((độ dài của [DS]) - (1)) lần
  nếu <(mục (i) của [DS]) > (mx)> thì
    đặt [mx] thành (mục (i) của [DS])
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: khởi tạo max = 0</b>
Danh sách toàn số âm thì mx = 0 sai. Khởi tạo <strong>mục (1) của [DS]</strong> — giống C++/Python đã học.
</div>

<h2>3. Đếm theo điều kiện</h2>
${codeAuto('scratch', `đặt [demChan] thành (0)
đặt [i] thành (1)
lặp lại (độ dài của [DS]) lần
  nếu <((mục (i) của [DS]) mod (2)) = (0)> thì
    thay đổi [demChan] bằng (1)
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba mẫu duyệt kinh điển (tổng, max, đếm) chỉ khác khối bên trong vòng lặp. Nhớ: chỉ số bắt đầu 1, tăng bằng <code>thay đổi [i] bằng (1)</code>.
</div>
`
    }
  },
  '5.3': {
    scratch: {
      title: "Bài 5.3 — Đảo ngược & hai con trỏ (danh sách)",
      objectives: ["Đảo ngược danh sách bằng hai chỉ số","Kiểm danh sách đối xứng (palindrome)","Duyệt ngược từ cuối về đầu"],
      content: `
<h1>Đảo ngược &amp; hai con trỏ (danh sách)</h1>

<h2>1. Đảo ngược — đổi chỗ đối xứng</h2>
${codeAuto('scratch', `đặt [l] thành (1)
đặt [r] thành (độ dài của [DS])
lặp cho đến khi <không phải <(l) < (r)>>
  // hoán đổi DS[l] và DS[r] qua biến phụ
  đặt [t] thành (mục (l) của [DS])
  thay thế mục (l) của [DS] bằng (mục (r) của [DS])
  thay thế mục (r) của [DS] bằng (t)
  thay đổi [l] bằng (1)
  thay đổi [r] bằng (-1)
end`)}

<h2>2. Kiểm đối xứng (palindrome)</h2>
${codeAuto('scratch', `đặt [doiXung] thành (có)
đặt [l] thành (1)
đặt [r] thành (độ dài của [DS])
lặp cho đến khi <<(l) >= (r)> hoặc <(doiXung) = (không)>>
  nếu <không phải <(mục (l) của [DS]) = (mục (r) của [DS])>> thì
    đặt [doiXung] thành (không)
  end
  thay đổi [l] bằng (1)
  thay đổi [r] bằng (-1)
end
nói (join [Doi xung: ] (doiXung))`)}

<div class="callout bad">
<b>Bẫy: đổi r bằng -1</b>
<code>thay đổi [r] bằng (-1)</code> — số âm để đếm NGƯỢC. Gõ nhầm (1) là r chạy tới vô tận — vòng lặp lặp mãi, danh sách truy cập ngoài phạm vi báo lỗi.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Two pointers trong Scratch: hai biến l/r + vòng <strong>lặp cho đến khi l ≥ r</strong>. Khối Scratch không có swap sẵn — hoán đổi qua biến phụ t.
</div>
`
    }
  },
  '5.4': {
    scratch: {
      title: "Bài 5.4 — Mảng 2 chiều trong Scratch (danh sách phẳng)",
      objectives: ["Hiểu Scratch không có mảng 2D","Mô phỏng bằng danh sách phẳng + công thức chỉ số","Quy ước hàng-cột nhất quán"],
      content: `
<h1>Mảng 2 chiều — mô phỏng bằng danh sách phẳng</h1>

<h2>1. Scratch không có mảng 2D</h2>
<p>Giải pháp dân thi Scratch: <strong>danh sách một chiều</strong> lưu hàng đằng sau hàng, tính chỉ số bằng công thức:</p>
${codeAuto('scratch', `// Ma trận m hàng × n cột, lưu phẳng:
// chỉ số của phần tử (hang, cot) = (hang - 1) * n + cot
đặt [chiSo] thành (((hang) - (1)) * (n) + (cot))
nói (mục (chiSo) của [MT])`)}

<h2>2. Nhập ma trận 2 hàng × 3 cột</h2>
${codeAuto('scratch', `xóa tất cả khỏi [MT]
đặt [hang] thành (1)
lặp lại (2) lần
  đặt [cot] thành (1)
  lặp lại (3) lần
    hỏi (join (join [MT(] (join (hang) (join [,] (join (cot) []?]))) )) và chờ
    cộng vào [MT] (đáp án)
    thay đổi [cot] bằng (1)
  end
  thay đổi [hang] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: quên công thức (hàng-1)</b>
Quên <code>(hang) - (1)</code> là chỉ số lệch cả một hàng — mọi giá trị truy cập sai. Quy ước TRƯỚC khi code: chỉ số hàng/cột của người dùng bắt đầu từ 1, công thức chuyển là <code>(h-1)*n + c</code> — viết ra giấy!
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Mảng 2D Scratch = danh sách phẳng + công thức chỉ số. Nhận mãi công thức <strong>(h-1)×sốCột + c</strong> — dùng lại trong mọi bài ma trận Scratch.
</div>
`
    }
  },
  '5.5': {
    scratch: {
      title: "Bài 5.5 — Bài toán ma trận: tổng hàng, đường chéo (Scratch)",
      objectives: ["Tính tổng từng hàng bằng công thức chỉ số","Đường chéo chính của ma trận vuông","Duyệt biên"],
      content: `
<h1>Bài toán ma trận (Scratch)</h1>

<h2>1. Tổng từng hàng</h2>
${codeAuto('scratch', `// ma trận n cột, m hàng lưu phẳng trong [MT]
đặt [hang] thành (1)
lặp lại (m) lần
  đặt [s] thành (0)
  đặt [cot] thành (1)
  lặp lại (n) lần
    thay đổi [s] bằng (mục (((hang) - (1)) * (n) + (cot)) của [MT])
    thay đổi [cot] bằng (1)
  end
  nói (join (join [Hang ] (hang)) (join [: ] (s))) trong (1) giây
  thay đổi [hang] bằng (1)
end`)}

<h2>2. Đường chéo chính (ma trận vuông n×n)</h2>
${codeAuto('scratch', `// a[i][i] → chỉ số phẳng = (i-1)*n + i
đặt [s] thành (0)
đặt [i] thành (1)
lặp lại (n) lần
  thay đổi [s] bằng (mục (((i) - (1)) * (n) + (i)) của [MT])
  thay đổi [i] bằng (1)
end
nói (join [Cheo chinh: ] (s))`)}

<h2>3. Đường chéo phụ</h2>
${codeAuto('scratch', `// a[i][n+1-i] → chỉ số phẳng = (i-1)*n + (n+1-i)
thay đổi [s] bằng (mục (((i) - (1)) * (n) + ((n) + (1) - (i))) của [MT])`)}

<div class="callout good">
<b>Ghi nhớ</b>
Công thức "nền tảng" của mọi ma trận Scratch: chỉ số phẳng = <code>(h-1)×n + c</code>. Ba nhóm chỉ số kinh điển: chéo chính c=i, chéo phụ c=n+1-i, biên (h=1, h=m, c=1, c=n).
</div>
`
    }
  },
  '5.6': {
    scratch: {
      title: "Bài 5.6 — Đếm tần suất bằng danh sách (Scratch)",
      objectives: ["Đếm mỗi giá trị xuất hiện mấy lần","Mảng đánh dấu bằng danh sách","Phần tử xuất hiện nhiều nhất"],
      content: `
<h1>Đếm tần suất (Scratch)</h1>

<h2>1. Mảng đánh dấu — danh sách d</h2>
${codeAuto('scratch', `// Giá trị 1..100000 — d[v] = số lần v xuất hiện
xóa tất cả khỏi [d]
đặt [i] thành (1)
lặp lại (100000) lần
  cộng vào [d] (0)              // khởi tạo toàn 0
  thay đổi [i] bằng (1)
end
// Đếm: với mỗi phần tử a[i], tăng d[a[i]]:
thay thế mục (mục (i) của [a]) của [d] bằng ((mục (mục (i) của [a]) của [d]) + (1))`)}

<h2>2. Đếm — mẫu chuẩn</h2>
${codeAuto('scratch', `đặt [i] thành (1)
lặp lại (độ dài của [a]) lần
  đặt [v] thành (mục (i) của [a])
  thay thế mục (v) của [d] bằng ((mục (v) của [d]) + (1))
  thay đổi [i] bằng (1)
end`)}

<h2>3. Phần tử xuất hiện nhiều nhất</h2>
${codeAuto('scratch', `đặt [gtMax] thành (0)
đặt [soMax] thành (0)
đặt [v] thành (1)
lặp lại (100000) lần
  nếu <(mục (v) của [d]) > (soMax)> thì
    đặt [soMax] thành (mục (v) của [d])
    đặt [gtMax] thành (v)
  end
  thay đổi [v] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: giá trị lớn — danh sách 10⁶ phần tử là chậm</b>
Khởi tạo 10⁶ phần tử 0 bằng vòng lặp mất vài giây. Đề thi Scratch thường giới hạn giá trị nhỏ hơn — hoặc đếm bằng <strong>cặp danh sách giá trị+số lần</strong> (tra tuyến tính) khi giá trị lớn.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương danh sách. Chương 6: <strong>xâu ký tự</strong> — chữ cái thứ n, độ dài xâu trong Scratch.
</div>
`
    }
  }
};

const SC6 = {
  '6.1': {
    scratch: {
      title: "Bài 6.1 — Xâu ký tự trong Scratch",
      objectives: ["Dùng khối chữ cái thứ n của xâu","Độ dài của xâu","Nối xâu bằng join"],
      content: `
<h1>Xâu ký tự trong Scratch</h1>

<h2>1. Hai khối cơ bản</h2>
<p>Mục <strong>Toán tử</strong> có các khối xâu:</p>
${codeAuto('scratch', `nói (độ dài của [Xin chao])          // 8
nói (chữ cái (1) của [Xin chao])      // X — ký tự ĐẦU
nói (chữ cái (8) của [Xin chao])      // o — ký tự CUỐI`)}

<h2>2. Truy cập ký tự theo chỉ số — từ 1</h2>
${codeAuto('scratch', `// Giống danh sách: chỉ số xâu Scratch bắt đầu từ 1!
đặt [s] thành [ChuyenTin]
nói (chữ cái (độ dài của (s)) của (s))    // ký tự cuối`)}

<div class="callout bad">
<b>Bẫy: chữ cái thứ 0 không tồn tại</b>
<code>chữ cái (0) của (s)</code> trả về chuỗi RỖNG, không báo lỗi — sai ngầm. Vòng lặp duyệt xâu luôn chạy i từ <strong>1</strong> đến <strong>độ dài</strong>.
</div>

<h2>3. Nối &amp; so sánh xâu</h2>
${codeAuto('scratch', `nói (join [Hoc] [Scratch])        // HocScratch
nếu <(matKhau) = [abc123]> thì
  nói [Dung roi!]
end
// So sánh thứ tự cũng được: [a] < [b] theo bảng chữ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch xâu "đơn giản nhất trong 4 ngôn ngữ": chỉ có độ dài, chữ cái thứ n, join, so sánh. Không có hàm cắt giữa xâu — bài tách xâu phức phải duyệt ký tự (bài 6.3, 6.6).
</div>
`
    }
  },
  '6.2': {
    scratch: {
      title: "Bài 6.2 — Duyệt xâu & đếm ký tự (Scratch)",
      objectives: ["Duyệt từng ký tự của xâu","Đếm nguyên âm / chữ số","Đếm ký tự xuất hiện nhiều nhất"],
      content: `
<h1>Duyệt xâu &amp; đếm ký tự (Scratch)</h1>

<h2>1. Duyệt từng ký tự</h2>
${codeAuto('scratch', `đặt [i] thành (1)
lặp lại (độ dài của (s)) lần
  nói (chữ cái (i) của (s)) trong (0.3) giây
  thay đổi [i] bằng (1)
end`)}

<h2>2. Đếm nguyên âm</h2>
${codeAuto('scratch', `đặt [dem] thành (0)
đặt [i] thành (1)
lặp lại (độ dài của (s)) lần
  nếu <<(chữ cái (i) của (s)) = [a]> hoặc <(chữ cái (i) của (s)) = [e]>> thì
    thay đổi [dem] bằng (1)
  end
  thay đổi [i] bằng (1)
end
// Hoặc gọn: kiểm c in "aeiou" bằng 4 khối hoặc lồng`)}

<div class="callout bad">
<b>Bẫy: đếm nguyên âm HOA</b>
"Ong" có chữ O hoa — các khối so sánh [a][e][i][o][u] thường đều bỏ sót. Kiểm cả hoa: thêm <code>hoặc ... = [A]</code>... hoặc tự quy ước nhập thường trong hướng dẫn.
</div>

<h2>3. Đếm chữ số</h2>
${codeAuto('scratch', `nếu <<(chữ cái (i) của (s)) >= [0]> và <(chữ cái (i) của (s)) <= [9]>> thì
  thay đổi [soChuSo] bằng (1)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch không có isdigit/isalpha như C++ — tự kiểm bằng so sánh ký tự với [0]..[9]. Đoạn code so sánh ký tự hoạt động vì Scratch so chuỗi theo thứ tự chữ.
</div>
`
    }
  },
  '6.3': {
    scratch: {
      title: "Bài 6.3 — Xử lý xâu: Scratch có gì và không có gì",
      objectives: ["Liệt kê khối xâu của Scratch","Hiểu hạn chế: không có substr","Tự xây thay thế bằng vòng lặp"],
      content: `
<h1>Xử lý xâu trong Scratch</h1>

<h2>1. Toàn bộ khối xâu Scratch</h2>
<table>
<tr><th>Khối</th><th>Công dụng</th><th>Tương đương</th></tr>
<tr><td>độ dài của ()</td><td>độ dài</td><td>s.size()</td></tr>
<tr><td>chữ cái (n) của ()</td><td>ký tự thứ n</td><td>s[n-1]</td></tr>
<tr><td>join () ()</td><td>nối</td><td>s1 + s2</td></tr>
<tr><td>() = ()</td><td>so sánh</td><td>s == t</td></tr>
</table>

<h2>2. Không có substr — tự cắt bằng vòng lặp</h2>
${codeAuto('scratch', `// Cắt 5 ký tự bắt đầu từ vị trí 4 (giống substr(4,5) của C++):
đặt [kq] thành [ ]
đặt [i] thành (4)
lặp lại (5) lần
  đặt [kq] thành (join (kq) (chữ cái (i) của (s)))
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: vượt độ dài xâu</b>
Cắt từ vị trí 4 lấy 5 ký tự mà xâu chỉ 6 ký tự → các chữ cái "ngoài" trả chuỗi rỗng — kết quả ngắn hơn mong đợi mà không báo lỗi. Luôn kiểm <code>&lt;(i) ≤ (độ dài của (s))&gt;</code> trong vòng lặp.
</div>

<h2>3. Thay thế ký tự — xây lại xâu</h2>
${codeAuto('scratch', `// Đổi mọi 'a' thành 'b':
đặt [kq] thành [ ]
lặp lại (độ dài của (s)) lần
  nếu <(chữ cái (i) của (s)) = [a]> thì
    đặt [kq] thành (join (kq) [b])
  không thì
    đặt [kq] thành (join (kq) (chữ cái (i) của (s)))
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Công thức chung của mọi "hàm xâu" Scratch: <strong>duyệt ký tự + xây chuỗi mới bằng join</strong>. Thuộc mẫu này là tự chế được substr, replace, tách từ...
</div>
`
    }
  },
  '6.4': {
    scratch: {
      title: "Bài 6.4 — Hoa/thường trong Scratch (không có mã ASCII)",
      objectives: ["Hiểu Scratch không có ord/chr","So sánh ký tự trực tiếp","Chuyển hoa/thường bằng bảng so sánh"],
      content: `
<h1>Hoa/thường — không có mã ASCII</h1>

<h2>1. Scratch không có ord/chr</h2>
${codeAuto('scratch', `// C++/Python: (int)'A' = 65, ord('A'), chr(65)
// Scratch: KHÔNG có khối mã ký tự!
// Nhưng SO SÁNH ký tự vẫn hoạt động theo thứ tự chữ:
nếu <(c) >= [a]> thì        // 'c' đứng sau 'a' trong bảng chữ
  nói [la chu thuong]
end`)}

<h2>2. Đổi hoa → thường bằng kiểm tra khoảng</h2>
${codeAuto('scratch', `đặt [kq] thành [ ]
lặp lại (độ dài của (s)) lần
  đặt [c] thành (chữ cái (i) của (s))
  nếu <<(c) >= [A]> và <(c) <= [Z]>> thì
    // là chữ HOA — tra bảng 26 chữ để tìm bản thường:
    đặt [kq] thành (join (kq) (mục ((viTriHoa(c))) của [bangThuong]))
  không thì
    đặt [kq] thành (join (kq) (c))
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: Scratch so chữ theo thứ tự nhưng không "cộng ký tự"</b>
Không có <code>(char)(c + 32)</code> như C++. Mọi phép "dịch ký tự" (mã hóa Caesar) trong Scratch phải dùng <strong>danh sách bảng chữ</strong> + tìm vị trí: chữ tại vị trí v → chữ tại vị trí ((v + k - 1) mod 26) + 1.
</div>

<h2>3. Mã hóa Caesar bản Scratch</h2>
${codeAuto('scratch', `// Bảng chữ: bang = [a,b,c,...,z]
// với mỗi chữ c thường: tìm v sao (chữ cái (v) của bảng liên tiếp) = c
// rồi chữ mới = mục (((v - 1 + k) mod 26) + 1) của [bang]`)}

<div class="callout good">
<b>Ghi nhớ</b>
Thiếu ord/chr không thiếu sức mạnh — chỉ đổi cách làm: <strong>bảng chữ dạng danh sách + tìm vị trí</strong>. Đây là kỹ thuật chuẩn của mọi bài mã hóa thi Scratch.
</div>
`
    }
  },
  '6.5': {
    scratch: {
      title: "Bài 6.5 — Palindrome (xâu đối xứng) trong Scratch",
      objectives: ["Kiểm xâu đọc xuôi bằng đọc ngược","Đảo ngược xâu bằng vòng lặp","So sánh hai đầu bằng hai chỉ số"],
      content: `
<h1>Palindrome trong Scratch</h1>

<h2>1. Cách 1: đảo xâu rồi so sánh</h2>
${codeAuto('scratch', `đặt [dao] thành [ ]
đặt [i] thành (độ dài của (s))
lặp lại (độ dài của (s)) lần
  đặt [dao] thành (join (dao) (chữ cái (i) của (s)))
  thay đổi [i] bằng (-1)
end
nếu <(dao) = (s)> thì
  nói [PalinDROME!]
không thì
  nói [Khong doi xung]
end`)}

<h2>2. Cách 2: hai con trỏ — nhanh hơn</h2>
${codeAuto('scratch', `đặt [doiXung] thành (có)
đặt [l] thành (1)
đặt [r] thành (độ dài của (s))
lặp cho đến khi <<(l) >= (r)> hoặc <(doiXung) = (không)>>
  nếu <không phải <(chữ cái (l) của (s)) = (chữ cái (r) của (s))>> thì
    đặt [doiXung] thành (không)
  end
  thay đổi [l] bằng (1)
  thay đổi [r] bằng (-1)
end`)}

<div class="callout bad">
<b>Bẫy: đổi i bằng -1 trong cách 1</b>
Duyệt ngược: <code>thay đổi [i] bằng (-1)</code> — bắt đầu từ độ dài về 1. Nhầm (1) là vòng lặp chạy mãi với ký tự rỗng — kết quả "dao" sai ngầm.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Cách 2 (hai đầu) dừng sớm khi phát hiện lệch — gọn hơn và đúng phong cách two pointers đã học ở chương 5. Mẫu palindrome Scratch dùng lại được cho danh sách (bài 5.3).
</div>
`
    }
  },
  '6.6': {
    scratch: {
      title: "Bài 6.6 — Tách từ trong Scratch (không có split!)",
      objectives: ["Hiểu Scratch không có split","Tách từ bằng duyệt tìm dấu cách","Đếm từ và từ dài nhất"],
      content: `
<h1>Tách từ — không có split!</h1>

<h2>1. Python có split — Scratch phải tự xây</h2>
${codeAuto('scratch', `// Đếm từ trong câu (cách nhau 1 dấu cách):
đặt [dem] thành (1)
đặt [i] thành (1)
lặp lại (độ dài của (cau)) lần
  nếu <(chữ cái (i) của (cau)) = [ ]> thì
    thay đổi [dem] bằng (1)
  end
  thay đổi [i] bằng (1)
end
nói (join [So tu: ] (dem))`)}

<h2>2. Tách từng từ — xây từ hiện tại</h2>
${codeAuto('scratch', `đặt [tu] thành [ ]
đặt [i] thành (1)
lặp lại (độ dài của (cau)) lần
  nếu <(chữ cái (i) của (cau)) = [ ]> thì
    nói (tu) trong (1) giây
    đặt [tu] thành [ ]              // bắt đầu từ mới
  không thì
    đặt [tu] thành (join (tu) (chữ cái (i) của (cau)))
  end
  thay đổi [i] bằng (1)
end
nói (tu)                              // từ cuối cùng`)}

<div class="callout bad">
<b>Bẫy: quên từ CUỐI</b>
Sau dấu cách cuối không có dấu cách nữa — từ cuối cùng chỉ được in nhờ khối <code>nói (tu)</code> <strong>ngoài vòng lặp</strong>. Quên dòng này là mất từ cuối — lỗi kinh điển.
</div>

<h2>3. Từ dài nhất</h2>
${codeAuto('scratch', `// Trong vòng lặp trên, trước khi đặt lại tu rỗng:
nếu <(độ dài của (tu)) > (độ dài của (daiNhat))> thì
  đặt [daiNhat] thành (tu)
end`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương xâu — Scratch buộc bạn hiểu thuật toán sâu hơn vì không có hàm sẵn. Chương 7: <strong>khối tùy chỉnh</strong> — hàm của Scratch.
</div>
`
    }
  }
};

const SC7 = {
  '7.1': {
    scratch: {
      title: "Bài 7.1 — Khối tùy chỉnh: hàm của Scratch",
      objectives: ["Tạo khối tùy chỉnh (Make a Block)","Gọi khối đã tạo","Tách kịch bản thành các phần"],
      content: `
<h1>Khối tùy chỉnh — hàm của Scratch</h1>

<h2>1. Tạo khối</h2>
<p>Mục <strong>Khối tùy chỉnh của tôi</strong> → <strong>Tạo một khối</strong> → đặt tên (vd: <code>tinh tong</code>). Scratch sinh khối <strong>định nghĩa tinh tong</strong> — gắn các khối con dưới nó:</p>
${codeAuto('scratch', `khi cờ xanh được bấm
tinh tong                        // GỌI khối — như gọi hàm
nói (join [Tong: ] (tong))

định nghĩa tinh tong
đặt [tong] thành (0)
đặt [i] thành (1)
lặp lại (10) lần
  thay đổi [tong] bằng (i)
  thay đổi [i] bằng (1)
end`)}

<h2>2. Gọi nhiều lần — dùng lại code</h2>
${codeAuto('scratch', `// Một khối tùy chỉnh gọi được bao nhiêu lần cũng được:
khi cờ xanh được bấm
inDong [Chao ban!]
chờ (1) giây
inDong [Chao hoc sinh!]`)}

<div class="callout bad">
<b>Bẫy: khối định nghĩa chạy khi được GỌI</b>
Khối <code>định nghĩa tinh tong</code> tự nó <strong>không chạy</strong> — chỉ chạy khi có khối <code>tinh tong</code> gọi nó. Dự án "không chạy" thường do quên đặt khối gọi vào kịch bản chính.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Khối tùy chỉnh = hàm void của C++ (không trả giá trị). Tách bài lớn thành nhiều khối nhỏ có tên rõ: <code>nhapDuLieu</code>, <code>xuLy</code>, <code>inKetQua</code> — kịch bản chính chỉ còn 3 khối, dễ kiểm, dễ sửa khi thi.
</div>
`
    }
  },
  '7.2': {
    scratch: {
      title: "Bài 7.2 — Tham số & trả kết quả của khối tùy chỉnh",
      objectives: ["Thêm số nhập vào cho khối tùy chỉnh","Trả kết quả bằng biến toàn cục","Khối báo số trả giá trị"],
      content: `
<h1>Tham số &amp; trả kết quả</h1>

<h2>1. Tham số — số nhập vào</h2>
<p>Khi tạo khối, bấm <strong>Thêm số nhập vào</strong> để thêm tham số:</p>
${codeAuto('scratch', `tinh tong den (10)          // gọi với tham số

định nghĩa tinh tong den (gioiHan)
đặt [tong] thành (0)
đặt [i] thành (1)
lặp lại (gioiHan) lần
  thay đổi [tong] bằng (i)
  thay đổi [i] bằng (1)
end`)}

<h2>2. Trả kết quả — qua biến toàn cục</h2>
${codeAuto('scratch', `// Scratch không có return — dùng biến toàn cục làm "giá trị trả về":
định nghĩa laNguyenTo (n)
đặt [kqNguyenTo] thành (có)
đặt [i] thành (2)
lặp cho đến khi <<((i) * (i)) > (n)> hoặc <(kqNguyenTo) = (không)>>
  nếu <((n) mod (i)) = (0)> thì
    đặt [kqNguyenTo] thành (không)
  end
  thay đổi [i] bằng (1)
end

// Gọi rồi đọc biến kqNguyenTo:
laNguyenTo (97)
nói (kqNguyenTo)`)}

<div class="callout bad">
<b>Bẫy: quên đặt giá trị trả về ở đầu khối</b>
Khối phải <strong>đặt giá trị mặc định ngay dòng đầu</strong> (kqNguyenTo = có) — nếu không, lần gọi thứ hai đọc nhầm kết quả cũ.
</div>

<h2>3. Báo số — khối tùy chỉnh trả giá trị</h2>
${codeAuto('scratch', `// Khi tạo khối chọn loại "Báo số" — khối tròn, cắm vào biểu thức được
// Kết quả: (laNguyenTo (97)) dùng thẳng trong nếu...`)}

<div class="callout good">
<b>Ghi nhớ</b>
Hai cách trả kết quả: biến toàn cục (tương thích mọi trình biên dịch Scratch) và khối <strong>báo số</strong> (gọn hơn, dùng trong biểu thức). Mẫu "đặt mặc định ngay dòng đầu" sống còn cho cả hai.
</div>
`
    }
  },
  '7.3': {
    scratch: {
      title: "Bài 7.3 — Phạm vi biến trong Scratch",
      objectives: ["Phân biệt biến toàn cục và chỉ cho sprite này","Biến của nhiều sprite dùng chung","Chọn phạm vi đúng"],
      content: `
<h1>Phạm vi biến trong Scratch</h1>

<h2>1. Hai loại biến</h2>
${codeAuto('scratch', `// Khi tạo biến có 2 lựa chọn:
// - "Cho tất cả các sprite" — TOÀN CỤC: mọi sprite dùng chung
// - "Chỉ cho Sprite1" — CỤC BỘ: riêng sprite đó`)}

<h2>2. Toàn cục = "kênh trao đổi"</h2>
${codeAuto('scratch', `// Sprite1 tính toán, Sprite2 in kết quả — dùng biến toàn cục:
// Sprite1:
đặt [tong] thành (42)
báo hiệu [hienKetQua]

// Sprite2:
khi tôi nhận được [hienKetQua]
nói (join [Tong: ] (tong))`)}

<div class="callout bad">
<b>Bẫy: hai sprite đặt cùng biến toàn cục</b>
Biến toàn cục chỉ có MỘT giá trị — hai kịch bản cùng ghi là ghi đè lẫn nhau. Quy ước thi: <strong>một sprite làm tính chính</strong>, sprite khác chỉ nhận lệnh qua báo hiệu.
</div>

<h2>3. Biến cục bộ cho trạng thái riêng</h2>
${codeAuto('scratch', `// Điểm của từng nhân vật — biến cục bộ:
// Sprite1 có biến diem riêng, Sprite2 có diem riêng khác
// Không lo trùng, không lo ghi đè`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mặc định thi: dữ liệu chung (kết quả, đầu vào) → <strong>toàn cục</strong>; trạng thái riêng từng nhân vật (điểm, vị trí xuất phát) → <strong>cục bộ</strong>. Tên biến toàn cục phải duy nhất và rõ nghĩa.
</div>
`
    }
  },
  '7.4': {
    scratch: {
      title: "Bài 7.4 — Khối tùy chỉnh với danh sách & xâu",
      objectives: ["Khối tùy chỉnh xử lý danh sách toàn cục","Viết khối tìm max danh sách","Khối xử lý xâu tái sử dụng"],
      content: `
<h1>Khối tùy chỉnh với danh sách &amp; xâu</h1>

<h2>1. Khối tìm max của danh sách</h2>
${codeAuto('scratch', `định nghĩa timMax
đặt [mx] thành (mục (1) của [DS])
đặt [i] thành (2)
lặp lại ((độ dài của [DS]) - (1)) lần
  nếu <(mục (i) của [DS]) > (mx)> thì
    đặt [mx] thành (mục (i) của [DS])
  end
  thay đổi [i] bằng (1)
end

// Dùng: nhapDuLieu → timMax → inKetQua
khi cờ xanh được bấm
nhapDuLieu
timMax
nói (join [Max: ] (mx))`)}

<h2>2. Khối xử lý xâu — dao ngược tái sử dụng</h2>
${codeAuto('scratch', `định nghĩa daoXau
đặt [dao] thành [ ]
đặt [i] thành (độ dài của (s))
lặp lại (độ dài của (s)) lần
  đặt [dao] thành (join (dao) (chữ cái (i) của (s)))
  thay đổi [i] bằng (-1)
end`)}

<div class="callout bad">
<b>Bẫy: quên reset biến đầu ra</b>
<code>đặt [dao] thành [ ]</code> phải nằm <strong>trong khối định nghĩa</strong>, không phải ngoài. Khối gọi lần 2 mà không reset là nối dồn kết quả cũ.
</div>

<h2>3. Tham số kiểu bất kỳ</h2>
${codeAuto('scratch', `// Tham số khối tùy chỉnh nhận cả số lẫn chuỗi:
inHaiLan (join [Xin chao ] (ten))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Khối tùy chỉnh + danh sách toàn cục là cách Scratch "truyền mảng vào hàm". Bộ ba <code>nhapDuLieu / xuLy / inKetQua</code> là khung chuẩn của mọi dự án thi Scratch.
</div>
`
    }
  },
  '7.5': {
    scratch: {
      title: "Bài 7.5 — Đệ quy trong Scratch (báo hiệu tự gọi)",
      objectives: ["Hiểu Scratch chặn khối gọi chính nó","Đệ quy bằng báo hiệu tự nhận","Giới hạn độ sâu đệ quy Scratch"],
      content: `
<h1>Đệ quy trong Scratch</h1>

<h2>1. Scratch chặn khối tự gọi chính nó</h2>
${codeAuto('scratch', `// C++: fib(n) gọi fib(n-1) — bình thường.
// Scratch: kéo khối "tinhFib" vào ĐỊNH NGHĨA của chính nó — Scratch CHẶN!
// Giải pháp: đệ quy bằng BÁO HIỆU tự nhận`)}

<h2>2. Mô hình đệ quy bằng broadcast</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
đặt [n] thành (5)
báo hiệu [giaiThua]          // kích hoạt "lần gọi" đầu

khi tôi nhận được [giaiThua]
nếu <(n) <= (1)> thì
  đặt [kq] thành (1)         // BASE CASE — bắt buộc có!
không thì
  thay đổi [n] bằng (-1)
  báo hiệu [giaiThua]          // "gọi" chính mình với n nhỏ hơn
  // sau khi "lần gọi" sâu nhất xong, ghép ngược về:
  đặt [kq] thành ((kq) * ((n) + (1)))
end`)}

<div class="callout bad">
<b>Bẫy: thiếu base case — treo vĩnh viễn</b>
Đệ quy mà không có nhánh dừng (<code>n ≤ 1</code>) thì báo hiệu gửi mãi — dự án <strong>treo</strong>, phải reload trang. Base case kiểm TRƯỚC khi báo hiệu tiếp.
</div>

<h2>3. Cách thực tế hơn: vòng lặp thay đệ quy</h2>
${codeAuto('scratch', `// Giai thừa bằng vòng lặp — 99% đề thi Scratch nên chọn cách này:
đặt [kq] thành (1)
lặp lại (n) lần
  đặt [kq] thành ((kq) * (i))
  thay đổi [i] bằng (1)
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Đệ quy Scratch tồn tại (broadcast tự nhận) nhưng chậm và dễ treo — <strong>thi Scratch chuyển mọi đệ quy đơn giản sang vòng lặp</strong>. Nhớ broadcast-đệ quy để đọc hiểu code người khác.
</div>
`
    }
  },
  '7.6': {
    scratch: {
      title: "Bài 7.6 — Dự án thi Scratch chuẩn modular",
      objectives: ["Tổ chức dự án thành các khối nhỏ","Kịch bản chính gọn như template","Kiểm trước khi nộp .sb3"],
      content: `
<h1>Dự án thi Scratch chuẩn modular</h1>

<h2>1. Template ba khối</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
nhapDuLieu
xuLy
inKetQua

định nghĩa nhapDuLieu
hỏi [n?] và chờ
đặt [n] thành (đáp án)
...

định nghĩa xuLy
...

định nghĩa inKetQua
nói (kq) trong (3) giây`)}

<h2>2. Khi nào tách khối?</h2>
<table>
<tr><th>Dấu hiệu</th><th>Tách thành</th></tr>
<tr><td>Logic lặp lại 2+ lần</td><td>khối dùng chung</td></tr>
<tr><td>Dòng kịch bản dài > 15 khối</td><td>khối có tên rõ nghĩa</td></tr>
<tr><td>Kiểm tra phức</td><td>khối đặt biến kq</td></tr>
</table>

<h2>3. Checklist trước khi nộp</h2>
${codeAuto('scratch', `// 1. Bấm cờ xanh chạy từ đầu — đúng đề?
// 2. Chạy lại lần 2 — kết quả ổn định? (biến reset đủ?)
// 3. Không còn khối nào "rơi rạc" ngoài kịch bản?
// 4. Kết quả nói đủ thời gian để đọc (2-3 giây)?
// 5. Lưu .sb3 đúng cách: File → Lưu vào máy của bạn`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương hàm (khối tùy chỉnh) — dự án Scratch giờ modular chuyên nghiệp. Chương 8: <strong>bộ nhớ &amp; tham chiếu</strong> — Scratch không có con trỏ, bài học sẽ "dịch" sang cách Scratch quản lý biến và sao chép.
</div>
`
    }
  }
};

const SC8 = {
  '8.1': {
    scratch: {
      title: "Bài 8.1 — Biến & bộ nhớ trong Scratch (không có con trỏ)",
      objectives: ["Hiểu vì sao Scratch không có con trỏ","Biến Scratch là nhãn gắn giá trị","Khác biệt với tham chiếu của Python/Java"],
      content: `
<h1>Bộ nhớ trong Scratch</h1>

<h2>1. Biến Scratch = hộp giá trị</h2>
<p>C++ để bạn điều khiển địa chỉ bộ nhớ (con trỏ), Python/Java ẩn tham chiếu. Scratch <strong>đơn giản hóa triệt để</strong>: biến chỉ là hộp chứa giá trị — không có khối nào lấy "địa chỉ":</p>
${codeAuto('scratch', `đặt [x] thành (42)
đặt [y] thành (x)       // COPY giá trị 42 vào y
thay đổi [y] bằng (1)
nói (x)                  // vẫn 42 — x không đổi theo y`)}

<h2>2. Danh sách — cũng là giá trị, không tham chiếu</h2>
${codeAuto('scratch', `// Scratch không có "gán danh sách = danh sách khác"
// Mọi thao tác danh sách đều qua khối trên chính danh sách đó
xóa tất cả khỏi [DS2]
đặt [i] thành (1)
lặp lại (độ dài của [DS1]) lần
  cộng vào [DS2] (mục (i) của [DS1])     // copy từng phần tử
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Khác bẫy của Python!</b>
Python: <code>b = a</code> là trỏ cùng list — sửa b là a đổi theo. Scratch <strong>không có bẫy này</strong>: mọi gán là COPY giá trị. Bẫy của Scratch nằm ở chỗ khác (reset biến, ghi đè toàn cục) — đã học ở các bài trước.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Scratch an toàn nhất về bộ nhớ: không con trỏ, không tham chiếu, không leak — nhưng đổi lại không có "view/alias" của danh sách. Muốn làm việc trên bản sao phải copy thủ công bằng vòng lặp.
</div>
`
    }
  },
  '8.2': {
    scratch: {
      title: "Bài 8.2 — Truyền giá trị & chia sẻ danh sách",
      objectives: ["Tham số khối tùy chỉnh là GIÁ TRỊ (bản sao)","Danh sách toàn cục được chia sẻ","Mô phỏng swap hai phần tử danh sách"],
      content: `
<h1>Truyền giá trị &amp; chia sẻ</h1>

<h2>1. Tham số là bản sao</h2>
${codeAuto('scratch', `đặt [n] thành (5)
tangMot (n)                // truyền GIÁ TRỊ 5 vào khối
nói (n)                    // vẫn 5 — n không đổi!

định nghĩa tangMot (x)
thay đổi [x] bằng (1)      // chỉ sửa bản sao x trong khối`)}

<h2>2. Muốn "sửa biến gốc" — trả kết quả ra biến</h2>
${codeAuto('scratch', `// Mô phỏng int& của C++: khối trả kết quả qua biến toàn cục
định nghĩa tangGiaTri (x)
đặt [ketQua] thành ((x) + (1))

// Gọi:
tangGiaTri (n)
đặt [n] thành (ketQua)     // chủ động gán ngược lại`)}

<h2>3. Danh sách toàn cục — "truyền tham chiếu" tự nhiên</h2>
${codeAuto('scratch', `// Khối tùy chỉnh dùng [DS] toàn cục là sửa TRỰC TIẾP danh sách:
định nghĩa binhPhuongTatCa
đặt [i] thành (1)
lặp lại (độ dài của [DS]) lần
  thay thế mục (i) của [DS] bằng ((mục (i) của [DS]) * (mục (i) của [DS]))
  thay đổi [i] bằng (1)
end
// DS thay đổi thật — như vector<int>& của C++`)}

<div class="callout good">
<b>Ghi nhớ</b>
Quy tắc Scratch: <strong>số/chuỗi truyền giá trị, danh sách chia sẻ trực tiếp</strong>. Muốn đổi biến số → khối trả kết quả ra biến rồi gán ngược. Swap hai phần tử danh sách hoạt động vì sửa trực tiếp danh sách.
</div>
`
    }
  },
  '8.3': {
    scratch: {
      title: "Bài 8.3 — Quản lý bộ nhớ trong Scratch (tự động)",
      objectives: ["Hiểu Scratch tự quản bộ nhớ","Nhận diện ngưỡng danh sách lớn","Tiết kiệm: xóa danh sách không dùng"],
      content: `
<h1>Quản lý bộ nhớ (Scratch)</h1>

<h2>1. Không có new/delete — Scratch tự lo</h2>
${codeAuto('scratch', `// C++: new/delete, Java/Python: GC
// Scratch: không cần làm gì — biến/danh sách tự giải phóng khi dự án kết thúc
// Nhưng TRONG lúc chạy, bộ nhớ vẫn có giới hạn thực tế`)}

<h2>2. Ngưỡng danh sách lớn</h2>
${codeAuto('scratch', `// Danh sách vài chục nghìn phần tử: ổn
// 10^6 phần tử: tạo chậm (vòng lặp), duyệt chậm, dự án giật
// Đề thi Scratch thường n ≤ 10^4-10^5 — đừng vượt`)}

<h2>3. Tiết kiệm bộ nhớ khi thi</h2>
${codeAuto('scratch', `// 1. Xóa danh sách phụ khi dùng xong:
xóa tất cả khỏi [DSPhu]
// 2. Dùng lại một danh sách cho nhiều phần thay vì tạo mới
// 3. Mảng đánh dấu chỉ tới giá trị tối đa đề cho (không khởi tạo 10^6 khi giá trị ≤ 10^3)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch không leak như C++ nhưng <strong>danh sách to làm dự án giật</strong> — ảnh hưởng thi thực (chấm trực tiếp trên trình duyệt). Xóa sạch dữ liệu phụ ở cuối kịch bản là thói quen tốt.
</div>
`
    }
  },
  '8.4': {
    scratch: {
      title: "Bài 8.4 — Cắt đoạn danh sách (thay slice)",
      objectives: ["Copy đoạn l..r sang danh sách mới","Duyệt đoạn bằng chỉ số không copy","Chọn cách theo nhu cầu"],
      content: `
<h1>Cắt đoạn danh sách</h1>

<h2>1. Copy đoạn — bản Scratch của slice</h2>
${codeAuto('scratch', `// Python: b = a[1:4] — Scratch tự xây:
xóa tất cả khỏi [DSCon]
đặt [i] thành (2)                    // từ vị trí l
lặp lại (3) lần                      // lấy 3 phần tử
  cộng vào [DSCon] (mục (i) của [DS])
  thay đổi [i] bằng (1)
end`)}

<h2>2. Chỉ cần DUYỆT đoạn — không copy!</h2>
${codeAuto('scratch', `// Copy tốn bộ nhớ + thời gian; duyệt trực tiếp:
đặt [s] thành (0)
đặt [i] thành (2)
lặp lại (3) lần
  thay đổi [s] bằng (mục (i) của [DS])
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: chỉ số Scratch từ 1</b>
Slice Python <code>a[1:4]</code> lấy phần tử chỉ số 1,2,3 (0-based) — bản Scratch tương ứng là vị trí <strong>2,3,4</strong>. Chuyển ngữ lẫn chỉ số là lỗi lệch một phần tử phổ biến nhất khi dịch bài.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Quy tắc: cần <strong>sửa</strong> đoạn → copy sang danh sách mới; chỉ cần <strong>đọc</strong> → duyệt bằng chỉ số. Tiết kiệm và nhanh hơn — quan trọng vì Scratch chậm.
</div>
`
    }
  },
  '8.5': {
    scratch: {
      title: "Bài 8.5 — Bẫy bộ nhớ của Scratch & checklist",
      objectives: ["Nhận diện bẫy riêng của Scratch","Kiểm dự án chạy ổn định nhiều lần","Checklist trước khi nộp"],
      content: `
<h1>Bẫy bộ nhớ của Scratch</h1>

<h2>Bốn bẫy kinh điển</h2>
<table>
<tr><th>Bẫy</th><th>Biểu hiện</th><th>Cách tránh</th></tr>
<tr><td>Quên reset biến/danh sách</td><td>chạy lần 2 kết quả sai</td><td>đặt lại ngay sau cờ xanh</td></tr>
<tr><td>Danh sách phần tử rác</td><td>kết quả lẫn dữ liệu cũ</td><td>xóa tất cả khỏi [DS] đầu kịch bản</td></tr>
<tr><td>Hai sprite ghi chung biến</td><td>giá trị bị ghi đè ngẫu nhiên</td><td>một sprite tính chính</td></tr>
<tr><td>Danh sách quá lớn</td><td>dự án giật, chấm chậm</td><td>giới hạn kích thước theo đề</td></tr>
</table>

<h2>Checklist ổn định</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
xóa tất cả khỏi [DS]
đặt [tong] thành (0)
đặt [dem] thành (0)
// ... mọi biến dự kiến đều có dòng đặt lại!
// Bấm cờ xanh 3 LẦN LIÊN TIẾP — kết quả 3 lần giống hệt nhau mới an toàn`)}

<div class="callout good">
<b>Chúc mừng!</b>
Scratch không có con trỏ nên chương này ngắn hơn C++ — bẫy của Scratch là <strong>trạng thái chưa reset</strong>, không phải địa chỉ. Chương 9: <strong>nhóm dữ liệu</strong> — struct "bản Scratch" bằng danh sách song song.
</div>
`
    }
  }
};

const SC9 = {
  '9.1': {
    scratch: {
      title: "Bài 9.1 — Nhóm dữ liệu: danh sách song song (Scratch)",
      objectives: ["Hiểu Scratch không có struct","Dùng nhiều danh sách song song lưu đối tượng","Giữ các danh sách đồng bộ theo chỉ số"],
      content: `
<h1>Nhóm dữ liệu trong Scratch</h1>

<h2>1. Không có struct — dùng danh sách song song</h2>
${codeAuto('scratch', `// C++: struct SV { ten, tuoi, diem }
// Scratch: 3 danh sách, cùng chỉ số = cùng học sinh:
ten[]   = [Nam, Lan, Hung]
tuoi[]  = [16, 16, 15]
diem[]  = [9.5, 8.0, 7.5]
// học sinh thứ i: (mục (i) của [ten]), (mục (i) của [tuoi]), (mục (i) của [diem])`)}

<h2>2. Thêm học sinh — cộng vào TẤT CẢ các danh sách</h2>
${codeAuto('scratch', `hỏi [Ten?] và chờ
cộng vào [ten] (đáp án)
hỏi [Tuoi?] và chờ
cộng vào [tuoi] (đáp án)
hỏi [Diem?] và chờ
cộng vào [diem] (đáp án)`)}

<div class="callout bad">
<b>Bẫy: các danh sách lệch nhau</b>
Thêm vào [ten] nhưng quên [diem] → chỉ số i của học sinh sau bị lệch — dữ liệu "trượt hàng", không ai nhận ra cho tới khi sắp xếp. <strong>Luôn thêm/sửa/xóa đồng bộ cả nhóm danh sách</strong>.
</div>

<h2>3. In thông tin học sinh thứ i</h2>
${codeAuto('scratch', `nói (join (mục (i) của [ten]) (join [ - ] (join (mục (i) của [diem]) [ diem])))) trong (2) giây`)}

<div class="callout good">
<b>Ghi nhớ</b>
Danh sách song song = "struct bằng vị trí". Quy tắc vàng: <strong>cùng chỉ số, cùng đối tượng</strong> — mọi thao tác phải giữ độ dài các danh sách bằng nhau.
</div>
`
    }
  },
  '9.2': {
    scratch: {
      title: "Bài 9.2 — Sắp xếp theo trường (selection sort bản Scratch)",
      objectives: ["Sắp xếp học sinh theo điểm GIẢM dần","Hoán đổi đồng bộ cả nhóm danh sách","Selection sort trên danh sách song song"],
      content: `
<h1>Sắp xếp theo trường</h1>

<h2>1. Selection sort theo điểm giảm dần</h2>
${codeAuto('scratch', `đặt [i] thành (1)
lặp lại ((độ dài của [diem]) - (1)) lần
  // tìm max của phần chưa sắp
  đặt [m] thành (i)
  đặt [j] thành ((i) + (1))
  lặp cho đến khi <(j) > (độ dài của [diem])>
    nếu <(mục (j) của [diem]) > (mục (m) của [diem])> thì
      đặt [m] thành (j)
    end
    thay đổi [j] bằng (1)
  end
  // hoán đổi i và m — ĐỒNG BỘ cả 3 danh sách!
  hoanDoi (i) (m)
  thay đổi [i] bằng (1)
end`)}

<h2>2. Khối hoán đổi đồng bộ</h2>
${codeAuto('scratch', `định nghĩa hoanDoi (a) (b)
đặt [t1] thành (mục (a) của [ten])
đặt [t2] thành (mục (a) của [tuoi])
đặt [t3] thành (mục (a) của [diem])
thay thế mục (a) của [ten] bằng (mục (b) của [ten])
thay thế mục (a) của [tuoi] bằng (mục (b) của [tuoi])
thay thế mục (a) của [diem] bằng (mục (b) của [diem])
thay thế mục (b) của [ten] bằng (t1)
thay thế mục (b) của [tuoi] bằng (t2)
thay thế mục (b) của [diem] bằng (t3)`)}

<div class="callout bad">
<b>Bẫy: quên hoán đổi một danh sách</b>
Hoán đổi [diem] mà quên [ten] → điểm của Nam gắn với tên của Lan! Luôn hoán đổi <strong>đúng n danh sách</strong> — nhờ khối hoanDoi dùng chung, viết sai một lần rồi hết.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Scratch không có sort sẵn — viết tay selection sort (O(n²), n ≤ 500 ổn). Sắp theo trường nào thì điều kiện so sánh dùng trường đó, hoán đổi thì đủ cả nhóm.
</div>
`
    }
  },
  '9.3': {
    scratch: {
      title: "Bài 9.3 — Cặp giá trị (pair) trong Scratch",
      objectives: ["Lưu cặp giá trị bằng 2 danh sách song song","Ghép cặp thành chuỗi để in","So sánh cặp theo thành phần đầu"],
      content: `
<h1>Cặp giá trị trong Scratch</h1>

<h2>1. Cặp (điểm, tên) — hai danh sách</h2>
${codeAuto('scratch', `// pair<double,string> của C++ → điểm[] + ten[] song song
diem[] = [9.5, 8.0]
ten[]  = [Nam, Lan]
// phần tử thứ i của cặp = (mục (i) của [diem]) và (mục (i) của [ten])`)}

<h2>2. In cặp</h2>
${codeAuto('scratch', `nói (join [ ] (join (diem) (join [ ] (ten))))) trong (2) giây
// "9.5 Nam"`)}

<h2>3. So sánh hai cặp — so thành phần đầu, bằng thì so sau</h2>
${codeAuto('scratch', `định nghĩa cpaTruoc (i) (j)     // trả kết quả qua biến kqSo
đặt [kqSo] thành (không)
nếu <không phải <(mục (i) của [diem]) = (mục (j) của [diem])>> thì
  nếu <(mục (i) của [diem]) > (mục (j) của [diem])> thì
    đặt [kqSo] thành (có)
  end
không thì
  nếu <(mục (i) của [ten]) < (mục (j) của [ten])> thì
    đặt [kqSo] thành (có)
  end
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
"Pair của Scratch" = hai danh sách cùng chỉ số. Logic so sánh 2 tầng (so đầu, bằng nhau thì so sau) giữ nguyên như C++ — chỉ viết bằng khối nếu lồng.
</div>
`
    }
  },
  '9.4': {
    scratch: {
      title: "Bài 9.4 — Sắp xếp nhiều tiêu chí (Scratch)",
      objectives: ["Sắp theo 2 tiêu chí: điểm giảm, tên tăng","Điều kiện so sánh kép trong selection sort","Kiểm thứ tự sau sắp"],
      content: `
<h1>Sắp xếp nhiều tiêu chí (Scratch)</h1>

<h2>1. Điều kiện so sánh 2 tầng</h2>
${codeAuto('scratch', `// Điểm GIẢM dần; bằng điểm thì tên TĂNG dần (alphabet)
định nghĩa xTruocY (i) (j)      // trả qua biến kqSo
đặt [kqSo] thành (không)
nếu <không phải <(mục (i) của [diem]) = (mục (j) của [diem])>> thì
  nếu <(mục (i) của [diem]) > (mục (j) của [diem])> thì
    đặt [kqSo] thành (có)
  end
không thì
  nếu <(mục (i) của [ten]) < (mục (j) của [ten])> thì
    đặt [kqSo] thành (có)
  end
end`)}

<h2>2. Dùng trong selection sort</h2>
${codeAuto('scratch', `đặt [i] thành (1)
lặp lại ((độ dài của [diem]) - (1)) lần
  đặt [m] thành (i)
  đặt [j] thành ((i) + (1))
  lặp cho đến khi <(j) > (độ dài của [diem])>
    xTruocY (j) (m)
    nếu <(kqSo) = (có)> thì
      đặt [m] thành (j)
    end
    thay đổi [j] bằng (1)
  end
  hoanDoi (i) (m)
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: so tên phân biệt hoa/thường</b>
Scratch so chuỗi phân biệt HOA/thường — "Lan" < "Nam" nhưng "an" < "Lan" (chữ hoa đứng trước!). Chuẩn hóa tên về một kiểu trước khi sắp, hoặc tự quy ước viết HOA đầu từ.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Công thức hai tiêu chí như mọi ngôn ngữ: <strong>khác nhau thì so tiêu chí 1; bằng nhau thì so tiêu chí 2</strong>. Khối xTruocY + khối hoanDoi là bộ đôi sắp xếp Scratch hoàn chỉnh.
</div>
`
    }
  },
  '9.5': {
    scratch: {
      title: "Bài 9.5 — Bài tổng hợp: xếp hạng học sinh (Scratch)",
      objectives: ["Dự án hoàn chỉnh: nhập → sắp → in top 3","Vận dụng danh sách song song + sort","Chuẩn bị nộp .sb3"],
      content: `
<h1>Bài tổng hợp — xếp hạng học sinh</h1>

<h2>Đề: nhập n học sinh (tên, điểm), xếp theo điểm giảm, in top 3</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
xóa tất cả khỏi [ten]
xóa tất cả khỏi [diem]
hỏi [So hoc sinh?] và chờ
đặt [n] thành (đáp án)
đặt [i] thành (1)
lặp lại (n) lần
  hỏi (join [Ten hoc sinh ] (i)) và chờ
  cộng vào [ten] (đáp án)
  hỏi [Diem?] và chờ
  cộng vào [diem] (đáp án)
  thay đổi [i] bằng (1)
end
sapXepTheoDiem                    // selection sort đã học 9.2
đặt [i] thành (1)
lặp lại (3) lần
  nói (join (join [Top ] (i)) (join [: ] (join (mục (i) của [ten]) (join [ - ] (mục (i) của [diem])))))) trong (2) giây
  thay đổi [i] bằng (1)
end`)}

<h2>Phân tích cấu trúc</h2>
<ul>
<li><strong>Danh sách song song</strong> ten + diem — "struct bằng vị trí"</li>
<li><strong>Selection sort</strong> sắp theo điểm giảm, hoán đổi đồng bộ 2 danh sách</li>
<li>Chạy thử với n = 2 (nhỏ hơn 3) — khối lặp in top phải không lỗi</li>
</ul>

<div class="callout bad">
<b>Bẫy: in top 3 khi n &lt; 3</b>
n = 2 thì lặp 3 lần truy cập mục (3) — ngoài phạm vi, lỗi ngầm. Sửa: lặp <code>(min của (n) và (3))</code> — Scratch không có min! dùng:
${codeAuto('scratch', `đặt [soIn] thành (n)
nếu <(n) > (3)> thì
  đặt [soIn] thành (3)
end
lặp lại (soIn) lần ...`)}
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Chương 5-9 "đóng gói" trong một dự án Scratch. Chương 10: <strong>cấu trúc dữ liệu</strong> — stack, queue mô phỏng bằng danh sách.
</div>
`
    }
  }
};

const SC10 = {
  '10.1': {
    scratch: {
      title: "Bài 10.1 — Danh sách Scratch = mảng động",
      objectives: ["So sánh danh sách Scratch với vector/ArrayList","Thao tác cộng cuối và hiệu năng","Biết giới hạn chèn giữa"],
      content: `
<h1>Danh sách = mảng động</h1>

<h2>1. Cộng vào cuối — như push_back</h2>
${codeAuto('scratch', `cộng vào [v] (7)
cộng vào [v] (3)
nói (độ dài của [v])        // 2`)}

<h2>2. Truy cập theo chỉ số — O(1)</h2>
${codeAuto('scratch', `nói (mục (1) của [v])          // phần tử đầu — nhắc: chỉ số từ 1
nói (mục (độ dài của [v]) của [v])   // phần tử cuối`)}

<h2>3. Chèn giữa / xóa giữa — chậm hơn</h2>
${codeAuto('scratch', `chèn [99] vào [v] tại vị trí (2)     // dịch phần tử phía sau — O(n)
xóa mục (1) của [v]                   // xóa đầu cũng dịch cả mảng — O(n)`)}

<div class="callout bad">
<b>Danh sách Scratch: tất cả thao tác qua khối có sẵn</b>
Scratch không có nút "insert" tự chọn vị trí tối ưu — chèn giữa luôn O(n). Với n lớn và thao tác nhiều lần, tính tổng chi phí trước (bài 4.6) — Scratch chậm nhất trong 4 ngôn ngữ.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Danh sách Scratch ≈ vector C++ / ArrayList Java / list Python về vai trò: mảng động tự lớn. Khác biệt: chỉ số từ 1 và thao tác qua khối riêng lẻ.
</div>
`
    }
  },
  '10.2': {
    scratch: {
      title: "Bài 10.2 — Thao tác danh sách: tìm & xóa theo giá trị",
      objectives: ["Tìm phần tử bằng duyệt tuyến tính","Xóa phần tử theo giá trị","Tìm và xóa kết hợp"],
      content: `
<h1>Tìm kiếm trong danh sách</h1>

<h2>1. Tìm tuyến tính — Scratch không có find!</h2>
${codeAuto('scratch', `định nghĩa timKho (x)
đặt [vtTim] thành (0)            // 0 = không thấy
đặt [i] thành (1)
lặp lại (độ dài của [DS]) lần
  nếu <(mục (i) của [DS]) = (x)> thì
    đặt [vtTim] thành (i)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>2. Xóa phần tử theo GIÁ TRỊ</h2>
${codeAuto('scratch', `timKho (42)
nếu <(vtTim) > (0)> thì
  xóa mục (vtTim) của [DS]
không thì
  nói [Khong thay!]
end`)}

<h2>3. Xóa TẤT CẢ phần tử bằng x — cách rebuild</h2>
${codeAuto('scratch', `xóa tất cả khỏi [DS2]
lặp lại (độ dài của [DS]) lần
  nếu <không phải <(mục (i) của [DS]) = (x)>> thì
    cộng vào [DS2] (mục (i) của [DS])
  end
  thay đổi [i] bằng (1)
end
// rồi copy DS2 về DS`)}

<div class="callout good">
<b>Ghi nhớ</b>
Tìm trong Scratch luôn tuyến tính O(n) — không có set/hash như C++/Python. Cần tìm nhiều lần: <strong>sắp xếp + tìm nhị phân</strong> (bài 12.3) hoặc mảng đánh dấu (bài 5.6).
</div>
`
    }
  },
  '10.3': {
    scratch: {
      title: "Bài 10.3 — Stack trong Scratch: danh sách + đỉnh",
      objectives: ["Mô phỏng stack bằng danh sách","push/pop qua cộng vào và xóa mục cuối","Bài kinh điển: dấu ngoặc đúng"],
      content: `
<h1>Stack — vào sau ra trước</h1>

<h2>1. Mô phỏng bằng danh sách</h2>
${codeAuto('scratch', `// push:
cộng vào [st] (5)
// top:
nói (mục (độ dài của [st]) của [st])
// pop:
đặt [giaTri] thành (mục (độ dài của [st]) của [st])
xóa mục (độ dài của [st]) của [st]
// empty:
nếu <(độ dài của [st]) = (0)> thì
  nói [Rong]
end`)}

<h2>2. Bài kinh điển: ngoặc đúng</h2>
${codeAuto('scratch', `đặt [ok] thành (có)
đặt [i] thành (1)
lặp lại (độ dài của (s)) lần
  nếu <(chữ cái (i) của (s)) = [(]> thì
    cộng vào [st] [(]
  end
  nếu <(chữ cái (i) của (s)) = [)]> thì
    nếu <(độ dài của [st]) = (0)> thì
      đặt [ok] thành (không)
    không thì
      xóa mục (độ dài của [st]) của [st]
    end
  end
  thay đổi [i] bằng (1)
end
nếu <<(ok) = (có)> và <(độ dài của [st]) = (0)>> thì
  nói [DUNG!]
không thì
  nói [SAI!]
end`)}

<div class="callout bad">
<b>Bẫy: pop khi stack rỗng</b>
<code>xóa mục (độ dài của [st])</code> khi st rỗng = xóa "mục 0" — lỗi ngầm. Luôn kiểm <code>&lt;(độ dài của [st]) &gt; (0)&gt;</code> trước khi pop.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Stack Scratch = danh sách + độ dài làm đỉnh. Ba khối: cộng vào (push), xóa mục cuối (pop), mục cuối (top). Ứng dụng: ngoặc, undo, xử lý lùi từng bước.
</div>
`
    }
  },
  '10.4': {
    scratch: {
      title: "Bài 10.4 — Queue trong Scratch: vào cuối, ra đầu",
      objectives: ["Mô phỏng queue FIFO bằng danh sách","add = cộng vào, poll = xóa mục (1)","Bài hàng đợi đơn giản"],
      content: `
<h1>Queue — vào trước ra trước</h1>

<h2>1. Mô phỏng</h2>
${codeAuto('scratch', `// add (vào CUỐI):
cộng vào [q] (1)
cộng vào [q] (2)
// peek (xem ĐẦU):
nói (mục (1) của [q])          // 1
// poll (đầu rời đi):
đặt [khach] thành (mục (1) của [q])
xóa mục (1) của [q]`)}

<h2>2. Bài hàng đợi</h2>
${codeAuto('scratch', `// n khách vào theo thứ tự — phục hồi từng người:
lặp cho đến khi <(độ dài của [q]) = (0)>
  đặt [khach] thành (mục (1) của [q])
  xóa mục (1) của [q]
  nói (join [Phuc vu khach ] (khach)) trong (1) giây
end`)}

<div class="callout bad">
<b>Bẫy: xóa mục (1) là O(n)</b>
Xóa đầu danh sách dịch toàn bộ phần tử — với n = 10⁴ và n thao tác poll là 10⁸ phép: giật. Thi Scratch n nhỏ thì ổn; n lớn → dùng chỉ số đầu (đã học 10.5) thay vì xóa thật.
</div>

<h2>3. Stack khác queue — chỉ khác chỗ lấy ra</h2>
<table>
<tr><th></th><th>Stack</th><th>Queue</th></tr>
<tr><th>Lấy ra</th><th>mục cuối</th><th>mục (1)</th></tr>
<tr><th>Ứng dụng</th><th>undo, ngoặc, DFS</th><th>hàng đợi, BFS</th></tr>
</table>

<div class="callout good">
<b>Ghi nhớ</b>
Cùng một danh sách — pop cuối là stack, xóa đầu là queue. Nhớ hình ảnh: stack = đĩa chồng, queue = hàng đợi xe.
</div>
`
    }
  },
  '10.5': {
    scratch: {
      title: "Bài 10.5 — Deque trong Scratch: hai đầu + mẹo chỉ số đầu",
      objectives: ["Mô phỏng thao tác hai đầu","Mẹo dùng chỉ số đầu thay vì xóa thật","Chọn cấu trúc hai đầu khi nào"],
      content: `
<h1>Deque — hai đầu đều dùng được</h1>

<h2>1. Thêm/xóa cả hai đầu</h2>
${codeAuto('scratch', `// thêm ĐẦU:
chèn [x] vào [dq] tại vị trí (1)
// thêm CUỐI:
cộng vào [dq] (x)
// xóa ĐẦU / CUỐI:
xóa mục (1) của [dq]
xóa mục (độ dài của [dq]) của [dq]`)}

<h2>2. Mẹo chỉ số đầu — không xóa thật</h2>
${codeAuto('scratch', `// poll đầu O(n) → chỉ tăng biến đầu:
đặt [dau] thành (1)
// peek đầu:
mục (dau) của [dq]
// poll đầu "ảo":
thay đổi [dau] bằng (1)
// kiểm rỗng:
nếu <(dau) > (độ dài của [dq])> thì
  nói [Rong]
end`)}

<div class="callout bad">
<b>Bẫy: quên tinh chỉnh danh sách sau khi dùng chỉ số đầu</b>
Mẹo chỉ số làm hàng đợi "nhanh" nhưng danh sách vẫn chứa phần tử cũ — nếu in toàn bộ phải duyệt từ <code>(dau)</code>. Đọc kỹ đề: có cần danh sách thu gọn lại không.
</div>

<h2>3. Khi nào hai đầu?</h2>
${codeAuto('scratch', `// Đề cho thao tác: thêm cả đầu lẫn cuối, lấy cả đầu lẫn cuối
// → deque là lựa chọn duy nhất — stack/queue chỉ dùng một đầu`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch chèn đầu O(n) — với thao tác đầu nhiều lần, <strong>mẹo chỉ số đầu</strong> (biến dau tăng dần) biến poll thành O(1). Cùng tư duy tối ưu hai con trỏ của các chương sau.
</div>
`
    }
  },
  '10.6': {
    scratch: {
      title: "Bài 10.6 — Chọn cấu trúc & bài kinh điển (Scratch)",
      objectives: ["Bảng quyết định cấu trúc của Scratch","Undo/redo với hai danh sách","Tổng kết chương"],
      content: `
<h1>Chọn cấu trúc &amp; bài kinh điển (Scratch)</h1>

<h2>1. Bảng quyết định</h2>
<table>
<tr><th>Nhu cầu</th><th>Chọn</th></tr>
<tr><td>Lưu + duyệt theo thứ tự</td><td>danh sách + vòng lặp chỉ số</td></tr>
<tr><td>Vào sau ra trước (undo, ngoặc)</td><td>danh sách + mục cuối (stack)</td></tr>
<tr><td>Vào trước ra trước (BFS, hàng đợi)</td><td>danh sách + mục (1) (queue)</td></tr>
<tr><td>Cả hai đầu</td><td>danh sách + chèn tại vị trí 1 / chỉ số đầu</td></tr>
</table>

<h2>2. Undo/redo với 2 danh sách</h2>
${codeAuto('scratch', `// Gõ chữ:
cộng vào [undo] (noiDung)
xóa tất cả khỏi [redo]
// Undo:
cộng vào [redo] (mục (độ dài của [undo]) của [undo])
xóa mục (độ dài của [undo]) của [undo]
// Redo:
cộng vào [undo] (mục (độ dài của [redo]) của [redo])
xóa mục (độ dài của [redo]) của [redo]`)}

<h2>3. Palindrome bằng stack</h2>
${codeAuto('scratch', `// Push nửa đầu, đối chiếu nửa sau:
đặt [i] thành (1)
lặp lại ((độ dài của (s)) / (2)) lần
  cộng vào [st] (chữ cái (i) của (s))
  thay đổi [i] bằng (1)
end
// duyệt nửa sau, pop từng ký tự so sánh...`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương cấu trúc cơ bản — một danh sách Scratch làm được cả stack, queue, deque. Chương 11: <strong>set/map mô phỏng</strong> — tra cứu nhanh trong Scratch.
</div>
`
    }
  }
};

const SC11 = {
  '11.1': {
    scratch: {
      title: "Bài 11.1 — Set trong Scratch: kiểm tồn tại & đếm phân biệt",
      objectives: ["Mô phỏng set bằng danh sách đánh dấu","Đếm số phần tử PHÂN BIỆT","Kiểm đã xuất hiện chưa"],
      content: `
<h1>Set trong Scratch</h1>

<h2>1. C++ có set — Scratch dùng mảng đánh dấu</h2>
${codeAuto('scratch', `// Giá trị 1..10000: co[v] = có/không
xóa tất cả khỏi [co]
đặt [i] thành (1)
lặp lại (10000) lần
  cộng vào [co] (0)
  thay đổi [i] bằng (1)
end
// "đánh dấu có mặt":
thay thế mục (v) của [co] bằng (1)`)}

<h2>2. Kiểm đã xuất hiện — O(1)</h2>
${codeAuto('scratch', `nếu <(mục (v) của [co]) = (1)> thì
  nói [Da xuat hien!]
end`)}

<h2>3. Đếm số phần tử PHÂN BIỆT</h2>
${codeAuto('scratch', `// duyệt mảng a, mỗi lần gặp giá trị chưa đánh dấu → đếm + đánh dấu
đặt [dem] thành (0)
đặt [i] thành (1)
lặp lại (độ dài của [a]) lần
  đặt [v] thành (mục (i) của [a])
  nếu <(mục (v) của [co]) = (0)> thì
    thay đổi [dem] bằng (1)
    thay thế mục (v) của [co] bằng (1)
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: giá trị lớn — không đánh dấu được</b>
Giá trị tới 10⁹ thì không thể tạo danh sách 10⁹ ô. Giải pháp Scratch: <strong>danh sách "tập hợp" dạng duyệt tuyến tính</strong> — timKho đã học bài 10.2 rồi mới cộng vào.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
"Set của Scratch" = mảng đánh dấu (giá trị nhỏ, tra O(1)) hoặc danh sách + timKho (giá trị lớn, tra O(n)). Bài đếm phân biệt là ứng dụng kinh điển thi vòng 1.
</div>
`
    }
  },
  '11.2': {
    scratch: {
      title: "Bài 11.2 — Map trong Scratch: hai danh sách song song",
      objectives: ["Mô phỏng map khóa→giá trị bằng 2 danh sách","Tra giá trị theo khóa (duyệt)","Cập nhật giá trị theo khóa"],
      content: `
<h1>Map trong Scratch</h1>

<h2>1. Khóa → giá trị bằng 2 danh sách</h2>
${codeAuto('scratch', `// map<string,int> tuoi của C++:
khoa[]  = [Nam, Lan, Hung]
giatri[] = [16, 15, 16]
// khóa i gắn với giá trị i — danh sách song song`)}

<h2>2. Tra giá trị theo khóa</h2>
${codeAuto('scratch', `định nghĩa traMap (k)
đặt [kqTra] thành [Khong co]
đặt [i] thành (1)
lặp lại (độ dài của [khoa]) lần
  nếu <(mục (i) của [khoa]) = (k)> thì
    đặt [kqTra] thành (mục (i) của [giatri])
  end
  thay đổi [i] bằng (1)
end`)}

<h2>3. Thêm/cập nhật — tra trước rồi quyết</h2>
${codeAuto('scratch', `traMap [Nam]
nếu <(kqTra) = [Khong co]> thì
  cộng vào [khoa] [Nam]
  cộng vào [giatri] (16)
không thì
  // đã có — cập nhật giá trị:
  thay thế mục (vtTim... ) của [giatri] bằng (17)
end`)}

<div class="callout bad">
<b>Bẫy: traMap cần trả cả VỊ TRÍ</b>
Cập nhật cần biết chỉ số — khối tra phải lưu <code>vtTim</code> (chỉ số tìm thấy), không chỉ giá trị. Khối trả hai thông tin qua hai biến toàn cục.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Map Scratch = 2 danh sách song song + khối tra tuyến tính O(n). n nhỏ (đề Scratch) thì hoàn toàn đủ — nhớ quy tắc đồng bộ khóa-giá trị khi thêm/xóa.
</div>
`
    }
  },
  '11.3': {
    scratch: {
      title: "Bài 11.3 — Đếm tần suất từ trong câu (Scratch)",
      objectives: ["Kết hợp tách từ + map đếm","Word count hoàn chỉnh trong Scratch","In từ xuất hiện nhiều nhất"],
      content: `
<h1>Word count trong Scratch</h1>

<h2>1. Tách từ + đếm vào map</h2>
${codeAuto('scratch', `đặt [tu] thành [ ]
đặt [i] thành (1)
lặp lại (độ dài của (cau)) lần
  nếu <(chữ cái (i) của (cau)) = [ ]> thì
    demTu (tu)                    // khối đếm một từ (dưới)
    đặt [tu] thành [ ]
  không thì
    đặt [tu] thành (join (tu) (chữ cái (i) của (cau)))
  end
  thay đổi [i] bằng (1)
end
demTu (tu)                           // từ cuối cùng!`)}

<h2>2. Khối demTu — đếm bằng map song song</h2>
${codeAuto('scratch', `định nghĩa demTu (t)
timTrongMap (t)                      // tra xem đã có chưa
nếu <(vtTim) = (0)> thì
  cộng vào [tuMap] (t)
  cộng vào [soLan] (1)
không thì
  thay thế mục (vtTim) của [soLan] bằng ((mục (vtTim) của [soLan]) + (1))
end`)}

<h2>3. Từ xuất hiện nhiều nhất</h2>
${codeAuto('scratch', `đặt [bestVt] thành (1)
đặt [i] thành (2)
lặp lại ((độ dài của [soLan]) - (1)) lần
  nếu <(mục (i) của [soLan]) > (mục (bestVt) của [soLan])> thì
    đặt [bestVt] thành (i)
  end
  thay đổi [i] bằng (1)
end
nói (join (mục (bestVt) của [tuMap]) (join [: ] (mục (bestVt) của [soLan])))) trong (2) giây`)}

<div class="callout good">
<b>Ghi nhớ</b>
Word count = tách từ (bài 6.6) + map đếm (bài 11.2) — hai khối đã học ghép lại. Bài "đếm từ/đếm tần suất" xuất hiện trong gần mọi đề Scratch vòng 1.
</div>
`
    }
  },
  '11.4': {
    scratch: {
      title: "Bài 11.4 — Priority queue trong Scratch: tìm max liên tục",
      objectives: ["Mô phỏng priority queue bằng duyệt max","Lấy max rồi xóa khỏi danh sách","Top-k phần tử nhỏ nhất"],
      content: `
<h1>Priority queue (Scratch)</h1>

<h2>1. Lấy phần tử LỚN NHẤT rồi xóa</h2>
${codeAuto('scratch', `định nghĩa layMax
đặt [vtMax] thành (1)
đặt [i] thành (2)
lặp lại ((độ dài của [pq]) - (1)) lần
  nếu <(mục (i) của [pq]) > (mục (vtMax) của [pq])> thì
    đặt [vtMax] thành (i)
  end
  thay đổi [i] bằng (1)
end
đặt [giaTriMax] thành (mục (vtMax) của [pq])
xóa mục (vtMax) của [pq]`)}

<h2>2. Dùng — mỗi thao tác O(n)</h2>
${codeAuto('scratch', `// lặp n lần lấy max (top-k lớn nhất):
lặp lại (k) lần
  layMax
  nói (join [Max: ] (giaTriMax)) trong (1) giây
end`)}

<div class="callout bad">
<b>Bảng chi phí: pq Scratch O(n) mỗi thao tác</b>
C++ priority_queue top là O(1); Scratch phải duyệt toàn bộ — n thao tác × n duyệt = O(n²). n ≤ 500 ổn; n lớn → sắp xếp trước một lần rồi lấy từ cuối (đã sort giảm dần thì max luôn mục (1)).
</div>

<h2>3. Giải pháp thay thế: sắp xếp trước</h2>
${codeAuto('scratch', `// Sort GIẢM dần một lần O(n²), sau đó:
// max hiện tại luôn là mục (1) — lấy xong chỉ cần xóa mục (1)
// hoặc tăng biến dau (mẹo bài 10.5)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch không có heap — hai lựa chọn: <strong>duyệt max mỗi lần</strong> (code ngắn) hoặc <strong>sắp trước rồi lấy đầu</strong> (nhiều thao tác thì nhanh hơn).
</div>
`
    }
  },
  '11.5': {
    scratch: {
      title: "Bài 11.5 — Xóa min/max biến động trong Scratch",
      objectives: ["Xóa min hiện tại rồi hỏi max","Kết hợp tìm min + tìm max + xóa","Bài hàng đợi khách rút tiền hoàn chỉnh"],
      content: `
<h1>Xóa min/max biến động</h1>

<h2>1. Khối tìm & xóa min</h2>
${codeAuto('scratch', `định nghĩa xoaMin
đặt [vtMin] thành (1)
đặt [i] thành (2)
lặp lại ((độ dài của [ms]) - (1)) lần
  nếu <(mục (i) của [ms]) < (mục (vtMin) của [ms])> thì
    đặt [vtMin] thành (i)
  end
  thay đổi [i] bằng (1)
end
xóa mục (vtMin) của [ms]`)}

<h2>2. Hỏi max sau khi xóa min</h2>
${codeAuto('scratch', `// đa số đề hỏi sau mỗi thao tác:
xoaMin
// max = duyệt như layMax nhưng không xóa:
đặt [mx] thành (mục (1) của [ms])
đặt [i] thành (2)
lặp lại ((độ dài của [ms]) - (1)) lần
  nếu <(mục (i) của [ms]) > (mx)> thì
    đặt [mx] thành (mục (i) của [ms])
  end
  thay đổi [i] bằng (1)
end
nói (join [Max hien tai: ] (mx)) trong (1) giây`)}

<div class="callout bad">
<b>Bẫy: xóa khi danh sách đã rỗng</b>
Thao tác xóa min mà đề cho nhiều hơn số phần tử → xóa mục 1 của danh sách rỗng. Kiểm <code>&lt;(độ dài của [ms]) &gt; (0)&gt;</code> trước mỗi thao tác — test với dữ liệu boundary!
</div>

<div class="callout good">
<b>Ghi nhớ</b>
C++, Python, Java có multiset/heap — Scratch dùng <strong>duyệt + xóa mục</strong> O(n) mỗi thao tác. Đề Scratch thường n ≤ vài trăm nên cách này đủ nhanh.
</div>
`
    }
  },
  '11.6': {
    scratch: {
      title: "Bài 11.6 — Chọn cấu trúc trong Scratch & tổng kết",
      objectives: ["Bảng chi phí các mô phỏng Scratch","Quyết định theo n của đề","Tổng kết chương 10-11"],
      content: `
<h1>Chọn cấu trúc trong Scratch</h1>

<h2>1. Bảng chi phí thực tế</h2>
<table>
<tr><th>Thao tác</th><th>Mô phỏng Scratch</th><th>Chi phí</th></tr>
<tr><td>Truy cập mục i</td><td>mục (i) của []</td><td>O(1)</td></tr>
<tr><td>Thêm cuối</td><td>cộng vào</td><td>O(1)</td></tr>
<tr><td>Tìm giá trị</td><td>duyệt / mảng đánh dấu</td><td>O(n) / O(1)</td></tr>
<tr><td>Map tra khóa</td><td>2 danh sách song song</td><td>O(n)</td></tr>
<tr><td>Min/max liên tục</td><td>duyệt tìm</td><td>O(n)</td></tr>
<tr><td>Sắp xếp</td><td>selection sort viết tay</td><td>O(n²)</td></tr>
</table>

<h2>2. Quyết định theo n</h2>
${codeAuto('scratch', `// n ≤ 100: cách nào cũng chạy — chọn code NGẮN
// n ≤ 1000-5000: O(n²) ổn, O(n) tra cứu còn dư thời gian
// n ≥ 10000: chỉ dùng mảng đánh dấu + vòng lặp đơn
// Trong phòng thi Scratch: đọc n TRƯỚC, tính tổng phép SAU`)}

<div class="callout good">
<b>Chúc mừng!</b>
Scratch không có set/map/heap sẵn — bạn đã tự xây tất cả bằng danh sách + vòng lặp. Đó là kỹ thuật "mang được" sang mọi ngôn ngữ khác. Chương 12: <strong>sắp xếp & tìm kiếm</strong>.
</div>
`
    }
  }
};

const SC12 = {
  '12.1': {
    scratch: {
      title: "Bài 12.1 — Selection sort viết tay trong Scratch",
      objectives: ["Viết selection sort trên danh sách","Hoán đổi qua biến phụ","Hiểu tại sao Scratch không có sort sẵn"],
      content: `
<h1>Sắp xếp viết tay trong Scratch</h1>

<h2>1. Scratch KHÔNG có khối sort!</h2>
${codeAuto('scratch', `// C++: sort(a, a+n) | Python: a.sort() | Java: Arrays.sort(a)
// Scratch: PHẢI viết tay — selection sort là dễ nhất:
đặt [i] thành (1)
lặp lại ((độ dài của [DS]) - (1)) lần
  đặt [m] thành (i)                 // giả sử a[i] nhỏ nhất
  đặt [j] thành ((i) + (1))
  lặp cho đến khi <(j) > (độ dài của [DS])>
    nếu <(mục (j) của [DS]) < (mục (m) của [DS])> thì
      đặt [m] thành (j)
    end
    thay đổi [j] bằng (1)
  end
  hoanDoi (i) (m)                   // khối hoán đổi đã học chương 9
  thay đổi [i] bằng (1)
end`)}

<h2>2. Khối hoán đổi</h2>
${codeAuto('scratch', `định nghĩa hoanDoi (a) (b)
đặt [t] thành (mục (a) của [DS])
thay thế mục (a) của [DS] bằng (mục (b) của [DS])
thay thế mục (b) của [DS] bằng (t)`)}

<div class="callout bad">
<b>Bẫy: vòng trong quên bắt đầu từ i+1</b>
<code>đặt [j] thành ((i) + (1))</code> — bắt đầu từ i là tìm thấy chính a[i], sort vẫn chạy (kết quả đúng!) nhưng chậm và hoán đổi thừa. Kiểm ranh giới vòng trong ngay khi viết.
</div>

<h2>3. Bubble sort — bản Scratch</h2>
${codeAuto('scratch', `// đổi chỗ các cặp kề nhau:
lặp lại ((độ dài của [DS]) - (1)) lần
  đặt [j] thành (1)
  lặp lại ((độ dài của [DS]) - (1)) lần
    nếu <(mục (j) của [DS]) > (mục ((j) + (1)) của [DS])> thì
      hoanDoi (j) ((j) + (1))
    end
    thay đổi [j] bằng (1)
  end
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cả hai O(n²) — n ≤ 500 ổn trên Scratch. Selection sort ít phép hoán đổi hơn — lựa chọn khi thi. Template hoanDoi + vòng chính dùng lại cho mọi bài sắp xếp Scratch.
</div>
`
    }
  },
  '12.2': {
    scratch: {
      title: "Bài 12.2 — Sắp giảm dần & sắp xâu trong Scratch",
      objectives: ["Đảo chiều sắp xếp (giảm dần)","Sắp xếp danh sách chuỗi","Ghép nhiều danh sách song song khi sắp"],
      content: `
<h1>Biến thể sắp xếp trong Scratch</h1>

<h2>1. Giảm dần — đảo dấu so sánh</h2>
${codeAuto('scratch', `// Cùng selection sort, chỉ đổi một khối:
nếu <(mục (j) của [DS]) > (mục (m) của [DS])> thì
  đặt [m] thành (j)
end
// < đổi thành > — tăng dần biến giảm dần`)}

<h2>2. Sắp xếp danh sách CHUỖI</h2>
${codeAuto('scratch', `// So sánh chuỗi hoạt động theo thứ tự chữ:
nếu <(mục (j) của [ten]) < (mục (m) của [ten])> thì
  đặt [m] thành (j)
end
// CHÚ Ý: phân biệt hoa/thường — "Lan" đứng trước "an"!`)}

<h2>3. Sắp nhiều danh sách song song</h2>
${codeAuto('scratch', `// Sắp diem[] nhưng ten[] phải đi theo — đã học 9.2:
// điều kiện so trên [diem], hoán đổi đồng bộ cả hai danh sách`)}

<div class="callout bad">
<b>Bẫy: sắp chuỗi hoa thường lẫn lộn</b>
Danh sách ["Nam", "an", "Lan"] sau sort tăng: ["Lan", "Nam", "an"] — chữ HOA đứng trước! Đề yêu cầu thứ tự chữ điển hình → phải chuẩn hóa về thường trước (hoặc tự so hai chữ đầu bằng bảng quy tắc).
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Một template selection sort — đổi <strong>khối so sánh</strong> và <strong>danh sách hoán đổi</strong> là đủ mọi biến thể. Khối xTruocY (nhiều tiêu chí, bài 9.4) thay khối so sánh đơn khi đề yêu cầu.
</div>
`
    }
  },
  '12.3': {
    scratch: {
      title: "Bài 12.3 — Tìm kiếm tuyến tính & nhị phân trong Scratch",
      objectives: ["Tìm tuyến tính O(n)","Tìm nhị phân trên danh sách ĐÃ sắp","Đếm số bước — vì sao nhị phân nhanh"],
      content: `
<h1>Tìm kiếm trong Scratch</h1>

<h2>1. Tuyến tính — duyệt từng phần tử</h2>
${codeAuto('scratch', `// O(n) — dùng cho danh sách chưa sắp:
đặt [vt] thành (0)
đặt [i] thành (1)
lặp cho đến khi <<(i) > (độ dài của [DS])> hoặc <(vt) > (0)>>
  nếu <(mục (i) của [DS]) = (x)> thì
    đặt [vt] thành (i)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>2. Nhị phân — danh sách ĐÃ SẮP, O(log n)</h2>
${codeAuto('scratch', `đặt [l] thành (1)
đặt [r] thành (độ dài của [DS])
đặt [vt] thành (0)
lặp cho đến khi <(l) > (r)>
  đặt [m] thành (floor của (((l) + (r)) / (2)))
  nếu <(mục (m) của [DS]) = (x)> thì
    đặt [vt] thành (m)
    đặt [r] thành ((l) - (1))        // thoát vòng
  không thì
    nếu <(mục (m) của [DS]) < (x)> thì
      đặt [l] thành ((m) + (1))
    không thì
      đặt [r] thành ((m) - (1))
    end
  end
end`)}

<div class="callout bad">
<b>Bẫy: nhị phân trên danh sách chưa sắp</b>
Tìm nhị phân chỉ đúng khi danh sách TĂNG DẦN — quên sắp trước là kết quả sai ngầm (tìm thấy "không thấy"). Scratch không cảnh báo — tự kiểm bằng ví dụ nhỏ.
</div>

<h2>3. So sánh tốc độ</h2>
${codeAuto('scratch', `// n = 1000000: tuyến tính tối đa 1.000.000 phép
// nhị phân tối đa 20 phép — nhanh gấp 50.000 lần!
// Thi Scratch chậm — n lớn BẮT BUỘC nhị phân nếu tìm nhiều lần`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>floor của ((l+r)/2)</code> — Scratch chia thực nên phải floor lấy phần nguyên. Điều kiện thoát vòng (vt > 0 sau khi thấy) là bản "break" của Scratch.
</div>
`
    }
  },
  '12.4': {
    scratch: {
      title: "Bài 12.4 — Bài xếp lịch trong Scratch (greedy + sort)",
      objectives: ["Chọn nhiều hoạt động không chồng nhau","Sắp theo điểm kết thúc rồi chọn","Kiểm chứng greedy bằng ví dụ nhỏ"],
      content: `
<h1>Bài xếp lịch (Scratch)</h1>

<h2>1. Sắp hoạt động theo KẾT THÚC tăng</h2>
${codeAuto('scratch', `// bd[] và kt[] song song — sort tăng theo kt[] (template 9.2/12.1)` )}

<h2>2. Chọn nhiều nhất — duyệt greedy</h2>
${codeAuto('scratch', `đặt [dem] thành (0)
đặt [ket] thành (0)
đặt [i] thành (1)
lặp lại (độ dài của [kt]) lần
  nếu <(mục (i) của [bd]) >= (ket)> thì
    thay đổi [dem] bằng (1)
    đặt [ket] thành (mục (i) của [kt])
  end
  thay đổi [i] bằng (1)
end
nói (join [Chon duoc: ] (dem))`)}

<div class="callout bad">
<b>Bẫy: sắp theo KẾT THÚC, không phải BẮT ĐẦU</b>
Sắp theo bd[] hoặc theo thời lượng cho kết quả SAI — greedy đúng chỉ khi sắp theo kt[]. Kiểm chứng luôn bằng ví dụ nhỏ trước khi tin (kinh nghiệm chương 12 bản C++).
</div>

<h2>3. Đề có mốc thời gian khác nhau</h2>
${codeAuto('scratch', `// đề yêu cầu >= hay >: đọc kỹ
// "không giao nhau": bd >= ket (bắt đầu sau khi kết thúc)
// "phải nghỉ": bd > ket + khoảng nghỉ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Xếp lịch = sort + greedy duyệt một lượt. Trong Scratch toàn bộ là: template sort + vòng lặp if — hai khối đã thành thạo.
</div>
`
    }
  },
  '12.5': {
    scratch: {
      title: "Bài 12.5 — Two pointers trong Scratch (đoạn tổng S)",
      objectives: ["Hai biến l/r trượt trên danh sách","Tìm đoạn tổng S — O(n)","Tổng hai phần tử = S (hai đầu)"],
      content: `
<h1>Two pointers (Scratch)</h1>

<h2>1. Đoạn có tổng = S (mảng dương)</h2>
${codeAuto('scratch', `đặt [s] thành (0)
đặt [l] thành (1)
đặt [r] thành (1)
lặp cho đến khi <<(r) > (độ dài của [DS])> hoặc <(daThay) = (co)>>
  thay đổi [s] bằng (mục (r) của [DS])
  lặp cho đến khi <<(s) <= (S)> hoặc <(l) > (r)>>
    thay đổi [s] bằng ((mục (l) của [DS]) * (-1))
    thay đổi [l] bằng (1)
  end
  nếu <(s) = (S)> thì
    đặt [daThay] thành (co)
    nói (join (l) (join [ - ] (r))) trong (2) giây
  end
  thay đổi [r] bằng (1)
end`)}

<h2>2. Tổng hai phần tử = S (đã sắp)</h2>
${codeAuto('scratch', `đặt [l] thành (1)
đặt [r] thành (độ dài của [DS])
lặp cho đến khi <<(l) >= (r)> hoặc <(daThay) = (co)>>
  đặt [t] thành ((mục (l) của [DS]) + (mục (r) của [DS]))
  nếu <(t) = (S)> thì
    đặt [daThay] thành (co)
  không thì
    nếu <(t) < (S)> thì
      thay đổi [l] bằng (1)
    không thì
      thay đổi [r] bằng (-1)
    end
  end
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Two pointers Scratch = hai biến l/r + lặp cho đến khi + biến cờ daThay (thay break). Tư duy giống hệt C++ — chỉ "dịch khối".
</div>
`
    }
  },
  '12.6': {
    scratch: {
      title: "Bài 12.6 — Greedy nhập môn trong Scratch (đổi tiền)",
      objectives: ["Đổi tiền ít tờ bằng greedy","Chọn hoạt động — đã ghép ở 12.4","Nhận biết greedy sai — phản ví dụ"],
      content: `
<h1>Greedy trong Scratch</h1>

<h2>1. Đổi tiền — lấy tờ lớn nhất có thể</h2>
${codeAuto('scratch', `// menh[] = [500, 200, 100, 50, 20, 10] — đã giảm dần
đặt [i] thành (1)
lặp lại (6) lần
  đặt [so] thành ((floor của ((n) / (mục (i) của [menh]))))
  nếu <(so) > (0)> thì
    nói (join (so) (join [ to ] (mục (i) của [menh]))) trong (1) giây
    thay đổi [n] bằng ((n) mod (mục (i) của [menh]))
  end
  thay đổi [i] bằng (1)
end`)}

<h2>2. Greedy có thể SAI — ví dụ kinh điển</h2>
${codeAuto('scratch', `// Mệnh giá {25, 15, 4}, tổng 30:
// greedy: 25 + 4 + ... = 3 tờ
// đúng:   15 + 15       = 2 tờ!
// → kiểm phản ví dụ TRƯỚC khi tin greedy`)}

<h2>3. Khi nào tin greedy?</h2>
${codeAuto('scratch', `// Mệnh giá chuẩn (500,200,100...): greedy đúng
// Đề "chọn hoạt động": greedy đúng khi sort theo kết thúc (12.4)
// Không chắc → nghĩ QHD (chương 14)`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương 12 — sort/search/two pointers/greedy bản Scratch. Chương 13: <strong>đệ quy & quay lui</strong> — sinh mọi phương án bằng Scratch.
</div>
`
    }
  }
};

const SC13 = {
  '13.1': {
    scratch: {
      title: "Bài 13.1 — Đệ quy Scratch: vòng lặp thay thế",
      objectives: ["Nhắc lại đệ quy broadcast (bài 7.5)","Chuyển giai thừa đệ quy thành vòng lặp","Khi nào Scratch dùng vòng thay đệ quy"],
      content: `
<h1>Đệ quy trong Scratch — thực tế thi</h1>

<h2>1. Giai thừa: vòng lặp đơn giản hơn</h2>
${codeAuto('scratch', `đặt [kq] thành (1)
đặt [i] thành (2)
lặp cho đến khi <(i) > (n)>
  đặt [kq] thành ((kq) * (i))
  thay đổi [i] bằng (1)
end
nói (join [n!: ] (kq))`)}

<h2>2. Fibonacci — vòng lặp hai biến</h2>
${codeAuto('scratch', `// fib: a=f(0)=0, b=f(1)=1, chạy n bước
đặt [a] thành (0)
đặt [b] thành (1)
lặp lại (n) lần
  đặt [c] thành ((a) + (b))
  đặt [a] thành (b)
  đặt [b] thành (c)
end
nói (a)`)}

<div class="callout bad">
<b>Đệ quy broadcast chỉ khi đề BẮT BUỘC</b>
Đệ quy bằng báo hiệu tự nhận (bài 7.5) chậm, khó debug, dễ treo nếu thiếu base case. Mọi bài đệ quy đơn giản (giai thừa, fib, tổng) đều viết vòng lặp gọn hơn — <strong>quy tắc thi Scratch</strong>.
</div>

<h2>3. Đệ quy thật sự vẫn cần — dùng broadcast</h2>
${codeAuto('scratch', `// Bài "chia đôi đến khi ≤ 1" — đệ quy broadcast (xem 7.5):
khi tôi nhận được [chiaDoi]
nếu <(n) <= (1)> thì
  nói [Dung!]
không thì
  đặt [n] thành ((floor của ((n) / (2))))
  báo hiệu [chiaDoi]
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Đệ quy = hàm tự gọi. Scratch mất "tự gọi" nên dùng broadcast — luôn tự hỏi: "vòng lặp giải được không?" trước khi viết đệ quy broadcast.
</div>
`
    }
  },
  '13.2': {
    scratch: {
      title: "Bài 13.2 — Nhớ lại kết quả (memoization) trong Scratch",
      objectives: ["Dùng danh sách làm bảng nhớ","fib có nhớ so với fib thường","Khởi tạo bảng nhớ = 0/-1"],
      content: `
<h1>Nhớ lại kết quả (Scratch)</h1>

<h2>1. Vấn đề: fib thường tính lại hàng nghìn lần</h2>
${codeAuto('scratch', `// fib(30) thường: hàng triệu phép — Scratch gần như không chạy nổi!
// Giải pháp: bảng nhớ mem[] — tính một lần, dùng lại forever`)}

<h2>2. fib có nhớ (broadcast + danh sách mem)</h2>
${codeAuto('scratch', `// Khởi tạo: mem[] toàn 0 (0 = chưa tính)
// Trong khối nhận broadcast [fib], phần thân kiểm bảng nhớ:
nếu <(mục (n) của [mem]) > (0)> thì
  đặt [kq] thành (mục (n) của [mem])       // ĐÃ TÍNH — trả ngay
không thì
  // ... gọi đệ quy cho n-1, n-2 (báo hiệu như bài 7.5) ...
  thay thế mục (n) của [mem] bằng (kq)      // TÍNH XONG — lưu lại!
end`)}

<h2>3. Vòng lặp dưới lên — không cần đệ quy luôn</h2>
${codeAuto('scratch', `// "memoization" thuần Scratch = tính từ f(0) lên (đúng tinh thần QHD 14.1):
mem[0] = 0, mem[1] = 1
lặp lại ((n) - (1)) lần
  mem[i] = mem[i-1] + mem[i-2]`)}

<div class="callout good">
<b>Ghi nhớ</b>
Bảng nhớ = danh sách khởi tạo 0, mỗi trạng thái tính một lần. Đó chính là <strong>quy hoạch động</strong> — chương 14 — viết bằng Scratch.
</div>
`
    }
  },
  '13.3': {
    scratch: {
      title: "Bài 13.3 — Liệt kê bằng đếm bitmask trong Scratch",
      objectives: ["Sinh mọi xâu nhị phân bằng đếm 0..2ⁿ-1","Chuyển số thành xâu nhị phân","Liệt kê tập con qua bit"],
      content: `
<h1>Liệt kê bằng bitmask</h1>

<h2>1. Ý tưởng — đếm thay vì quay lui</h2>
${codeAuto('scratch', `// n = 3: mọi xâu nhị phân = các số 0..7 viết nhị phân!
// 000, 001, 010, 011, 100, 101, 110, 111
// → chỉ cần: đặt tongSo = 2^n (nhân 2 n lần), đếm code từ 0 đến tongSo - 1`)}

<h2>2. Chuyển số thành xâu nhị phân n chữ số</h2>
${codeAuto('scratch', `định nghĩa sangNhiPhan (x)
đặt [xau] thành [ ]
đặt [vi] thành (n)                        // n chữ số, xây từ phải
lặp lại (n) lần
  đặt [bit] thành ((x) mod (2))
  đặt [xau] thành (join (bit) (xau))       // nối lên TRƯỚC
  đặt [x] thành ((floor của ((x) / (2))))
  thay đổi [vi] bằng (-1)
end`)}

<h2>3. Liệt kê mọi tập con của n phần tử</h2>
${codeAuto('scratch', `đặt [tongSo] thành (1)
lặp lại (n) lần
  đặt [tongSo] thành ((tongSo) * (2))      // 2^n
end
đặt [code] thành (0)
lặp cho đến khi <(code) >= (tongSo)>
  sangNhiPhan (code)                       // bit 1 = chọn phần tử
  thay đổi [code] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: 2ⁿ bùng nổ</b>
n = 10 → 1024 phương án (OK); n = 20 → 1.048.576 (Scratch giật); n ≥ 25 → chết. Bitmask liệt kê chỉ cho n ≤ ~15 trong Scratch.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Bitmask đếm 0..2ⁿ-1 là cách liệt kê <strong>không đệ quy</strong> — cực hợp với Scratch. Mẫu "xây xâu từ phải bằng join lên trước" dùng lại mọi bài chuyển cơ số.
</div>
`
    }
  },
  '13.4': {
    scratch: {
      title: "Bài 13.4 — Quay lui trong Scratch (tập con có tổng S)",
      objectives: ["Mô phỏng quay lui bằng bitmask + điều kiện","Đếm tập con có tổng = S","Nhận dạng khi phải dùng quay lui thật"],
      content: `
<h1>Quay lui trong Scratch</h1>

<h2>1. Đếm tập con có tổng = S bằng bitmask</h2>
${codeAuto('scratch', `// mỗi code 0..2^n-1 là một tập con; tính tổng các phần tử bit 1:
đặt [dem] thành (0)
đặt [code] thành (0)
lặp cho đến khi <(code) >= (tongSo)>
  đặt [t] thành (0)
  đặt [vi] thành (1)
  đặt [tmp] thành (code)
  lặp lại (n) lần
    nếu <((tmp) mod (2)) = (1)> thì
      thay đổi [t] bằng (mục (vi) của [a])
    end
    đặt [tmp] thành ((floor của ((tmp) / (2))))
    thay đổi [vi] bằng (1)
  end
  nếu <(t) = (S)> thì
    thay đổi [dem] bằng (1)
  end
  thay đổi [code] bằng (1)
end
nói (dem)`)}

<h2>2. Vì sao bitmask "thay quay lui" được?</h2>
${codeAuto('scratch', `// Quay lui = đi cây phương án, rẽ nhánh rồi hoàn trả.
// Bitmask = duyệt MỌI lá của cây bằng đếm — không cần hoàn trả!
// Cùng độ phức tạp 2^n, nhưng code tuần tự — hợp Scratch`)}

<div class="callout bad">
<b>Bẫy: kiểm tổng với S khi tập rỗng</b>
Bit code = 0 (tập rỗng) có tổng 0 — nếu S = 0 thì đếm nhầm tập rỗng. Đề thường yêu cầu tập khác rỗng: thêm điều kiện code > 0.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Quay lui Scratch chuẩn hóa: <strong>bitmask đếm + kiểm điều kiện từng phương án</strong>. "Mở rộng từ tâm" đã học (bài 6.5) và bitmask này che phủ đa số bài quay lui thi Scratch.
</div>
`
    }
  },
  '13.5': {
    scratch: {
      title: "Bài 13.5 — Cắt nhánh trong Scratch (pruning)",
      objectives: ["Cắt sớm phương án vô ích","Kết hợp điều kiện tổng vào vòng bitmask","Sắp giảm để cắt sớm hơn"],
      content: `
<h1>Cắt nhánh (Scratch)</h1>

<h2>1. Cắt trong bitmask — điều kiện tổng vượt</h2>
${codeAuto('scratch', `// trong vòng tính tổng t của mỗi code:
nếu <(t) > (S)> thì
  // tổng đã vượt — nhưng vẫn phải tính hết code này...
  // Mẹo: dừng tính tổng sớm bằng cờ:
  đặt [vuot] thành (co)
end
lặp cho đến khi <<(vi) > (n)> hoặc <(vuot) = (co)>>
  ...`)}

<h2>2. Cắt mạnh hơn — sắp giảm dần trước</h2>
${codeAuto('scratch', `// sort a[] GIẢM dần (template 12.1 đổi chiều so)
// → tổng vượt S sớm → dừng tính sớm → nhanh hơn nhiều`)}

<h2>3. Đếm phép — thước đo cắt tốt</h2>
${codeAuto('scratch', `// thêm biến [demPhep], thay đổi mỗi vòng trong
// chạy thử: nếu > 10^5-10^6 là phải cắt thêm hoặc đổi thuật toán`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch chậm nên cắt nhánh là SỐNG CÒN: sắp giảm trước + dừng sớm bằng cờ + đếm phép để kiểm chứng. Ba kỹ thuật này biến bài "chết" thành "chạy được".
</div>
`
    }
  },
  '13.6': {
    scratch: {
      title: "Bài 13.6 — Đề thi Scratch: nhận dạng & chiến lược",
      objectives: ["Nhận dạng bài đệ quy/liệt kê của đề Scratch","Chọn bitmask hay vòng lặp","Checklist nộp .sb3"],
      content: `
<h1>Đề thi Scratch — chiến lược</h1>

<h2>1. Nhận dạng theo đề</h2>
<table>
<tr><th>Câu hỏi đề</th><th>Kỹ thuật Scratch</th></tr>
<tr><td>"Liệt kê mọi xâu/trạng thái" n ≤ 12</td><td>bitmask đếm 0..2ⁿ-1</td></tr>
<tr><td>"Đếm số cách" n ≤ 15</td><td>bitmask + điều kiện</td></tr>
<tr><td>"Số cách" n lớn</td><td>QHD (chương 14)</td></tr>
<tr><td>"Tối ưu"</td><td>greedy hoặc QHD</td></tr>
</table>

<h2>2. Template bitmask hoàn chỉnh</h2>
${codeAuto('scratch', `khi cờ xanh được bấm
đặt [tongSo] thành (1)
lặp lại (n) lần
  đặt [tongSo] thành ((tongSo) * (2))
end
đặt [dem] thành (0)
đặt [code] thành (0)
lặp cho đến khi <(code) >= (tongSo)>
  kiemTra (code)               // khối kiểm 1 phương án
  nếu <(ok) = (co)> thì
    thay đổi [dem] bằng (1)
  end
  thay đổi [code] bằng (1)
end
nói (dem) trong (3) giây`)}

<h2>3. Checklist nộp</h2>
${codeAuto('scratch', `// 1. n nhỏ nhất (1, 2) đếm đúng quen thuộc?
// 2. Tập rỗng có bị đếm nhầm?
// 3. Tổng phép ≤ 10^6? (biến demPhep kiểm)
// 4. Chạy 2 lần liên tiếp ổn định?
// 5. Lưu .sb3 đúng cách`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đệ quy bản Scratch — bitmask là "vũ khí riêng" thay quay lui. Chương 14: <strong>quy hoạch động cơ bản</strong> — danh sách f[] chính là bảng nhớ bạn đã dùng!
</div>
`
    }
  }
};

const SC14 = {
  '14.1': {
    scratch: {
      title: "Bài 14.1 — QHD trong Scratch: bảng nhớ thành vòng lặp",
      objectives: ["Hiểu QHD = bảng f[] tính từ đáy lên","fib bottom-up bằng danh sách","Ba câu hỏi thiết kế trạng thái"],
      content: `
<h1>QHD trong Scratch</h1>

<h2>1. Đệ quy có nhớ → vòng lặp từ đáy lên</h2>
${codeAuto('scratch', `// fib bottom-up: danh sách f[], tính f(0), f(1) rồi đi lên:
xóa tất cả khỏi [f]
cộng vào [f] (0)          // f[0] = 0
cộng vào [f] (1)          // f[1] = 1
đặt [i] thành (2)
lặp lại ((n) - (1)) lần
  đặt [fi] thành ((mục (i) của [f]) + (mục ((i) - (1)) của [f]))
  cộng vào [f] (fi)
  thay đổi [i] bằng (1)
end
nói (mục ((độ dài của [f])) của [f])`)}

<div class="callout bad">
<b>Bẫy chỉ số danh sách từ 1</b>
f[0], f[1] trong sách là chỉ số từ 0 — Scratch mục (1) = f[0]! Luôn dịch: <code>f[k] → mục (k+1)</code>. Cộng vào theo thứ tự nên chỉ số cuối luôn khớp "chỉ số logic + 1".
</div>

<h2>2. Ba câu hỏi thiết kế QHD</h2>
${codeAuto('scratch', `// 1. TRẠNG THÁI: f[i] nghĩa là gì? (số cách tới bậc i? ...)
// 2. CÔNG THỨC: f[i] = f[i-1] + f[i-2]
// 3. ĐÁY: f[0] = 1, f[1] = 1
// Trả lời được 3 câu → code chỉ là vòng lặp cộng vào danh sách`)}

<div class="callout good">
<b>Ghi nhớ</b>
QHD Scratch = danh sách f[] + vòng lặp từ đáy lên. Chỉ số logic +1 khi đánh mục — quy ước này giữ nhất quán cả bài!
</div>
`
    }
  },
  '14.2': {
    scratch: {
      title: "Bài 14.2 — Bài bậc thang trong Scratch (số cách đi)",
      objectives: ["Bảng f[i] số cách lên bậc i","Đáy f[0] = 1","In kết quả mod khi số cách lớn"],
      content: `
<h1>Bài bậc thang (Scratch)</h1>

<h2>1. Đề &amp; công thức</h2>
${codeAuto('scratch', `// Cầu thang n bậc, bước 1 hoặc 2 bậc — bao nhiêu cách?
// f[i] = f[i-1] + f[i-2], đáy f[0] = 1
xóa tất cả khỏi [f]
cộng vào [f] (1)           // f(0) = 1 — 1 cách đứng nguyên
cộng vào [f] (1)           // f(1) = 1
đặt [i] thành (2)
lặp lại ((n) - (1)) lần
  cộng vào [f] ((mục (i) của [f]) + (mục ((i) - (1)) của [f]))
  thay đổi [i] bằng (1)
end
nói (mục ((n) + (1)) của [f])` )}

<h2>2. Vì sao đáy f[0] = 1?</h2>
${codeAuto('scratch', `// Đứng ở bậc 0 (chưa đi): ĐÚNG 1 cách — "không đi".
// Nhầm f(0) = 0 là cả bảng lệch một nhịp — sai toàn bài.`)}

<h2>3. Số cách lớn — đề yêu cầu mod</h2>
${codeAuto('scratch', `// "in số cách chia dư 10^9+7":
cộng vào [f] (((mục (i) của [f]) + (mục ((i) - (1)) của [f])) mod (1000000007)))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Bài bậc thang = "hello world" QHD mọi ngôn ngữ. Trong Scratch thêm chi tiết chỉ số +1 của danh sách — viết 2 dòng đầu f(0), f(1) thủ công là chuẩn.
</div>
`
    }
  },
  '14.3': {
    scratch: {
      title: "Bài 14.3 — LIS trong Scratch (dãy con tăng dài nhất)",
      objectives: ["Bảng f[i] = LIS kết thúc tại i","Vòng lặp i-j hai tầng","Giới hạn n của Scratch với O(n²)"],
      content: `
<h1>LIS trong Scratch</h1>

<h2>1. Trạng thái &amp; vòng lặp hai tầng</h2>
${codeAuto('scratch', `// f[i] = độ dài LIS KẾT THÚC tại a[i] (chỉ số Scratch từ 1!)
xóa tất cả khỏi [f]
đặt [i] thành (1)
lặp lại (độ dài của [a]) lần
  cộng vào [f] (1)                    // f[i] = 1 — mỗi phần tử tự là dãy
  thay đổi [i] bằng (1)
end
đặt [i] thành (2)
lặp cho đến khi <(i) > (độ dài của [a])>
  đặt [j] thành (1)
  lặp cho đến khi <(j) >= (i)>
    nếu <<(mục (j) của [a]) < (mục (i) của [a])> và <(mục (j) của [f]) >= (mục (i) của [f])>> thì
      thay thế mục (i) của [f] bằng ((mục (j) của [f]) + (1))
    end
    thay đổi [j] bằng (1)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>2. Đáp án = max của bảng f</h2>
${codeAuto('scratch', `đặt [best] thành (mục (1) của [f])
đặt [i] thành (2)
lặp lại ((độ dài của [f]) - (1)) lần
  nếu <(mục (i) của [f]) > (best)> thì
    đặt [best] thành (mục (i) của [f])
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: hai tầng vòng lặp + Scratch chậm</b>
O(n²) với n = 1000 là 10⁶ phép — biên của Scratch. Đề n lớn hơn phải đổi giải pháp hoặc bớt phép trong vòng trong (kết hợp điều kiện vào lặp cho đến khi để thoát sớm).
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Khung i-j của LIS tái dùng cho mọi QHD dãy. So sánh <code>&gt;=</code> trong điều kiện cập nhật giúp chỉ cần 1 khối nếu (thay vì 2) — chi tiết tiết kiệm khối.
</div>
`
    }
  },
  '14.4': {
    scratch: {
      title: "Bài 14.4 — Kadane trong Scratch (tổng đoạn lớn nhất)",
      objectives: ["Công thức f = max(x, f + x) bằng khối Scratch","QHD một biến","Chú ý mảng toàn số âm"],
      content: `
<h1>Kadane (Scratch)</h1>

<h2>1. QHD một biến — hai biến Scratch</h2>
${codeAuto('scratch', `// f = tổng đoạn lớn nhất kết thúc tại vị trí hiện tại
đặt [f] thành (mục (1) của [a])
đặt [best] thành (mục (1) của [a])
đặt [i] thành (2)
lặp lại ((độ dài của [a]) - (1)) lần
  đặt [x] thành (mục (i) của [a])
  // f = max(x, f + x):
  nếu <((f) + (x)) > (x)> thì
    đặt [f] thành ((f) + (x))
  không thì
    đặt [f] thành (x)
  end
  nếu <(f) > (best)> thì
    đặt [best] thành (f)
  end
  thay đổi [i] bằng (1)
end
nói (best)`)}

<h2>2. Vì sao khởi tạo phần tử đầu?</h2>
${codeAuto('scratch', `// Mảng toàn số âm {-3, -1, -5}: đáp án -1 (không phải 0!)
// Khởi tạo f và best bằng mục (1) — quy tắc mọi ngôn ngữ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Kadane Scratch 5 dòng vòng lặp — bài QHD nhẹ nhất. "Nối hoặc tách" viết bằng một khối nếu/đủng đâu.
</div>
`
    }
  },
  '14.5': {
    scratch: {
      title: "Bài 14.5 — Balo 0/1 trong Scratch (duyệt ngược!)",
      objectives: ["Bảng f[w] một chiều duyệt NGƯỢC","Khối hoán đổi... không cần — chỉ đổi hướng vòng","Cảnh báo tổng phép Scratch"],
      content: `
<h1>Balo 0/1 (Scratch)</h1>

<h2>1. Bảng f[] sức chứa W — duyệt NGƯỢC</h2>
${codeAuto('scratch', `// f[w] = giá trị lớn nhất với sức chứa w
xóa tất cả khỏi [f]
đặt [w] thành (0)
lặp lại ((W) + (1)) lần
  cộng vào [f] (0)
  thay đổi [w] bằng (1)
end

đặt [i] thành (1)
lặp lại (n) lần
  đặt [w] thành (W)
  lặp cho đến khi <(w) < (mục (i) của [wt])>
    // f[w] = max(f[w], f[w - wt[i]] + v[i])
    đặt [dc] thành ((w) - (mục (i) của [wt]))
    nếu <((mục (dc) của [f]) + (mục (i) của [v])) > (mục (w) của [f])> thì
      thay thế mục (w) của [f] bằng ((mục (dc) của [f]) + (mục (i) của [v]))
    end
    thay đổi [w] bằng (-1)          // DUYỆT NGƯỢC — nhắc! Balo 0/1
  end
  thay đổi [i] bằng (1)
end
nói (mục ((W) + (1)) của [f])`)}

<div class="callout bad">
<b>Bẫy: hướng duyệt quyết loại bài</b>
NGƯỢC (thay đổi bằng -1) = mỗi món dùng 1 lần (0/1). TĂNG = món dùng vô hạn. Dịch từ C++ sang Scratch giữ nguyên hướng — sai hướng là sai bài, không báo lỗi.
</div>

<h2>2. Giới hạn Scratch</h2>
${codeAuto('scratch', `// tổng phép n × W: n = 100, W = 1000 → 10^5 — ổn
// n = 100, W = 10^5 → 10^7 — giật (quá giới hạn Scratch)
// Đề Scratch thường W ≤ 10^4`)}

<div class="callout good">
<b>Ghi nhớ</b>
Balo Scratch = danh sách f[W+1] + vòng hai tầng duyệt ngược. Chi tiết chỉ số: f index từ 1 nên mục (W+1) là đáp án cuối.
</div>
`
    }
  },
  '14.6': {
    scratch: {
      title: "Bài 14.6 — LCS trong Scratch (bảng phẳng 2 chỉ số)",
      objectives: ["Bảng LCS hai chỉ số lưu phẳng","Công thức (i-1)*(n2+1)+j","Truy vết — hoặc bỏ qua khi đề chỉ cần độ dài"],
      content: `
<h1>LCS trong Scratch</h1>

<h2>1. Bảng f[(i)(j)] — lưu phẳng công thức quen thuộc</h2>
${codeAuto('scratch', `// f[i][j] = LCS của s1[1..i] và s2[1..j]
// chỉ số phẳng = (i - 1) * (n2 + 1) + j
xóa tất cả khỏi [f]
đặt [tong] thành ((n1) * ((n2) + (1)))
đặt [k] thành (0)
lặp lại (tong) lần
  cộng vào [f] (0)
  thay đổi [k] bằng (1)
end
đặt [i] thành (1)
lặp cho đến khi <(i) > (n1)>
  đặt [j] thành (1)
  lặp cho đến khi <(j) > (n2)>
    đặt [idx] thành (((i) - (1)) * ((n2) + (1)) + (j))
    đặt [cheo] thành (((i) - (2)) * ((n2) + (1)) + (j) - (1))
    đặt [tren] thành (((i) - (2)) * ((n2) + (1)) + (j))
    đặt [trai] thành (((i) - (1)) * ((n2) + (1)) + (j) - (1))
    nếu <(chữ cái (i) của (s1)) = (chữ cái (j) của (s2))> thì
      thay thế mục (idx) của [f] bằng ((mục (cheo) của [f]) + (1))
    không thì
      nếu <(mục (tren) của [f]) >= (mục (trai) của [f])> thì
        thay thế mục (idx) của [f] bằng (mục (tren) của [f])
      không thì
        thay thế mục (idx) của [f] bằng (mục (trai) của [f])
      end
    end
    thay đổi [j] bằng (1)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>2. Giới hạn &amp; khuyên thi</h2>
${codeAuto('scratch', `// n1, n2 ≤ 100: bảng 10^4 phần tử — ổn
// n1, n2 ≤ 1000: 10^6 phần tử + vòng 10^6 phép — NGƯỡng của Scratch
// Đề chỉ cần ĐỘ DÀI LCS → không cần truy vết, bảng 2 chỉ số là đủ`)}

<div class="callout good">
<b>Chúc mừng!</b>
LIS, Kadane, Balo, LCS — bốn xương sống QHD đã có bản Scratch. Chương 15: <strong>QHD nâng cao</strong> — tối ưu bộ nhớ, edit distance, Floyd.
</div>
`
    }
  }
};

const SC15 = {
  '15.1': {
    scratch: {
      title: "Bài 15.1 — Tối ưu bộ nhớ bảng QHD trong Scratch",
      objectives: ["Bảng 2D phẳng tốn bao nhiêu","Rolling — chỉ giữ hàng hiện tại","Quy tắc cắt bộ nhớ Scratch"],
      content: `
<h1>Tối ưu bộ nhớ QHD (Scratch)</h1>

<h2>1. Bảng 2D phẳng — kích thước thật</h2>
${codeAuto('scratch', `// LCS 1000×1000 = 10^6 phần tử danh sách
// Scratch tạo 10^6 phần tử bằng vòng lặp: vài giây, dự án giật
// Quy tắc Scratch: bảng ≤ 10^5-10^6 phần tử`)}

<h2>2. Rolling — chỉ giữ hàng hiện tại</h2>
${codeAuto('scratch', `// Balo/LIS nhiều bài chỉ cần HÀNG TRƯỚC → danh sách 1D (bài 14.5 là ví dụ)
// Khi công thức cần cả hàng trước nguyên vẹn: 2 danh sách
xóa tất cả khỏi [hangTruoc]
xóa tất cả khỏi [hangHienTai]
// mỗi vòng i: tính hangHienTai từ hangTruoc rồi HOÁN TÊN vai trò
// (đặt lại 2 danh sách hoặc swap nội dung qua biến tạm)`)}

<h2>3. Khi nào giữ cả bảng?</h2>
${codeAuto('scratch', `// Cần TRUY VẾT (in phương án chọn) → giữ bảng đủ kích thước nếu ≤ 10^5
// Chỉ cần KẾT QUẢ số → luôn cắt 1D nếu công thức cho phép`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch tốn thời gian tạo bảng (vòng lặp cộng vào) — cắt bộ nhớ vừa tránh giật vừa nhanh hơn. Câu hỏi đầu khi code QHD Scratch: "chỉ cần hàng trước không?"
</div>
`
    }
  },
  '15.2': {
    scratch: {
      title: "Bài 15.2 — Balo biến thể trong Scratch: vô hạn & đếm cách",
      objectives: ["Balo vô hạn — duyệt TĂNG","Đếm số cách đạt đúng W","Hướng duyệt quyết nghĩa bài"],
      content: `
<h1>Balo biến thể (Scratch)</h1>

<h2>1. Đổi tiền ít tờ — duyệt TĂNG (món vô hạn)</h2>
${codeAuto('scratch', `// f[w] = ít tờ nhất đạt đúng w; INF = 10^9
đặt [w] thành (1)
lặp lại (W) lần
  cộng vào [f] (1000000000)
  thay đổi [w] bằng (1)
end
thay thế mục (1) của [f] bằng (0)     // f[0] = 0

lặp lại (sốMenhGia) lần
  đặt [w] thành (mục (mi) của [menh])
  lặp cho đến khi <(w) > (W)>
    đặt [dc] thành ((w) - (mục (mi) của [menh]))
    nếu <((mục (dc) của [f]) + (1)) < (mục (w) của [f])> thì
      thay thế mục (w) của [f] bằng ((mục (dc) của [f]) + (1))
    end
    thay đổi [w] bằng (1)              // TĂNG — vô hạn!
  end
  thay đổi [mi] bằng (1)
end`)}

<h2>2. Đếm số cách đạt W</h2>
${codeAuto('scratch', `// thay max bằng +=, đáy f[0] = 1:
thay thế mục (1) của [f] bằng (1)
... thay đổi [f-w] bằng ((mục (w) của [f]) + (mục (dc) của [f])) ...`)}

<div class="callout bad">
<b>Bẫy: hướng duyệt như mọi ngôn ngữ</b>
NGƯỢC = 0/1, TĂNG = vô hạn — quy tắc quốc tế, Scratch không ngoại lệ. Nhầm hướng là sai bài ngầm.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Đề "đếm cách": thay max bằng cộng, đáy f[0] = 1. Đề "ít tờ": min + INF khởi tạo. Cùng khung vòng lặp duyệt tăng của Scratch.
</div>
`
    }
  },
  '15.3': {
    scratch: {
      title: "Bài 15.3 — Edit distance trong Scratch (khoảng cách chỉnh sửa)",
      objectives: ["Ba thao tác thêm/xóa/đổi","Bảng phẳng (i-1)*(n2+1)+j","Hàng/cột biên trước"],
      content: `
<h1>Edit distance (Scratch)</h1>

<h2>1. Đáy biên — hai hàng/cột đầu</h2>
${codeAuto('scratch', `// f[i][0] = i (xóa hết i ký tự), f[0][j] = j (thêm hết)
// bản phẳng: điền hàng 0 và cột 0 trước:
đặt [j] thành (0)
lặp lại ((n2) + (1)) lần
  cộng vào [f] (j)
  thay đổi [j] bằng (1)
end
// rồi mỗi hàng: ô đầu = i, các ô sau tính công thức`)}

<h2>2. Công thức 3 nhánh</h2>
${codeAuto('scratch', `// ký tự bằng: f[i][j] = f[i-1][j-1]
// khác: 1 + min(f[i-1][j-1], f[i-1][j], f[i][j-1])
// min 3 giá trị trong Scratch: hai khối nếu lồng (mẫu đặt rồi sửa):
đặt [mn] thành (mục (tren) của [f])
nếu <(mục (trai) của [f]) < (mn)> thì
  đặt [mn] thành (mục (trai) của [f])
end
nếu <(mục (cheo) của [f]) < (mn)> thì
  đặt [mn] thành (mục (cheo) của [f])
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Edit distance = LCS nâng cấp: cùng bảng, công thức min 3 nhánh + đáy biên. Kích thước n1×n2 ≤ 10^5 là trần Scratch.
</div>
`
    }
  },
  '15.4': {
    scratch: {
      title: "Bài 15.4 — Interval DP trong Scratch: đoạn l-r",
      objectives: ["Trạng thái đoạn (l, r) phẳng","Duyệt theo ĐỘ DÀNG đoạn","Giới hạn n³ của Scratch"],
      content: `
<h1>Interval DP (Scratch)</h1>

<h2>1. Bảng đoạn lưu phẳng</h2>
${codeAuto('scratch', `// f[l][r] = giá trị tối ưu đoạn l..r
// chỉ số phẳng = (l - 1) * n + r
// DUYỆT THEO ĐỘ DÀI: ln = 2, 3, ..., n
đặt [ln] thành (2)
lặp cho đến khi <(ln) > (n)>
  đặt [l] thành (1)
  lặp cho đến khi <((l) + (ln) - (1)) > (n)>
    đặt [r] thành ((l) + (ln) - (1))
    // thử mọi điểm chia k từ l đến r-1:
    ...
    thay đổi [l] bằng (1)
  end
  thay đổi [ln] bằng (1)
end`)}

<h2>2. Vì sao duyệt theo độ dài?</h2>
${codeAuto('scratch', `// f[l][r] cần đoạn NGẮN HƠN đã tính —
// duyệt theo độ dài là thứ tự đúng duy nhất (giống mọi ngôn ngữ)`)}

<h2>3. Giới hạn</h2>
${codeAuto('scratch', `// O(n³): Scratch n ≤ 100-150
// n lớn hơn: tìm cách khác hoặc đề đó không cho Scratch`)}

<div class="callout good">
<b>Ghi nhớ</b>
Interval DP Scratch hiếm gặp trong đề (n³ chậm) nhưng phải hiểu mô hình đoạn l-r — bài ma trận nhân, chuỗi số liên quan đều từ đây.
</div>
`
    }
  },
  '15.5': {
    scratch: {
      title: "Bài 15.5 — Floyd-Warshall trong Scratch (đường đi mọi cặp)",
      objectives: ["Ba vòng lặp k-i-j","Ma trận kề lưu phẳng","Giới hạn n ≤ 50-60 của Scratch"],
      content: `
<h1>Floyd-Warshall (Scratch)</h1>

<h2>1. Khởi tạo ma trận d</h2>
${codeAuto('scratch', `// d[i][j] phẳng = (i-1)*n + j; INF = 10^9
xóa tất cả khỏi [d]
đặt [k] thành (0)
lặp lại ((n) * (n)) lần
  cộng vào [d] (1000000000)
  thay đổi [k] bằng (1)
end
đặt [i] thành (1)
lặp lại (n) lần
  thay thế mục (((i) - (1)) * (n) + (i)) của [d] bằng (0)
  thay đổi [i] bằng (1)
end
// đọc m cạnh u-v-w: thay thế mục ((u-1)*n + v) = w`)}

<h2>2. Ba vòng lặp — k NGOÀI CÙNG</h2>
${codeAuto('scratch', `đặt [k] thành (1)
lặp cho đến khi <(k) > (n)>
  đặt [i] thành (1)
  lặp cho đến khi <(i) > (n)>
    đặt [j] thành (1)
    lặp cho đến khi <(j) > (n)>
      đặt [du] thành (mục (((i) - (1)) * (n) + (k)) của [d])
      đặt [dv] thành (mục (((k) - (1)) * (n) + (j)) của [d])
      đặt [cu] thành (mục (((i) - (1)) * (n) + (j)) của [d])
      nếu <((du) + (dv)) < (cu)> thì
        thay thế mục (((i) - (1)) * (n) + (j)) của [d] bằng ((du) + (dv))
      end
      thay đổi [j] bằng (1)
    end
    thay đổi [i] bằng (1)
  end
  thay đổi [k] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: O(n³) của Scratch</b>
n = 60 → 216.000 phép: ổn. n = 100 → 10⁶: giật. Đề Floyd Scratch n ≤ 50-60. n lớn hơn → Dijkstra từng nguồn hoặc đề đó không dành cho Scratch.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Floyd Scratch = ba vòng + chỉ số phẳng (i-1)*n+j — trăm phần trăm mô hình C++ "dịch khối". Tính tổng phép TRƯỚC khi viết!
</div>
`
    }
  },
  '15.6': {
    scratch: {
      title: "Bài 15.6 — Chiến lược thi QHD Scratch",
      objectives: ["Quy trình 4 bước cho Scratch","Bảng nhóm QHD đã học","Checklist trước khi nộp"],
      content: `
<h1>Chiến lược QHD (Scratch)</h1>

<h2>1. Quy trình 4 bước — thêm bước giới hạn</h2>
${codeAuto('scratch', `// 1. TRẠNG THÁI f[...] nghĩa là gì?
// 2. CÔNG THỨC chuyển
// 3. ĐÁY
// 4. THỨ TỰ TÍNH
// 5. (Scratch) TỔNG PHÉP ≤ 10^6? Nếu không → đổi giải pháp!`)}

<h2>2. Nhóm QHD đã học</h2>
${codeAuto('scratch', `// Dãy: bậc thang, LIS, Kadane — danh sách f[] 1 chiều
// Túi: balo 0/1 (duyệt ngược), vô hạn (duyệt tăng), đếm cách
// Hai xâu: LCS, edit distance — bảng phẳng (i-1)*(n2+1)+j
// Đoạn: interval DP | Đồ thị: Floyd — giới hạn n siết`)}

<h2>3. Checklist Scratch</h2>
${codeAuto('scratch', `// 1. Chỉ số danh sách +1 so với sách — nhất quán?
// 2. Hướng duyệt đúng loại bài?
// 3. Đáy đặt đủ? (f(0), hàng/cột biên)
// 4. Bảng khởi tạo đủ kích thước trước khi thay thế mục?
// 5. Chạy ví dụ nhỏ trong đề — khớp từng số?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Hai chương QHD xong — điểm cao nhất vòng 2. Chương 16: <strong>đồ thị</strong> — biểu diễn, DFS/BFS, Dijkstra, DSU bằng danh sách Scratch.
</div>
`
    }
  }
};

const SC16 = {
  '16.1': {
    scratch: {
      title: "Bài 16.1 — Biểu diễn đồ thị trong Scratch (danh sách phẳng)",
      objectives: ["Ma trận kề phẳng và danh sách cạnh","Lưu bằng hai danh sách song song","Chọn biểu diễn theo n, m"],
      content: `
<h1>Biểu diễn đồ thị (Scratch)</h1>

<h2>1. Ma trận kề — danh sách phẳng n²</h2>
${codeAuto('scratch', `// c[i][j] = 1 nếu có cạnh i-j; phẳng = (i-1)*n + j
xóa tất cả khỏi [c]
lặp lại ((n) * (n)) lần
  cộng vào [c] (0)
end
// đọc cạnh u-v:
thay thế mục (((u) - (1)) * (n) + (v)) của [c] bằng (1)
thay thế mục (((v) - (1)) * (n) + (u)) của [c] bằng (1)    // vô hướng`)}

<h2>2. Danh sách cạnh — 2-3 danh sách song song</h2>
${codeAuto('scratch', `// mỗi cạnh: cDau[i], cCuoi[i], cTrong[i]
// TÌM các đỉnh kề u = duyệt toàn bộ cạnh (O(m)):
đặt [i] thành (1)
lặp lại (m) lần
  nếu <(mục (i) của [cDau]) = (u)> thì
    nói (mục (i) của [cCuoi]) trong (0.5) giây
  end
  nếu <(mục (i) của [cCuoi]) = (u)> thì
    nói (mục (i) của [cDau]) trong (0.5) giây
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Bẫy: vô hướng quên chiều ngược</b>
Ma trận kề phải điền <strong>cả hai ô</strong> (u,v) và (v,u); danh sách cạnh phải lưu cạnh "hai lần" hoặc duyệt cả hai phía. Quên là DFS/BFS bỏ nửa đồ thị.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
n ≤ 100: ma trận kề phẳng (truy cập O(1) công thức (i-1)*n+j). n lớn: danh sách cạnh + duyệt tuyến tính. Scratch không có vector của vector — luôn là "phẳng + công thức".
</div>
`
    }
  },
  '16.2': {
    scratch: {
      title: "Bài 16.2 — DFS trong Scratch (đệ quy broadcast hoặc stack)",
      objectives: ["DFS bằng mảng daTham + danh sách cạnh","Đếm thành phần liên thông","Chọn cách broadcast hay stack thủ công"],
      content: `
<h1>DFS (Scratch)</h1>

<h2>1. Đếm thành phần liên thông — cách "lan truyền"</h2>
${codeAuto('scratch', `// Mô phỏng DFS cho bài đếm nhóm:
// với mỗi đỉnh chưa thăm: tăng đếm, rồi đánh dấu MỌI đỉnh nối tới được
đặt [soTP] thành (0)
đặt [v] thành (1)
lặp lại (n) lần
  nếu <(mục (v) của [daTham]) = (0)> thì
    thay đổi [soTP] bằng (1)
    lan (v)                        // khối lan: đánh dấu u + đệ quy qua broadcast
  end
  thay đổi [v] bằng (1)
end`)}

<h2>2. Khối lan (DFS) — broadcast + chờ</h2>
${codeAuto('scratch', `định nghĩa lan (u)
thay thế mục (u) của [daTham] bằng (1)
// duyệt mọi đỉnh kề chưa thăm rồi "gọi tiếp":
// mỗi đỉnh kề w: lan (w) — thông qua broadcast + chờ (đệ quy bài 7.5)
// hoặc dùng danh sách stack thủ công (bài 10.3)`)}

<h2>3. DFS bằng stack thủ công — khuyên dùng</h2>
${codeAuto('scratch', `cộng vào [st] (start)
lặp cho đến khi <(độ dài của [st]) = (0)>
  đặt [u] thành (mục (độ dài của [st]) của [st])
  xóa mục (độ dài của [st]) của [st]
  nếu <(mục (u) của [daTham]) = (0)> thì
    thay thế mục (u) của [daTham] bằng (1)
    // đẩy mọi đỉnh kề chưa thăm vào st
  end
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
DFS Scratch: stack thủ công (bài 10.3) an toàn hơn broadcast đệ quy. Mảng daTham khởi tạo 0 trước mọi thao tác.
</div>
`
    }
  },
  '16.3': {
    scratch: {
      title: "Bài 16.3 — BFS trong Scratch: hàng đợi + khoảng cách",
      objectives: ["BFS bằng queue danh sách","Mảng d[] khoảng cách","Đường đi ngắn nhất không trọng số"],
      content: `
<h1>BFS (Scratch)</h1>

<h2>1. Khởi tạo &amp; đẩy nguồn</h2>
${codeAuto('scratch', `// d[v] = -1 chưa thăm; d[start] = 0
xóa tất cả khỏi [d]
lặp lại (n) lần
  cộng vào [d] (-1)
end
thay thế mục (start) của [d] bằng (0)
xóa tất cả khỏi [q]
cộng vào [q] (start)`)}

<h2>2. Vòng lặp BFS</h2>
${codeAuto('scratch', `lặp cho đến khi <(độ dài của [q]) = (0)>
  đặt [u] thành (mục (1) của [q])
  xóa mục (1) của [q]
  // duyệt các đỉnh kề v của u (duyệt danh sách cạnh hoặc hàng ma trận):
  nếu <(mục (v) của [d]) = (-1)> thì
    thay thế mục (v) của [d] bằng ((mục (u) của [d]) + (1))
    cộng vào [q] (v)
  end
end`)}

<h2>3. Ứng dụng</h2>
${codeAuto('scratch', `// d[v] = số bước ngắn nhất từ start (đồ thị không trọng số)
// ma trận lưới: ô (x,y) → đỉnh (x-1)*soCot + y — công thức phẳng quen thuộc
// 4 hướng kề: (x±1, y), (x, y±1) — thêm điều kiện biên`)}

<div class="callout good">
<b>Ghi nhớ</b>
BFS Scratch = queue (mục (1) + xóa đầu) + mảng d[]. Đường ngắn <strong>không trọng số</strong> luôn là BFS. Lưới ma trận mô phỏng thành đồ thị bằng công thức chỉ số — kỹ năng điểm cao.
</div>
`
    }
  },
  '16.4': {
    scratch: {
      title: "Bài 16.4 — Dijkstra trong Scratch (tìm min tuyến tính)",
      objectives: ["Dijkstra đơn giản hóa cho Scratch","Chọn đỉnh gần nhất bằng duyệt min","Cảnh báo cạnh âm"],
      content: `
<h1>Dijkstra (Scratch)</h1>

<h2>1. Ý tưởng — chọn đỉnh gần nhất, cố định d</h2>
${codeAuto('scratch', `// d[] khởi tạo INF (10^9), d[start] = 0
// lặp n lần: tìm đỉnh u CHƯA cố định có d nhỏ nhất → cố định u
// → nới lỏng mọi cạnh u→v:
nếu <((du) + (trongSo)) < (mục (v) của [d])> thì
  thay thế mục (v) của [d] bằng ((du) + (trongSo))
end`)}

<h2>2. Khối tìm u — như layMax nhưng tìm min</h2>
${codeAuto('scratch', `định nghĩa timU
đặt [uBest] thành (0)
đặt [minD] thành (1000000000)
đặt [i] thành (1)
lặp lại (n) lần
  nếu <<(mục (i) của [daCoDinh]) = (0)> và <(mục (i) của [d]) < (minD)>> thì
    đặt [minD] thành (mục (i) của [d])
    đặt [uBest] thành (i)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>3. Giới hạn &amp; cảnh báo</h2>
${codeAuto('scratch', `// Dijkstra Scratch O(n²) — n ≤ 300-500 ổn
// Cạnh âm: Dijkstra SAI (mọi ngôn ngữ) — dùng Floyd n nhỏ hoặc đổi bài`)}

<div class="callout good">
<b>Ghi nhớ</b>
Không có priority_queue — Scratch duyệt min tuyến tính mỗi vòng: chính là "Dijkstra cho đỉnh lớn". Tổng phép n² + m — tính trước như mọi bài.
</div>
`
    }
  },
  '16.5': {
    scratch: {
      title: "Bài 16.5 — DSU & Kruskal trong Scratch: cây khung nhỏ nhất",
      objectives: ["DSU cha[] với find + nén đường","Kruskal: sắp cạnh + gộp nhóm","Nhận diện bài DSU"],
      content: `
<h1>DSU &amp; Kruskal (Scratch)</h1>

<h2>1. DSU — danh sách cha</h2>
${codeAuto('scratch', `// cha[v] = đại diện nhóm; khởi tạo cha[v] = v
đặt [i] thành (1)
lặp lại (n) lần
  cộng vào [cha] (i)
  thay đổi [i] bằng (1)
end

định nghĩa find (x)              // trả qua biến chaX
lặp cho đến khi <(mục (chaX) của [cha]) = (chaX)>
  đặt [chaX] thành (mục (chaX) của [cha])
end`)}

<h2>2. Union — gộp hai nhóm</h2>
${codeAuto('scratch', `định nghĩa unionSet (a) (b)
find (a)
đặt [ra] thành (chaX)
find (b)
đặt [rb] thành (chaX)
nếu <không phải <(ra) = (rb)>> thì
  thay thế mục (rb) của [cha] bằng (ra)
end`)}

<h2>3. Kruskal — sort cạnh tăng, gộp không tạo chu trình</h2>
${codeAuto('scratch', `// sắp cạnh theo trọng số tăng (template 12.1 trên 3 danh sách song song)
// duyệt cạnh: nếu find(u) ≠ find(v) → chọn cạnh, union(u, v), cộng tổng
// tổng trọng số = cây khung nhỏ nhất!`)}

<div class="callout good">
<b>Ghi nhớ</b>
DSU Scratch = danh sách cha + find vòng lặp (nén đường là tối ưu thêm). Kruskal = sort + DSU — nhận dạng đề: "nối hết với tổng nhỏ nhất", "gộp nhóm", "có chu trình?".
</div>
`
    }
  },
  '16.6': {
    scratch: {
      title: "Bài 16.6 — Chiến lược thi đồ thị Scratch",
      objectives: ["Bảng chọn thuật toán cho Scratch","Mô hình hóa lưới thành đồ thị","Checklist nộp"],
      content: `
<h1>Chiến lược đồ thị (Scratch)</h1>

<h2>1. Chọn thuật toán</h2>
<table>
<tr><th>Đề hỏi</th><th>Scratch dùng</th><th>Giới hạn</th></tr>
<tr><td>Số nhóm/liên thông</td><td>DFS stack / lan truyền</td><td>n+m ≤ 10⁴</td></tr>
<tr><td>Đường ngắn không trọng số</td><td>BFS queue</td><td>n+m ≤ 10⁴</td></tr>
<tr><td>Đường ngắn trọng số dương</td><td>Dijkstra O(n²)</td><td>n ≤ 300</td></tr>
<tr><td>Mọi cặp</td><td>Floyd O(n³)</td><td>n ≤ 60</td></tr>
<tr><td>Cây khung nhỏ nhất</td><td>Kruskal sort + DSU</td><td>m ≤ 10³</td></tr>
</table>

<h2>2. Lưới thành đồ thị — kỹ năng điểm cao</h2>
${codeAuto('scratch', `// Bài mê cung/lưới Scratch: ô (x,y) = đỉnh (x-1)*soCot + y
// 4 hướng kề = 4 ô xung quanh — kiểm biên trước khi nối
// d[] khoảng cách, q hàng đợi — lại BFS!`)}

<h2>3. Checklist</h2>
${codeAuto('scratch', `// 1. Vô hướng: 2 chiều đã điền?
// 2. daTham/d[] reset trước vòng mới?
// 3. Kiểm rỗng queue/stack trước khi lấy mục (1)?
// 4. Tổng phép ≤ 10^6?
// 5. Chạy đề mẫu — số khớp?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đồ thị — thủ đô vòng 2, bản Scratch đầy đủ: biểu diễn, DFS/BFS, Dijkstra, Kruskal. Chương 17 (cuối): <strong>hình học &amp; số học</strong> — sân khấu Scratch chính là mặt phẳng tọa độ!
</div>
`
    }
  }
};

const SC17 = {
  '17.1': {
    scratch: {
      title: "Bài 17.1 — Toạ độ trong Scratch: sân khấu là mặt phẳng!",
      objectives: ["Sân khấu Scratch là mặt phẳng x/y","Khoảng cách Euclid bằng sqrt","Tích có hướng (cross) bằng khối nhân"],
      content: `
<h1>Toạ độ — sân khấu chính là mặt phẳng</h1>

<h2>1. Ưu thế riêng của Scratch</h2>
${codeAuto('scratch', `// Sprite đứng tại (x, y) của sân khấu — hình học trực quan nhất!
// Khoảng cách giữa 2 điểm:
đặt [dx] thành ((x2) - (x1))
đặt [dy] thành ((y2) - (y1))
đặt [d] thành ((sqrt của (((dx) * (dx)) + ((dy) * (dy)))))
// khoảng cách Manhattan: (abs của (dx)) + (abs của (dy))`)}

<h2>2. Tích có hướng — công cụ hình học số 1</h2>
${codeAuto('scratch', `// cross(O, A, B) = (A.x-O.x)*(B.y-O.y) - (A.y-O.y)*(B.x-O.x)
đặt [cross] thành (((ax) - (ox)) * ((by) - (oy)) - ((ay) - (oy)) * ((bx) - (ox)))
// > 0: B bên trái tia O→A | < 0: bên phải | = 0: thẳng hàng`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cross là "cảm giác xoay" — giống hệt C++/Python/Java đã học. Scratch số thực tự nhiên (không phải long long) — chú ý so sánh bằng với số thực phải dùng sai số: <code>&lt;(abs của (cross)) &lt; (0.0001)&gt;</code> thay vì = 0 khi toạ độ thập phân.
</div>
`
    }
  },
  '17.2': {
    scratch: {
      title: "Bài 17.2 — Diện tích đa giác (shoelace) trong Scratch",
      objectives: ["Shoelace qua vòng lặp i đến n","Toán tử mod để quay vòng đỉnh","Tích hợp danh sách x[], y[]"],
      content: `
<h1>Diện tích đa giác (Scratch)</h1>

<h2>1. Shoelace bằng vòng lặp</h2>
${codeAuto('scratch', `// x[], y[] song song — n đỉnh theo thứ tự viền quanh
đặt [s] thành (0)
đặt [i] thành (1)
lặp lại (n) lần
  đặt [j] thành (((i) mod (n)) + (1))     // đỉnh sau, quay vòng 1..n
  thay đổi [s] bằng (((mục (i) của [x]) * (mục (j) của [y])) - ((mục (j) của [x]) * (mục (i) của [y])))
  thay đổi [i] bằng (1)
end
đặt [dienTich] thành ((abs của (s)) / (2))`)}

<h2>2. Tam giác = trường hợp đặc biệt</h2>
${codeAuto('scratch', `// diện tích ABC = |cross(A, B, C)| / 2 — dùng cross bài 17.1`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mẹo duyệt vòng: <code>j = (i mod n) + 1</code> — đỉnh sau của i. Shoelace Scratch chỉ ~8 khối. Diện tích trả số thực — đề thường yêu cầu làm tròn: <code>(round của ((dienTich) * (100))) / (100)</code> cho 2 chữ số thập phân.
</div>
`
    }
  },
  '17.3': {
    scratch: {
      title: "Bài 17.3 — Giao đoạn thẳng & vị trí trong Scratch",
      objectives: ["Kiểm hai đoạn giao nhau bằng cross","Điểm trong đa giác lồi","Kiểm dấu cross với sai số"],
      content: `
<h1>Giao đoạn &amp; vị trí (Scratch)</h1>

<h2>1. Hai đoạn giao nhau</h2>
${codeAuto('scratch', `// d1 = cross(A, B, C), d2 = cross(A, B, D)
// d3 = cross(C, D, A), d4 = cross(C, D, B)
// giao (trong) khi d1 và d2 trái dấu, d3 và d4 trái dấu:
nếu <<<(d1) * (d2) < (0)> và <(d3) * (d4) < (0)>> thì
  nói [Giao nhau!]
end`)}

<h2>2. Điểm trong đa giác LỒI</h2>
${codeAuto('scratch', `// đỉnh ngược kim đồng hồ: P trong ⟺ cross(v[i], v[i+1], P) ≥ 0 với MỌI cạnh
đặt [trong] thành (có)
đặt [i] thành (1)
lặp lại (n) lần
  đặt [j] thành (((i) mod (n)) + (1))
  nếu <(crossQua (i) (j) (px) (py)) < (0)> thì
    đặt [trong] thành (không)
  end
  thay đổi [i] bằng (1)
end`)}

<div class="callout bad">
<b>Số thực — so bằng dấu sai số</b>
Toạ độ Scratch thường thập phân: <code>(cross) = (0)</code> gần như không bao giờ đúng chính xác. So <code>(abs của (cross)) &lt; (0.0001)</code> cho "thẳng hàng" — quy tắc bắt buộc hình học Scratch.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Ba mức kiểm hình học (lồi/bất kỳ/giao đoạn) đều từ cross — Scratch đủ mọi phép nhân cộng cần thiết. Cẩn thận sai số số thực là điểm khác biệt duy nhất với bản C++.
</div>
`
    }
  },
  '17.4': {
    scratch: {
      title: "Bài 17.4 — Số học thi chuyên trong Scratch: sàng & lũy thừa",
      objectives: ["Sàng nguyên tố bằng danh sách đánh dấu","Lũy thừa mod bằng vòng lặp nhân","Kiểm nguyên tố nhanh √n"],
      content: `
<h1>Số học (Scratch)</h1>

<h2>1. Sàng nguyên tố — đánh dấu bội</h2>
${codeAuto('scratch', `// nt[v] = 1 nguyên tố; bắt đầu toàn 1, nt[0] = nt[1] = 0
đặt [i] thành (2)
lặp cho đến khi <((i) * (i)) > (N)>
  nếu <(mục (i) của [nt]) = (1)> thì
    đặt [j] thành ((i) * (i))
    lặp cho đến khi <(j) > (N)>
      thay thế mục (j) của [nt] bằng (0)
      thay đổi [j] bằng (i)
    end
  end
  thay đổi [i] bằng (1)
end`)}

<h2>2. Kiểm nguyên tố một số — duyệt đến √n</h2>
${codeAuto('scratch', `đặt [nt] thành (có)
nếu <(n) < (2)> thì
  đặt [nt] thành (không)
end
đặt [i] thành (2)
lặp cho đến khi <<((i) * (i)) > (n)> hoặc <(nt) = (không)>>
  nếu <((n) mod (i)) = (0)> thì
    đặt [nt] thành (không)
  end
  thay đổi [i] bằng (1)
end`)}

<h2>3. Lũy thừa mod — nhân lặp (đề Scratch n nhỏ)</h2>
${codeAuto('scratch', `// a^e mod P — vòng lặp e lần (e ≤ 10^6 ổn):
đặt [r] thành (1)
lặp lại (e) lần
  đặt [r] thành (((r) * (a)) mod (P))
end`)}

<div class="callout good">
<b>Ghi nhớ</b>
Scratch không có pow(x, e, P) như Python — vòng lặp nhân là đủ cho đề Scratch. Sàng + kiểm √n là bộ đôi kinh điển mọi ngôn ngữ.
</div>
`
    }
  },
  '17.5': {
    scratch: {
      title: "Bài 17.5 — Tổng kết lộ trình & chiến lược thi Scratch",
      objectives: ["Bản đồ 17 chương bản Scratch","Lộ trình ôn 4 tuần","Trong phòng thi Scratch"],
      content: `
<h1>Tổng kết &amp; chiến lược thi Scratch</h1>

<h2>1. Bản đồ 17 chương (bản Scratch)</h2>
${codeAuto('scratch', `// 1-4: khối sự kiện, biến, nếu/lặp — nền tảng lắp ghép
// 5-9: danh sách, xâu, khối tùy chỉnh, danh sách song song
// 10-11: stack/queue/deque mô phỏng, set/map/đếm bằng đánh dấu
// 12-13: sort viết tay, tìm nhị phân, bitmask liệt kê
// 14-15: QHD bằng danh sách f[] (bậc thang, LIS, balo, LCS, Floyd)
// 16-17: đồ thị phẳng, hình học trên sân khấu, sàng nguyên tố`)}

<h2>2. Lộ trình ôn 4 tuần</h2>
${codeAuto('scratch', `// Tuần 1: chương 1-9 — lắp khối thành thạo, dự án nhập/xuất chuẩn
// Tuần 2: 10-12 — mô phỏng stack/queue, sort viết tay, tìm kiếm
// Tuần 3: 13-15 — bitmask, QHD bảng f[] — nhóm điểm cao
// Tuần 4: đề thực chiến theo giờ + lướt công thức 16-17`)}

<h2>3. Trong phòng thi</h2>
${codeAuto('scratch', `// 1. Đọc hết đề — câu dễ trước
// 2. Ước lượng tổng phép ≤ 10^6 (Scratch chậm nhất!)
// 3. Bấm cờ xanh 2-3 lần kiểm ổn định
// 4. Kết quả nói đủ thời gian đọc (2-3 giây)
// 5. Lưu .sb3: File → Lưu vào máy của bạn`)}

<div class="callout good">
<b>Hoàn thành lộ trình!</b>
99 bài học × 4 ngôn ngữ — từ khối đầu tiên "khi cờ xanh được bấm" đến Floyd-Warshall và shoelace. Giờ bạn có thể học C++ và Scratch song song trên cùng một lộ trình. Chúc đạt thành tích cao!
</div>
`
    }
  }
};

const CH2B = {
  '2.3': {
    cpp: {
      title: "Bài 2.3 — Ép kiểu & chuyển đổi kiểu",
      objectives: ["Hiểu ép kiểu ngầm định và ép kiểu tường minh","Biết bẫy mất dữ liệu khi ép","Ép kiểu char ↔ số"],
      content: `
<h1>Ép kiểu &amp; chuyển đổi kiểu</h1>

<h2>1. Ép kiểu ngầm định</h2>
<p>Khi hai kiểu khác nhau gặp nhau trong một phép tính, C++ tự "nâng" kiểu nhỏ lên kiểu lớn — <code>int</code> + <code>double</code> cho ra <code>double</code>:</p>
${codeAuto('cpp', `int a = 7;
double b = 2.0;
cout << a / b;          // 3.5 — a được nâng thành 7.0
cout << a / 2;          // 3   — int chia int là chia nguyên!`)}

<h2>2. Ép kiểu tường minh (cast)</h2>
${codeAuto('cpp', `double x = 7.8;
int n = (int)x;               // 7 — cắt bỏ phần thập phân, KHÔNG làm tròn
int m = (int)(x + 0.5);       // 8 — mẹo làm tròn số nguyên phổ biến
cout << (double)7 / 2;        // 3.5 — ép TRƯỚC khi chia`)}

<div class="callout bad">
<b>Bẫy mất dữ liệu</b>
Ép <code>double</code> về <code>int</code> cắt phần thập phân (7.9 → 7). Ép số lớn về kiểu nhỏ (long long → int) làm <strong>mất bit</strong>, kết quả vô nghĩa. Khi cần làm tròn chuẩn, dùng <code>round()</code> trong <code>&lt;cmath&gt;</code>.
</div>

<h2>3. char ↔ số: mã ASCII</h2>
${codeAuto('cpp', `char c = 'A';
cout << (int)c;               // 65 — mã ASCII của 'A'
cout << (char)(c + 1);        // B  — tăng mã là sang chữ kế tiếp
cout << (char)('a' - 32);     // A  — hoa hóa thủ công`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>(double)7 / 2</code> ≠ <code>7 / 2</code>: ép kiểu phải làm <strong>trước</strong> khi phép chia diễn ra. Đây là lỗi mất điểm kinh điển trong đề tính trung bình.
</div>
`
    },
    python: {
      title: "Bài 2.3 — Chuyển đổi kiểu trong Python",
      objectives: ["Biết các hàm int(), float(), str()","Hiểu khác biệt int(x) và x//1","Chuyển số ↔ chuỗi"],
      content: `
<h1>Chuyển đổi kiểu trong Python</h1>

<h2>1. Ba hàm cơ bản</h2>
<p>Python là kiểu động nhưng vẫn cần <strong>chủ động đổi kiểu</strong> trước khi tính toán — <code>input()</code> trả về chuỗi là ví dụ đã thấy ở chương 1:</p>
${codeAuto('python', `n = int("42")            # str → int
x = float("3.14")        # str → float
s = str(42)              # int → str
print(n + 8, x * 2, s + "!")   # 50 6.28 42!`)}

<h2>2. int(x) cắt, KHÔNG làm tròn</h2>
${codeAuto('python', `print(int(7.8))          # 7  — cắt bỏ phần thập phân
print(int(-7.8))         # -7 — cắt về phía 0 (khác floor!)
print(round(7.8))        # 8  — làm tròn chuẩn
print(round(7.4))        # 7`)}

<div class="callout bad">
<b>Bẫy: int() với số âm</b>
<code>int(-7.8) = -7</code> (cắt về 0) nhưng <code>math.floor(-7.8) = -8</code> (làm tròn xuống). Hai hàm khác nhau ở số âm — đề chia nguyên số âm phải chọn đúng hàm.
</div>

<h2>3. Ép kiểu trong phép chia</h2>
${codeAuto('python', `a, b = 7, 2
print(a / b)             # 3.5 — chia thực có sẵn, KHÔNG cần ép kiểu
print(a // b)            # 3   — muốn chia nguyên thì dùng //
print(int(a / b))        # 3   — chia rồi cắt, cẩn thận với số âm`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python không tràn số nguyên nên <strong>không cần</strong> chọn long long như C++. Thay vào đó, hãy tập thói quen gọi <code>int(input())</code> ngay khi nhập và kiểm tra <code>type(x)</code> khi nghi ngờ.
</div>
`
    },
    java: {
      title: "Bài 2.3 — Ép kiểu & chuyển đổi trong Java",
      objectives: ["Ép kiểu tường minh với (kiểu)","Biết bẫy mất dữ liệu","Chuyển số ↔ chuỗi qua class Wrapper"],
      content: `
<h1>Ép kiểu &amp; chuyển đổi trong Java</h1>

<h2>1. Ép kiểu tường minh</h2>
${codeAuto('java', `double x = 7.8;
int n = (int)x;                // 7 — cắt phần thập phân, KHÔNG làm tròn
long big = (long)x;            // ép lên: an toàn, không mất dữ liệu
System.out.println((double)7 / 2);   // 3.5 — ép TRƯỚC khi chia`)}

<h2>2. Ép kiểu ngầm định &amp; bẫy</h2>
${codeAuto('java', `int a = 7;
double b = a;            // ngầm định int → double: OK
int c = (int)b;          // double → int: phải ép tường minh
long t = 100000L * 100000L;    // nhân số lớn: nhớ chữ L!`)}

<div class="callout bad">
<b>Bẫy mất dữ liệu</b>
<code>int</code> chỉ chứa đến ~2×10⁹. Nhân hai int lớn phải ép về <code>long</code> <strong>trước</strong> khi nhân: <code>(long)a * b</code> — ép sau là đã tràn rồi.
</div>

<h2>3. Số ↔ chuỗi</h2>
${codeAuto('java', `String s = String.valueOf(42);      // int → chuỗi
int n = Integer.parseInt("42");     // chuỗi → int
double d = Double.parseDouble("3.14");
System.out.println(n + 1);          // 43`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>Math.round(x)</code> trả về long (làm tròn chuẩn); <code>(int)x</code> chỉ cắt phần thập phân. Cần làm tròn về int: <code>(int)Math.round(x)</code>.
</div>
`
    }
  },
  '2.4': {
    cpp: {
      title: "Bài 2.4 — Toán tử gán rút gọn & tăng giảm",
      objectives: ["Dùng +=, -=, *=, /=, %= gọn hơn","Phân biệt i++ và ++i","Nhận diện bẫy thứ tự tính"],
      content: `
<h1>Toán tử gán rút gọn &amp; tăng giảm</h1>

<h2>1. Gán rút gọn</h2>
${codeAuto('cpp', `int tong = 0;
tong += 5;         // tong = tong + 5
tong -= 2;         // tong = tong - 2
tong *= 3;         // tong = tong * 3
tong /= 2;         // chia nguyên
tong %= 7;         // lấy dư`)}

<h2>2. i++ và ++i</h2>
${codeAuto('cpp', `int i = 5;
cout << i++;       // in 5, sau đó i = 6  (hậu tố: dùng rồi mới tăng)
cout << ++i;       // i = 7, in 7         (tiền tố: tăng rồi mới dùng)`)}

<div class="callout bad">
<b>Bẫy kinh điển: tràn khi gán rút gọn</b>
<code>tong *= 1000000</code> với <code>int tong</code> là tràn số. Gán rút gọn KHÔNG tự nâng kiểu — muốn an toàn thì khai báo <code>long long</code> từ đầu.
</div>

<h2>3. Trong vòng lặp</h2>
${codeAuto('cpp', `for (int i = 0; i < n; i++) tong += i;   // chuẩn dân thi
// i++ hay ++i trong for riêng lẻ là như nhau`)}

<div class="callout good">
<b>Ghi nhớ</b>
Gán rút gọn chỉ là viết gọn — không nhanh hơn. Đặt ở vòng lặp trong, phần "nhân đi nhiều lần", sẽ ảnh hưởng độ dài code nhiều nhất.
</div>
`
    },
    python: {
      title: "Bài 2.4 — Gán rút gọn trong Python (không có i++)",
      objectives: ["Biết Python KHÔNG có ++/--","Dùng += -= *= //= %= **=","Tránh lỗi khi dịch code từ C++"],
      content: `
<h1>Gán rút gọn trong Python</h1>

<h2>1. Python KHÔNG có i++</h2>
<p>C++ có <code>i++</code>, Java cũng vậy — nhưng Python <strong>không có</strong> toán tử tăng giảm một đơn vị. Tăng i phải viết rõ:</p>
${codeAuto('python', `i = 5
i += 1        # i = 6 — cách tăng duy nhất trong Python
print(i)
i -= 2        # i = 4`)}

<h2>2. Bộ gán rút gọn đầy đủ</h2>
${codeAuto('python', `tong = 0
tong += 5         # cộng dồn
tong -= 2
tong *= 3         # nhân dồn
tong //= 2        # chia nguyên dồn
tong %= 7
tong **= 2        # lũy thừa dồn — chỉ Python có!`)}

<div class="callout bad">
<b>Bẫy khi chuyển từ C++</b>
<code>i++</code> trong Python là <strong>lỗi cú pháp</strong> ngay. Gõ quen tay C++ rất hay gõ nhầm — nếu thấy <code>SyntaxError: invalid syntax</code> quanh dòng đếm, tìm dấu <code>++</code> trước.
</div>

<h2>3. Trong vòng lặp</h2>
${codeAuto('python', `tong = 0
for i in range(1, 11):
    tong += i          # cộng dồn mỗi vòng — mẫu chuẩn
print(tong)            # 55`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python có <code>+=</code> cho cả chuỗi và list: <code>s += "abc"</code> nối chuỗi, <code>ds.append(x)</code> hoặc <code>ds += [x]</code> thêm phần tử. Không cần hàm nối riêng.
</div>
`
    },
    java: {
      title: "Bài 2.4 — Gán rút gọn & tăng giảm trong Java",
      objectives: ["Dùng +=, -=... gọn hơn","Phân biệt i++ và ++i","Nhớ kiểu long khi nhân dồn"],
      content: `
<h1>Gán rút gọn &amp; tăng giảm trong Java</h1>

<h2>1. Gán rút gọn</h2>
${codeAuto('java', `int tong = 0;
tong += 5;         // tong = tong + 5
tong -= 2;
tong *= 3;
tong /= 2;         // chia nguyên
tong %= 7;`)}

<h2>2. i++ và ++i</h2>
${codeAuto('java', `int i = 5;
System.out.println(i++);   // in 5, sau đó i = 6
System.out.println(++i);   // i = 7, in 7`)}

<div class="callout bad">
<b>Bẫy: gán rút gọn không nâng kiểu</b>
<code>tong *= 1000000</code> với int là tràn số. Java vẫn có gán rút gọn có ép kiểu ngầm (<code>long t = 0; t += 5;</code> OK), nhưng cách an toàn nhất cho đề thi là <strong>khai báo long ngay từ đầu</strong> khi kết quả có thể vượt 2×10⁹.
</div>

<h2>3. Trong vòng lặp</h2>
${codeAuto('java', `long tong = 0;
for (int i = 1; i <= 10; i++) tong += i;
System.out.println(tong);   // 55`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>i++</code> trong điều kiện vòng lặp: <code>for (int i = 0; i &lt; n; i++)</code> — dùng postfix, đây là quy ước gần như thống nhất trong code thi đấu.
</div>
`
    }
  }
};

const CH2C = {
  '2.5': {
    cpp: {
      title: "Bài 2.5 — Thứ tự ưu tiên toán tử & ngoặc",
      objectives: ["Nhớ bảng ưu tiên cơ bản","Biết khi nào bắt buộc đặt ngoặc","Tránh bẫy chia và so sánh"],
      content: `
<h1>Thứ tự ưu tiên toán tử &amp; ngoặc</h1>

<h2>1. Bảng ưu tiên cần thuộc</h2>
<table>
<tr><th>Mức</th><th>Toán tử</th><th>Ví dụ</th></tr>
<tr><td>1 (cao nhất)</td><td><code>()</code></td><td>ngoặc luôn thắng</td></tr>
<tr><td>2</td><td><code>* / %</code></td><td><code>2+3*4 = 14</code></td></tr>
<tr><td>3</td><td><code>+ -</code></td><td>tính sau nhân chia</td></tr>
<tr><td>4</td><td><code>&lt; &gt; == != &lt;= &gt;=</code></td><td><code>a &lt; b+1</code> là <code>a &lt; (b+1)</code></td></tr>
<tr><td>5</td><td><code>&amp;&amp;</code></td><td>so với <code>||</code>: &amp;&amp; ưu tiên hơn</td></tr>
<tr><td>6</td><td><code>||</code> / <code>=</code> (gán)</td><td>gán gần như cuối cùng</td></tr>
</table>

<h2>2. Khi nào phải đặt ngoặc</h2>
${codeAuto('cpp', `// NHẦM: so sánh trước, gán sau — đây là điều người mới hay tưởng ngược
int x = 3, y = 5;
bool ok = x < y == 1;         // (x<y)==1 — đúng nhưng khó đọc
bool ro = (x < y);            // viết NGOẶC cho rõ

// Toán học: (a+b)*2 — thiếu ngoặc là sai đề
cout << (x + y) * 2;
cout << x + y * 2;            // 13, KHÔNG phải 16`)}

<div class="callout bad">
<b>Bẫy trung bình cộng</b>
<code>(a + b) / 2</code> với int là chia nguyên — và <code>a + b</code> có thể tràn int nếu cả hai ~10⁹. Viết <code>(long long)(a + b) / 2</code> khi đề không cho biết giới hạn.
</div>

<h2>3. && và ||</h2>
${codeAuto('cpp', `if (x > 0 && x < 10) ...      // && trước || — nhưng nên có ngoặc
if ((x > 0 && x < 10) || x == 99) ...  // rõ ràng, không phải đoán`)}

<div class="callout good">
<b>Ghi nhớ</b>
Nguyên tắc an toàn: <strong>đặt ngoặc cho mọi biểu thức có cả && và ||</strong>, và cho mọi phép chia. Code rõ ràng quan trọng hơn code ngắn.
</div>
`
    },
    python: {
      title: "Bài 2.5 — Thứ tự ưu tiên toán tử & ngoặc trong Python",
      objectives: ["Nhớ ưu tiên **, */ trước +-","not > and > or","Ngoặc cho mọi biểu thức phức"],
      content: `
<h1>Thứ tự ưu tiên toán tử &amp; ngoặc trong Python</h1>

<h2>1. Bảng ưu tiên</h2>
<table>
<tr><th>Mức</th><th>Toán tử</th><th>Ví dụ</th></tr>
<tr><td>1 (cao nhất)</td><td><code>()</code></td><td>ngoặc luôn thắng</td></tr>
<tr><td>2</td><td><code>**</code></td><td><code>2**3*2 = 16</code></td></tr>
<tr><td>3</td><td><code>* / // %</code></td><td>tính trước + -</td></tr>
<tr><td>4</td><td><code>+ -</code></td><td></td></tr>
<tr><td>5</td><td><code>== != &lt; &gt; &lt;= &gt;=</code></td><td>so sánh</td></tr>
<tr><td>6</td><td><code>not</code> → <code>and</code> → <code>or</code></td><td>logic, theo thứ tự này</td></tr>
</table>

${codeAuto('python', `print(2 + 3 * 4)        # 14
print(2 ** 3 * 2)       # 16 — ** trước *
print(not True or False and True)   # False or False = False`)}

<h2>2. Ngoặc cho mọi biểu thức phức</h2>
${codeAuto('python', `if (y % 4 == 0 and y % 100 != 0) or (y % 400 == 0):
    print("nhuan")

# Không có ngoặc vẫn đúng thứ tự, nhưng NGOẶC giúp đọc nhanh và không sai`)}

<div class="callout bad">
<b>Bẫy phép so sánh chuỗi</b>
<code>"10" &lt; "9"</code> cho <code>True</code> — chuỗi so sánh theo thứ tự ký tự, không phải giá trị số. So sánh số phải đổi kiểu trước: <code>int("10") &lt; 9</code>.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Python cho phép so sánh nối liền: <code>1 &lt;= x &lt;= 10</code> (toán học thật) — gọn hơn C++ nhiều và nên tận dụng.
</div>
`
    },
    java: {
      title: "Bài 2.5 — Thứ tự ưu tiên toán tử & ngoặc trong Java",
      objectives: ["Nhớ ưu tiên * / trước + -","&& trước ||","Ngoặc bắt buộc khi trộn logic"],
      content: `
<h1>Thứ tự ưu tiên toán tử &amp; ngoặc trong Java</h1>

<h2>1. Bảng ưu tiên</h2>
<table>
<tr><th>Mức</th><th>Toán tử</th><th>Ví dụ</th></tr>
<tr><td>1 (cao nhất)</td><td><code>()</code></td><td>ngoặc luôn thắng</td></tr>
<tr><td>2</td><td><code>* / %</code></td><td><code>2+3*4 = 14</code></td></tr>
<tr><td>3</td><td><code>+ -</code></td><td>chú ý nối chuỗi bằng +</td></tr>
<tr><td>4</td><td><code>&lt; &gt; == != &lt;= &gt;=</code></td><td>so sánh</td></tr>
<tr><td>5</td><td><code>&amp;&amp;</code> rồi <code>||</code></td><td>&amp;&amp; ưu tiên hơn ||</td></tr>
</table>

${codeAuto('java', `System.out.println(2 + 3 * 4);            // 14
System.out.println("Tong: " + 2 + 3);     // "Tong: 23" — nối chuỗi!
System.out.println("Tong: " + (2 + 3));   // "Tong: 5" — NGOẶC!`)}

<div class="callout bad">
<b>Bẫy nối chuỗi +</b>
Dấu <code>+</code> tính <strong>trái sang phải</strong>: gặp chuỗi đầu tiên là biến thành nối chuỗi. Mọi phép tính số sau đó phải bọc ngoặc nếu muốn tính trước.
</div>

<h2>2. && và ||</h2>
${codeAuto('java', `if ((x > 0 && x < 10) || x == 99) {
    System.out.println("hop le");
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java "nâng kiểu" khi tính: <code>int/int</code> là chia nguyên, muốn thực phải ép <code>(double)</code> — giữ nguyên quy tắc của C++ nhưng thêm nhớ: phép chia int trong biểu thức dài dễ lọt.
</div>
`
    }
  },
  '2.6': {
    cpp: {
      title: "Bài 2.6 — Tổng kết chương 2",
      objectives: ["Ôn toàn bộ kiến thức biến, kiểu, toán tử","Chốt các bẫy thi HSG"],
      content: `
<h1>Tổng kết chương 2</h1>

<h2>Bảng kiểu dữ liệu chuẩn</h2>
<table>
<tr><th>Kiểu</th><th>Kích thước</th><th>Giới hạn</th><th>Dùng khi</th></tr>
<tr><td><code>int</code></td><td>4 byte</td><td>±2×10⁹</td><td>mặc định</td></tr>
<tr><td><code>long long</code></td><td>8 byte</td><td>±9×10¹⁸</td><td>nhân lớn, tổng lớn, giai thừa</td></tr>
<tr><td><code>double</code></td><td>8 byte</td><td>~15 chữ số</td><td>số thực, trung bình</td></tr>
<tr><td><code>char</code></td><td>1 byte</td><td>—</td><td>ký tự ASCII</td></tr>
<tr><td><code>bool</code></td><td>1 byte</td><td>true/false</td><td>đánh dấu</td></tr>
</table>

<h2>Checklist bẫy đã học</h2>
<ul>
<li>Chia nguyên <code>int/int</code> — ép <code>(double)</code> khi cần số thực</li>
<li>Tràn int khi nhân/tổng lớn — dùng <code>long long</code> từ đầu</li>
<li><code>(int)x</code> cắt không làm tròn — dùng <code>round()</code> nếu cần</li>
<li>So sánh double bằng <code>==</code> — so bằng sai số nhỏ thay thế</li>
<li>Biểu thức trộn <code>&amp;&amp;</code> và <code>||</code> — luôn đặt ngoặc</li>
</ul>

${codeAuto('cpp', `// Bài tổng hợp: BMI = can_nang / (chieu_cao^2)
double cn, cc; cin >> cn >> cc;
double bmi = cn / (cc * cc);
cout << fixed << setprecision(1) << bmi << endl;
if (bmi < 18.5) cout << "GAY";
else if (bmi < 25) cout << "BINH THUONG";
else cout << "BE O";`)}

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã nắm chắc nền tảng dữ liệu và toán tử. Chương 3 đi vào <strong>cấu trúc điều kiện</strong> — nơi chương trình bắt đầu "biết suy nghĩ".
</div>
`
    },
    python: {
      title: "Bài 2.6 — Tổng kết chương 2",
      objectives: ["Ôn toàn bộ biến, kiểu, toán tử của Python","Chốt các bẫy riêng của Python"],
      content: `
<h1>Tổng kết chương 2</h1>

<h2>Bảng kiểu dữ liệu chuẩn</h2>
<table>
<tr><th>Kiểu</th><th>Giới hạn</th><th>Dùng khi</th></tr>
<tr><td><code>int</code></td><td>KHÔNG giới hạn</td><td>mọi số nguyên — không sợ tràn!</td></tr>
<tr><td><code>float</code></td><td>~15 chữ số (tương đương double)</td><td>số thực, trung bình</td></tr>
<tr><td><code>str</code></td><td>không giới hạn</td><td>chuỗi ký tự</td></tr>
<tr><td><code>bool</code></td><td>True/False</td><td>đánh dấu, điều kiện</td></tr>
</table>

<h2>Checklist bẫy Python đã học</h2>
<ul>
<li><code>/</code> là chia thực, <code>//</code> mới là chia nguyên — ngược thói quen C++</li>
<li><code>input()</code> trả chuỗi — quên <code>int()</code> là lỗi ngay</li>
<li><code>int(-7.8)</code> cắt về 0, <code>math.floor()</code> làm tròn xuống — khác nhau ở số âm</li>
<li>Không có <code>i++</code> — dùng <code>i += 1</code></li>
<li>So sánh chuỗi theo thứ tự ký tự: <code>"10" &lt; "9"</code></li>
</ul>

${codeAuto('python', `# Bài tổng hợp: BMI = can_nang / (chieu_cao^2)
cn = float(input())
cc = float(input())
bmi = cn / (cc * cc)
print(f"{bmi:.1f}")
if bmi < 18.5:
    print("GAY")
elif bmi < 25:
    print("BINH THUONG")
else:
    print("BE O")`)}

<div class="callout good">
<b>Chúc mừng!</b>
Số nguyên vô hạn + f-string là hai "vũ khí" Python mà C++ không có. Chương 3 đi vào <strong>cấu trúc điều kiện</strong> — nơi chương trình bắt đầu "biết suy nghĩ".
</div>
`
    },
    java: {
      title: "Bài 2.6 — Tổng kết chương 2",
      objectives: ["Ôn toàn bộ biến, kiểu, toán tử của Java","Chốt các bẫy riêng của Java"],
      content: `
<h1>Tổng kết chương 2</h1>

<h2>Bảng kiểu dữ liệu chuẩn</h2>
<table>
<tr><th>Kiểu</th><th>Giới hạn</th><th>Dùng khi</th></tr>
<tr><td><code>int</code></td><td>±2×10⁹</td><td>mặc định</td></tr>
<tr><td><code>long</code></td><td>±9×10¹⁸</td><td>nhân lớn, tổng lớn</td></tr>
<tr><td><code>double</code></td><td>~15 chữ số</td><td>số thực</td></tr>
<tr><td><code>String</code></td><td>—</td><td>chuỗi (class, so sánh bằng equals)</td></tr>
<tr><td><code>boolean</code></td><td>true/false</td><td>đánh dấu</td></tr>
</table>

<h2>Checklist bẫy Java đã học</h2>
<ul>
<li>"Tong: " + a + b — ngoặc hoặc bị nối chuỗi</li>
<li>Nhân lớn: ép <code>(long)</code> TRƯỚC khi nhân</li>
<li>So sánh chuỗi dùng <code>.equals()</code>, không dùng <code>==</code></li>
<li><code>int/int</code> chia nguyên — ép <code>(double)</code> khi cần</li>
<li><code>int</code> chia 0 là exception, double chia 0 là Infinity</li>
</ul>

${codeAuto('java', `// Bài tổng hợp: BMI = can_nang / (chieu_cao^2)
Scanner sc = new Scanner(System.in);
double cn = sc.nextDouble();
double cc = sc.nextDouble();
double bmi = cn / (cc * cc);
System.out.printf("%.1f%n", bmi);
if (bmi < 18.5) System.out.println("GAY");
else if (bmi < 25) System.out.println("BINH THUONG");
else System.out.println("BE O");`)}

<div class="callout good">
<b>Chúc mừng!</b>
Bạn đã nắm nền tảng Java. Chương 3 đi vào <strong>cấu trúc điều kiện</strong> — nơi chương trình bắt đầu "biết suy nghĩ".
</div>
`
    }
  }
};

const CH3 = {
  '3.1': {
    cpp: {
      title: "Bài 3.1 — Câu lệnh if (nếu... thì...)",
      objectives: ["Viết if đơn giản và if-else","Nhớ dấu ; sau if là lỗi nghiêm trọng","Dùng {} bao khối lệnh nhiều dòng"],
      content: `
<h1>Câu lệnh if — nếu... thì...</h1>

<h2>1. Cú pháp</h2>
<p><code>if</code> cho chương trình <strong>rẽ nhánh</strong>: chỉ chạy khối lệnh khi điều kiện đúng:</p>
${codeAuto('cpp', `int diem;
cin >> diem;
if (diem >= 8) {
    cout << "Gioi";
}`)}

<h2>2. if-else</h2>
${codeAuto('cpp', `if (n % 2 == 0) {
    cout << "CHAN";
} else {
    cout << "LE";
}`)}

<div class="callout bad">
<b>Bẫy số 1: dấu ; sau if</b>
<code>if (x &gt; 0);</code> — dấu chấm phẩy tạo ra câu lệnh rỗng, khối phía dưới sẽ <strong>luôn chạy</strong> bất kể điều kiện. Compiler không báo lỗi — lỗi logic nguy hiểm nhất loại này!
</div>

<h2>3. Khối nhiều dòng bắt buộc có {}</h2>
${codeAuto('cpp', `if (x > 0) {
    tong += x;      // 2 dòng này cùng thuộc if
    dem++;
}
// Không có {}: chỉ dòng đầu tiên thuộc if!`)}

<div class="callout good">
<b>Ghi nhớ</b>
Điều kiện bằng 0 là <strong>sai</strong>, khác 0 là <strong>đúng</strong>: <code>if (n)</code> nghĩa là <code>if (n != 0)</code>. Nhớ điều này khi đọc code người khác.
</div>
`
    },
    python: {
      title: "Bài 3.1 — Câu lệnh if trong Python (thụt lề thay {})",
      objectives: ["Viết if / if-else với thụt lề","Nhớ dấu : sau điều kiện","Phân biệt = và =="],
      content: `
<h1>Câu lệnh if trong Python</h1>

<h2>1. Cú pháp — dấu hai chấm + thụt lề</h2>
<p>Python không dùng <code>{}</code> bao khối; thay bằng <strong>dấu <code>:</code> và thụt lề 4 khoảng trắng</strong>:</p>
${codeAuto('python', `diem = int(input())
if diem >= 8:
    print("Gioi")
    print("Qua mon chuyen")     # cùng khối — cùng thụt lề`)}

<h2>2. if-else</h2>
${codeAuto('python', `if n % 2 == 0:
    print("CHAN")
else:
    print("LE")`)}

<div class="callout bad">
<b>Bẫy số 1: quên dấu hai chấm</b>
<code>if x &gt; 0</code> thiếu <code>:</code> là <code>SyntaxError</code> ngay. Thứ hai: <code>=</code> là gán, <code>==</code> là so sánh — Python (khác C++) <strong>không cho phép</strong> gán trong if (trừ <code>:=</code> đặc biệt), nên lỗi này ít gặp hơn C++.
</div>

<h2>3. Thụt lề sai là sai khối</h2>
${codeAuto('python', `if x > 0:
    tong += x
    dem += 1        # cùng khối if
print("xong")       # thụt về đầu — ngoài if, LUÔN chạy`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python so sánh "nằm giữa": <code>if 1 &lt;= x &lt;= 10:</code> viết được luôn — gọn hơn C++ nhiều. Điều kiện sai nếu là 0, <code>""</code>, list rỗng, <code>None</code> — gọi là "truthy/falsy".
</div>
`
    },
    java: {
      title: "Bài 3.1 — Câu lệnh if trong Java",
      objectives: ["Viết if / if-else chuẩn Java","Nhớ bẫy ; sau if và = trong điều kiện","Dùng {} cho khối nhiều dòng"],
      content: `
<h1>Câu lệnh if trong Java</h1>

<h2>1. Cú pháp</h2>
${codeAuto('java', `int diem = sc.nextInt();
if (diem >= 8) {
    System.out.println("Gioi");
}`)}

<h2>2. if-else</h2>
${codeAuto('java', `if (n % 2 == 0) {
    System.out.println("CHAN");
} else {
    System.out.println("LE");
}`)}

<div class="callout bad">
<b>Bẫy riêng của Java: if (x = 5) là LỖI BIÊN DỊCH</b>
Java bắt kiểu chặt: gán <code>=</code> trong điều kiện boolean là lỗi — tốt hơn C++ (C++ gán rồi kiểm tra khác 0, lỗi ẩn). Điều kiện phải là <code>boolean</code> thật: <code>if (x == 5)</code>. Không được viết <code>if (x)</code> với x kiểu int như C++!
</div>

<h2>3. Khối nhiều dòng bắt buộc có {}</h2>
${codeAuto('java', `if (x > 0) {
    tong += x;
    dem++;
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
So sánh chuỗi trong if dùng <code>.equals()</code>: <code>if (s.equals("YES"))</code> — <code>==</code> so địa chỉ, dễ sai mà không báo lỗi.
</div>
`
    }
  },
  '3.2': {
    cpp: {
      title: "Bài 3.2 — Chuỗi if-else if-else (nhiều nhánh)",
      objectives: ["Viết chuỗi điều kiện nhiều nhánh","Hiểu nhánh đúng ĐẦU TIÊN thắng","Sắp xếp điều kiện theo hợp lý"],
      content: `
<h1>Chuỗi if-else if-else</h1>

<h2>1. Cú pháp</h2>
${codeAuto('cpp', `if (diem >= 9) {
    cout << "XUAT SAC";
} else if (diem >= 8) {
    cout << "GIOI";
} else if (diem >= 6.5) {
    cout << "KHA";
} else {
    cout << "TRUNG BINH";
}`)}

<h2>2. Nhánh đúng đầu tiên thắng</h2>
<p>Máy kiểm tra <strong>từ trên xuống</strong>, gặp nhánh đúng là chạy và <strong>bỏ qua phần còn lại</strong>. Nhờ vậy <code>else if (diem &gt;= 8)</code> không cần viết <code>diem &gt;= 8 &amp;&amp; diem &lt; 9</code> — vì nhánh ≥9 đã chặn trước.</p>

<div class="callout bad">
<b>Bẫy sắp xếp điều kiện</b>
Đặt <code>if (diem &gt;= 6.5)</code> lên <strong>trước</strong> <code>if (diem &gt;= 9)</code> thì điểm 9 vẫn rơi vào nhánh KHA — sai ngầm, compiler không báo. Luôn sắp từ <strong>hẹp → rộng</strong> (hoặc rộng → hẹp nhất quán).
</div>

<h2>3. else là "cái rãnh cuối"</h2>
${codeAuto('cpp', `// Phủ nốt mọi trường hợp còn lại — không cần điều kiện
if (gio < 12) cout << "SANG";
else if (gio < 18) cout << "CHIEU";
else cout << "TOI";`)}

<div class="callout good">
<b>Ghi nhớ</b>
Chuỗi if-else if đọc như "nếu... nhưng nếu... còn không thì...". Đề HSG hay bẫy thứ tự điều kiện — đọc đề kĩ mốc biên (≥ hay &gt;) trước khi viết.
</div>
`
    },
    python: {
      title: "Bài 3.2 — Chuỗi if-elif-else trong Python",
      objectives: ["Viết elif — từ khóa riêng của Python","Hiểu nhánh đúng đầu tiên thắng","Sắp xếp điều kiện từ hẹp đến rộng"],
      content: `
<h1>Chuỗi if-elif-else trong Python</h1>

<h2>1. Cú pháp — elif</h2>
<p>Python viết <code>elif</code> (viết tắt else if) — <strong>không phải</strong> <code>else if</code> như C++/Java:</p>
${codeAuto('python', `if diem >= 9:
    print("XUAT SAC")
elif diem >= 8:
    print("GIOI")
elif diem >= 6.5:
    print("KHA")
else:
    print("TRUNG BINH")`)}

<h2>2. Nhánh đúng đầu tiên thắng</h2>
<p>Máy kiểm tra từ trên xuống, gặp đúng là dừng — nên <code>elif diem &gt;= 8</code> không cần thêm <code>and diem &lt; 9</code>:</p>
${codeAuto('python', `gio = int(input())
if gio < 12:
    print("SANG")
elif gio < 18:
    print("CHIEU")
else:
    print("TOI")`)}

<div class="callout bad">
<b>Bẫy sắp xếp điều kiện</b>
Đặt <code>elif diem &gt;= 6.5</code> trước <code>if diem &gt;= 9</code> → điểm 9 bị rớt nhánh. Chương trình không báo lỗi, chỉ ra kết quả sai — đọc lại mốc biên (≥ hay &gt;) từng nhánh khi test.
</div>

<h2>3. elif "thác nước" với điều kiện ghép</h2>
${codeAuto('python', `if 1 <= n <= 10 and n % 2 == 0:
    print("nho, chan")
elif 1 <= n <= 10:
    print("nho, le")
else:
    print("ngoai khoang")`)}

<div class="callout good">
<b>Ghi nhớ</b>
So sánh nối liền <code>1 &lt;= n &lt;= 10</code> là đặc quyền Python — tận dụng để điều kiện ngắn, dễ đọc hơn C++/Java một bậc.
</div>
`
    },
    java: {
      title: "Bài 3.2 — Chuỗi if-else if-else trong Java",
      objectives: ["Viết chuỗi nhánh nhiều điều kiện","Hiểu nhánh đúng đầu tiên thắng","Tránh trùng điều kiện giữa các nhánh"],
      content: `
<h1>Chuỗi if-else if-else trong Java</h1>

<h2>1. Cú pháp</h2>
${codeAuto('java', `if (diem >= 9) {
    System.out.println("XUAT SAC");
} else if (diem >= 8) {
    System.out.println("GIOI");
} else if (diem >= 6.5) {
    System.out.println("KHA");
} else {
    System.out.println("TRUNG BINH");
}`)}

<h2>2. Nhánh đúng đầu tiên thắng</h2>
<p>Máy kiểm tra từ trên xuống, nhánh đúng đầu tiên chạy và <strong>dừng</strong> — nên nhánh sau không cần lặp lại biên trên. Sắp điều kiện từ <strong>hẹp → rộng</strong>.</p>

<div class="callout bad">
<b>Bẫy điều kiện không phủ hết</b>
<code>diem</code> là double — giá trị 8.5 rơi vào nhánh nào? Nhánh ≥9 không nhận, nhánh ≥8 nhận → GIOI. Nếu đề yêu cầu khác, phải thêm điều kiện <code>diem &gt;= 8.5</code> rõ ràng. Với số thực, luôn tự hỏi các giá trị biên và giữa biên.
</div>

<h2>3. Nhóm logic trong từng nhánh</h2>
${codeAuto('java', `if (gio >= 6 && gio < 12) {
    System.out.println("SANG");
} else if (gio >= 12 && gio < 18) {
    System.out.println("CHIEU");
} else {
    System.out.println("TOI");
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java bắt điều kiện kiểu boolean — chuỗi số nhầm kiểu (so sánh String bằng &lt;) là lỗi biên dịch ngay, giúp bắt lỗi sớm hơn C++.
</div>
`
    }
  },
  '3.3': {
    cpp: {
      title: "Bài 3.3 — If lồng nhau & điều kiện ghép",
      objectives: ["Lồng if trong if","Đổi lồng if thành điều kiện &&","Tránh khối lồng quá sâu"],
      content: `
<h1>If lồng nhau &amp; điều kiện ghép</h1>

<h2>1. If lồng nhau</h2>
${codeAuto('cpp', `if (x > 0) {
    if (x % 2 == 0) {
        cout << "duong chan";
    } else {
        cout << "duong le";
    }
} else {
    cout << "am hoac khong";
}`)}

<h2>2. Gộp thành điều kiện &&</h2>
${codeAuto('cpp', `// Tương đương, gọn hơn:
if (x > 0 && x % 2 == 0) cout << "duong chan";
else if (x > 0) cout << "duong le";
else cout << "am hoac khong";`)}

<div class="callout bad">
<b>Bẫy else gắn với if nào?</b>
<code>else</code> luôn ghép với <strong>if gần nhất</strong> chưa có else. Khi lồng 2 tầng không có {} — compiler hiểu khác bạn nghĩ. Quy tắc: <strong>lồng if thì luôn viết {}</strong>, dù chỉ 1 dòng.
</div>

<h2>3. Chốt dữ liệu trước khi rẽ nhánh</h2>
${codeAuto('cpp', `// Mẫu "early exit" — trả lời trường hợp sai trước, if chính sạch sẽ hơn
if (n <= 0) { cout << "KHONG HOP LE"; return 0; }
if (n % 2 == 0) cout << "CHAN";
else cout << "LE";`)}

<div class="callout good">
<b>Ghi nhớ</b>
Nếu lồng if sâu hơn 2 tầng, đa số có thể gộp bằng <code>&amp;&amp;</code> hoặc dùng early exit. Code thi cần <strong>đọc nhanh không sai</strong> — phẳng luôn tốt hơn sâu.
</div>
`
    },
    python: {
      title: "Bài 3.3 — If lồng nhau & điều kiện ghép trong Python",
      objectives: ["Lồng if bằng thụt lề","Gộp điều kiện với and/or","Dùng early exit cho code phẳng"],
      content: `
<h1>If lồng nhau &amp; điều kiện ghép trong Python</h1>

<h2>1. If lồng nhau — thụt lề mỗi tầng</h2>
${codeAuto('python', `if x > 0:
    if x % 2 == 0:
        print("duong chan")
    else:
        print("duong le")
else:
    print("am hoac khong")`)}

<h2>2. Gộp thành and/or — Ưu điểm lớn nhất Python</h2>
${codeAuto('python', `if x > 0 and x % 2 == 0:
    print("duong chan")
elif x > 0:
    print("duong le")
else:
    print("am hoac khong")`)}

<div class="callout bad">
<b>Bẫy thụt lề lệch 1 space</b>
Lồng 2 tầng nghĩa là thụt <strong>8</strong> khoảng trắng. Thụt lề sai là đổi khối — chương trình vẫn chạy nhưng logic khác bạn nghĩ. Editor chuẩn (4-space) giúp tránh; tuyệt đối không trộn Tab và Space.
</div>

<h2>3. Early exit — phong cách thi HSG</h2>
${codeAuto('python', `# Trả lời trường hợp sai trước, thân bài sạch
if n <= 0:
    print("KHONG HOP LE")
else:
    print("CHAN" if n % 2 == 0 else "LE")`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python hỗ trợ chuỗi <code>elif</code> nên hiếm khi cần lồng sâu. Nếu thấy phải lồng 3 tầng, gần như luôn có cách gộp điều kiện hoặc dùng elif — hãy phẳng hóa code.
</div>
`
    },
    java: {
      title: "Bài 3.3 — If lồng nhau & điều kiện ghép trong Java",
      objectives: ["Lồng if với {} đúng cách","Gộp điều kiện với && ||","Dùng early exit để code phẳng"],
      content: `
<h1>If lồng nhau &amp; điều kiện ghép trong Java</h1>

<h2>1. If lồng nhau</h2>
${codeAuto('java', `if (x > 0) {
    if (x % 2 == 0) {
        System.out.println("duong chan");
    } else {
        System.out.println("duong le");
    }
} else {
    System.out.println("am hoac khong");
}`)}

<h2>2. Gộp thành điều kiện</h2>
${codeAuto('java', `if (x > 0 && x % 2 == 0) System.out.println("duong chan");
else if (x > 0) System.out.println("duong le");
else System.out.println("am hoac khong");`)}

<div class="callout bad">
<b>Bẫy else gắn với if gần nhất</b>
Giống C++: <code>else</code> ghép với <code>if</code> gần nhất chưa có else. Java biên dịch nghiêm hơn nhưng vẫn không bắt được lỗi logic này — <strong>luôn viết {} khi lồng</strong>.
</div>

<h2>3. Early exit với return</h2>
${codeAuto('java', `static void solve(Scanner sc) {
    int n = sc.nextInt();
    if (n <= 0) {
        System.out.println("KHONG HOP LE");
        return;
    }
    System.out.println(n % 2 == 0 ? "CHAN" : "LE");
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java khuyến khích viết {} cho mọi khối — kể cả 1 dòng. Code thi dài dòng một chút nhưng không bao giờ sai khối khi sửa giữa chừng.
</div>
`
    }
  }
};


Object.assign(CH3, {
  '3.4': {
    cpp: {
      title: "Bài 3.4 — switch-case: rẽ nhánh theo giá trị",
      objectives: ["Viết switch-case đúng cú pháp","Hiểu break và fall-through","Biết khi nào dùng switch thay if"],
      content: `
<h1>switch-case — rẽ nhánh theo giá trị</h1>

<h2>1. Cú pháp</h2>
<p>Khi so sánh <strong>một biến với nhiều giá trị cố định</strong>, switch gọn hơn chuỗi if:</p>
${codeAuto('cpp', `int thu;
cin >> thu;
switch (thu) {
    case 2: cout << "Thu Hai"; break;
    case 3: cout << "Thu Ba"; break;
    case 7: cout << "Thu Bay"; break;
    case 8: cout << "Chu Nhat"; break;
    default: cout << "Thu khac"; break;
}`)}

<h2>2. break và fall-through</h2>
<div class="callout bad">
<b>Quên break là "rơi" xuống case sau!</b>
Không có <code>break</code>, máy chạy tiếp các case bên dưới (fall-through) — đôi khi hữu ích, phần lớn là bug:
${codeAuto('cpp', `switch (x) {
    case 1: cout << "mot";      // KHÔNG break
    case 2: cout << "hai"; break;   // x=1 sẽ in "mothai"
}`)}
</div>

<h2>3. Group nhiều case</h2>
${codeAuto('cpp', `// Gom nhiều giá trị vào một nhánh — tận dụng fall-through có chủ đích
switch (thang) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        cout << 31; break;
    case 4: case 6: case 9: case 11:
        cout << 30; break;
    default:
        cout << 28; break;
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Switch chỉ so sánh <strong>bằng giá trị cố định</strong> (int, char) — không so sánh khoảng như <code>x &gt; 5</code>. Cần so sánh khoảng thì dùng if-else if.
</div>
`
    },
    python: {
      title: "Bài 3.4 — Python không có switch: dùng dict và match-case",
      objectives: ["Dùng dict thay switch-case","Biết match-case (Python 3.10+)","Hiểu khi nào if-elif vẫn là lựa chọn tốt"],
      content: `
<h1>Python không có switch — dùng dict</h1>

<h2>1. Mô phỏng switch bằng dict</h2>
<p>Cách "chuẩn dân Python": ánh xạ giá trị → kết quả bằng từ điển:</p>
${codeAuto('python', `thu = int(input())
ngay = {2: "Thu Hai", 3: "Thu Ba", 7: "Thu Bay", 8: "Chu Nhat"}
print(ngay.get(thu, "Thu khac"))     # get(key, giá trị mặc định)`)}
<p>So với chuỗi if-elif dài, dict ngắn gọn, dễ thêm giá trị mới — và tra cứu O(1).</p>

<h2>2. match-case (Python 3.10+)</h2>
${codeAuto('python', `thu = int(input())
match thu:
    case 2: print("Thu Hai")
    case 3: print("Thu Ba")
    case 7 | 8: print("Cuoi tuan")     # gom nhiều giá trị bằng |
    case _: print("Thu khac")          # _ = default`)}

<div class="callout bad">
<b>Bẫy: match cần Python mới</b>
<code>match-case</code> chỉ có từ Python 3.10 (2021). Máy chấm cũ có thể không hỗ trợ — trong khi <strong>dict.get() chạy mọi phiên bản</strong>. Khi thi, dùng dict cho an toàn.
</div>

<h2>3. Khi nào vẫn dùng if-elif?</h2>
${codeAuto('python', `# So sánh KHOẢNG — dict không làm được, if-elif là lựa chọn đúng
if x < 0: print("am")
elif x < 10: print("nho hon 10")
else: print("lon hon hoac bang 10")`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba công cụ rẽ nhánh Python: <strong>if-elif</strong> (khoảng, điều kiện phức), <strong>dict</strong> (tra giá trị cố định), <strong>match-case</strong> (giá trị cố định, Python mới). Chọn đúng công cụ giúp code thi ngắn gọn.
</div>
`
    },
    java: {
      title: "Bài 3.4 — switch-case trong Java (kể cả switch hiện đại)",
      objectives: ["Viết switch-case truyền thống","Hiểu fall-through và break","Biết switch-expression (Java 14+)"],
      content: `
<h1>switch-case trong Java</h1>

<h2>1. Cú pháp truyền thống</h2>
${codeAuto('java', `int thu = sc.nextInt();
switch (thu) {
    case 2: System.out.println("Thu Hai"); break;
    case 3: System.out.println("Thu Ba"); break;
    case 7: case 8: System.out.println("Cuoi tuan"); break;
    default: System.out.println("Thu khac"); break;
}`)}

<h2>2. Fall-through — giống hệt C++</h2>
<div class="callout bad">
<b>Quên break là "rơi" xuống case sau</b>
<code>case 1:</code> không break sẽ chạy tiếp <code>case 2:</code>... Java giống C++ 100% ở điểm này — đây là bug kinh điển. Luôn kết thúc mỗi case bằng <code>break</code> (trừ khi gom case có chủ đích như trên).
</div>

<h2>3. Switch hiện đại (Java 14+) — không sợ quên break</h2>
${codeAuto('java', `String ten = switch (thu) {
    case 2 -> "Thu Hai";
    case 3 -> "Thu Ba";
    case 7, 8 -> "Cuoi tuan";
    default -> "Thu khac";
};
System.out.println(ten);`)}

<div class="callout good">
<b>Ghi nhớ</b>
Switch truyền thống so sánh int/char/String; không so sánh khoảng. Java cũ (JDK 8) trên máy chấm chỉ có switch truyền thống — viết kiểu đó cho an toàn khi thi.
</div>
`
    }
  },
  '3.5': {
    cpp: {
      title: "Bài 3.5 — Toán tử ba ngôi ?: (điều kiện một dòng)",
      objectives: ["Viết điều kiện ba ngôi","Biết khi nào nên/không nên dùng","So sánh với if-else"],
      content: `
<h1>Toán tử ba ngôi ?: — điều kiện một dòng</h1>

<h2>1. Cú pháp</h2>
${codeAuto('cpp', `// điều_kiện ? giá_trị_đúng : giá_trị_sai
string kq = (n % 2 == 0) ? "CHAN" : "LE";
cout << kq;
// Hoặc inline ngay trong cout:
cout << ((x > 0) ? "duong" : "khong duong");`)}

<h2>2. Dùng để gọn code khi chọn giá trị</h2>
${codeAuto('cpp', `int mx = (a > b) ? a : b;            // max của 2 số — một dòng!
cout << "so lon nhat la " << mx;`)}

<div class="callout bad">
<b>Đừng lồng ba ngôi nhiều tầng</b>
<code>a ? b : (c ? d : e)</code> còn đọc được; lồng 3 tầng là nightmare khi debug. Ba ngôi chỉ để <strong>chọn giá trị</strong>; có hành động phức tạp (nhiều dòng lệnh) thì dùng if-else.
</div>

<h2>3. Kết hợp với cin/cout</h2>
${codeAuto('cpp', `for (int i = 1; i <= n; i++)
    cout << i << ((i < n) ? " " : "\\n");   // in cách nhau bằng space, dòng cuối xuống dòng`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba ngôi trả về <strong>giá trị</strong> nên gán được vào biến — đây là khác biệt cốt lõi với if-else. Chỉ dùng khi 2 nhánh đều là biểu thức đơn giản.
</div>
`
    },
    python: {
      title: "Bài 3.5 — Biểu thức điều kiện if-else trong Python",
      objectives: ["Viết 'giá trị if điều kiện else giá trị'","Dùng trong f-string và print","Biết khi nào nên dùng if-else đầy đủ"],
      content: `
<h1>Biểu thức điều kiện một dòng trong Python</h1>

<h2>1. Cú pháp — "đọc như tiếng Anh"</h2>
<p>Python đảo thứ tự so với C++: <strong>giá trị đúng nằm TRƯỚC if</strong>:</p>
${codeAuto('python', `# C++:    (dk) ? dung : sai
# Python: dung if dk else sai
kq = "CHAN" if n % 2 == 0 else "LE"
print(kq)`)}

<h2>2. Dùng trong f-string và print</h2>
${codeAuto('python', `print(f"{x} la {'duong' if x > 0 else 'am'}")
for i in range(1, n + 1):
    print(i, end=' ' if i < n else '\\n')   # space giữa các số, xuống dòng cuối`)}

<h2>3. max/min một dòng</h2>
${codeAuto('python', `mx = a if a > b else b        # max 2 số
# Nhưng Python có sẵn — nên dùng:
mx = max(a, b)
mn = min(a, b, c)             # nhận nhiều đối số luôn!`)}

<div class="callout good">
<b>Ghi nhớ</b>
Biểu thức điều kiện Python <strong>trả về giá trị</strong> — dùng được trong f-string, tham số hàm, list comprehension (chương sau). Lồng 2 tầng là giới hạn; sâu hơn hãy viết if-else đầy đủ.
</div>
`
    },
    java: {
      title: "Bài 3.5 — Toán tử ba ngôi ?: trong Java",
      objectives: ["Viết điều kiện ba ngôi","Dùng trong println","Biết giới hạn của ba ngôi"],
      content: `
<h1>Toán tử ba ngôi ?: trong Java</h1>

<h2>1. Cú pháp — giống hệt C++</h2>
${codeAuto('java', `// điều_kiện ? giá_trị_đúng : giá_trị_sai
String kq = (n % 2 == 0) ? "CHAN" : "LE";
System.out.println(kq);`)}

<h2>2. Dùng trong println</h2>
${codeAuto('java', `System.out.println(x > 0 ? "duong" : "khong duong");
int mx = (a > b) ? a : b;                  // max 2 số
// Hoặc dùng thư viện:
mx = Math.max(a, b);
int mn = Math.min(a, Math.min(b, c));      // min 3 số`)}

<div class="callout bad">
<b>Bẫy: ba ngôi + chuỗi + số</b>
<code>"KQ: " + (x &gt; 0 ? 1 : 0)</code> — nhớ NGOẶC ba ngôi khi nối chuỗi, nếu không <code>+</code> sẽ ghép sai thứ tự.
</div>

<h2>3. Giới hạn</h2>
${codeAuto('java', `// NHỈN LẠI: lồng 2 tầng còn đọc được...
int cl = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);
// ...nhưng max 3 số nên viết:
int mx = Math.max(a, Math.max(b, c));`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba ngôi trả về <strong>giá trị</strong> — gán được vào biến. Java cung cấp <code>Math.max/min</code> nên ba ngôi chủ yếu dùng trong println và chọn giá trị nhanh.
</div>
`
    }
  },
  '3.6': {
    cpp: {
      title: "Bài 3.6 — Lỗi thường gặp & mẹo làm bài điều kiện",
      objectives: ["Nhận diện các lỗi logic phổ biến","Checklist test biên","Mẹo trình bày điều kiện sạch"],
      content: `
<h1>Lỗi thường gặp &amp; mẹo làm bài điều kiện</h1>

<h2>1. Sáu lỗi kinh điển</h2>
<table>
<tr><th>Lỗi</th><th>Ví dụ</th><th>Cách tránh</th></tr>
<tr><td><code>;</code> sau if</td><td><code>if (x&gt;0);</code></td><td>nhìn lại dòng if khi code "luôn chạy"</td></tr>
<tr><td><code>=</code> thay <code>==</code></td><td><code>if (x=5)</code></td><td>biên dịch vẫn qua — dùng warning -Wall</td></tr>
<tr><td>Sai thứ tự elif/if-else</td><td>kiểm ≥6.5 trước ≥9</td><td>sắp từ hẹp đến rộng</td></tr>
<tr><td>Thiếu case biên</td><td>n=0, n=1</td><td>test: nhỏ nhất, lớn nhất, biên mốc</td></tr>
<tr><td>So sánh double ==</td><td><code>if (x==0.3)</code></td><td>so sai số: <code>fabs(x-0.3)&lt;1e-9</code></td></tr>
<tr><td>Nguyên âm với %</td><td><code>-7%2 = -1</code></td><td>tránh % với số âm hoặc xử lý dấu</td></tr>
</table>

<h2>2. Checklist test trước khi nộp</h2>
${codeAuto('cpp', `// 1. Giá trị biên: n = 0? n = 1? n = max?
// 2. Mỗi nhánh chạy ít nhất 1 lần chưa?
// 3. Điều kiện phủ kín tất cả input chưa? (có nhánh else/đoạn cuối không?)
// 4. In đúng CHỮ HOA/thường theo đề chưa?`)}

<div class="callout bad">
<b>Bẫy % với số âm</b>
<code>-7 % 2</code> trong C++ ra <code>-1</code> (không phải 1). Nếu đề bảo đảm n dương thì ổn; không thì xử lý: <code>if (n &lt; 0) n = -n;</code> trước.
</div>

<h2>3. Trình bày sạch</h2>
${codeAuto('cpp', `// Điều kiện dài → tách biến có tên
bool hopLe = (1 <= n && n <= 100000) && (n % 2 == 0);
if (hopLe) { ... }   // đọc như câu văn`)}

<div class="callout good">
<b>Chúc mừng!</b>
Bạn xong chương điều kiện. Chương 4 là <strong>vòng lặp</strong> — công cụ mạnh nhất của mọi bài HSG: "lặp lại đúng, lặp lại nhanh".
</div>
`
    },
    python: {
      title: "Bài 3.6 — Lỗi thường gặp & mẹo làm bài điều kiện (Python)",
      objectives: ["Nhận diện lỗi logic phổ biến của Python","Checklist test biên","Mẹo viết điều kiện sạch"],
      content: `
<h1>Lỗi thường gặp &amp; mẹo làm bài điều kiện (Python)</h1>

<h2>1. Sáu lỗi kinh điển</h2>
<table>
<tr><th>Lỗi</th><th>Ví dụ</th><th>Cách tránh</th></tr>
<tr><td>Quên dấu <code>:</code></td><td><code>if x&gt;0</code></td><td>SyntaxError — dễ thấy, sửa ngay</td></tr>
<tr><td>Thụt lề lệch</td><td>dòng sai khối</td><td>editor chuẩn 4-space, không trộn Tab</td></tr>
<tr><td>Input chưa đổi int</td><td><code>"10" &lt; 9</code></td><td><code>int(input())</code> ngay khi nhập</td></tr>
<tr><td>Sai thứ tự elif</td><td>kiểm ≥6.5 trước ≥9</td><td>sắp từ hẹp đến rộng</td></tr>
<tr><td>Thiếu case biên</td><td>n=0, n=1</td><td>test biên trước khi nộp</td></tr>
<tr><td>So sánh float ==</td><td><code>x == 0.3</code></td><td><code>abs(x - 0.3) &lt; 1e-9</code></td></tr>
</table>

<h2>2. C++-người-mới-thường-gặp nhưng Python tự né</h2>
<div class="callout good">
<b>Lợi thế của Python</b>
Không có <code>;</code> sau if, không có <code>=</code>-trong-if (bắt lỗi cú pháp), không tràn số. Nhưng đổi lại: lỗi thụt lề và kiểu chuỗi/số lại phổ biến hơn. Hai đầu phải nhớ đủ.
</div>

<h2>3. Trình bày sạch</h2>
${codeAuto('python', `# Điều kiện dài → tách biến có tên
hop_le = 1 <= n <= 100000 and n % 2 == 0
if hop_le:
    ...`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương điều kiện. Chương 4 là <strong>vòng lặp</strong> — công cụ mạnh nhất của mọi bài HSG: "lặp lại đúng, lặp lại nhanh".
</div>
`
    },
    java: {
      title: "Bài 3.6 — Lỗi thường gặp & mẹo làm bài điều kiện (Java)",
      objectives: ["Nhận diện lỗi logic phổ biến của Java","Checklist test biên","Mẹo viết điều kiện sạch"],
      content: `
<h1>Lỗi thường gặp &amp; mẹo làm bài điều kiện (Java)</h1>

<h2>1. Sáu lỗi kinh điển</h2>
<table>
<tr><th>Lỗi</th><th>Ví dụ</th><th>Cách tránh</th></tr>
<tr><td><code>;</code> sau if</td><td><code>if (x&gt;0);</code></td><td>khối dưới luôn chạy — xem lại dòng if</td></tr>
<tr><td>So sánh String bằng ==</td><td><code>s == "YES"</code></td><td><code>s.equals("YES")</code></td></tr>
<tr><td>Quên break trong switch</td><td>fall-through</td><td>break mỗi case</td></tr>
<tr><td>Sai thứ tự nhánh</td><td>kiểm ≥6.5 trước ≥9</td><td>sắp từ hẹp đến rộng</td></tr>
<tr><td>Thiếu case biên</td><td>n=0, n=1</td><td>test biên</td></tr>
<tr><td>Nối chuỗi không ngoặc</td><td><code>"KQ: " + a + b</code></td><td>bọc <code>(a + b)</code></td></tr>
</table>

<h2>2. Điểm mạnh: compiler giúp bắt</h2>
<div class="callout good">
<b>Lợi thế của Java</b>
Điều kiện bắt buộc boolean → <code>if (x = 5)</code> là lỗi biên dịch (C++ thì không). So sánh sai kiểu cũng bị bắt ngay. Compiler Java như một trợ giáo miễn phí — hãy biên dịch sớm, biên dịch thường xuyên.
</div>

<h2>3. Trình bày sạch</h2>
${codeAuto('java', `// Điều kiện dài → tách biến có tên
boolean hopLe = (1 <= n && n <= 100000) && (n % 2 == 0);
if (hopLe) { ... }`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương điều kiện. Chương 4 là <strong>vòng lặp</strong> — công cụ mạnh nhất của mọi bài HSG: "lặp lại đúng, lặp lại nhanh".
</div>
`
    }
  }
});

const CH4 = {
  '4.1': {
    cpp: {
      title: "Bài 4.1 — Vòng lặp for (lặp biết trước số lần)",
      objectives: ["Hiểu 3 thành phần của for","Duyệt 1..n và 1..n với bước khác 1","Đếm và cộng dồn trong vòng lặp"],
      content: `
<h1>Vòng lặp for — lặp biết trước số lần</h1>

<h2>1. Cú pháp 3 phần</h2>
${codeAuto('cpp', `// for (khởi_tạo; điều_kiện; bước_đi)
for (int i = 1; i <= 5; i++) {
    cout << i << " ";        // 1 2 3 4 5
}`)}
<p>Thứ tự chạy: khởi tạo → kiểm điều kiện → thân → bước đi → kiểm lại → ... Dừng khi điều kiện sai.</p>

<h2>2. Các biến thể hay dùng</h2>
${codeAuto('cpp', `for (int i = 10; i >= 1; i--) ...   // đếm ngược
for (int i = 0; i < n; i += 2) ...  // bước 2: 0, 2, 4...
for (long long i = 1; i <= 1000000; i++) ...  // n lớn: nhớ long long cho biến tích lũy`)}

<h2>3. Hai mẫu kinh điển thi HSG</h2>
${codeAuto('cpp', `// Cộng dồn (tổng 1..n)
long long tong = 0;
for (int i = 1; i <= n; i++) tong += i;

// Đếm (số chia hết cho 3)
int dem = 0;
for (int i = 1; i <= n; i++)
    if (i % 3 == 0) dem++;`)}

<div class="callout bad">
<b>Bẫy off-by-one</b>
<code>i &lt; n</code> lặp n lần (0..n-1), <code>i &lt;= n</code> lặp n+1 lần với i bắt đầu 0. Đếm nhầm 1 đơn vị là toàn bộ bài sai — luôn hỏi: "vòng cuối i bằng mấy?"
</div>

<div class="callout good">
<b>Tối ưu mở đầu</b>
Tổng 1..n không cần vòng lặp: <code>n*(n+1)/2</code> — công thức O(1). Phần lớn bài mất điểm vì thời gian là do lặp những thứ có công thức. Nhận biết điều này từ sớm.
</div>
`
    },
    python: {
      title: "Bài 4.1 — Vòng lặp for với range() trong Python",
      objectives: ["Hiểu range(start, stop, step)","Nhớ stop bị loại trừ (khác C++)","Đếm và cộng dồn"],
      content: `
<h1>Vòng lặp for với range()</h1>

<h2>1. range(start, stop, step)</h2>
<p>Python <code>for</code> không đếm số — nó <strong>duyệt</strong> qua dãy. Muốn lặp theo số, dùng <code>range()</code>:</p>
${codeAuto('python', `for i in range(1, 6):        # 1 2 3 4 5 — STOP (6) KHÔNG nằm trong!
    print(i, end=' ')

for i in range(5):           # 0 1 2 3 4 — bắt đầu 0, đúng n lần
    print(i, end=' ')

for i in range(10, 0, -1):   # 10 9 ... 1 — đếm ngược
    print(i, end=' ')

for i in range(0, 10, 2):    # 0 2 4 6 8 — bước 2
    print(i, end=' ')`)}

<div class="callout bad">
<b>Bẫy số 1: stop bị loại trừ</b>
<code>range(1, 5)</code> cho 1,2,3,4 — KHÔNG có 5. Muốn 1..n thì viết <code>range(1, n+1)</code>. Đây là khác biệt cốt lõi so với C++ <code>for (i=1; i&lt;=5; i++)</code>.
</div>

<h2>2. Hai mẫu kinh điển thi HSG</h2>
${codeAuto('python', `# Cộng dồn
tong = 0
for i in range(1, n + 1):
    tong += i

# Đếm số chia hết cho 3
dem = 0
for i in range(1, n + 1):
    if i % 3 == 0:
        dem += 1`)}

<h2>3. for trực tiếp trên dãy</h2>
${codeAuto('python', `# Python duyệt PHẦN TỬ, không cần chỉ số như C++
for x in [3, 1, 4, 1, 5]:
    print(x, end=' ')
for ch in "Python":
    print(ch, end=' ')`)}

<div class="callout good">
<b>Tối ưu mở đầu</b>
Tổng 1..n có công thức: <code>n*(n+1)//2</code> — O(1). Đếm số chia hết cho 3 trong 1..n: <code>n//3</code> cũng vậy. Python chậm hơn C++, nên tránh vòng lặp thừa còn quan trọng hơn.
</div>
`
    },
    java: {
      title: "Bài 4.1 — Vòng lặp for trong Java (kể cả for-each)",
      objectives: ["Hiểu 3 thành phần của for","Duyệt 1..n, đếm ngược, bước khác 1","for-each cho mảng"],
      content: `
<h1>Vòng lặp for trong Java</h1>

<h2>1. Cú pháp 3 phần — giống hệt C++</h2>
${codeAuto('java', `for (int i = 1; i <= 5; i++) {
    System.out.print(i + " ");
}`)}

<h2>2. Các biến thể</h2>
${codeAuto('java', `for (int i = 10; i >= 1; i--) ...   // đếm ngược
for (int i = 0; i < n; i += 2) ...  // bước 2
long tong = 0;
for (int i = 1; i <= 1000000; i++) tong += i;   // tích lũy dùng long`)}

<h2>3. Hai mẫu kinh điển</h2>
${codeAuto('java', `long tong = 0;
for (int i = 1; i <= n; i++) tong += i;

int dem = 0;
for (int i = 1; i <= n; i++)
    if (i % 3 == 0) dem++;`)}

<h2>4. for-each — duyệt mảng không cần chỉ số</h2>
${codeAuto('java', `int[] a = {3, 1, 4, 1, 5};
for (int x : a) {                 // "với mỗi x trong a"
    System.out.print(x + " ");
}`)}

<div class="callout bad">
<b>Bẫy off-by-one</b>
Giống C++: <code>i &lt; n</code> khác <code>i &lt;= n</code> đúng một vòng. Và khi sửa vòng lặp giữa chừng, kiểm lại điều kiện — lỗi 1 đơn vị không báo lỗi biên dịch.
</div>

<div class="callout good">
<b>Tối ưu mở đầu</b>
Tổng 1..n = <code>n*(n+1)/2</code> (nhớ ép long khi nhân). Java chậm hơn C++ một chút nhưng cùng lớp độ phức tạp — tư duy tránh lặp thừa giống nhau.
</div>
`
    }
  },
  '4.2': {
    cpp: {
      title: "Bài 4.2 — Vòng lặp while (lặp theo điều kiện)",
      objectives: ["Viết while đúng","Tránh vòng lặp vô hạn","Chọn for hay while"],
      content: `
<h1>Vòng lặp while — lặp theo điều kiện</h1>

<h2>1. Cú pháp</h2>
${codeAuto('cpp', `// while (điều_kiện) { thân } — chạy đến khi điều kiện sai
int n; cin >> n;
while (n > 0) {
    cout << n % 10;    // in các chữ số từ cuối lên
    n /= 10;
}`)}

<h2>2. Khi nào dùng while?</h2>
<p><strong>for</strong>: biết trước số lần (duyệt 1..n). <strong>while</strong>: không biết trước — lặp đến khi đạt (trích chữ số, chia 2 liên tục, đọc input đến EOF):</p>
${codeAuto('cpp', `// Đếm số bước chia đôi để về 0
int n; cin >> n;
int buoc = 0;
while (n > 0) {
    n /= 2;
    buoc++;
}
cout << buoc;`)}

<h2>3. Vòng lặp vô hạn — lỗi sống còn</h2>
${codeAuto('cpp', `// SAI: quên n /= 10 — n không đổi, lặp mãi mãi (TLE/timeout)
while (n > 0) {
    cout << n % 10;    // thiếu dòng làm điều kiện tiến đến sai
}`)}

<div class="callout bad">
<b>Quy tắc vòng while</b>
Mỗi vòng lặp phải làm gì đó để điều kiện <strong>tiến về sai</strong>. Kiểm tra: biến trong điều kiện có đổi trong thân không? Không đổi → vô hạn.
</div>

<div class="callout good">
<b>Mẹo debug</b>
Nghi vòng vô hạn: in biến điều kiện mỗi vòng (<code>cerr &lt;&lt; n &lt;&lt; endl;</code>) — thấy nó đứng yên là tìm ra thủ phạm.
</div>
`
    },
    python: {
      title: "Bài 4.2 — Vòng lặp while trong Python",
      objectives: ["Viết while theo điều kiện","Tránh vòng vô hạn","Khi nào dùng while thay for"],
      content: `
<h1>Vòng lặp while trong Python</h1>

<h2>1. Cú pháp</h2>
${codeAuto('python', `# while điều_kiện: — chạy đến khi điều kiện sai
n = int(input())
while n > 0:
    print(n % 10, end='')    # in các chữ số từ cuối lên
    n //= 10                 # chú ý // — chia nguyên!`)}

<h2>2. Khi nào dùng while?</h2>
${codeAuto('python', `# Số bước chia đôi để về 0
n = int(input())
buoc = 0
while n > 0:
    n //= 2
    buoc += 1
print(buoc)

# Tìm số đầu tiên chia hết cho cả 7 và 11 lớn hơn 1000
x = 1001
while x % 7 != 0 or x % 11 != 0:
    x += 1`)}

<h2>3. Vòng lặp vô hạn</h2>
${codeAuto('python', `# SAI: quên n //= 10 — lặp mãi mãi
while n > 0:
    print(n % 10)`)}

<div class="callout bad">
<b>while True + break — mẫu Python đặc trưng</b>
Python dùng <code>while True</code> khi muốn kiểm điều kiện <strong>giữa</strong> vòng (không có do-while như C++):
${codeAuto('python', `while True:
    s = input()
    if s == "STOP":
        break           # thoát vòng lặp
    print("nhan duoc:", s)`)}
</div>

<div class="callout good">
<b>Mẹo debug</b>
Nghi vòng vô hạn: <code>print(x)</code> mỗi vòng — biến đứng yên là thủ phạm. Trong Python vòng vô hạn còn treo cả máy chấm, đừng nộp code chưa test.
</div>
`
    },
    java: {
      title: "Bài 4.2 — Vòng lặp while trong Java",
      objectives: ["Viết while theo điều kiện","Tránh vòng vô hạn","Khi nào dùng while thay for"],
      content: `
<h1>Vòng lặp while trong Java</h1>

<h2>1. Cú pháp</h2>
${codeAuto('java', `int n = sc.nextInt();
while (n > 0) {
    System.out.print(n % 10);
    n /= 10;
}`)}

<h2>2. Khi nào dùng while?</h2>
${codeAuto('java', `// Số bước chia đôi để về 0
int buoc = 0;
while (n > 0) {
    n /= 2;
    buoc++;
}
System.out.println(buoc);

// Tìm số đầu tiên > 1000 chia hết cho cả 7 và 11
int x = 1001;
while (x % 7 != 0 || x % 11 != 0) x++;`)}

<h2>3. Vòng lặp vô hạn</h2>
${codeAuto('java', `// SAI: quên n /= 10 — lặp mãi mãi
while (n > 0) {
    System.out.print(n % 10);
}`)}

<div class="callout bad">
<b>Bẫy riêng của Java: vòng vô hạn + chậm JVM</b>
Vòng vô hạn không chỉ sai — còn tiêu hết time limit của cả bài. Java khởi động chậm hơn, time limit thường x2, nhưng vẫn phải chắc chắn điều kiện while tiến về sai.
</div>

<div class="callout good">
<b>Mẹo debug</b>
<code>System.err.println(n);</code> mỗi vòng để xem biến điều kiện có tiến không — err không làm bẩn output bài nộp.
</div>
`
    }
  },
  '4.3': {
    cpp: {
      title: "Bài 4.3 — do-while: kiểm tra sau",
      objectives: ["Hiểu do-while chạy ít nhất 1 lần","Khi nào dùng do-while","Nhớ dấu ; cuối"],
      content: `
<h1>do-while — kiểm tra sau</h1>

<h2>1. Cú pháp</h2>
<p><code>do-while</code> chạy thân lặp <strong>ít nhất một lần</strong>, rồi mới kiểm tra điều kiện:</p>
${codeAuto('cpp', `int n;
do {
    cout << "Nhap n > 0: ";
    cin >> n;
} while (n <= 0);        // chú ý dấu ; cuối cùng!`)}

<h2>2. Khi nào dùng?</h2>
${codeAuto('cpp', `// Trích chữ số — luôn có ít nhất 1 chữ số
do {
    cout << n % 10;
    n /= 10;
} while (n > 0);
// with n=0: do-while in "0"; while thì không in gì`)}

<div class="callout bad">
<b>Bẫy: khác biệt với n = 0</b>
<code>while (n &gt; 0)</code> với n=0 chạy <strong>0 lần</strong>; <code>do-while</code> chạy <strong>1 lần</strong> dù điều kiện sai ngay. Chọn sai giữa hai loại là mất đúng một trường hợp test.
</div>

<h2>3. Không có do-while? Mô phỏng được</h2>
${codeAuto('cpp', `// Mọi do-while đều viết lại được thành while:
// do { A } while (dk);
A;
while (dk) { A; }`)}

<div class="callout good">
<b>Ghi nhớ</b>
Dân thi C++ dùng do-while hiếm — chủ yếu khi nhập lại dữ liệu hoặc chắc chắn xử lý lần đầu. Nhớ nó tồn tại để đọc code của người khác.
</div>
`
    },
    python: {
      title: "Bài 4.3 — Python không có do-while: while True + break",
      objectives: ["Hiểu do-while là gì","Mô phỏng bằng while True + break","Chú ý khác biệt lần chạy đầu"],
      content: `
<h1>Python không có do-while</h1>

<h2>1. do-while là gì?</h2>
<p>C++/Java có <code>do-while</code>: chạy thân lặp <strong>ít nhất một lần</strong> rồi mới kiểm điều kiện. Python <strong>không có</strong> cấu trúc này — nhưng mô phỏng được chuẩn xác:</p>
${codeAuto('python', `# C++: do { A } while (dk);
while True:
    # A — thân lặp
    s = input("Nhap STOP de dung: ")
    if s == "STOP" or s != "":
        pass
    if s == "STOP":
        break           # thay cho điều kiện while`)}

<h2>2. Mẫu chuẩn: nhập đến khi hợp lệ</h2>
${codeAuto('python', `while True:
    n = int(input())
    if n > 0:
        break
print("Ban nhap:", n)`)}

<div class="callout bad">
<b>Bẫy: while chạy 0 lần vs while True chạy ≥1 lần</b>
<code>while (n &gt; 0)</code> với n=0: không chạy gì. <code>while True</code> + break: luôn chạy lần đầu. Khi dịch code C++ sang Python, kiểm tra trường hợp n=0 xem logic lần đầu có cần thiết không.
</div>

<h2>3. Trích chữ số — đã có for hay hơn</h2>
${codeAuto('python', `# Python xử lý xâu: đổi số sang chuỗi là xong
s = str(n)
for ch in reversed(s):
    print(ch, end='')`)}

<div class="callout good">
<b>Ghi nhớ</b>
Thiếu do-while không phải thiếu — Python có <code>while True + break</code> đạt cùng hiệu quả, thậm chí rõ ràng hơn (điều kiện thoát nằm giữa thân, không phải dưới cùng).
</div>
`
    },
    java: {
      title: "Bài 4.3 — do-while trong Java",
      objectives: ["Viết do-while đúng","Hiểu khác biệt lần chạy đầu","Nhớ dấu ; cuối"],
      content: `
<h1>do-while trong Java</h1>

<h2>1. Cú pháp</h2>
${codeAuto('java', `int n;
do {
    System.out.print("Nhap n > 0: ");
    n = sc.nextInt();
} while (n <= 0);        // chú ý dấu ; cuối cùng!`)}

<h2>2. Khi nào dùng?</h2>
${codeAuto('java', `// Trích chữ số — luôn có ít nhất 1 chữ số
do {
    System.out.print(n % 10);
    n /= 10;
} while (n > 0);
// n=0: do-while in "0"; while thì không in gì`)}

<div class="callout bad">
<b>Bẫy: khác biệt với n = 0</b>
<code>while (n &gt; 0)</code> với n=0: chạy 0 lần. <code>do-while</code>: chạy 1 lần dù điều kiện sai ngay. Một trường hợp test khác biệt — chọn cấu trúc theo yêu cầu đề.
</div>

<h2>3. Nhập đến khi hợp lệ</h2>
${codeAuto('java', `// Mẫu nhập lại cho đến khi hợp lệ — ứng dụng phổ biến nhất
int n;
do {
    n = sc.nextInt();
} while (n <= 0);`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java giữ nguyên do-while của C++. Dân thi dùng hiếm nhưng phải đọc hiểu — đề đôi khi cho sẵn code do-while để sửa lỗi.
</div>
`
    }
  }
};


Object.assign(CH4, {
  '4.4': {
    cpp: {
      title: "Bài 4.4 — break & continue: điều khiển vòng lặp",
      objectives: ["Dùng break thoát sớm","Dùng continue bỏ qua vòng hiện tại","Nhận diện bài nào cần early exit"],
      content: `
<h1>break &amp; continue</h1>

<h2>1. break — thoát hẳn vòng lặp</h2>
${codeAuto('cpp', `// Tìm số đầu tiên chia hết cho cả 3 và 7
for (int i = 1; i <= 1000; i++) {
    if (i % 3 == 0 && i % 7 == 0) {
        cout << i;      // 21
        break;          // tìm thấy rồi — dừng, đừng lặp thừa
    }
}`)}

<h2>2. continue — bỏ qua vòng hiện tại</h2>
${codeAuto('cpp', `// In các số KHÔNG chia hết cho 3
for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;   // nhảy xuống vòng sau
    cout << i << " ";           // 1 2 4 5 7 8 10
}`)}

<div class="callout bad">
<b>break chỉ thoát MỘT tầng</b>
Vòng lặp lồng nhau: <code>break</code> trong vòng trong chỉ thoát vòng trong, vòng ngoài vẫn chạy. Muốn thoát cả hai, dùng biến cờ hoặc <code>goto</code> (không khuyến khích).
</div>

<h2>3. Early exit — tiết kiệm thời gian thi</h2>
${codeAuto('cpp', `// Kiểm tra n có số nguyên tố — dừng khi tìm được ước
bool ngto = true;
if (n < 2) ngto = false;
for (int i = 2; (long long)i * i <= n; i++) {
    if (n % i == 0) { ngto = false; break; }   // break ở đây biến O(√n) thành nhanh hơn nhiều trong thực tế
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>break</code> = "xong việc rồi, dừng"; <code>continue</code> = "cái này bỏ qua, qua cái tiếp". Hai từ này xuất hiện trong gần mọi bài thi có vòng lặp tìm kiếm.
</div>
`
    },
    python: {
      title: "Bài 4.4 — break & continue trong Python (kèm else của for)",
      objectives: ["Dùng break/continue","Biết for-else đặc trưng Python","Early exit khi tìm kiếm"],
      content: `
<h1>break &amp; continue trong Python</h1>

<h2>1. break — thoát hẳn vòng lặp</h2>
${codeAuto('python', `# Số đầu tiên chia hết cho cả 3 và 7
for i in range(1, 1001):
    if i % 3 == 0 and i % 7 == 0:
        print(i)        # 21
        break`)}

<h2>2. continue — bỏ qua vòng hiện tại</h2>
${codeAuto('python', `for i in range(1, 11):
    if i % 3 == 0:
        continue
    print(i, end=' ')   # 1 2 4 5 7 8 10`)}

<h2>3. for-else — chỉ Python có!</h2>
${codeAuto('python', `# else chạy khi vòng lặp KẾT THÚC KHÔNG GĂNG break
for i in range(2, int(n**0.5) + 1):
    if n % i == 0:
        print("hop so")
        break
else:
    print("nguyen to")   # không tìm thấy ước nào → nguyên tố`)}

<div class="callout bad">
<b>for-else dễ nhầm</b>
<code>else</code> của for KHÔNG phải "nếu vòng lặp sai" — nó là "nếu vòng lặp chạy hết mà chưa break". Đây là tính năng gây tranh cãi nhất Python; không thích có thể dùng biến cờ như C++ — but nhớ nó khi đọc code người khác.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Tư duy early exit giống mọi ngôn ngữ: tìm thấy là dừng. Python chậm hơn C++ nên <code>break</code> đúng chỗ tiết kiệm thời gian rõ rệt hơn.
</div>
`
    },
    java: {
      title: "Bài 4.4 — break & continue trong Java (kèm nhãn label)",
      objectives: ["Dùng break/continue","Nhãn label thoát vòng lồng","Early exit khi tìm kiếm"],
      content: `
<h1>break &amp; continue trong Java</h1>

<h2>1. break / continue cơ bản — giống C++</h2>
${codeAuto('java', `for (int i = 1; i <= 1000; i++) {
    if (i % 3 == 0 && i % 7 == 0) {
        System.out.println(i);   // 21
        break;
    }
}

for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;
    System.out.print(i + " ");
}`)}

<h2>2. Nhãn (label) — thoát vòng lồng, chỉ Java/C++ có sạch</h2>
${codeAuto('java', `outer:                       // nhãn đặt TRƯỚC vòng ngoài
for (int i = 1; i <= 10; i++) {
    for (int j = 1; j <= 10; j++) {
        if (i * j == 42) {
            System.out.println(i + " x " + j);
            break outer;     // thoát CẢ HAI vòng
        }
    }
}`)}

<div class="callout bad">
<b>break thường chỉ thoát một tầng</b>
Không nhãn: break trong vòng trong chỉ thoát vòng trong. C++ không có nhãn sạch (phải goto/flag), Python cũng phải dùng cờ — Java giải quyết gọn với <code>break outer;</code>.
</div>

<h2>3. Early exit kiểm nguyên tố</h2>
${codeAuto('java', `boolean ngto = n >= 2;
for (int i = 2; (long) i * i <= n; i++) {
    if (n % i == 0) { ngto = false; break; }
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Nhãn tên tùy ý (<code>outer:</code>) — dùng tiết chế, chỉ khi thật sự cần thoát lồng. Phần lớn bài thi chỉ cần break/continue thường.
</div>
`
    }
  },
  '4.5': {
    cpp: {
      title: "Bài 4.5 — Vòng lặp lồng nhau (nested loops)",
      objectives: ["Viết 2 vòng lồng","Nhận diện tổng số lần lặp","Bài kinh điển: tam giác sao, bảng cửu chương"],
      content: `
<h1>Vòng lặp lồng nhau</h1>

<h2>1. Cú pháp — vòng trong chạy hết mỗi bước vòng ngoài</h2>
${codeAuto('cpp', `// Vòng ngoài i: 1..3 — vòng trong j: chạy đủ 1..3 mỗi lần
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        cout << i << "," << j << " ";
    }
    cout << endl;    // xuống dòng SAU vòng trong (ngoài nó)
}
// 1,1 1,2 1,3
// 2,1 2,2 2,3
// 3,1 3,2 3,3`)}

<h2>2. Tổng số lần lặp = tích</h2>
<p>3×3 = 9 lần. Với n=1000 và vòng trong n bước: 10⁶ lần — vẫn OK. 10⁹ lần là chậm — luôn tính tổng số lần lặp trước khi nộp!</p>

<h2>3. Bài kinh điển</h2>
${codeAuto('cpp', `// Tam giác sao kích thước n
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) cout << "*";
    cout << endl;
}
// Bảng cửu chương
for (int i = 2; i <= 9; i++)
    for (int j = 1; j <= 10; j++)
        cout << i << " x " << j << " = " << i * j << endl;`)}

<div class="callout bad">
<b>Bẫy: cout/endl sai vị trí</b>
Xuống dòng phải nằm <strong>ngoài vòng trong</strong> (dưới nó, trong vòng ngoài). Đặt vào trong là mỗi sao một dòng — một lỗi test-case đầu tiên luôn bắt được.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Biến vòng trong dùng tên khác vòng ngoài (i/j hoặc i/k). Hai vòng dùng chung biến i là lỗi biên dịch (khai báo lại) hoặc logic sai.
</div>
`
    },
    python: {
      title: "Bài 4.5 — Vòng lặp lồng nhau trong Python",
      objectives: ["Viết 2 vòng lồng với thụt lề 2 tầng","Tính tổng số lần lặp","Tam giác sao, bảng cửu chương"],
      content: `
<h1>Vòng lặp lồng nhau trong Python</h1>

<h2>1. Cú pháp — thụt lề 2 tầng</h2>
${codeAuto('python', `for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i},{j}", end=' ')
    print()                    # xuống dòng NGOÀI vòng trong`)}

<h2>2. Tổng số lần lặp = tích</h2>
<p>3×3 = 9 lần. Python chậm hơn C++ khoảng 30-100 lần — với n=10⁴, hai vòng lồng là 10⁸ lần: <strong>C++ chạy được, Python chết</strong>. Luôn tính tổng số lần lặp và tìm cách giảm (công thức, set, early exit) trước khi nộp.</p>

<h2>3. Bài kinh điển</h2>
${codeAuto('python', `# Tam giác sao
for i in range(1, n + 1):
    print('*' * i)             # nhân chuỗi — 1 dòng thay vòng trong!

# Bảng cửu chương
for i in range(2, 10):
    for j in range(1, 11):
        print(f"{i} x {j} = {i*j}")`)}

<div class="callout good">
<b>Ưu điểm Python</b>
<code>'*' * i</code> (nhân chuỗi) và <code>end=' '</code> thay thế nhiều vòng trong — code thi ngắn hơn C++ rõ rệt. Nhưng phải hiểu vòng lồng cơ bản trước khi rút gọn.
</div>

<div class="callout bad">
<b>Bẫy: print() xuống dòng sai chỗ</b>
<code>print()</code> trống là xuống dòng — phải nằm <strong>ngoài vòng trong</strong> (thụt lề bằng vòng ngoài). Sẽ sai đề ngay nếu thụt thêm 1 tầng.
</div>
`
    },
    java: {
      title: "Bài 4.5 — Vòng lặp lồng nhau trong Java",
      objectives: ["Viết 2 vòng lồng","Tính tổng số lần lặp","Tam giác sao, bảng cửu chương"],
      content: `
<h1>Vòng lặp lồng nhau trong Java</h1>

<h2>1. Cú pháp</h2>
${codeAuto('java', `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        System.out.print(i + "," + j + " ");
    }
    System.out.println();      // xuống dòng NGOÀI vòng trong
}`)}

<h2>2. Tổng số lần lặp = tích</h2>
<p>n=10⁵ với vòng trong n bước: 10¹⁰ lần — <strong>chết ở mọi ngôn ngữ</strong>. Java chậm hơn C++ khoảng 2-5 lần với vòng lặp thuần; JVM khởi động thêm ~0.2s. Tính trước tổng số lần lặp là kỹ năng bắt buộc.</p>

<h2>3. Bài kinh điển</h2>
${codeAuto('java', `// Tam giác sao
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) System.out.print("*");
    System.out.println();
}

// Bảng cửu chương
for (int i = 2; i <= 9; i++)
    for (int j = 1; j <= 10; j++)
        System.out.println(i + " x " + j + " = " + i * j);`)}

<div class="callout bad">
<b>Bẫy tốc độ in</b>
<code>System.out.println</code> in từng dòng với output lớn (10⁵ dòng) là chậm. Mẹo dân thi: gom chuỗi bằng <code>StringBuilder</code> rồi in một lần cuối bài:
${codeAuto('java', `StringBuilder sb = new StringBuilder();
for (int i = 1; i <= n; i++) sb.append('*' > 0 ? "" : "");
System.out.print(sb);`)}
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Biến vòng trong tên khác vòng ngoài. Xử lý output lớn bằng StringBuilder — học kỹ ở bài in hàng loạt của chương này.
</div>
`
    }
  },
  '4.6': {
    cpp: {
      title: "Bài 4.6 — Đếm số lần lặp & tối ưu vòng lặp",
      objectives: ["Tính độ phức tạp vòng lặp","Nhận diện vòng lặp chậm","Các kỹ thuật tối ưu cơ bản"],
      content: `
<h1>Đếm số lần lặp &amp; tối ưu</h1>

<h2>1. Đếm nhanh tổng số lần lặp</h2>
<table>
<tr><th>Vòng lặp</th><th>Số lần</th><th>với n = 10⁵</th></tr>
<tr><td><code>for (i=1..n)</code></td><td>n</td><td>10⁵ — OK</td></tr>
<tr><td>Hai vòng lồng n×n</td><td>n²</td><td>10¹⁰ — CHẾT</td></tr>
<tr><td>Vòng trong i từ 1 đến i</td><td>n²/2</td><td>vẫn chết</td></tr>
<tr><td><code>while (n /= 2)</code></td><td>log₂n</td><td>~17 — cực nhanh</td></tr>
</table>
<p>Quy tắc thực hành: máy chấm ~10⁸ phép/giây (C++). Đếm tổng lần lặp, nếu vượt 10⁸ là phải nghĩ cách khác.</p>

<h2>2. Ba kỹ thuật tối ưu phổ biến</h2>
${codeAuto('cpp', `// 1. Thay vòng lặp bằng công thức (O(n) → O(1))
long long s = 1LL * n * (n + 1) / 2;    // tổng 1..n

// 2. Cắt sớm — break khi đã chắc chắn
for (int i = 2; i * i <= n; i++)        // duyệt tới √n thay vì n
    if (n % i == 0) { cout << "hop so"; return 0; }

// 3. Tránh tính lặp lại — giá trị không đổi để NGOÀI vòng
int m = n / 2;                          // n/2 tính 1 lần
for (int i = 1; i <= m; i++) ...`)}

<div class="callout bad">
<b>Bẫy: i*i tràn khi n gần 10⁹</b>
<code>int i</code> với n=2×10⁹: i*i vượt int. Ép: <code>(long long)i * i &lt;= n</code>. Đây là bẫy ẩn khi kiểm số nguyên tố.
</div>

<h2>3. Tư duy thi HSG</h2>
<p>Đọc đề → xem giới hạn n → tính số phép cần → chọn giải pháp. n ≤ 10⁶: vòng đơn OK. n ≤ 10⁵ với cặp: cần sắp xếp/two pointers. n ≤ 10⁹: bắt buộc công thức/đếm nhanh. Học nội dung này trước khi code, không phải sau khi TLE.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương vòng lặp — trái tim của thuật toán. Chương 5: <strong>mảng</strong> — nơi dữ liệu bắt đầu có tổ chức.
</div>
`
    },
    python: {
      title: "Bài 4.6 — Đếm số lần lặp & tối ưu vòng lặp (Python)",
      objectives: ["Tính độ phức tạp vòng lặp","Nhận diện giới hạn Python","Tối ưu bằng công thức và cấu trúc sẵn"],
      content: `
<h1>Đếm số lần lặp &amp; tối ưu (Python)</h1>

<h2>1. Python chậm hơn — ngưỡng thấp hơn</h2>
<table>
<tr><th>Tổng lần lặp</th><th>C++</th><th>Python</th></tr>
<tr><td>10⁶</td><td>~0.01s</td><td>~0.3s — OK</td></tr>
<tr><td>10⁷</td><td>~0.1s</td><td>~3s — nguy hiểm</td></tr>
<tr><td>10⁸</td><td>~1s</td><td>chết — phải tối ưu</td></tr>
</table>
<p>Python chậm ~30-100 lần C++ với vòng lặp thuần. Nghĩa là bài C++ chạy 10⁸ phép, Python phải giảm còn 10⁶ hoặc dùng PyPy.</p>

<h2>2. Ba kỹ thuật tối ưu</h2>
${codeAuto('python', `# 1. Công thức thay vòng lặp
s = n * (n + 1) // 2                    # tổng 1..n — O(1)

# 2. Cắt sớm
for i in range(2, int(n**0.5) + 1):     # duyệt tới √n
    if n % i == 0:
        print("hop so")
        break

# 3. Dùng cấu trúc sẵn (C-implemented) — nhanh hơn for thuần
print(sum(range(1, n + 1)))             # sum nội bộ, nhanh hơn tong += i
print(n // 3)                           # đếm số chia hết cho 3 — không cần lặp!`)}

<div class="callout good">
<b>Ưu thế Python</b>
<code>sum()</code>, <code>max()</code>, <code>min()</code>, <code>sorted()</code> được viết bằng C bên trong — nhanh hơn vòng for Python tự viết nhiều lần. Ưu tiên hàm dựng sẵn thay for thủ công.
</div>

<h2>3. Tư duy thi HSG</h2>
<p>Đọc đề → xem n → tính số phép → chọn giải pháp. Python cho phép n ≤ 10⁶ vòng đơn, n ≤ 10⁴ hai vòng lồng. n lớn hơn: công thức, prefix sum, hash (set/dict) — nội dung các chương sau.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương vòng lặp. Chương 5: <strong>mảng</strong> — nơi dữ liệu bắt đầu có tổ chức.
</div>
`
    },
    java: {
      title: "Bài 4.6 — Đếm số lần lặp & tối ưu vòng lặp (Java)",
      objectives: ["Tính độ phức tạp","Nhận diện giới hạn Java","StringBuilder cho output lớn"],
      content: `
<h1>Đếm số lần lặp &amp; tối ưu (Java)</h1>

<h2>1. Ngưỡng của Java</h2>
<table>
<tr><th>Tổng lần lặp</th><th>C++</th><th>Java</th></tr>
<tr><td>10⁷</td><td>~0.05s</td><td>~0.3s — OK</td></tr>
<tr><td>10⁸</td><td>~0.5s</td><td>~2-3s — tùy limit</td></tr>
<tr><td>10⁹</td><td>~5s</td><td>chết — phải tối ưu</td></tr>
</table>
<p>Java chậm hơn C++ ~2-5 lần với vòng lặp thuần + JVM khởi động ~0.2s. Máy chấm thường cho Java thời gian ×2 — nhưng đừng dựa vào đó.</p>

<h2>2. Ba kỹ thuật tối ưu</h2>
${codeAuto('java', `// 1. Công thức thay vòng lặp
long s = (long) n * (n + 1) / 2;

// 2. Cắt sớm
for (int i = 2; (long) i * i <= n; i++)
    if (n % i == 0) { System.out.println("hop so"); return; }

// 3. Output lớn: StringBuilder thay println từng dòng
StringBuilder sb = new StringBuilder();
for (int i = 0; i < n; i++) sb.append(a[i]).append(' ');
System.out.print(sb);     // in 1 lần — nhanh hơn println từng dòng 10-50 lần`)}

<div class="callout bad">
<b>println từng dòng là kẻ giết bài Java</b>
Output 10⁵ dòng: <code>System.out.println</code> mỗi dòng có thể mất >1s riêng vì xả bộ đệm. <strong>Luôn</strong> dùng StringBuilder khi output lớn — kinh nghiệm sống còn cho thi Java.
</div>

<h2>3. Tư duy thi</h2>
<p>n ≤ 10⁶ vòng đơn OK; n ≤ 10⁴ hai vòng lồng. Trên đó: công thức, two pointers, cấu trúc dữ liệu. Đếm số phép TRƯỚC khi code — quen dần sẽ nhìn đề là biết.</p>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương vòng lặp. Chương 5: <strong>mảng</strong> — nơi dữ liệu bắt đầu có tổ chức.
</div>
`
    }
  }
});

const CH5 = {
  '5.1': {
    cpp: {
      title: "Bài 5.1 — Mảng 1 chiều: khai báo & truy cập",
      objectives: ["Khai báo mảng, hiểu chỉ số từ 0","Truy cập phần tử theo chỉ số","Khai báo kích thước lớn cho thi"],
      content: `
<h1>Mảng 1 chiều — khai báo &amp; truy cập</h1>

<h2>1. Khai báo &amp; chỉ số từ 0</h2>
${codeAuto('cpp', `int a[5] = {3, 1, 4, 1, 5};   // a[0]=3, a[1]=1, ..., a[4]=5
cout << a[0];                 // phần tử ĐẦU TIÊN là a[0]
cout << a[4];                 // phần tử CUỐI
cout << a[5];                 // SAI — ngoài phạm vi (undefined behavior!)`)}

<h2>2. Nhập mảng từ bàn phím</h2>
${codeAuto('cpp', `int n, a[100005];             // kích thước hơi lớn hơn đề cho — an toàn
cin >> n;
for (int i = 0; i < n; i++) cin >> a[i];   // nhập n phần tử`)}

<div class="callout bad">
<b>Bẫy: khai báo mảng sau n?</b>
<code>int n; cin &gt;&gt; n; int a[n];</code> — mảng kích thước động cục bộ KHÔNG chuẩn C++ và có thể nổ stack. Quy ước thi HSG: khai báo mảng <strong>cố định lớn</strong> toàn cục (100005, 1000005) trước main.
</div>

<h2>3. Mảng toàn cục tự khởi tạo 0</h2>
${codeAuto('cpp', `int d[1000005];               // toàn cục: TẤT CẢ = 0 tự động
int main() {
    int x = 7; d[x] = 1;      // đánh dấu số 7 xuất hiện
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mảng C++ không tự biết kích thước — <strong>bạn</strong> phải nhớ n và duyệt đúng phạm vi. Truy cập ngoài phạm vi không báo lỗi nhưng gây kết quả sai ngẫu nhiên — thứ kinh dị nhất để debug.
</div>
`
    },
    python: {
      title: "Bài 5.1 — Danh sách (list) trong Python",
      objectives: ["Khai báo list, chỉ số từ 0","Chỉ số âm và cắt slice","List tự lớn — không khai báo trước"],
      content: `
<h1>List — mảng của Python</h1>

<h2>1. Khai báo &amp; truy cập</h2>
${codeAuto('python', `a = [3, 1, 4, 1, 5]
print(a[0])        # 3 — phần tử đầu
print(a[-1])       # 5 — phần tử CUỐI (chỉ số âm!)
print(len(a))      # 5 — list tự biết độ dài`)}

<div class="callout good">
<b>Khác C++ to</b>
Python list <strong>tự biết độ dài</strong> (<code>len(a)</code>), tự phóng to khi thêm phần tử, có chỉ số âm (-1 là cuối). Không cần khai báo kích thước lớn như C++.
</div>

<h2>2. Slice — cắt list</h2>
${codeAuto('python', `a = [10, 20, 30, 40, 50]
print(a[1:3])      # [20, 30] — từ chỉ số 1 đến 2 (3 loại trừ)
print(a[:2])       # [10, 20] — đầu đến 2
print(a[2:])       # [30, 40, 50] — từ 2 đến cuối
print(a[::-1])     # đảo ngược cả list — một dòng!`)}

<h2>3. Thêm/xóa phần tử</h2>
${codeAuto('python', `ds = []
ds.append(7)        # thêm cuối — tương đương push_back
ds.append(3)
ds.insert(0, 9)     # chèn vào đầu vị trí 0
ds.pop()            # xóa & lấy phần tử cuối
ds.remove(3)        # xóa phần tử có GIÁ TRỊ 3 (lần đầu gặp)
print(ds)           # [9, 7]`)}

<div class="callout bad">
<b>Bẫy: copy list</b>
<code>b = a</code> KHÔNG copy — b và a trỏ CÙNG list, sửa b là a đổi theo! Copy thật: <code>b = a.copy()</code> hoặc <code>b = a[:]</code>.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Đề cho "mảng n số" → Python: đọc <code>a = list(map(int, input().split()))</code> là xong — một dòng thay vòng nhập của C++.
</div>
`
    },
    java: {
      title: "Bài 5.1 — Mảng trong Java: khai báo & truy cập",
      objectives: ["Khai báo mảng, chỉ số từ 0","length và for-each","Mảng ArrayList linh hoạt hơn"],
      content: `
<h1>Mảng trong Java</h1>

<h2>1. Khai báo &amp; truy cập</h2>
${codeAuto('java', `int[] a = {3, 1, 4, 1, 5};
System.out.println(a[0]);        // 3
System.out.println(a[4]);        // 5 — phần tử cuối
System.out.println(a.length);    // 5 — mảng tự biết độ dài`)}

<h2>2. Nhập mảng</h2>
${codeAuto('java', `int n = sc.nextInt();
int[] a = new int[n];            // cấp phát n phần tử, mặc định 0
for (int i = 0; i < n; i++) a[i] = sc.nextInt();`)}

<div class="callout bad">
<b>Truy cập ngoài phạm vi → exception</b>
<code>a[n]</code> với mảng n phần tử ném <code>ArrayIndexOutOfBoundsException</code> ngay — dừng chương trình. Khác C++ (sai ngầm không báo) — Java "to" hơn nhưng bắt lỗi sớm hơn.
</div>

<h2>3. ArrayList — mảng tự lớn</h2>
${codeAuto('java', `import java.util.ArrayList;

ArrayList<Integer> ds = new ArrayList<>();
ds.add(7);              // thêm cuối
ds.add(3);
ds.add(0, 9);           // chèn vị trí 0
ds.remove(ds.size() - 1);   // xóa cuối
System.out.println(ds.get(0) + " " + ds.size());`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mảng thường (<code>int[]</code>) cho bài thi tốc độ; ArrayList khi cần thêm/xóa linh hoạt. Lưu ý ArrayList<Integer> là đối tượng (chậm hơn int[] và tốn bộ nhớ).
</div>
`
    }
  },
  '5.2': {
    cpp: {
      title: "Bài 5.2 — Duyệt mảng: tổng, max, min, đếm",
      objectives: ["Viết 3 mẫu duyệt kinh điển","Khởi tạo max/min đúng cách","Đếm theo điều kiện"],
      content: `
<h1>Duyệt mảng — tổng, max, min, đếm</h1>

<h2>1. Tổng &amp; trung bình</h2>
${codeAuto('cpp', `long long tong = 0;          // tổng có thể lớn → long long từ đầu
for (int i = 0; i < n; i++) tong += a[i];
cout << tong;`)}

<h2>2. Max &amp; min — khởi tạo đúng cách</h2>
${codeAuto('cpp', `int mx = a[0], mn = a[0];    // khởi tạo = phần tử ĐẦU TIÊN (chuẩn nhất)
for (int i = 1; i < n; i++) {
    if (a[i] > mx) mx = a[i];
    if (a[i] < mn) mn = a[i];
}`)}

<div class="callout bad">
<b>Bẫy: khởi tạo mx = 0</b>
Nếu mảng toàn số âm, mx=0 vẫn là 0 cuối bài — sai. Khởi tạo <code>mx = a[0]</code> hoặc <code>mx = -1e9</code> (rất nhỏ). Đề số nguyên âm luôn phải chú ý điểm này.
</div>

<h2>3. Đếm theo điều kiện</h2>
${codeAuto('cpp', `// Đếm số chẵn và vị trí của max
int demChan = 0, vtMax = 0;
for (int i = 0; i < n; i++) {
    if (a[i] % 2 == 0) demChan++;
    if (a[i] > a[vtMax]) vtMax = i;    // giữ chỉ số thay vì giá trị
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cần <strong>giá trị</strong> max → lưu mx; cần <strong>vị trí</strong> → lưu chỉ số vtMax. Đề thường hỏi vị trí — đọc đề kĩ trước khi code.
</div>
`
    },
    python: {
      title: "Bài 5.2 — Duyệt list: tổng, max, min, đếm (Python)",
      objectives: ["sum/max/min dựng sẵn","Duyệt phần tử và duyệt kèm chỉ số (enumerate)","Đếm với điều kiện"],
      content: `
<h1>Duyệt list trong Python</h1>

<h2>1. Có sẵn — không cần viết vòng lặp</h2>
${codeAuto('python', `a = [3, -1, 4, -1, 5]
print(sum(a))        # 10 — tổng
print(max(a))        # 5
print(min(a))        # -1
print(a.count(-1))   # 2 — đếm giá trị cụ thể`)}

<h2>2. Duyệt phần tử &amp; duyệt kèm chỉ số</h2>
${codeAuto('python', `for x in a:                     # duyệt GIÁ TRỊ — cách chuẩn Python
    print(x, end=' ')

for i, x in enumerate(a):       # duyệt cả chỉ số lẫn giá trị
    if x == max(a):
        print("max o vi tri", i)`)}

<div class="callout bad">
<b>Tránh duyệt theo range(len(a))</b>
C++-người mới hay viết <code>for i in range(len(a)): print(a[i])</code> — chạy được nhưng không "Pythonic". Chỉ dùng range khi thật sự cần chỉ số.
</div>

<h2>3. Đếm theo điều kiện &amp; vị trí max</h2>
${codeAuto('python', `dem_chan = sum(1 for x in a if x % 2 == 0)   # generator — đếm 1 dòng
vt_max = a.index(max(a))                      # vị trí phần tử max đầu tiên`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>sum/max/min/index/count</code> là "vũ khí" giúp code Python thi ngắn hơn C++ gấp đôi ở các bài duyệt cơ bản. Biết chúng tồn tại, dùng đúng lúc.
</div>
`
    },
    java: {
      title: "Bài 5.2 — Duyệt mảng: tổng, max, min, đếm (Java)",
      objectives: ["Ba mẫu duyệt kinh điển","Khởi tạo max/min đúng","Duyệt for-each"],
      content: `
<h1>Duyệt mảng trong Java</h1>

<h2>1. Tổng &amp; trung bình</h2>
${codeAuto('java', `long tong = 0;
for (int i = 0; i < n; i++) tong += a[i];
System.out.println(tong);`)}

<h2>2. Max &amp; min</h2>
${codeAuto('java', `int mx = a[0], mn = a[0];
for (int i = 1; i < n; i++) {
    if (a[i] > mx) mx = a[i];
    if (a[i] < mn) mn = a[i];
}
// Hoặc dùng thư viện (mảng int[] phải chuyển):
mx = Arrays.stream(a).max().getAsInt();`)}

<div class="callout bad">
<b>Bẫy: khởi tạo mx = 0 với mảng toàn số âm</b>
Khởi tạo <code>mx = a[0]</code> hoặc <code>mx = Integer.MIN_VALUE</code>. Lỗi này C++/Java giống hệt nhau — hai lần chạy test số âm sẽ bắt được.
</div>

<h2>3. for-each khi không cần chỉ số</h2>
${codeAuto('java', `int demChan = 0;
for (int x : a) {                 // sạch hơn a[i]
    if (x % 2 == 0) demChan++;
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cần vị trí max → duyệt bằng chỉ số; chỉ cần giá trị → for-each. Streams (<code>Arrays.stream</code>) gọn nhưng chậm hơn vòng thường trong thi — dùng vòng thường cho bài thời gian gắt.
</div>
`
    }
  },
  '5.3': {
    cpp: {
      title: "Bài 5.3 — Đảo ngược & kỹ thuật hai con trỏ",
      objectives: ["Đảo mảng bằng cách đổi chỗ đối xứng","Kỹ thuật two pointers","Kết hợp với kiểm tra đối xứng"],
      content: `
<h1>Đảo ngược &amp; hai con trỏ</h1>

<h2>1. Đảo ngược mảng</h2>
${codeAuto('cpp', `// Đổi chỗ phần tử đối xứng qua tâm — chỉ cần n/2 bước
for (int i = 0; i < n / 2; i++) {
    int t = a[i];
    a[i] = a[n - 1 - i];
    a[n - 1 - i] = t;
}
// C++ có sẵn: reverse(a, a + n);  (thư viện <algorithm>)`)}

<h2>2. Hai con trỏ từ hai đầu — kỹ thuật vàng</h2>
${codeAuto('cpp', `// Kiểm tra mảng có đối xứng (palindrome) không
int l = 0, r = n - 1;
bool doiXung = true;
while (l < r) {
    if (a[l] != a[r]) { doiXung = false; break; }
    l++; r--;
}`)}

<h2>3. Hai con trỏ cùng chiều</h2>
${codeAuto('cpp', `// Xóa số âm: giữ các số dồn về đầu
int k = 0;                      // k = vị trí ghi tiếp theo
for (int i = 0; i < n; i++)
    if (a[i] >= 0) a[k++] = a[i];
// giờ k = số phần tử hợp lệ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Two pointers biến nhiều bài O(n²) thành O(n): đối xứng, tách chẵn lẻ, tìm cặp có tổng S (mảng đã sắp xếp). Nhận dạng: mảng CÓ THỨ TỰ hoặc cần quét từ 2 đầu.
</div>
`
    },
    python: {
      title: "Bài 5.3 — Đảo ngược & hai con trỏ (Python)",
      objectives: ["Đảo list bằng slice/reverse","Two pointers từ hai đầu","Kiểm tra palindrome"],
      content: `
<h1>Đảo ngược &amp; hai con trỏ (Python)</h1>

<h2>1. Đảo ngược — Python has built-in</h2>
${codeAuto('python', `a = [1, 2, 3, 4, 5]
a.reverse()            # đảo tại chỗ
b = a[::-1]            # bản đảo MỚI — không đụng a
list(reversed(a))      # cách khác, trả iterator`)}

<h2>2. Hai con trỏ từ hai đầu</h2>
${codeAuto('python', `# Kiểm tra đối xứng
l, r = 0, n - 1
doi_xung = True
while l < r:
    if a[l] != a[r]:
        doi_xung = False
        break
    l += 1
    r -= 1`)}

<h2>3. Python còn gọn hơn nữa</h2>
${codeAuto('python', `# Palindrome 1 dòng:
print(a == a[::-1])
# Tìm cặp có tổng S trong mảng đã sắp:
a.sort()
l, r = 0, n - 1
while l < r:
    t = a[l] + a[r]
    if t == S: print(a[l], a[r]); break
    elif t < S: l += 1
    else: r -= 1`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>a[::-1]</code> và <code>a == a[::-1]</code> là những pha "ăn gian" đẹp nhất Python. Nhưng thuật toán two pointers vẫn phải hiểu — bài toán phức (tìm cặp, tách dãy) slice không giải được.
</div>
`
    },
    java: {
      title: "Bài 5.3 — Đảo ngược & hai con trỏ (Java)",
      objectives: ["Đảo mảng thủ công và bằng thư viện","Two pointers từ hai đầu","Kiểm tra đối xứng"],
      content: `
<h1>Đảo ngược &amp; hai con trỏ (Java)</h1>

<h2>1. Đảo ngược</h2>
${codeAuto('java', `// Thủ công — đổi chỗ đối xứng
for (int i = 0; i < n / 2; i++) {
    int t = a[i];
    a[i] = a[n - 1 - i];
    a[n - 1 - i] = t;
}
// Thư viện cho mảng int[]:
// không có reverse trực tiếp — dùng vòng thủ công, hoặc ArrayList + Collections.reverse`)}

<h2>2. Hai con trỏ từ hai đầu</h2>
${codeAuto('java', `int l = 0, r = n - 1;
boolean doiXung = true;
while (l < r) {
    if (a[l] != a[r]) { doiXung = false; break; }
    l++;
    r--;
}`)}

<h2>3. Hai con trỏ cùng chiều</h2>
${codeAuto('java', `// Dồn các số >= 0 về đầu mảng
int k = 0;
for (int i = 0; i < n; i++)
    if (a[i] >= 0) a[k++] = a[i];
// k = số phần tử hợp lệ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java mảng int[] không có reverse sẵn — viết thủ công (vài dòng) hoặc chuyển ArrayList. Thi tốc độ: viết thủ công, đừng chuyển qua lại tốn bộ nhớ.
</div>
`
    }
  }
};


Object.assign(CH5, {
  '5.4': {
    cpp: {
      title: "Bài 5.4 — Mảng 2 chiều: khai báo & duyệt",
      objectives: ["Khai báo a[m][n]","Duyệt theo hàng và theo cột","Nhập ma trận từ input"],
      content: `
<h1>Mảng 2 chiều — khai báo &amp; duyệt</h1>

<h2>1. Khai báo — hàng trước, cột sau</h2>
${codeAuto('cpp', `int a[100][100];              // a[hang][cot] — toàn cục, tự về 0
int m, n;
cin >> m >> n;                // m hàng, n cột
for (int i = 0; i < m; i++)          // HÀNG ngoài
    for (int j = 0; j < n; j++)      // CỘT trong
        cin >> a[i][j];`)}

<h2>2. Duyệt toàn bộ &amp; tổng mỗi hàng</h2>
${codeAuto('cpp', `for (int i = 0; i < m; i++) {
    long long s = 0;
    for (int j = 0; j < n; j++) s += a[i][j];
    cout << "Hang " << i << ": " << s << endl;
}`)}

<h2>3. Duyệt theo cột — đổi thứ tự vòng</h2>
${codeAuto('cpp', `// CỘT ngoài, hàng trong — khi đề yêu cầu xử lý theo cột
for (int j = 0; j < n; j++)
    for (int i = 0; i < m; i++)
        ...a[i][j]...`)}

<div class="callout bad">
<b>Bẫy: nhầm m hàng, n cột</b>
Đề thường nói "ma trận m hàng n cột". Nhầm thứ tự là sai toàn bộ — quy ước: <code>a[i][j]</code> với <strong>i = hàng, j = cột</strong>, luôn in không qua.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Hàng = dòng ngang, cột = cột dọc. Duyệt hàng: i ngoài j trong; duyệt cột: j ngoài i trong. Ma trận vuông n×n có đường chéo <code>a[i][i]</code> và đối xứng <code>a[i][j] == a[j][i]</code>.
</div>
`
    },
    python: {
      title: "Bài 5.4 — Ma trận trong Python (list của list)",
      objectives: ["Tạo ma trận list-of-lists","Duyệt hàng/cột","Đừng tạo ma trận bằng [[0]*n]*m!"],
      content: `
<h1>Ma trận trong Python</h1>

<h2>1. Tạo &amp; nhập ma trận</h2>
${codeAuto('python', `m, n = map(int, input().split())
# Nhập m dòng, mỗi dòng n số:
a = [list(map(int, input().split())) for _ in range(m)]   # một dòng đẹp!

# Tạo ma trận toàn 0:
a = [[0] * n for _ in range(m)]`)}

<div class="callout bad">
<b>Bẫy lớn nhất: [[0]*n]*m</b>
<code>[[0]*n]*m</code> tạo m hàng <strong>cùng trỏ một list</strong> — sửa a[0][0] là cả cột 0 của mọi hàng đổi theo! Phải dùng list comprehension: <code>[[0]*n for _ in range(m)]</code>. Lỗi này cực phổ biến ở người mới Python.
</div>

<h2>2. Duyệt hàng &amp; cột</h2>
${codeAuto('python', `# Theo hàng (mặc định):
for i in range(m):
    for j in range(n):
        print(a[i][j], end=' ')
    print()

# Theo cột:
for j in range(n):
    for i in range(m):
        print(a[i][j], end=' ')`)}

<h2>3. Tổng mỗi hàng — zip gọn gàng</h2>
${codeAuto('python', `for hang in a:
    print(sum(hang))

# Tổng mỗi cột (ma trận không rỗng):
tong_cot = [sum(cot) for cot in zip(*a)]   # zip(*a) "xoay" ma trận`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>zip(*a)</code> là phép "transpose" thần thánh của Python — biến hàng thành cột trong một từ. Học nó sau khi hiểu vòng lặp thủ công.
</div>
`
    },
    java: {
      title: "Bài 5.4 — Ma trận trong Java (int[][])",
      objectives: ["Khai báo int[m][n]","Duyệt hàng/cột","Nhập ma trận từ Scanner"],
      content: `
<h1>Ma trận trong Java</h1>

<h2>1. Khai báo &amp; nhập</h2>
${codeAuto('java', `int m = sc.nextInt(), n = sc.nextInt();
int[][] a = new int[m][n];       // mặc định 0
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        a[i][j] = sc.nextInt();`)}

<h2>2. Duyệt hàng &amp; cột</h2>
${codeAuto('java', `// Theo hàng:
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++)
        System.out.print(a[i][j] + " ");
    System.out.println();
}
// Theo cột — đổi thứ tự vòng:
for (int j = 0; j < n; j++)
    for (int i = 0; i < m; i++)
        ...a[i][j]...`)}

<h2>3. Tổng mỗi hàng</h2>
${codeAuto('java', `for (int i = 0; i < m; i++) {
    long s = 0;
    for (int j = 0; j < n; j++) s += a[i][j];
    System.out.println(s);
}`)}

<div class="callout bad">
<b>Bẫy: nhầm hàng/cột</b>
<code>a[i][j]</code>: i = hàng, j = cột. Nhập nhầm (đọc n trước m) là cả bài sai — kiểm đề: "m hàng, n cột" hay "n hàng, m cột" ngay khi đọc.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>new int[m][n]</code> tự điền 0 — tiện cho mảng đánh dấu. Ma trận Java là "mảng của mảng": <code>a[i]</code> là một <code>int[]</code>, <code>a[i].length</code> = số cột.
</div>
`
    }
  },
  '5.5': {
    cpp: {
      title: "Bài 5.5 — Bài toán trên ma trận: đường chéo, transpose, sổ",
      objectives: ["Đường chéo chính & phụ","Biến đổi transpose","Duyệt biên và toàn phần"],
      content: `
<h1>Bài toán trên ma trận</h1>

<h2>1. Đường chéo (ma trận vuông n×n)</h2>
${codeAuto('cpp', `// Chéo chính: a[i][i]
long long s1 = 0;
for (int i = 0; i < n; i++) s1 += a[i][i];

// Chéo phụ: a[i][n-1-i]
long long s2 = 0;
for (int i = 0; i < n; i++) s2 += a[i][n - 1 - i];`)}

<h2>2. Transpose — hoán đổi hàng &amp; cột</h2>
${codeAuto('cpp', `// Hoán đổi a[i][j] với a[j][i] — duyệt NỬA trên của ma trận
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        int t = a[i][j];
        a[i][j] = a[j][i];
        a[j][i] = t;
    }`)}

<div class="callout bad">
<b>Bẫy transpose: duyệt full là đảo 2 lần</b>
Nếu duyệt cả hai nửa (j từ 0), mỗi cặp bị hoán 2 lần — ma trận về vị trí cũ, tưởng làm xong. Chỉ duyệt j từ i+1 (nửa trên).
</div>

<h2>3. Duyệt biên ma trận</h2>
${codeAuto('cpp', `// Các phần tử biên: hàng 0, hàng m-1, cột 0, cột n-1
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        if (i == 0 || i == m - 1 || j == 0 || j == n - 1)
            ...   // phần tử biên`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba nhóm chỉ số phải thuộc lòng: chéo chính <code>i==j</code>, chéo phụ <code>i+j==n-1</code>, biên (i hoặc j nằm mép). Đề HSG lớp 9-10 cực hay hỏi nhóm này.
</div>
`
    },
    python: {
      title: "Bài 5.5 — Bài toán trên ma trận (Python)",
      objectives: ["Đường chéo chính/phụ","Transpose bằng zip","Duyệt biên"],
      content: `
<h1>Bài toán trên ma trận (Python)</h1>

<h2>1. Đường chéo</h2>
${codeAuto('python', `# Chéo chính: a[i][i]
s1 = sum(a[i][i] for i in range(n))
# Chéo phụ: a[i][n-1-i]
s2 = sum(a[i][n - 1 - i] for i in range(n))`)}

<h2>2. Transpose — một dòng với zip</h2>
${codeAuto('python', `# Cách thủ công:
t = [[a[j][i] for j in range(n)] for i in range(n)]
# Cách Python:
t = list(zip(*a))          # các hàng thành tuple các cột
print(t)`)}
<p><code>zip(*a)</code> "xòe" từng hàng thành tham số, zip ghép phần tử cùng vị trí — chính là transpose.</p>

<h2>3. Duyệt biên</h2>
${codeAuto('python', `for i in range(m):
    for j in range(n):
        if i == 0 or i == m - 1 or j == 0 or j == n - 1:
            ...   # biên`)}

<div class="callout bad">
<b>Bẫy transpose thủ công: duyệt full là đảo 2 lần</b>
Duyệt j từ i+1 (nửa trên) khi hoán tại chỗ; hoặc tạo ma trận mới như trên thì thoải mái.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Nhóm chỉ số: chéo chính <code>i==j</code>, chéo phụ <code>i+j==n-1</code>, biên (i/j mép). Kết hợp generator expression (<code>sum(... for ...)</code>) giúp code thi Python ngắn gọn rõ ràng.
</div>
`
    },
    java: {
      title: "Bài 5.5 — Bài toán trên ma trận (Java)",
      objectives: ["Đường chéo chính/phụ","Transpose thủ công","Duyệt biên"],
      content: `
<h1>Bài toán trên ma trận (Java)</h1>

<h2>1. Đường chéo</h2>
${codeAuto('java', `long s1 = 0, s2 = 0;
for (int i = 0; i < n; i++) {
    s1 += a[i][i];             // chính
    s2 += a[i][n - 1 - i];     // phụ
}`)}

<h2>2. Transpose</h2>
${codeAuto('java', `for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        int t = a[i][j];
        a[i][j] = a[j][i];
        a[j][i] = t;
    }
// Hoặc ma trận mới:
int[][] t = new int[n][n];
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        t[i][j] = a[j][i];`)}

<h2>3. Duyệt biên</h2>
${codeAuto('java', `for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        if (i == 0 || i == m - 1 || j == 0 || j == n - 1)
            ...`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java transpose duyệt nửa trên j từ i+1 nếu hoán tại chỗ; ma trận mới thì duyệt đủ. Nhóm chỉ số chéo/biên là "hộp công cụ" cho mọi đề ma trận lớp 9-10.
</div>
`
    }
  },
  '5.6': {
    cpp: {
      title: "Bài 5.6 — Mảng đánh dấu & prefix sum",
      objectives: ["Mảng đánh dấu (bucket/marking)","Tìm giá trị xuất hiện nhiều nhất","Prefix sum — công cụ O(1) sau chuẩn bị O(n)"],
      content: `
<h1>Mảng đánh dấu &amp; prefix sum</h1>

<h2>1. Mảng đánh dấu — kỹ thuật đếm bằng chỉ số</h2>
${codeAuto('cpp', `// Đếm mỗi giá trị xuất hiện mấy lần (giá trị 0..10^6)
int d[1000005];               // toàn cục = 0
for (int i = 0; i < n; i++) d[a[i]]++;
// d[x] = số lần x xuất hiện — tra O(1)!

// Giá trị xuất hiện nhiều nhất
int gtMax = 0;
for (int x = 0; x <= 1000000; x++)
    if (d[x] > d[gtMax]) gtMax = x;`)}

<h2>2. Đánh dấu presence (có/không)</h2>
${codeAuto('cpp', `bool co[1000005];
for (int i = 0; i < n; i++) co[a[i]] = true;
// "Số 42 có trong mảng?" → co[42] là biết — thay cho tìm O(n)`)}

<h2>3. Prefix sum — tổng đoạn truy O(1)</h2>
${codeAuto('cpp', `long long f[100005];          // f[i] = a[0]+...+a[i-1]
for (int i = 1; i <= n; i++) f[i] = f[i - 1] + a[i - 1];
// Tổng đoạn [l, r] (0-index) = f[r+1] - f[l] — TRẢ LỜI MỖI CÂU HỎI O(1)`)}

<div class="callout bad">
<b>Bẫy giới hạn giá trị</b>
Mảng đánh dấu chỉ dùng được khi giá trị ≤ ~10⁷ (giới hạn bộ nhớ). Giá trị đến 10⁹ → dùng map/sort thay thế (chương 11).
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Mảng đánh dấu + prefix sum là hai kỹ thuật ăn điểm nhất chương mảng. Chương 6: <strong>xâu ký tự</strong> — xử lý văn bản cho đề thi.
</div>
`
    },
    python: {
      title: "Bài 5.6 — Đếm bằng dict & prefix sum (Python)",
      objectives: ["Đếm phần tử bằng list hoặc dict","Counter của collections","Prefix sum — công cụ O(1)"],
      content: `
<h1>Đếm bằng dict &amp; prefix sum (Python)</h1>

<h2>1. C++ dùng mảng đánh dấu — Python dùng dict</h2>
${codeAuto('python', `# Giá trị ≤ 10^6: dùng list như C++
d = [0] * (10**6 + 1)
for x in a: d[x] += 1

# Giá trị bất kỳ (kể cả to): dùng dict — tự phóng
d = {}
for x in a:
    d[x] = d.get(x, 0) + 1`)}

<h2>2. Counter — đếm một dòng</h2>
${codeAuto('python', `from collections import Counter
d = Counter(a)                # Counter([3,1,3,2]) = {3:2, 1:1, 2:1}
gt_max, so_lan = d.most_common(1)[0]     # phần tử phổ biến nhất`)}

<h2>3. Prefix sum</h2>
${codeAuto('python', `# f[i] = a[0] + ... + a[i-1]
f = [0] * (n + 1)
for i in range(1, n + 1):
    f[i] = f[i - 1] + a[i - 1]
# Tổng đoạn [l, r] = f[r+1] - f[l]

# Cách nhanh với itertools:
from itertools import accumulate
f = [0] + list(accumulate(a))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python không sợ "giá trị to" như mảng đánh dấu C++ — dict nhận mọi khóa. <code>Counter</code> + <code>accumulate</code> là phiên bản một-dòng của hai kỹ thuật quan trọng này.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương mảng. Chương 6: <strong>xâu ký tự</strong> — xử lý văn bản cho đề thi.
</div>
`
    },
    java: {
      title: "Bài 5.6 — Mảng đánh dấu & prefix sum (Java)",
      objectives: ["Mảng đánh dấu int[]","HashMap khi giá trị to","Prefix sum"],
      content: `
<h1>Mảng đánh dấu &amp; prefix sum (Java)</h1>

<h2>1. Mảng đánh dấu</h2>
${codeAuto('java', `int[] d = new int[1000001];    // toàn 0 tự động
for (int i = 0; i < n; i++) d[a[i]]++;
// d[x] = số lần x xuất hiện`)}

<h2>2. HashMap khi giá trị to</h2>
${codeAuto('java', `import java.util.HashMap;

HashMap<Integer, Integer> d = new HashMap<>();
for (int x : a)
    d.merge(x, 1, Integer::sum);     // d[x] += 1 — một dòng!`)}

<h2>3. Prefix sum</h2>
${codeAuto('java', `long[] f = new long[n + 1];
for (int i = 1; i <= n; i++) f[i] = f[i - 1] + a[i - 1];
// Tổng đoạn [l, r] = f[r+1] - f[l]`)}

<div class="callout bad">
<b>Bẫy tràn int trong prefix</b>
Prefix sum của mảng int dễ vượt 2×10⁹ → mảng f phải là <code>long[]</code> ngay từ khai báo. Đây là bẫy tràn phổ biến nhất của bài prefix.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương mảng. Chương 6: <strong>xâu ký tự</strong> — xử lý văn bản cho đề thi.
</div>
`
    }
  }
});

const CH6 = {
  '6.1': {
    cpp: {
      title: "Bài 6.1 — Xâu ký tự: string cơ bản",
      objectives: ["Khai báo & nhập xâu","Truy cập ký tự theo chỉ số","Nhận biết độ dài s.length()"],
      content: `
<h1>Xâu ký tự — string cơ bản</h1>

<h2>1. Khai báo &amp; nhập</h2>
${codeAuto('cpp', `string s = "Xin chao";
cout << s.length();           // 8 — độ dài
cin >> s;                     // đọc 1 TỪ (đến khoảng trắng)
getline(cin, s);              // đọc CẢ DÒNG (có khoảng trắng)`)}

<div class="callout bad">
<b>Bẫy: cin >> rồi getline</b>
Sau <code>cin &gt;&gt; n</code>, ký tự Enter vẫn còn trong bộ đệm — <code>getline</code> sau đó đọc được dòng RỖNG! Cách xử lý: thêm <code>cin.ignore()</code> trước getline. Đây là bẫy đầu bài xâu.
</div>

<h2>2. Truy cập ký tự</h2>
${codeAuto('cpp', `string s = "ABC";
cout << s[0];              // 'A' — ký tự đầu
cout << s[s.size() - 1];   // 'C' — ký tự cuối
s[0] = 'Z';                // gán — xâu thành "ZBC"`)}

<h2>3. Nối &amp; so sánh</h2>
${codeAuto('cpp', `string a = "Hoc", b = "C++";
cout << a + b;             // HocC++ — nối bằng +
if (a == b) ...            // so sánh == hoạt động đúng (khác char*)
if (a < b) ...             // so theo thứ tự từ điển`)}

<div class="callout good">
<b>Ghi nhớ</b>
Xâu C++ (string) <strong>tự quản độ dài</strong> — khác mảng char cũ. Chỉ số bắt đầu 0, ký tự cuối <code>s[s.size()-1]</code>. Nối xâu nhiều lần trong vòng lặp lớn (10⁵ lần) là chậm — học kỹ thuật build ở bài sau.
</div>
`
    },
    python: {
      title: "Bài 6.1 — Chuỗi trong Python: str cơ bản",
      objectives: ["Khai báo, truy cập, độ dài","Nhận biết chuỗi là KHÔNG THAY ĐỔI ĐƯỢC (immutable)","Slice chuỗi"],
      content: `
<h1>Chuỗi trong Python</h1>

<h2>1. Khai báo &amp; truy cập</h2>
${codeAuto('python', `s = "Xin chao"
print(len(s))        # 8
print(s[0])          # 'X' — ký tự đầu
print(s[-1])         # 'o' — ký tự cuối (chỉ số âm)
print(s[0:3])        # 'Xin' — slice như list`)}

<h2>2. Chuỗi KHÔNG THAY ĐỔI ĐƯỢC — immutable</h2>
${codeAuto('python', `s = "ABC"
# s[0] = 'Z'   → TypeError! Chuỗi không cho sửa từng ký tự
s = "Z" + s[1:]      # tạo chuỗi MỚI — cách "sửa" đúng`)}

<div class="callout bad">
<b>Bẫy: nối chuỗi trong vòng lặp</b>
<code>kq += ch</code> trong vòng 10⁵ lần là O(n²) — chậm vì mỗi lần tạo chuỗi mới. Chuẩn: gom vào list rồi join:
${codeAuto('python', `parts = []
for x in items:
    parts.append(str(x))
kq = "".join(parts)     # nhanh O(n)`)}
</div>

<h2>3. Nhập chuỗi</h2>
${codeAuto('python', `s = input()                  # cả dòng (có khoảng trắng)
t = input().split()          # tách theo khoảng trắng thành list từ
n = int(input())             # đọc số — nhớ int()!`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python không phân biệt "một từ" và "cả dòng" khi đọc như C++ — <code>input()</code> luôn đọc cả dòng; muốn từng từ thì <code>split()</code>. Immutable là tính chất quan trọng nhất cần nhớ về str.
</div>
`
    },
    java: {
      title: "Bài 6.1 — Chuỗi trong Java: String cơ bản",
      objectives: ["Khai báo, độ dài, truy cập","String là immutable","StringBuilder khi nối nhiều"],
      content: `
<h1>Chuỗi trong Java</h1>

<h2>1. Khai báo &amp; truy cập</h2>
${codeAuto('java', `String s = "Xin chao";
System.out.println(s.length());     // 8
System.out.println(s.charAt(0));    // 'X' — ký tự đầu (KHÔNG dùng s[0]!)
System.out.println(s.substring(0, 3));   // "Xin"`)}

<h2>2. String là immutable</h2>
${codeAuto('java', `s = s.substring(0, 1) + "Z" + s.substring(2);   // tạo chuỗi mới`)}

<div class="callout bad">
<b>Bẫy: nối String trong vòng lặp</b>
<code>kq += ch</code> với vòng 10⁵ lần là O(n²). Chuẩn thi Java — StringBuilder:
${codeAuto('java', `StringBuilder sb = new StringBuilder();
for (int x : a) sb.append(x).append(' ');
System.out.print(sb);`)}
</div>

<h2>3. Nhập chuỗi</h2>
${codeAuto('java', `String tu = sc.next();       // 1 từ
sc.nextLine();               // ăn Enter còn sót
String dong = sc.nextLine(); // cả dòng`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ký tự truy cập bằng <code>charAt(i)</code> (trả char), cắt bằng <code>substring(a, b)</code> (b loại trừ). So sánh nội dung bằng <code>equals</code> — đã học chương 2.
</div>
`
    }
  },
  '6.2': {
    cpp: {
      title: "Bài 6.2 — Duyệt xâu & đếm ký tự",
      objectives: ["Duyệt từng ký tự","Đếm nguyên âm/phạm vi theo điều kiện","Đếm tần suất bằng mảng đánh dấu"],
      content: `
<h1>Duyệt xâu &amp; đếm ký tự</h1>

<h2>1. Duyệt từng ký tự</h2>
${codeAuto('cpp', `for (int i = 0; i < (int)s.size(); i++)
    cout << s[i];
// Hoặc gọn hơn (auto):
for (char c : s) cout << c;`)}

<h2>2. Đếm theo điều kiện</h2>
${codeAuto('cpp', `// Đếm nguyên âm
int dem = 0;
for (char c : s)
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') dem++;

// Đếm chữ số
int soChuSo = 0;
for (char c : s)
    if (c >= '0' && c <= '9') soChuSo++;`)}

<h2>3. Đếm tần suất — mảng đánh dấu trên char</h2>
${codeAuto('cpp', `int d[256] = {0};            // 256 mã ASCII
for (char c : s) d[(int)c]++;
// d['a'] = số lần ký tự 'a' xuất hiện
// Ký tự xuất hiện nhiều nhất:
char best = 0;
for (int x = 0; x < 256; x++)
    if (d[x] > d[(int)best]) best = (char)x;`)}

<div class="callout good">
<b>Ghi nhớ</b>
char trong C++ chính là số (mã ASCII) — dùng làm chỉ số mảng đánh dấu luôn. <code>(int)c</code> và <code>(char)x</code> đổi qua lại.
</div>
`
    },
    python: {
      title: "Bài 6.2 — Duyệt chuỗi & đếm ký tự (Python)",
      objectives: ["Duyệt for trực tiếp trên chuỗi","Đếm điều kiện và count()","Counter cho tần suất"],
      content: `
<h1>Duyệt chuỗi &amp; đếm ký tự (Python)</h1>

<h2>1. Duyệt — for trực tiếp trên chuỗi</h2>
${codeAuto('python', `for ch in s:
    print(ch, end=' ')
for i, ch in enumerate(s):       # cần vị trí thì enumerate
    print(i, ch)`)}

<h2>2. Đếm theo điều kiện</h2>
${codeAuto('python', `# Đếm nguyên âm
dem = sum(1 for c in s if c in "aeiou")
# Đếm chữ số
so_chu_so = sum(1 for c in s if c.isdigit())
# count() — đếm giá trị cụ thể
print(s.count("ab"))             # đếm chuỗi con!`)}

<h2>3. Tần suất — Counter</h2>
${codeAuto('python', `from collections import Counter
d = Counter(s)                    # {'a': 3, 'b': 1, ...}
best, so_lan = d.most_common(1)[0]
# Không cần Counter: dict + get cũng được (đã học 5.6)` )}

<div class="callout good">
<b>Ghi nhớ</b>
<code>c in "aeiou"</code> — kiểm tra "c là nguyên âm?" bằng toán tử in — cực gọn so với chuỗi <code>||</code> của C++. <code>isdigit()</code>, <code>isalpha()</code> có sẵn.
</div>
`
    },
    java: {
      title: "Bài 6.2 — Duyệt chuỗi & đếm ký tự (Java)",
      objectives: ["Duyệt charAt / toCharArray","Đếm theo điều kiện","Tần suất bằng int[256]"],
      content: `
<h1>Duyệt chuỗi &amp; đếm ký tự (Java)</h1>

<h2>1. Duyệt</h2>
${codeAuto('java', `for (int i = 0; i < s.length(); i++)
    System.out.print(s.charAt(i));
// Hoặc mảng ký tự:
char[] cs = s.toCharArray();
for (char c : cs) System.out.print(c);`)}

<h2>2. Đếm theo điều kiện</h2>
${codeAuto('java', `int dem = 0;
for (char c : s.toCharArray())
    if ("aeiou".indexOf(c) >= 0) dem++;     // indexOf thay chuỗi ||

int soChuSo = 0;
for (char c : s.toCharArray())
    if (Character.isDigit(c)) soChuSo++;`)}

<h2>3. Tần suất</h2>
${codeAuto('java', `int[] d = new int[256];
for (char c : s.toCharArray()) d[c]++;
// d['a'] = số lần 'a' — char làm chỉ số trực tiếp được`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>Character.isDigit/isLetter/isUpperCase</code> là bộ hàm kiểm tra ký tự chuẩn Java. <code>"aeiou".indexOf(c)</code> là mẹo gọn thay chuỗi điều kiện <code>||</code>.
</div>
`
    }
  },
  '6.3': {
    cpp: {
      title: "Bài 6.3 — Hàm xử lý xâu dựng sẵn",
      objectives: ["substr, find, insert, erase","Kiểm tra isdigit/isupper (cctype)","Chuyển số ↔ xâu"],
      content: `
<h1>Hàm xử lý xâu dựng sẵn</h1>

<h2>1. Tách &amp; tìm</h2>
${codeAuto('cpp', `string s = "Xin chao Viet Nam";
string t = s.substr(4, 5);        // từ vị trí 4, dài 5 → "chao"
size_t vt = s.find("Viet");       // vị trí đầu tiên của "Viet"
if (vt == string::npos) cout << "khong thay";
s.insert(0, "Chao: ");            // chèn vào đầu
s.erase(0, 6);                    // xóa 6 ký tự từ đầu`)}

<h2>2. Kiểm tra ký tự (thư viện cctype)</h2>
${codeAuto('cpp', `#include <cctype>
isdigit(c)      // là chữ số?
isalpha(c)      // là chữ cái?
isupper(c) / islower(c)
toupper(c) / tolower(c)      // đổi hoa/thường (trả ký tự mới)`)}

<h2>3. Số ↔ xâu</h2>
${codeAuto('cpp', `int n = 123;
string s = to_string(n);          // "123"
int m = stoi(s);                  // 123
// stoi/stoll — stoll cho long long (đề giá trị lớn!)`)}

<div class="callout bad">
<b>Bẫy: find trả size_t</b>
<code>s.find(t)</code> không thấy trả <code>string::npos</code> (giá trị cực lớn). So sánh <code>if (s.find(t) != string::npos)</code> — đừng so với -1 kiểu int.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>to_string + stoi</code> là cặp bài茶园 cho bài "các chữ số của n": <code>for (char c : to_string(n))</code> — không cần chia lấy dư!
</div>
`
    },
    python: {
      title: "Bài 6.3 — Hàm xử lý chuỗi dựng sẵn (Python)",
      objectives: ["split/join/replace/find","Thành phần phương thức isdigit/isupper","Số ↔ chuỗi"],
      content: `
<h1>Hàm xử lý chuỗi dựng sẵn (Python)</h1>

<h2>1. Tách &amp; nối — bộ đôi split/join</h2>
${codeAuto('python', `s = "Xin chao Viet Nam"
t = s.split()                 # ['Xin', 'chao', 'Viet', 'Nam']
print(" ".join(t))            # ghép lại bằng space
print("-".join(t))            # Xin-chao-Viet-Nam`)}

<h2>2. Tìm &amp; thay thế</h2>
${codeAuto('python', `print(s.find("Viet"))         # vị trí, không thấy → -1
print(s.count("a"))           # đếm chuỗi con
print(s.replace("Viet Nam", "VN"))`)}

<h2>3. Kiểm tra &amp; chuyển đổi</h2>
${codeAuto('python', `print(s.isdigit())            # toàn chữ số?
print(s.isalpha())            # toàn chữ cái?
print(s.upper(), s.lower())   # HOA / thường
n = 123
print(str(n), int("123"))     # số ↔ chuỗi`)}

<div class="callout bad">
<b>Bẫy: string methods KHÔNG sửa chuỗi gốc</b>
<code>s.upper()</code> trả về chuỗi MỚI; phải gán lại <code>s = s.upper()</code>.immutable như đã học — quên gán lại là lỗi logic phổ biến nhất bài xâu Python.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
"Các chữ số của n": <code>for ch in str(n): int(ch)</code> — không cần chia dư. <code>split()</code> không tham số tách theo MỌI khoảng trắng (kể cả nhiều space) — tiện khi input lộn xộn.
</div>
`
    },
    java: {
      title: "Bài 6.3 — Hàm xử lý chuỗi dựng sẵn (Java)",
      objectives: ["substring, indexOf, replace","split & join","Số ↔ chuỗi"],
      content: `
<h1>Hàm xử lý chuỗi dựng sẵn (Java)</h1>

<h2>1. Tách &amp; cắt</h2>
${codeAuto('java', `String s = "Xin chao Viet Nam";
String[] t = s.split(" ");              // ["Xin","chao","Viet","Nam"]
String part = s.substring(4, 9);        // "chao" — [4, 9)
System.out.println(String.join("-", t)); // Xin-chao-Viet-Nam`)}

<h2>2. Tìm &amp; thay thế</h2>
${codeAuto('java', `System.out.println(s.indexOf("Viet"));      // vị trí, không thấy → -1
System.out.println(s.replace("Viet Nam", "VN"));
System.out.println(s.toUpperCase());        // HOA`)}

<h2>3. Kiểm tra &amp; số ↔ chuỗi</h2>
${codeAuto('java', `Character.isDigit(c); Character.isLetter(c);
Character.isUpperCase(c); Character.toUpperCase(c);

int n = 123;
String sv = String.valueOf(n);        // int → String
int m = Integer.parseInt("123");      // String → int`)}

<div class="callout bad">
<b>Bẫy: substring b loại trừ</b>
<code>s.substring(4, 9)</code> lấy ký tự 4..8 — vị trí 9 KHÔNG nằm trong. Khác cảm giác C++ substr(4, 5) (độ dài 5). Nhầm lệch 1 ký tự là test sai ngay.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
" Các chữ số của n": <code>for (char c : String.valueOf(n).toCharArray())</code>. Java String immutable — nối nhiều dùng StringBuilder (đã nhắc ở 6.1).
</div>
`
    }
  }
};


Object.assign(CH6, {
  '6.4': {
    cpp: {
      title: "Bài 6.4 — Mã ASCII & chuyển đổi hoa-thường",
      objectives: ["Hiểu char là số ASCII","Hoa ↔ thường bằng +/-32 hoặc hàm","Kỹ thuật dịch ký tự trong bài mã hóa"],
      content: `
<h1>Mã ASCII &amp; hoa-thường</h1>

<h2>1. char là số</h2>
${codeAuto('cpp', `char c = 'A';
cout << (int)c;          // 65
cout << (char)(65);      // 'A'
cout << (int)'a';        // 97 — 'a' - 'A' = 32
cout << (int)'0';        // 48 — mã của số 0`)}

<h2>2. Hoa ↔ thường</h2>
${codeAuto('cpp', `char c = 'a';
cout << (char)(c - 32);          // 'A' — thủ công
cout << (char)toupper(c);        // 'A' — chuẩn (cctype)
cout << (char)tolower('B');      // 'b'
// Toàn xâu:
string s = "ChuyenTin";
for (char &c : s) c = tolower(c);   // chuyển cả xâu về thường`)}

<h2>3. Dịch ký tự — mã hóa Caesar</h2>
${codeAuto('cpp', `// Dịch mỗi chữ cái đi k vị trí (quay vòng trong 26 chữ)
for (char &c : s)
    if (islower(c)) c = (char)((c - 'a' + k) % 26 + 'a');`)}

<div class="callout good">
<b>Công thức vàng</b>
<code>c - 'a'</code> đưa chữ thường về 0..25 (chỉ số mảng!), <code>+ k % 26</code> dịch, <code>+ 'a'</code> đưa về ký tự. Mọi bài mã hóa/giải mã đều quanh công thức này. Với số: <code>c - '0'</code> là giá trị số của ký tự số.
</div>
`
    },
    python: {
      title: "Bài 6.4 — Mã ASCII & hoa-thường (Python)",
      objectives: ["ord() và chr()","upper/lower/title/capitalize","Dịch ký tự với công thức mod 26"],
      content: `
<h1>Mã ASCII &amp; hoa-thường (Python)</h1>

<h2>1. ord() và chr()</h2>
${codeAuto('python', `print(ord('A'))       # 65 — ký tự → mã
print(chr(65))        # 'A' — mã → ký tự
print(ord('a') - ord('A'))   # 32
print(ord('0'))       # 48`)}

<h2>2. Hoa ↔ thường</h2>
${codeAuto('python', `s = "Chuyen Tin"
print(s.upper())          # CHUYEN TIN
print(s.lower())          # chuyen tin
print(s.capitalize())     # Chuyen tin — chỉ hoa chữ đầu
print(s.title())          # Chuyen Tin — hoa đầu mỗi từ
print(s.swapcase())       # đảo hoa/thường`)}

<h2>3. Dịch ký tự — mã hóa Caesar</h2>
${codeAuto('python', `# Dịch mỗi chữ đi k vị trí, quay vòng 26 chữ
kq = []
for c in s:
    if c.islower():
        kq.append(chr((ord(c) - ord('a') + k) % 26 + ord('a')))
    else:
        kq.append(c)
print("".join(kq))`)}

<div class="callout good">
<b>Công thức vàng</b>
<code>ord(c) - ord('a')</code> → 0..25; <code>+ k % 26</code> → dịch; <code>chr(... + ord('a'))</code> → ký tự mới. Với chữ số: <code>ord(c) - ord('0')</code> là giá trị số. Giống hệt C++ nhưng dùng ord/chr thay cast.
</div>
`
    },
    java: {
      title: "Bài 6.4 — Mã ASCII & hoa-thường (Java)",
      objectives: ["Cast char ↔ int","toUpperCase/toLowerCase","Dịch ký tự Caesar"],
      content: `
<h1>Mã ASCII &amp; hoa-thường (Java)</h1>

<h2>1. char là số (16-bit Unicode)</h2>
${codeAuto('java', `char c = 'A';
System.out.println((int)c);       // 65
System.out.println((char)65);     // 'A'
System.out.println((int)'0');     // 48`)}

<h2>2. Hoa ↔ thường</h2>
${codeAuto('java', `System.out.println(Character.toUpperCase('a'));   // A
String s = "Chuyen Tin";
System.out.println(s.toUpperCase());    // CHUYEN TIN
System.out.println(s.toLowerCase());    // chuyen tin
// Hoa chữ đầu mỗi từ:
for (String w : s.split(" "))
    System.out.print(Character.toUpperCase(w.charAt(0)) + w.substring(1) + " ");`)}

<h2>3. Dịch ký tự Caesar</h2>
${codeAuto('java', `StringBuilder kq = new StringBuilder();
for (char c : s.toCharArray()) {
    if (c >= 'a' && c <= 'z')
        c = (char)((c - 'a' + k) % 26 + 'a');
    kq.append(c);
}
System.out.println(kq);`)}

<div class="callout good">
<b>Ghi nhớ</b>
Công thức <code>c - 'a'</code> / <code>+ 'a'</code> giống C++ 100%. Java char là unsigned 16-bit nên không có "số âm" như C++ khi cast — thoải mái hơn.
</div>
`
    }
  },
  '6.5': {
    cpp: {
      title: "Bài 6.5 — Palindrome & các bài toán đối xứng",
      objectives: ["Kiểm palindrome bằng two pointers","Palindrome không phân biệt hoa/thường","Chuỗi con đối xứng dài nhất (nhập môn)"],
      content: `
<h1>Palindrome &amp; đối xứng</h1>

<h2>1. Palindrome cơ bản</h2>
${codeAuto('cpp', `// Chuỗi đọc xuôi = đọc ngược: "abcba", "aba"
bool isPal(string s) {
    int l = 0, r = s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) return false;
        l++; r--;
    }
    return true;
}`)}

<h2>2. Không phân biệt hoa/thường &amp; bỏ ký tự lạ</h2>
${codeAuto('cpp', `// "Madam" cũng là palindrome — chuẩn hóa trước
string t = "";
for (char c : s) if (isalnum(c)) t += tolower(c);
// rồi kiểm t như trên`)}

<h2>3. Chuỗi con đối xứng dài nhất — bắt đầu two pointers</h2>
${codeAuto('cpp', `// Cách đơn giản O(n^2): thử mọi tâm
// tâm ở giữa ký tự (lẻ) hoặc giữa 2 ký tự (chẵn)
int best = 1;
for (int i = 0; i < (int)s.size(); i++) {
    int l = i, r = i;
    while (l >= 0 && r < (int)s.size() && s[l] == s[r]) {
        best = max(best, r - l + 1);
        l--; r++;
    }
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Palindrome luôn là bài two pointers kinh điển. Phần mở rộng "chuỗi con dài nhất" dùng kỹ thuật mở rộng từ tâm (expand around center) — nền tảng cho bài khó hơn ở chương 15.
</div>
`
    },
    python: {
      title: "Bài 6.5 — Palindrome & đối xứng (Python)",
      objectives: ["Palindrome bằng slice một dòng","Chuẩn hóa trước khi kiểm","Mở rộng từ tâm cho chuỗi con dài nhất"],
      content: `
<h1>Palindrome &amp; đối xứng (Python)</h1>

<h2>1. Cách một dòng</h2>
${codeAuto('python', `s = "abcba"
print(s == s[::-1])        # True — slice đảo ngược`)}

<h2>2. Chuẩn hóa trước khi kiểm</h2>
${codeAuto('python', `# "Madam, I'm Adam" — bỏ ký tự lạ, về thường
t = "".join(c.lower() for c in s if c.isalnum())
print(t == t[::-1])`)}

<h2>3. Chuỗi con đối xứng dài nhất — mở rộng từ tâm</h2>
${codeAuto('python', `best = 1
n = len(s)
for i in range(n):
    # tâm lẻ
    l, r = i, i
    while l >= 0 and r < n and s[l] == s[r]:
        best = max(best, r - l + 1)
        l -= 1; r += 1
    # tâm chẵn
    l, r = i, i + 1
    while l >= 0 and r < n and s[l] == s[r]:
        best = max(best, r - l + 1)
        l -= 1; r += 1`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>s == s[::-1]</code> là "phép thuật" Python cho palindrome — nhưng thuật toán mở rộng từ tâm vẫn phải hiểu: đề hỏi chuỗi con dài nhất, số palindrome con... đều từ kỹ thuật này. Độ phức tạp O(n²) — đủ cho n ≤ 5000.
</div>
`
    },
    java: {
      title: "Bài 6.5 — Palindrome & đối xứng (Java)",
      objectives: ["Palindrome bằng two pointers","Chuẩn hóa chuỗi","Mở rộng từ tâm"],
      content: `
<h1>Palindrome &amp; đối xứng (Java)</h1>

<h2>1. Two pointers</h2>
${codeAuto('java', `static boolean isPal(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (s.charAt(l) != s.charAt(r)) return false;
        l++; r--;
    }
    return true;
}`)}

<h2>2. Chuẩn hóa</h2>
${codeAuto('java', `StringBuilder t = new StringBuilder();
for (char c : s.toCharArray())
    if (Character.isLetterOrDigit(c)) t.append(Character.toLowerCase(c));
// kiểm t như trên`)}

<h2>3. Chuỗi con đối xứng dài nhất</h2>
${codeAuto('java', `int best = 1, n = s.length();
for (int i = 0; i < n; i++) {
    int l = i, r = i;                    // tâm lẻ
    while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
        best = Math.max(best, r - l + 1);
        l--; r++;
    }
    l = i; r = i + 1;                    // tâm chẵn
    while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
        best = Math.max(best, r - l + 1);
        l--; r++;
    }
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java không có slice đảo ngược như Python — viết two pointers thủ công. Mở rộng từ tâm O(n²) là kỹ thuật nền cho loạt bài palindrome nâng cao.
</div>
`
    }
  },
  '6.6': {
    cpp: {
      title: "Bài 6.6 — Tách từ & xử lý theo từ",
      objectives: ["Tách từ bằng stringstream","Đếm từ, từ dài nhất","Đảo vị trí từ trong câu"],
      content: `
<h1>Tách từ &amp; xử lý theo từ</h1>

<h2>1. Tách từ — stringstream</h2>
${codeAuto('cpp', `#include <sstream>
string s = "Xin chao Viet Nam", w;
stringstream ss(s);
while (ss >> w)
    cout << w << endl;      // mỗi từ một dòng`)}

<h2>2. Đếm từ &amp; từ dài nhất</h2>
${codeAuto('cpp', `int dem = 0;
string daiNhat = "";
stringstream ss(s);
while (ss >> w) {
    dem++;
    if (w.size() > daiNhat.size()) daiNhat = w;
}
cout << dem << " " << daiNhat;`)}

<h2>3. Đảo thứ tự từ</h2>
${codeAuto('cpp', `// "Xin chao" → "chao Xin": tách vào vector rồi duyệt ngược
vector<string> v;
stringstream ss(s);
while (ss >> v.push_back(w));     // không chuẩn; viết for:
while (ss >> w) v.push_back(w);
for (int i = v.size() - 1; i >= 0; i--) cout << v[i] << " ";`)}

<div class="callout bad">
<b>Bẫy khoảng trắng thừa</b>
<code>stringstream &gt;&gt;</code> tự bỏ mọi khoảng trắng thừa — đây là lý do nên dùng nó thay vì tách tay theo dấu space. Python/Java split() cũng tự xử lý.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương xâu. stringstream/sscanf là bộ công cụ tách từ chuẩn của C++ thi HSG. Chương 7: <strong>hàm</strong> — viết code模块 hóa chuyên nghiệp.
</div>
`
    },
    python: {
      title: "Bài 6.6 — Tách từ & xử lý theo từ (Python)",
      objectives: ["split() và join()","Đếm từ, từ dài nhất","Đảo thứ tự từ — một dòng"],
      content: `
<h1>Tách từ &amp; xử lý theo từ (Python)</h1>

<h2>1. split() — tách từ chuẩn</h2>
${codeAuto('python', `s = "Xin  chao  Viet   Nam"      # khoảng trắng lộn xộn
t = s.split()                    # ['Xin','chao','Viet','Nam'] — tự dọn!`)}

<h2>2. Đếm từ &amp; từ dài nhất</h2>
${codeAuto('python', `t = s.split()
print(len(t))                        # đếm từ
print(max(t, key=len))               # từ dài nhất
print(max(t, key=len, default=""))   # không lỗi khi chuỗi rỗng
# Đếm từ UNIQUE:
print(len(set(t)))`)}

<h2>3. Đảo thứ tự từ</h2>
${codeAuto('python', `print(" ".join(s.split()[::-1]))     # đảo từ — một dòng!`)}

<div class="callout bad">
<b>Bẫy: split(" ") vs split()</b>
<code>s.split(" ")</code> giữ chuỗi rỗng giữa các khoảng trắng kép; <code>s.split()</code> dọn sạch. Đề chuẩn hóa văn bản → dùng <code>split()</code> không tham số.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương xâu — split/join là bộ đôi trung tâm của mọi bài xử lý văn bản Python. Chương 7: <strong>hàm</strong> — viết code modular chuyên nghiệp.
</div>
`
    },
    java: {
      title: "Bài 6.6 — Tách từ & xử lý theo từ (Java)",
      objectives: ["split và join","Đếm từ, từ dài nhất","Đảo thứ tự từ"],
      content: `
<h1>Tách từ &amp; xử lý theo từ (Java)</h1>

<h2>1. split</h2>
${codeAuto('java', `String s = "Xin chao Viet Nam";
String[] t = s.split("\\\\s+");       // regex \\\\s+ = mọi khoảng trắng
for (String w : t) System.out.println(w);`)}

<h2>2. Đếm từ &amp; từ dài nhất</h2>
${codeAuto('java', `String daiNhat = "";
for (String w : t) {
    if (w.length() > daiNhat.length()) daiNhat = w;
}
System.out.println(t.length + " " + daiNhat);
// Từ unique:
Set<String> u = new HashSet<>(Arrays.asList(t));
System.out.println(u.size());`)}

<h2>3. Đảo thứ tự từ</h2>
${codeAuto('java', `StringBuilder kq = new StringBuilder();
for (int i = t.length - 1; i >= 0; i--)
    kq.append(t[i]).append(i > 0 ? " " : "");
System.out.println(kq);`)}

<div class="callout bad">
<b>Bẫy: split(" ") với khoảng trắng kép</b>
<code>split(" ")</code> tạo phần tử rỗng giữa khoảng trắng kép. Dùng regex <code>split("\\\\s+")</code> để dọn sạch — hoặc <code>s.trim().split("\\\\s+")</code> để loại cả khoảng trắng hai đầu.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương xâu. Chương 7: <strong>hàm</strong> — viết code modular chuyên nghiệp.
</div>
`
    }
  }
});

const CH7 = {
  '7.1': {
    cpp: {
      title: "Bài 7.1 — Khai báo & gọi hàm",
      objectives: ["Viết hàm đầu tiên","Hiểu khai báo trước, dùng sau (prototype)","Chia bài toán thành hàm nhỏ"],
      content: `
<h1>Khai báo &amp; gọi hàm</h1>

<h2>1. Hàm đầu tiên</h2>
${codeAuto('cpp', `// khai_báo: kiểu_trả_về tên(tham_số) { thân }
int cong(int a, int b) {
    return a + b;
}

int main() {
    cout << cong(3, 5);       // gọi hàm → in 8
    return 0;
}`)}

<h2>2. Prototype — khai báo trước, định nghĩa sau</h2>
${codeAuto('cpp', `int cong(int a, int b);      // khai báo (prototype) — dấu ;

int main() {
    cout << cong(3, 5);      // dùng được vì đã khai báo
}

int cong(int a, int b) {     // định nghĩa thật nằm sau
    return a + b;
}`)}

<h2>3. Hàm void — không trả về gì</h2>
${codeAuto('cpp', `void inSao(int n) {          // void: chỉ làm việc, không return giá trị
    for (int i = 0; i < n; i++) cout << "*";
    cout << endl;
}`)}

<div class="callout bad">
<b>Bẫy: hàm phải khai báo TRƯỚC khi dùng</b>
Đặt hàm sau main mà không prototype → lỗi biên dịch "not declared". Quy ước thi: viết <strong>tất cả hàm phía trên main</strong> — khỏi cần prototype.
</div>

<div class="callout good">
<b>Tại sao cần hàm?</b>
Chia bài lớn thành phần nhỏ, test từng phần, dùng lại code. Đề thi câu "viết hàm kiểm tra số nguyên tố rồi dùng nó..." — kiểm tra kỹ năng tách bài toán.
</div>
`
    },
    python: {
      title: "Bài 7.1 — def: khai báo hàm trong Python",
      objectives: ["Viết def đầu tiên","Hiểu hàm có/không return","Không cần khai báo trước"],
      content: `
<h1>def — khai báo hàm trong Python</h1>

<h2>1. Hàm đầu tiên</h2>
${codeAuto('python', `def cong(a, b):          # không khai báo kiểu!
    return a + b

print(cong(3, 5))        # 8`)}

<h2>2. Python không cần prototype</h2>
<div class="callout good">
<b>Tự do hơn C++</b>
Python chỉ cần hàm được <strong>định nghĩa trước khi CHẠY tới dòng gọi</strong> — không phải trước trong file. Gọi trong <code>main()</code> ở cuối file là ổn:
${codeAuto('python', `def main():
    print(cong(3, 5))

def cong(a, b):          # định nghĩa SAU main() vẫn chạy được
    return a + b

if __name__ == "__main__":
    main()`)}

<h2>3. Hàm không return</h2>
${codeAuto('python', `def in_sao(n):
    print("*" * n)       # không return — trả về None ngầm

kq = in_sao(3)           # kq là None — bẫy gán kết quả hàm void!`)}

<div class="callout bad">
<b>Bẫy: quên return</b>
Hàm tính toán mà quên <code>return</code> thì trả về None — bài sai mà không báo lỗi. Luôn kiểm tra hàm có giá trị có <code>return</code> ở mọi nhánh.
</div>

<div class="callout good">
<b>Mặc định tham số</b>
<code>def chao(ten, loi_chao="Xin chao"):</code> — Python có tham số mặc định rất tiện, gọi <code>chao("Nam")</code> là đủ.
</div>
`
    },
    java: {
      title: "Bài 7.1 — static method: khai báo hàm trong Java",
      objectives: ["Viết static method","Hiểu khai báo không cần prototype","Hàm void vs có return"],
      content: `
<h1>static method — khai báo hàm trong Java</h1>

<h2>1. Hàm đầu tiên</h2>
${codeAuto('java', `// Trong một class, hàm = method. Cho bài thi dùng static:
static int cong(int a, int b) {
    return a + b;
}

public static void main(String[] args) {
    System.out.println(cong(3, 5));    // 8
}`)}

<h2>2. Không cần prototype</h2>
<div class="callout good">
<b>Java tự do hơn C++</b>
Thứ tự khai báo method trong class <strong>không quan trọng</strong> — main gọi method nằm dưới vẫn chạy. Không phải nhớ prototype như C++.
</div>

<h2>3. void và có trả về</h2>
${codeAuto('java', `static void inSao(int n) {              // void
    for (int i = 0; i < n; i++) System.out.print("*");
    System.out.println();
}

static boolean laNgto(int n) { ... }     // trả boolean — dùng trong if`)}

<div class="callout good">
<b>Tại sao static?</b>
main là static; muốn gọi thẳng mà không tạo đối tượng thì method cũng phải static. Quy ước toàn bộ hàm thi HSG Java viết <code>static</code>.
</div>
`
    }
  },
  '7.2': {
    cpp: {
      title: "Bài 7.2 — Tham số & giá trị trả về",
      objectives: ["Tham số truyền giá trị","Trả về nhiều kết quả bằng pair/không","Tham số mặc định & overload"],
      content: `
<h1>Tham số &amp; giá trị trả về</h1>

<h2>1. Truyền giá trị — bản sao</h2>
${codeAuto('cpp', `void tang(int x) { x++; }        // x là BẢN SAO — biến gốc không đổi
int n = 5;
tang(n);
cout << n;                       // vẫn 5`)}

<h2>2. Truyền tham chiếu &amp;</h2>
${codeAuto('cpp', `void tang(int &x) { x++; }       // & : làm việc TRỰC TIẾP trên biến gốc
tang(n);
cout << n;                       // 6 — n đã tăng`)}

<div class="callout bad">
<b>Bẫy: khi nào &amp;?</b>
Cần <strong>đổi</strong> biến gốc → dùng <code>&amp;</code>. Chỉ đọc + tránh copy mảng/xâu lớn → dùng <code>const string&amp;</code>. Copy mảng lớn không &amp; là TLE ẩn:
${codeAuto('cpp', `long long tongMang(const vector<int>& a) { ... }   // không copy`)}
</div>

<h2>3. Trả về nhiều giá trị</h2>
${codeAuto('cpp', `pair<int,int> maxMin(vector<int>& a) {
    return {a[0], a[0]};    // {max, min}
}
// Nhận: auto [mx, mn] = maxMin(a);   (C++17 structured binding)`)}

<div class="callout good">
<b>Quy tắc giá trị trả về</b>
Hàm khai báo <code>int</code> bắt buộc <code>return</code> int ở MỌI nhánh — thiếu một nhánh là undefined behavior khi chạy tới nhánh đó.
</div>
`
    },
    python: {
      title: "Bài 7.2 — Tham số & giá trị trả về (Python)",
      objectives: ["Hiểu truyền tham chiếu đối tượng","Mut vs immutable trong hàm","Trả nhiều giá trị bằng tuple"],
      content: `
<h1>Tham số &amp; giá trị trả về (Python)</h1>

<h2>1. Truyền "tham chiếu đối tượng"</h2>
${codeAuto('python', `def tang(ds):          # list là MUTABLE — hàm sửa được gốc
    ds.append(9)

a = [1, 2]
tang(a)
print(a)               # [1, 2, 9] — a đã đổi!`)}

<div class="callout bad">
<b>Bẫy: mutable đổi, immutable không</b>
List/dict sửa trong hàm là đổi thật. int/str trong hàm là tạo bản sao mới:
${codeAuto('python', `def tang_so(x): x += 1      # x chỉ là tên mới cùng giá trị
n = 5
tang_so(n)
print(n)                    # vẫn 5`)}

<h2>2. Trả nhiều giá trị — tuple tự động</h2>
${codeAuto('python', `def max_min(a):
    return max(a), min(a)          # trả tuple (mx, mn)

mx, mn = max_min(a)                 # giải nén — tiện hơn pair của C++`)}

<h2>3. Tham số mặc định &amp; từ khóa</h2>
${codeAuto('python', `def chao(ten, loi="Xin chao"):
    print(loi, ten)

chao("Nam")                          # Xin chao Nam
chao("Lan", "Chao")                  # Chao Lan`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python không có tham chiếu <code>&amp;</code> như C++ — dùng để trả nhiều giá trị bằng tuple + giải nén. Không overload hàm (định nghĩa sau ghi đè trước!) — dùng tham số mặc định thay thế.
</div>
`
    },
    java: {
      title: "Bài 7.2 — Tham số & giá trị trả về (Java)",
      objectives: ["Pass by value luôn","Đối tượng truyền tham chiếu","Trả nhiều giá trị bằng mảng/record"],
      content: `
<h1>Tham số &amp; giá trị trả về (Java)</h1>

<h2>1. Java luôn pass by value</h2>
${codeAuto('java', `static void tang(int x) { x++; }     // x là bản sao
int n = 5;
tang(n);
System.out.println(n);               // vẫn 5`)}

<h2>2. Nhưng đối tượng "truyền được" nội dung</h2>
${codeAuto('java', `static void them(ArrayList<Integer> ds) {
    ds.add(9);                        // ds là bản sao THAM CHIẾU — trỏ cùng list
}
ArrayList<Integer> a = new ArrayList<>(List.of(1, 2));
them(a);
System.out.println(a);               // [1, 2, 9]`)}

<div class="callout bad">
<b>Bẫy: mảng/ArrayList "sửa được gốc"</b>
int/long là value — không đổi trong hàm. Mảng, ArrayList, String là đối tượng — truyền "bản sao tham chiếu", nội dung sửa được nhưng gán lại tham số không ảnh hưởng gốc.
</div>

<h2>3. Trả nhiều giá trị</h2>
${codeAuto('java', `static int[] maxMin(int[] a) {
    return new int[]{a[0], a[0]};    // mảng [mx, mn]
}
int[] r = maxMin(a);
// Java 16+: record MaxMin(int mx, int mn) {} — sang trọng hơn`)}

<div class="callout good">
<b>Ghi nhớ</b>
Không có tham chiếu &amp; như C++. Cần nhiều giá trị: mảng nhỏ hoặc record. Không overload quá phức tạp — Java có overload nhưng dễ nhầm với tự chuyển kiểu số.
</div>
`
    }
  },
  '7.3': {
    cpp: {
      title: "Bài 7.3 — Phạm vi biến (scope)",
      objectives: ["Biến cục bộ vs toàn cục","Shadowing — biến cùng tên","Thói quen dùng biến an toàn"],
      content: `
<h1>Phạm vi biến (scope)</h1>

<h2>1. Cục bộ &amp; toàn cục</h2>
${codeAuto('cpp', `int g = 100;                 // TOÀN CỤC — mọi hàm thấy
void f() {
    int l = 1;               // CỤC BỘ — chỉ trong f
    cout << g;               // đọc được g
}`)}

<h2>2. Shadowing — cùng tên, khối trong thắng</h2>
${codeAuto('cpp', `int x = 5;
void f() {
    int x = 10;              // x mới che x toàn cục
    cout << x;               // 10 — x nội bộ
}`)}

<div class="callout bad">
<b>Bẫy: biến vòng lặp khai báo lại</b>
<code>for (int i...)</code> trong 2 vòng khác nhau là OK (mỗi vòng một i riêng). Nhưng khai báo i NgoÀi rồi dùng lại trong vòng lồng là lỗi logic hay gặp — tên rõ ràng (i/j/k) tránh nhầm.
</div>

<h2>3. Biến toàn cục trong thi</h2>
${codeAuto('cpp', `int n, a[100005];            // đề thi: n + mảng toàn cục cho gọn
void nhap() {
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Toàn cục được khởi tạo 0 tự động; cục bộ <strong>không</strong> — khai báo cục bộ quên gán là rác (undefined). Trong thi: mảng lớn để toàn cục (tránh nổ stack), biến đếm nhỏ để cục bộ.
</div>
`
    },
    python: {
      title: "Bài 7.3 — Phạm vi biến (Python)",
      objectives: ["Biến cục bộ & toàn cục","global để SỬA biến toàn cục","LEGB — thứ tự tìm biến"],
      content: `
<h1>Phạm vi biến (Python)</h1>

<h2>1. Cục bộ &amp; toàn cục</h2>
${codeAuto('python', `g = 100            # toàn cục

def f():
    l = 1          # cục bộ
    print(g)       # đọc toàn cục — OK, không cần gì thêm` )}

<h2>2. SỬA biến toàn cục phải global</h2>
${codeAuto('python', `dem = 0
def tang():
    global dem     # KHÔNG có global: python tạo biến cục bộ MỚI cùng tên!
    dem += 1

tang()
print(dem)         # 1`)}

<div class="callout bad">
<b>Bẫy kinh điển: UnboundLocalError</b>
<code>def f(): dem += 1</code> không global → Python nghĩ dem là cục bộ, chưa gán đã cộng → <code>UnboundLocalError</code> ngay dòng đầu chạy. Mẹo né: dùng list/dict (mutable) hoặc return thay vì global.
</div>

<h2>3. LEGB — thứ tự tìm biến</h2>
${codeAuto('python', `x = "toan cuc"               # G
def f():
    x = "ham"                # L — che G (shadowing)
    f()
print(x)                     # vẫn "toan cuc" — f không đụng x ngoài`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python học từ trong ra ngoài: <strong>L</strong>ocal → <strong>E</strong>nclosing → <strong>G</strong>lobal → <strong>B</strong>uilt-in. Thiết kế sạch: truyền tham số vào hàm và return kết quả — hạn chế global.
</div>
`
    },
    java: {
      title: "Bài 7.3 — Phạm vi biến (Java)",
      objectives: ["Biến cục bộ, thành viên lớp","Shadowing trong block","static cho biến toàn cục"],
      content: `
<h1>Phạm vi biến (Java)</h1>

<h2>1. Cục bộ &amp; thành viên lớp</h2>
${codeAuto('java', `public class Main {
    static int g = 100;              // "toàn cục" = static field

    static void f() {
        int l = 1;                   // cục bộ
        System.out.println(g);       // OK
    }
}`)}

<h2>2. Shadowing trong block</h2>
${codeAuto('java', `int x = 5;
{
    int y = 10;      // Java KHÔNG cho khai báo lại x cùng scope — an toàn hơn C++
}`)}

<div class="callout bad">
<b>Bẫy: biến cục bộ chưa gán</b>
<code>int x; System.out.println(x);</code> — lỗi biên dịch ngay ("might not have been initialized"). Java bắt chặt hơn C++ (C++ để dùng rác) — luôn gán giá trị khởi tạo: <code>int x = 0;</code>.
</div>

<h2>3. static field cho thi</h2>
${codeAuto('java', `static int n;
static int[] a = new int[100005];

static void nhap(Scanner sc) {
    n = sc.nextInt();
    for (int i = 0; i < n; i++) a[i] = sc.nextInt();
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
"Biến toàn cục Java" = static field trong class Main. Khai báo chưa khởi tạo là lỗi biên dịch — tốt hơn C++ nhưng phải có thói quen gán sẵn.
</div>
`
    }
  }
};


Object.assign(CH7, {
  '7.4': {
    cpp: {
      title: "Bài 7.4 — Hàm với mảng & xâu",
      objectives: ["Truyền mảng vào hàm (không copy)","Truyền vector theo tham chiếu","Hàm trả về xâu/vector"],
      content: `
<h1>Hàm với mảng &amp; xâu</h1>

<h2>1. Mảng thường — luôn "truyền theo tham chiếu"</h2>
${codeAuto('cpp', `// a[] trong hàm CHÍNH LÀ mảng gốc, không copy — sửa là đổi thật
void binhPhuong(int a[], int n) {
    for (int i = 0; i < n; i++) a[i] *= a[i];
}`)}

<h2>2. vector — nhớ &amp; để tránh copy</h2>
${codeAuto('cpp', `long long tong(const vector<int>& a) {   // const & : chỉ đọc, không copy
    long long s = 0;
    for (int x : a) s += x;
    return s;
}`)}

<div class="callout bad">
<b>Bẫy: truyền vector không &amp; là COPY TOÀN BỘ</b>
<code>void f(vector&lt;int&gt; a)</code> copy cả vector mỗi lần gọi — n=10⁵ gọi 10⁵ lần là TLE. Quy tắc: mảng/vector/xâu lớn <strong>luôn</strong> <code>const&amp;</code> (chỉ đọc) hoặc <code>&amp;</code> (cần sửa).
</div>

<h2>3. Trả về xâu / vector</h2>
${codeAuto('cpp', `string daoNguoc(string s) {
    reverse(s.begin(), s.end());
    return s;                   // trả bản sao — OK
}
vector<int> taoDS(int n) {
    vector<int> v;
    for (int i = 1; i <= n; i++) v.push_back(i);
    return v;
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Xâu nhỏ (<strong>≤ vài nghìn ký tự</strong>) trả về bằng giá trị thoải mái; vector lớn nên dùng tham chiếu hoặc move. Hàm với mảng: <strong>bắt buộc</strong> truyền kèm n vì mảng không tự biết kích thước.
</div>
`
    },
    python: {
      title: "Bài 7.4 — Hàm với list & chuỗi (Python)",
      objectives: ["List truyền theo tham chiếu","Nhớ copy() khi cần bản sao","Hàm nhận số lượng tham số tùy ý"],
      content: `
<h1>Hàm với list &amp; chuỗi (Python)</h1>

<h2>1. List — hàm sửa được gốc</h2>
${codeAuto('python', `def binh_phuong(a):        # a là tham chiếu — sửa là đổi thật
    for i in range(len(a)):
        a[i] *= a[i]

x = [1, 2, 3]
binh_phuong(x)
print(x)                   # [1, 4, 9]`)}

<h2>2. Cần giữ gốc thì copy</h2>
${codeAuto('python', `def khong_danh(a):
    b = a.copy()           # bản sao — b thay đổi không ảnh hưởng a
    b.append(999)
    return b`)}

<div class="callout bad">
<b>Bẫy: quên copy khi "không muốn sửa"</b>
Hàm xử lý list mà lỡ sửa phần tử là dữ liệu gốc đổi theo — lỗi ngầm. Quy ước an toàn: hàm chỉ đọc → <strong>không gán lại phần tử</strong>; hàm cần thử nghiệm → copy trước.
</div>

<h2>3. Tham số tùy ý *args</h2>
${codeAuto('python', `def tong(*so):             # nhận bao nhiêu số cũng được
    return sum(so)

print(tong(1, 2))          # 3
print(tong(1, 2, 3, 4))    # 10`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python list/xâu tự biết độ dài — không cần truyền n như C++. <code>*args</code> và <code>**kwargs</code> là tính năng hàm mạnh nhất Python — thi HSG chỉ cần *args.
</div>
`
    },
    java: {
      title: "Bài 7.4 — Hàm với mảng & chuỗi (Java)",
      objectives: ["Mảng truyền tham chiếu","varargs (...)","Hàm trả mảng/ArrayList"],
      content: `
<h1>Hàm với mảng &amp; chuỗi (Java)</h1>

<h2>1. Mảng — luôn truyền "tham chiếu"</h2>
${codeAuto('java', `static void binhPhuong(int[] a) {     // sửa là đổi gốc
    for (int i = 0; i < a.length; i++) a[i] *= a[i];
}
// Java mảng tự biết length — không cần truyền n!`)}

<h2>2. varargs — tham số tùy ý</h2>
${codeAuto('java', `static int tong(int... so) {           // ... = varargs
    int s = 0;
    for (int x : so) s += x;
    return s;
}
// tong(1, 2) hoặc tong(1, 2, 3, 4) — dùng như C printf`)}

<h2>3. Trả về mảng / ArrayList</h2>
${codeAuto('java', `static int[] taoDS(int n) {
    int[] v = new int[n];
    for (int i = 0; i < n; i++) v[i] = i + 1;
    return v;
}

static ArrayList<Integer> locChan(int[] a) {
    ArrayList<Integer> kq = new ArrayList<>();
    for (int x : a) if (x % 2 == 0) kq.add(x);
    return kq;
}`)}

<div class="callout bad">
<b>Bẫy: trả về ArrayList<Integer> tốn bộ nhớ</b>
Mảng int[] nhanh và gọn hơn ArrayList<Integer> (boxing). Đề tốc độ cao → trả mảng thường.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Mảng Java <strong>tự biết length</strong> — khác C++ (phải truyền n). varargs <code>int...</code> dùng khi số tham số linh hoạt. Chuỗi trả về bằng giá trị — String immutable nên an toàn.
</div>
`
    }
  },
  '7.5': {
    cpp: {
      title: "Bài 7.5 — Đệ quy nhập môn",
      objectives: ["Hiểu base case & recursive case","Viết giai thừa & Fibonacci","Nhận diện StackOverflow"],
      content: `
<h1>Đệ quy nhập môn</h1>

<h2>1. Đệ quy là gì?</h2>
<p>Hàm <strong>gọi chính nó</strong> với bài toán nhỏ hơn, đến khi gặp trường hợp nhỏ nhất (base case) thì dừng:</p>
${codeAuto('cpp', `long long giaiThua(int n) {
    if (n <= 1) return 1;              // BASE CASE — bắt buộc!
    return n * giaiThua(n - 1);        // RECURSIVE CASE
}`)}

<h2>2. Fibonacci — kinh điển để thấy vấn đề</h2>
${codeAuto('cpp', `long long fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);    // đúng nhưng CHẬM: O(2^n)
}
// n=40: hàng tỷ lần gọi! → học "nhớ lại" (memoization) chương 13`)}

<div class="callout bad">
<b>Thiếu base case = nổ stack</b>
<code>if (n == 1)</code> mà gọi <code>f(0), f(-1)...</code> vĩnh viễn → <code>StackOverflowError</code> / segfault. Mọi hàm đệ quy phải hỏi: "điều kiện nào DỪNG?"
</div>

<h2>3. Khi nào dùng đệ quy?</h2>
${codeAuto('cpp', `// Bài toán tự chia nhỏ: cây, tổ hợp, quay lui, tách chữ số
void inSo(int n) {                 // in chữ số từ trái sang
    if (n < 10) { cout << n; return; }
    inSo(n / 10);
    cout << n % 10;
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Công thức viết hàm đệ quy: (1) tìm base case, (2) giả sử hàm đúng cho bài nhỏ hơn, (3) ghép kết quả. Đệ quy đẹp nhưng phải chắc chắn dừng.
</div>
`
    },
    python: {
      title: "Bài 7.5 — Đệ quy nhập môn (Python)",
      objectives: ["Base case & recursive case","Giới hạn 1000 tầng mặc định","Fibonacci chậm — preview memoization"],
      content: `
<h1>Đệ quy nhập môn (Python)</h1>

<h2>1. Giai thừa</h2>
${codeAuto('python', `def giai_thua(n):
    if n <= 1:
        return 1                       # base case
    return n * giai_thua(n - 1)`)}

<h2>2. Giới hạn đệ quy Python</h2>
<div class="callout bad">
<b>RecursionError: vượt 1000 tầng!</b>
Python mặc định cho đệ quy ~1000 tầng — sâu hơn nổ <code>RecursionError</code>. Nâng giới hạn:
${codeAuto('python', `import sys
sys.setrecursionlimit(300000)          # để đủ cho bài quay lui lớn`)}
C++ chỉ bị giới hạn bộ nhớ stack (~1MB → hàng triệu tầng vẫn ổn hơn Python).
</div>

<h2>3. Fibonacci &amp; cảnh báo tốc độ</h2>
${codeAuto('python', `def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)     # O(2^n) — n=40 là chết

# Cách Python có sẵn (nhớ lại = lru_cache):
from functools import lru_cache

@lru_cache(None)
def fib_nhanh(n):
    if n <= 1:
        return n
    return fib_nhanh(n - 1) + fib_nhanh(n - 2)`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>@lru_cache</code> là pha bừa hàng của Python — thêm một dòng biến O(2ⁿ) thành O(n). Chi tiết đệ quy có nhớ ở chương 13; giờ chỉ cần biết nó tồn tại.
</div>
`
    },
    java: {
      title: "Bài 7.5 — Đệ quy nhập môn (Java)",
      objectives: ["Base case & recursive case","StackOverflowError khi đệ quy sâu","Fibonacci chậm — preview memoization"],
      content: `
<h1>Đệ quy nhập môn (Java)</h1>

<h2>1. Giai thừa</h2>
${codeAuto('java', `static long giaiThua(int n) {
    if (n <= 1) return 1;                 // base case
    return n * giaiThua(n - 1);
}`)}

<h2>2. StackOverflowError</h2>
<div class="callout bad">
<b>Java đệ quy sâu → nổ stack</b>
Mặc định stack Java ~512KB-1MB → khoảng 10-50 nghìn tầng. Bài quay lui sâu:
${codeAuto('java', `java -Xss256m Main       // tăng stack lên 256MB khi chạy`)}
Ví dụ đã thấy bài 1.5. C++ cũng nổ nhưng dễ tăng hơn; Python giới hạn 1000 tầng.
</div>

<h2>3. Fibonacci &amp; memoization preview</h2>
${codeAuto('java', `static long fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);       // O(2^n) — chậm!

// Có nhớ: HashMap<String, Long> hoặc mảng long[]:
static long[] mem = new long[100];
static long fibNhanh(int n) {
    if (n <= 1) return n;
    if (mem[n] != 0) return mem[n];
    return mem[n] = fibNhanh(n - 1) + fibNhanh(n - 2);
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Đệ quy Java nổ stack sớm hơn C++ — bài quay lui luôn chạy với <code>-Xss</code> tăng stack. Memoization dùng mảng long[] đơn giản nhất.
</div>
`
    }
  },
  '7.6': {
    cpp: {
      title: "Bài 7.6 — Viết hàm cho bài thi: modular code",
      objectives: ["Tách solve() theo template chuẩn","Nhóm logic vào hàm có tên rõ","Cấu trúc file thi HSG hoàn chỉnh"],
      content: `
<h1>Viết hàm cho bài thi — modular code</h1>

<h2>1. Template chuẩn đã học, giờ đầy đủ</h2>
${codeAuto('cpp', `#include <bits/stdc++.h>
using namespace std;

void nhap() { ... }
void solve() { ... }        // xử lý chính
void xuat() { ... }

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    nhap();
    solve();
    xuat();
    return 0;
}`)}

<h2>2. Tách hàm khi nào?</h2>
<table>
<tr><th>Dấu hiệu</th><th>Tách thành</th></tr>
<tr><td>Logic lặp lại 2+ lần</td><td>hàm dùng chung</td></tr>
<tr><td>Khối if/for dài &gt; 15 dòng</td><td>hàm có tên rõ nghĩa</td></tr>
<tr><td>Kiểm tra điều kiện phức</td><td>hàm trả boolean: <code>laHopLe()</code></td></tr>
</table>

<h2>3. Ví dụ bài thi thật</h2>
${codeAuto('cpp', `bool laNgto(int n) {
    if (n < 2) return false;
    for (int i = 2; (long long)i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}

int main() {
    int n; cin >> n;
    for (int i = 2; i <= n; i++)
        if (laNgto(i)) cout << i << " ";
}`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương hàm — code của bạn giờ modular, test được từng phần. Chương 8 đi sâu <strong>bộ nhớ &amp; tham chiếu</strong> — "máy móc" đứng sau mọi biến.
</div>
`
    },
    python: {
      title: "Bài 7.6 — Viết hàm cho bài thi (Python)",
      objectives: ["Template solve() của Python","Tách hàm theo dấu hiệu","Kết hợp hàm + input nhanh"],
      content: `
<h1>Viết hàm cho bài thi (Python)</h1>

<h2>1. Template chuẩn</h2>
${codeAuto('python', `import sys
input = sys.stdin.readline     # nhập nhanh

def la_ngto(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

def solve():
    n = int(input())
    print(" ".join(str(i) for i in range(2, n + 1) if la_ngto(i)))

solve()`)}

<h2>2. Tách hàm khi nào?</h2>
<table>
<tr><th>Dấu hiệu</th><th>Tách thành</th></tr>
<tr><td>Logic lặp lại 2+ lần</td><td>hàm dùng chung</td></tr>
<tr><td>Khối if/for dài &gt; 15 dòng</td><td>hàm có tên rõ</td></tr>
<tr><td>Kiểm tra phức</td><td><code>la_hop_le()</code> trả bool</td></tr>
</table>

<h2>3. Không dùng global — truyền vào, trả ra</h2>
${codeAuto('python', `# Sạch: dữ liệu vào qua tham số, ra qua return
def xu_ly(a):
    return [x * 2 for x in a]

a = list(map(int, input().split()))
print(*xu_ly(a))               # * giải nén list thành tham số print`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương hàm. <code>print(*list)</code> là mẹo in danh sách một dòng của Python. Chương 8: <strong>bộ nhớ &amp; tham chiếu</strong> — "máy móc" đứng sau mọi biến.
</div>
`
    },
    java: {
      title: "Bài 7.6 — Viết hàm cho bài thi (Java)",
      objectives: ["Template Main của Java","Tách hàm static","StringBuilder cho output"],
      content: `
<h1>Viết hàm cho bài thi (Java)</h1>

<h2>1. Template chuẩn</h2>
${codeAuto('java', `import java.util.*;

public class Main {
    static boolean laNgto(int n) {
        if (n < 2) return false;
        for (int i = 2; (long) i * i <= n; i++)
            if (n % i == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int i = 2; i <= n; i++)
            if (laNgto(i)) sb.append(i).append(' ');
        System.out.print(sb);
    }
}`)}

<h2>2. Tách hàm khi nào?</h2>
${codeAuto('java', `// Logic lặp lại → hàm dùng chung
// Đầu vào nhiều → tách hàm nhap(Scanner sc)
// Đầu ra lớn → tách hàm trả StringBuilder`)}

<h2>3. Không lạm dụng static field</h2>
${codeAuto('java', `// Ưu tiên truyền tham số vào method, trả kết quả ra — dễ test
static long tongMang(int[] a) { ... }

// Chỉ dùng static field cho: mảng lớn dùng chung, memoization`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương hàm — code Java thi giờ modular, tách solve/laNgto/xuat rõ ràng. Chương 8: <strong>bộ nhớ &amp; tham chiếu</strong>.
</div>
`
    }
  }
});

const CH8 = {
  '8.1': {
    cpp: {
      title: "Bài 8.1 — Con trỏ: biến lưu địa chỉ",
      objectives: ["Hiểu địa chỉ bộ nhớ & toán tử & *","Khai báo con trỏ","Gán qua con trỏ"],
      content: `
<h1>Con trỏ — biến lưu địa chỉ</h1>

<h2>1. Địa chỉ bộ nhớ</h2>
<p>Mọi biến nằm ở một ô bộ nhớ có <strong>địa chỉ</strong>. Con trỏ là biến chứa địa chỉ đó:</p>
${codeAuto('cpp', `int x = 42;
int* p = &x;           // &x = địa chỉ của x; p "trỏ tới" x
cout << *p;            // 42 — * : "lấy giá trị tại địa chỉ"
cout << p;             // 0x7ffd... — địa chỉ (in ra số hex)`)}

<h2>2. Gán qua con trỏ</h2>
${codeAuto('cpp', `*p = 100;              // x giờ là 100 — p trỏ tới x mà!
cout << x;             // 100`)}

<h2>3. Con trỏ NULL</h2>
${codeAuto('cpp', `int* p = nullptr;      // chưa trỏ vào đâu cả
if (p == nullptr) cout << "chua tro";`)}

<div class="callout bad">
<b>Sai dùng *p khi p chưa trỏ</b>
<code>int* p; *p = 5;</code> — p chứa địa chỉ RÁC, ghi vào đó là segfault hoặc hư dữ liệu khác. Con trỏ phải được gán địa chỉ hợp lệ trước khi *p.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>&amp;</code> = "địa chỉ của", <code>*</code> = "giá trị tại địa chỉ" — hai toán tử ngược nhau. Python/Java <strong>không có con trỏ công khai</strong> — bài 8.2 giải thích vì sao.
</div>
`
    },
    python: {
      title: "Bài 8.1 — Python không có con trỏ: mọi thứ là tham chiếu",
      objectives: ["Hiểu vì sao Python không cần con trỏ","Biến = nhãn dán trỏ tới đối tượng","id() xem 'địa chỉ'"],
      content: `
<h1>Python không có con trỏ</h1>

<h2>1. Biến là nhãn dán</h2>
<p>Trong C++ biến là <strong>ô bộ nhớ</strong> có địa chỉ. Trong Python biến chỉ là <strong>nhãn dán</strong> trỏ tới đối tượng — bạn không thể thao tác địa chỉ trực tiếp, và cũng không cần:</p>
${codeAuto('python', `x = [1, 2, 3]
y = x                  # y và x trỏ CÙNG list — không copy!
y.append(4)
print(x)               # [1, 2, 3, 4] — x đổi theo!`)}

<h2>2. id() — "địa chỉ" của Python</h2>
${codeAuto('python', `print(id(x), id(y))    # CÙNG số — cùng một đối tượng
print(x is y)          # True — is kiểm "cùng đối tượng"

a = [1, 2, 3]
b = a.copy()
print(a is b)          # False — hai đối tượng khác nhau
print(a == b)          # True — nội dung bằng nhau`)}

<h2>3. Immutable vs mutable — quan trọng nhất</h2>
${codeAuto('python', `# Mutable (list, dict, set): sửa nội dung, mọi nhãn thấy thay đổi
# Immutable (int, str, tuple): "sửa" = tạo đối tượng mới, nhãn cũ giữ nguyên
s = "abc"
t = s.upper()
print(s)               # "abc" — s không đổi` )}

<div class="callout good">
<b>Ghi nhớ</b>
C++ để bạn điều khiển địa chỉ (mạnh, nguy hiểm); Python che đi toàn bộ (an toàn, chậm hơn chút). Thi thuật toán: hiểu tham chiếu giúp tránh bug copy/duplicate list.
</div>
`
    },
    java: {
      title: "Bài 8.1 — Java không có con trỏ: tham chiếu đối tượng",
      objectives: ["Hiểu vì sao Java bỏ con trỏ công khai","Tham chiếu & NullPointerException","== vs equals cho đối tượng"],
      content: `
<h1>Java không có con trỏ</h1>

<h2>1. Tham chiếu ẩn — an toàn hơn</h2>
<p>C++ cho phép tính toán trên địa chỉ (con trỏ) — mạnh nhưng dễ segfault. Java giữ tham chiếu <strong>ẩn</strong>: biến đối tượng trỏ tới đối tượng, không cho đụng địa chỉ:</p>
${codeAuto('java', `int[] a = {1, 2, 3};
int[] b = a;               // b và a trỏ CÙNG mảng!
b[0] = 99;
System.out.println(a[0]);  // 99 — a đổi theo!`)}

<h2>2. null và NullPointerException</h2>
${codeAuto('java', `String s = null;           // không trỏ vào đâu cả
System.out.println(s.length());   // NullPointerException — chết ngay`)}

<h2>3. == vs equals vs is</h2>
${codeAuto('java', `int[] a = {1, 2}, b = {1, 2};
System.out.println(a == b);              // false — khác mảng
System.out.println(Arrays.equals(a, b)); // true — cùng nội dung
// Với String: s1 == s2 so tham chiếu; s1.equals(s2) so nội dung`)}

<div class="callout good">
<b>Ghi nhớ</b>
"Con trỏ của Java" = tham chiếu ẩn + null. Câu "NullPointer" là lỗi runtime số 1 của Java — kiểm null trước khi gọi hàm trên biến.
</div>
`
    }
  },
  '8.2': {
    cpp: {
      title: "Bài 8.2 — Truyền giá trị vs tham chiếu",
      objectives: ["So sánh pass by value/reference/pointer","Khi nào dùng cái nào","swap kinh điển"],
      content: `
<h1>Truyền giá trị vs tham chiếu</h1>

<h2>1. Ba cách truyền</h2>
${codeAuto('cpp', `void f(int x) { x++; }         // VALUE: bản sao
void g(int& x) { x++; }        // REFERENCE: biến gốc
void h(int* x) { (*x)++; }     // POINTER: qua địa chỉ
// Gọi: f(n); g(n); h(&n);
// Chỉ g và h đổi n thật. f đổi bản sao.`)}

<h2>2. swap kinh điển</h2>
${codeAuto('cpp', `void swapInt(int& a, int& b) {
    int t = a; a = b; b = t;
}
// Thư viện có sẵn: swap(a, b);`)}

<h2>3. Khi nào dùng cái nào</h2>
<table>
<tr><th>Mục đích</th><th>Cách</th></tr>
<tr><td>Chỉ đọc, đối tượng nhỏ (int)</td><td>giá trị <code>int x</code></td></tr>
<tr><td>Chỉ đọc, đối tượng lớn (vector, string)</td><td><code>const vector&lt;int&gt;&amp;</code></td></tr>
<tr><td>Cần sửa biến gốc</td><td><code>&amp;</code></td></tr>
</table>

<div class="callout bad">
<b>Bẫy: return địa chỉ biến cục bộ</b>
<code>int* f() { int x = 5; return &amp;x; }</code> — x chết khi hàm kết thúc, con trỏ trả về "dangling" — undefined behavior. Trả về giá trị hoặc cấp phát động.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Trong thi: dùng <code>&amp;</code> cho vector/string lớn (tránh copy), dùng giá trị cho int/long. Con trỏ thô chỉ xuất hiện khi học cấu trúc dữ liệu nâng cao.
</div>
`
    },
    python: {
      title: "Bài 8.2 — Mutable vs immutable khi truyền vào hàm (Python)",
      objectives: ["Immutable đổi không được, mutable được","Hành vi swap trong Python","Khi nào cần copy"],
      content: `
<h1>Mutable vs immutable khi truyền (Python)</h1>

<h2>1. Hành vi khác nhau theo kiểu</h2>
${codeAuto('python', `def tang(x):        # int — immutable: x là nhãn mới, không đổi gốc
    x += 1

def them(ds):       # list — mutable: đổi thật
    ds.append(9)

n = 5
tang(n)
print(n)            # 5

a = [1]
them(a)
print(a)            # [1, 9]`)}

<h2>2. swap trong Python</h2>
${codeAuto('python', `a, b = 1, 2
a, b = b, a         # swap một dòng — không cần hàm như C++!`)}

<h2>3. Khi nào copy?</h2>
${codeAuto('python', `# Hàm không muốn đụng list gốc:
def sao_cheu(ds):
    return ds.copy()           # hoặc list(ds), ds[:]

# Nested (list trong list) cần deep copy:
import copy
sau = copy.deepcopy(ds)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Không có <code>&amp;</code> hay <code>*</code> — hành vi tự quyết theo mutable/immutable. Nhớ bảng: <strong>int/str/tuple = không đổi; list/dict/set = đổi thật</strong>.
</div>
`
    },
    java: {
      title: "Bài 8.2 — Primitive vs đối tượng khi truyền vào hàm (Java)",
      objectives: ["Primitive là value, đối tượng là tham chiếu","Swap bằng mảng 1 phần tử","Khi nào copy"],
      content: `
<h1>Primitive vs đối tượng khi truyền (Java)</h1>

<h2>1. Hai hành vi</h2>
${codeAuto('java', `static void tang(int x) { x++; }        // int = value — không đổi gốc
static void them(int[] a) { a[0]++; }   // mảng = đối tượng — đổi thật

int n = 5;
tang(n);                                 // n vẫn 5
int[] a = {1};
them(a);                                 // a[0] thành 2`)}

<h2>2. Swap — không có &amp;, dùng mảng</h2>
${codeAuto('java', `static void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
}
swap(a, 0, 1);       // cách chuẩn thi Java — thay cho int& của C++`)}

<h2>3. Khi nào copy?</h2>
${codeAuto('java', `int[] saoChep = Arrays.copyOf(a, a.length);    // copy mảng
ArrayList<Integer> b = new ArrayList<>(ds);    // copy list`)}

<div class="callout good">
<b>Ghi nhớ</b>
Nhớ bảng: <strong>int/long/double/boolean = value</strong>; <strong>mảng, ArrayList, String (nội dung) = đối tượng</strong>. Swap bằng mảng nhỏ là kỹ thuật bắt buộc khi code sort thủ công Java.
</div>
`
    }
  },
  '8.3': {
    cpp: {
      title: "Bài 8.3 — Cấp phát động: new & delete",
      objectives: ["new/delete cơ bản","vector thay new/delete trong thi","new[] và delete[] phải đi cặp"],
      content: `
<h1>Cấp phát động — new &amp; delete</h1>

<h2>1. new / delete</h2>
${codeAuto('cpp', `int* p = new int(42);      // cấp phát 1 int trên HEAP
cout << *p;
delete p;                  // TRẢ lại bộ nhớ — bắt buộc

int* a = new int[1000];    // cấp mảng 1000 phần tử
delete[] a;                // TRẢ bằng delete[] (có cặp ngoặc!)`)}

<h2>2. Rò rỉ bộ nhớ (memory leak)</h2>
${codeAuto('cpp', `void leak() {
    int* p = new int[1000000];
    // quên delete[] p → 4MB "bốc hơi" mỗi lần gọi!
}`)}

<div class="callout bad">
<b>new mà không delete = leak</b>
Trong bài thi một lần chạy thì leak ít ảnh hưởng, nhưng tệp test lớn chạy nhiều lần hoặc xử lý nhiều đối tượng → hết bộ nhớ (MLE). new[] phải đi với delete[] — thiếu cả hai đều undefined.
</div>

<h2>3. Trong thi: dùng vector, quên new đi</h2>
${codeAuto('cpp', `vector<int> a(1000000);    // tự cấp phát, tự giải phóng, tự biết size
// Đó là lý do dân thi dùng vector 99% thời gian.`)}

<div class="callout good">
<b>Ghi nhớ</b>
new/delete chỉ xuất hiện khi học linked list, cây — cấu trúc tự nối thủ công. Mảng động dùng <strong>vector</strong> — RAII tự giải phóng, không bao giờ leak.
</div>
`
    },
    python: {
      title: "Bài 8.3 — Bộ nhớ trong Python: garbage collector lo hết",
      objectives: ["Không cần new/delete","GC tự thu khi không còn nhãn","Quản lý bộ nhớ hiệu quả khi thi"],
      content: `
<h1>Bộ nhớ trong Python</h1>

<h2>1. Không có new/delete</h2>
${codeAuto('python', `a = [0] * 1_000_000        # "cấp phát" — chỉ là tạo list
a = None                   # bỏ nhãn — GC tự thu khi không nhãn nào trỏ tới`)}
<p>Garbage Collector (GC) tự động giải phóng đối tượng không còn biến nào trỏ tới. Không bao giờ leak bộ nhớ kiểu C++.</p>

<h2>2. Nhưng bộ nhớ vẫn có giới hạn</h2>
<div class="callout bad">
<b>Python ngốn bộ nhớ hơn C++ nhiều lần</b>
1 list 10⁶ số int của Python tốn ~40MB (mỗi đối tượng int ~28 byte + con trỏ) — C++ chỉ 4MB. Bài bộ nhớ gắt (mảng 2 chiều lớn, DP dài) phải cẩn thận:
${codeAuto('python', `# Numpy nếu được phép; hoặc mảng 1 chiều thay 2 chiều
dp = [0] * (n + 1)          # thay [[0]*(n+1) for ...] khi chỉ cần 1 tầng`)}
</div>

<h2>3. Generator — tiết kiệm bộ nhớ</h2>
${codeAuto('python', `# list lưu TẤT CẢ; generator sinh từng cái khi cần
tong = sum(x * x for x in range(10**7))    # không tạo list 10^7
# so với: sum([x*x for x in range(10**7)]) — tốn bộ nhớ` )}

<div class="callout good">
<b>Ghi nhớ</b>
Python không leak kiểu C++, nhưng <strong>tiêu bộ nhớ tệ hơn</strong>. NghiMLE: dùng generator, ít list thừa, PyPy cho bài DP lớn.
</div>
`
    },
    java: {
      title: "Bài 8.3 — Bộ nhớ trong Java: GC lo, nhưng tiết kiệm vẫn phải biết",
      objectives: ["new không cần delete","GC tự thu","Tiết kiệm: int[] thay ArrayList, StringBuilder"],
      content: `
<h1>Bộ nhớ trong Java</h1>

<h2>1. new mà không cần delete</h2>
${codeAuto('java', `int[] a = new int[1000000];   // cấp phát
a = null;                     // bỏ tham chiếu — GC tự thu sau`)}
<p>Garbage Collector tự giải phóng đối tượng không còn tham chiếu. Không có leak kiểu C++, không có delete — nhưng bài tốn nhiều bộ nhớ vẫn MLE.</p>

<h2>2. Bộ nhớ của Java tệ hơn C++</h2>
<div class="callout bad">
<b>ArrayList&lt;Integer&gt; ngốn khủng khiếp</b>
Mỗi Integer là đối tượng ~16 byte + con trỏ — 10⁶ phần tử ≈ 40MB, trong khi <code>int[]</code> chỉ 4MB. Đề bộ nhớ gắt: <strong>dùng int[] thường</strong> thay ArrayList:
${codeAuto('java', `int[] a = new int[n];         // 4 byte/phần tử — chuẩn thi`)}
</div>

<h2>3. StringBuilder thay String nối</h2>
${codeAuto('java', `// Nối String trong vòng lặp tạo hàng nghìn String rác → GC chạy liên tục, chậm
StringBuilder sb = new StringBuilder();
for (int x : a) sb.append(x);
String kq = sb.toString();    // chỉ 1 chuỗi cuối cùng`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java GC an toàn nhưng <strong>bài MLE kinh điển là ArrayList&lt;Integer&gt;</strong>. Quy tắc: dữ liệu lớn dùng mảng thường; output lớn dùng StringBuilder.
</div>
`
    }
  }
};


Object.assign(CH8, {
  '8.4': {
    cpp: {
      title: "Bài 8.4 — Con trỏ & mảng (thay bằng vector)",
      objectives: ["Hiểu tên mảng = con trỏ phần tử đầu","Pointer arithmetic cơ bản","vector<int> thay thế an toàn"],
      content: `
<h1>Con trỏ &amp; mảng</h1>

<h2>1. Tên mảng là con trỏ phần tử đầu</h2>
${codeAuto('cpp', `int a[5] = {1, 2, 3, 4, 5};
int* p = a;              // a "tự sụt" thành &a[0]
cout << *(p + 2);        // 3 — p+2 dịch 2 phần tử (không phải 2 byte!)
cout << p[2];            // 3 — viết kiểu nào cũng vậy`)}

<h2>2. Pointer arithmetic — dịch theo KIỂU</h2>
${codeAuto('cpp', `// p+1 dịch 1 PHẦN TỬ (int = 4 byte) — không phải 1 byte
// Đó là cách reverse(a, a+n), sort(a, a+n) hoạt động: chúng nhận con trỏ đầu + cuối` )}

<h2>3. Trong thi: dùng vector</h2>
${codeAuto('cpp', `vector<int> v = {1, 2, 3, 4, 5};
v[2] = 9;                // an toàn hơn con trỏ thô
cout << v.size();        // tự biết kích thước — mảng thô không có`)}

<div class="callout bad">
<b>Bẫy: mảng thô không tự biết độ dài</b>
<code>sizeof(a)/sizeof(a[0])</code> chỉ đúng với mảng khai báo trong cùng scope — truyền qua hàm thì chỉ còn con trỏ. Đó là lý do phải truyền n kèm mảng. vector giải quyết tất cả.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Con trỏ + mảng là nền của C++ cũ, nhưng trong thi HSG hiện đại: <strong>vector cho mọi mảng động</strong>, mảng thô cho kích thước cố định. Hiểu pointer arithmetic để đọc được <code>sort(a, a+n)</code>.
</div>
`
    },
    python: {
      title: "Bài 8.4 — Slice & tham chiếu list (thay cho con trỏ-mảng)",
      objectives: ["Slice trả list MỚI hay tham chiếu?","islice cho bộ nhớ","Tránh copy khi duyệt đoạn"],
      content: `
<h1>Slice &amp; tham chiếu list</h1>

<h2>1. Slice tạo list MỚI</h2>
${codeAuto('python', `a = [1, 2, 3, 4, 5]
b = a[1:4]           # [2, 3, 4] — bản sao, không liên kết
b[0] = 99
print(a)             # a không đổi`)}

<h2>2. Slice lớn = tốn bộ nhớ</h2>
<div class="callout bad">
<b>Slice 10⁶ phần tử là copy 10⁶ phần tử</b>
Duyệt đoạn cần copy? Dùng chỉ số hoặc islice:
${codeAuto('python', `from itertools import islice
tong = sum(islice(a, 1, 4))       # duyệt KHÔNG copy
tong = sum(a[1:4])                # copy 3 phần tử — nhỏ thì ok`)}
</div>

<h2>3. Trả đoạn "nhẹ" bằng tham chiếu gián tiếp</h2>
${codeAuto('python', `# Muốn hàm làm việc trên đoạn a[l:r] không copy: truyền l, r
def xu_ly_doan(a, l, r):
    for i in range(l, r):
        a[i] *= 2`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python slice luôn copy — tiện nhưng tốn bộ nhớ với dữ liệu lớn. Dữ liệu to: dùng chỉ số + range, hoặc islice. Copy nhỏ thoải mái — đừng sợ.
</div>
`
    },
    java: {
      title: "Bài 8.4 — Mảng con & tham chiếu trong Java",
      objectives: ["Mảng Java luôn tham chiếu","copyOfRange khi cần bản đoạn","Duyệt đoạn bằng chỉ số"],
      content: `
<h1>Mảng con &amp; tham chiếu (Java)</h1>

<h2>1. Gán mảng = gán tham chiếu</h2>
${codeAuto('java', `int[] a = {1, 2, 3, 4, 5};
int[] b = a;                  // KHÔNG copy — cùng mảng!
b[0] = 99;
System.out.println(a[0]);     // 99`)}

<h2>2. Bản sao đoạn — copyOfRange</h2>
${codeAuto('java', `int[] d = Arrays.copyOfRange(a, 1, 4);   // {2,3,4} — bản mới
int[] full = Arrays.copyOf(a, a.length); // bản sao cả mảng`)}

<h2>3. Duyệt đoạn không copy</h2>
${codeAuto('java', `static long tongDoan(int[] a, int l, int r) {
    long s = 0;
    for (int i = l; i < r; i++) s += a[i];
    return s;
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>copyOfRange(l, r)</code> r loại trừ — giống slice Python. Copy đoạn nhỏ OK; đoạn lớn + gọi nhiều lần → truyền l, r duyệt bằng chỉ số (và prefix sum đã học 5.6 trả lời O(1)).
</div>
`
    }
  },
  '8.5': {
    cpp: {
      title: "Bài 8.5 — Bẫy bộ nhớ & lỗi kinh điển",
      objectives: ["Dangling pointer, double delete","Truy cập ngoài phạm vi","Checklist an toàn bộ nhớ"],
      content: `
<h1>Bẫy bộ nhớ &amp; lỗi kinh điển</h1>

<h2>1. Dangling pointer &amp; double delete</h2>
${codeAuto('cpp', `int* p = new int(5);
int* q = p;            // hai con trỏ cùng địa chỉ
delete p;
delete q;              // DOUBLE DELETE — undefined behavior!
cout << *p;            // USE AFTER FREE — cũng undefined`)}
<p>Sau delete, con trỏ thành "dangling" — trỏ tới bộ nhớ đã trả. Đọc/ghi là hành vi không xác định.</p>

<h2>2. Truy cập ngoài phạm vi</h2>
${codeAuto('cpp', `int a[10];
a[10] = 1;             // index 0..9 — a[10] là NGOÀI mảng
// Không báo lỗi biên dịch! Có thể sửa biến khác mà không biết.`)}

<h2>3. Checklist an toàn</h2>
${codeAuto('cpp', `// 1. Mảng kích thước 105 hoặc 1000005 toàn cục — đủ lớn hơn đề
// 2. Vòng for: i < n (không i <= n với mảng n phần tử)
// 3. i*i <= n dùng long long
// 4. Không return địa chỉ biến cục bộ
// 5. new/delete đi cặp — hoặc dùng vector hẳn`)}

<div class="callout good">
<b>Chúc mừng!</b>
Chương 8 kết thúc với thông điệp: <strong>vector thay new/delete, tham chiếu &amp; thay con trỏ thô</strong> trong thi. Chương 9: <strong>struct &amp; pair</strong> — nhóm dữ liệu thành đối tượng.
</div>
`
    },
    python: {
      title: "Bài 8.5 — Bẫy bộ nhớ trong Python",
      objectives: ["Bẫy copy/shallow copy","Mutual reference giữa biến","Checklist an toàn"],
      content: `
<h1>Bẫy bộ nhớ trong Python</h1>

<h2>1. Shallow copy — bẫy số 1</h2>
${codeAuto('python', `a = [[1, 2], [3, 4]]
b = a.copy()           # shallow: hàng ngoài copy, hàng TRONG vẫn chung!
b[0][0] = 99
print(a[0][0])         # 99 — a đổi theo!

import copy
b = copy.deepcopy(a)   # deep copy — độc lập hoàn toàn`)}

<h2>2. Chỉ số ngoài phạm vi → báo lỗi rõ</h2>
${codeAuto('python', `a = [1, 2, 3]
print(a[5])            # IndexError — Python báo ngay, tử tế hơn C++!`)}

<h2>3. Checklist an toàn</h2>
${codeAuto('python', `# 1. Tạo ma trận bằng [[0]*n for _ in range(m)] — KHÔNG [[0]*n]*m
# 2. Copy list lồng nhau phải deepcopy
# 3. Slice lớn → chỉ số hoặc islice
# 4. Nghi MLE → generator, ít list thừa`)}

<div class="callout good">
<b>Chúc mừng!</b>
Python an toàn hơn C++ ở bộ nhớ (IndexError ngay, GC tự thu) — bẫy của Python là <strong>copy/tham chiếu</strong>, không phải địa chỉ. Chương 9: <strong>struct &amp; pair</strong> — nhóm dữ liệu thành đối tượng.
</div>
`
    },
    java: {
      title: "Bài 8.5 — Bẫy bộ nhớ trong Java",
      objectives: ["NullPointerException & cách né","OutOfMemoryError với đối tượng","Checklist an toàn"],
      content: `
<h1>Bẫy bộ nhớ trong Java</h1>

<h2>1. NullPointerException — lỗi số 1</h2>
${codeAuto('java', `int[] a = null;
System.out.println(a.length);    // NullPointerException — chết ngay

// Né: kiểm trước
if (a != null && a.length > 0) { ... }`)}

<h2>2. Truy cập ngoài phạm vi → exception rõ ràng</h2>
${codeAuto('java', `int[] a = new int[10];
a[10] = 1;    // ArrayIndexOutOfBoundsException — báo ngay (tốt hơn C++)`)}

<h2>3. OutOfMemoryError với đối tượng</h2>
${codeAuto('java', `// ArrayList<Integer> 10^7 phần tử ≈ 400MB → OutOfMemoryError
int[] a = new int[10_000_000];    // 40MB — ổn`)}

<h2>4. Checklist an toàn</h2>
${codeAuto('java', `// 1. Kiểm null trước .length / .get
// 2. Dữ liệu lớn → int[] thay ArrayList<Integer>
// 3. Output lớn → StringBuilder
// 4. Đệ quy sâu → java -Xss256m`)}

<div class="callout good">
<b>Chúc mừng!</b>
Java báo lỗi bộ nhớ ngay (exception) — an toàn hơn C++, tốn bộ nhớ hơn. Quy tắc vàng: mảng thường cho dữ liệu lớn. Chương 9: <strong>struct &amp; pair</strong> — nhóm dữ liệu thành đối tượng.
</div>
`
    }
  }
});

const CH9 = {
  '9.1': {
    cpp: {
      title: "Bài 9.1 — struct: nhóm nhiều dữ liệu",
      objectives: ["Khai báo struct & dùng biến struct","Truy cập bằng .","Mảng struct"],
      content: `
<h1>struct — nhóm nhiều dữ liệu</h1>

<h2>1. Khai báo &amp; dùng</h2>
${codeAuto('cpp', `struct SinhVien {
    string ten;
    int tuoi;
    double diem;
};

SinhVien sv;
sv.ten = "Nam";
sv.tuoi = 16;
sv.diem = 9.5;
cout << sv.ten;          // truy cập bằng dấu chấm`)}

<h2>2. Khởi tạo gọn</h2>
${codeAuto('cpp', `SinhVien sv = {"Nam", 16, 9.5};      // theo thứ tự khai báo
vector<SinhVien> ds;
ds.push_back({"Lan", 16, 8.0});`)}

<h2>3. Mảng struct — dữ liệu bài quản lý</h2>
${codeAuto('cpp', `SinhVien a[1005];
int n; cin >> n;
for (int i = 0; i < n; i++)
    cin >> a[i].ten >> a[i].tuoi >> a[i].diem;`)}

<div class="callout good">
<b>Ghi nhớ</b>
struct = "kiểu dữ liệu tự tạo": nhóm các trường khác kiểu thành một đơn vị. Đề quản lý học sinh, sản phẩm, điểm... đều dùng struct. Truy cập <code>biến.trường</code>, con trỏ struct thì <code>p-&gt;trường</code>.
</div>
`
    },
    python: {
      title: "Bài 9.1 — Nhóm dữ liệu trong Python: dict, tuple, class",
      objectives: ["dict làm 'struct' nhanh nhất","dataclass khi cần chuẩn","class khi cần phương thức"],
      content: `
<h1>Nhóm dữ liệu trong Python</h1>

<h2>1. dict — "struct" nhanh nhất</h2>
${codeAuto('python', `sv = {"ten": "Nam", "tuoi": 16, "diem": 9.5}
print(sv["ten"])            # truy cập bằng khóa
ds = [
    {"ten": "Nam", "tuoi": 16, "diem": 9.5},
    {"ten": "Lan", "tuoi": 16, "diem": 8.0},
]`)}

<h2>2. dataclass — chuẩn tự động</h2>
${codeAuto('python', `from dataclasses import dataclass

@dataclass
class SinhVien:
    ten: str
    tuoi: int
    diem: float

sv = SinhVien("Nam", 16, 9.5)
print(sv.ten)               # truy cập bằng chấm như C++!
print(sv)                   # in đẹp tự động`)}

<h2>3. NamedTuple — nhẹ hơn dataclass</h2>
${codeAuto('python', `from collections import namedtuple
SV = namedtuple("SV", ["ten", "tuoi", "diem"])
sv = SV("Nam", 16, 9.5)
print(sv.ten, sv[0])        # vừa tên vừa chỉ số`)}

<div class="callout good">
<b>Ghi nhớ</b>
Thi nhanh: <strong>dict</strong>; cần so sánh/sắp xếp theo trường: <strong>dataclass</strong>; đọc code người khác: class thường. Cả ba đều thay struct C++ đầy đủ.
</div>
`
    },
    java: {
      title: "Bài 9.1 — Nhóm dữ liệu trong Java: class & record",
      objectives: ["class với field + constructor","record (Java 16+) — struct gọn nhất","ArrayList đối tượng"],
      content: `
<h1>Nhóm dữ liệu trong Java</h1>

<h2>1. class — cách cổ điển</h2>
${codeAuto('java', `static class SinhVien {
    String ten;
    int tuoi;
    double diem;
    SinhVien(String t, int u, double d) {
        ten = t; tuoi = u; diem = d;
    }
}

SinhVien sv = new SinhVien("Nam", 16, 9.5);
System.out.println(sv.ten);`)}

<h2>2. record — gọn như struct C++ (Java 16+)</h2>
${codeAuto('java', `record SinhVien(String ten, int tuoi, double diem) {}

SinhVien sv = new SinhVien("Nam", 16, 9.5);
System.out.println(sv.ten());
// constructor, equals, toString tự sinh!`)}

<h2>3. Mảng/ArrayList đối tượng</h2>
${codeAuto('java', `SinhVien[] ds = new SinhVien[n];
for (int i = 0; i < n; i++)
    ds[i] = new SinhVien(sc.next(), sc.nextInt(), sc.nextDouble());`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java bản mới (16+) có <code>record</code> — gần nhất với struct C++. Máy chấm cũ → viết class thủ công với constructor. Đối tượng là tham chiếu — <code>new</code> bắt buộc trước khi dùng từng phần tử mảng!
</div>
`
    }
  },
  '9.2': {
    cpp: {
      title: "Bài 9.2 — Mảng struct & sắp xếp theo trường",
      objectives: ["Sắp xếp struct theo một trường","sort với hàm so sánh","Bài quản lý học sinh hoàn chỉnh"],
      content: `
<h1>Mảng struct &amp; sắp xếp theo trường</h1>

<h2>1. Sắp xếp theo một trường</h2>
${codeAuto('cpp', `// Sắp xếp học sinh theo điểm GIẢM dần
sort(a, a + n, [](const SinhVien& x, const SinhVien& y) {
    return x.diem > y.diem;
});
// sort cần: #include <algorithm>`)}

<h2>2. Toán tử < trong struct</h2>
${codeAuto('cpp', `struct SinhVien {
    string ten; int tuoi; double diem;
    bool operator<(const SinhVien& o) const {
        return diem > o.diem;      // định nghĩa "nhỏ hơn" = điểm cao hơn
    }
};
// giờ sort(a, a+n) chạy không cần lambda`)}

<h2>3. Bài hoàn chỉnh: xếp hạng</h2>
${codeAuto('cpp', `// Đọc n học sinh, xếp hạng theo điểm giảm dần
for (int i = 0; i < n; i++) cout << i + 1 << ". " << a[i].ten << ": " << a[i].diem << endl;`)}

<div class="callout good">
<b>Ghi nhớ</b>
Hàm so sánh trả <strong>true khi x phải đứng trước y</strong>. Sắp giảm dần: <code>x.diem &gt; y.diem</code>. Hai trường cùng xét: so trường 1 trước, bằng nhau thì so trường 2 (bài 9.4).
</div>
`
    },
    python: {
      title: "Bài 9.2 — Sắp xếp danh sách đối tượng (Python)",
      objectives: ["sorted với key=","Sắp giảm dần reverse=True","Nhiều tiêu chí với tuple key"],
      content: `
<h1>Sắp xếp danh sách đối tượng (Python)</h1>

<h2>1. key= — sắp theo trường</h2>
${codeAuto('python', `ds = [{"ten": "Nam", "diem": 9.5}, {"ten": "Lan", "diem": 8.0}]
sx = sorted(ds, key=lambda sv: sv["diem"], reverse=True)   # giảm dần

# Với dataclass:
sx = sorted(ds, key=lambda sv: sv.diem, reverse=True)`)}

<h2>2. Không cần hàm so sánh — key đủ mọi thứ</h2>
${codeAuto('python', `# Nhiều tiêu chí: tuple key — điểm giảm, tên tăng
sx = sorted(ds, key=lambda sv: (-sv["diem"], sv["ten"]))
# Đảo dấu để "giảm dần" trong key — mẹo chuẩn Python`)}

<h2>3. Sắp tại chỗ</h2>
${codeAuto('python', `ds.sort(key=...)        # sort tại chỗ (đổi ds), không trả giá trị
sx = sorted(ds, ...)    # trả danh sách MỚI — giữ ds nguyên`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python <code>key=</code> + tuple là cách viết "nhiều tiêu chí" gọn nhất mọi ngôn ngữ. Với đối tượng không thể đảo dấu (chuỗi): dùng <code>functools.cmp_to_key</code> — hiếm khi cần.
</div>
`
    },
    java: {
      title: "Bài 9.2 — Sắp xếp mảng đối tượng (Java)",
      objectives: ["Arrays.sort với Comparator","Sắp giảm dần & nhiều tiêu chí","record + Comparable"],
      content: `
<h1>Sắp xếp mảng đối tượng (Java)</h1>

<h2>1. Comparator — sắp theo trường</h2>
${codeAuto('java', `Arrays.sort(ds, (x, y) -> Double.compare(y.diem, x.diem));  // điểm giảm

// Đọc: trả âm nếu x trước y. y - x = giảm dần` )}

<h2>2. Nhiều tiêu chí</h2>
${codeAuto('java', `// Điểm giảm, bằng điểm thì tên tăng
Arrays.sort(ds, (x, y) -> {
    if (x.diem != y.diem) return Double.compare(y.diem, x.diem);
    return x.ten.compareTo(y.ten);
});`)}

<h2>3. record + Comparable — cách sang</h2>
${codeAuto('java', `record SV(String ten, double diem) implements Comparable<SV> {
    public int compareTo(SV o) { return Double.compare(o.diem, diem); }
}
Arrays.sort(ds);       // không cần Comparator nữa`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>Double.compare(a, b)</code> thay vì <code>(int)(a-b)</code> — tránh sai với double và overflow int. Comparator lambda ngắn gọn — thi HSG Java dùng nó 90% thời gian.
</div>
`
    }
  },
  '9.3': {
    cpp: {
      title: "Bài 9.3 — pair & tuple: cặp và bộ giá trị",
      objectives: ["pair<first,second> cơ bản","pair trong sort & mảng đánh dấu","tuple cho 3 giá trị"],
      content: `
<h1>pair &amp; tuple</h1>

<h2>1. pair — cặp giá trị</h2>
${codeAuto('cpp', `#include <utility>
pair<int,int> p = {3, 5};
cout << p.first << " " << p.second;    // 3 5
p = {7, 2};                            // gán nhanh`)}

<h2>2. pair trong sort — siêu tiện</h2>
${codeAuto('cpp', `// Mảng điểm + tên dạng pair<diem, ten>
vector<pair<double,string>> v;
v.push_back({9.5, "Nam"});
v.push_back({8.0, "Lan"});
sort(v.begin(), v.end());    // tự sort theo first, bằng nhau theo second!`)}

<div class="callout good">
<b>pair tự biết so sánh</b>
So sánh first trước, bằng nhau thì second — tận dụng để sort hai tiêu chí <strong>không cần hàm so sánh</strong>. Muốn ngược chiều từng thành phần: dùng <code>greater&lt;pair&gt;</code> hoặc sign.
</div>

<h2>3. tuple — bộ 3+</h2>
${codeAuto('cpp', `tuple<int,string,double> t = {1, "Nam", 9.5};
cout << get<1>(t);                    // Nam
auto [x, y, z] = t;                   // C++17 gán nhanh`)}
`
    },
    python: {
      title: "Bài 9.3 — tuple: cặp & bộ giá trị (Python)",
      objectives: ["tuple cơ bản & giải nén","tuple làm key dict & trong sort","Nhiều giá trị trả về"],
      content: `
<h1>tuple — cặp &amp; bộ giá trị (Python)</h1>

<h2>1. tuple &amp; giải nén</h2>
${codeAuto('python', `p = (3, 5)
a, b = p                # giải nén
print(a, b)             # 3 5
x, y = y, x             # swap cũng nhờ tuple`)}

<h2>2. tuple trong sort &amp; dict</h2>
${codeAuto('python', `v = [(9.5, "Nam"), (8.0, "Lan")]
print(sorted(v))            # theo first, bằng nhau theo second — như pair C++

d = {(1, 2): "o"}           # tuple làm KEY dict được (immutable)
print(d[(1, 2)])`)}

<h2>3. Hàm trả nhiều giá trị = tuple</h2>
${codeAuto('python', `def chia(n, m):
    return n // m, n % m    # trả tuple 2 giá trị

thuong, du = chia(17, 5)`)}

<div class="callout good">
<b>Ghi nhớ</b>
tuple của Python ≈ pair/tuple C++: tự so sánh, làm key dict được (list thì không!). <code>a, b = ...</code> giải nén dùng khắp nơi — enumerate, items của dict đều trả tuple.
</div>
`
    },
    java: {
      title: "Bài 9.3 — Java không có pair sẵn: dùng mảng / record / SimpleEntry",
      objectives: ["int[] làm cặp số","record làm cặp","AbstractMap.SimpleEntry"],
      content: `
<h1>Java không có pair sẵn</h1>

<h2>1. Cặp số — mảng int[2]</h2>
${codeAuto('java', `int[] p = {3, 5};
System.out.println(p[0] + " " + p[1]);    // gọn nhất cho thi` )}

<h2>2. record — cặp có tên rõ</h2>
${codeAuto('java', `record Diem(double x, double y) {}
Diem p = new Diem(3.0, 5.0);
System.out.println(p.x());`)}

<h2>3. SimpleEntry từ thư viện</h2>
${codeAuto('java', `import java.util.AbstractMap;

AbstractMap.SimpleEntry<String, Double> p =
    new AbstractMap.SimpleEntry<>("Nam", 9.5);
System.out.println(p.getKey() + " " + p.getValue());`)}

<div class="callout bad">
<b>Java không so sánh cặp "tự động"</b>
C++ pair tự sort theo first/second; Java phải viết Comparator. Với cặp số, mẹo phổ biến: sort theo <code>(a[0], a[1])</code> bằng comparator 2 tầng, hoặc ghép thành long: <code>x * 1_000_000L + y</code> khi giới hạn cho phép.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Thi Java: cặp số → <code>int[]</code>; cặp có ý nghĩa → record; cần Map.entry → SimpleEntry. Không có cấu trúc sẵn như pair C++ là điểm khác lớn nhất.
</div>
`
    }
  }
};


Object.assign(CH9, {
  '9.4': {
    cpp: {
      title: "Bài 9.4 — So sánh tùy chỉnh nhiều tiêu chí",
      objectives: ["Hàm so sánh 2 tầng","Nghịch đảo tiêu chí","Bẫy khi so double"],
      content: `
<h1>So sánh tùy chỉnh nhiều tiêu chí</h1>

<h2>1. Hai tiêu chí — so trước, đồng thì so sau</h2>
${codeAuto('cpp', `// Điểm GIẢM dần; bằng điểm thì tên TĂNG dần (alphabet)
sort(a, a + n, [](const SinhVien& x, const SinhVien& y) {
    if (x.diem != y.diem) return x.diem > y.diem;
    return x.ten < y.ten;
});`)}

<h2>2. Nghịch đảo từng tiêu chí</h2>
${codeAuto('cpp', `// Tuổi tăng, rồi chiều cao giảm
return x.tuoi != y.tuoi ? x.tuoi < y.tuoi
                        : x.chieuCao > y.chieuCao;`)}

<div class="callout bad">
<b>Bẫy: so double bằng !=</b>
<code>x.diem != y.diem</code> với double cộng dồn sai số có thể lệch 1e-15 → so sánh "không bằng nhau" vô nghĩa. Nên so <code>fabs(x.diem - y.diem) &gt; 1e-9</code> rồi quyết, hoặc đổi điểm sang int (×100) nếu đề cho phép.
</div>

<h2>3. Kiểm thứ tự đúng chưa</h2>
${codeAuto('cpp', `// Test nhanh: in 3 phần tử đầu sau sort
for (int i = 0; i < min(3, n); i++) cout << a[i].ten << " " << a[i].diem << endl;`)}

<div class="callout good">
<b>Ghi nhớ</b>
Công thức 2 tiêu chí: <strong>if (khác nhau) so tiêu chí 1; else so tiêu chí 2</strong>. Hàm phải "ngặt" (a trước b khác b trước a) — không dùng &lt;= trong so sánh với sort.
</div>
`
    },
    python: {
      title: "Bài 9.4 — Sắp xếp nhiều tiêu chí (Python)",
      objectives: ["tuple key nhiều tầng","Đảo chiều từng tiêu chí","Tránh cmp_to_key khi có thể"],
      content: `
<h1>Sắp xếp nhiều tiêu chí (Python)</h1>

<h2>1. Tuple key — gọn nhất</h2>
${codeAuto('python', `# Điểm giảm, tên tăng:
sx = sorted(ds, key=lambda sv: (-sv["diem"], sv["ten"]))`)}

<h2>2. Đảo chiều tiêu chí số = đảo dấu</h2>
${codeAuto('python', `# Tiêu chí số: đảo dấu để giảm dần
key=lambda x: (-x.diem, x.ten)
# Tiêu chí chuỗi muốn GIẢM: chuỗi không đảo dấu được → trick với order:
# sort 2 lần, lần sau "ổn định" ghi đè (tận dụng sort ổn định của Python):
sx = sorted(ds, key=lambda x: x.ten)          # tên tăng trước
sx = sorted(sx, key=lambda x: x.diem, reverse=True)   # rồi điểm giảm`)}

<h2>3. cmp_to_key — khi logic phức tạp</h2>
${codeAuto('python', `from functools import cmp_to_key

def so_sanh(x, y):
    if x.diem != y.diem:
        return -1 if x.diem > y.diem else 1     # điểm giảm
    return -1 if x.ten < y.ten else 1           # tên tăng

sx = sorted(ds, key=cmp_to_key(so_sanh))`)}

<div class="callout good">
<b>Ghi nhớ</b>
90% bài chỉ cần <strong>tuple key + đảo dấu số</strong>. Python sort là <strong>ổn định</strong> (stablesort) — sort nhiều lần theo thứ tự ngược tiêu chí là cách gọn cho chuỗi cần giảm dần.
</div>
`
    },
    java: {
      title: "Bài 9.4 — So sánh nhiều tiêu chí (Java)",
      objectives: ["Comparator nhiều tầng","Nghịch đảo tiêu chí","Bẫy tràn int khi trừ"],
      content: `
<h1>So sánh nhiều tiêu chí (Java)</h1>

<h2>1. Comparator 2 tầng</h2>
${codeAuto('java', `Arrays.sort(ds, (x, y) -> {
    if (x.diem != y.diem) return Double.compare(y.diem, x.diem);  // giảm
    return x.ten.compareTo(y.ten);                                 // tăng
});`)}

<h2>2. Nghịch đảo tiêu chí</h2>
${codeAuto('java', `// Tuổi tăng, chiều cao giảm
(x, y) -> x.tuoi != y.tuoi ? Integer.compare(x.tuoi, y.tuoi)
                           : Double.compare(y.chieuCao, x.chieuCao)`)}

<div class="callout bad">
<b>Bẫy: (a - b) với số lớn</b>
<code>(x, y) -&gt; x - y</code> khi x,y gần 10⁹: hiệu tràn int, kết quả sai dấu! Dùng <code>Integer.compare(x, y)</code> / <code>Long.compare</code> / <code>Double.compare</code> — luôn an toàn.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Quy tắc comparator: trả <strong>âm</strong> nếu x trước y, <strong>dương</strong> nếu x sau y. Comparator.comparing + thenComparing là cách viết hiện đại:
${codeAuto('java', `Comparator.comparingDouble((SV x) -> -x.diem).thenComparing(x -> x.ten)`)}
`
    }
  },
  '9.5': {
    cpp: {
      title: "Bài 9.5 — Bài tổng hợp: quản lý danh sách học sinh",
      objectives: ["Vận dụng struct + sort + duyệt","Chương trình hoàn chỉnh đọc/nhập/xuất","Tư duy chia nhỏ bài lớn"],
      content: `
<h1>Bài tổng hợp — quản lý danh sách học sinh</h1>

<h2>Đề mẫu: đọc n học sinh (tên, điểm), xếp hạng theo điểm giảm, in top 3</h2>
${codeAuto('cpp', `#include <bits/stdc++.h>
using namespace std;

struct SV {
    string ten; double diem;
    bool operator<(const SV& o) const { return diem > o.diem; }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int n; cin >> n;
    vector<SV> ds(n);
    for (auto& sv : ds) cin >> sv.ten >> sv.diem;

    sort(ds.begin(), ds.end());

    for (int i = 0; i < min(3, n); i++)
        cout << i + 1 << ". " << ds[i].ten << " " << ds[i].diem << endl;
    return 0;
}`)}

<h2>Phân tích cấu trúc</h2>
<ul>
<li><strong>struct SV</strong> — nhóm tên + điểm, định nghĩa so sánh ngay trong struct</li>
<li><strong>vector</strong> — danh sách động kích thước n</li>
<li><strong>sort</strong> — dùng operator&lt; đã định nghĩa</li>
<li><strong>min(3, n)</strong> — chốt an toàn khi n &lt; 3</li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Bạn vừa "đóng gói" gần như toàn bộ kiến thức chương 5-9 vào một bài. Chương 10: <strong>STL container</strong> — vũ khí chính thức của dân chuyên Tin C++.
</div>
`
    },
    python: {
      title: "Bài 9.5 — Bài tổng hợp: quản lý danh sách học sinh (Python)",
      objectives: ["Vận dụng dict/dataclass + sorted","Chương trình hoàn chỉnh","Tư duy chia nhỏ"],
      content: `
<h1>Bài tổng hợp — quản lý danh sách học sinh (Python)</h1>

<h2>Đề mẫu: xếp hạng theo điểm giảm, in top 3</h2>
${codeAuto('python', `import sys
input = sys.stdin.readline

n = int(input())
ds = []
for _ in range(n):
    ten, diem = input().split()
    ds.append((ten, float(diem)))

ds.sort(key=lambda sv: -sv[1])          # điểm giảm

for i in range(min(3, n)):
    print(f"{i+1}. {ds[i][0]} {ds[i][1]}")`)}

<h2>Phân tích cấu trúc</h2>
<ul>
<li><strong>tuple (ten, diem)</strong> — nhẹ hơn dict khi trường cố định</li>
<li><strong>sorted với key=-diem</strong> — đảo dấu số để giảm dần</li>
<li><strong>min(3, n)</strong> — an toàn khi n nhỏ</li>
</ul>

<h2>Biến thể với dataclass</h2>
${codeAuto('python', `from dataclasses import dataclass

@dataclass
class SV:
    ten: str
    diem: float

ds.sort(key=lambda sv: -sv.diem)`)}

<div class="callout good">
<b>Chúc mừng!</b>
Chương 5-9 đóng gói trong ~20 dòng Python. Chương 10: <strong>container</strong> — list/set/dict/deque, vũ khí chính của dân thi Python.
</div>
`
    },
    java: {
      title: "Bài 9.5 — Bài tổng hợp: quản lý danh sách học sinh (Java)",
      objectives: ["Vận dụng record + Arrays.sort","Chương trình hoàn chỉnh","StringBuilder cho output"],
      content: `
<h1>Bài tổng hợp — quản lý danh sách học sinh (Java)</h1>

<h2>Đề mẫu: xếp hạng theo điểm giảm, in top 3</h2>
${codeAuto('java', `import java.util.*;

public class Main {
    record SV(String ten, double diem) {}

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        SV[] ds = new SV[n];
        for (int i = 0; i < n; i++)
            ds[i] = new SV(sc.next(), sc.nextDouble());

        Arrays.sort(ds, (x, y) -> Double.compare(y.diem(), x.diem()));

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < Math.min(3, n); i++)
            sb.append(i + 1).append(". ").append(ds[i].ten())
              .append(' ').append(ds[i].diem()).append('\\n');
        System.out.print(sb);
    }
}`)}

<h2>Phân tích cấu trúc</h2>
<ul>
<li><strong>record SV</strong> — nhóm dữ liệu gọn nhất (Java 16+); máy cũ → class thủ công</li>
<li><strong>Comparator Double.compare(y, x)</strong> — giảm dần, tránh tràn int</li>
<li><strong>StringBuilder</strong> — output gọn một lần in</li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Đóng gói chương 5-9 trong ~20 dòng Java. Chương 10: <strong>collections</strong> — ArrayList, Stack, Queue, Deque — vũ khí chính của dân thi Java.
</div>
`
    }
  }
});

const CH10 = {
  '10.1': {
    cpp: {
      title: "Bài 10.1 — vector: mảng động của C++",
      objectives: ["Khai báo, push_back, size","Truy cập & duyệt vector","resize và khởi tạo giá trị"],
      content: `
<h1>vector — mảng động</h1>

<h2>1. Cơ bản</h2>
${codeAuto('cpp', `#include <vector>
vector<int> v;                 // rỗng, tự lớn
v.push_back(7);                // thêm cuối
v.push_back(3);
cout << v.size();              // 2
cout << v[0];                  // 7`)}

<h2>2. Khởi tạo có sẵn</h2>
${codeAuto('cpp', `vector<int> a(n);              // n phần tử = 0
vector<int> b(n, 5);           // n phần tử = 5
vector<int> c = {1, 2, 3};     // danh sách khởi tạo
vector<vector<int>> mt(m, vector<int>(n, 0));   // ma trận m×n toàn 0`)}

<h2>3. Duyệt</h2>
${codeAuto('cpp', `for (int i = 0; i < (int)v.size(); i++) cout << v[i];
for (int x : v) cout << x;     // range-for — gọn nhất`)}

<div class="callout bad">
<b>Bẫy: v.size() là unsigned</b>
<code>v.size() - 1</code> khi v rỗng là số cực lớn (unsigned)! Ép <code>(int)v.size()</code> hoặc dùng range-for. Bẫy vòng for ngược: <code>for (int i = v.size()-1; i &gt;= 0; i--)</code> — khai báo int i thì OK.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
vector thay thế mọi mảng động — push_back tự lớn, auto giải phóng. Mảng 2 chiều: <code>vector&lt;vector&lt;int&gt;&gt;</code>. Không bao giờ dùng new[] trong thi nữa.
</div>
`
    },
    python: {
      title: "Bài 10.1 — list của Python chính là mảng động",
      objectives: ["list = vector của C++","append/pop/extend","Hiểu chi phí của từng thao tác"],
      content: `
<h1>list — mảng động của Python</h1>

<h2>1. Cơ bản — giống vector C++</h2>
${codeAuto('python', `v = []
v.append(7)            # push_back
v.append(3)
print(len(v))          # size
print(v[0])            # truy cập O(1)` )}

<h2>2. Các thao tác chuẩn</h2>
${codeAuto('python', `v.extend([1, 2, 3])    # nối list — nhanh hơn append từng cái
v.insert(0, 9)         # chèn giữa — O(n) chậm, tránh trong vòng lặp
x = v.pop()            # lấy & xóa cuối — O(1)
y = v.pop(0)           # lấy & xóa đầu — O(n) CHẬM → dùng deque!` )}

<h2>3. Khởi tạo</h2>
${codeAuto('python', `a = [0] * n            # n phần tử 0
mt = [[0] * n for _ in range(m)]    # ma trận (nhớ bài 5.4!)`)}

<div class="callout bad">
<b>Bảng chi phí thao tác list</b>
Truy cập <code>v[i]</code>: O(1). append cuối: O(1). insert/pop <strong>đầu hoặc giữa</strong>: O(n) — dịch toàn bộ. Đoạn "queue" dùng list.pop(0) là TLE kinh điển — phải dùng deque (bài 10.5).
</div>

<div class="callout good">
<b>Ghi nhớ</b>
list của Python ≈ vector C++ (append cuối O(1)). Điểm khác: list cho kiểu hỗn hợp (không khai báo kiểu). pop(0) chậm — quy tắc nhớ.
</div>
`
    },
    java: {
      title: "Bài 10.1 — ArrayList: mảng động của Java",
      objectives: ["ArrayList add/get/size","int[] khi tốc độ","LinkedList vs ArrayList"],
      content: `
<h1>ArrayList — mảng động của Java</h1>

<h2>1. Cơ bản</h2>
${codeAuto('java', `import java.util.ArrayList;

ArrayList<Integer> v = new ArrayList<>();
v.add(7);                       // thêm cuối
v.add(3);
System.out.println(v.size());   // 2
System.out.println(v.get(0));   // 7 — KHÔNG dùng v[0]!`)}

<h2>2. Khởi tạo có sẵn</h2>
${codeAuto('java', `int[] a = new int[n];                          // mảng thường toàn 0
ArrayList<Integer> b = new ArrayList<>(n);     // sức chứa ban đầu
ArrayList<Integer> c = new ArrayList<>(List.of(1, 2, 3));`)}

<h2>3. int[] vs ArrayList&lt;Integer&gt;</h2>
<table>
<tr><th></th><th>int[]</th><th>ArrayList&lt;Integer&gt;</th></tr>
<tr><td>Truy cập</td><td>a[i] — O(1), nhanh</td><td>get(i) — O(1), chậm hơn (boxing)</td></tr>
<tr><td>Bộ nhớ</td><td>4 byte/phần tử</td><td>~20+ byte/phần tử</td></tr>
<tr><td>Thêm phần tử</td><td>thủ công</td><td>add() tự lớn</td></tr>
</table>

<div class="callout good">
<b>Ghi nhớ</b>
Thi tốc độ: <code>int[]</code> khi biết n. Cần thêm/xóa linh hoạt: ArrayList. LinkedList hiếm khi thắng — chậm hơn ArrayList ở mọi thao tác thông thường.
</div>
`
    }
  },
  '10.2': {
    cpp: {
      title: "Bài 10.2 — Thao tác vector: insert, erase, find, sort",
      objectives: ["insert/erase vị trí bất kỳ","find & binary search với vector","Chuyển vector ↔ mảng thô"],
      content: `
<h1>Thao tác vector</h1>

<h2>1. Chèn &amp; xóa tại vị trí</h2>
${codeAuto('cpp', `vector<int> v = {1, 2, 3, 4};
v.insert(v.begin() + 2, 99);     // {1, 2, 99, 3, 4} — O(n)
v.erase(v.begin() + 1);          // xóa phần tử vị trí 1 — O(n)
v.pop_back();                    // xóa cuối — O(1) nhanh`)}

<h2>2. Tìm kiếm</h2>
${codeAuto('cpp', `// Tìm tuyến tính O(n)
auto it = find(v.begin(), v.end(), 3);
if (it != v.end()) cout << "co, vi tri " << it - v.begin();

// Đã sort → tìm nhị phân O(log n)
sort(v.begin(), v.end());
bool co = binary_search(v.begin(), v.end(), 3);`)}

<h2>3. Xóa toàn bộ giá trị</h2>
${codeAuto('cpp', `// remove-erase idiom: xóa mọi phần tử bằng 3
v.erase(remove(v.begin(), v.end(), 3), v.end());`)}

<div class="callout good">
<b>Ghi nhớ</b>
insert/erase giữa vector là O(n) — dữ liệu lớn &amp; thao tác nhiều → dùng deque (chèn 2 đầu O(1)) hoặc list. find + sort là bộ đôi dùng suốt trong thi.
</div>
`
    },
    python: {
      title: "Bài 10.2 — Thao tác list: insert, remove, in, index (Python)",
      objectives: ["insert/remove/index/pop","in để kiểm tồn tại O(1) — thay find","sort tại chỗ"],
      content: `
<h1>Thao tác list (Python)</h1>

<h2>1. Chèn &amp; xóa</h2>
${codeAuto('python', `v = [1, 2, 3, 4]
v.insert(2, 99)        # chèn tại vị trí 2 — O(n)
v.remove(2)            # xóa GIÁ TRỊ đầu tiên bằng 2 — O(n)
v.pop()                # xóa cuối O(1)
v.pop(1)               # xóa tại vị trí 1 — O(n)` )}

<h2>2. Tìm kiếm</h2>
${codeAuto('python', `print(3 in v)          # True/False — O(n) tuyến tính
print(v.index(3))      # vị trí đầu tiên; không thấy → ValueError
# O(log n) khi đã sort:
import bisect
v.sort()
print(bisect.bisect_left(v, 3))    # vị trí chèn — binary search` )}

<h2>3. Sắp xếp tại chỗ</h2>
${codeAuto('python', `v.sort()                       # tăng dần
v.sort(reverse=True)           # giảm dần`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>x in list</code> là cách Python viết <code>find</code> của C++. <strong>set/dict kiểm tra O(1)</strong> — khi cần tìm nhiều lần, chuyển sang set (<code>s = set(v)</code>) thay vì tìm trong list hàng nghìn lần.
</div>
`
    },
    java: {
      title: "Bài 10.2 — Thao tác ArrayList: add, remove, contains (Java)",
      objectives: ["add(i, e) / remove(i) / contains","indexOf","sort & binarySearch"],
      content: `
<h1>Thao tác ArrayList (Java)</h1>

<h2>1. Chèn &amp; xóa</h2>
${codeAuto('java', `ArrayList<Integer> v = new ArrayList<>(List.of(1, 2, 3, 4));
v.add(2, 99);          // chèn tại vị trí 2 — O(n)
v.remove(1);           // xóa tại VỊ TRÍ 1 (Integer thì remove(Object)!)
v.remove(Integer.valueOf(3));   // xóa GIÁ TRỊ 3
System.out.println(v.size());`)}

<div class="callout bad">
<b>Bẫy remove(int)</b>
<code>remove(3)</code> với list &lt;Integer&gt; xóa <strong>vị trí 3</strong>, không phải giá trị 3! Xóa theo giá trị phải viết <code>remove(Integer.valueOf(3))</code>. Bug kinh điển Java.
</div>

<h2>2. Tìm kiếm</h2>
${codeAuto('java', `boolean co = v.contains(3);          // O(n)
int vt = v.indexOf(3);               // -1 nếu không thấy

int[] a = {1, 2, 3, 4};
Arrays.sort(a);
System.out.println(Arrays.binarySearch(a, 3));   // 2 — O(log n)` )}

<h2>3. Sắp xếp</h2>
${codeAuto('java', `Collections.sort(v);                       // tăng dần
v.sort(Comparator.reverseOrder());         // giảm dần`)}

<div class="callout good">
<b>Ghi nhớ</b>
contains/indexOf là tuyến tính — cần tìm nhiều lần → HashSet. <code>Arrays.binarySearch</code> yêu cầu mảng ĐÃ sort (quên sort là kết quả sai ngầm).
</div>
`
    }
  }
};


Object.assign(CH10, {
  '10.3': {
    cpp: {
      title: "Bài 10.3 — Stack: vào sau ra trước (LIFO)",
      objectives: ["push/pop/top của stack","Mô phỏng bằng vector khi cần duyệt","Bài kinh điển: dấu ngoặc đúng"],
      content: `
<h1>Stack — vào sau, ra trước</h1>

<h2>1. Cú pháp</h2>
${codeAuto('cpp', `#include <stack>
stack<int> st;
st.push(1);          // đặt lên đỉnh
st.push(2);
cout << st.top();    // 2 — xem đỉnh
st.pop();            // lấy đỉnh ra (không trả giá trị!)
cout << st.top();    // 1`)}

<h2>2. Bài kinh điển: ngoặc đúng</h2>
${codeAuto('cpp', `// "(()())" đúng, "())" sai — kiểm bằng stack
for (char c : s) {
    if (c == '(') st.push(c);
    else if (!st.empty()) st.pop();   // gặp ')' hả 1 '('
    else { cout << "SAI"; return 0; }
}
cout << (st.empty() ? "DUNG" : "SAI");`)}

<h2>3. Mô phỏng bằng vector</h2>
${codeAuto('cpp', `vector<int> v;
v.push_back(x);      // push
v.back();            // top
v.pop_back();        // pop
// Ưu điểm: duyệt được toàn stack, dùng được range-for`)}

<div class="callout bad">
<b>pop không trả giá trị</b>
<code>int x = st.pop();</code> không biên dịch được! Phải <code>x = st.top(); st.pop();</code> — cặp đôi luôn.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Stack = đĩa xếp chồng: vào sau ra trước. Ứng dụng thi: ngoặc đúng, undo, duyệt DFS đệ quy (chương 16), tính biểu thức postfix.
</div>
`
    },
    python: {
      title: "Bài 10.3 — Stack trong Python: list làm stack",
      objectives: ["append/pop làm stack","Bài ngoặc đúng","Không cần class stack riêng"],
      content: `
<h1>Stack trong Python — list là đủ</h1>

<h2>1. list = stack chuẩn</h2>
${codeAuto('python', `st = []
st.append(1)        # push cuối — O(1)
st.append(2)
print(st[-1])       # top — không xóa
x = st.pop()        # pop cuối — O(1)
print(st)           # [1]`)}

<h2>2. Bài kinh điển: ngoặc đúng</h2>
${codeAuto('python', `s = "(()())"
ok = True
st = []
for c in s:
    if c == '(':
        st.append(c)
    elif st:
        st.pop()
    else:
        ok = False
        break
print("DUNG" if ok and not st else "SAI")`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python không có class stack riêng — <strong>list.append + list.pop</strong> là stack chuẩn (cả hai O(1)). Mọi bài stack của thi HSG đều code được bằng vài dòng list.
</div>
`
    },
    java: {
      title: "Bài 10.3 — Stack trong Java: ArrayDeque là chuẩn",
      objectives: ["ArrayDeque push/pop/peek","Tại sao không dùng class Stack cũ","Bài ngoặc đúng"],
      content: `
<h1>Stack trong Java — ArrayDeque</h1>

<h2>1. ArrayDeque = stack nhanh nhất</h2>
${codeAuto('java', `import java.util.ArrayDeque;

ArrayDeque<Integer> st = new ArrayDeque<>();
st.push(1);              // đẩy lên đỉnh
st.push(2);
System.out.println(st.peek());   // 2 — xem đỉnh
int x = st.pop();                // lấy đỉnh ra
System.out.println(st.peek());   // 1`)}

<div class="callout bad">
<b>Không dùng class Stack của java.util cũ!</b>
<code>Stack</code> kế thừa Vector — đồng bộ hóa không cần thiết, chậm. <strong>ArrayDeque là lựa chọn chính thức</strong> được khuyến nghị từ Java 6. Trong thi luôn dùng ArrayDeque.
</div>

<h2>2. Bài ngoặc đúng</h2>
${codeAuto('java', `ArrayDeque<Character> st = new ArrayDeque<>();
boolean ok = true;
for (char c : s.toCharArray()) {
    if (c == '(') st.push(c);
    else if (!st.isEmpty()) st.pop();
    else { ok = false; break; }
}
System.out.println(ok && st.isEmpty() ? "DUNG" : "SAI");`)}

<div class="callout good">
<b>Ghi nhớ</b>
push/pop/peek của ArrayDeque O(1). Stack ứng dụng: ngoặc, undo, DFS. isEmpty() kiểm trước pop/peek để tránh NoSuchElementException.
</div>
`
    }
  },
  '10.4': {
    cpp: {
      title: "Bài 10.4 — Queue: vào trước ra trước (FIFO)",
      objectives: ["push/pop/front của queue","Khác stack thế nào","Bài kinh điển: xếp hàng, BFS"],
      content: `
<h1>Queue — vào trước, ra trước</h1>

<h2>1. Cú pháp</h2>
${codeAuto('cpp', `#include <queue>
queue<int> q;
q.push(1);            // vào CUỐI hàng
q.push(2);
cout << q.front();    // 1 — đầu hàng (ra trước)
cout << q.back();     // 2 — cuối hàng
q.pop();              // đầu hàng rời đi (không trả giá trị)
cout << q.front();    // 2`)}

<h2>2. Stack vs Queue — chỉ khác vị trí lấy ra</h2>
<table>
<tr><th></th><th>Stack (LIFO)</th><th>Queue (FIFO)</th></tr>
<tr><td>Lấy ra từ</td><td>top — nơi vừa đặt vào</td><td>front — nơi vào TRƯỚC hết</td></tr>
<tr><td>Hình ảnh</td><td>đĩa xếp chồng</td><td>hàng đợi xe</td></tr>
<tr><td>Ứng dụng</td><td>undo, DFS</td><td>BFS, xử lý hàng đợi</td></tr>
</table>

<h2>3. Bài xếp hàng</h2>
${codeAuto('cpp', `// n khách vào theo thứ tự, mỗi khách phục hồi t giây — in thời gian phục hồi từng người
while (!q.empty()) {
    int khach = q.front();
    q.pop();
    // xử lý...
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
queue không duyệt được (chỉ front/back) — cần duyệt thì mô phỏng bằng deque hoặc vector + con trỏ đầu. BFS toàn phần dùng queue — chương 16.
</div>
`
    },
    python: {
      title: "Bài 10.4 — Queue trong Python: collections.deque",
      objectives: ["deque popleft — tại sao không phải list.pop(0)","Bài hàng đợi","Queue cho BFS"],
      content: `
<h1>Queue trong Python — deque</h1>

<h2>1. Tại sao phải deque?</h2>
${codeAuto('python', `from collections import deque

q = deque()
q.append(1)          # vào cuối hàng — O(1)
q.append(2)
print(q[0])          # đầu hàng
x = q.popleft()      # ĐẦU hàng rời — O(1)
print(q)             # deque([2])`)}

<div class="callout bad">
<b>list.pop(0) là O(n) — cháy khi n lớn</b>
<code>list.pop(0)</code> dịch toàn list. deque.popleft() là O(1). Hàng đợi 10⁵ phần tử: list chậm gấp hàng nghìn lần. <strong>Quy tắc sắt: queue trong Python = deque</strong>.
</div>

<h2>2. Bài hàng đợi</h2>
${codeAuto('python', `# n khách, mỗi khách phục hồi t giây
q = deque(range(n))
tong = 0
while q:
    khach = q.popleft()
    tong += t[khach]
    print(khach, "xong luc", tong)`)}

<div class="callout good">
<b>Ghi nhớ</b>
deque vừa là queue (append + popleft) vừa là stack (append + pop). BFS chương 16 dùng <code>q = deque([start])</code> + popleft — mẫu chuẩn.
</div>
`
    },
    java: {
      title: "Bài 10.4 — Queue trong Java: ArrayDeque (một lần nữa)",
      objectives: ["ArrayDeque làm queue: add/poll/peek","Interface Queue","Bài hàng đợi"],
      content: `
<h1>Queue trong Java — ArrayDeque</h1>

<h2>1. Cú pháp qua interface Queue</h2>
${codeAuto('java', `import java.util.ArrayDeque;
import java.util.Queue;

Queue<Integer> q = new ArrayDeque<>();
q.add(1);               // vào cuối hàng — O(1)
q.add(2);
System.out.println(q.peek());   // 1 — đầu hàng (không xóa)
int x = q.poll();               // đầu hàng rời — O(1)
System.out.println(q.peek());   // 2`)}

<h2>2. add/poll/peek vs offer/remove...?</h2>
${codeAuto('java', `// Hai bộ hàm cùng ý:
// add/element/remove  — ném exception khi thất bại
// offer/peek/poll     — trả false/null khi thất bại
// Thi dùng: add, poll, peek — ngắn và đủ`)}

<h2>3. Bài hàng đợi</h2>
${codeAuto('java', `Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < n; i++) q.add(i);
long tong = 0;
while (!q.isEmpty()) {
    int khach = q.poll();
    tong += t[khach];
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Một ArrayDeque là đủ cả stack (push/pop) lẫn queue (add/poll) — khác ý nghĩa gọi tên. BFS chương 16 dùng add + poll. isEmpty() trước poll.
</div>
`
    }
  },
  '10.5': {
    cpp: {
      title: "Bài 10.5 — deque: hàng đợi hai đầu",
      objectives: ["push/pop CẢ hai đầu O(1)","Khi nào dùng deque","Sliding window preview"],
      content: `
<h1>deque — hàng đợi hai đầu</h1>

<h2>1. Cú pháp</h2>
${codeAuto('cpp', `#include <deque>
deque<int> dq = {1, 2, 3};
dq.push_back(4);       // thêm cuối
dq.push_front(0);      // thêm ĐẦU — O(1)!
dq.pop_back();         // bỏ cuối
dq.pop_front();        // bỏ ĐẦU — O(1)!
cout << dq[1];         // truy cập ngẫu nhiên được — khác queue/stack!`)}

<h2>2. Khi nào deque?</h2>
<table>
<tr><th>Nhu cầu</th><th>Cấu trúc</th></tr>
<tr><td>Chỉ thêm/bỏ cuối</td><td>stack hoặc vector</td></tr>
<tr><td>Thêm cuối, bỏ đầu</td><td>queue</td></tr>
<tr><td><strong>CẢ HAI ĐẦU</strong></td><td><strong>deque</strong></td></tr>
</table>

<h2>3. Sliding window — ứng dụng vàng</h2>
${codeAuto('cpp', `// Cửa sổ trượt kích thước k: giữ chỉ số có giá trị GIẢM dần trong deque
// max của mỗi cửa sổ trượt — O(n) thay vì O(n*k)
deque<int> dq;
for (int i = 0; i < n; i++) {
    while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
    dq.push_back(i);
    if (dq.front() <= i - k) dq.pop_front();
    if (i >= k - 1) cout << a[dq.front()] << " ";   // max cửa sổ
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
deque = "queue hai đầu" + truy cập ngẫu nhiên. Sliding window maximum là bài thi HSG kinh điển — nguyên lý: deque giữ chỉ số, bỏ phần tử không thể là max nữa.
</div>
`
    },
    python: {
      title: "Bài 10.5 — deque trong Python: hai đầu đều O(1)",
      objectives: ["appendleft/popleft","rotate và extend hai đầu","Sliding window với deque"],
      content: `
<h1>deque trong Python</h1>

<h2>1. Hai đầu O(1)</h2>
${codeAuto('python', `from collections import deque

dq = deque([1, 2, 3])
dq.append(4)          # cuối
dq.appendleft(0)      # ĐẦU — O(1)
dq.pop()              # bỏ cuối
dq.popleft()          # bỏ ĐẦU — O(1)
print(dq[1])          # truy cập ngẫu nhiên — O(n) cận, nhanh thực tế`)}

<h2>2. rotate — xoay vòng</h2>
${codeAuto('python', `dq = deque([1, 2, 3, 4, 5])
dq.rotate(2)          # [4, 5, 1, 2, 3] — xoay phải 2
dq.rotate(-1)         # xoay trái 1`)}

<h2>3. Sliding window maximum — O(n)</h2>
${codeAuto('python', `dq = deque()          # lưu chỉ số, giá trị giảm dần
for i in range(n):
    while dq and a[dq[-1]] <= a[i]:
        dq.pop()
    dq.append(i)
    if dq[0] <= i - k:
        dq.popleft()
    if i >= k - 1:
        print(a[dq[0]], end=' ')`)}

<div class="callout good">
<b>Ghi nhớ</b>
deque Python mạnh hơn list: hai đầu O(1) + rotate. Sliding window là bài thi kinh điển — deque giữ chỉ số theo giá trị đơn điệu.
</div>
`
    },
    java: {
      title: "Bài 10.5 — ArrayDeque làm deque hai đầu (Java)",
      objectives: ["addFirst/addLast/pollFirst...","ArrayDeque đủ cho mọi hai đầu","Sliding window"],
      content: `
<h1>ArrayDeque — hàng đợi hai đầu (Java)</h1>

<h2>1. Cú pháp hai đầu</h2>
${codeAuto('java', `ArrayDeque<Integer> dq = new ArrayDeque<>();
dq.addLast(4);        // cuối
dq.addFirst(0);       // ĐẦU — O(1)
dq.pollLast();        // bỏ cuối
dq.pollFirst();       // bỏ ĐẦU
dq.peekFirst();       // xem đầu`)}

<h2>2. ArrayDeque vs LinkedList cho deque</h2>
${codeAuto('java', `// LinkedList cũng có addFirst/pollFirst...
// NHƯNG ArrayDeque nhanh hơn (mảng vòng, ít cấp phát) — luôn chọn ArrayDeque`)}

<h2>3. Sliding window maximum</h2>
${codeAuto('java', `ArrayDeque<Integer> dq = new ArrayDeque<>();   // chỉ số, giá trị giảm dần
for (int i = 0; i < n; i++) {
    while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
    dq.addLast(i);
    if (dq.peekFirst() <= i - k) dq.pollFirst();
    if (i >= k - 1) sb.append(a[dq.peekFirst()]).append(' ');
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Một ArrayDeque: stack (push/pop), queue (add/poll), deque (addFirst/pollLast). Sliding window maximum là bài thi kinh điển — nguyên lý deque đơn điệu giữ chỉ số.
</div>
`
    }
  },
  '10.6': {
    cpp: {
      title: "Bài 10.6 — Chọn cấu trúc & bài kinh điển",
      objectives: ["Bảng quyết định chọn cấu trúc","Bài undo, hàng đợi, palindrome stack","Tổng kết chương"],
      content: `
<h1>Chọn cấu trúc &amp; bài kinh điển</h1>

<h2>1. Bảng quyết định</h2>
<table>
<tr><th>Nhu cầu</th><th>Chọn</th></tr>
<tr><td>Mảng động, duyệt nhiều</td><td>vector</td></tr>
<tr><td>Vào sau ra trước (undo, ngoặc)</td><td>stack</td></tr>
<tr><td>Vào trước ra trước (hàng đợi, BFS)</td><td>queue</td></tr>
<tr><td>Cả hai đầu (sliding window)</td><td>deque</td></tr>
</table>

<h2>2. Undo/redo với 2 stack</h2>
${codeAuto('cpp', `stack<string> undo, redo;
// Gõ chữ: undo.push(noi_dung); redo = stack<string>();  (xóa redo)
// Undo:   redo.push(undo.top()); undo.pop();
// Redo:   undo.push(redo.top()); redo.pop();`)}

<h2>3. Palindrome bằng stack</h2>
${codeAuto('cpp', `// Push nửa đầu, pop đối chiếu nửa sau
for (int i = 0; i < n; i++) {
    if (i < n / 2) st.push(s[i]);
    else if (n % 2 && i == n / 2) continue;
    else if (st.top() != s[i]) { cout << "KHONG"; return 0; }
    else st.pop();
}
cout << "CO";`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương container cơ bản. Chương 11 nâng cấp lên <strong>set, map, priority_queue</strong> — các cấu trúc "thông minh" của STL.
</div>
`
    },
    python: {
      title: "Bài 10.6 — Chọn cấu trúc & bài kinh điển (Python)",
      objectives: ["Bảng quyết định list/deque","Undo/redo với 2 list","Tổng kết chương"],
      content: `
<h1>Chọn cấu trúc &amp; bài kinh điển (Python)</h1>

<h2>1. Bảng quyết định</h2>
<table>
<tr><th>Nhu cầu</th><th>Chọn</th></tr>
<tr><td>Mảng động, duyệt nhiều</td><td>list</td></tr>
<tr><td>Stack (undo, ngoặc)</td><td>list append/pop</td></tr>
<tr><td>Queue (BFS, hàng đợi)</td><td>deque append/popleft</td></tr>
<tr><td>Hai đầu / sliding window</td><td>deque</td></tr>
</table>

<h2>2. Undo/redo với 2 list</h2>
${codeAuto('python', `undo, redo = [], []
# Gõ:    undo.append(noi_dung); redo.clear()
# Undo:  redo.append(undo.pop())
# Redo:  undo.append(redo.pop())`)}

<h2>3. Palindrome bằng stack</h2>
${codeAuto('python', `st = list(s[:n // 2])          # nửa đầu
for c in s[(n + 1) // 2:]:     # nửa sau đối chiếu
    if st.pop() != c:
        print("KHONG")
        break
else:
    print("CO")`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong container cơ bản. Chương 11: <strong>set, dict, heapq</strong> — cấu trúc "thông minh" của Python.
</div>
`
    },
    java: {
      title: "Bài 10.6 — Chọn cấu trúc & bài kinh điển (Java)",
      objectives: ["Bảng quyết định ArrayDeque/ArrayList","Undo/redo với 2 ArrayDeque","Tổng kết chương"],
      content: `
<h1>Chọn cấu trúc &amp; bài kinh điển (Java)</h1>

<h2>1. Bảng quyết định</h2>
<table>
<tr><th>Nhu cầu</th><th>Chọn</th></tr>
<tr><td>Mảng động tốc độ</td><td>int[] / ArrayList</td></tr>
<tr><td>Stack (undo, ngoặc)</td><td>ArrayDeque push/pop</td></tr>
<tr><td>Queue (BFS)</td><td>ArrayDeque add/poll</td></tr>
<tr><td>Hai đầu (sliding window)</td><td>ArrayDeque addFirst/addLast</td></tr>
</table>

<h2>2. Undo/redo với 2 ArrayDeque</h2>
${codeAuto('java', `ArrayDeque<String> undo = new ArrayDeque<>(), redo = new ArrayDeque<>();
// Gõ:   undo.push(noiDung); redo.clear();
// Undo: redo.push(undo.pop());
// Redo: undo.push(redo.pop());`)}

<h2>3. Palindrome bằng stack</h2>
${codeAuto('java', `ArrayDeque<Character> st = new ArrayDeque<>();
for (int i = 0; i < n / 2; i++) st.push(s.charAt(i));
boolean ok = true;
for (int i = (n + 1) / 2; i < n && ok; i++)
    ok = st.pop() == s.charAt(i);
System.out.println(ok ? "CO" : "KHONG");`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong container cơ bản — ArrayDeque một cấu trúc, ba vai trò. Chương 11: <strong>TreeSet, HashMap, PriorityQueue</strong>.
</div>
`
    }
  }
});

const CH11 = {
  '11.1': {
    cpp: {
      title: "Bài 11.1 — set: tập hợp tự sắp xếp không trùng",
      objectives: ["insert/count/erase của set","Tự sắp xếp & không trùng lặp","lower_bound / upper_bound"],
      content: `
<h1>set — tập hợp tự sắp xếp</h1>

<h2>1. Cơ bản</h2>
${codeAuto('cpp', `#include <set>
set<int> s = {3, 1, 4, 1, 5};   // {1, 3, 4, 5} — tự sort, tự bỏ trùng
s.insert(2);
cout << s.count(3);             // 1 — có mặt
s.erase(3);                     // xóa
for (int x : s) cout << x;      // duyệt tăng dần`)}

<h2>2. Tìm kiếm O(log n)</h2>
${codeAuto('cpp', `if (s.count(x)) ...             // có x không?
// lower_bound: phần tử nhỏ nhất ≥ x
auto it = s.lower_bound(x);
// upper_bound: phần tử nhỏ nhất > x`)}

<h2>3. unordered_set — nhanh hơn khi không cần thứ tự</h2>
${codeAuto('cpp', `#include <unordered_set>
unordered_set<int> us;          // hash — trung bình O(1)
us.insert(5);
// Dùng khi chỉ cần "có hay không", không cần duyệt có thứ tự`)}

<div class="callout bad">
<b>Bẫy: xóa phần tử đang duyệt</b>
<code>for (int x : s) if (x % 2) s.erase(x);</code> — sửa set khi đang duyệt là undefined behavior. Gom phần tử cần xóa vào vector rồi xóa sau, hoặc xóa qua iterator cẩn thận.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
set = "mảng tự sort, không trùng, tìm O(log n)". Ứng dụng kinh điển: đếm số PHÂN BIỆT, kiểm tra phần tử xuất hiện, xử lý giá trị lớn (coordinate compression).
</div>
`
    },
    python: {
      title: "Bài 11.1 — set trong Python: tập hợp không trùng",
      objectives: ["Tạo set, add, remove","Toán tử tập hợp &-|-","set để tìm nhanh O(1)"],
      content: `
<h1>set trong Python</h1>

<h2>1. Cơ bản</h2>
${codeAuto('python', `s = {3, 1, 4, 1, 5}        # {1, 3, 4, 5} — tự bỏ trùng (không sort!)
s.add(2)
print(3 in s)              # True — kiểm O(1) trung bình
s.remove(3)                # không có → KeyError
s.discard(3)               # không có → im lặng`)}

<h2>2. Toán tử tập hợp</h2>
${codeAuto('python', `a = {1, 2, 3}; b = {3, 4}
print(a | b)     # hợp {1,2,3,4}
print(a & b)     # giao {3}
print(a - b)     # hiệu {1,2}
print(a ^ b)     # khác nhau {1,2,4}` )}

<h2>3. Ứng dụng kinh điển</h2>
${codeAuto('python', `# Đếm số PHÂN BIỆT:
print(len(set(a)))
# Từ UNIQUE trong câu:
print(len(set(cau.split())))
# Đã thăm trong BFS:
tham = set()`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python set là hash-set — <strong>in/discard O(1)</strong> trung bình nhưng <strong>không duyệt có thứ tự</strong> (muốn sort: <code>sorted(s)</code>). Đểm số phân biệt một dòng là "phép thuật" thi HSG.
</div>
`
    },
    java: {
      title: "Bài 11.1 — TreeSet vs HashSet (Java)",
      objectives: ["TreeSet tự sort, HashSet O(1)","contains/add/remove","Chọn loại nào"],
      content: `
<h1>TreeSet vs HashSet (Java)</h1>

<h2>1. TreeSet — tự sắp xếp</h2>
${codeAuto('java', `import java.util.TreeSet;

TreeSet<Integer> ts = new TreeSet<>();
ts.add(3); ts.add(1); ts.add(4);
System.out.println(ts);            // [1, 3, 4] — duyệt tăng dần
System.out.println(ts.contains(3));  // true — O(log n)
ts.ceiling(2);                     // phần tử nhỏ nhất ≥ 2
ts.floor(2);                       // phần tử lớn nhất ≤ 2`)}

<h2>2. HashSet — O(1), không thứ tự</h2>
${codeAuto('java', `import java.util.HashSet;

HashSet<Integer> hs = new HashSet<>();
hs.add(5);
System.out.println(hs.contains(5));   // true — O(1) trung bình`)}

<h2>3. Chọn loại nào?</h2>
<table>
<tr><th>Nhu cầu</th><th>Chọn</th></tr>
<tr><td>Chỉ "có hay không"</td><td>HashSet — nhanh hơn</td></tr>
<tr><td>Cần duyệt có thứ tự / ceiling-floor</td><td>TreeSet</td></tr>
</table>

<div class="callout good">
<b>Ghi nhớ</b>
Java phải chọn between TreeSet (O(log n), có thứ tự) và HashSet (O(1), vô thứ tự) — khác C++ set (mặc định là red-black tree). Đếm phân biệt: HashSet đủ; lower/upper bound: TreeSet.
</div>
`
    }
  },
  '11.2': {
    cpp: {
      title: "Bài 11.2 — map: từ điển khóa → giá trị",
      objectives: ["map[key] = value cơ bản","Duyệt map theo thứ tự khóa","unordered_map nhanh hơn"],
      content: `
<h1>map — từ điển khóa → giá trị</h1>

<h2>1. Cơ bản</h2>
${codeAuto('cpp', `#include <map>
map<string, int> tuoi;
tuoi["Nam"] = 16;              // thêm/cập nhật
tuoi["Lan"] = 15;
cout << tuoi["Nam"];           // 16
cout << tuoi.count("Hùng");    // 0 — có khóa không?`)}

<h2>2. Duyệt map — tự sort theo khóa</h2>
${codeAuto('cpp', `for (auto [ten, t] : tuoi)     // C++17
    cout << ten << " " << t << endl;
// Duyệt theo thứ tự ALPHABET của tên — tự động!`)}

<div class="callout bad">
<b>Bẫy: map[key] tạo phần tử rỗng</b>
<code>if (m[x] == 0)</code> — đọc <code>m[x]</code> khi x chưa có sẽ <strong>tạo phần tử x=0</strong>! Kiểm tồn tại bằng <code>m.count(x)</code> hoặc <code>m.find(x)</code> — đừng dùng <code>m[x]</code> chỉ để đọc.
</div>

<h2>3. unordered_map — hash O(1)</h2>
${codeAuto('cpp', `unordered_map<string, int> dem;
// Tra cứu O(1) trung bình thay O(log n)
// Dùng khi không cần duyệt theo thứ tự khóa`)}

<div class="callout good">
<b>Ghi nhớ</b>
map = "mảng chỉ số là gì cũng được" (string, pair...). Thi HSG dùng khủng: đếm tần suất, ghi nhớ trạng thái, đồ thị. Duyệt map tự sort — tính năng miễn phí.
</div>
`
    },
    python: {
      title: "Bài 11.2 — dict: từ điển của Python",
      objectives: ["dict get/set/del","Duyệt keys/values/items","dict key bất kỳ (hashable)"],
      content: `
<h1>dict — từ điển của Python</h1>

<h2>1. Cơ bản</h2>
${codeAuto('python', `tuoi = {"Nam": 16, "Lan": 15}
tuoi["Hùng"] = 16              # thêm/cập nhật
print(tuoi["Nam"])             # 16
print(tuoi.get("Bèo", 0))      # 0 — không có không lỗi!
del tuoi["Lan"]                # xóa`)}

<div class="callout bad">
<b>d["khóa"] khi chưa có → KeyError</b>
<code>tuoi["Bèo"]</code> khi chưa có là lỗi chết. Dùng <code>.get(k, mặc_định)</code> hoặc kiểm <code>k in tuoi</code>. Khác C++ (m[key] tự tạo phần tử rỗng) — Python bắt lỗi rõ.
</div>

<h2>2. Duyệt</h2>
${codeAuto('python', `for ten in tuoi: ...                    # duyệt khóa
for t in tuoi.values(): ...             # duyệt giá trị
for ten, t in tuoi.items(): ...         # cả hai — đúng phong cách Python` )}

<h2>3. dict.items() + tuple — công cụ kết hợp</h2>
${codeAuto('python', `# Tìm khóa có giá trị lớn nhất:
best = max(tuoi.items(), key=lambda kv: kv[1])`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python dict là hash-map — O(1) trung bình, <strong>giữ thứ tự chèn</strong> (Python 3.7+) nhưng không tự sort. Muốn duyệt theo khóa sort: <code>for k in sorted(d)</code>.
</div>
`
    },
    java: {
      title: "Bài 11.2 — HashMap vs TreeMap (Java)",
      objectives: ["HashMap put/get/getOrDefault","TreeMap tự sort","Duyệt entrySet"],
      content: `
<h1>HashMap vs TreeMap (Java)</h1>

<h2>1. HashMap — O(1)</h2>
${codeAuto('java', `import java.util.HashMap;

HashMap<String, Integer> tuoi = new HashMap<>();
tuoi.put("Nam", 16);
System.out.println(tuoi.get("Nam"));        // 16
System.out.println(tuoi.getOrDefault("Bèo", 0));   // 0 — an toàn
tuoi.containsKey("Lan");                     // kiểm khóa`)}

<h2>2. TreeMap — tự sort theo khóa</h2>
${codeAuto('java', `import java.util.TreeMap;

TreeMap<String, Integer> tm = new TreeMap<>();
tm.put("Nam", 16);
tm.firstKey();            // khóa nhỏ nhất
tm.ceilingKey("Ma");      // khóa nhỏ nhất ≥ "Ma"
for (var e : tm.entrySet())
    System.out.println(e.getKey() + " " + e.getValue());   // theo thứ tự`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>getOrDefault(k, 0)</code> là dòng đếm tần suất chuẩn Java: <code>d.merge(x, 1, Integer::sum)</code> còn gọn hơn. HashMap khi tốc độ; TreeMap khi cần thứ tự/số liệu theo khóa.
</div>
`
    }
  },
  '11.3': {
    cpp: {
      title: "Bài 11.3 — Đếm tần suất với map (word count)",
      objectives: ["Đếm phần tử xuất hiện bao nhiêu lần","Phần tử phổ biến nhất","Đếm từ trong văn bản"],
      content: `
<h1>Đếm tần suất với map</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('cpp', `map<int, int> dem;
for (int x : a) dem[x]++;        // khóa = giá trị, giá trị = số lần

// In các giá trị xuất hiện ≥ 2 lần
for (auto [x, c] : dem)
    if (c >= 2) cout << x << " ";`)}

<h2>2. Phần tử phổ biến nhất</h2>
${codeAuto('cpp', `int bestX = -1, bestC = 0;
for (auto [x, c] : dem)
    if (c > bestC || (c == bestC && x < bestX)) { bestX = x; bestC = c; }`)}

<h2>3. Đếm từ trong câu</h2>
${codeAuto('cpp', `map<string, int> dem;
string w;
stringstream ss(cau);
while (ss >> w) dem[w]++;
// In theo thứ tự alphabet:
for (auto [w, c] : dem) cout << w << " " << c << endl;`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba biến thể đếm: <strong>map&lt;giá trị, đếm&gt;</strong> (giá trị bất kỳ), <strong>mảng đánh dấu</strong> (giá trị ≤ 10⁷, nhanh hơn), <strong>unordered_map</strong> (không cần sort). Word count xuất hiện trong gần mọi đề thi HSG vòng 1.
</div>
`
    },
    python: {
      title: "Bài 11.3 — Đếm tần suất với Counter (Python)",
      objectives: ["Counter & most_common","Đếm từ trong câu","Xử lý giá trị xuất hiện ≥ k lần"],
      content: `
<h1>Đếm tần suất (Python)</h1>

<h2>1. Counter — một dòng</h2>
${codeAuto('python', `from collections import Counter

dem = Counter(a)                     # {3: 2, 1: 1, ...}
print(dem.most_common(1))            # [(giá trị, số lần)] — phổ biến nhất
print(dem.most_common(2))            # top 2`)}

<h2>2. Đếm từ trong câu</h2>
${codeAuto('python', `dem = Counter(cau.split())
for tu, so in dem.most_common():
    print(tu, so)                    # thứ tự giảm dần theo số lần`)}

<h2>3. Giá trị xuất hiện ≥ k lần</h2>
${codeAuto('python', `print([x for x, c in dem.items() if c >= 2])
# Không dùng Counter:
d = {}
for x in a:
    d[x] = d.get(x, 0) + 1`)}

<div class="callout good">
<b>Ghi nhớ</b>
Counter của Python = "map&lt;T,int&gt; + sort" của C++ gộp trong 1 dòng. most_common trả list tuple (giá trị, đếm) <strong>giảm dần</strong> — hỏi "phổ biến nhất" là miễn phí.
</div>
`
    },
    java: {
      title: "Bài 11.3 — Đếm tần suất với HashMap (Java)",
      objectives: ["merge/getOrDefault đếm","Tìm phổ biến nhất","Đếm từ"],
      content: `
<h1>Đếm tần suất (Java)</h1>

<h2>1. merge — một dòng</h2>
${codeAuto('java', `HashMap<Integer, Integer> dem = new HashMap<>();
for (int x : a) dem.merge(x, 1, Integer::sum);    // dem[x] += 1` )}

<h2>2. Phổ biến nhất</h2>
${codeAuto('java', `int bestX = -1, bestC = 0;
for (var e : dem.entrySet())
    if (e.getValue() > bestC) { bestC = e.getValue(); bestX = e.getKey(); }`)}

<h2>3. Đếm từ</h2>
${codeAuto('java', `HashMap<String, Integer> dem = new HashMap<>();
for (String w : cau.split("\\\\s+"))
    dem.merge(w, 1, Integer::sum);
// In theo alphabet: TreeMap hoặc sort các key
TreeMap<String, Integer> sx = new TreeMap<>(dem);`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>merge(x, 1, Integer::sum)</code> là "dem[x]++" của Java — thuộc lòng! Đổi HashMap → TreeMap một dòng khi cần in theo thứ tự.
</div>
`
    }
  }
};


Object.assign(CH11, {
  '11.4': {
    cpp: {
      title: "Bài 11.4 — priority_queue: hàng đợi ưu tiên",
      objectives: ["pq mặc định là MAX-heap","top/push/pop","Min-heap với greater"],
      content: `
<h1>priority_queue — hàng đợi ưu tiên</h1>

<h2>1. Mặc định: MAX-heap</h2>
${codeAuto('cpp', `#include <queue>
priority_queue<int> pq;
pq.push(3);
pq.push(10);
pq.push(1);
cout << pq.top();    // 10 — LỚN NHẤT ra trước (khác queue!)
pq.pop();
cout << pq.top();    // 3`)}

<h2>2. Min-heap — phần tử NHỎ NHẤT ra trước</h2>
${codeAuto('cpp', `priority_queue<int, vector<int>, greater<int>> pqMin;
pqMin.push(3);
pqMin.push(1);
cout << pqMin.top();    // 1`)}

<div class="callout bad">
<b>Bẫy: top không phải front</b>
priority_queue chỉ cho xem <code>top()</code> — không duyệt được! Và pop không trả giá trị (như stack). Heap dùng cho: top-k phần tử lớn/nhỏ nhất, Dijkstra, greedy chọn max liên tục.
</div>

<h2>3. Top-k phần tử nhỏ nhất</h2>
${codeAuto('cpp', `// n phần tử, in k phần tử nhỏ nhất — O(n + k log n)
priority_queue<int> pq;                    // MAX-heap làm "vòm" giữ k phần tử nhỏ nhất
for (int x : a) {
    pq.push(x);
    if ((int)pq.size() > k) pq.pop();      // vứt phần lớn nhất
}
// Trong pq là k phần tử NHỎ nhất của mảng`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>greater&lt;int&gt;</code> biến max-heap thành min-heap — chi tiết cú pháp phải thuộc. push/pop O(log n), top O(1).
</div>
`
    },
    python: {
      title: "Bài 11.4 — heapq: min-heap của Python",
      objectives: ["heapq heappush/heappop — mặc định MIN","Mô phỏng max-heap bằng đảo dấu","Top-k"],
      content: `
<h1>heapq — hàng đợi ưu tiên (Python)</h1>

<h2>1. heapq là MIN-heap</h2>
${codeAuto('python', `import heapq

h = []
heapq.heappush(h, 3)
heapq.heappush(h, 10)
heapq.heappush(h, 1)
print(h[0])              # 1 — NHỎ NHẤT ra trước (ngược C++ mặc định!)
x = heapq.heappop(h)     # lấy & bỏ phần tử nhỏ nhất`)}

<h2>2. Max-heap — đảo dấu</h2>
${codeAuto('python', `# Python không có max-heap sẵn → lưu số ÂM
h = []
heapq.heappush(h, -10)
heapq.heappush(h, -3)
print(-h[0])             # 10 — "lớn nhất"`)}

<h2>3. Top-k một dòng</h2>
${codeAuto('python', `print(heapq.nsmallest(k, a))    # k phần tử nhỏ nhất
print(heapq.nlargest(k, a))     # k phần tử lớn nhất
# sorted(a)[:k] cũng được nhưng O(n log n) — heapq O(n log k)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python heapq = min-heap; C++ priority_queue = max-heap — <strong>ngược nhau mặc định</strong>, nhớ khi chuyển code. heapify(list) biến list thành heap O(n).
</div>
`
    },
    java: {
      title: "Bài 11.4 — PriorityQueue: min-heap của Java",
      objectives: ["PriorityQueue mặc định MIN","Max-heap với reverseOrder","Top-k"],
      content: `
<h1>PriorityQueue (Java)</h1>

<h2>1. Mặc định: MIN-heap</h2>
${codeAuto('java', `import java.util.PriorityQueue;

PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(3);
pq.add(10);
pq.add(1);
System.out.println(pq.peek());   // 1 — NHỎ NHẤT (khác C++ mặc định!)
int x = pq.poll();               // lấy & bỏ phần tử nhỏ nhất`)}

<h2>2. Max-heap</h2>
${codeAuto('java', `PriorityQueue<Integer> pqMax =
    new PriorityQueue<>(Comparator.reverseOrder());
pqMax.add(10); pqMax.add(3);
System.out.println(pqMax.peek());   // 10`)}

<h2>3. Top-k</h2>
${codeAuto('java', `// k phần tử nhỏ nhất: MAX-heap giữ k phần tử
PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());
for (int x : a) {
    pq.add(x);
    if (pq.size() > k) pq.poll();
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java PriorityQueue = min-heap mặc định (giống Python, ngược C++). add/poll/peek O(log n)/O(1). Dijkstra chương 16 dùng nó.
</div>
`
    }
  },
  '11.5': {
    cpp: {
      title: "Bài 11.5 — multiset & xóa phần tử",
      objectives: ["multiset cho phép trùng","erase(x) xóa TẤT CẢ vs erase(iterator)","Bài: hàng đợi khách xóa min/max"],
      content: `
<h1>multiset &amp; xóa phần tử</h1>

<h2>1. multiset — set cho phép trùng</h2>
${codeAuto('cpp', `#include <set>
multiset<int> ms = {1, 2, 2, 3};
ms.insert(2);              // {1, 2, 2, 2, 3}
cout << ms.count(2);       // 3`)}

<div class="callout bad">
<b>Bẫy: ms.erase(x) xóa MỌI bản của x!</b>
Xóa <strong>một</strong> phần tử bằng giá trị:
${codeAuto('cpp', `auto it = ms.find(2);
ms.erase(it);              // xóa đúng 1 bản của 2`)}

<h2>2. Bài kinh điển: min/max biến động</h2>
${codeAuto('cpp', `// Mỗi thao tác: thêm x / xóa min / hỏi max hiện tại
multiset<int> ms;
// thêm: ms.insert(x);
// xóa min: ms.erase(ms.begin());
// hỏi max: *ms.rbegin();      // rbegin = phần tử LỚN NHẤT
// hỏi min: *ms.begin();`)}

<div class="callout good">
<b>Ghi nhớ</b>
multiset = "set + trùng" — công cụ duy nhất STL xử lý min/max biến động O(log n). begin() = min, rbegin() = max. Đề "xóa phần tử nhỏ nhất rồi hỏi lớn nhất" là bài multiset chuẩn.
</div>
`
    },
    python: {
      title: "Bài 11.5 — Xóa min/max biến động trong Python",
      objectives: ["list sorted + bisect","heapq với lazy delete","Sử dụng Counter xóa lẻ"],
      content: `
<h1>Xóa min/max biến động (Python)</h1>

<h2>1. bisect trên list đã sort</h2>
${codeAuto('python', `import bisect

a = [1, 2, 2, 3]
bisect.insort(a, 2)        # chèn giữ thứ tự — O(n)
i = bisect.bisect_left(a, 2)
a.pop(i)                   # xóa MỘT bản của 2 — O(n)` )}

<h2>2. heapq + Counter (lazy delete)</h2>
${codeAuto('python', `from collections import Counter
import heapq

# Heap không hỗ trợ xóa giữa — "xóa chậm":
h = [3, 1, 2]
heapq.heapify(h)
ngon = Counter()             # phần tử đã bỏ nhưng còn nằm trong h

# Thêm: heapq.heappush(h, x)
# "Xóa min": nếu h[0] là phần tử đã hủy → pop vứt đi, lặp` )}

<h2>3. Cách gọn: sort khi cần</h2>
${codeAuto('python', `# Dữ liệu vừa phải (<10^5 thao tác): sort mỗi lần hỏi
a.sort()
print(a[0], a[-1])           # min, max`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python không có multiset chuẩn. n nhỏ: insort/pop đủ. n lớn + hỏi liên tục: heapq với lazy delete, hoặc heapq nsmallest một lần. Nhận biết đề "xóa min hỏi max" → chọn kỹ thuật ngay từ đầu.
</div>
`
    },
    java: {
      title: "Bài 11.5 — TreeSet & TreeMap đếm trùng (Java)",
      objectives: ["TreeSet + Counter mô phỏng multiset","Xóa một bản của giá trị","Min/max biến động"],
      content: `
<h1>Min/max biến động (Java)</h1>

<h2>1. TreeSet + HashMap đếm</h2>
${codeAuto('java', `TreeSet<Integer> ts = new TreeSet<>();
HashMap<Integer, Integer> dem = new HashMap<>();

// Thêm x:
ts.add(x);
dem.merge(x, 1, Integer::sum);

// Xóa MỘT bản của x:
dem.merge(x, -1, Integer::sum);
if (dem.get(x) == 0) ts.remove(x);

// Min / max hiện tại:
ts.first();    // nhỏ nhất — như multiset.begin()
ts.last();     // lớn nhất — như multiset.rbegin()`)}

<h2>2. Vì sao không có multiset?</h2>
${codeAuto('java', `// Java không có multiset sẵn — TreeSet tự bỏ trùng.
// Mẹo chuẩn: TreeSet + HashMap đếm số lần như trên — O(log n) mọi thao tác.` )}

<h2>3. Bài "xóa min hỏi max"</h2>
${codeAuto('java', `// mỗi thao tác: thêm x / xóa min / hỏi max
ts.add(x);
ts.remove(ts.first());       // xóa min
System.out.println(ts.last());    // max`)}

<div class="callout good">
<b>Ghi nhớ</b>
TreeSet.first()/last() = min/max hiện tại O(log n) — mô phỏng multiset C++ bằng TreeSet + Counter. Đây là template dùng lại suốt loạt bài hàng đợi biến động.
</div>
`
    }
  },
  '11.6': {
    cpp: {
      title: "Bài 11.6 — Chọn cấu trúc dữ liệu đúng",
      objectives: ["Bảng độ phức tạp tổng hợp","Quyết định theo nhu cầu","Tổng kết STL chương 10-11"],
      content: `
<h1>Chọn cấu trúc dữ liệu đúng</h1>

<h2>1. Bảng độ phức tạp</h2>
<table>
<tr><th>Thao tác</th><th>vector</th><th>set/map</th><th>unordered</th><th>heap</th></tr>
<tr><td>Truy cập i</td><td>O(1)</td><td>—</td><td>—</td><td>—</td></tr>
<tr><td>Thêm/xóa cuối</td><td>O(1)</td><td>—</td><td>—</td><td>—</td></tr>
<tr><td>Thêm/xóa bất kỳ</td><td>O(n)</td><td>O(log n)</td><td>O(1)avg</td><td>O(log n)</td></tr>
<tr><td>Tìm giá trị</td><td>O(n)</td><td>O(log n)</td><td>O(1)avg</td><td>—</td></tr>
<tr><td>Min/max hiện tại</td><td>quét O(n)</td><td>begin/rbegin O(1)</td><td>—</td><td>top O(1)</td></tr>
<tr><td>Duyệt có thứ tự</td><td>nếu đã sort</td><td>có</td><td>không</td><td>không</td></tr>
</table>

<h2>2. Quyết định nhanh</h2>
<ul>
<li>Cần chỉ số truy cập, duyệt → <strong>vector</strong></li>
<li>Tìm nhiều lần, giá trị ≤ 10⁷ → <strong>mảng đánh dấu</strong></li>
<li>Tìm nhiều lần, giá trị lớn → <strong>unordered_set/map</strong></li>
<li>Cần thứ tự + min/max liên tục → <strong>set/multiset</strong></li>
<li>Chỉ cần min/max nhiều lần → <strong>priority_queue</strong></li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Hai chương STL xong — đây là "bộ vũ khí" đầy đủ của dân chuyên Tin. Chương 12: <strong>sắp xếp &amp; tìm kiếm</strong> — ứng dụng trực tiếp mọi cấu trúc vừa học.
</div>
`
    },
    python: {
      title: "Bài 11.6 — Chọn cấu trúc dữ liệu đúng (Python)",
      objectives: ["Bảng độ phức tạp","Quyết định theo nhu cầu","Tổng kết"],
      content: `
<h1>Chọn cấu trúc dữ liệu đúng (Python)</h1>

<h2>1. Bảng độ phức tạp</h2>
<table>
<tr><th>Thao tác</th><th>list</th><th>set/dict</th><th>deque</th><th>heapq</th></tr>
<tr><td>Truy cập i</td><td>O(1)</td><td>—</td><td>O(1)~</td><td>h[0] O(1)</td></tr>
<tr><td>Thêm/xóa cuối</td><td>O(1)</td><td>—</td><td>O(1)</td><td>O(log n)</td></tr>
<tr><td>Thêm/xóa đầu</td><td>O(n)!</td><td>—</td><td>O(1)</td><td>—</td></tr>
<tr><td>Tìm giá trị</td><td>O(n)</td><td>O(1)avg</td><td>O(n)</td><td>—</td></tr>
<tr><td>Min/max liên tục</td><td>quét</td><td>min() O(n)</td><td>—</td><td>h[0] O(1)</td></tr>
</table>

<h2>2. Quyết định nhanh</h2>
<ul>
<li>Duyệt, chỉ số → <strong>list</strong></li>
<li>Tìm nhiều lần → <strong>set/dict</strong></li>
<li>Queue/BFS → <strong>deque</strong></li>
<li>Min/max liên tục, top-k → <strong>heapq</strong></li>
<li>Đếm → <strong>Counter</strong></li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Chương 10-11 xong. Python có ít cấu trúc hơn C++ nhưng mỗi cái nhanh và tiện — kỹ năng <strong>chọn đúng</strong> quan trọng hơn biết nhiều. Chương 12: sắp xếp &amp; tìm kiếm.
</div>
`
    },
    java: {
      title: "Bài 11.6 — Chọn cấu trúc dữ liệu đúng (Java)",
      objectives: ["Bảng độ phức tạp collections","Quyết định theo nhu cầu","Tổng kết"],
      content: `
<h1>Chọn cấu trúc dữ liệu đúng (Java)</h1>

<h2>1. Bảng độ phức tạp</h2>
<table>
<tr><th>Thao tác</th><th>int[]</th><th>ArrayList</th><th>HashMap/Set</th><th>TreeMap/Set</th><th>PQ</th></tr>
<tr><td>Truy cập i</td><td>O(1) nhanh</td><td>O(1)</td><td>—</td><td>—</td><td>—</td></tr>
<tr><td>Thêm cuối</td><td>thủ công</td><td>O(1)</td><td>O(1)</td><td>O(log n)</td><td>O(log n)</td></tr>
<tr><td>Tìm giá trị</td><td>O(n)</td><td>O(n)</td><td>O(1)avg</td><td>O(log n)</td><td>—</td></tr>
<tr><td>Min/max liên tục</td><td>quét</td><td>quét</td><td>—</td><td>first/last O(1)</td><td>peek O(1)</td></tr>
</table>

<h2>2. Quyết định nhanh</h2>
<ul>
<li>Dữ liệu số lớn, tốc độ → <strong>int[]</strong></li>
<li>Tìm nhiều lần, không thứ tự → <strong>HashMap/HashSet</strong></li>
<li>Thứ tự + min/max → <strong>TreeMap/TreeSet</strong></li>
<li>Top-k, Dijkstra → <strong>PriorityQueue</strong></li>
<li>Queue/stack/deque → <strong>ArrayDeque</strong></li>
</ul>

<div class="callout good">
<b>Chúc mừng!</b>
Chương 10-11 xong. Java collections là hệ thống lớn nhất trong 3 ngôn ngữ — biết chọn đúng là kỹ năng thi quan trọng nhất. Chương 12: sắp xếp &amp; tìm kiếm.
</div>
`
    }
  }
});

const CH12 = {
  '12.1': {
    cpp: {
      title: "Bài 12.1 — Thuật toán sắp xếp cơ bản (viết tay)",
      objectives: ["Hiểu bubble, selection, insertion sort","Độ phức tạp O(n²)","Khi nào viết tay khi nào dùng thư viện"],
      content: `
<h1>Thuật toán sắp xếp cơ bản</h1>

<h2>1. Selection sort — chọn min đặt lên trước</h2>
${codeAuto('cpp', `for (int i = 0; i < n - 1; i++) {
    int m = i;
    for (int j = i + 1; j < n; j++)
        if (a[j] < a[m]) m = j;
    swap(a[i], a[m]);            // min của phần còn lại về vị trí i
}`)}

<h2>2. Bubble sort — đổi chỗ phần tử kề nhau</h2>
${codeAuto('cpp', `for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);`)}

<h2>3. Insertion sort — chèn phần tử vào phần đã sort</h2>
${codeAuto('cpp', `for (int i = 1; i < n; i++) {
    int x = a[i], j = i - 1;
    while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }
    a[j + 1] = x;
}`)}

<div class="callout bad">
<b>Cả ba đều O(n²)</b>
n = 10⁵ là 10¹⁰ phép — TLE. <strong>Thi thực chiến: dùng sort() dựng sẵn O(n log n)</strong>. Viết tay chỉ xuất hiện khi đề YÊU CẦU "viết thuật toán sắp xếp" (thường vòng 1 lớp 9) hoặc khi đếm số phép đổi chỗ.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Insertion sort có đặc tính hay: mảng "gần như đã sort" chạy nhanh (O(n)) — nền tảng hiểu lý do các sort hiện đại chia nhỏ mảng.
</div>
`
    },
    python: {
      title: "Bài 12.1 — Thuật toán sắp xếp cơ bản (Python)",
      objectives: ["Selection/bubble/insertion viết tay","Độ phức tạp O(n²)","Tại sao thực chiến dùng sorted()"],
      content: `
<h1>Thuật toán sắp xếp cơ bản (Python)</h1>

<h2>1. Selection sort</h2>
${codeAuto('python', `for i in range(n - 1):
    m = i
    for j in range(i + 1, n):
        if a[j] < a[m]:
            m = j
    a[i], a[m] = a[m], a[i]     # swap một dòng!`)}

<h2>2. Bubble sort</h2>
${codeAuto('python', `for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]`)}

<h2>3. Insertion sort</h2>
${codeAuto('python', `for i in range(1, n):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = x`)}

<div class="callout bad">
<b>O(n²) + Python chậm = giới hạn siết</b>
n = 10⁵ với Python là không thể. <strong>Thực chiến: sorted(a) O(n log n)</strong>. Viết tay chỉ khi đề yêu cầu thuật toán cụ thể — và chỉ đúng n ≤ vài nghìn.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>a, b = b, a</code> làm swap Python gọn nhất thế giới — phần thưởng cho người viết tay sort. Insertion sort nhanh với mảng gần-sort.
</div>
`
    },
    java: {
      title: "Bài 12.1 — Thuật toán sắp xếp cơ bản (Java)",
      objectives: ["Selection/bubble/insertion viết tay","Độ phức tạp O(n²)","swap bằng mảng trong Java"],
      content: `
<h1>Thuật toán sắp xếp cơ bản (Java)</h1>

<h2>1. Selection sort</h2>
${codeAuto('java', `for (int i = 0; i < n - 1; i++) {
    int m = i;
    for (int j = i + 1; j < n; j++)
        if (a[j] < a[m]) m = j;
    int t = a[i]; a[i] = a[m]; a[m] = t;    // swap thủ công
}`)}

<h2>2. Bubble sort</h2>
${codeAuto('java', `for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j + 1]) {
            int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        }`)}

<h2>3. Insertion sort</h2>
${codeAuto('java', `for (int i = 1; i < n; i++) {
    int x = a[i], j = i - 1;
    while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }
    a[j + 1] = x;
}`)}

<div class="callout bad">
<b>O(n²) đủ chết mọi ngôn ngữ</b>
n = 10⁵: 10¹⁰ phép — C++ cũng TLE. <strong>Thực chiến: Arrays.sort() O(n log n)</strong>. Viết tay chỉ khi đề yêu cầu hoặc đếm đổi chỗ.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Java không có swap(a,b) cho int — viết hàm với mảng nhỏ (bài 8.2). Insertion sort nhanh với mảng gần-sort — đặc tính dùng trong hybrid sort hiện đại.
</div>
`
    }
  },
  '12.2': {
    cpp: {
      title: "Bài 12.2 — sort() dựng sẵn của C++",
      objectives: ["sort mảng & vector","greater<int> & comparator","stable_sort khi cần giữ thứ tự"],
      content: `
<h1>sort() dựng sẵn của C++</h1>

<h2>1. Cú pháp chuẩn</h2>
${codeAuto('cpp', `#include <algorithm>
sort(a, a + n);                // mảng thô
sort(v.begin(), v.end());      // vector
sort(v.begin(), v.end(), greater<int>());   // GIẢM dần`)}

<h2>2. Comparator tùy ý</h2>
${codeAuto('cpp', `// Sắp theo |x| giảm dần
sort(v.begin(), v.end(), [](int x, int y) {
    return abs(x) > abs(y);
});`)}

<h2>3. stable_sort</h2>
${codeAuto('cpp', `// Giữ thứ tự TƯƠNG ĐỐI của phần tử "bằng nhau"
stable_sort(v.begin(), v.end(), cmp);
// sort thường nhanh hơn một chút nhưng không đảm bảo ổn định`)}

<div class="callout bad">
<b>Bẫy: comparator phải "ngặt"</b>
<code>return x &lt;= y;</code> là SAI — sort yêu cầu so sánh ngặt (strict weak ordering), dùng &lt;= có thể crash hoặc sai. Luôn trả <code>x &lt; y</code> kiểu boolean thuần.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
sort() của C++ = introsort — O(n log n) thực chiến cực nhanh. Pair/vector tự sort theo first đã học 9.3-9.4. Truy vết: sort tạo bản sao rồi truy index gốc bằng pair giá trị+chỉ số.
</div>
`
    },
    python: {
      title: "Bài 12.2 — sorted() & sort() của Python",
      objectives: ["sorted trả mới vs sort tại chỗ","key= và reverse=True","Tận dụng tính ổn định (stability)"],
      content: `
<h1>sorted() &amp; sort() của Python</h1>

<h2>1. Hai cách dùng</h2>
${codeAuto('python', `b = sorted(a)               # trả list MỚI — a nguyên vẹn
a.sort()                    # sắp TẠI CHỢ, trả None!
a.sort(reverse=True)        # giảm dần`)}

<div class="callout bad">
<b>Bẫy: x = a.sort() là None</b>
<code>a.sort()</code> trả None — gán là mất cả danh sách! Cần kết quả: dùng <code>sorted(a)</code>. Đây là bug "a thành None" kinh điển.
</div>

<h2>2. key= sắp theo tiêu chí</h2>
${codeAuto('python', `sorted(v, key=lambda x: abs(x), reverse=True)     # |x| giảm dần
sorted(tu, key=lambda s: (len(s), s))             # độ dài, rồi alphabet
sorted(ds, key=lambda sv: -sv["diem"])            # điểm giảm (đảo dấu số)`)}

<h2>3. Tính ổn định — công cụ ẩn</h2>
${codeAuto('python', `# Python sort ỔN ĐỊNH: phần tử bằng nhau giữ thứ tự gốc
# → sort nhiều lần, mỗi lần một tiêu chí (từ ít quan trọng đến quan trọng nhất):
sx = sorted(ds, key=lambda x: x.ten)        # tên tăng trước
sx = sorted(sx, key=lambda x: x.diem, reverse=True)   # rồi điểm giảm`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>sorted()</code> = Timsort — O(n log n), ổn định, nhanh với dữ liệu gần-sort. key= + tuple + đảo dấu là bộ ba viết mọi tiêu chí sắp xếp.
</div>
`
    },
    java: {
      title: "Bài 12.2 — Arrays.sort() & Collections.sort() của Java",
      objectives: ["Arrays.sort mảng số & đối tượng","Comparator","Chú ý sort Object"],
      content: `
<h1>Arrays.sort() &amp; Collections.sort() (Java)</h1>

<h2>1. Mảng số — nhanh nhất</h2>
${codeAuto('java', `int[] a = {3, 1, 4};
Arrays.sort(a);                      // tăng dần — dual-pivot quicksort
// Java KHÔNG có sort giảm dần cho int[] — phải đảo ngược thủ công:
for (int i = 0; i < n / 2; i++) {
    int t = a[i]; a[i] = a[n-1-i]; a[n-1-i] = t;
}`)}

<h2>2. ArrayList &amp; Comparator</h2>
${codeAuto('java', `Collections.sort(v);                              // tăng
v.sort(Comparator.reverseOrder());                // giảm
ds.sort((x, y) -> Double.compare(y.diem, x.diem)); // theo trường`)}

<div class="callout bad">
<b>Bẫy: Arrays.sort(int[]) là quicksort — kém ổn định</b>
Với mảng <code>int[]</code> dùng dual-pivot quicksort (không ổn định, còn có case xấu crafted). Với <strong>đối tượng</strong> dùng Timsort (ổn định). Nhiều judge cũ có bài test attack quicksort — dùng <code>Arrays.sort(long[])</code> thường vẫn an toàn trong thi HSG.
</div>

<h2>3. Sort mảng 2 chiều (Java 8+)</h2>
${codeAuto('java', `int[][] b = {{2, 3}, {1, 9}};
Arrays.sort(b, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0])
                                      : Integer.compare(y[1], x[1]));`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>Arrays.sort(int[])</code> nhanh nhất. Giảm dần: sort tăng rồi đảo, hoặc Integer[] + reverseOrder. Comparator với compare() thay phép trừ.
</div>
`
    }
  },
  '12.3': {
    cpp: {
      title: "Bài 12.3 — Tìm kiếm tuyến tính & nhị phân",
      objectives: ["Viết binary search đúng","Mẹo lower_bound thư viện","Tìm giá trị đầu tiên / cuối cùng"],
      content: `
<h1>Tìm kiếm tuyến tính &amp; nhị phân</h1>

<h2>1. Binary search — mảng ĐÃ SORT</h2>
${codeAuto('cpp', `// Tìm x trong mảng tăng dần — O(log n)
int l = 0, r = n - 1;
while (l <= r) {
    int m = (l + r) / 2;
    if (a[m] == x) { cout << m; return 0; }
    if (a[m] < x) l = m + 1;
    else r = m - 1;
}
cout << -1;`)}

<h2>2. Thư viện — lower_bound/upper_bound</h2>
${codeAuto('cpp', `sort(a, a + n);                            // bắt buộc đã sort!
int* p = lower_bound(a, a + n, x);         // phần tử đầu ≥ x
cout << p - a;                             // chỉ số
bool co = binary_search(a, a + n, x);`)}

<h2>3. Binary search trên ĐÁP ÁN (bài khó)</h2>
${codeAuto('cpp', `// "Giá trị nhỏ nhất thỏa điều kiện P(x)" — tìm trên miền giá trị
long long l = 0, r = 1e18;
while (l < r) {
    long long m = (l + r) / 2;
    if (P(m)) r = m;          // m thỏa → thử nhỏ hơn
    else l = m + 1;
}
cout << l;                    // đáp án`)}

<div class="callout bad">
<b>Bẫy: (l + r) / 2 tràn số</b>
l + r có thể vượt 2×10⁹ → int tràn. Viết <code>l + (r - l) / 2</code> hoặc dùng long long. Bẫy ẩn trong mọi binary search lớn.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Nhị phân chỉ đúng khi <strong>mảng đã sort</strong> hoặc hàm P đơn điệu (thỏa rồi cứ thỏa). "Binary search đáp án" là kỹ thuật ăn điểm ở mọi đề HSG vòng 2.
</div>
`
    },
    python: {
      title: "Bài 12.3 — Tìm kiếm nhị phân (Python)",
      objectives: ["Viết binary search thủ công","bisect của thư viện","Binary search trên đáp án"],
      content: `
<h1>Tìm kiếm nhị phân (Python)</h1>

<h2>1. Viết tay</h2>
${codeAuto('python', `l, r = 0, n - 1
while l <= r:
    m = (l + r) // 2
    if a[m] == x:
        print(m); break
    elif a[m] < x:
        l = m + 1
    else:
        r = m - 1`)}

<h2>2. bisect — thư viện chuẩn</h2>
${codeAuto('python', `import bisect

a.sort()
i = bisect.bisect_left(a, x)     # vị trí đầu tiên ≥ x
print(i < len(a) and a[i] == x)  # có x không?
print(i)                          # chỉ số / vị trí chèn`)}

<h2>3. Binary search trên đáp án</h2>
${codeAuto('python', `# Giá trị nhỏ nhất thỏa P(x) — P đơn điệu
def P(m):
    ...

l, r = 0, 10**18
while l < r:
    m = (l + r) // 2
    if P(m):
        r = m
    else:
        l = m + 1
print(l)`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>bisect_left</code> trả "vị trí chèn giữ thứ tự" — dùng cho cả tìm kiếm lẫn chèn. Python số nguyên vô hạn nên không có bẫy tràn (l+r)/2 như C++ — một lợi thế thi.
</div>
`
    },
    java: {
      title: "Bài 12.3 — Tìm kiếm nhị phân (Java)",
      objectives: ["Viết tay + Arrays.binarySearch","TreeMap ceiling","Binary search trên đáp án"],
      content: `
<h1>Tìm kiếm nhị phân (Java)</h1>

<h2>1. Viết tay &amp; thư viện</h2>
${codeAuto('java', `int l = 0, r = n - 1;
while (l <= r) {
    int m = l + (r - l) / 2;          // tránh tràn int
    if (a[m] == x) { System.out.println(m); return; }
    if (a[m] < x) l = m + 1; else r = m - 1;
}

Arrays.sort(a);
int vt = Arrays.binarySearch(a, x);   // ≥0: tìm thấy; <0: không (mã chèn)
System.out.println(Arrays.binarySearch(a, x) >= 0);`)}

<h2>2. TreeMap — nhị phân theo khóa</h2>
${codeAuto('java', `TreeMap<Integer, Integer> tm = new TreeMap<>();
tm.ceilingKey(x);     // khóa nhỏ nhất ≥ x
tm.floorKey(x);       // khóa lớn nhất ≤ x
// O(log n) mỗi truy vấn — khi cần nhị phân "trực tiếp"`)}

<h2>3. Binary search trên đáp án</h2>
${codeAuto('java', `long l = 0, r = (long)1e18;
while (l < r) {
    long m = l + (r - l) / 2;
    if (P(m)) r = m; else l = m + 1;
}
System.out.println(l);`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>l + (r - l) / 2</code> tránh tràn — kỹ thuật bắt buộc Java (l+r là int). Arrays.binarySearch trả giá trị âm khi không thấy — kiểm &gt;= 0.
</div>
`
    }
  }
};


Object.assign(CH12, {
  '12.4': {
    cpp: {
      title: "Bài 12.4 — Sắp xếp struct & bài xếp lịch",
      objectives: ["Sắp xếp khoảng thời gian theo điểm kết thúc","Bài hội nghị: chọn nhiều nhất","Kết hợp struct + sort + greedy"],
      content: `
<h1>Sắp xếp struct &amp; bài xếp lịch</h1>

<h2>1. Bài hội nghị (activity selection)</h2>
${codeAuto('cpp', `// n hoạt động (bắt đầu, kết thúc) — chọn nhiều hoạt động không chồng nhau
struct HoatDong { int bd, kt; };

sort(a, a + n, [](const HoatDong& x, const HoatDong& y) {
    return x.kt < y.kt;              // theo thời điểm KẾT THÚC tăng
});
int dem = 0, ket = -1;
for (int i = 0; i < n; i++)
    if (a[i].bd >= ket) { dem++; ket = a[i].kt; }
cout << dem;`)}

<h2>2. Vì sao sort theo điểm KẾT THÚC?</h2>
<p>Hoạt động kết thúc sớm nhất "nhường" nhiều thời gian nhất cho phần sau — chọn nó là tối ưu. Sort theo điểm <strong>bắt đầu</strong> hoặc <strong>thời lượng</strong> đều cho kết quả sai — đây là bài kiểm chứng kinh điển của greedy.</p>

<div class="callout bad">
<b>Bẫy: thời điểm ≥ hay &gt;</b>
<code>a[i].bd &gt;= ket</code> cho phép hoạt động kế bắt đầu NGAY khi cái trước kết thúc; đề có thể yêu cầu &gt;. Đọc kỹ điều kiện "không giao nhau" trong đề.
</div>

<h2>3. Biến thể thi</h2>
${codeAuto('cpp', `// Đếm số hội nghị chạy ĐỒNG THỜI nhiều nhất:
// sort điểm bắt đầu + điểm kết thúc riêng, duyệt hai con trỏ` )}

<div class="callout good">
<b>Ghi nhớ</b>
Xếp lịch = "greedy + sort theo một chốt đúng". Nhận dạng bài: chọn/cặp/khoảng thời gian. Sai chốt là sai toàn bài — kiểm chứng bằng ví dụ nhỏ.
</div>
`
    },
    python: {
      title: "Bài 12.4 — Sắp xếp & bài xếp lịch (Python)",
      objectives: ["Bài hội nghị với sort key","Chọn nhiều hoạt động không chồng nhau","Kiểm chứng greedy"],
      content: `
<h1>Bài xếp lịch (Python)</h1>

<h2>1. Chọn hội nghị nhiều nhất</h2>
${codeAuto('python', `# ds = [(bd, kt), ...]
ds.sort(key=lambda p: p[1])          # theo KẾT THÚC tăng
dem, ket = 0, -1
for bd, kt in ds:
    if bd >= ket:
        dem += 1
        ket = kt
print(dem)`)}

<h2>2. Vì sao theo điểm kết thúc?</h2>
<p>Kết thúc sớm nhất nhường nhiều thời gian nhất — là lựa chọn tối ưu. Sort theo bắt đầu/thời lượng cho kết quả sai — tự kiểm với ví dụ nhỏ (bài kiểm chứng greedy kinh điển).</p>

<h2>3. Biến thể: số hội nghị đồng thời</h2>
${codeAuto('python', `# Tách điểm bắt đầu và kết thúc, hai con trỏ quét
bd = sorted(p[0] for p in ds)
kt = sorted(p[1] for p in ds)
dem = i = j = 0
while i < n:
    if bd[i] < kt[j]:
        dem += 1; i += 1
    else:
        j += 1
print(dem)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Xếp lịch = sort theo "chốt" đúng + duyệt greedy. Python 5-10 dòng cho cả bài — nhờ tuple sort key.
</div>
`
    },
    java: {
      title: "Bài 12.4 — Sắp xếp & bài xếp lịch (Java)",
      objectives: ["Bài hội nghị với Arrays.sort + Comparator","Chọn nhiều hoạt động","Kiểm chứng greedy"],
      content: `
<h1>Bài xếp lịch (Java)</h1>

<h2>1. Chọn hội nghị nhiều nhất</h2>
${codeAuto('java', `int[][] ds = new int[n][2];     // [bắt đầu, kết thúc]
Arrays.sort(ds, (x, y) -> Integer.compare(x[1], y[1]));  // theo KẾT THÚC

int dem = 0, ket = -1;
for (int[] p : ds)
    if (p[0] >= ket) { dem++; ket = p[1]; }
System.out.println(dem);`)}

<h2>2. Vì sao theo điểm kết thúc?</h2>
<p>Kết thúc sớm nhất nhường nhiều thời gian nhất — tối ưu. Sort theo bắt đầu/thời lượng sai — kiểm chứng bằng ví dụ nhỏ trước khi tin greedy.</p>

<h2>3. Biến thể: hội nghị đồng thời</h2>
${codeAuto('java', `int[] bd = new int[n], kt = new int[n];
for (int i = 0; i < n; i++) { bd[i] = ds[i][0]; kt[i] = ds[i][1]; }
Arrays.sort(bd); Arrays.sort(kt);
int dem = 0, i = 0, j = 0;
while (i < n)
    if (bd[i] < kt[j]) { dem++; i++; } else j++;
System.out.println(dem);`)}

<div class="callout good">
<b>Ghi nhớ</b>
Xếp lịch = sort theo chốt đúng + greedy duyệt. Comparator 2D <code>(x, y) -&gt; Integer.compare(x[1], y[1])</code> là mẫu dùng lại suốt chương đồ thị.
</div>
`
    }
  },
  '12.5': {
    cpp: {
      title: "Bài 12.5 — Two pointers & sliding window",
      objectives: ["Hai con trỏ cùng chiều — tìm đoạn có tổng S","Cửa sổ trượt với prefix/deque","Nhận dạng bài two pointers"],
      content: `
<h1>Two pointers &amp; sliding window</h1>

<h2>1. Đoạn có tổng = S (mảng DƯƠNG)</h2>
${codeAuto('cpp', `// Duyệt r mở rộng, l thu hẹp — O(n) thay vì O(n²)
long long s = 0;
int l = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > S && l <= r) { s -= a[l]; l++; }
    if (s == S) { cout << l + 1 << " " << r + 1; return 0; }
}`)}

<h2>2. Hai con trỏ hai đầu — bài tổng 2 phần tử</h2>
${codeAuto('cpp', `sort(a, a + n);
int l = 0, r = n - 1;
while (l < r) {
    long long t = a[l] + a[r];
    if (t == S) { cout << a[l] << " " << a[r]; return 0; }
    if (t < S) l++; else r--;
}`)}

<h2>3. Cửa sổ trượt — max của đoạn k (deque đã học 10.5)</h2>
${codeAuto('cpp', `// Tổng cửa sổ k bằng prefix sum:
for (int i = k; i <= n; i++)
    cout << f[i] - f[i - k] << " ";     // O(1) mỗi cửa sổ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Nhận dạng two pointers: <strong>mảng có thứ tự hoặc dương</strong> + tìm cặp/đoạn. Mỗi con trỏ chỉ đi một chiều → O(n). Hai bài kinh điển: đoạn tổng S, tổng 2 phần tử.
</div>
`
    },
    python: {
      title: "Bài 12.5 — Two pointers & sliding window (Python)",
      objectives: ["Đoạn có tổng S — O(n)","Tổng 2 phần tử hai đầu","Cửa sổ trượt prefix"],
      content: `
<h1>Two pointers &amp; sliding window (Python)</h1>

<h2>1. Đoạn có tổng S (mảng dương)</h2>
${codeAuto('python', `s = 0
l = 0
for r in range(n):
    s += a[r]
    while s > S and l <= r:
        s -= a[l]
        l += 1
    if s == S:
        print(l + 1, r + 1)
        break`)}

<h2>2. Tổng 2 phần tử (mảng đã sort)</h2>
${codeAuto('python', `a.sort()
l, r = 0, n - 1
while l < r:
    t = a[l] + a[r]
    if t == S:
        print(a[l], a[r]); break
    elif t < S:
        l += 1
    else:
        r -= 1`)}

<h2>3. Cửa sổ trượt — prefix sum</h2>
${codeAuto('python', `f = [0] + list(accumulate(a))
for i in range(k, n + 1):
    print(f[i] - f[i - k], end=' ')     # tổng cửa sổ O(1)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mỗi con trỏ chỉ tiến → tổng O(n) thay O(n²) — với Python đây là sự sống còn. Nhận dạng: mảng sort/dương + tìm cặp/đoạn.
</div>
`
    },
    java: {
      title: "Bài 12.5 — Two pointers & sliding window (Java)",
      objectives: ["Đoạn tổng S O(n)","Tổng 2 phần tử","Cửa sổ trượt prefix"],
      content: `
<h1>Two pointers &amp; sliding window (Java)</h1>

<h2>1. Đoạn có tổng S</h2>
${codeAuto('java', `long s = 0;
int l = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > S && l <= r) { s -= a[l]; l++; }
    if (s == S) { System.out.println((l + 1) + " " + (r + 1)); return; }
}`)}

<h2>2. Tổng 2 phần tử</h2>
${codeAuto('java', `Arrays.sort(a);
int l = 0, r = n - 1;
while (l < r) {
    long t = (long)a[l] + a[r];
    if (t == S) { System.out.println(a[l] + " " + a[r]); return; }
    if (t < S) l++; else r--;
}`)}

<h2>3. Cửa sổ trượt — prefix</h2>
${codeAuto('java', `long[] f = new long[n + 1];
for (int i = 1; i <= n; i++) f[i] = f[i - 1] + a[i - 1];
for (int i = k; i <= n; i++)
    sb.append(f[i] - f[i - k]).append(' ');`)}

<div class="callout good">
<b>Ghi nhớ</b>
Two pointers O(n) thay O(n²) — thời gian sống còn của Java. Ép long khi cộng mảng int lớn (t tổng). Nhận dạng: sort/dương + tìm cặp/đoạn.
</div>
`
    }
  },
  '12.6': {
    cpp: {
      title: "Bài 12.6 — Greedy nhập môn: chọn tối ưu cục bộ",
      objectives: ["Tư duy greedy & khi nào đúng","Đổi tiền & chọn hoạt động","Bằng chứng nhỏ: phản ví dụ"],
      content: `
<h1>Greedy — chọn tối ưu cục bộ</h1>

<h2>1. Đổi tiền — greedy chuẩn</h2>
${codeAuto('cpp', `// Mệnh giá 500, 200, 100, 50... — lấy tờ lớn nhất có thể
int menh[6] = {500, 200, 100, 50, 20, 10};
for (int m : menh) {
    int so = n / m;
    n -= so * m;
}`)}

<h2>2. Chọn hoạt động — đã học 12.4</h2>
${codeAuto('cpp', `// Sort theo điểm kết thúc rồi chọn — greedy kinh điển thứ hai`)}

<h2>3. Greedy KHÔNG phải lúc nào cũng đúng</h2>
${codeAuto('cpp', `// Đổi tiền với mệnh giá {25, 15, 4}: tổng 30
// Greedy: 25 + không đủ 15 → 25+4+... = 4 tờ? Thực ra 15+15 = 2 tờ tốt hơn!
// → Greedy sai với bộ mệnh giá "không chuẩn"` )}

<div class="callout bad">
<b>Khi nào tin greedy?</b>
Phải <strong>chứng minh</strong> hoặc kiểm với ví dụ nhỏ. Dấu hiệu greedy đúng: lựa chọn "xấu nhất hiện tại" không bao giờ làm mất phương án tốt về sau (tính trao đổi). Không chắc → nghĩ QHD (chương 14).
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Chương 12 xong — sort/search/two pointers/greedy là "bộ tứ" vòng 1 HSG. Chương 13: <strong>đệ quy &amp; quay lui</strong> — sinh mọi phương án khi cần thử hết.
</div>
`
    },
    python: {
      title: "Bài 12.6 — Greedy nhập môn (Python)",
      objectives: ["Đổi tiền greedy","Chọn hoạt động","Nhận biết greedy sai"],
      content: `
<h1>Greedy nhập môn (Python)</h1>

<h2>1. Đổi tiền — greedy chuẩn</h2>
${codeAuto('python', `for m in [500, 200, 100, 50, 20, 10]:
    so = n // m
    n %= m              # n = n % m — lấy phần dư`)}

<h2>2. Chọn hoạt động</h2>
${codeAuto('python', `ds.sort(key=lambda p: p[1])
dem, ket = 0, -1
for bd, kt in ds:
    if bd >= ket:
        dem += 1
        ket = kt`)}

<h2>3. Greedy có thể sai</h2>
${codeAuto('python', `# Mệnh giá {25, 15, 4}, tổng 30:
# greedy: 25 + 4 = 3 tờ (25+4+... nhưng 15+15 chỉ 2 tờ!)
# → greedy sai với bộ mệnh giá không chuẩn`)}

<div class="callout good">
<b>Ghi nhớ</b>
Greedy nhanh nhưng phải chứng minh/kểm phản ví dụ. Không chắc → QHD (chương 14). Đề HSG vòng 1 hay bẫy greedy sai — luôn thử ví dụ nhỏ trước.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương 12. Chương 13: <strong>đệ quy &amp; quay lui</strong> — sinh mọi phương án khi cần thử hết.
</div>
`
    },
    java: {
      title: "Bài 12.6 — Greedy nhập môn (Java)",
      objectives: ["Đổi tiền greedy","Chọn hoạt động","Nhận biết greedy sai"],
      content: `
<h1>Greedy nhập môn (Java)</h1>

<h2>1. Đổi tiền</h2>
${codeAuto('java', `int[] menh = {500, 200, 100, 50, 20, 10};
for (int m : menh) {
    System.out.println(m + " x " + n / m);
    n %= m;
}`)}

<h2>2. Chọn hoạt động</h2>
${codeAuto('java', `Arrays.sort(ds, (x, y) -> Integer.compare(x[1], y[1]));
int dem = 0, ket = -1;
for (int[] p : ds)
    if (p[0] >= ket) { dem++; ket = p[1]; }`)}

<h2>3. Greedy có thể sai</h2>
${codeAuto('java', `// Mệnh giá {25, 15, 4}, tổng 30: greedy 25+4... = 3 tờ,
// nhưng 15+15 = 2 tờ → greedy sai với bộ không chuẩn`)}

<div class="callout good">
<b>Ghi nhớ</b>
Greedy phải kiểm phản ví dụ; không chắc → QHD. Đề HSG vòng 1 hay bẫy greedy sai — thử ví dụ nhỏ trước khi nộp.
</div>

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương 12. Chương 13: <strong>đệ quy &amp; quay lui</strong> — sinh mọi phương án khi cần thử hết.
</div>
`
    }
  }
});

const CH13 = {
  '13.1': {
    cpp: {
      title: "Bài 13.1 — Đệ quy nâng cao: tháp Hà Nội & tổng tập con",
      objectives: ["Tháp Hà Nội — đệ quy kinh điển","Đệ quy trên mảng","Đếm số phép gọi hàm"],
      content: `
<h1>Đệ quy nâng cao</h1>

<h2>1. Tháp Hà Nội</h2>
${codeAuto('cpp', `// Chuyển n đĩa từ A sang C nhờ B — in số bước ít nhất: 2^n - 1
void haNoi(int n, char a, char c, char b) {
    if (n == 0) return;
    haNoi(n - 1, a, b, c);              // dời n-1 đĩa sang B
    cout << a << " -> " << c << endl;   // đĩa lớn nhất sang C
    haNoi(n - 1, b, c, a);              // dời n-1 đĩa từ B sang C
}`)}

<h2>2. Đệ quy trên mảng</h2>
${codeAuto('cpp', `// Tổng mảng a[0..n-1] — chia đôi
long long tongMang(int l, int r) {
    if (l == r) return a[l];
    int m = (l + r) / 2;
    return tongMang(l, m) + tongMang(m + 1, r);
}`)}

<h2>3. Đếm số lần gọi — tránh explosion</h2>
${codeAuto('cpp', `int soGoi = 0;
long long fib(int n) {
    soGoi++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
// fib(30) gọi ~2.7 triệu lần — fib(50) là không chạy được!`)}

<div class="callout bad">
<b>Bẫy: đệ quy trùng lặp</b>
<code>fib(n-1) + fib(n-2)</code> tính fib(3) hàng nghìn lần. Chữa: <strong>memoization</strong> — bài 13.2. Đây là lý do sinh ra quy hoạch động.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Tháp Hà Nội minh chứng sức mạnh đệ quy: 3 dòng cho bài mà giải iterative rất khó. Mọi hàm đệ quy cần: base case + bài nhỏ hơn + ghép kết quả.
</div>
`
    },
    python: {
      title: "Bài 13.1 — Đệ quy nâng cao: tháp Hà Nội (Python)",
      objectives: ["Tháp Hà Nội","Đệ quy mảng","Nhận diện explosion & lru_cache"],
      content: `
<h1>Đệ quy nâng cao (Python)</h1>

<h2>1. Tháp Hà Nội</h2>
${codeAuto('python', `def ha_noi(n, a, c, b):
    if n == 0:
        return
    ha_noi(n - 1, a, b, c)
    print(a, "->", c)
    ha_noi(n - 1, b, c, a)

ha_noi(3, 'A', 'C', 'B')`)}

<h2>2. Đệ quy mảng — chia đôi</h2>
${codeAuto('python', `def tong_mang(l, r):
    if l == r:
        return a[l]
    m = (l + r) // 2
    return tong_mang(l, m) + tong_mang(m + 1, r)` )}

<h2>3. Explosion & lru_cache</h2>
${codeAuto('python', `def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)      # O(2^n) — fib(40) chết

from functools import lru_cache

@lru_cache(None)
def fib2(n):                            # O(n) — 1 dòng cache
    if n <= 1:
        return n
    return fib2(n - 1) + fib2(n - 2)` )}

<div class="callout bad">
<b>RecursionLimit + explosion = hai mặt của đệ quy Python</b>
Sâu quá 1000 tầng → RecursionError (<code>sys.setrecursionlimit</code>). Chậm do trùng lặp → lru_cache hoặc QHD. Nhớ cả hai công cụ.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Tháp Hà Nội 3 dòng — đệ quy "chia bài nhỏ hơn + ghép". lru_cache là cầu nối tự nhiên sang quy hoạch động chương 14.
</div>
`
    },
    java: {
      title: "Bài 13.1 — Đệ quy nâng cao: tháp Hà Nội (Java)",
      objectives: ["Tháp Hà Nội","Đệ quy mảng","Nhận diện explosion & memo"],
      content: `
<h1>Đệ quy nâng cao (Java)</h1>

<h2>1. Tháp Hà Nội</h2>
${codeAuto('java', `static void haNoi(int n, char a, char c, char b) {
    if (n == 0) return;
    haNoi(n - 1, a, b, c);
    System.out.println(a + " -> " + c);
    haNoi(n - 1, b, c, a);
}`)}

<h2>2. Đệ quy mảng</h2>
${codeAuto('java', `static long tongMang(int l, int r) {
    if (l == r) return a[l];
    int m = (l + r) >>> 1;
    return tongMang(l, m) + tongMang(m + 1, r);
}`)}

<h2>3. Explosion & memo</h2>
${codeAuto('java', `static long fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);     // O(2^n)

static long[] mem = new long[100];
static long fibNhanh(int n) {           // memoization — O(n)
    if (n <= 1) return n;
    if (mem[n] != 0) return mem[n];
    return mem[n] = fibNhanh(n - 1) + fibNhanh(n - 2);
}`)}

<div class="callout bad">
<b>Java đệ quy sâu → StackOverflowError</b>
Mặc định ~10k tầng. Bài tháp/đệ quy sâu: chạy <code>java -Xss256m Main</code>. Mảng memo phải khai báo static field trước method.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>return mem[n] = ...</code> là mẫu "gán rồi trả" của memo Java — thuộc lòng. fib thường O(2ⁿ); có nhớ O(n).
</div>
`
    }
  },
  '13.2': {
    cpp: {
      title: "Bài 13.2 — Đệ quy có nhớ (memoization)",
      objectives: ["Mảng memo cơ bản","Memo 2 chiều","Từ memoization sang quy hoạch động"],
      content: `
<h1>Đệ quy có nhớ (memoization)</h1>

<h2>1. Ý tưởng — tính một lần, dùng lại</h2>
${codeAuto('cpp', `long long mem[105];            // toàn cục = 0 nghĩa "chưa tính"
long long fib(int n) {
    if (n <= 1) return n;
    if (mem[n] != 0) return mem[n];         // đã tính → trả ngay
    return mem[n] = fib(n - 1) + fib(n - 2);
}`)}
<p>Cùng công thức đệ quy, chỉ thêm 3 dòng — O(2ⁿ) thành <strong>O(n)</strong>. fib(1000) tính tức thì.</p>

<h2>2. Memo 2 chiều — bài đi trên lưới</h2>
${codeAuto('cpp', `long long mem[105][105];
long long di(int i, int j) {              // số đường từ (i,j) xuống góc
    if (i == m - 1 && j == n - 1) return 1;
    if (i >= m || j >= n) return 0;
    if (mem[i][j] != -1) return mem[i][j];   // khởi tạo -1 trước
    return mem[i][j] = di(i + 1, j) + di(i, j + 1);
}`)}

<div class="callout bad">
<b>Bẫy: giá trị "chưa tính" và giá trị 0</b>
Nếu kết quả hợp lệ có thể là 0 thì khởi tạo memo = -1 (không phải 0) để phân biệt. Quy ước rõ trước khi code.
</div>

<h2>3. Memoization = QHD đệ quy</h2>
${codeAuto('cpp', `// Memoization (top-down): đệ quy + bảng nhớ
// Quy hoạch động (bottom-up): vòng lặp đi từ đáy lên
// Cùng ý tưởng, khác thứ tự tính — chương 14 chuyển hoàn toàn sang vòng lặp`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>if (mem[...]) return mem[...];</code> + <code>return mem[...] = ...</code> là hai dòng thuộc lòng. Memo khi trạng thái "bài nhỏ hơn" rõ ràng; QHD khi cần tối ưu bộ nhớ/tự nhiên hơn.
</div>
`
    },
    python: {
      title: "Bài 13.2 — Memoization trong Python (@lru_cache)",
      objectives: ["lru_cache một dòng","Memo thủ công bằng dict","Chuyển sang QHD"],
      content: `
<h1>Memoization trong Python</h1>

<h2>1. @lru_cache — một dòng</h2>
${codeAuto('python', `from functools import lru_cache

@lru_cache(None)
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)      # giờ là O(n)` )}

<h2>2. Memo thủ công — dict</h2>
${codeAuto('python', `mem = {}
def di(i, j):
    if (i, j) in mem:
        return mem[(i, j)]
    if i == m - 1 and j == n - 1:
        return 1
    if i >= m or j >= n:
        return 0
    mem[(i, j)] = di(i + 1, j) + di(i, j + 1)
    return mem[(i, j)]` )}

<div class="callout bad">
<b>Bẫy: lru_cache với tham số list</b>
<code>@lru_cache</code> yêu cầu tham số hashable — truyền list là TypeError. Truyền tuple hoặc chỉ số. Cũng chú ý cache phình to với tham số lớn — <code>lru_cache(maxsize=None)</code> để không bị xóa.
</div>

<h2>3. Memoization = QHD đệ quy</h2>
${codeAuto('python', `# Memoization (top-down): đệ quy + cache
# QHD (bottom-up): vòng lặp từ đáy lên — chương 14
# Python lru_cache nhanh hơn QHD vòng for thuần trong nhiều bài nhờ code ngắn!`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python có công cụ memo "chính chủ" — nhiều bài HSG chỉ cần đệ quy + lru_cache. Nhưng QHD vòng lặp vẫn phải biết: để tránh RecursionError với trạng thái sâu.
</div>
`
    },
    java: {
      title: "Bài 13.2 — Memoization trong Java",
      objectives: ["Mảng memo static","Memo 2 chiều","Chuyển sang QHD"],
      content: `
<h1>Memoization (Java)</h1>

<h2>1. Mảng memo</h2>
${codeAuto('java', `static long[] mem = new long[100005];
static long fib(int n) {
    if (n <= 1) return n;
    if (mem[n] != 0) return mem[n];
    return mem[n] = fib(n - 1) + fib(n - 2);
}`)}

<h2>2. Memo 2 chiều — khởi tạo -1</h2>
${codeAuto('java', `static long[][] mem = new long[105][105];
static long di(int i, int j) {
    if (i == m - 1 && j == n - 1) return 1;
    if (i >= m || j >= n) return 0;
    if (mem[i][j] != -1) return mem[i][j];
    return mem[i][j] = di(i + 1, j) + di(i, j + 1);
}
// main: for (long[] r : mem) Arrays.fill(r, -1);`)}

<div class="callout bad">
<b>Bẫy: Arrays.fill cho mảng 2 chiều</b>
<code>Arrays.fill(mem, -1)</code> KHÔNG chạy với long[][] (mảng của mảng)! Phải fill từng hàng: <code>for (long[] r : mem) Arrays.fill(r, -1);</code> — bẫy cú pháp kinh điển.
</div>

<h2>3. Memoization = QHD đệ quy</h2>
${codeAuto('java', `// top-down (memo) vs bottom-up (QHD) — cùng ý tưởng.
// Java memo sâu → StackOverflow; bài lớn chuyển sang vòng lặp (chương 14).`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>return mem[i][j] = ...</code> + fill từng hàng -1 — hai chi tiết Java phải thuộc. Đệ quy sâu: -Xss hoặc chuyển bottom-up.
</div>
`
    }
  },
  '13.3': {
    cpp: {
      title: "Bài 13.3 — Sinh hoán vị & tổ hợp",
      objectives: ["Sinh hoán vị bằng next_permutation","Sinh thủ công bằng đệ quy","Đếm tổ hợp C(n,k)"],
      content: `
<h1>Sinh hoán vị &amp; tổ hợp</h1>

<h2>1. next_permutation — của STL</h2>
${codeAuto('cpp', `vector<int> v = {1, 2, 3};
sort(v.begin(), v.end());
do {
    for (int x : v) cout << x << " ";
    cout << endl;
} while (next_permutation(v.begin(), v.end()));`)}

<h2>2. Sinh hoán vị thủ công — đệ quy chọn từng vị trí</h2>
${codeAuto('cpp', `bool daDung[N];
int ketQua[N];
void sinh(int k) {               // đang chọn phần tử vị trí k
    if (k == n) { in(ketQua); return; }
    for (int x = 1; x <= n; x++)
        if (!daDung[x]) {
            ketQua[k] = x;
            daDung[x] = true;
            sinh(k + 1);
            daDung[x] = false;   // HOÀN TRẢ — lấy back x
        }
}`)}

<h2>3. Tổ hợp C(n,k)</h2>
${codeAuto('cpp', `long long C(int n, int k) {
    if (k > n - k) k = n - k;
    long long r = 1;
    for (int i = 0; i < k; i++)
        r = r * (n - i) / (i + 1);      // cẩn thận thứ tự để không tràn
    return r;
}`)}

<div class="callout bad">
<b>n! bùng nổ</b>
Sinh hoán vị đầy đủ chỉ khả thi n ≤ 10 (10! = 3.6 triệu). Đề n = 20 hoán vị: phải nghĩ quy hoạch động/đồ thị — không sinh hết được.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
next_permutation cho bài "liệt kê" n nhỏ; đệ quy sinh là nền tảng backtracking bài 13.4. C(n,k) viết phép nhân chia xen kẽ để tránh tràn long long.
</div>
`
    },
    python: {
      title: "Bài 13.3 — Sinh hoán vị & tổ hợp (Python)",
      objectives: ["itertools.permutations & combinations","Sinh thủ công đệ quy","math.comb C(n,k)"],
      content: `
<h1>Sinh hoán vị &amp; tổ hợp (Python)</h1>

<h2>1. itertools — có sẵn hết</h2>
${codeAuto('python', `from itertools import permutations, combinations

for p in permutations([1, 2, 3]):
    print(p)                     # (1,2,3) (1,3,2) ... — mọi hoán vị
for c in combinations([1, 2, 3, 4], 2):
    print(c)                     # (1,2) (1,3) ... — mọi cặp` )}

<h2>2. Sinh thủ công — đệ quy chọn từng vị trí</h2>
${codeAuto('python', `da_dung = [False] * (n + 1)
ket_qua = []

def sinh(k):
    if k == n:
        print(ket_qua)
        return
    for x in range(1, n + 1):
        if not da_dung[x]:
            ket_qua.append(x)
            da_dung[x] = True
            sinh(k + 1)
            da_dung[x] = False     # hoàn trả
            ket_qua.pop()`)}

<h2>3. C(n,k) — có sẵn</h2>
${codeAuto('python', `import math
print(math.comb(20, 10))         # 184756 — số nguyên vô hạn, không tràn!`)}

<div class="callout bad">
<b>n! bùng nổ như C++</b>
Sinh hoán vị đầy đủ chỉ n ≤ 9-10 trong Python (chậm hơn C++). Đề lớn → QHD/đồ thị. Nhưng <code>math.comb</code> tính C(n,k) chính xác mọi n — lợi thế Python.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
itertools là "vũ khí đếm" của Python — permutations/combinations/product. Sinh thủ công vẫn phải hiểu để làm backtracking bài 13.4.
</div>
`
    },
    java: {
      title: "Bài 13.3 — Sinh hoán vị & tổ hợp (Java)",
      objectives: ["Sinh đệ quy thủ công","C(n,k) nhân-chia xen kẽ","Không có next_permutation sẵn"],
      content: `
<h1>Sinh hoán vị &amp; tổ hợp (Java)</h1>

<h2>1. Sinh hoán vị thủ công</h2>
${codeAuto('java', `static boolean[] daDung = new boolean[15];
static int[] ketQua = new int[15];

static void sinh(int k) {
    if (k == n) { in(); return; }
    for (int x = 1; x <= n; x++)
        if (!daDung[x]) {
            ketQua[k] = x;
            daDung[x] = true;
            sinh(k + 1);
            daDung[x] = false;
        }
}`)}

<h2>2. Java không có next_permutation</h2>
${codeAuto('java', `// C++ có STL, Python có itertools — Java phải viết thủ công
// Hoặc duyệt với ArrayList: Collections.shuffle không có thứ tự,
// nên bài "liệt kê mọi hoán vị" luôn dùng đệ quy như trên`)}

<h2>3. C(n,k)</h2>
${codeAuto('java', `static long C(int n, int k) {
    if (k > n - k) k = n - k;
    long r = 1;
    for (int i = 0; i < k; i++)
        r = r * (n - i) / (i + 1);
    return r;
}
// Số quá lớn: BigInteger.valueOf(...).multiply(...)` )}

<div class="callout good">
<b>Ghi nhớ</b>
Java thi đệ quy sinh thủ công — không có thư viện như C++/Python. C(n,k) nhân-chia xen kẽ tránh tràn; vượt long → BigInteger.
</div>
`
    }
  }
};


Object.assign(CH13, {
  '13.4': {
    cpp: {
      title: "Bài 13.4 — Quay lui (backtracking): sinh xâu nhị phân & N-queens",
      objectives: ["Mô hình chọn-thử-hoàn-trả","Sinh xâu nhị phân độ dài n","N-queens kinh điển"],
      content: `
<h1>Quay lui (backtracking)</h1>

<h2>1. Mô hình ba bước</h2>
<p><strong>CHỌN</strong> một phương án → <strong>THỬ</strong> tiếp phần còn lại → <strong>HOÀN TRẢ</strong> (backtrack) để thử phương án khác:</p>
${codeAuto('cpp', `void sinh(int k) {
    if (k == n) { in(); return; }
    for (int opt : {0, 1}) {       // mỗi bước có 2 lựa chọn
        ketQua[k] = opt;
        sinh(k + 1);               // thử tiếp
        // hoàn trả tự động (không sửa trạng thái ngoài kq)
    }
}`)}

<h2>2. N-queens — backtracking kinh điển</h2>
${codeAuto('cpp', `// Đặt n quân hậu bàn n×n, không ai ăn ai
int hang[N], chinh[N + N], phu[N + N];   // đánh dấu cột và 2 đường chéo
long long dem = 0;
void dat(int i) {
    if (i == n) { dem++; return; }
    for (int j = 0; j < n; j++) {
        if (hang[j] || chinh[i - j + n] || phu[i + j]) continue;
        hang[j] = chinh[i - j + n] = phu[i + j] = true;
        dat(i + 1);
        hang[j] = chinh[i - j + n] = phu[i + j] = false;   // hoàn trả
    }
}`)}

<div class="callout bad">
<b>Bẫy: quên hoàn trả</b>
Quên dòng gán lại <code>false</code> → trạng thái "dơ" cho nhánh sau → kết quả thiếu. Backtracking phải <strong>đối xứng</strong>: trước gọi đánh dấu, sau gọi xóa dấu.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Backtracking = DFS trên cây phương án. n ≤ 12-15 (queens) là giới hạn thực tế. Đề "đếm số cách/liệt kê cách" thường là backtracking.
</div>
`
    },
    python: {
      title: "Bài 13.4 — Quay lui (backtracking) trong Python",
      objectives: ["Chọn-thử-hoàn-trả","Sinh xâu nhị phân","N-queens đếm"],
      content: `
<h1>Quay lui (backtracking) — Python</h1>

<h2>1. Sinh xâu nhị phân</h2>
${codeAuto('python', `def sinh(k):
    if k == n:
        print("".join(ket_qua))
        return
    for opt in ("0", "1"):
        ket_qua.append(opt)
        sinh(k + 1)
        ket_qua.pop()          # hoàn trả

ket_qua = []
sinh(0)`)}

<h2>2. N-queens</h2>
${codeAuto('python', `hang = [False] * n
chinh = [False] * (2 * n)      # i - j + n
phu = [False] * (2 * n)        # i + j
dem = 0

def dat(i):
    global dem
    if i == n:
        dem += 1
        return
    for j in range(n):
        if hang[j] or chinh[i - j + n] or phu[i + j]:
            continue
        hang[j] = chinh[i - j + n] = phu[i + j] = True
        dat(i + 1)
        hang[j] = chinh[i - j + n] = phu[i + j] = False   # hoàn trả`)}

<div class="callout bad">
<b>Bẫy: global và hoàn trả</b>
Biến đếm toàn cục phải <code>global dem</code>. Quên dòng hoàn trả cuối → trạng thái dơ, thiếu phương án. Python chậm hơn — n queens ≤ 10 là an toàn.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>append → đệ quy → pop</code> là bộ ba backtracking Python. Đề "đếm số cách/liệt kê" → backtracking.
</div>
`
    },
    java: {
      title: "Bài 13.4 — Quay lui (backtracking) trong Java",
      objectives: ["Chọn-thử-hoàn-trả","Sinh xâu nhị phân","N-queens đếm"],
      content: `
<h1>Quay lui (backtracking) — Java</h1>

<h2>1. Sinh xâu nhị phân</h2>
${codeAuto('java', `static int[] kq = new int[25];

static void sinh(int k) {
    if (k == n) { in(); return; }
    for (int opt = 0; opt <= 1; opt++) {
        kq[k] = opt;
        sinh(k + 1);
        // mảng kq dùng chung — in hết hoặc ghi vào StringBuilder ngay khi đủ
    }
}`)}

<h2>2. N-queens</h2>
${codeAuto('java', `static boolean[] hang, chinh, phu;
static long dem = 0;

static void dat(int i) {
    if (i == n) { dem++; return; }
    for (int j = 0; j < n; j++) {
        if (hang[j] || chinh[i - j + n] || phu[i + j]) continue;
        hang[j] = chinh[i - j + n] = phu[i + j] = true;
        dat(i + 1);
        hang[j] = chinh[i - j + n] = phu[i + j] = false;
    }
}`)}

<div class="callout bad">
<b>Java đệ quy sâu + output lớn</b>
Liệt kê nhiều phương án: ghi vào StringBuilder (không println từng cái). Đệ quy queens n=15 đủ sâu nhưng vẫn nằm trong stack mặc định; n lớn hơn → -Xss.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
<code>đánh dấu → đệ quy → xóa dấu</code> đối xứng tuyệt đối. static field cho mảng đánh dấu + đếm — template backtracking Java.
</div>
`
    }
  },
  '13.5': {
    cpp: {
      title: "Bài 13.5 — Cắt nhánh (pruning) trong quay lui",
      objectives: ["Nhận diện nhánh vô ích sớm","Cắt theo điều kiện tổng/đk ràng buộc","Tăng giới hạn n up to 20-25"],
      content: `
<h1>Cắt nhánh (pruning)</h1>

<h2>1. Cắt khi tổng vượt — bài tổng tập con</h2>
${codeAuto('cpp', `// Tập con có tổng = S — cắt khi tổng hiện tại > S (mảng dương)
void tim(int i, long long tong) {
    if (tong > S) return;          // NHÁNH CHẾT — không thử tiếp
    if (i == n) { if (tong == S) dem++; return; }
    tim(i + 1, tong + a[i]);
    tim(i + 1, tong);
}`)}

<h2>2. Cắt theo con buộc còn lại</h2>
${codeAuto('cpp', `// Nếu phần còn lại nhỏ nhất cũng không đủ S → cắt
if (tong + phanConLai(i) < S) return;   // giới hạn cận dưới`)}

<h2>3. Sắp xếp trước để cắt mạnh hơn</h2>
${codeAuto('cpp', `// Sắp giảm dần: tổng vượt nhanh → nhánh chết sớm
sort(a, a + n, greater<int>());
tim(0, 0);`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba kỹ thuật cắt: (1) vượt điều kiện → return ngay, (2) cận dưới/cận trên không thể đạt → return, (3) sort để "phá" sớm. Backtracking + pruning giải được n lên tới 25-30 — nhiều hơn nhiều so với cắt sơ khai.
</div>
`
    },
    python: {
      title: "Bài 13.5 — Cắt nhánh (pruning) trong Python",
      objectives: ["Cắt khi tổng vượt","Cận dưới còn lại","Sort để cắt mạnh"],
      content: `
<h1>Cắt nhánh (pruning) — Python</h1>

<h2>1. Cắt khi tổng vượt</h2>
${codeAuto('python', `def tim(i, tong):
    global dem
    if tong > S:                 # nhánh chết — quan trọng nhất
        return
    if i == n:
        if tong == S: dem += 1
        return
    tim(i + 1, tong + a[i])
    tim(i + 1, tong)`)}

<h2>2. Cận dưới — phần còn lại không đủ</h2>
${codeAuto('python', `# suffix sum: phan_con_lai[i] = a[i] + ... + a[n-1]
if tong + phan_con_lai[i] < S:
    return`)}

<h2>3. Sort để cắt sớm</h2>
${codeAuto('python', `a.sort(reverse=True)       # giảm dần — vượt S sớm, nhánh chết nhanh
tim(0, 0)`)}

<div class="callout bad">
<b>Python + quay lui: cắt là SỐNG CÒN</b>
Python chậm ~50 lần C++ — quay lui không cắt nhánh n=20 là TLE chắc chắn. Mỗi nhánh chết sớm tiết kiệm cả cây con.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Cắt sớm nhất có thể — kiểm tra điều kiện TRƯỚC khi gọi đệ quy, không phải sau. Sort giảm dần là trick tăng tốc phổ biến nhất.
</div>
`
    },
    java: {
      title: "Bài 13.5 — Cắt nhánh (pruning) trong Java",
      objectives: ["Cắt khi tổng vượt","Cận dưới","Sort để cắt mạnh"],
      content: `
<h1>Cắt nhánh (pruning) — Java</h1>

<h2>1. Cắt khi tổng vượt</h2>
${codeAuto('java', `static void tim(int i, long tong) {
    if (tong > S) return;              // nhánh chết
    if (i == n) { if (tong == S) dem++; return; }
    tim(i + 1, tong + a[i]);
    tim(i + 1, tong);
}`)}

<h2>2. Cận dưới</h2>
${codeAuto('java', `// suffix sum tính trước
if (tong + suffix[i] < S) return;`)}

<h2>3. Sort để cắt sớm</h2>
${codeAuto('java', `// Integer[] để sort giảm dần (int[] chỉ sort tăng được)
Arrays.sort(boxed, Comparator.reverseOrder());
tim(0, 0);`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java trung gian giữa C++ và Python về tốc độ — pruning vẫn bắt buộc cho n ≥ 20. Kiểm điều kiện trước khi gọi đệ quy.
</div>
`
    }
  },
  '13.6': {
    cpp: {
      title: "Bài 13.6 — Đề thi HSG: nhận diện & chiến lược đệ quy",
      objectives: ["Nhận dạng bài đệ quy/backtracking","Chiến lược từng dạng","Kiểm tra trước khi nộp"],
      content: `
<h1>Đề thi HSG — nhận diện &amp; chiến lược</h1>

<h2>1. Nhận dạng theo đề</h2>
<table>
<tr><th>Câu hỏi đề</th><th>Kỹ thuật</th></tr>
<tr><td>"Liệt kê/đếm số cách..." n ≤ 12</td><td>quay lui + pruning</td></tr>
<tr><td>"Số cách lớn, n ≤ 10⁶"</td><td>QHD hoặc công thức (C(n,k))</td></tr>
<tr><td>"Tối ưu một đại lượng"</td><td>greedy hoặc QHD</td></tr>
<tr><td>"Mọi phương án, kiểm điều kiện"</td><td>quay lui</td></tr>
</table>

<h2>2. Template quay lui hoàn chỉnh</h2>
${codeAuto('cpp', `#include <bits/stdc++.h>
using namespace std;
int n, kq[25];
long long dem = 0;

void thu(int i) {
    if (i == n) { dem++; return; }
    for (int opt = 1; opt <= n; opt++) {
        if (!hopLe(opt)) continue;        // PRUNING
        kq[i] = opt;                       // CHỌN
        danhDau(opt);
        thu(i + 1);                        // THỬ
        boDau(opt);                        // HOÀN TRẢ
    }
}`)}

<h2>3. Kiểm trước khi nộp</h2>
${codeAuto('cpp', `// 1. Base case đúng chưa? (i == n hay i == n+1?)
// 2. Hoàn trả đối xứng chưa?
// 3. Đếm (long long) hay int? Số cách dễ tràn!
// 4. Test n nhỏ nhất: n=1, n=2 ra đúng số quen thuộc chưa?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đệ quy — từ giai thừa đến N-queens với pruning. Chương 14: <strong>quy hoạch động cơ bản</strong> — "đệ quy có nhớ" viết thành vòng lặp.
</div>
`
    },
    python: {
      title: "Bài 13.6 — Đề thi HSG: chiến lược đệ quy (Python)",
      objectives: ["Nhận dạng theo đề","Template quay lui","Kiểm trước khi nộp"],
      content: `
<h1>Đề thi HSG — chiến lược đệ quy (Python)</h1>

<h2>1. Nhận dạng theo đề</h2>
<table>
<tr><th>Câu hỏi đề</th><th>Kỹ thuật</th></tr>
<tr><td>"Liệt kê/đếm số cách" n ≤ 10</td><td>quay lui + pruning</td></tr>
<tr><td>"Số cách lớn, n lớn"</td><td>QHD / math.comb</td></tr>
<tr><td>"Tối ưu"</td><td>greedy hoặc QHD</td></tr>
<tr><td>"Mọi phương án"</td><td>quay lui</td></tr>
</table>

<h2>2. Template quay lui</h2>
${codeAuto('python', `import sys
sys.setrecursionlimit(100000)

dem = 0

def thu(i):
    global dem
    if i == n:
        dem += 1
        return
    for opt in range(1, n + 1):
        if not hop_le(opt):        # PRUNING
            continue
        danh_dau(opt)              # CHỌN
        thu(i + 1)                 # THỬ
        bo_dau(opt)                # HOÀN TRẢ`)}

<h2>3. Kiểm trước khi nộp</h2>
${codeAuto('python', `# 1. Base case: i == n?
# 2. Hoàn trả đối xứng?
# 3. RecursionLimit đủ chưa?
# 4. Test n=1, n=2 — số quen thuộc?
# 5. Python chậm: n giới hạn đề có "trẻ" quá không?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đệ quy. Chương 14: <strong>quy hoạch động cơ bản</strong> — "đệ quy có nhớ" thành vòng lặp.
</div>
`
    },
    java: {
      title: "Bài 13.6 — Đề thi HSG: chiến lược đệ quy (Java)",
      objectives: ["Nhận dạng theo đề","Template quay lui","Kiểm trước khi nộp"],
      content: `
<h1>Đề thi HSG — chiến lược đệ quy (Java)</h1>

<h2>1. Nhận dạng theo đề</h2>
<table>
<tr><th>Câu hỏi đề</th><th>Kỹ thuật</th></tr>
<tr><td>"Liệt kê/đếm số cách" n ≤ 12</td><td>quay lui + pruning</td></tr>
<tr><td>"Số cách lớn"</td><td>QHD / BigInteger</td></tr>
<tr><td>"Tối ưu"</td><td>greedy hoặc QHD</td></tr>
<tr><td>"Mọi phương án"</td><td>quay lui</td></tr>
</table>

<h2>2. Template quay lui</h2>
${codeAuto('java', `static int n;
static int[] kq = new int[25];
static long dem = 0;

static void thu(int i) {
    if (i == n) { dem++; return; }
    for (int opt = 1; opt <= n; opt++) {
        if (!hopLe(opt)) continue;      // PRUNING
        kq[i] = opt;                     // CHỌN
        danhDau(opt);
        thu(i + 1);                      // THỬ
        boDau(opt);                      // HOÀN TRẢ
    }
}`)}

<h2>3. Kiểm trước khi nộp</h2>
${codeAuto('java', `// 1. Base case đúng?
// 2. Hoàn trả đối xứng?
// 3. dem là long? Số cách tràn int rất nhanh!
// 4. Stack đủ? (-Xss nếu sâu)
// 5. Test n=1, n=2?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đệ quy. Chương 14: <strong>quy hoạch động cơ bản</strong> — "đệ quy có nhớ" thành vòng lặp.
</div>
`
    }
  }
});

// (stub) nội dung chương này nằm trong file "b" cùng chương

const CH14 = {
  '14.1': {
    cpp: {
      title: "Bài 14.1 — Từ đệ quy sang quy hoạch động",
      objectives: ["Ba đặc tính của bài QHD","Viết fib bottom-up","Công thức thiết kế trạng thái"],
      content: `
<h1>Từ đệ quy sang quy hoạch động</h1>

<h2>1. Bài QHD cần gì?</h2>
<ul>
<li><strong>Cấu trúc con tối ưu:</strong> đáp án lớn ghép từ đáp án bài nhỏ</li>
<li><strong>Trạng thái chồng lấn:</strong> bài nhỏ được hỏi nhiều lần (như fib)</li>
<li>QHD = <strong>đệ quy có nhớ viết thành vòng lặp</strong> — không đệ quy, không trùng lặp</li>
</ul>

<h2>2. fib bottom-up</h2>
${codeAuto('cpp', `// memoization (top-down):
//   fib(n) = fib(n-1) + fib(n-2) — đệ quy từ trên xuống
// QHD (bottom-up): tính từ đáy lên
long long f[105];
f[0] = 0; f[1] = 1;
for (int i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];
cout << f[n];`)}

<h2>3. Ba bước thiết kế QHD</h2>
${codeAuto('cpp', `// 1. TRẠNG THÁI: f[i] nghĩa là gì? (được định nghĩa rõ)
// 2. CÔNG THỨC: f[i] tính từ f nào?
//    f[i] = f[i-1] + f[i-2]
// 3. TRẠNG THÁI ĐÁY: f[0], f[1] bằng mấy?`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mọi bài QHD đều trả lời 3 câu hỏi: <strong>trạng thái là gì? chuyển từ đâu? đáy là gì?</strong> Nếu trả lời được, code chỉ là 1 vòng lặp. Nếu chưa, quay lại định nghĩa trạng thái.
</div>
`
    },
    python: {
      title: "Bài 14.1 — Từ đệ quy sang QHD (Python)",
      objectives: ["Ba đặc tính QHD","fib bottom-up bằng list","Ba bước thiết kế"],
      content: `
<h1>Từ đệ quy sang QHD (Python)</h1>

<h2>1. fib bottom-up</h2>
${codeAuto('python', `# top-down (đệ quy + lru_cache) vs bottom-up (vòng lặp):
f = [0] * (n + 1)
if n >= 1: f[1] = 1
for i in range(2, n + 1):
    f[i] = f[i - 1] + f[i - 2]
print(f[n])`)}

<h2>2. Ba bước thiết kế QHD</h2>
${codeAuto('python', `# 1. TRẠNG THÁI: f[i] = fib thứ i? Số cách đi bậc i? ...
# 2. CÔNG THỨC: f[i] = f[i-1] + f[i-2]
# 3. ĐÁY: f[0] = 0, f[1] = 1`)}

<h2>3. Tiết kiệm bộ nhớ — chỉ cần 2 giá trị cuối</h2>
${codeAuto('python', `trc, sau = 0, 1
for _ in range(n):
    trc, sau = sau, trc + sau     # swap một dòng
print(trc)` )}

<div class="callout good">
<b>Ghi nhớ</b>
Python không có mảng khai báo sẵn — QHD dùng list <code>[0]*(n+1)</code> hoặc hai biến. Ba câu hỏi trạng thái/công thức/đáy là tất cả QHD.
</div>
`
    },
    java: {
      title: "Bài 14.1 — Từ đệ quy sang QHD (Java)",
      objectives: ["Ba đặc tính QHD","fib bottom-up","Ba bước thiết kế"],
      content: `
<h1>Từ đệ quy sang QHD (Java)</h1>

<h2>1. fib bottom-up</h2>
${codeAuto('java', `long[] f = new long[n + 1];
f[0] = 0;
if (n >= 1) f[1] = 1;
for (int i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];
System.out.println(f[n]);`)}

<h2>2. Ba bước thiết kế</h2>
${codeAuto('java', `// 1. TRẠNG THÁI: f[i] nghĩa là gì?
// 2. CÔNG THỨC: f[i] = f[i-1] + f[i-2]
// 3. ĐÁY: f[0], f[1]`)}

<div class="callout bad">
<b>long bắt buộc cho QHD đếm cách</b>
Số cách/phương án lớn rất nhanh — mảng f phải là <code>long[]</code> ngay từ khai báo. fib(92) đã vượt long! Đề có modulo thì mod ngay trong công thức.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
QHD Java tránh StackOverflow của đệ quy sâu — ưu tiên bottom-up. Ba câu hỏi: trạng thái, công thức, đáy.
</div>
`
    }
  },
  '14.2': {
    cpp: {
      title: "Bài 14.2 — Bài bậc thang: số cách đi",
      objectives: ["Trạng thái số cách lên bậc i","Công thức cộng hai bước","Biến thể bước k"],
      content: `
<h1>Bài bậc thang — số cách đi</h1>

<h2>1. Đề &amp; trạng thái</h2>
<p>Cầu thang n bậc, mỗi bước đi 1 hoặc 2 bậc. <strong>Có bao nhiêu cách đi hết?</strong></p>
${codeAuto('cpp', `// TRẠNG THÁI: f[i] = số cách đứng ở bậc i
// CÔNG THỨC: đến bậc i từ i-1 (bước 1) hoặc i-2 (bước 2)
// f[i] = f[i-1] + f[i-2]
long long f[105];
f[0] = 1; f[1] = 1;
for (int i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];
cout << f[n];`)}

<h2>2. Vì sao cộng hai nhánh?</h2>
<p>Bất kỳ cách đi tới bậc i đều kết thúc bằng bước 1 (từ i-1) hoặc bước 2 (từ i-2) — hai nhóm KHÔNG trùng nhau và phủ hết → cộng. Đây là tư duy "đếm bằng cách chia nhóm rời rạc".</p>

<h2>3. Biến thể: bước 1, 2 hoặc 3</h2>
${codeAuto('cpp', `f[i] = f[i - 1] + f[i - 2] + f[i - 3];
// Biến thể tổng quát: các bước trong tập {1, 2, 4, 5}... — cộng theo tập`)}

<div class="callout bad">
<b>Bẫy: f[0] = 1 hay 0?</b>
Có <strong>1 cách</strong> đứng nguyên ở bậc 0 (không đi) → f[0] = 1. Gán 0 là cả bài lệch một nhịp. Kỹ thuật: luôn tự đặt nghĩa cho đáy rồi kiểm n nhỏ.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Bài bậc thang = "hello world" của QHD. Số cách lớn dùng long long, đề có "chia dư P" thì <code>% P</code> trong công thức.
</div>
`
    },
    python: {
      title: "Bài 14.2 — Bài bậc thang (Python)",
      objectives: ["Trạng thái & công thức","f[0] phải là 1","Biến thể bước k"],
      content: `
<h1>Bài bậc thang (Python)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
${codeAuto('python', `# f[i] = số cách đứng ở bậc i
f = [0] * (n + 1)
f[0] = 1                      # 1 cách "đứng nguyên"
if n >= 1: f[1] = 1
for i in range(2, n + 1):
    f[i] = f[i - 1] + f[i - 2]
print(f[n])`)}

<h2>2. Vì sao f[0] = 1?</h2>
<p>Mọi cách tới bậc i kết thúc bằng bước 1 (từ i-1) hoặc bước 2 (từ i-2) — hai nhóm rời rạc phủ hết → cộng. Bậc 0 có đúng 1 cách: đứng nguyên.</p>

<h2>3. Biến thể</h2>
${codeAuto('python', `# Bước 1, 2 hoặc 3:
for i in range(3, n + 1):
    f[i] = f[i - 1] + f[i - 2] + f[i - 3]`)}

<div class="callout good">
<b>Ghi nhớ</b>
Số cách lớn — Python int vô hạn, không tràn (lợi thế!). Đề "chia dư P": <code>f[i] % P</code> trong công thức vẫn cần để số không phình to chậm tính.
</div>
`
    },
    java: {
      title: "Bài 14.2 — Bài bậc thang (Java)",
      objectives: ["Trạng thái & công thức","f[0] = 1","long cho số cách"],
      content: `
<h1>Bài bậc thang (Java)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
${codeAuto('java', `long[] f = new long[n + 1];
f[0] = 1;                                  // 1 cách đứng nguyên
if (n >= 1) f[1] = 1;
for (int i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];
System.out.println(f[n]);`)}

<h2>2. Vì sao f[0] = 1?</h2>
<p>Mọi cách tới bậc i kết thúc bằng bước 1 hoặc bước 2 — hai nhóm rời rạc phủ hết → cộng. Bậc 0 có 1 cách: đứng nguyên.</p>

<h2>3. Biến thể</h2>
${codeAuto('java', `// Bước 1, 2, 3:
f[i] = f[i - 1] + f[i - 2] + f[i - 3];
// Đề "in kết quả mod 1e9+7":
f[i] = (f[i - 1] + f[i - 2]) % 1_000_000_007L;`)}

<div class="callout bad">
<b>long + modulo</b>
f[i-1] + f[i-2] hai số ~1e9+7 là ~2e9+14 — vượt int! long[] và <code>% 1_000_000_007L</code> phải có ngay từ đầu. Tràn int trong QHD là lỗi phổ biến nhất Java.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Bài bậc thang = "hello world" QHD. long[] + modulo là chuẩn đề Java HSG.
</div>
`
    }
  },
  '14.3': {
    cpp: {
      title: "Bài 14.3 — Dãy con tăng dài nhất (LIS)",
      objectives: ["Trạng thái LIS kết thúc tại i","QHD O(n²)","Biến thể: tăng dài nhất liên tiếp"],
      content: `
<h1>Dãy con tăng dài nhất (LIS)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
<p>LIS = chọn phần tử <strong>giữ thứ tự</strong> tạo dãy tăng dài nhất. Đề: dãy không cần liền kề.</p>
${codeAuto('cpp', `// TRẠNG THÁI: f[i] = độ dài LIS KẾT THÚC tại a[i]
// CÔNG THỨC: f[i] = max(f[j] + 1) với mọi j < i và a[j] < a[i]
int f[1005], best = 0;
for (int i = 0; i < n; i++) {
    f[i] = 1;                          // tự nó: dãy 1 phần tử
    for (int j = 0; j < i; j++)
        if (a[j] < a[i]) f[i] = max(f[i], f[j] + 1);
    best = max(best, f[i]);
}
cout << best;`)}

<h2>2. Độ phức tạp &amp; giới hạn</h2>
<p>O(n²) chấp nhận n ≤ 5000. n = 10⁵ cần binary search trên "mảng tail" — kỹ thuật chương 15 (O(n log n)).</p>

<h2>3. In một phương án LIS</h2>
${codeAuto('cpp', `// Lưu truy vết: pre[i] = j (phần tử đứng trước)
if (a[j] < a[i] && f[j] + 1 > f[i]) {
    f[i] = f[j] + 1;
    pre[i] = j;
}
// In: từ vị trí có f lớn nhất, lần theo pre ngược rồi đảo`)}

<div class="callout good">
<b>Ghi nhớ</b>
Mẫu LIS là "QHD trên chỉ số": trạng thái <strong>kết thúc tại i</strong> — vì kết thúc là thứ để nối. Học thuộc khung vòng lặp i-j này — tái sử dụng cho nhiều bài QHD dãy.
</div>
`
    },
    python: {
      title: "Bài 14.3 — Dãy con tăng dài nhất (LIS, Python)",
      objectives: ["Trạng thái kết thúc tại i","QHD O(n²)","In phương án"],
      content: `
<h1>Dãy con tăng dài nhất (Python)</h1>

<h2>1. QHD O(n²)</h2>
${codeAuto('python', `f = [1] * n                    # f[i] = LIS kết thúc tại a[i]
best = 1
for i in range(n):
    for j in range(i):
        if a[j] < a[i]:
            f[i] = max(f[i], f[j] + 1)
    best = max(best, f[i])
print(best)`)}

<h2>2. O(n log n) — bisect</h2>
${codeAuto('python', `import bisect
tail = []                      # tail[k] = giá trị nhỏ nhất của LIS dài k+1
for x in a:
    i = bisect.bisect_left(tail, x)
    if i == len(tail):
        tail.append(x)
    else:
        tail[i] = x
print(len(tail))               # độ dài LIS — n=10^5 vẫn nhanh`)}

<h2>3. In phương án</h2>
${codeAuto('python', `pre = [-1] * n
# trong vòng j: if a[j] < a[i] and f[j] + 1 > f[i]: f[i] = f[j]+1; pre[i] = j
# lần theo pre từ vị trí max, đảo ngược`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python cho cả hai phiên bản: O(n²) n ≤ 3000, bisect O(n log n) n = 10⁵ — bisect phiên bản ngắn bất ngờ, thuộc lòng.
</div>
`
    },
    java: {
      title: "Bài 14.3 — Dãy con tăng dài nhất (LIS, Java)",
      objectives: ["QHD O(n²)","Biến thể liên tiếp","In phương án"],
      content: `
<h1>Dãy con tăng dài nhất (Java)</h1>

<h2>1. QHD O(n²)</h2>
${codeAuto('java', `int[] f = new int[n];
int best = 0;
for (int i = 0; i < n; i++) {
    f[i] = 1;
    for (int j = 0; j < i; j++)
        if (a[j] < a[i]) f[i] = Math.max(f[i], f[j] + 1);
    best = Math.max(best, f[i]);
}
System.out.println(best);`)}

<h2>2. Biến thể liên tiếp</h2>
${codeAuto('java', `// "Dãy con TĂNG LIÊN TIẾP": chỉ so a[i-1] với a[i]
int best = 1, cur = 1;
for (int i = 1; i < n; i++) {
    cur = a[i] > a[i - 1] ? cur + 1 : 1;
    best = Math.max(best, cur);
}` )}

<h2>3. In phương án</h2>
${codeAuto('java', `int[] pre = new int[n];
Arrays.fill(pre, -1);
// trong vòng j lưu pre[i] = j; in ngược từ best`)}

<div class="callout good">
<b>Ghi nhớ</b>
O(n²) cho n ≤ 5000; n lớn hơn cần TreeSet/binary search (chương 15). Khung i-j của LIS tái sử dụng cho đa số QHD dãy.
</div>
`
    }
  },
  '14.4': {
    cpp: {
      title: "Bài 14.4 — Tổng đoạn lớn nhất (Kadane)",
      objectives: ["Trạng thái tổng kết thúc tại i","Công thức Kadane","Xử lý toàn số âm"],
      content: `
<h1>Tổng đoạn lớn nhất (Kadane)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
${codeAuto('cpp', `// f[i] = tổng đoạn lớn nhất KẾT THÚC tại a[i]
// Hoặc nối a[i] vào đoạn trước, hoặc tự bắt đầu mới:
// f[i] = max(a[i], f[i-1] + a[i])
long long f = a[0], best = a[0];
for (int i = 1; i < n; i++) {
    f = max((long long)a[i], f + a[i]);
    best = max(best, f);
}
cout << best;`)}

<h2>2. Quan sát tối ưu bộ nhớ</h2>
<p>f[i] chỉ phụ thuộc f[i-1] — chỉ cần <strong>một biến</strong> thay mảng n phần tử. "QHD 1 biến" — bộ nhớ O(1).</p>

<h2>3. Toàn số âm?</h2>
${codeAuto('cpp', `// best khởi tạo = a[0] (không phải 0!) — đáp án có thể âm
// VD: a = {-3, -1, -5} → best = -1 (đoạn 1 phần tử)`)}

<div class="callout bad">
<b>Bẫy: khởi tạo 0 với mảng âm</b>
Khởi tạo best = 0 nghĩa "có thể chọn đoạn rỗng" — đề thường yêu cầu đoạn khác rỗng → sai với toàn số âm. Khởi tạo a[0] hoặc -1e18.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Kadane = QHD nhẹ nhất và đẹp nhất — 5 dòng. Trạng thái "kết thúc tại i" (như LIS) + chọn "nối hoặc tách".
</div>
`
    },
    python: {
      title: "Bài 14.4 — Tổng đoạn lớn nhất (Kadane, Python)",
      objectives: ["Công thức Kadane","QHD 1 biến","Toàn số âm"],
      content: `
<h1>Tổng đoạn lớn nhất (Python)</h1>

<h2>1. QHD 1 biến</h2>
${codeAuto('python', `f = a[0]
best = a[0]
for x in a[1:]:
    f = max(x, f + x)
    best = max(best, f)
print(best)`)}

<h2>2. Vì sao 1 biến?</h2>
<p>f[i] chỉ cần f[i-1] — quên mảng, giữ biến. Python cũng vậy: 2 biến thay list.</p>

<h2>3. Toàn số âm</h2>
${codeAuto('python', `# Khởi tạo a[0] chứ không phải 0:
# a = [-3, -1, -5] → best = -1`)}

<div class="callout good">
<b>Ghi nhớ</b>
Kadane 5 dòng — bài QHD đẹp nhất. "Nối hoặc tách" + khởi tạo a[0].
</div>
`
    },
    java: {
      title: "Bài 14.4 — Tổng đoạn lớn nhất (Kadane, Java)",
      objectives: ["Công thức Kadane","QHD 1 biến","Toàn số âm"],
      content: `
<h1>Tổng đoạn lớn nhất (Java)</h1>

<h2>1. QHD 1 biến</h2>
${codeAuto('java', `long f = a[0], best = a[0];
for (int i = 1; i < n; i++) {
    f = Math.max(a[i], f + a[i]);
    best = Math.max(best, f);
}
System.out.println(best);`)}

<h2>2. Toàn số âm</h2>
${codeAuto('java', `// Khởi tạo a[0] — không phải 0!
// a = {-3, -1, -5} → best = -1`)}

<div class="callout bad">
<b>long cho tổng</b>
Tổng 10⁵ số int lớn tràn int — f và best phải long ngay khi khai báo.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Kadane 5 dòng — QHD 1 biến O(1) bộ nhớ. long + khởi tạo a[0] là hai điều kiện sống còn.
</div>
`
    }
  },
  '14.5': {
    cpp: {
      title: "Bài 14.5 — Balo (knapsack 0/1)",
      objectives: ["Trạng thái (i, w)","Công thức lấy/bỏ","Truy vết chọn món nào"],
      content: `
<h1>Balo 0/1 (knapsack)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
<p>n món (trọng lượng w[i], giá trị v[i]), balo sức chứa W. Chọn tổ hợp giá trị lớn nhất.</p>
${codeAuto('cpp', `// TRẠNG THÁI: f[i][w] = giá trị lớn nhất xét i món, sức chứa w
// CÔNG THỨC: bỏ món i hoặc lấy món i
// f[i][w] = max(f[i-1][w], f[i-1][w - w[i]] + v[i]) nếu w >= w[i]
int f[105][100005];
for (int i = 1; i <= n; i++)
    for (int w = 0; w <= W; w++) {
        f[i][w] = f[i - 1][w];
        if (w >= wt[i])
            f[i][w] = max(f[i][w], f[i - 1][w - wt[i]] + v[i]);
    }
cout << f[n][W];`)}

<h2>2. Bộ nhớ O(W) — duyệt ngược</h2>
${codeAuto('cpp', `// f 1 chiều: duyệt w TỪ LỚN về nhỏ để không dùng món i hai lần
vector<int> f(W + 1, 0);
for (int i = 1; i <= n; i++)
    for (int w = W; w >= wt[i]; w--)
        f[w] = max(f[w], f[w - wt[i]] + v[i]);`)}

<div class="callout bad">
<b>Bẫy hướng duyệt</b>
Duyệt <strong>tăng</strong> w với mảng 1 chiều = cho phép dùng món i nhiều lần (balo VÔ HẠN). Balo 0/1 phải duyệt <strong>giảm</strong>. Sai hướng là sai câu — bẫy kinh điển nhất bài balo.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Balo = "lấy hoặc bỏ" — gốc của loạt bài chọn/tối ưu. O(nW) bộ nhớ và thời gian; W ≤ 10⁵ là chuẩn đề HSG.
</div>
`
    },
    python: {
      title: "Bài 14.5 — Balo 0/1 (Python)",
      objectives: ["Bảng 2D & 1 chiều duyệt ngược","Truy vết","Balo vô hạn khác 0/1"],
      content: `
<h1>Balo 0/1 (Python)</h1>

<h2>1. Mảng 1 chiều — duyệt ngược</h2>
${codeAuto('python', `f = [0] * (W + 1)
for i in range(n):
    for w in range(W, wt[i] - 1, -1):    # GIẢM dần — 0/1!
        f[w] = max(f[w], f[w - wt[i]] + v[i])
print(f[W])`)}

<h2>2. Balo VÔ HẠN — duyệt TĂNG</h2>
${codeAuto('python', `# Mỗi món dùng vô số lần (đổi tiền, ghép số):
for i in range(n):
    for w in range(wt[i], W + 1):        # TĂNG dần — vô hạn
        f[w] = max(f[w], f[w - wt[i]] + v[i])`)}

<div class="callout bad">
<b>Hướng duyệt = loại bài</b>
Giảm: mỗi món 1 lần (0/1). Tăng: mỗi món vô số lần. Đảo nhầm là toàn bài sai — thuộc hướng như bảng cửu chương.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
O(nW) — Python chậm: n=100, W=10⁵ là 10⁷ phép ~ vài giây. Tối ưu: cắt vòng theo wt[i], dùng list comprehension? — không, giữ vòng thường để rõ ràng.
</div>
`
    },
    java: {
      title: "Bài 14.5 — Balo 0/1 (Java)",
      objectives: ["Bảng 2D & 1 chiều duyệt ngược","int[] f đủ","Hướng duyệt"],
      content: `
<h1>Balo 0/1 (Java)</h1>

<h2>1. Mảng 1 chiều — duyệt ngược</h2>
${codeAuto('java', `int[] f = new int[W + 1];
for (int i = 1; i <= n; i++)
    for (int w = W; w >= wt[i]; w--)      // GIẢM — 0/1
        f[w] = Math.max(f[w], f[w - wt[i]] + v[i]);
System.out.println(f[W]);`)}

<h2>2. Balo vô hạn — duyệt tăng</h2>
${codeAuto('java', `for (int i = 1; i <= n; i++)
    for (int w = wt[i]; w <= W; w++)      // TĂNG — vô hạn
        f[w] = Math.max(f[w], f[w - wt[i]] + v[i]);`)}

<div class="callout bad">
<b>Giảm = 0/1, tăng = vô hạn</b>
Đảo hướng là đổi nghĩa bài toán. Kèm giá trị ≤ 2×10⁹ → int[] f đủ; tổng giá trị lớn → long[].
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Balo 0/1 Java: int[] f + duyệt giảm — template thuộc lòng, tái dùng cho bài chọn/tối ưu mọi đề HSG.
</div>
`
    }
  },
  '14.6': {
    cpp: {
      title: "Bài 14.6 — Xâu con chung dài nhất (LCS)",
      objectives: ["Trạng thái (i, j) hai chỉ số","Công thức 4 trường hợp","Truy vết in xâu chung"],
      content: `
<h1>Xâu con chung dài nhất (LCS)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
${codeAuto('cpp', `// f[i][j] = độ dài LCS của s1[0..i-1] và s2[0..j-1]
// s1[i-1] == s2[j-1] ? f[i-1][j-1] + 1 : max(f[i-1][j], f[i][j-1])
int f[1005][1005];
for (int i = 1; i <= (int)s1.size(); i++)
    for (int j = 1; j <= (int)s2.size(); j++) {
        if (s1[i - 1] == s2[j - 1])
            f[i][j] = f[i - 1][j - 1] + 1;
        else
            f[i][j] = max(f[i - 1][j], f[i][j - 1]);
    }
cout << f[s1.size()][s2.size()];`)}

<h2>2. Truy vết — in xâu chung</h2>
${codeAuto('cpp', `// Đi ngược từ (n, m):
string r = "";
int i = s1.size(), j = s2.size();
while (i > 0 && j > 0) {
    if (s1[i-1] == s2[j-1]) { r += s1[i-1]; i--; j--; }
    else if (f[i-1][j] >= f[i][j-1]) i--;
    else j--;
}
reverse(r.begin(), r.end());`)}

<div class="callout good">
<b>Chúc mừng!</b>
LIS, Kadane, Balo, LCS — bốn "xương sống" của mọi đề QHD vòng 1-2. Trạng thái 1-2 chỉ số + bảng chuyển tiếp là tất cả. Chương 15 nâng lên: tối ưu bộ nhớ, edit distance, interval DP.
</div>
`
    },
    python: {
      title: "Bài 14.6 — Xâu con chung dài nhất (LCS, Python)",
      objectives: ["Trạng thái (i, j)","Công thức & truy vết","Kết hợp chương"],
      content: `
<h1>Xâu con chung dài nhất (Python)</h1>

<h2>1. QHD bảng 2D</h2>
${codeAuto('python', `n1, n2 = len(s1), len(s2)
f = [[0] * (n2 + 1) for _ in range(n1 + 1)]
for i in range(1, n1 + 1):
    for j in range(1, n2 + 1):
        if s1[i - 1] == s2[j - 1]:
            f[i][j] = f[i - 1][j - 1] + 1
        else:
            f[i][j] = max(f[i - 1][j], f[i][j - 1])
print(f[n1][n2])`)}

<h2>2. Truy vết</h2>
${codeAuto('python', `r = []
i, j = n1, n2
while i > 0 and j > 0:
    if s1[i - 1] == s2[j - 1]:
        r.append(s1[i - 1]); i -= 1; j -= 1
    elif f[i - 1][j] >= f[i][j - 1]:
        i -= 1
    else:
        j -= 1
print("".join(reversed(r)))`)}

<div class="callout good">
<b>Chúc mừng!</b>
LIS + Kadane + Balo + LCS — bốn xương sống QHD. Nhớ tạo bảng bằng list comprehension (bài 5.4) — [[0]*...] — không phải [[0]*n]*m!
</div>
`
    },
    java: {
      title: "Bài 14.6 — Xâu con chung dài nhất (LCS, Java)",
      objectives: ["Trạng thái (i, j)","Truy vết StringBuilder","Kết hợp chương"],
      content: `
<h1>Xâu con chung dài nhất (Java)</h1>

<h2>1. QHD bảng 2D</h2>
${codeAuto('java', `int[][] f = new int[n1 + 1][n2 + 1];
for (int i = 1; i <= n1; i++)
    for (int j = 1; j <= n2; j++)
        if (s1.charAt(i - 1) == s2.charAt(j - 1))
            f[i][j] = f[i - 1][j - 1] + 1;
        else
            f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);
System.out.println(f[n1][n2]);`)}

<h2>2. Truy vết</h2>
${codeAuto('java', `StringBuilder r = new StringBuilder();
int i = n1, j = n2;
while (i > 0 && j > 0) {
    if (s1.charAt(i-1) == s2.charAt(j-1)) { r.append(s1.charAt(i-1)); i--; j--; }
    else if (f[i-1][j] >= f[i][j-1]) i--;
    else j--;
}
System.out.println(r.reverse());`)}

<div class="callout good">
<b>Chúc mừng!</b>
LIS + Kadane + Balo + LCS — bốn xương sống QHD. charAt + bảng int[][] là chuẩn Java cho bài xâu-QHD.
</div>
`
    }
  }
};

// (stub) nội dung chương này nằm trong file "b" cùng chương

const CH15 = {
  '15.1': {
    cpp: {
      title: "Bài 15.1 — QHD bảng 2 chiều & tối ưu bộ nhớ",
      objectives: ["Nhận diện chỉ cần hàng trước","Tối ưu 2D thành 1D","Rolling array"],
      content: `
<h1>QHD bảng 2 chiều &amp; tối ưu bộ nhớ</h1>

<h2>1. Khi nào 2D chỉ cần 1D?</h2>
<p>Balo đã làm: <code>f[i][w]</code> chỉ phụ thuộc <code>f[i-1][...]</code> — hàng trước. <strong>Cắt hàng i đi, giữ 1 hàng</strong> (đã duyệt ngược trong bài 14.5). Kỹ thuật chung: <strong>rolling array</strong>:</p>
${codeAuto('cpp', `// f[2][...]: hàng 0 = "hiện tại", hàng 1 = "trước"
int f[2][MAXW];
int now = 0;
for (int i = 1; i <= n; i++) {
    now ^= 1;                       // đổi hàng
    for (int w = 0; w <= W; w++) {
        f[now][w] = f[now ^ 1][w];                       // không lấy món i
        if (w >= wt[i]) f[now][w] = max(f[now][w], f[now ^ 1][w - wt[i]] + v[i]);
    }
}`)}

<h2>2. Đếm bộ nhớ</h2>
<table>
<tr><th>Cách</th><th>Bộ nhớ</th><th>Thích hợp</th></tr>
<tr><td>Bảng 2D đầy đủ</td><td>O(nW)</td><td>n, W ≤ vài nghìn, cần truy vết</td></tr>
<tr><td>1 chiều</td><td>O(W)</td><td>chỉ cần kết quả</td></tr>
<tr><td>Rolling</td><td>O(2W)</td><td>chuyển phụ thuộc hàng trước, cần dò ngược</td></tr>
</table>

<h2>3. Khi nào KHÔNG tối ưu được?</h2>
${codeAuto('cpp', `// LCS: f[i][j] phụ thuộc f[i-1][j-1] — hàng trước VÀ góc trái
// Vẫn tối ưu được (giữ 1 hàng + biến prev), nhưng khi cần TRUY VẾT xâu chung
// phải giữ cả bảng: n, m ≤ 1000 → 1MB — chấp nhận được`)}

<div class="callout good">
<b>Ghi nhớ</b>
Tối ưu bộ nhớ là kỹ năng riêng có thể được hỏi (MLE). Nguyên tắc: nhìn <strong>công thức phụ thuộc chỉ số gì</strong> — chỉ phụ thuộc i-1 là cắt được.
</div>
`
    },
    python: {
      title: "Bài 15.1 — QHD & tối ưu bộ nhớ (Python)",
      objectives: ["1 chiều cho balo","Rolling 2 hàng","Khi nào giữ bảng"],
      content: `
<h1>QHD &amp; tối ưu bộ nhớ (Python)</h1>

<h2>1. Balo 1 chiều đã làm — nhắc lại nguyên tắc</h2>
${codeAuto('python', `f = [0] * (W + 1)
for i in range(n):
    for w in range(W, wt[i] - 1, -1):     # ngược = 0/1
        f[w] = max(f[w], f[w - wt[i]] + v[i])`)}

<h2>2. Rolling — hai hàng</h2>
${codeAuto('python', `# Khi công thức cần cả "hàng trước" nguyên vẹn (không duyệt ngược được):
prev = [0] * (W + 1)
for i in range(n):
    cur = prev[:]                      # bản sao hàng trước
    for w in range(W + 1):
        if w >= wt[i]:
            cur[w] = max(cur[w], prev[w - wt[i]] + v[i])
    prev = cur`)}

<h2>3. Khi nào giữ bảng?</h2>
${codeAuto('python', `# Cần truy vết (in phương án chọn) → giữ bảng 2D nếu bộ nhớ cho phép
# LCS n, m = 1000: bảng 1001×1001 int — Python list ~ vài trăm MB? CẨN THẬN!
# → Python nên tối ưu bằng mảng 1 chiều hoặc chỉ lưu row khi không truy vết`)}

<div class="callout good">
<b>Ghi nhớ</b>
Python tốn bộ nhớ gấp nhiều lần C++ — bài QHD 2D lớn phải cân nhắc tối ưu từ đầu, không để MLE mới tìm cách.
</div>
`
    },
    java: {
      title: "Bài 15.1 — QHD & tối ưu bộ nhớ (Java)",
      objectives: ["Rolling array","1 chiều duyệt ngược","Khi nào giữ bảng"],
      content: `
<h1>QHD &amp; tối ưu bộ nhớ (Java)</h1>

<h2>1. Rolling — hai hàng</h2>
${codeAuto('java', `int[][] f = new int[2][W + 1];
int now = 0;
for (int i = 1; i <= n; i++) {
    now ^= 1;
    for (int w = 0; w <= W; w++) {
        f[now][w] = f[now ^ 1][w];
        if (w >= wt[i]) f[now][w] = Math.max(f[now][w], f[now ^ 1][w - wt[i]] + v[i]);
    }
}`)}

<h2>2. Bộ nhớ Java</h2>
${codeAuto('java', `// int[1001][1001] = ~4MB — ổn
// long[1001][1001] = ~8MB
// long[5001][5001] = 100MB → MLE! Tối ưu 1 chiều khi n lớn` )}

<h2>3. Khi nào giữ bảng?</h2>
${codeAuto('java', `// Truy vết in phương án → giữ bảng (nếu vừa bộ nhớ)
// Chỉ kết quả → 1 chiều hoặc rolling`)}

<div class="callout good">
<b>Ghi nhớ</b>
Quy tắc bộ nhớ Java: tính byte = hàng × cột × 4 (int) hoặc 8 (long). Đề giới hạn 64-256MB — tính trước khi code.
</div>
`
    }
  },
  '15.2': {
    cpp: {
      title: "Bài 15.2 — Balo biến thể: vô hạn & có số lượng",
      objectives: ["Balo vô hạn — duyệt tăng","Balo giới hạn số lượng","Đếm số cách đạt đúng W"],
      content: `
<h1>Balo biến thể</h1>

<h2>1. Balo vô hạn — duyệt TĂNG</h2>
${codeAuto('cpp', `// Mỗi món dùng nhiều lần: đổi tiền ít tờ nhất
int f[100005];
fill(f, f + W + 1, 1e9); f[0] = 0;
for (int i = 1; i <= n; i++)
    for (int w = wt[i]; w <= W; w++)      // TĂNG — cho dùng lại
        f[w] = min(f[w], f[w - wt[i]] + 1);
cout << (f[W] >= 1e9 ? -1 : f[W]);`)}

<h2>2. Balo giới hạn số lượng (bounded)</h2>
${codeAuto('cpp', `// Món i chỉ dùng tối đa c[i] lần — nhị phân hóa số lượng
// c[i] = 7 → chia thành cụm 1, 2, 4 (tổng 7) như ba món riêng biệt
for (int k = 1; k <= c[i]; k *= 2) {
    int khuc = min(k, c[i] - k + 1);      // cụm cuối
    // đẩy cụm "khuc × wt[i]" như một món 0/1
}`)}

<h2>3. Đếm số cách đạt đúng W</h2>
${codeAuto('cpp', `// f[w] = số tổ hợp đạt tổng đúng w
long long f[100005] = {1};                 // f[0] = 1: một cách "không chọn gì"
for (int i = 1; i <= n; i++)
    for (int w = wt[i]; w <= W; w++)       // vô hạn; 0/1 thì duyệt giảm
        f[w] += f[w - wt[i]];
cout << f[W];`)}

<div class="callout good">
<b>Ghi nhớ</b>
Một công thức, <strong>hướng duyệt quyết nghĩa bài</strong>: giảm = 0/1, tăng = vô hạn. "Đếm số cách" thay max bằng +=, đáy f[0] = 1.
</div>
`
    },
    python: {
      title: "Bài 15.2 — Balo biến thể (Python)",
      objectives: ["Balo vô hạn — đổi tiền","Đếm số cách","Bài.coin change"],
      content: `
<h1>Balo biến thể (Python)</h1>

<h2>1. Đổi tiền ít tờ nhất — vô hạn</h2>
${codeAuto('python', `INF = 10**9
f = [0] + [INF] * W
for m in menh:
    for w in range(m, W + 1):            # TĂNG — vô hạn
        f[w] = min(f[w], f[w - m] + 1)
print(f[W] if f[W] < INF else -1`)}

<h2>2. Đếm số cách đạt W</h2>
${codeAuto('python', `f = [0] * (W + 1)
f[0] = 1                                  # "không chọn gì" — 1 cách
for m in menh:
    for w in range(m, W + 1):
        f[w] += f[w - m]
print(f[W])`)}

<h2>3. Đếm không trùng tổ hợp</h2>
${codeAuto('python', `# Đếm COMBINATION (tổ hợp) hay PERMUTATION (hoán vị)?
# Tổ hợp: vòng NGOÀI là món (như trên)
# Hoán vị: vòng NGOÀI là w, vòng trong là món:
for w in range(1, W + 1):
    for m in menh:
        if w >= m:
            f[w] += f[w - m]`)}

<div class="callout good">
<b>Ghi nhớ</b>
"Đổi tiền" hai bài khác nhau: ít tờ (min) và đếm cách (+=) — và bên đếm còn chia tổ hợp/hoán vị theo <strong>vị trí vòng lặp</strong>. Đọc đề khớp từng chữ.
</div>
`
    },
    java: {
      title: "Bài 15.2 — Balo biến thể (Java)",
      objectives: ["Đổi tiền vô hạn","Đếm số cách","Hướng vòng lặp quyết nghĩa"],
      content: `
<h1>Balo biến thể (Java)</h1>

<h2>1. Đổi tiền ít tờ</h2>
${codeAuto('java', `int[] f = new int[W + 1];
Arrays.fill(f, Integer.MAX_VALUE - 1);
f[0] = 0;
for (int m : menh)
    for (int w = m; w <= W; w++)          // TĂNG — vô hạn
        if (f[w - m] != Integer.MAX_VALUE - 1)
            f[w] = Math.min(f[w], f[w - m] + 1);`)}

<h2>2. Đếm số cách</h2>
${codeAuto('java', `long[] f = new long[W + 1];
f[0] = 1;
for (int m : menh)
    for (int w = m; w <= W; w++)
        f[w] += f[w - m];                 // mod nếu đề yêu cầu`)}

<h2>3. Tổ hợp vs hoán vị</h2>
${codeAuto('java', `// Tổ hợp: món ngoài / Hoán vị: w ngoài
// Thiết lập vòng lặp theo yêu cầu đề — bẫy kinh điển bài coin change`)}

<div class="callout good">
<b>Ghi nhớ</b>
Hướng vòng + thứ tự hai vòng quyết nghĩa bài. long cho đếm cách + modulo theo đề.
</div>
`
    }
  },
  '15.3': {
    cpp: {
      title: "Bài 15.3 — Khoảng cách chỉnh sửa (edit distance)",
      objectives: ["Ba thao tác: thêm/xóa/đổi","Trạng thái (i, j)","Truy vết các thao tác"],
      content: `
<h1>Khoảng cách chỉnh sửa (edit distance)</h1>

<h2>1. Trạng thái &amp; công thức</h2>
${codeAuto('cpp', `// f[i][j] = số thao tác biến s1[0..i-1] thành s2[0..j-1]
int f[2005][2005];
for (int i = 0; i <= n1; i++) f[i][0] = i;     // xóa hết
for (int j = 0; j <= n2; j++) f[0][j] = j;     // thêm hết

for (int i = 1; i <= n1; i++)
    for (int j = 1; j <= n2; j++) {
        if (s1[i-1] == s2[j-1]) f[i][j] = f[i-1][j-1];      // giữ nguyên
        else f[i][j] = 1 + min({ f[i-1][j-1],               // ĐỔI
                                 f[i-1][j],                 // XÓA
                                 f[i][j-1] });              // THÊM
    }
cout << f[n1][n2];`)}

<h2>2. Đáy của bài — ba hàng/cột biên</h2>
<p><code>f[i][0] = i</code> (biến i ký tự thành rỗng = xóa hết) và <code>f[0][j] = j</code>. Hai hàng biên là "đáy" phải đặt đúng trước khi chạy.</p>

<h2>3. Truy vết các thao tác</h2>
${codeAuto('cpp', `// Từ (n1, n2) đi ngược:
// ký tự bằng → đi chéo không tính
// khác → chọn min trong 3, ghi thao tác tương ứng (thêm/xóa/đổi)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Edit distance = LCS "nâng cấp": cùng trạng thái (i,j), khác công thức. Đề HSG hay biến thể chi phí khác nhau cho thêm/xóa/đổi — chỉ đổi các hệ số trong min.
</div>
`
    },
    python: {
      title: "Bài 15.3 — Edit distance (Python)",
      objectives: ["Ba thao tác","Đáy biên","Truy vết"],
      content: `
<h1>Edit distance (Python)</h1>

<h2>1. QHD bảng</h2>
${codeAuto('python', `f = [[0] * (n2 + 1) for _ in range(n1 + 1)]
for i in range(n1 + 1):
    f[i][0] = i
for j in range(n2 + 1):
    f[0][j] = j

for i in range(1, n1 + 1):
    for j in range(1, n2 + 1):
        if s1[i - 1] == s2[j - 1]:
            f[i][j] = f[i - 1][j - 1]
        else:
            f[i][j] = 1 + min(f[i - 1][j - 1], f[i - 1][j], f[i][j - 1])
print(f[n1][n2])`)}

<h2>2. Đáy biên</h2>
${codeAuto('python', `# f[i][0] = i (xóa hết), f[0][j] = j (thêm hết) — đặt trước vòng` )}

<h2>3. Kết hợp diff thực tế</h2>
${codeAuto('python', `# Kết quả dùng trong so sánh tệp, kiểm tra chính tả — ứng dụng rộng rãi nhất QHD xâu`)}

<div class="callout good">
<b>Ghi nhớ</b>
min 3 nhánh + đáy biên — Python dùng min(a, b, c) một dòng. n1, n2 ≤ 2000: bảng 4M phần tử — Python chậm, cân nhắc chỉ 1 hàng khi không cần truy vết.
</div>
`
    },
    java: {
      title: "Bài 15.3 — Edit distance (Java)",
      objectives: ["Ba thao tác","Đáy biên","Truy vết"],
      content: `
<h1>Edit distance (Java)</h1>

<h2>1. QHD bảng</h2>
${codeAuto('java', `int[][] f = new int[n1 + 1][n2 + 1];
for (int i = 0; i <= n1; i++) f[i][0] = i;
for (int j = 0; j <= n2; j++) f[0][j] = j;

for (int i = 1; i <= n1; i++)
    for (int j = 1; j <= n2; j++)
        if (s1.charAt(i-1) == s2.charAt(j-1))
            f[i][j] = f[i-1][j-1];
        else
            f[i][j] = 1 + Math.min(f[i-1][j-1], Math.min(f[i-1][j], f[i][j-1]));
System.out.println(f[n1][n2]);`)}

<h2>2. Bộ nhớ</h2>
${codeAuto('java', `// int[2001][2001] = ~16MB — ổn với 256MB
// n lớn hơn: chỉ 2 hàng (rolling)` )}

<div class="callout good">
<b>Ghi nhớ</b>
Ba nhánh min + đáy biên. Math.min lồng 3 tham số — cẩn thận ngoặc. charAt trong vòng lặp là chuẩn.
</div>
`
    }
  },
  '15.4': {
    cpp: {
      title: "Bài 15.4 — Interval DP: đoạn lớn ghép từ đoạn nhỏ",
      objectives: ["Trạng thái đoạn (l, r)","Duyệt theo độ dài đoạn","Bài chuỗi số + dấu ngoặc kinh điển"],
      content: `
<h1>Interval DP</h1>

<h2>1. Mô hình</h2>
<p>Trạng thái là <strong>đoạn [l, r]</strong> — giải đoạn lớn bằng cách chia tại điểm k:</p>
${codeAuto('cpp', `// f[l][r] = giá trị tối ưu của đoạn a[l..r]
// f[l][r] = tối ưu ghép f[l][k] và f[k+1][r] (k từ l..r-1)
for (int len = 2; len <= n; len++)           // theo ĐỘ DÀNG đoạn
    for (int l = 0; l + len - 1 < n; l++) {
        int r = l + len - 1;
        f[l][r] = -1e18;
        for (int k = l; k < r; k++)
            f[l][r] = max(f[l][r], f[l][k] + f[k + 1][r] + chiPhi(l, r));
    }`)}

<h2>2. Vì sao duyệt theo độ dài?</h2>
<p>f[l][r] cần các đoạn <strong>ngắn hơn</strong> đã tính xong. Duyệt theo chỉ số trái thông thường không đảm bảo điều đó — theo độ dài là thứ tự đúng duy nhất.</p>

<h2>3. Bài kinh điển: chuỗi số + phép cộng</h2>
${codeAuto('cpp', `// Đặt ngoặc trong biểu thức để giá trị lớn nhất
// f[l][r] = max( f[l][k] + f[k+1][r] ) — chia tại dấu +
// Ma trận nhân liên tiếp (matrix chain) cũng mô hình này`)}

<div class="callout good">
<b>Ghi nhớ</b>
Interval DP O(n³): n ≤ 500 là chuẩn. Ba thành phần: trạng thái đoạn, điểm chia k, chi phí ghép. Duyệt theo độ dài — dấu hiệu nhận diện riêng của nhóm bài này.
</div>
`
    },
    python: {
      title: "Bài 15.4 — Interval DP (Python)",
      objectives: ["Trạng thái đoạn (l, r)","Duyệt theo độ dài","Bài kinh điển"],
      content: `
<h1>Interval DP (Python)</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('python', `f = [[0] * n for _ in range(n)]
for ln in range(2, n + 1):                    # độ dài đoạn
    for l in range(0, n - ln + 1):
        r = l + ln - 1
        f[l][r] = max(f[l][k] + f[k + 1][r] + chi_phi(l, r)
                      for k in range(l, r))`)}

<h2>2. Vì sao duyệt theo độ dài?</h2>
${codeAuto('python', `# f[l][r] cần đoạn NGẮN HƠN sẵn — độ dài là thứ tự duy nhất đúng`)}

<h2>3. Giới hạn</h2>
${codeAuto('python', `# O(n³): n ≤ 400-500 với Python (chậm hơn C++ ~50 lần)
# n lớn hơn: tìm công thức tối ưu O(n²) nếu có`)}

<div class="callout good">
<b>Ghi nhớ</b>
Generator <code>max(... for k in range(l, r))</code> viết công thức interval gọn một dòng. O(n³) là trần của Python — tính trước số phép.
</div>
`
    },
    java: {
      title: "Bài 15.4 — Interval DP (Java)",
      objectives: ["Trạng thái đoạn","Duyệt theo độ dài","Bài kinh điển"],
      content: `
<h1>Interval DP (Java)</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('java', `long[][] f = new long[n][n];
for (int ln = 2; ln <= n; ln++)
    for (int l = 0; l + ln - 1 < n; l++) {
        int r = l + ln - 1;
        f[l][r] = Long.MIN_VALUE;
        for (int k = l; k < r; k++)
            f[l][r] = Math.max(f[l][r], f[l][k] + f[k + 1][r] + chiPhi(l, r));
    }`)}

<h2>2. Vì sao duyệt theo độ dài?</h2>
${codeAuto('java', `// f[l][r] cần đoạn ngắn hơn — độ dài là thứ tự tính đúng` )}

<div class="callout good">
<b>Ghi nhớ</b>
O(n³) — n ≤ 800 với Java. long cho chi phí ghép (tổng đoạn lớn dễ tràn int).
</div>
`
    }
  },
  '15.5': {
    cpp: {
      title: "Bài 15.5 — Floyd-Warshall: ngắn nhất mọi cặp đỉnh",
      objectives: ["Floyd O(n³) ba vòng","d[k][i][j] qua đỉnh trung gian","Nhận diện khi dùng Floyd vs Dijkstra"],
      content: `
<h1>Floyd-Warshall</h1>

<h2>1. Ba vòng lặp</h2>
${codeAuto('cpp', `// d[i][j] = khoảng cách ngắn nhất i → j
// MỌI CẶP — n ≤ 500 là hợp lý
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j++)
        d[i][j] = (i == j ? 0 : c[i][j]);        // khởi tạo

for (int k = 1; k <= n; k++)                      // ĐỈNH TRUNG GIAN NGOÀI CÙNG
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            if (d[i][k] + d[k][j] < d[i][j])
                d[i][j] = d[i][k] + d[k][j];`)}

<h2>2. Vì sao k ngoài cùng?</h2>
<p>Sau vòng k, d[i][j] là đường ngắn nhất chỉ đi qua đỉnh 1..k làm trung gian. Duyệt k <strong>trong cùng</strong> là sai logic — bẫy viết nhầm thứ tự.</p>

<h2>3. Chọn thuật toán đường đi</h2>
<table>
<tr><th>Nhu cầu</th><th>Thuật toán</th><th>Độ phức tạp</th></tr>
<tr><td>Mọi cặp, n ≤ 500</td><td>Floyd</td><td>O(n³)</td></tr>
<tr><td>1 nguồn, cạnh dương</td><td>Dijkstra</td><td>O((n+m)log n)</td></tr>
<tr><td>1 nguồn, có cạnh âm</td><td>Bellman-Ford</td><td>O(n·m)</td></tr>
</table>

<div class="callout good">
<b>Ghi nhớ</b>
Floyd là "QHD trên đồ thị" — trạng thái d[k][i][j]. Kiểm tra dư âm (âm chu trình): <code>d[i][i] &lt; 0</code> sau khi chạy.
</div>
`
    },
    python: {
      title: "Bài 15.5 — Floyd-Warshall (Python)",
      objectives: ["Ba vòng lặp","Vì sao k ngoài cùng","Chọn thuật toán"],
      content: `
<h1>Floyd-Warshall (Python)</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('python', `INF = 10**18
d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
for u, v, w in canh:
    d[u][v] = min(d[u][v], w)
    d[v][u] = min(d[v][u], w)          # vô hướng

for k in range(n):                     # TRUNG GIAN NGOÀI CÙNG
    for i in range(n):
        for j in range(n):
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]`)}

<h2>2. Giới hạn Python</h2>
${codeAuto('python', `# O(n³): n ≤ 250-300 với Python (~2×10⁷ phép mỗi giây vòng lặp thuần)
# n lớn hơn → Dijkstra từng nguồn hoặc numpy (nếu cho phép)`)}

<h2>3. Chọn thuật toán</h2>
${codeAuto('python', `# Mọi cặp, n nhỏ → Floyd
# 1 nguồn, cạnh dương → Dijkstra + heapq (bài 16.4)`)}

<div class="callout good">
<b>Ghi nhớ</b>
k ngoài cùng — thuộc như bảng cửu chương. Python O(n³) giới hạn siết: đọc n trước khi quyết định.
</div>
`
    },
    java: {
      title: "Bài 15.5 — Floyd-Warshall (Java)",
      objectives: ["Ba vòng lặp","Vì sao k ngoài cùng","Chọn thuật toán"],
      content: `
<h1>Floyd-Warshall (Java)</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('java', `long[][] d = new long[n][n];
for (long[] r : d) Arrays.fill(r, INF);
for (int i = 0; i < n; i++) d[i][i] = 0;

for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (d[i][k] + d[k][j] < d[i][j])
                d[i][j] = d[i][k] + d[k][j];`)}

<h2>2. Bộ nhớ</h2>
${codeAuto('java', `// long[500][500] = 2MB — ổn
// INF tràn: INF + INF phải không âm không xác định — dùng 1e18 và kiểm trước cộng` )}

<h2>3. Chọn thuật toán</h2>
${codeAuto('java', `// Mọi cặp n ≤ 500 → Floyd
// 1 nguồn → Dijkstra + PriorityQueue (16.4)` )}

<div class="callout good">
<b>Ghi nhớ</b>
k ngoài cùng + long + Arrays.fill từng hàng (bẫy mảng 2D đã học 13.2). O(n³) n ≤ 500 Java chạy được.
</div>
`
    }
  },
  '15.6': {
    cpp: {
      title: "Bài 15.6 — Chiến lược làm bài QHD trong thi",
      objectives: ["Quy trình 4 bước thiết kế","Nhận dạng nhóm QHD","Checklist trước khi nộp"],
      content: `
<h1>Chiến lược làm bài QHD trong thi</h1>

<h2>1. Quy trình 4 bước</h2>
${codeAuto('cpp', `// 1. ĐỊNH NGHĨA trạng thái — "f[...] là gì?" (chính xác từng chữ)
// 2. TÌM CÔNG THỨC — bài lớn ghép từ bài nhỏ thế nào?
// 3. ĐÁY — trạng thái nào có sẵn không cần tính?
// 4. THỨ TỰ TÍNH — vòng lặp nào ngoài, nào trong?`)}

<h2>2. Nhóm QHD đã học</h2>
<table>
<tr><th>Nhóm</th><th>Trạng thái</th><th>Bài</th></tr>
<tr><td>Dãy</td><td>kết thúc tại i</td><td>LIS, Kadane, bậc thang</td></tr>
<tr><td>Túi/chọn</td><td>(món, dung lượng)</td><td>balo mọi biến thể</td></tr>
<tr><td>Hai xâu</td><td>(i, j)</td><td>LCS, edit distance</td></tr>
<tr><td>Đoạn</td><td>(l, r)</td><td>interval DP</td></tr>
<tr><td>Đồ thị</td><td>(số đỉnh trung gian)</td><td>Floyd</td></tr>
</table>

<h2>3. Checklist trước khi nộp</h2>
${codeAuto('cpp', `// 1. long long cho đếm/tổng? modulo đúng chỗ?
// 2. Hướng duyệt đúng loại bài? (0/1 giảm, vô hạn tăng)
// 3. Đáy đặt đủ? (biên 0, hàng/cột đầu)
// 4. Độ phức tạp: n×m trong hạn chấm chưa?
// 5. Test ví dụ nhỏ trong đề — khớp từng số?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Hai chương QHD xong — "vũ khí" mạnh nhất vòng 2 HSG. Chương 16: <strong>đồ thị</strong> — DFS, BFS, Dijkstra, Kruskal.
</div>
`
    },
    python: {
      title: "Bài 15.6 — Chiến lược làm bài QHD (Python)",
      objectives: ["Quy trình 4 bước","Nhóm QHD","Checklist & giới hạn Python"],
      content: `
<h1>Chiến lược làm bài QHD (Python)</h1>

<h2>1. Quy trình 4 bước</h2>
${codeAuto('python', `# 1. ĐỊNH NGHĨA trạng thái
# 2. CÔNG THỨC chuyển
# 3. ĐÁY
# 4. THỨ TỰ TÍNH (vòng lặp)`)}

<h2>2. Nhóm QHD</h2>
${codeAuto('python', `# Dãy: LIS, Kadane, bậc thang
# Túi: balo 0/1, vô hạn, đếm cách
# Hai xâu: LCS, edit distance
# Đoạn: interval DP
# Đồ thị: Floyd`)}

<h2>3. Checklist &amp; giới hạn</h2>
${codeAuto('python', `# 1. Modulo đúng chỗ? Đáy đủ?
# 2. Hướng duyệt đúng? (0/1 giảm, vô hạn tăng)
# 3. Python chậm: n×m ≤ ~10⁷ mới an toàn — tính trước!
# 4. lru_cache vs vòng lặp: trạng thái sâu → vòng lặp
# 5. Test ví dụ đề khớp từng số`)}

<div class="callout good">
<b>Chúc mừng!</b>
Hai chương QHD xong. Chương 16: <strong>đồ thị</strong> — DFS, BFS, Dijkstra, Kruskal.
</div>
`
    },
    java: {
      title: "Bài 15.6 — Chiến lược làm bài QHD (Java)",
      objectives: ["Quy trình 4 bước","Nhóm QHD","Checklist & bộ nhớ"],
      content: `
<h1>Chiến lược làm bài QHD (Java)</h1>

<h2>1. Quy trình 4 bước</h2>
${codeAuto('java', `// 1. TRẠNG THÁI  2. CÔNG THỨC  3. ĐÁY  4. THỨ TỰ TÍNH`)}

<h2>2. Nhóm QHD</h2>
${codeAuto('java', `// Dãy: LIS, Kadane, bậc thang | Túi: balo | Hai xâu: LCS, edit
// Đoạn: interval DP | Đồ thị: Floyd`)}

<h2>3. Checklist &amp; bộ nhớ</h2>
${codeAuto('java', `// 1. long + modulo — trước khi viết công thức
// 2. Hướng duyệt đúng?
// 3. Bộ nhớ: byte = hàng × cột × 4/8 — tính trước, MLE cũng chết như TLE
// 4. -Xss nếu chuyển sang memo đệ quy
// 5. Test ví dụ đề`)}

<div class="callout good">
<b>Chúc mừng!</b>
Hai chương QHD xong. Chương 16: <strong>đồ thị</strong> — DFS, BFS, Dijkstra, Kruskal.
</div>
`
    }
  }
};

// (stub) nội dung chương này nằm trong file "b" cùng chương

const CH16 = {
  '16.1': {
    cpp: {
      title: "Bài 16.1 — Biểu diễn đồ thị: ma trận kề & danh sách kề",
      objectives: ["Hai cách biểu diễn","vector<int> adj[] cho danh sách kề","Chọn biểu diễn theo bài"],
      content: `
<h1>Biểu diễn đồ thị</h1>

<h2>1. Ma trận kề — c[i][j] = cạnh i→j</h2>
${codeAuto('cpp', `int c[505][505];
// nhập: m cạnh
for (int k = 0; k < m; k++) {
    int u, v; cin >> u >> v;
    c[u][v] = c[v][u] = 1;      // vô hướng
}
// Tra "có cạnh i-j không?" O(1) — nhưng O(n²) bộ nhớ`)}

<h2>2. Danh sách kề — adj[u] = các đỉnh kề u</h2>
${codeAuto('cpp', `vector<int> adj[100005];
for (int k = 0; k < m; k++) {
    int u, v; cin >> u >> v;
    adj[u].push_back(v);
    adj[v].push_back(u);         // vô hướng — đẩy cả 2 chiều
}
// Duyệt các đỉnh kề u:
for (int v : adj[u]) ...`)}

<h2>3. Chọn theo bài</h2>
<table>
<tr><th>n, m</th><th>Biểu diễn</th></tr>
<tr><td>n ≤ 500, cần tra cạnh nhanh</td><td>ma trận kề</td></tr>
<tr><td>n ≤ 10⁵-10⁶</td><td>danh sách kề — bắt buộc (O(n²) là MLE)</td></tr>
</table>

<div class="callout bad">
<b>Bẫy: quên đẩy chiều ngược</b>
Đồ thị vô hướng phải <code>adj[u].push_back(v)</code> <strong>và</strong> <code>adj[v].push_back(u)</code>. Quên 1 chiều là DFS/BFS bỏ sót nửa đồ thị — kết quả sai nửa bài.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Danh sách kề là chuẩn cho bài thi — vector&lt;int&gt; adj[N] khai báo toàn cục. Có trọng số: vector&lt;pair&lt;int,int&gt;&gt; adj[N] (đỉnh, trọng số).
</div>
`
    },
    python: {
      title: "Bài 16.1 — Biểu diễn đồ thị trong Python",
      objectives: ["dict danh sách kề","list adj[N]","Chọn biểu diễn theo bài"],
      content: `
<h1>Biểu diễn đồ thị (Python)</h1>

<h2>1. Danh sách kề — list hoặc dict</h2>
${codeAuto('python', `# Cách 1: list chỉ số 1..n
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v)
    adj[v].append(u)           # vô hướng — cả 2 chiều!

# Cách 2: dict — đỉnh là chuỗi/lạ
adj = {}
adj["A"] = ["B", "C"]`)}

<h2>2. Ma trận kề — khi n nhỏ</h2>
${codeAuto('python', `c = [[0] * (n + 1) for _ in range(n + 1)]
c[u][v] = c[v][u] = 1          # [[0]*n]*n là BẪY — đã học bài 5.4!`)}

<h2>3. Chọn theo bài</h2>
${codeAuto('python', `# n ≤ 500 + cần tra cạnh O(1) → ma trận
# n lớn → danh sách kề (ma trận 10^6×10^6 không tạo nổi)` )}

<div class="callout good">
<b>Ghi nhớ</b>
Tạo adj bằng list comprehension — KHÔNG <code>[[]] * (n+1)</code> (mọi phần tử trỏ cùng list — bẫy lớn nhất của đồ thị Python!). Có trọng số: adj[u].append((v, w)).
</div>
`
    },
    java: {
      title: "Bài 16.1 — Biểu diễn đồ thị trong Java",
      objectives: ["ArrayList danh sách kề","int[][] ma trận kề","Chọn biểu diễn"],
      content: `
<h1>Biểu diễn đồ thị (Java)</h1>

<h2>1. Danh sách kề — mảng ArrayList</h2>
${codeAuto('java', `static ArrayList<Integer>[] adj = new ArrayList[100005];

// main: khởi tạo từng phần tử (mảng generic phải new riêng!)
for (int i = 0; i <= n; i++) adj[i] = new ArrayList<>();

for (int k = 0; k < m; k++) {
    int u = sc.nextInt(), v = sc.nextInt();
    adj[u].add(v);
    adj[v].add(u);              // vô hướng — cả 2 chiều
}`)}

<h2>2. Ma trận kề</h2>
${codeAuto('java', `int[][] c = new int[505][505];
c[u][v] = c[v][u] = 1;`)}

<h2>3. Chọn theo bài</h2>
${codeAuto('java', `// n lớn (10^5+) → danh sách kề bắt buộc
// n ≤ 500 + cần tra cạnh O(1) → ma trận` )}

<div class="callout bad">
<b>Bẫy: mảng generic chưa khởi tạo</b>
<code>new ArrayList[100005]</code> tạo mảng CON TRỎ chưa trỏ đâu — adj[u].add(...) khi chưa new là NullPointerException! Khởi tạo từng phần tử trong main là bắt buộc.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Mảng ArrayList[] phải new từng ô. Trọng số: ArrayList&lt;int[]&gt; hoặc record/Pair (đỉnh, trọng số).
</div>
`
    }
  },
  '16.2': {
    cpp: {
      title: "Bài 16.2 — DFS: đi sâu hết nhánh",
      objectives: ["DFS đệ quy + mảng thăm","Đếm thành phần liên thông","DFS trên danh sách kề"],
      content: `
<h1>DFS — đi sâu hết nhánh</h1>

<h2>1. DFS đệ quy</h2>
${codeAuto('cpp', `bool daTham[100005];
void dfs(int u) {
    daTham[u] = true;
    for (int v : adj[u])
        if (!daTham[v]) dfs(v);
}`)}

<h2>2. Đếm thành phần liên thông</h2>
${codeAuto('cpp', `int soThanhPhan = 0;
for (int i = 1; i <= n; i++)
    if (!daTham[i]) {
        soThanhPhan++;
        dfs(i);
    }
cout << soThanhPhan;`)}

<h2>3. DFS an toàn cho n lớn</h2>
${codeAuto('cpp', `// Đường đi dài n=10^5 → stack đệ quy ~ vài MB — thường OK
// Nhưng đề gắt: viết DFS bằng stack thủ công
stack<int> st;
st.push(1);
while (!st.empty()) {
    int u = st.top(); st.pop();
    if (daTham[u]) continue;
    daTham[u] = true;
    for (int v : adj[u]) if (!daTham[v]) st.push(v);
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
DFS ứng dụng: thành phần liên thông, chu trình, bài "lan truyền/lấp đầy". Đệ quy 3 dòng là chuẩn; stack thủ công khi sợ nổ stack.
</div>
`
    },
    python: {
      title: "Bài 16.2 — DFS trong Python (đệ quy & stack)",
      objectives: ["DFS đệ quy + recursionlimit","DFS bằng stack cho n lớn","Đếm thành phần liên thông"],
      content: `
<h1>DFS (Python)</h1>

<h2>1. Đệ quy — nhớ setrecursionlimit</h2>
${codeAuto('python', `import sys
sys.setrecursionlimit(200000)

da_tham = [False] * (n + 1)

def dfs(u):
    da_tham[u] = True
    for v in adj[u]:
        if not da_tham[v]:
            dfs(v)`)}

<h2>2. Đếm thành phần liên thông</h2>
${codeAuto('python', `so_tp = 0
for i in range(1, n + 1):
    if not da_tham[i]:
        so_tp += 1
        dfs(i)
print(so_tp)`)}

<h2>3. DFS bằng stack — an toàn RecursionError</h2>
${codeAuto('python', `def dfs_stack(start):
    st = [start]
    while st:
        u = st.pop()
        if da_tham[u]:
            continue
        da_tham[u] = True
        for v in adj[u]:
            if not da_tham[v]:
                st.append(v)` )}

<div class="callout good">
<b>Ghi nhớ</b>
Python đệ quy chết ở 1000 tầng mặc định — đồ thị 10⁵ đỉnh bắt buộc stack thủ công hoặc setrecursionlimit (rủi ro). DFS ứng dụng: liên thông, lan truyền, lấp đầy.
</div>
`
    },
    java: {
      title: "Bài 16.2 — DFS trong Java (đệ quy & stack)",
      objectives: ["DFS đệ quy static","DFS bằng ArrayDeque","Đếm thành phần liên thông"],
      content: `
<h1>DFS (Java)</h1>

<h2>1. DFS đệ quy</h2>
${codeAuto('java', `static boolean[] daTham = new boolean[100005];

static void dfs(int u) {
    daTham[u] = true;
    for (int v : adj[u])
        if (!daTham[v]) dfs(v);
}`)}

<h2>2. Đếm thành phần liên thông</h2>
${codeAuto('java', `int soTP = 0;
for (int i = 1; i <= n; i++)
    if (!daTham[i]) { soTP++; dfs(i); }
System.out.println(soTP);`)}

<h2>3. DFS bằng stack</h2>
${codeAuto('java', `ArrayDeque<Integer> st = new ArrayDeque<>();
st.push(start);
while (!st.isEmpty()) {
    int u = st.pop();
    if (daTham[u]) continue;
    daTham[u] = true;
    for (int v : adj[u])
        if (!daTham[v]) st.push(v);
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java stack ~10k tầng — đồ thị "xuyến" 10⁵ đỉnh nổ StackOverflow → dùng ArrayDeque thủ công (hoặc -Xss). Đề DFS chuẩn dùng đệ quy cho gọn.
</div>
`
    }
  },
  '16.3': {
    cpp: {
      title: "Bài 16.3 — BFS: lan rộng & đường đi ngắn nhất (không trọng số)",
      objectives: ["BFS bằng queue + d[] khoảng cách","In đường đi ngắn nhất","Ứng dụng ma trận & lan truyền"],
      content: `
<h1>BFS — lan rộng theo tầng</h1>

<h2>1. BFS chuẩn với khoảng cách</h2>
${codeAuto('cpp', `int d[100005];
queue<int> q;
memset(d, -1, sizeof(d));
d[start] = 0;
q.push(start);
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u])
        if (d[v] == -1) {          // chưa thăm
            d[v] = d[u] + 1;
            q.push(v);
        }
}
// d[i] = số bước ngắn nhất từ start tới i`)}

<h2>2. In đường đi ngắn nhất</h2>
${codeAuto('cpp', `int tr[100005];                 // tr[v] = đỉnh đi tới v
tr[v] = u khi thăm; // rồi từ đích lần ngược qua tr[] → in đảo lại`)}

<h2>3. BFS trên ma trận (lưới)</h2>
${codeAuto('cpp', `// Đi 4 hướng trên bản đồ ô vuông — đề "lan truyền/lấp đầy"
int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};
// queue<pair<int,int>> — đẩy (x, y), duyệt 4 hướng kề`)}

<div class="callout good">
<b>Ghi nhớ</b>
BFS = queue + mảng khoảng cách. Đường ngắn nhất <strong>không trọng số</strong> luôn là BFS (không phải DFS!). Ma trận lưới: 4 hướng + pair trong queue.
</div>
`
    },
    python: {
      title: "Bài 16.3 — BFS trong Python (deque)",
      objectives: ["BFS với d[]","In đường đi ngược","BFS ma trận 4 hướng"],
      content: `
<h1>BFS (Python)</h1>

<h2>1. BFS chuẩn</h2>
${codeAuto('python', `from collections import deque

d = [-1] * (n + 1)
d[start] = 0
q = deque([start])
while q:
    u = q.popleft()
    for v in adj[u]:
        if d[v] == -1:
            d[v] = d[u] + 1
            q.append(v)`)}

<h2>2. In đường đi</h2>
${codeAuto('python', `# tr[v] = đỉnh trước v khi thăm; từ đích ngược về start rồi đảo`)}

<h2>3. BFS ma trận 4 hướng</h2>
${codeAuto('python', `dx = [-1, 1, 0, 0]
dy = [0, 0, -1, 1]
q = deque([(x0, y0)])
d = {x0: {y0: 0}}   # hoặc mảng 2 chiều
while q:
    x, y = q.popleft()
    for k in range(4):
        nx, ny = x + dx[k], y + dy[k]
        # kiểm biên + chưa thăm → d + 1, append`)}

<div class="callout good">
<b>Ghi nhớ</b>
deque + d[] + "chưa thăm thì đẩy" — bộ ba BFS Python. Đường ngắn không trọng số = BFS. Ma trận: pair (x, y) trong deque.
</div>
`
    },
    java: {
      title: "Bài 16.3 — BFS trong Java (ArrayDeque)",
      objectives: ["BFS + d[]","Truy vết đường đi","BFS ma trận"],
      content: `
<h1>BFS (Java)</h1>

<h2>1. BFS chuẩn</h2>
${codeAuto('java', `int[] d = new int[n + 1];
Arrays.fill(d, -1);
d[start] = 0;
Queue<Integer> q = new ArrayDeque<>();
q.add(start);
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj[u])
        if (d[v] == -1) { d[v] = d[u] + 1; q.add(v); }
}`)}

<h2>2. Truy vết đường đi</h2>
${codeAuto('java', `int[] tr = new int[n + 1];
// tr[v] = u khi thăm; từ đích lần ngược, in StringBuilder đảo`)}

<h2>3. BFS ma trận</h2>
${codeAuto('java', `int[] dx = {-1, 1, 0, 0}, dy = {0, 0, -1, 1};
Queue<int[]> q = new ArrayDeque<>();
q.add(new int[]{x0, y0});
while (!q.isEmpty()) {
    int[] p = q.poll();
    for (int k = 0; k < 4; k++) {
        int nx = p[0] + dx[k], ny = p[1] + dy[k];
        // kiểm biên, chưa thăm → thêm
    }
}`)}

<div class="callout good">
<b>Ghi nhớ</b>
ArrayDeque add/poll + d[] — bộ ba BFS Java. int[] pair trong queue cho ma trận. Đường ngắn không trọng số = BFS luôn đúng.
</div>
`
    }
  },
  '16.4': {
    cpp: {
      title: "Bài 16.4 — Dijkstra: đường ngắn nhất có trọng số dương",
      objectives: ["Dijkstra + priority_queue","Cấu trúc (d, đỉnh)","Cạnh âm → không dùng Dijkstra"],
      content: `
<h1>Dijkstra — đường ngắn có trọng số</h1>

<h2>1. Mẫu chuẩn với priority_queue</h2>
${codeAuto('cpp', `// adj[u] chứa pair (v, w)
const long long INF = 1e18;
vector<long long> d(n + 1, INF);
priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
d[s] = 0;
pq.push({0, s});
while (!pq.empty()) {
    auto [du, u] = pq.top(); pq.pop();
    if (du > d[u]) continue;              // bản cũ — bỏ qua
    for (auto [v, w] : adj[u])
        if (d[u] + w < d[v]) {
            d[v] = d[u] + w;
            pq.push({d[v], v});
        }
}`)}

<h2>2. Bản cũ trong pq — bỏ qua</h2>
<p>Không có decrease-key, ta <strong>đẩy nhiều bản</strong> cùng đỉnh với d khác nhau; bản dư thừa bị lọc bằng <code>if (du &gt; d[u]) continue;</code> — mẫu chuẩn mọi code thi.</p>

<div class="callout bad">
<b>Cạnh âm: Dijkstra SAI</b>
Dijkstra dựa trên "đường chưa chắc chắn không bao giờ ngắn hơn" — cạnh âm phá vỡ. Cạnh âm → Bellman-Ford (thêm ở chương này nếu đề có) hoặc Floyd khi n nhỏ.
</div>

<h2>3. Độ phức tạp</h2>
${codeAuto('cpp', `// O((n + m) log n) — m ≤ vài triệu vẫn chạy tốt
// n ≤ 10^5, m ≤ 2×10^5: chuẩn đề Dijkstra HSG`)}

<div class="callout good">
<b>Ghi nhớ</b>
Dijkstra = BFS "nâng cấp" bằng priority_queue theo khoảng cách. greater&lt;&gt; để min-heap; khoảng cách long long khi trọng số lớn.
</div>
`
    },
    python: {
      title: "Bài 16.4 — Dijkstra trong Python (heapq)",
      objectives: ["heapq + visited/continue","Bản cũ bỏ qua","Giới hạn Python"],
      content: `
<h1>Dijkstra (Python)</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('python', `import heapq

INF = 10**18
d = [INF] * (n + 1)
d[s] = 0
pq = [(0, s)]
while pq:
    du, u = heapq.heappop(pq)
    if du > d[u]:                  # bản cũ — bỏ qua
        continue
    for v, w in adj[u]:
        nd = du + w
        if nd < d[v]:
            d[v] = nd
            heapq.heappush(pq, (nd, v))`)}

<h2>2. adj có trọng số</h2>
${codeAuto('python', `adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v, w = map(int, input().split())
    adj[u].append((v, w))
    adj[v].append((u, w))`)}

<h2>3. Giới hạn Python</h2>
${codeAuto('python', `# O((n + m) log n): n, m ≤ 10^5 — chạy ~1-2s, ổn
# m triệu: cân nhắc PyPy hoặc tối ưu input (sys.stdin)`)}

<div class="callout good">
<b>Ghi nhớ</b>
heapq là min-heap — đúng chất Dijkstra (đỉnh gần nhất ra trước). <code>if du > d[u]: continue</code> là dòng lọc bản cũ — thuộc mẫu này như bảng cửu chương.
</div>
`
    },
    java: {
      title: "Bài 16.4 — Dijkstra trong Java (PriorityQueue)",
      objectives: ["PriorityQueue long[]","Bản cũ bỏ qua","Cạnh âm cảnh báo"],
      content: `
<h1>Dijkstra (Java)</h1>

<h2>1. Mẫu chuẩn</h2>
${codeAuto('java', `static long[] d = new long[100005];

static void dijkstra(int s) {
    Arrays.fill(d, INF);
    d[s] = 0;
    PriorityQueue<long[]> pq = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
    pq.add(new long[]{0, s});
    while (!pq.isEmpty()) {
        long[] top = pq.poll();
        long du = top[0]; int u = (int) top[1];
        if (du > d[u]) continue;               // bản cũ
        for (int[] e : adj[u]) {               // e = {v, w}
            if (d[u] + e[1] < d[e[0]]) {
                d[e[0]] = d[u] + e[1];
                pq.add(new long[]{d[e[0]], e[0]});
            }
        }
    }
}`)}

<h2>2. adj có trọng số</h2>
${codeAuto('java', `static ArrayList<int[]>[] adj = new ArrayList[100005];
// khởi tạo từng phần tử + adj[u].add(new int[]{v, w});`)}

<h2>3. Cảnh báo</h2>
${codeAuto('java', `// Cạnh âm → Dijkstra sai → Bellman-Ford/Floyd
// d dùng long; INF = 1e18` )}

<div class="callout good">
<b>Ghi nhớ</b>
PriorityQueue&lt;long[]&gt; + <code>if (du > d[u]) continue;</code> — mẫu chuẩn Java. Mảng ArrayList[] khởi tạo từng phần tử (bẫy 16.1).
</div>
`
    }
  },
  '16.5': {
    cpp: {
      title: "Bài 16.5 — DSU (union-find) & Kruskal: cây khung nhỏ nhất",
      objectives: ["DSU find/union với path compression","Kruskal sort cạnh","Nhận diện bài DSU"],
      content: `
<h1>DSU &amp; Kruskal</h1>

<h2>1. DSU — union-find</h2>
${codeAuto('cpp', `int cha[N];                     // cha[v] = đại diện nhóm
void khoiTao() { for (int i = 1; i <= n; i++) cha[i] = i; }
int find(int v) { return cha[v] == v ? v : cha[v] = find(cha[v]); }   // nén đường
bool unionSet(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;        // cùng nhóm → có CHU TRÌNH
    cha[b] = a;
    return true;
}`)}

<h2>2. Kruskal — cây khung nhỏ nhất</h2>
${codeAuto('cpp', `// Sort cạnh theo trọng số, thêm nếu 2 đầu chưa nối
sort(e.begin(), e.end(), [](auto& x, auto& y){ return x.w < y.w; });
long long tong = 0;
for (auto [u, v, w] : e)
    if (unionSet(u, v)) tong += w;   // thêm cạnh vào cây khung
cout << tong;`)}

<h2>3. Nhận diện bài DSU</h2>
${codeAuto('cpp', `// "Nhóm", "gộp hai tập", "cùng nhóm?", "chu trình?", "mạng xã hội"
// DSU trả lời "cùng nhóm không?" O(1) sau nén đường — O(α(n))`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>return cha[v] = find(cha[v])</code> (nén đường) là một dòng biến DSU từ O(n) thành gần O(1) — thuộc lòng. Kruskal = sort cạnh + DSU.
</div>
`
    },
    python: {
      title: "Bài 16.5 — DSU & Kruskal (Python)",
      objectives: ["find/union đệ quy + nén","Kruskal sort","Nhận diện"],
      content: `
<h1>DSU &amp; Kruskal (Python)</h1>

<h2>1. DSU</h2>
${codeAuto('python', `cha = list(range(n + 1))

def find(v):
    if cha[v] != v:
        cha[v] = find(cha[v])      # nén đường
    return cha[v]

def union(a, b):
    a, b = find(a), find(b)
    if a == b:
        return False               # cùng nhóm → chu trình
    cha[b] = a
    return True`)}

<h2>2. Kruskal</h2>
${codeAuto('python', `canh.sort(key=lambda e: e[2])      # theo trọng số
tong = 0
for u, v, w in canh:
    if union(u, v):
        tong += w
print(tong)`)}

<h2>3. Nhận diện</h2>
${codeAuto('python', `# "gộp nhóm", "cùng nhóm?", "có chu trình?" → DSU
# m cạnh lớn: DSU Python nhanh (mảng list + nén đường O(α))`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>cha[v] = find(cha[v])</code> một dòng nén đường. list(range(n+1)) tạo DSU — mảng Python nhanh hơn dict cho DSU lớn.
</div>
`
    },
    java: {
      title: "Bài 16.5 — DSU & Kruskal (Java)",
      objectives: ["find/union nén đường","Kruskal sort cạnh","Nhận diện"],
      content: `
<h1>DSU &amp; Kruskal (Java)</h1>

<h2>1. DSU</h2>
${codeAuto('java', `static int[] cha = new int[100005];

static int find(int v) {
    if (cha[v] != v) cha[v] = find(cha[v]);    // nén đường
    return cha[v];
}

static boolean union(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    cha[b] = a;
    return true;
}`)}

<h2>2. Kruskal</h2>
${codeAuto('java', `// e = int[]{u, v, w}
Arrays.sort(e, (x, y) -> Integer.compare(x[2], y[2]));
long tong = 0;
for (int[] c : e)
    if (union(c[0], c[1])) tong += c[2];
System.out.println(tong);`)}

<h2>3. Nhận diện</h2>
${codeAuto('java', `// "gộp nhóm/cùng nhóm/chu trình" → DSU
// union là từ khóa reserved? — KHÔNG, nhưng tránh trùng Object; tên hàm ok` )}

<div class="callout good">
<b>Ghi nhớ</b>
<code>cha[v] = find(cha[v])</code> nén đường — một dòng sống còn. Kruskal sort theo trọng số + DSU. tong dùng long.
</div>
`
    }
  },
  '16.6': {
    cpp: {
      title: "Bài 16.6 — Chiến lược thi đồ thị HSG",
      objectives: ["Bảng chọn thuật toán theo đề","Mô hình hóa bài thường thành đồ thị","Checklist đồ thị"],
      content: `
<h1>Chiến lược thi đồ thị</h1>

<h2>1. Chọn thuật toán</h2>
<table>
<tr><th>Đề hỏi</th><th>Thuật toán</th></tr>
<tr><td>Số nhóm/liên thông</td><td>DFS/BFS đếm</td></tr>
<tr><td>Đường ngắn, không trọng số</td><td>BFS</td></tr>
<tr><td>Đường ngắn, trọng số dương</td><td>Dijkstra</td></tr>
<tr><td>Mọi cặp, n ≤ 500</td><td>Floyd</td></tr>
<tr><td>Nối hết với tổng nhỏ nhất</td><td>Kruskal</td></tr>
<tr><td>Gộp nhóm/cùng nhóm</td><td>DSU</td></tr>
</table>

<h2>2. Mô hình hóa — kỹ năng điểm cao nhất</h2>
${codeAuto('cpp', `// Bài "gặp nhau" → đồ thị kề? Bài "trạng thái mê cung" → ô lưới là đỉnh,
// 4 hướng là cạnh. Kỹ năng nhận dạng mô hình quan trọng hơn code thuật toán.
// Lướt đề: ai là đỉnh? cạnh nối cái gì? trọng số là gì?`)}

<h2>3. Checklist</h2>
${codeAuto('cpp', `// 1. Vô hướng: đẩy 2 chiều?
// 2. n lớn: danh sách kề (không ma trận)?
// 3. long long cho tổng trọng số/d?
// 4. Bắt đầu duyệt từ ĐÂY? (có nhiều thành phần không?)
// 5. INF lớn đủ (1e18) và kiểm tràn khi cộng INF+INF?`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đồ thị — "thủ đô" của vòng 2 HSG. Chương 17 (cuối): <strong>hình học tính toán &amp; ôn thi</strong>.
</div>
`
    },
    python: {
      title: "Bài 16.6 — Chiến lược thi đồ thị (Python)",
      objectives: ["Bảng chọn thuật toán","Mô hình hóa","Checklist Python"],
      content: `
<h1>Chiến lược thi đồ thị (Python)</h1>

<h2>1. Chọn thuật toán</h2>
${codeAuto('python', `# Liên thông → DFS/BFS | Ngắn không trọng số → BFS
# Ngắn trọng số dương → Dijkstra + heapq | Mọi cặp n ≤ 300 → Floyd
# Nối hết tổng nhỏ → Kruskal | Gộp nhóm → DSU`)}

<h2>2. Mô hình hóa</h2>
${codeAuto('python', `# Hỏi: đỉnh là gì? (ô lưới cũng là đỉnh!) cạnh nối gì? trọng số là gì?` )}

<h2>3. Checklist Python</h2>
${codeAuto('python', `# 1. Vô hướng: append cả 2 chiều?
# 2. adj tạo bằng list comprehension (không [[]]*(n+1))?
# 3. RecursionLimit cho DFS đệ quy? (hoặc stack thủ công)
# 4. INF = 10**18 đủ lớn?
# 5. n, m lớn: Python chậm — tính tổng phép trước khi code`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đồ thị. Chương 17 (cuối): <strong>hình học &amp; ôn thi</strong>.
</div>
`
    },
    java: {
      title: "Bài 16.6 — Chiến lược thi đồ thị (Java)",
      objectives: ["Bảng chọn thuật toán","Mô hình hóa","Checklist Java"],
      content: `
<h1>Chiến lược thi đồ thị (Java)</h1>

<h2>1. Chọn thuật toán</h2>
${codeAuto('java', `// Liên thông → DFS/BFS | Ngắn không trọng số → BFS
// Ngắn trọng số → Dijkstra + PQ | Mọi cặp n ≤ 500 → Floyd
// Nối hết → Kruskal | Gộp nhóm → DSU`)}

<h2>2. Mô hình hóa</h2>
${codeAuto('java', `// Đỉnh là gì? Cạnh nối gì? Trọng số là gì?
// Ma trận → Đồ thị: ô lưới là đỉnh, 4 hướng là cạnh`)}

<h2>3. Checklist Java</h2>
${codeAuto('java', `// 1. Vô hướng: add cả 2 chiều?
// 2. ArrayList[] new từng phần tử?
// 3. long cho d/tổng; INF = 1e18
// 4. StackOverflow với DFS sâu → ArrayDeque thủ công
// 5. StringBuilder cho output lớn`)}

<div class="callout good">
<b>Chúc mừng!</b>
Xong chương đồ thị. Chương 17 (cuối): <strong>hình học &amp; ôn thi</strong>.
</div>
`
    }
  }
};

// (stub) nội dung chương này nằm trong file "b" cùng chương

const CH17 = {
  '17.1': {
    cpp: {
      title: "Bài 17.1 — Toạ độ, khoảng cách & tích có hướng",
      objectives: ["Khoảng cách Euclid & Manhattan","Tích có hướng (cross product)","Dấu của cross — xoay trái/phải"],
      content: `
<h1>Toạ độ, khoảng cách &amp; tích có hướng</h1>

<h2>1. Khoảng cách</h2>
${codeAuto('cpp', `// Euclid (đường chim bay):
double euclid(double x1, double y1, double x2, double y2) {
    return sqrt((x1-x2)*(x1-x2) + (y1-y2)*(y1-y2));
}
// Manhattan (đi theo lưới — ô vuông):
long long manhattan = abs(x1-x2) + abs(y1-y2);`)}

<h2>2. Tích có hướng — công cụ hình học số 1</h2>
${codeAuto('cpp', `// cross(O, A, B) = (A-O) x (B-O)
long long cross(long long ox, long long oy, long long ax, long long ay,
                long long bx, long long by) {
    return (ax-ox)*(by-oy) - (ay-oy)*(bx-ox);
}
// > 0: B nằm bên TRÁI tia O→A (quay ngược kim đồng hồ)
// < 0: bên phải; = 0: thẳng hàng`)}

<div class="callout bad">
<b>Bẫy: dùng double cho tọa độ nguyên</b>
Cross của số nguyên là <strong>số nguyên chính xác</strong> — giữ long long, đừng sqrt/double sớm. double sai số làm "thẳng hàng" thành "lệch" — mất test ẩn.
</div>

<h2>3. Ứng dụng cross</h2>
${codeAuto('cpp', `// Đoạn AB có chứa C? — C nằm giữa + thẳng hàng:
// cross(A, B, C) == 0 && min(A,B) <= C <= max(A,B) từng toạ độ`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cross product là "cảm giác xoay" của hình học: trái/phải/thẳng. Mọi bài giao nhau, điểm trong đa giác, độ cong đều từ nó.
</div>
`
    },
    python: {
      title: "Bài 17.1 — Toạ độ, khoảng cách & tích có hướng (Python)",
      objectives: ["Euclid & Manhattan","Cross product nguyên","Dấu cross"],
      content: `
<h1>Toạ độ &amp; tích có hướng (Python)</h1>

<h2>1. Khoảng cách</h2>
${codeAuto('python', `import math

def euclid(x1, y1, x2, y2):
    return math.hypot(x1 - x2, y1 - y2)     # sqrt((dx)^2 + (dy)^2)

manhattan = abs(x1 - x2) + abs(y1 - y2)`)}

<h2>2. Cross product</h2>
${codeAuto('python', `def cross(ox, oy, ax, ay, bx, by):
    return (ax - ox) * (by - oy) - (ay - oy) * (bx - ox)

# > 0: B bên trái tia O→A | < 0: bên phải | = 0: thẳng hàng`)}

<h2>3. Số nguyên — chính xác tuyệt đối</h2>
${codeAuto('python', `# Python int vô hạn — cross nguyên CHÍNH XÁC mọi cỡ toạ độ
# Lợi thế thi hình học: không sợ tràn như long long của C++/Java`)}

<div class="callout good">
<b>Ghi nhớ</b>
Cross là "cảm giác xoay": trái/phải/thẳng hàng. Giữ số nguyên cho toạ độ nguyên — Python làm điều này tự nhiên nhất trong 3 ngôn ngữ.
</div>
`
    },
    java: {
      title: "Bài 17.1 — Toạ độ, khoảng cách & tích có hướng (Java)",
      objectives: ["Euclid & Manhattan","Cross product long","Dấu cross"],
      content: `
<h1>Toạ độ &amp; tích có hướng (Java)</h1>

<h2>1. Khoảng cách</h2>
${codeAuto('java', `double euclid = Math.hypot(x1 - x2, y1 - y2);
long manhattan = Math.abs(x1 - x2) + Math.abs(y1 - y2);`)}

<h2>2. Cross product</h2>
${codeAuto('java', `static long cross(long ox, long oy, long ax, long ay, long bx, long by) {
    return (ax - ox) * (by - oy) - (ay - oy) * (bx - ox);
}
// > 0 trái | < 0 phải | = 0 thẳng hàng`)}

<div class="callout bad">
<b>Bẫy: nhân toạ độ 10⁹ tràn int</b>
(ax-ox) × (by-oy) với toạ độ ~10⁹: ~10¹⁸ — phải long long (long) cho TỪNG toạ độ và kết quả. int là chết chắc trong hình học.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
long cho mọi toạ độ nguyên. Math.hypot cho Euclid (chính xác hơn sqrt thủ công). Cross nguyên chính xác — không double sớm.
</div>
`
    }
  },
  '17.2': {
    cpp: {
      title: "Bài 17.2 — Diện tích đa giác (shoelace) & hình cơ bản",
      objectives: ["Shoelace formula","Diện tích tam giác từ cross","Kết quả luôn chia hết cho 2"],
      content: `
<h1>Diện tích đa giác — shoelace</h1>

<h2>1. Công thức giày</h2>
${codeAuto('cpp', `// Đa giác n đỉnh theo THỨ TỰ (viền quanh)
// 2*Diện tích = |Σ (x[i]*y[i+1] - x[i+1]*y[i])|
long long s = 0;
for (int i = 0; i < n; i++) {
    int j = (i + 1) % n;               // đỉnh sau (quay vòng)
    s += x[i] * y[j] - x[j] * y[i];
}
double dienTich = abs(s) / 2.0;`)}

<h2>2. Tam giác = trường hợp đặc biệt</h2>
${codeAuto('cpp', `// Diện tích tam giác ABC = |cross(A, B, C)| / 2
long long s = cross(ax, ay, bx, by, cx, cy);
double dt = abs(s) / 2.0;`)}

<div class="callout good">
<b>Tính chất shoelace</b>
Kết quả nhân đôi luôn là <strong>số nguyên</strong> (toạ độ nguyên) — kiểm nhanh: 2×diện tích % 2 == 0. Nhận diện đa giác "lõm" cũng chạy đúng — shoelace không cần đa giác lồi.
</div>

<h2>3. Hình cơ bản</h2>
${codeAuto('cpp', `// Hình chữ nhật: d * r; hình tròn: PI * r^2 (double)
// Điểm trong hình chữ nhật: min(x) <= px <= max(x) && min(y) <= py <= max(y)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Shoelace là công thức duy nhất cần thuộc cho diện đa giác — 5 dòng. Nhớ giữ 2S nguyên rồi chia 2.0 cuối cùng.
</div>
`
    },
    python: {
      title: "Bài 17.2 — Diện tích đa giác (shoelace, Python)",
      objectives: ["Shoelace","Tam giác từ cross","Kết quả nguyên ×2"],
      content: `
<h1>Diện tích đa giác (Python)</h1>

<h2>1. Shoelace</h2>
${codeAuto('python', `s = 0
for i in range(n):
    j = (i + 1) % n
    s += x[i] * y[j] - x[j] * y[i]
dien_tich = abs(s) / 2`)}

<h2>2. Tam giác</h2>
${codeAuto('python', `dt = abs(cross(ax, ay, bx, by, cx, cy)) / 2`)}

<h2>3. Ưu thế Python</h2>
${codeAuto('python', `# int vô hạn — 2S nguyên chính xác mọi cỡ toạ độ
# Shoelace viết 3 dòng với zip:
s = sum(x[i] * y[(i+1) % n] - x[(i+1) % n] * y[i] for i in range(n))`)}

<div class="callout good">
<b>Ghi nhớ</b>
abs(s) / 2 — giữ s nguyên, chia cuối. Shoelace đúng cho đa giác lõm.
</div>
`
    },
    java: {
      title: "Bài 17.2 — Diện tích đa giác (shoelace, Java)",
      objectives: ["Shoelace long","Tam giác từ cross","Kết quả nguyên ×2"],
      content: `
<h1>Diện tích đa giác (Java)</h1>

<h2>1. Shoelace</h2>
${codeAuto('java', `long s = 0;
for (int i = 0; i < n; i++) {
    int j = (i + 1) % n;
    s += (long) x[i] * y[j] - (long) x[j] * y[i];   // ép long TRƯỚC khi nhân!
}
double dt = Math.abs(s) / 2.0;`)}

<h2>2. Tam giác</h2>
${codeAuto('java', `double dt = Math.abs(cross(ax, ay, bx, by, cx, cy)) / 2.0;`)}

<div class="callout bad">
<b>Bẫy: x[i] * y[j] tràn int</b>
Toạ độ 10⁵: tích 10¹⁰ — vượt int. Ép <code>(long)</code> trước phép nhân từng hạng tử, cộng dồn vào long s.
</div>

<div class="callout good">
<b>Ghi nhớ</b>
Ép long từng phép nhân trong shoelace — lỗi tràn kinh điển hình học Java.
</div>
`
    }
  },
  '17.3': {
    cpp: {
      title: "Bài 17.3 — Giao đoạn thẳng & kiểm tra vị trí",
      objectives: ["Đoạn giao nhau: test cả hai chiều","Orientation-based check","Điểm trong đa giác (ray casting)"],
      content: `
<h1>Giao đoạn thẳng &amp; kiểm tra vị trí</h1>

<h2>1. Hai đoạn giao nhau?</h2>
${codeAuto('cpp', `// d1 = cross(A, B, C), d2 = cross(A, B, D)
// d3 = cross(C, D, A), d4 = cross(C, D, B)
// Giao trong: sign(d1) != sign(d2) && sign(d3) != sign(d4)
// Giao "chạm": một đoạn chứa đầu kia (thẳng hàng + nằm giữa)`)}

<h2>2. Điểm trong đa giác — ray casting</h2>
${codeAuto('cpp', `// Đường thẳng ngang từ P: đếm số cạnh cắt — lẻ = trong, chẵn = ngoài
bool trong = false;
for (int i = 0, j = n - 1; i < n; j = i++) {
    if ((y[i] > py) != (y[j] > py) &&
        px < (x[j] - x[i]) * (py - y[i]) / (double)(y[j] - y[i]) + x[i])
        trong = !trong;
}`)}

<h2>3. Điểm trong đa giác LỒI — cross đơn giản hơn</h2>
${codeAuto('cpp', `// Đa giác lồi, đỉnh ngược chiều kim đồng hồ:
// P trong ⇔ cross(v[i], v[i+1], P) >= 0 với MỌI cạnh`)}

<div class="callout good">
<b>Ghi nhớ</b>
Giao đoạn: cross 2 chiều + case chạm. Đa giác lồi: test cross mọi cạnh. Đa giác bất kỳ: ray casting. Ba mức — chọn theo đề.
</div>
`
    },
    python: {
      title: "Bài 17.3 — Giao đoạn thẳng & vị trí (Python)",
      objectives: ["Giao đoạn cross 2 chiều","Ray casting","Đa giác lồi cross"],
      content: `
<h1>Giao đoạn &amp; vị trí (Python)</h1>

<h2>1. Hai đoạn giao?</h2>
${codeAuto('python', `def sign(x):
    return (x > 0) - (x < 0)

d1 = sign(cross(a, b, c)); d2 = sign(cross(a, b, d))
d3 = sign(cross(c, d, a)); d4 = sign(cross(c, d, b))
giao = d1 * d2 < 0 and d3 * d4 < 0`)}

<h2>2. Ray casting — điểm trong đa giác</h2>
${codeAuto('python', `trong = False
j = n - 1
for i in range(n):
    if (y[i] > py) != (y[j] > py) and \
       px < (x[j] - x[i]) * (py - y[i]) / (y[j] - y[i]) + x[i]:
        trong = not trong
    j = i`)}

<h2>3. Đa giác lồi</h2>
${codeAuto('python', `# Đỉnh ngược kim đồng hồ:
trong_loi = all(cross(x[i], y[i], x[(i+1) % n], y[(i+1) % n], px, py) >= 0
                for i in range(n))`)}

<div class="callout good">
<b>Ghi nhớ</b>
Ba mức kiểm: lồi (cross mọi cạnh) → bất kỳ (ray casting) → giao đoạn (cross 2 chiều). Python all() viết kiểm lồi gọn nhất.
</div>
`
    },
    java: {
      title: "Bài 17.3 — Giao đoạn thẳng & vị trí (Java)",
      objectives: ["Giao đoạn cross 2 chiều","Ray casting","Đa giác lồi"],
      content: `
<h1>Giao đoạn &amp; vị trí (Java)</h1>

<h2>1. Hai đoạn giao?</h2>
${codeAuto('java', `long d1 = cross(ax, ay, bx, by, cx, cy);
long d2 = cross(ax, ay, bx, by, dx2, dy2);
long d3 = cross(cx, cy, dx2, dy2, ax, ay);
long d4 = cross(cx, cy, dx2, dy2, bx, by);
boolean giao = ((d1 > 0) != (d2 > 0)) && ((d3 > 0) != (d4 > 0));`)}

<h2>2. Ray casting</h2>
${codeAuto('java', `boolean trong = false;
for (int i = 0, j = n - 1; i < n; j = i++)
    if ((y[i] > py) != (y[j] > py) &&
        px < (x[j] - x[i]) * (py - y[i]) / (double)(y[j] - y[i]) + x[i])
        trong = !trong;`)}

<h2>3. Đa giác lồi</h2>
${codeAuto('java', `boolean trongLoi = true;
for (int i = 0; i < n && trongLoi; i++)
    if (cross(x[i], y[i], x[(i+1) % n], y[(i+1) % n], px, py) < 0)
        trongLoi = false;`)}

<div class="callout good">
<b>Ghi nhớ</b>
Toạ độ nguyên + long. Kiểm dấu bằng "khác dấu" thay nhân (tránh tràn nhân d1*d2). Ba mức: lồi/bất kỳ/giao đoạn.
</div>
`
    }
  },
  '17.4': {
    cpp: {
      title: "Bài 17.4 — Số học thi chuyên: nguyên tố, modulo, lũy thừa nhanh",
      objectives: ["Sieve nguyên tố đến n","Binary exponentiation O(log e)","Modulo + nghịch đảo cơ bản"],
      content: `
<h1>Số học thi chuyên</h1>

<h2>1. Sàng nguyên tố — sieve</h2>
${codeAuto('cpp', `bool nt[10000005];              // nt[i] = true → nguyên tố
void sang() {
    fill(nt, nt + 10000005, true);
    nt[0] = nt[1] = false;
    for (int i = 2; (long long)i * i <= 10000000; i++)
        if (nt[i])
            for (long long j = i * i; j <= 10000000; j += i)
                nt[j] = false;   // sàng Eratosthenes O(n log log n)
}`)}

<h2>2. Lũy thừa nhanh — binary exponentiation</h2>
${codeAuto('cpp', `// a^e % P trong O(log e)
long long powMod(long long a, long long e, long long P) {
    long long r = 1;
    a %= P;
    while (e > 0) {
        if (e & 1) r = r * a % P;
        a = a * a % P;
        e >>= 1;
    }
    return r;
}`)}

<div class="callout bad">
<b>Bẫy: r * a tràn long long</b>
Hai số mod 1e9+7 nhân nhau ~10¹⁸ — còn trong long long (9×10¹⁸) NHƯNG sát ngưỡng. P ≤ 3×10⁹ thì phải __int128 hoặc nhân 2 lần. Đề chuẩn P = 1e9+7 thì an toàn.
</div>

<h2>3. Thuộc tính modulo cần nhớ</h2>
${codeAuto('cpp', `// (a + b) % P = ((a % P) + (b % P)) % P
// (a * b) % P = ((a % P) * (b % P)) % P
// a^P... a^(P-1) ≡ 1 (mod P) nếu P nguyên tố (Fermat nhỏ)
// a/b mod P = a * powMod(b, P-2, P) % P   (nghịch đảo qua Fermat)`)}

<div class="callout good">
<b>Ghi nhớ</b>
Bộ ba "vàng" số học HSG: sieve + powMod + Fermat nghịch đảo. Mọi bài đếm lớn "in mod 1e9+7" đều dùng powMod.
</div>
`
    },
    python: {
      title: "Bài 17.4 — Số học thi chuyên (Python)",
      objectives: ["Sieve nguyên tố","pow(x, e, P) có sẵn","Nghịch đảo modulo pow(x, -1, P)"],
      content: `
<h1>Số học thi chuyên (Python)</h1>

<h2>1. Sàng nguyên tố</h2>
${codeAuto('python', `N = 10**7
nt = [True] * N
nt[0] = nt[1] = False
for i in range(2, int(N**0.5) + 1):
    if nt[i]:
        for j in range(i * i, N, i):
            nt[j] = False`)}

<h2>2. pow() — Python làm sẵn O(log e)</h2>
${codeAuto('python', `print(pow(a, e, P))            # a^e mod P — BUILT-IN!
print(pow(b, -1, P))           # nghịch đảo modulo (Python 3.8+)`)}

<h2>3. int vô hạn — không tràn</h2>
${codeAuto('python', `# Python tính 2^10000 chính xác tức thì
# Chỉ cần % P để số không phình to làm chậm phép tính`)}

<div class="callout good">
<b>Ghi nhớ</b>
<code>pow(a, e, P)</code> và <code>pow(b, -1, P)</code> là vũ khí số học mạnh nhất Python — thay toàn bộ powMod/nghịch đảo C++. Sàng viết thủ công như C++.
</div>
`
    },
    java: {
      title: "Bài 17.4 — Số học thi chuyên (Java)",
      objectives: ["Sieve","powMod thủ công","BigInteger khi số quá lớn"],
      content: `
<h1>Số học thi chuyên (Java)</h1>

<h2>1. Sàng</h2>
${codeAuto('java', `boolean[] nt = new boolean[N];
Arrays.fill(nt, true);
nt[0] = nt[1] = false;
for (int i = 2; (long) i * i < N; i++)
    if (nt[i])
        for (int j = i * i; j < N; j += i)
            nt[j] = false;`)}

<h2>2. powMod thủ công</h2>
${codeAuto('java', `static long powMod(long a, long e, long P) {
    long r = 1;
    a %= P;
    while (e > 0) {
        if ((e & 1) == 1) r = r * a % P;
        a = a * a % P;
        e >>= 1;
    }
    return r;
}`)}

<h2>3. BigInteger — số khổng lồ</h2>
${codeAuto('java', `import java.math.BigInteger;

BigInteger t = BigInteger.valueOf(2).pow(1000);      // 2^1000
BigInteger m = t.mod(BigInteger.valueOf(P));
BigInteger inv = BigInteger.valueOf(b).modPow(
    BigInteger.valueOf(P - 2), BigInteger.valueOf(P));  // nghịch đảo`)}

<div class="callout good">
<b>Ghi nhớ</b>
Java thiếu pow(x, -1, P) — viết powMod thủ công (mẫu C++). BigInteger là "int vô hạn" của Java: pow/mod/modPow có sẵn nhưng chậm — dùng khi long không đủ.
</div>
`
    }
  },
  '17.5': {
    cpp: {
      title: "Bài 17.5 — Tổng kết lộ trình & chiến lược ôn thi HSG",
      objectives: ["Bản đồ kiến thức 17 chương","Lộ trình ôn 4 tuần","Tư duy làm bài trong phòng thi"],
      content: `
<h1>Tổng kết lộ trình &amp; chiến lược ôn thi</h1>

<h2>1. Bản đồ 17 chương</h2>
<table>
<tr><th>Khối</th><th>Chương</th><th>Nội dung</th></tr>
<tr><td>Nền tảng</td><td>1-4</td><td>cú pháp, biến, điều kiện, vòng lặp</td></tr>
<tr><td>Dữ liệu</td><td>5-9</td><td>mảng, xâu, hàm, bộ nhớ, struct</td></tr>
<tr><td>STL/Cấu trúc</td><td>10-11</td><td>vector-stack-queue, set-map-pq</td></tr>
<tr><td>Thuật toán</td><td>12-13</td><td>sort-search-two pointers, đệ quy-quay lui</td></tr>
<tr><td>QHD</td><td>14-15</td><td>LIS-balo-LCS, nâng cao</td></tr>
<tr><td>Đồ thị &amp; hình học</td><td>16-17</td><td>DFS-BFS-Dijkstra-Kruskal, hình học, số học</td></tr>
</table>

<h2>2. Lộ trình ôn 4 tuần trước thi</h2>
${codeAuto('cpp', `// Tuần 1: chương 1-9 (code sạch, nhanh, không lỗi cơ bản)
// Tuần 2: chương 10-12 + làm lại MỌI bài tập đã sai
// Tuần 3: chương 13-15 (quay lui + QHD) — nhóm điểm cao nhất
// Tuần 4: đề thực chiến theo giờ + chương 16-17 lướt lại công thức` )}

<h2>3. Trong phòng thi</h2>
${codeAuto('cpp', `// 1. Đọc TẤT CẢ đề trước — chọn làm câu dễ ăn điểm trước
// 2. Mỗi bài: ước lượng n → thuật toán đủ nhanh TRƯỚC khi code
// 3. Test biên: 0, 1, max — với mọi bài
// 4. Quên chạy template chuẩn? cerr debug — không cout
// 5. Còn thời gian: rà lại các bài "đã xong" một lượt`)}

<div class="callout good">
<b>Hoàn thành lộ trình!</b>
99 bài học, từ "Hello World" đến Dijkstra và shoelace. Kiến thức bây giờ là của bạn — luyện đề đều đặn là bước cuối. Chúc đạt thành tích cao!
</div>
`
    },
    python: {
      title: "Bài 17.5 — Tổng kết lộ trình & chiến lược ôn thi (Python)",
      objectives: ["Bản đồ 17 chương","Lộ trình ôn 4 tuần","Trong phòng thi"],
      content: `
<h1>Tổng kết lộ trình &amp; chiến lược ôn (Python)</h1>

<h2>1. Bản đồ 17 chương</h2>
${codeAuto('python', `# 1-4: cú pháp, biến, điều kiện, vòng lặp
# 5-9: list, chuỗi, hàm, tham chiếu, nhóm dữ liệu
# 10-11: list/deque, set/dict/heapq
# 12-13: sort-search-two pointers, đệ quy-quay lui
# 14-15: QHD cơ bản & nâng cao
# 16-17: đồ thị, hình học, số học`)}

<h2>2. Lộ trình ôn 4 tuần</h2>
${codeAuto('python', `# Tuần 1: nền tảng 1-9 — input nhanh, viết gọn chuẩn
# Tuần 2: 10-12 + làm lại bài sai
# Tuần 3: 13-15 QHD/quay lui — điểm cao nhất
# Tuần 4: đề thực chiến theo giờ + lướt công thức 16-17`)}

<h2>3. Trong phòng thi</h2>
${codeAuto('python', `# 1. Đọc hết đề — câu dễ trước
# 2. Ước lượng n × thuật toán — Python ngưỡng ~10^7 phép
# 3. sys.stdin cho input lớn
# 4. Test biên 0, 1, max
# 5. Rà lại các bài "xong"`)}

<div class="callout good">
<b>Hoàn thành lộ trình!</b>
99 bài học Python — từ print() đến Dijkstra. Luyện đề đều đặn là bước cuối. Chúc đạt thành tích cao!
</div>
`
    },
    java: {
      title: "Bài 17.5 — Tổng kết lộ trình & chiến lược ôn thi (Java)",
      objectives: ["Bản đồ 17 chương","Lộ trình ôn 4 tuần","Trong phòng thi"],
      content: `
<h1>Tổng kết lộ trình &amp; chiến lược ôn (Java)</h1>

<h2>1. Bản đồ 17 chương</h2>
${codeAuto('java', `// 1-4: cú pháp, biến, điều kiện, vòng lặp
// 5-9: mảng, chuỗi, method, tham chiếu, class/record
// 10-11: ArrayDeque, HashMap/TreeMap, PriorityQueue
// 12-13: sort-search-two pointers, đệ quy-quay lui
// 14-15: QHD cơ bản & nâng cao
// 16-17: đồ thị, hình học, số học`)}

<h2>2. Lộ trình ôn 4 tuần</h2>
${codeAuto('java', `// Tuần 1: 1-9 — template, long, StringBuilder
// Tuần 2: 10-12 + làm lại bài sai
// Tuần 3: 13-15 QHD/quay lui — điểm cao nhất
// Tuần 4: đề thực chiến theo giờ + công thức 16-17`)}

<h2>3. Trong phòng thi</h2>
${codeAuto('java', `// 1. Đọc hết đề — câu dễ trước
// 2. Ước lượng n — Java chậm hơn C++ 2-5 lần
// 3. long + StringBuilder sẵn trong template
// 4. Test biên 0, 1, max
// 5. Rà lại các bài "xong"`)}

<div class="callout good">
<b>Hoàn thành lộ trình!</b>
99 bài học Java — từ System.out.println đến Dijkstra. Luyện đề đều đặn là bước cuối. Chúc đạt thành tích cao!
</div>
`
    }
  }
};

// Gộp TOÀN BỘ biến thể bài học theo ngôn ngữ (chương 1 → 17)
// Gộp SÂU theo từng bài: các bản scratch/python/java của một bài nằm chung một object
function mergeVariants(){
  const out = {};
  for (const m of arguments)
    for (const k in m)
      out[k] = Object.assign({}, out[k], m[k]);
  return out;
}
const LESSONS_VARIANTS = mergeVariants(LV_MAP,
  SC1, SC2, SC3, SC4, SC5, SC6, SC7, SC8, SC9,
  SC10, SC11, SC12, SC13, SC14, SC15, SC16, SC17,
  CH2B, CH2C, CH3, CH4, CH5, CH6, CH7, CH8, CH9,
  CH10, CH11, CH12, CH13, CH14, CH15, CH16, CH17);
