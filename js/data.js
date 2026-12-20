// ============================================================
// DATA — CHAPTERS & EXERCISES — tách từ index.html để quản lý riêng
// ============================================================
/* ============================================================
   DATA - CHAPTERS & EXERCISES
   ============================================================ */
const CHAPTERS = [
  { id:1, title:"Nhập môn C++ & Cấu trúc chương trình", lessons:6 },
  { id:2, title:"Biến, kiểu dữ liệu & Toán tử", lessons:6 },
  { id:3, title:"Cấu trúc điều kiện (if/switch)", lessons:6 },
  { id:4, title:"Vòng lặp (for, while, do-while)", lessons:6 },
  { id:5, title:"Mảng 1 chiều & 2 chiều", lessons:6 },
  { id:6, title:"Xâu ký tự (string)", lessons:6 },
  { id:7, title:"Hàm (function)", lessons:6 },
  { id:8, title:"Con trỏ & Tham chiếu", lessons:5 },
  { id:9, title:"Cấu trúc dữ liệu: Struct & Pair", lessons:5 },
  { id:10, title:"STL: vector, deque, stack, queue", lessons:6 },
  { id:11, title:"STL: set, map, multiset, priority_queue", lessons:6 },
  { id:12, title:"Sắp xếp & Tìm kiếm", lessons:6 },
  { id:13, title:"Đệ quy & Quay lui", lessons:6 },
  { id:14, title:"Quy hoạch động cơ bản", lessons:6 },
  { id:15, title:"Quy hoạch động nâng cao", lessons:6 },
  { id:16, title:"Thuật toán đồ thị", lessons:6 },
  { id:17, title:"Hình học tính toán & Ôn thi", lessons:5 }
];

function code(lang, content){
  return `<pre><code class="language-${lang}">${content}</code></pre>`;
}

/* ============================================================
   EXERCISES
   ============================================================ */
const EXERCISES = {
  "1.1": [
    { id:'ex1', title:'In lời chào', points:10,
      desc:'Viết chương trình in ra đúng dòng chữ <code>Xin chao Viet Nam</code> (không có newline cuối).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // Viết code của bạn ở đây
    
    return 0;
}`,
      tests:[{input:'', expected:'Xin chao Viet Nam', hint:{cpp:'Dùng cout << "..."; (không có endl)',python:'Dùng print("...", end="") để không xuống dòng',java:'Dùng System.out.print("...") (print thường, KHÔNG phải println)'}}]
    },
    { id:'ex2', title:'In 3 dòng', points:15,
      desc:'In ra 3 dòng:<br>Dòng 1: <code>Ho ten: Nguyen Van A</code><br>Dòng 2: <code>Lop: 9 Chuyen Tin</code><br>Dòng 3: <code>Truong: THPT Chuyen</code>',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // In 3 dòng theo yêu cầu
    
    return 0;
}`,
      tests:[{input:'', expected:'Ho ten: Nguyen Van A\nLop: 9 Chuyen Tin\nTruong: THPT Chuyen', hint:{cpp:'Dùng cout << "..." << endl; cho mỗi dòng',python:'Dùng print("...") cho mỗi dòng (tự xuống dòng)',java:'Dùng System.out.println("...") cho mỗi dòng'}}]
    },
    { id:'ex3', title:'Tam giác sao', points:20,
      desc:'In ra tam giác sao 3 dòng:<br><code>*</code><br><code>**</code><br><code>***</code>',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // In tam giác sao
    
    return 0;
}`,
      tests:[{input:'', expected:'*\n**\n***', hint:{cpp:'In từng dòng bằng cout, mỗi dòng thêm 1 dấu *',python:'In từng dòng bằng print("*" * i) — nhân chuỗi trong Python',java:'In từng dòng bằng System.out.println("*".repeat(i))'}}]
    },
    { id:'ex4', title:'Câu đối thoại', points:15,
      desc:'In ra đúng 2 dòng:<br><code>"Hello!"</code> (có ngoặc kép)<br><code>Toi hoc C++</code>',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // Gợi ý: dùng \\" để in dấu ngoặc kép
    
    return 0;
}`,
      tests:[{input:'', expected:'"Hello!"\nToi hoc C++', hint:{cpp:'Dùng \\" để in ra dấu ngoặc kép trong chuỗi',python:'Dùng cả hai loại nháy: "Xin chao" hoặc \'Xin chao\' đều được',java:'Dùng \\" để in ra dấu ngoặc kép trong chuỗi'}}]
    },
    { id:'ex5', title:'Tổng 2 số cố định', points:20,
      desc:'In ra kết quả: <code>5 + 3 = 8</code>',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // In ra: 5 + 3 = 8
    
    return 0;
}`,
      tests:[{input:'', expected:'5 + 3 = 8', hint:{cpp:'Dùng cout << "5 + 3 = " << 5+3;',python:'Dùng print("5 + 3 =", 5+3) — print tự chèn khoảng trắng',java:'Dùng System.out.println("5 + 3 = " + (5+3))'}}]
    },
    { id:'ex6', title:'Thông điệp cá nhân', points:20,
      desc:'In ra 4 dòng bắt đầu bằng: <code>Ten:</code>, <code>Nam sinh:</code>, <code>Truong:</code>, <code>Uoc mo:</code> (bạn tự điền thông tin).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    cout << "Ten: ..." << endl;
    cout << "Nam sinh: ..." << endl;
    cout << "Truong: ..." << endl;
    cout << "Uoc mo: ..." << endl;
    return 0;
}`,
      tests:[{input:'', expected:'__ANY__', hint:{cpp:'Chỉ cần in đủ 4 dòng, mỗi dòng bắt đầu bằng Ten:/Nam sinh:/Truong:/Uoc mo:',python:'In đủ 4 dòng bằng print(), mỗi dòng bắt đầu bằng Ten:/Nam sinh:/Truong:/Uoc mo:',java:'In đủ 4 dòng bằng System.out.println(), mỗi dòng bắt đầu bằng Ten:/Nam sinh:/Truong:/Uoc mo:'}}]
    }
  ],
  
  "1.2": [
    { id:'ex1', title:'Đọc và in số', points:10,
      desc:'Nhập 1 số nguyên <code>n</code> và in ra số đó nhân 2.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    // Đọc n và in ra n*2
    
    return 0;
}`,
      tests:[
        {input:'5', expected:'10', hint:{cpp:'cin >> n; cout << n*2;',python:'n = int(input()) rồi print(n*2)',java:'int n = sc.nextInt(); System.out.println(n*2);'}},
        {input:'0', expected:'0', hint:''},
        {input:'-7', expected:'-14', hint:''}
      ]
    },
    { id:'ex2', title:'Tổng 2 số', points:15,
      desc:'Nhập 2 số nguyên <code>a</code> và <code>b</code>, in ra tổng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a, b;
    // Đọc a, b và in tổng
    
    return 0;
}`,
      tests:[
        {input:'5 10', expected:'15', hint:{cpp:'cin >> a >> b; cout << a+b;',python:'a, b = map(int, input().split()) rồi print(a+b)',java:'int a = sc.nextInt(); int b = sc.nextInt(); System.out.println(a+b);'}},
        {input:'0 0', expected:'0', hint:''},
        {input:'-3 7', expected:'4', hint:''},
        {input:'1000000 2000000', expected:'3000000', hint:''}
      ]
    },
    { id:'ex3', title:'Chu vi hình chữ nhật', points:20,
      desc:'Nhập chiều dài <code>a</code> và chiều rộng <code>b</code>. In ra chu vi = (a+b)*2.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a, b;
    // Đọc a, b và in chu vi
    
    return 0;
}`,
      tests:[
        {input:'5 3', expected:'16', hint:{cpp:'(a+b)*2',python:'2*(a+b)',java:'2*(a+b)'}},
        {input:'10 10', expected:'40', hint:''},
        {input:'0 7', expected:'14', hint:''}
      ]
    },
    { id:'ex4', title:'Đổi giây ra phút và giây', points:25,
      desc:'Nhập số giây <code>n</code>. In ra <code>phut giay</code> (2 số cách nhau 1 space).<br>Ví dụ: 125 → <code>2 5</code>',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    // Đổi n giây ra phút và giây dư
    
    return 0;
}`,
      tests:[
        {input:'125', expected:'2 5', hint:{cpp:'phut = n/60; giay = n%60;',python:'phut = n//60; giay = n%60 (chia nguyên dùng //)',java:'phut = n/60; giay = n%60;'}},
        {input:'60', expected:'1 0', hint:''},
        {input:'0', expected:'0 0', hint:''},
        {input:'3665', expected:'61 5', hint:''}
      ]
    },
    { id:'ex5', title:'Trung bình cộng', points:30,
      desc:'Nhập 3 số nguyên. In ra trung bình cộng dạng số thực với 2 chữ số thập phân.<br>Ví dụ: <code>8 7 9</code> → <code>8.00</code>',
      starterCode:`#include <iostream>
#include <iomanip>
using namespace std;

int main(){
    int a, b, c;
    // Đọc 3 số và in trung bình (2 chữ số thập phân)
    
    return 0;
}`,
      tests:[
        {input:'8 7 9', expected:'8.00', hint:{cpp:'Dùng fixed << setprecision(2)',python:'Dùng f-string: print(f"{x:.2f}")',java:'Dùng System.out.printf("%.2f%n", x)'}},
        {input:'1 2 3', expected:'2.00', hint:''},
        {input:'10 10 10', expected:'10.00', hint:''},
        {input:'1 1 1', expected:'1.00', hint:''}
      ]
    }
  ],
  
  "1.3": [
    { id:'ex1', title:'Code sạch', points:20,
      desc:'Viết chương trình nhập 2 số và in ra tổng. Code phải: có comment mô tả, dùng snake_case, thụt lề 4 space.',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

// Viết code sạch, có comment, snake_case

int main(){
    // Code của bạn
    
    return 0;
}`,
      tests:[
        {input:'5 10', expected:'15', hint:{cpp:'Đặt tên biến có nghĩa như so_thu_nhat, so_thu_hai',python:'Đặt tên biến có nghĩa theo snake_case: so_thu_nhat, so_thu_hai',java:'Đặt tên biến có nghĩa theo camelCase: soThuNhat, soThuHai'}},
        {input:'0 0', expected:'0', hint:''}
      ]
    },
    { id:'ex2', title:'Template chuẩn', points:30,
      desc:{cpp:'Viết lại template chuẩn với ios_base::sync_with_stdio(false) và cin.tie(nullptr). Nhập n và in ra n*2.',python:'Viết lại template chuẩn với input = sys.stdin.readline. Nhập n và in ra n*2.',java:'Viết lại template chuẩn với BufferedReader (nhanh hơn Scanner). Nhập n và in ra n*2.'},
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    // Thêm 2 dòng tăng tốc cin/cout
    
    int n;
    cin >> n;
    cout << n*2;
    return 0;
}`,
      tests:[
        {input:'5', expected:'10', hint:{cpp:'Thêm ios_base::sync_with_stdio(false); cin.tie(nullptr);',python:'Dùng input = sys.stdin.readline để nhập nhanh',java:'Thay Scanner bằng BufferedReader để nhập nhanh'}},
        {input:'100', expected:'200', hint:''}
      ]
    },
    { id:'ex3', title:'Đặt tên biến', points:25,
      desc:'Nhập chiều dài và chiều rộng hình chữ nhật. In ra diện tích. Đặt tên biến theo snake_case có nghĩa.',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // Đặt tên biến theo snake_case: chieu_dai, chieu_rong
    
    return 0;
}`,
      tests:[
        {input:'5 3', expected:'15', hint:{cpp:'int chieu_dai, chieu_rong; cin >> chieu_dai >> chieu_rong;',python:'d, r = map(int, input().split()) — tên biến snake_case',java:'int chieuDai = sc.nextInt(); int chieuRong = sc.nextInt(); — tên biến camelCase'}},
        {input:'10 10', expected:'100', hint:''},
        {input:'0 7', expected:'0', hint:''}
      ]
    },
    { id:'ex4', title:'Hàm solve', points:25,
      desc:'Nhập 2 số a, b và in ra a+b. Code phải có hàm solve() riêng.',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

void solve(){
    // Code xử lý trong hàm solve
    
}

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    solve();
    return 0;
}`,
      tests:[
        {input:'100 200', expected:'300', hint:{cpp:'Viết code trong hàm solve()',python:'Viết code trong hàm solve() rồi gọi trong main()',java:'Viết code trong hàm static void solve() rồi gọi trong main()'}},
        {input:'-50 50', expected:'0', hint:''}
      ]
    }
  ],

  "1.4": [
    { id:'ex1', title:'Sửa lỗi biên dịch', points:25,
      desc:'Đoạn code sau có 2 lỗi. Sửa và in ra "OK" khi chạy thành công.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a = 5
    cout << "OK"
    return 0;
}`,
      tests:[{input:'', expected:'OK', hint:{cpp:'Thêm dấu ; ở cuối 2 dòng đầu trong main',python:'Kiểm tra thụt lề: các dòng cùng khối phải thụt lề như nhau',java:'Thêm dấu ; ở cuối 2 dòng đầu trong main'}}]
    },
    { id:'ex2', title:'Debug bằng cerr', points:25,
      desc:{cpp:'Nhập n, tính tổng 1+2+...+n. Dùng cerr để debug (cerr KHÔNG ảnh hưởng output). In ra tổng.',python:'Nhập n, tính tổng 1+2+...+n. Dùng print(..., file=sys.stderr) để debug (stderr KHÔNG ảnh hưởng output). In ra tổng.',java:'Nhập n, tính tổng 1+2+...+n. Dùng System.err.println để debug (err KHÔNG ảnh hưởng output). In ra tổng.'},
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    int tong = 0;
    for(int i=1; i<=n; i++){
        tong += i;
        // Debug: in i và tong ra cerr
    }
    cout << tong;
    return 0;
}`,
      tests:[
        {input:'5', expected:'15', hint:{cpp:'cerr << "i=" << i << " tong=" << tong << endl;',python:'print("[DEBUG] i =", i, "tong =", tong, file=sys.stderr)',java:'System.err.println("[DEBUG] i=" + i + " tong=" + tong)'}},
        {input:'10', expected:'55', hint:''},
        {input:'1', expected:'1', hint:''}
      ]
    },
    { id:'ex3', title:'Tràn số', points:25,
      desc:'Nhập n (1 ≤ n ≤ 100000). Tính tổng 1+2+...+n. Dùng kiểu dữ liệu đúng để không bị tràn số.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    long long n;
    cin >> n;
    // Tính tổng 1+2+...+n
    
    return 0;
}`,
      tests:[
        {input:'100000', expected:'5000050000', hint:{cpp:'long long tong = n*(n+1)/2;',python:'tong = n*(n+1)//2 — Python không tràn số, chỉ cần // chia nguyên',java:'long tong = (long)n*(n+1)/2;'}},
        {input:'10', expected:'55', hint:''},
        {input:'1', expected:'1', hint:''}
      ]
    },
    { id:'ex4', title:'Không crash khi chia cho 0', points:25,
      desc:'Nhập số nguyên n. Nếu n = 0 in "KHONG CHIA", ngược lại in 100/n (chia nguyên).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Kiểm tra n = 0 trước khi chia
    
    return 0;
}`,
      tests:[
        {input:'0', expected:'KHONG CHIA', hint:{cpp:'if(n==0) cout<<"KHONG CHIA"; else cout<<100/n;',python:'if n==0: print("KHONG CHIA") else: print(100/n)',java:'if(n==0) System.out.println("KHONG CHIA"); else System.out.println(100/n);'}},
        {input:'5', expected:'20', hint:''},
        {input:'10', expected:'10', hint:''},
        {input:'3', expected:'33', hint:''}
      ]
    }
  ],

  "1.5": [
    { id:'ex1', title:'Hello tối ưu', points:30,
      desc:{cpp:'Viết chương trình in "Hello World" dùng template chuẩn với ios_base và cin.tie.',python:'Viết chương trình in "Hello World" dùng template chuẩn với sys.stdin.readline.',java:'Viết chương trình in "Hello World" dùng template chuẩn (class Main + hàm main).'},
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    // Dùng template chuẩn
    
    return 0;
}`,
      tests:[{input:'', expected:'Hello World', hint:{cpp:'cout << "Hello World";',python:'print("Hello World")',java:'System.out.println("Hello World");'}}]
    },
    { id:'ex2', title:'Vòng lặp 10 số', points:30,
      desc:'In ra 10 số từ 1 đến 10, mỗi số cách nhau 1 space.',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    // In 1 2 3 ... 10
    
    return 0;
}`,
      tests:[{input:'', expected:'1 2 3 4 5 6 7 8 9 10', hint:{cpp:'Dùng for(int i=1;i<=10;i++) cout << i << " ";',python:'Dùng for i in range(1, 11): print(i, end=" ")',java:'Dùng for(int i=1;i<=10;i++) System.out.print(i + " ")'}}]
    },
    { id:'ex3', title:'Nhập xuất nhanh', points:40,
      desc:'Nhập n số nguyên và in ra tổng. Dùng template chuẩn.',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int n;
    cin >> n;
    long long tong = 0;
    // Đọc n số và tính tổng
    
    return 0;
}`,
      tests:[
        {input:'5\n1 2 3 4 5', expected:'15', hint:{cpp:'for(int i=0;i<n;i++){int x;cin>>x;tong+=x;}',python:'for i in range(n): tong += int(input())',java:'for(int i=0;i<n;i++){int x=sc.nextInt(); tong+=x;}'}},
        {input:'3\n10 20 30', expected:'60', hint:''},
        {input:'1\n1000000000', expected:'1000000000', hint:''}
      ]
    }
  ],

  "1.6": [
    { id:'ex1', title:'Chào hỏi', points:25,
      desc:'Nhập tên (1 từ) và năm sinh. In ra:<br><code>Xin chao, [ten]!</code><br><code>Ban [tuoi] tuoi.</code><br>(Lấy năm hiện tại = 2026)',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    string ten;
    int nam_sinh;
    // Đọc và in
    
    return 0;
}`,
      tests:[
        {input:'An 2011', expected:'Xin chao, An!\nBan 15 tuoi.', hint:{cpp:'int tuoi = 2026 - nam_sinh;',python:'tuoi = 2026 - nam_sinh',java:'int tuoi = 2026 - namSinh;'}},
        {input:'Binh 2010', expected:'Xin chao, Binh!\nBan 16 tuoi.', hint:''},
        {input:'Chi 2012', expected:'Xin chao, Chi!\nBan 14 tuoi.', hint:''}
      ]
    },
    { id:'ex2', title:'Đổi giây', points:25,
      desc:'Nhập số giây N. In ra theo định dạng <code>gio:phut:giay</code>.<br>Ví dụ: 3665 → <code>1:1:5</code>',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int n;
    cin >> n;
    // Đổi ra giờ:phút:giây
    
    return 0;
}`,
      tests:[
        {input:'3665', expected:'1:1:5', hint:{cpp:'gio = n/3600; phut = (n%3600)/60; giay = n%60;',python:'gio = n//3600; phut = n%3600//60; giay = n%60 (chia nguyên dùng //)',java:'gio = n/3600; phut = (n%3600)/60; giay = n%60;'}},
        {input:'0', expected:'0:0:0', hint:''},
        {input:'3600', expected:'1:0:0', hint:''},
        {input:'61', expected:'0:1:1', hint:''}
      ]
    },
    { id:'ex3', title:'Điểm trung bình', points:25,
      desc:'Nhập 3 điểm (số thực). In ra trung bình làm tròn 2 chữ số thập phân.',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    double d1, d2, d3;
    // Đọc và in trung bình
    
    return 0;
}`,
      tests:[
        {input:'8.5 7.0 9.0', expected:'8.17', hint:{cpp:'cout << fixed << setprecision(2) << (d1+d2+d3)/3;',python:'print(f"{(d1+d2+d3)/3:.2f}")',java:'System.out.printf("%.2f%n", (d1+d2+d3)/3);'}},
        {input:'10 10 10', expected:'10.00', hint:''},
        {input:'5 5 5', expected:'5.00', hint:''}
      ]
    },
    { id:'ex4', title:'Bài tổng hợp', points:25,
      desc:'Nhập số nguyên dương n. In ra:<br>- Dòng 1: "CHAN" hoặc "LE"<br>- Dòng 2: tổng 1+2+...+n',
      starterCode:`#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    
    long long n;
    cin >> n;
    // In chẵn/lẻ và tổng
    
    return 0;
}`,
      tests:[
        {input:'10', expected:'CHAN\n55', hint:{cpp:'n%2==0 ? "CHAN" : "LE" và n*(n+1)/2',python:'"CHAN" if n%2==0 else "LE" và n*(n+1)//2',java:'n%2==0 ? "CHAN" : "LE" và (long)n*(n+1)/2'}},
        {input:'7', expected:'LE\n28', hint:''},
        {input:'1', expected:'LE\n1', hint:''},
        {input:'100', expected:'CHAN\n5050', hint:''}
      ]
    }
  ],

  "2.1": [
    { id:'ex1', title:'Kích thước kiểu dữ liệu', points:20,
      desc:'In ra kích thước (byte) của: int, long long, double, char (mỗi giá trị 1 dòng).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // In sizeof của int, long long, double, char
    
    return 0;
}`,
      tests:[{input:'', expected:'4\n8\n8\n1', hint:{cpp:'cout << sizeof(int) << endl; ...',python:'Python không có sizeof cho int (int tự lớn vô hạn) — in mô tả các kiểu là được',java:'Dùng Integer.SIZE/8, Long.SIZE/8, Double.BYTES...'}}]
    },
    { id:'ex2', title:'Tràn int', points:25,
      desc:'Nhập 2 số nguyên a, b (có thể đến 10^5). In ra a*b dùng kiểu dữ liệu đúng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // Dùng long long để tránh tràn
    
    return 0;
}`,
      tests:[
        {input:'100000 100000', expected:'10000000000', hint:{cpp:'long long a, b; cin >> a >> b; cout << a*b;',python:'Python int không tràn — a = int(input()); b = int(input()); print(a*b)',java:'long a = sc.nextLong(); long b = sc.nextLong(); System.out.println(a*b);'}},
        {input:'50000 50000', expected:'2500000000', hint:''},
        {input:'10 10', expected:'100', hint:''}
      ]
    },
    { id:'ex3', title:'Hằng số PI', points:20,
      desc:'Khai báo hằng PI = 3.14159265. Nhập bán kính R (số thực), in diện tích hình tròn với 4 chữ số thập phân.',
      starterCode:`#include <iostream>
#include <iomanip>
using namespace std;

// Khai báo hằng PI ở đây

int main(){
    double r;
    cin >> r;
    // In diện tích
    
    return 0;
}`,
      tests:[
        {input:'5', expected:'78.5398', hint:{cpp:'const double PI = 3.14159265;',python:'PI = 3.14159265 (hằng viết HOA theo quy ước)',java:'final double PI = 3.14159265;'}},
        {input:'1', expected:'3.1416', hint:''},
        {input:'10', expected:'314.1593', hint:''}
      ]
    },
    { id:'ex4', title:'Ép kiểu', points:20,
      desc:'Nhập 2 số nguyên a, b. In ra a/b dưới dạng số thực với 2 chữ số thập phân.',
      starterCode:`#include <iostream>
#include <iomanip>
using namespace std;

int main(){
    int a, b;
    cin >> a >> b;
    // In a/b dạng số thực
    
    return 0;
}`,
      tests:[
        {input:'7 2', expected:'3.50', hint:'cout << fixed << setprecision(2) << (double)a/b;'},
        {input:'10 3', expected:'3.33', hint:''},
        {input:'5 4', expected:'1.25', hint:''}
      ]
    },
    { id:'ex5', title:'Giai thừa', points:15,
      desc:'Tính 20! (giai thừa của 20). In ra kết quả.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // Tính 20!
    
    return 0;
}`,
      tests:[{input:'', expected:'2432902008176640000', hint:{cpp:'Dùng long long, for từ 1 đến 20 nhân dồn',python:'Python int không tràn số — for từ 1 đến 20 nhân dồn là được',java:'Dùng long, for từ 1 đến 20 nhân dồn'}}]
    }
  ],

  "2.2": [
    { id:'ex1', title:'Chia nguyên vs chia thực', points:20,
      desc:'Nhập 2 số nguyên a, b. In ra 2 dòng:<br>Dòng 1: a/b (chia nguyên)<br>Dòng 2: a/b (chia thực, 2 chữ số)',
      starterCode:`#include <iostream>
#include <iomanip>
using namespace std;

int main(){
    int a, b;
    cin >> a >> b;
    // In chia nguyên và chia thực
    
    return 0;
}`,
      tests:[
        {input:'7 2', expected:'3\n3.50', hint:{cpp:'cout << a/b << endl; cout << fixed << setprecision(2) << (double)a/b;',python:'print(a//b) rồi print(f"{a/b:.2f}") — chú ý // là chia nguyên',java:'System.out.println(a/b); System.out.printf("%.2f%n", (double)a/b);'}},
        {input:'10 3', expected:'3\n3.33', hint:''},
        {input:'20 5', expected:'4\n4.00', hint:''}
      ]
    },
    { id:'ex2', title:'Chẵn lẻ với %', points:20,
      desc:'Nhập n. In "CHAN" nếu n chẵn, "LE" nếu n lẻ.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Dùng % 2
    
    return 0;
}`,
      tests:[
        {input:'7', expected:'LE', hint:{cpp:'n%2==0 ? "CHAN" : "LE"',python:'"CHAN" if n%2==0 else "LE"',java:'n%2==0 ? "CHAN" : "LE"'}},
        {input:'10', expected:'CHAN', hint:''},
        {input:'-3', expected:'LE', hint:''},
        {input:'0', expected:'CHAN', hint:''}
      ]
    },
    { id:'ex3', title:'Năm nhuận', points:25,
      desc:'Nhập năm Y. In "RUNG" nếu năm nhuận, "KHONG RUNG" nếu không.<br>Năm nhuận: chia hết cho 4 nhưng không chia hết cho 100, HOẶC chia hết cho 400.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int y;
    cin >> y;
    // Kiểm tra năm nhuận
    
    return 0;
}`,
      tests:[
        {input:'2024', expected:'RUNG', hint:{cpp:'(y%4==0 && y%100!=0) || (y%400==0)',python:'(y%4==0 and y%100!=0) or (y%400==0)',java:'(y%4==0 && y%100!=0) || (y%400==0)'}},
        {input:'1900', expected:'KHONG RUNG', hint:''},
        {input:'2000', expected:'RUNG', hint:''},
        {input:'2023', expected:'KHONG RUNG', hint:''}
      ]
    },
    { id:'ex4', title:'Tam giác vuông', points:20,
      desc:'Nhập 3 số nguyên a, b, c. In "YES" nếu là 3 cạnh tam giác vuông, "NO" nếu không.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    long long a[3];
    cin >> a[0] >> a[1] >> a[2];
    // Kiểm tra tam giác vuông
    
    return 0;
}`,
      tests:[
        {input:'3 4 5', expected:'YES', hint:{cpp:'Sắp xếp 3 số, kiểm tra a[0]²+a[1]²==a[2]²',python:'Sắp xếp 3 số bằng sort(), kiểm tra a[0]**2 + a[1]**2 == a[2]**2',java:'Sắp xếp 3 số bằng Arrays.sort, kiểm tra a[0]*a[0] + a[1]*a[1] == a[2]*a[2]'}},
        {input:'5 3 4', expected:'YES', hint:''},
        {input:'1 2 3', expected:'NO', hint:''},
        {input:'5 12 13', expected:'YES', hint:''}
      ]
    },
    { id:'ex5', title:'Toán tử logic', points:15,
      desc:'Nhập số nguyên n. In "THOA MAN" nếu 10 ≤ n ≤ 100 và n chia hết cho 3, ngược lại in "KHONG THOA MAN".',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Kiểm tra điều kiện
    
    return 0;
}`,
      tests:[
        {input:'15', expected:'THOA MAN', hint:{cpp:'n>=10 && n<=100 && n%3==0',python:'n>=10 and n<=100 and n%3==0 (logic viết bằng chữ)',java:'n>=10 && n<=100 && n%3==0'}},
        {input:'5', expected:'KHONG THOA MAN', hint:''},
        {input:'102', expected:'KHONG THOA MAN', hint:''},
        {input:'99', expected:'THOA MAN', hint:''}
      ]
    }
  ]
};
