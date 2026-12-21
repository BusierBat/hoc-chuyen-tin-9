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
  ],  "2.3": [
    { id:'ex1', title:'Ép kiểu int sang double', points:15,
      desc:'Nhập 1 số nguyên <code>n</code>. In ra <code>n</code> chuyển sang số thực <code>double</code> với 2 chữ số thập phân.',
      starterCode:`#include <iostream>
#include <iomanip>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Ép kiểu n sang double và in ra 2 chữ số thập phân

    return 0;
}`,
      tests:[{input:'5', expected:'5.00', hint:{cpp:'cout << fixed << setprecision(2) << (double)n;',python:'print(f"{float(n):.2f}")',java:'System.out.printf("%.2f\n", (double)n);'}}]
    },
  ],
  "2.4": [
    { id:'ex1', title:'Hằng số và enum', points:20,
      desc:'Khai báo hằng <code>MAX</code> = 100 và enum <code>Thang</code> {HAI, BA, BON}. In ra <code>MAX + Thang::BA</code>.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    // Dùng hằng số và enum
    const int MAX = 100;
    enum Thang { HAI, BA, BON };

    return 0;
}`,
      tests:[{input:'', expected:'101', hint:{cpp:'cout << MAX + (int)Thang::BA;',python:'MAX = 100; print(MAX + 1)',java:'final int MAX = 100; System.out.println(MAX + 1);'}}]
    },
  ],
  "2.5": [
    { id:'ex1', title:'Toán tử dịch bit', points:20,
      desc:'Nhập n. In ra 2 dòng:<br>Dòng 1: n dịch trái 1 bit (n << 1)<br>Dòng 2: n dịch phải 1 bit (n >> 1).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Dùng toán tử dịch bit << và >>

    return 0;
}`,
      tests:[{input:'5', expected:'10\n2', hint:{cpp:'cout << (n << 1) << endl << (n >> 1);',python:'print(n << 1) rồi print(n >> 1)',java:'System.out.println(n << 1); System.out.println(n >> 1);'}}]
    },
  ],
  "2.6": [
    { id:'ex1', title:'Tổng kết chương 2', points:25,
      desc:'Nhập 2 số nguyên a, b. In ra 4 dòng: tổng, hiệu, tích, thương (chia nguyên).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a, b;
    cin >> a >> b;
    // Tính và in 4 phép toán, mỗi giá trị 1 dòng

    return 0;
}`,
      tests:[{input:'10 3', expected:'13\n7\n30\n3', hint:{cpp:'cout << a+b << "\n" << a-b << "\n" << a*b << "\n" << a/b;',python:'print(a+b); print(a-b); print(a*b); print(a//b)',java:'System.out.println(a+b); System.out.println(a-b); System.out.println(a*b); System.out.println(a/b);'}}]
    },
  ],
  "3.1": [
    { id:'ex1', title:'if cơ bản', points:15,
      desc:'Nhập n. In ra "DUONG" nếu n > 0.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Dùng if kiểm tra n > 0

    return 0;
}`,
      tests:[{input:'7', expected:'DUONG', hint:{cpp:'if (n > 0) cout << "DUONG";',python:'if n > 0: print("DUONG")',java:'if (n > 0) System.out.println("DUONG");'}}]
    },
  ],
  "3.2": [
    { id:'ex1', title:'if-else', points:15,
      desc:'Nhập n. In "DUONG" nếu n > 0, ngược lại in "KHONG DUONG".',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Dùng if-else

    return 0;
}`,
      tests:[{input:'7', expected:'DUONG', hint:{cpp:'if (n > 0) cout << "DUONG"; else cout << "KHONG DUONG";',python:'if n > 0: print("DUONG") else: print("KHONG DUONG")',java:'if (n > 0) System.out.println("DUONG"); else System.out.println("KHONG DUONG");'}},{input:'-3', expected:'KHONG DUONG', hint:''}]
    },
  ],
  "3.3": [
    { id:'ex1', title:'if-else-if ladder', points:20,
      desc:'Nhập điểm (0-10). In "YEU" nếu <5, "TRUNG BINH" nếu <7, "KHA" nếu <9, "GIOI" nếu >=9.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int diem;
    cin >> diem;
    // Dùng if-else-if

    return 0;
}`,
      tests:[{input:'4', expected:'YEU', hint:''}, {input:'8', expected:'KHA', hint:''}, {input:'9', expected:'GIOI', hint:''}]}
  ],
  "3.4": [
    { id:'ex1', title:'switch-case', points:20,
      desc:'Nhập tháng (1-12). In số ngày trong tháng (không tính năm nhuận): 28 cho tháng 2, 30 cho 4,6,9,11, 31 cho các tháng khác.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int thang;
    cin >> thang;
    // Dùng switch-case

    return 0;
}`,
      tests:[{input:'2', expected:'28', hint:''}, {input:'4', expected:'30', hint:''}, {input:'7', expected:'31', hint:''}]}
  ],
  "3.5": [
    { id:'ex1', title:'Toán tử 3 ngôi', points:15,
      desc:'Nhập a, b. In ra số lớn hơn trong 2 số dùng toán tử 3 ngôi.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a, b;
    cin >> a >> b;
    // Dùng toán tử 3 ngoi (?:)

    return 0;
}`,
      tests:[{input:'3 8', expected:'8', hint:{cpp:'int max = (a > b) ? a : b; cout << max;',python:'max = a if a > b else b; print(max)',java:'int max = (a > b) ? a : b; System.out.println(max);'}}] }
  ],
  "3.6": [
    { id:'ex1', title:'Tổng kết chương 3', points:25,
      desc:'Nhập 3 số nguyên a, b, c. In ra số lớn nhất among them.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a, b, c;
    cin >> a >> b >> c;
    // Tìm max của 3 số

    return 0;
}`,
      tests:[{input:'3 8 5', expected:'8', hint:{cpp:'int m = a; if (b > m) m = b; if (c > m) m = c; cout << m;',python:'print(max(a,b,c))',java:'int m = Math.max(a, Math.max(b, c)); System.out.println(m);'}}] }
  ],
  "4.1": [
    { id:'ex1', title:'Vòng lặp for', points:15,
      desc:'Nhập n. In ra 1..n mỗi số 1 dòng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Dùng for in 1..n

    return 0;
}`,
      tests:[{input:'5', expected:'1\n2\n3\n4\n5', hint:{cpp:'for (int i = 1; i <= n; i++) cout << i << endl;',python:'for i in range(1, n+1): print(i)',java:'for (int i = 1; i <= n; i++) System.out.println(i);'}}] }
  ],
  "4.2": [
    { id:'ex1', title:'Vòng lặp while', points:15,
      desc:'Nhập n. In ra n, n-1, ..., 1 mỗi số 1 dòng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Dùng while

    return 0;
}`,
      tests:[{input:'5', expected:'5\n4\n3\n2\n1', hint:{cpp:'while (n >= 1) { cout << n << endl; n--; }',python:'while n >= 1: print(n); n -= 1',java:'while (n >= 1) { System.out.println(n); n--; }'}}] }
  ],
  "4.3": [
    { id:'ex1', title:'Vòng lặp do-while', points:15,
      desc:'Nhập các số nguyên, in ra từng số. Dừng lại khi nhập 0 (không in 0).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int x;
    // Dùng do-while, doc vao x, in x neu x != 0

    return 0;
}`,
      tests:[{input:'3\n7\n0', expected:'3\n7', hint:{cpp:'do { cin >> x; if (x != 0) cout << x << endl; } while (x != 0);',python:'while True: x = int(input()); if x == 0: break; print(x)',java:'do { x = sc.nextInt(); if (x != 0) System.out.println(x); } while (x != 0);'}}] }
  ],
  "4.4": [
    { id:'ex1', title:'Vòng lặp lồng nhau', points:20,
      desc:'Nhập n. In tam giác sao: dòng i có i dấu sao.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Hai vong lap trong nhau

    return 0;
}`,
      tests:[{input:'4', expected:'*\n**\n***\n****', hint:{cpp:'for i in 1..n: for j in 1..i: cout << "*"; cout << endl;',python:'for i in range(1,n+1): print("*" * i)',java:'for i=1..n: print "*"*i'}}] }
  ],
  "4.5": [
    { id:'ex1', title:'break & continue', points:20,
      desc:'Nhập n số nguyên (không biết trước số lượng, dừng khi nhập -1). In ra tổng các số chẵn đã nhập.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int x, sum = 0;
    // Dùng while true, break neu x == -1, continue neu x le

    return 0;
}`,
      tests:[{input:'2\n3\n4\n-1', expected:'6', hint:{cpp:'while(true){ cin >> x; if (x == -1) break; if (x%2 == 0) sum += x; } cout << sum;',python:'while True: x=int(input()); if x==-1: break; if x%2==0: sum+=x; print(sum)',java:'while(true){ x=sc.nextInt(); if(x==-1) break; if(x%2==0) sum+=x; } System.out.println(sum);'}}] }
  ],
  "4.6": [
    { id:'ex1', title:'Tổng kết chương 4', points:25,
      desc:'Nhập n. In ra tất cả số nguyên tố từ 2 đến n, mỗi số 1 dòng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    // Duyet i tu 2 den n, kiem tra nguyen to

    return 0;
}`,
      tests:[{input:'10', expected:'2\n3\n5\n7', hint:{cpp:'for (int i = 2; i <= n; i++) { bool nt = true; for (int j = 2; j*j <= i; j++) if (i%j == 0) nt = false; if (nt) cout << i << endl; }',python:'for i in range(2,n+1): ... print(i)',java:'...'}}] }
  ],
  "5.1": [
    { id:'ex1', title:'Mảng 1 chiều', points:20,
      desc:'Nhập n, rồi n số nguyên. In ra mảng vừa nhập, mỗi số cách nhau bằng khoảng trắng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    // Doc n so vao mang

    return 0;
}`,
      tests:[{input:'5\n1 2 3 4 5', expected:'1 2 3 4 5', hint:{cpp:'for (int i = 0; i < n; i++) cin >> a[i]; for (...) cout << a[i] << " ";',python:'a = list(map(int, input().split())); print(*a)',java:'for (...) a[i] = sc.nextInt(); System.out.println(String.join(" ", ...));'}}] }
  ],
  "5.2": [
    { id:'ex1', title:'Duyệt mảng & tìm kiếm', points:20,
      desc:'Nhập n, n số nguyên, rồi x. In "CO" nếu x có trong mảng, "KHONG" nếu không.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000], x;
    cin >> n;
    // Doc mang, doc x, kiem tra x co trong mang khong

    return 0;
}`,
      tests:[{input:'5\n1 2 3 4 5\n3', expected:'CO', hint:''}, {input:'4\n10 20 30 40\n7', expected:'KHONG', hint:''}]}
  ],
  "5.3": [
    { id:'ex1', title:'Min/Max & đếm', points:20,
      desc:'Nhập n, n số nguyên. In ra giá trị lớn nhất của mảng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    // Doc mang, tim max

    return 0;
}`,
      tests:[{input:'5\n3 9 1 7 5', expected:'9', hint:{cpp:'int mx = a[0]; for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i]; cout << mx;',python:'print(max(a))',java:'int mx = a[0]; ... System.out.println(mx);'}}] }
  ],
  "5.4": [
    { id:'ex1', title:'Mảng 2 chiều', points:25,
      desc:'Nhập n, m, rồi ma trận n x m. In ra tổng tất cả các phần tử.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, m, a[100][100];
    cin >> n >> m;
    // Doc ma tran, tinh tong

    return 0;
}`,
      tests:[{input:'2 3\n1 2 3\n4 5 6', expected:'21', hint:''}]}
  ],
  "5.5": [
    { id:'ex1', title:'Sắp xếp mảng', points:25,
      desc:'Nhập n, n số nguyên. In ra mảng sau khi sắp xếp tăng dần.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    // Doc mang, sap xep, in

    return 0;
}`,
      tests:[{input:'5\n5 2 8 1 3', expected:'1 2 3 5 8', hint:{cpp:'sort(a, a + n); for (...) cout << a[i] << " ";',python:'a.sort(); print(*a)',java:'Arrays.sort(a);'}}] }
  ],
  "5.6": [
    { id:'ex1', title:'Tổng kết chương 5', points:25,
      desc:'Nhập n, n số nguyên. In ra số lần xuất hiện của giá trị lớn nhất trong mảng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    // Doc mang, tim max, dem so lan max xuat hien

    return 0;
}`,
      tests:[{input:'6\n3 9 1 9 7 9', expected:'3', hint:''}]}
  ],
  "6.1": [
    { id:'ex1', title:'String cơ bản', points:15,
      desc:'Nhập 1 xâu s. In ra độ dài của xâu.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

int main(){
    string s;
    cin >> s;
    // In do dai xau

    return 0;
}`,
      tests:[{input:'Xinchao', expected:'7', hint:{cpp:'cout << s.length();',python:'print(len(s))',java:'System.out.println(s.length());'}}] }
  ],
  "6.2": [
    { id:'ex1', title:'Hàm string thường dùng', points:20,
      desc:'Nhập xâu s. In xâu ngược lại.',
      starterCode:`#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main(){
    string s;
    cin >> s;
    // Dao nguoc xau

    return 0;
}`,
      tests:[{input:'chao', expected:'oahc', hint:{cpp:'reverse(s.begin(), s.end()); cout << s;',python:'print(s[::-1])',java:'System.out.println(new StringBuilder(s).reverse());'}}] }
  ],
  "6.3": [
    { id:'ex1', title:'Duyệt & tìm kiếm trong string', points:20,
      desc:'Nhập xâu s và ký tự c. In số lần c xuất hiện trong s.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

int main(){
    string s; char c;
    cin >> s >> c;
    // Duyet xau dem so lan c xuat hien

    return 0;
}`,
      tests:[{input:'banana a', expected:'3', hint:''}]}
  ],
  "6.4": [
    { id:'ex1', title:'Xâu con & prefix', points:20,
      desc:'Nhập 2 xâu s, t. Kiểm tra t có phải là xâu con của s không. In "CO" hoac "KHONG".',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

int main(){
    string s, t;
    cin >> s >> t;
    // Kiem tra s.find(t) != string::npos

    return 0;
}`,
      tests:[{input:'chao mung chao', expected:'CO', hint:{cpp:'if (s.find(t) != string::npos) cout << "CO"; else cout << "KHONG";',python:'print("CO" if t in s else "KHONG")',java:'if (s.contains(t)) System.out.println("CO"); else System.out.println("KHONG");'}},{input:'abc def', expected:'KHONG', hint:''}]}
  ],
  "6.5": [
    { id:'ex1', title:'Xâu con & prefix', points:20,
      desc:'Nhập xâu s. In ra xâu con bắt đầu từ ký tự thứ 2 đến hết.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

int main(){
    string s;
    cin >> s;
    // In xau con tu ky tu thu 2

    return 0;
}`,
      tests:[{input:'chao', expected:'hao', hint:{cpp:'cout << s.substr(1);',python:'print(s[1:])',java:'System.out.println(s.substring(1));'}}] }
  ],
  "6.6": [
    { id:'ex1', title:'Tổng kết chương 6', points:25,
      desc:'Nhập xâu s. Dem so tu trong xau (cac tu cach nhau boi khoang trang).',
      starterCode:`#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main(){
    string s;
    getline(cin, s);
    // Dem so tu

    return 0;
}`,
      tests:[{input:'Xin chao Viet Nam', expected:'4', hint:''}]}
  ],
  "7.1": [
    { id:'ex1', title:'Hàm cơ bản', points:20,
      desc:'Viết ham tinh tong 2 so nguyen va in ra ket qua.',
      starterCode:`#include <iostream>
using namespace std;

int tong(int a, int b){
    return a + b;
}

int main(){
    int a, b;
    cin >> a >> b;
    // Goi ham tong va in ket qua

    return 0;
}`,
      tests:[{input:'3 5', expected:'8', hint:{cpp:'cout << tong(a, b);',python:'def tong(a,b): return a+b; print(tong(a,b))',java:'static int tong(int a,int b){return a+b;} System.out.println(tong(a,b));'}}] }
  ],
  "7.2": [
    { id:'ex1', title:'Hàm với tham chiếu', points:20,
      desc:'Viết ham hoan doi 2 so nguyen dung tham chiếu, sau đó in 2 số.',
      starterCode:`#include <iostream>
using namespace std;

void hoanDoi(int &a, int &b){
    int t = a; a = b; b = t;
}

int main(){
    int a, b;
    cin >> a >> b;
    hoanDoi(a, b);
    // In a, b sau khi hoan doi

    return 0;
}`,
      tests:[{input:'3 5', expected:'5 3', hint:''}]}
  ],
  "7.3": [
    { id:'ex1', title:'Tham trị vs tham chiếu', points:20,
      desc:'Nhập a, b. Gọi hàm thử thay đổi a (truyền bằng giá trị) rồi in a để thấy a không đổi.',
      starterCode:`#include <iostream>
using namespace std;

void thayDoi(int x){
    x = 999;
}

int main(){
    int a;
    cin >> a;
    thayDoi(a);
    // In a

    return 0;
}`,
      tests:[{input:'7', expected:'7', hint:''}]}
  ],
  "7.4": [
    { id:'ex1', title:'Hàm trả về mảng/struct', points:25,
      desc:'Viết ham tra ve tong cac phan tu cua mang.',
      starterCode:`#include <iostream>
using namespace std;

int tongMang(int a[], int n){
    int s = 0;
    // Tinh tong

    return s;
}

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // In tongMang(a, n)

    return 0;
}`,
      tests:[{input:'4\n1 2 3 4', expected:'10', hint:''}]}
  ],
  "7.5": [
    { id:'ex1', title:'Hàm đệ quy đơn giản', points:25,
      desc:'Viết ham giai thừa de quy. Nhap n, in n!.',
      starterCode:`#include <iostream>
using namespace std;

long long giaithua(int n){
    // De quy

    return 1;
}

int main(){
    int n;
    cin >> n;
    cout << giaithua(n);

    return 0;
}`,
      tests:[{input:'5', expected:'120', hint:{cpp:'if (n <= 1) return 1; return n * giaithua(n-1);',python:'def gt(n): return 1 if n<=1 else n*gt(n-1)',java:'if (n <= 1) return 1; return n * giaithua(n-1);'}}] }
  ],
  "7.6": [
    { id:'ex1', title:'Tổng kết chương 7', points:25,
      desc:'Viết ham kiem tra so nguyen to tra ve bool. Nhap n, in "LA SNT" hoac "KHONG LA SNT".',
      starterCode:`#include <iostream>
using namespace std;

bool laNguyenTo(int n){
    // Kiem tra nguyen to

    return true;
}

int main(){
    int n;
    cin >> n;
    if (laNguyenTo(n)) cout << "LA SNT";
    else cout << "KHONG LA SNT";

    return 0;
}`,
      tests:[{input:'7', expected:'LA SNT', hint:''}, {input:'10', expected:'KHONG LA SNT', hint:''}]}
  ],
  "8.1": [
    { id:'ex1', title:'Con trỏ cơ bản', points:20,
      desc:'Nhập a. Dùng con trỏ in ra giá trị của a.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a;
    cin >> a;
    int *p = &a;
    // Dung con tro p in ra gia tri a

    return 0;
}`,
      tests:[{input:'42', expected:'42', hint:{cpp:'cout << *p;',python:'print(a)',java:'System.out.println(a);'}}] }
  ],
  "8.2": [
    { id:'ex1', title:'Tham chiếu', points:20,
      desc:'Nhập a. Tạo tham chiếu ref đến a, dùng ref để gán a = 100, in ra a.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a;
    cin >> a;
    int &ref = a;
    // Dung ref de gan a = 100

    return 0;
}`,
      tests:[{input:'7', expected:'100', hint:''}]}
  ],
  "8.3": [
    { id:'ex1', title:'Con trỏ và mảng', points:20,
      desc:'Nhập n, n số. Dùng con trỏ duyệt mảng và in tổng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // Dung con tro duyet mang tinh tong

    return 0;
}`,
      tests:[{input:'3\n1 2 3', expected:'6', hint:''}]}
  ],
  "8.4": [
    { id:'ex1', title:'Cấp phát động', points:25,
      desc:'Nhập n, cấp phát mảng động n số nguyên, nhập rồi in lại mảng.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n;
    cin >> n;
    int *a = new int[n];
    for (int i = 0; i < n; i++) cin >> a[i];
    // In mang a

    return 0;
}`,
      tests:[{input:'3\n10 20 30', expected:'10 20 30', hint:''}]}
  ],
  "8.5": [
    { id:'ex1', title:'Tổng kết chương 8', points:25,
      desc:'Nhập 2 số a, b. Hoán đổi bằng con trỏ, in 2 số sau khi hoán đổi.',
      starterCode:`#include <iostream>
using namespace std;

void swapPtr(int *x, int *y){
    int t = *x; *x = *y; *y = t;
}

int main(){
    int a, b;
    cin >> a >> b;
    swapPtr(&a, &b);
    // In a, b

    return 0;
}`,
      tests:[{input:'3 5', expected:'5 3', hint:''}]}
  ],
  "9.1": [
    { id:'ex1', title:'Struct', points:20,
      desc:'Khai bao struct SinhVien {string ten; int tuoi;}. Nhap thong tin 1 sv, in ra.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

struct SinhVien {
    string ten;
    int tuoi;
};

int main(){
    SinhVien sv;
    // Nhap sv.ten, sv.tuoi

    return 0;
}`,
      tests:[{input:'Nguyen Van A\n20', expected:'Ten: Nguyen Van A, Tuoi: 20', hint:''}]}
  ],
  "9.2": [
    { id:'ex1', title:'Truy cap struct', points:20,
      desc:'Nhap 2 diem (x, y). Tinh khoang cachManhattan = |x1-x2| + |y1-y2|.',
      starterCode:`#include <iostream>
#include <cmath>
using namespace std;

struct Diem { int x, y; };

int main(){
    Diem a, b;
    cin >> a.x >> a.y >> b.x >> b.y;
    // Tinh khoang cach Manhattan

    return 0;
}`,
      tests:[{input:'0 0\n3 4', expected:'7', hint:''}]}
  ],
  "9.3": [
    { id:'ex1', title:'Mang struct', points:25,
      desc:'Nhap n, n sinh vien (ten, tuoi). In ten sinh vien tuoi lon nhat.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

struct SinhVien { string ten; int tuoi; };

int main(){
    int n; SinhVien sv[1000];
    cin >> n;
    // Nhap mang sv, tim tuoi lon nhat

    return 0;
}`,
      tests:[{input:'3\nA 20\nB 22\nC 19', expected:'B', hint:''}]}
  ],
  "9.4": [
    { id:'ex1', title:'Pair', points:20,
      desc:'Nhap 2 cap so (a, b) va (c, d). In tong: (a+c, b+d).',
      starterCode:`#include <iostream>
#include <utility>
using namespace std;

int main(){
    pair<int,int> p1, p2;
    cin >> p1.first >> p1.second >> p2.first >> p2.second;
    // In (p1.first + p2.first, p1.second + p2.second)

    return 0;
}`,
      tests:[{input:'1 2\n3 4', expected:'4 6', hint:''}]}
  ],
  "9.5": [
    { id:'ex1', title:'Tong ket chuong 9', points:25,
      desc:'Nhap n, n sinh vien (ten, diem). In ten sinh vien co diem cao nhat.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

struct SV { string ten; double diem; };

int main(){
    int n; SV sv[1000];
    cin >> n;
    // Nhap, tim diem cao nhat, in ten

    return 0;
}`,
      tests:[{input:'3\nA 8.5\nB 9.2\nC 7.0', expected:'B', hint:''}]}
  ],
  "10.1": [
    { id:'ex1', title:'vector cơ bản', points:20,
      desc:'Nhap n, n so. Dung vector luu va in tong.',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

int main(){
    int n; cin >> n;
    vector<int> a(n);
    // Nhap va tinh tong

    return 0;
}`,
      tests:[{input:'4\n1 2 3 4', expected:'10', hint:{cpp:'for (...) cin >> a[i]; int s=0; for (int x : a) s += x; cout << s;',python:'print(sum(a))',java:'...'}}] }
  ],
  "10.2": [
    { id:'ex1', title:'vector push_back', points:20,
      desc:'Doc cac so nguyen cho khi gap 0 thi dung. In so luong so da doc (khong tinh 0).',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

int main(){
    vector<int> a;
    int x;
    // Doc x, neu x != 0 thi a.push_back(x)

    return 0;
}`,
      tests:[{input:'5\n3\n8\n0', expected:'2', hint:''}]}
  ],
  "10.3": [
    { id:'ex1', title:'stack', points:20,
      desc:'Nhap xau ngoac. Kiem tra xau ngoac co dung khong dung stack.',
      starterCode:`#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main(){
    string s; cin >> s;
    stack<char> st;
    // Duyet s, kiem tra ngoac dung

    return 0;
}`,
      tests:[{input:'(())', expected:'DUNG', hint:''}, {input:'(()', expected:'SAI', hint:''}]}
  ],
  "10.4": [
    { id:'ex1', title:'queue', points:20,
      desc:'Nhap n, n so. Dung queue de in lai theo thu tu vua nhap.',
      starterCode:`#include <iostream>
#include <queue>
using namespace std;

int main(){
    int n; cin >> n;
    queue<int> q;
    // Nhap vao queue, sau do pop ra in

    return 0;
}`,
      tests:[{input:'3\n10 20 30', expected:'10 20 30', hint:''}]}
  ],
  "10.5": [
    { id:'ex1', title:'deque', points:20,
      desc:'Nhap n, n so. Dung deque: push vao dau va cuoi, in ra.',
      starterCode:`#include <iostream>
#include <deque>
using namespace std;

int main(){
    int n; cin >> n;
    deque<int> dq;
    // Dung push_front va push_back

    return 0;
}`,
      tests:[{input:'3\n1 2 3', expected:'3 2 1', hint:''}]}
  ],
  "10.6": [
    { id:'ex1', title:'Tong ket chuong 10', points:25,
      desc:'Nhap n, n so. Dung stack de dao nguoc day so va in ra.',
      starterCode:`#include <iostream>
#include <stack>
using namespace std;

int main(){
    int n; cin >> n;
    stack<int> st;
    // Push nhung so vao stack, pop ra in

    return 0;
}`,
      tests:[{input:'4\n1 2 3 4', expected:'4 3 2 1', hint:''}]}
  ],
  "11.1": [
    { id:'ex1', title:'set', points:20,
      desc:'Nhap n, n so. In so phan biet (so luong gia tri khac nhau).',
      starterCode:`#include <iostream>
#include <set>
using namespace std;

int main(){
    int n; cin >> n;
    set<int> se;
    // Nhap vao set

    return 0;
}`,
      tests:[{input:'5\n1 2 2 3 1', expected:'3', hint:{cpp:'se.insert(x); cout << se.size();',python:'print(len(set(a)))',java:'Set<Integer> se = new HashSet<>();'}}] }
  ],
  "11.2": [
    { id:'ex1', title:'map dem tan suat', points:20,
      desc:'Nhap xau s. Dem tan suat cac ky tu va in ra ky tu xuat hien nhieu nhat.',
      starterCode:`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main(){
    string s; cin >> s;
    map<char,int> mp;
    // Dem tan suat

    return 0;
}`,
      tests:[{input:'banana', expected:'a', hint:''}]}
  ],
  "11.3": [
    { id:'ex1', title:'multiset', points:20,
      desc:'Nhap n, n so. In so lan xuat hien cua gia tri x (x duoc nhap cuoi cung).',
      starterCode:`#include <iostream>
#include <set>
using namespace std;

int main(){
    int n; cin >> n;
    multiset<int> ms;
    int x;
    // Nhap n so vao ms, nhap x, in ms.count(x)

    return 0;
}`,
      tests:[{input:'5\n1 2 2 3 2\n2', expected:'3', hint:''}]}
  ],
  "11.4": [
    { id:'ex1', title:'priority_queue', points:20,
      desc:'Nhap n, n so. In ra so lon nhat dung priority_queue.',
      starterCode:`#include <iostream>
#include <queue>
using namespace std;

int main(){
    int n; cin >> n;
    priority_queue<int> pq;
    // Push vao pq, in pq.top()

    return 0;
}`,
      tests:[{input:'4\n5 1 9 3', expected:'9', hint:''}]}
  ],
  "11.5": [
    { id:'ex1', title:'map luu tru', points:20,
      desc:'Nhap n cau lenh: "ten diem" hoac "tim ten". In diem cua ten tim kiem.',
      starterCode:`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main(){
    int n; cin >> n;
    map<string,int> diem;
    // Xu ly n cau lenh

    return 0;
}`,
      tests:[{input:'3\ntim A\nthem A 10\ntim A', expected:'10', hint:''}]}
  ],
  "11.6": [
    { id:'ex1', title:'Tong ket chuong 11', points:25,
      desc:'Nhap n, n so. In cac so sap xep giam dan (dung set hoac priority_queue).',
      starterCode:`#include <iostream>
#include <set>
using namespace std;

int main(){
    int n; cin >> n;
    set<int, greater<int>> se;
    // Nhap vao set, in ra

    return 0;
}`,
      tests:[{input:'4\n3 1 4 2', expected:'4 3 2 1', hint:''}]}
  ],
  "12.1": [
    { id:'ex1', title:'Sap xep chon', points:20,
      desc:'Nhap n, n so. Sap xep tang dan sap xep chon (selection sort) va in.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // Sap xep chon

    return 0;
}`,
      tests:[{input:'5\n5 2 8 1 3', expected:'1 2 3 5 8', hint:''}]}
  ],
  "12.2": [
    { id:'ex1', title:'Sap xep noi bot', points:20,
      desc:'Nhap n, n so. Sap xep tang dan noi bot va in.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // Sap xep noi bot

    return 0;
}`,
      tests:[{input:'4\n4 3 2 1', expected:'1 2 3 4', hint:''}]}
  ],
  "12.3": [
    { id:'ex1', title:'Tim kiem tuyen tinh', points:15,
      desc:'Nhap n, n so, roi x. Tim x trong mang, in vi tri (bat dau tu 0) hoac -1.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000], x;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    cin >> x;
    // Tim x, in vi tri

    return 0;
}`,
      tests:[{input:'5\n10 20 30 40 50\n30', expected:'2', hint:''}]}
  ],
  "12.4": [
    { id:'ex1', title:'Tim kiem nhi phan', points:20,
      desc:'Nhap n (mang da sap xep), n so, roi x. Tim x bang tim kiem nhi phan, in vi tri hoac -1.',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000], x;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    cin >> x;
    // Tim kiem nhi phan

    return 0;
}`,
      tests:[{input:'5\n1 3 5 7 9\n7', expected:'3', hint:''}]}
  ],
  "12.5": [
    { id:'ex1', title:'sort cua STL', points:15,
      desc:'Nhap n, n so. Dung sort de sap xep tang dan va in.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a, a + n);
    // In mang

    return 0;
}`,
      tests:[{input:'3\n3 1 2', expected:'1 2 3', hint:''}]}
  ],
  "12.6": [
    { id:'ex1', title:'Tong ket chuong 12', points:25,
      desc:'Nhap n, n so. Dem so cap (i, j) co i < j va a[i] > a[j] (so cap dao nguoc).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // Dem cap dao nguoc

    return 0;
}`,
      tests:[{input:'4\n2 4 1 3', expected:'3', hint:''}]}
  ],
  "13.1": [
    { id:'ex1', title:'De quy co so', points:25,
      desc:'Viet ham de quy tinh tong 1..n. Nhap n, in tong.',
      starterCode:`#include <iostream>
using namespace std;

int tong(int n){
    // De quy: neu n <= 1 tra ve 1, nguoc lai tra ve n + tong(n-1)

    return 1;
}

int main(){
    int n; cin >> n;
    cout << tong(n);

    return 0;
}`,
      tests:[{input:'5', expected:'15', hint:{cpp:'if (n <= 1) return 1; return n + tong(n-1);',python:'def tong(n): return 1 if n<=1 else n+tong(n-1)',java:'if (n <= 1) return 1; return n + tong(n-1);'}}] }
  ],
  "13.2": [
    { id:'ex1', title:'De quy giai thua', points:25,
      desc:'Viet ham de quy tinh n!. Nhap n, in n!.',
      starterCode:`#include <iostream>
using namespace std;

long long gt(int n){
    // De quy

    return 1;
}

int main(){
    int n; cin >> n;
    cout << gt(n);

    return 0;
}`,
      tests:[{input:'5', expected:'120', hint:''}]}
  ],
  "13.3": [
    { id:'ex1', title:'De quy fibonacci', points:25,
      desc:'Viet ham de quy tinh so Fibonacci thu n. In f(n).',
      starterCode:`#include <iostream>
using namespace std;

int fib(int n){
    // De quy

    return 0;
}

int main(){
    int n; cin >> n;
    cout << fib(n);

    return 0;
}`,
      tests:[{input:'6', expected:'8', hint:{cpp:'if (n <= 1) return n; return fib(n-1) + fib(n-2);',python:'def fib(n): return n if n<=1 else fib(n-1)+fib(n-2)',java:'if (n <= 1) return n; return fib(n-1)+fib(n-2);'}}] }
  ],
  "13.4": [
    { id:'ex1', title:'De quy tinh luy thua', points:25,
      desc:'Viet ham de quy tinh a^b. Nhap a, b, in ket qua.',
      starterCode:`#include <iostream>
using namespace std;

long long luyThua(int a, int b){
    // De quy

    return 1;
}

int main(){
    int a, b; cin >> a >> b;
    cout << luyThua(a, b);

    return 0;
}`,
      tests:[{input:'2 10', expected:'1024', hint:''}]}
  ],
  "13.5": [
    { id:'ex1', title:'De quy in dao nguoc', points:20,
      desc:'Nhap xau s. Dung de quy in xau nguoc lai.',
      starterCode:`#include <iostream>
#include <string>
using namespace std;

void inDaoNguoc(string s){
    // De quy

}

int main(){
    string s; cin >> s;
    inDaoNguoc(s);

    return 0;
}`,
      tests:[{input:'chao', expected:'oahc', hint:''}]}
  ],
  "13.6": [
    { id:'ex1', title:'Tong ket chuong 13', points:25,
      desc:'Viet ham de quy dem so chu so cua n. Nhap n, in so chu so.',
      starterCode:`#include <iostream>
using namespace std;

int demChuSo(int n){
    // De quy

    return 1;
}

int main(){
    int n; cin >> n;
    cout << demChuSo(n);

    return 0;
}`,
      tests:[{input:'12345', expected:'5', hint:''}]}
  ],
  "14.1": [
    { id:'ex1', title:'Quy hoach co ban: fibonacci DP', points:25,
      desc:'Tinh Fibonacci thu n dung mang luu tru (top-down hoac bottom-up). In f(n).',
      starterCode:`#include <iostream>
using namespace std;

int f[100];

int fib(int n){
    // DP

    return 0;
}

int main(){
    int n; cin >> n;
    cout << fib(n);

    return 0;
}`,
      tests:[{input:'10', expected:'55', hint:''}]}
  ],
  "14.2": [
    { id:'ex1', title:'DP tong cong don', points:25,
      desc:'Nhap n, n so. Tim tong lon nhat cua 1 day con lien ke (Kadane).',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // Kadane

    return 0;
}`,
      tests:[{input:'5\n-2 1 -3 4 -1', expected:'4', hint:''}]}
  ],
  "14.3": [
    { id:'ex1', title:'DP cai tui co ban', points:30,
      desc:'Nhap n, trong luong W, n do vat (trong luong, gia tri). Tim gia tri lon nhat co the lay.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, W; cin >> n >> W;
    int w[100], v[100];
    // Nhap cac do vat

    return 0;
}`,
      tests:[{input:'3 50\n10 60\n20 100\n30 120', expected:'220', hint:''}]}
  ],
  "14.4": [
    { id:'ex1', title:'DP duong di ngan nhat tren ma tran', points:30,
      desc:'Nhap n, m, ma tran n x m. Tim tong nho nhat duong di tu goc trai tren den goc phai duoi (chi di xuong hoac sang phai).',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, m, a[100][100];
    cin >> n >> m;
    // Nhap ma tran, DP

    return 0;
}`,
      tests:[{input:'3 3\n1 3 1\n1 5 1\n4 2 1', expected:'7', hint:''}]}
  ],
  "14.5": [
    { id:'ex1', title:'DP xau con chung dai nhat', points:30,
      desc:'Nhap 2 xau s, t. Tim do dai xau con chung dai nhat (LCS).',
      starterCode:`#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main(){
    string s, t; cin >> s >> t;
    // DP LCS

    return 0;
}`,
      tests:[{input:'abcde\nace', expected:'3', hint:''}]}
  ],
  "14.6": [
    { id:'ex1', title:'Tong ket chuong 14', points:25,
      desc:'Nhap n. Tim so buoc it nhat de giam n ve 1 (moi buoc: neu chia het 2 thi /2, neu chia het 3 thi /3, luon co the -1).',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n; cin >> n;
    int dp[1000001];
    // DP

    return 0;
}`,
      tests:[{input:'10', expected:'3', hint:''}]}
  ],
  "15.1": [
    { id:'ex1', title:'DP mang con tang dai nhat', points:30,
      desc:'Nhap n, n so. Tim do dai day con tang dai nhat (LIS).',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // DP LIS

    return 0;
}`,
      tests:[{input:'6\n10 22 9 33 21 50', expected:'4', hint:''}]}
  ],
  "15.2": [
    { id:'ex1', title:'DP tong con', points:25,
      desc:'Nhap n, n so, roi x. Kiem tra co tap con nao co tong bang x khong. In "CO" hoac "KHONG".',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

int main(){
    int n, x; cin >> n >> x;
    vector<int> a(n);
    // Nhap, DP subset sum

    return 0;
}`,
      tests:[{input:'4 9\n3 34 4 12', expected:'CO', hint:''}, {input:'4 30\n3 34 4 12', expected:'KHONG', hint:''}]}
  ],
  "15.3": [
    { id:'ex1', title:'DP duong di trong lich', points:25,
      desc:'Nhap n, mang a (a[i] buoc toi da tu i). Tim buoc it nhat den o cuoi.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, a[1000];
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    // DP buoc it nhat

    return 0;
}`,
      tests:[{input:'5\n2 3 1 1 4', expected:'2', hint:''}]}
  ],
  "15.4": [
    { id:'ex1', title:'DP cai tui khong han che', points:30,
      desc:'Nhap n, W, n do vat. Moi do vat duoc chon nhieu lan (unbounded knapsack). Tim gia tri lon nhat.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, W; cin >> n >> W;
    int w[100], v[100];
    // DP unbounded knapsack

    return 0;
}`,
      tests:[{input:'2 10\n2 6\n3 10', expected:'30', hint:''}]}
  ],
  "15.5": [
    { id:'ex1', title:'DP chia nhan', points:30,
      desc:'Nhap n, n so. Chia mang thanh 2 nhom co tong chenh lech nho nhat. In chenh lech.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n, a[100];
    cin >> n;
    // DP chia nhan

    return 0;
}`,
      tests:[{input:'4\n1 6 11 5', expected:'1', hint:''}]}
  ],
  "15.6": [
    { id:'ex1', title:'Tong ket chuong 15', points:25,
      desc:'Nhap xau s. Tim do dai xau con doi xung dai nhat.',
      starterCode:`#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main(){
    string s; cin >> s;
    // DP xau con doi xung

    return 0;
}`,
      tests:[{input:'bbbab', expected:'4', hint:''}]}
  ],
  "16.1": [
    { id:'ex1', title:'Do thi & danh sach ke', points:25,
      desc:'Nhap n, m, m canh (u, v). Xay dung danh sach ke va in bac cua moi dinh.',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

int main(){
    int n, m; cin >> n >> m;
    vector<int> ke[1000];
    // Nhap canh va xay danh sach ke

    return 0;
}`,
      tests:[{input:'4 3\n1 2\n2 3\n3 4', expected:'1 2 2 1', hint:''}]}
  ],
  "16.2": [
    { id:'ex1', title:'Duyet do thi DFS', points:30,
      desc:'Nhap n, m, m canh, dinh bat dau. Dung DFS duyet do thi, in thu tu dinh duoc tham.',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

vector<int> ke[1000];
bool daXet[1000];

void dfs(int u){
    // DFS de quy

}

int main(){
    int n, m, start; cin >> n >> m >> start;
    // Nhap canh, goi dfs(start)

    return 0;
}`,
      tests:[{input:'4 3 1\n1 2\n2 3\n3 4', expected:'1 2 3 4', hint:''}]}
  ],
  "16.3": [
    { id:'ex1', title:'Duyet do thi BFS', points:30,
      desc:'Nhap n, m, m canh, dinh bat dau. Dung BFS duyet do thi, in thu tu dinh duoc tham.',
      starterCode:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector<int> ke[1000];
bool daXet[1000];

int main(){
    int n, m, start; cin >> n >> m >> start;
    // Nhap canh, goi BFS

    return 0;
}`,
      tests:[{input:'4 3 1\n1 2\n2 3\n3 4', expected:'1 2 3 4', hint:''}]}
  ],
  "16.4": [
    { id:'ex1', title:'Duong di ngan nhat BFS', points:30,
      desc:'Nhap n, m, m canh, dinh s, t. Tim duong di ngan nhat tu s den t (co huong, trong so bang 1). In do dai hoac -1.',
      starterCode:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector<int> ke[1000];

int main(){
    int n, m, s, t; cin >> n >> m >> s >> t;
    // Nhap canh, BFS tim duong ngan nhat

    return 0;
}`,
      tests:[{input:'4 4 1 4\n1 2\n2 3\n3 4\n1 4', expected:'1', hint:''}]}
  ],
  "16.5": [
    { id:'ex1', title:'Tap lien thong', points:25,
      desc:'Nhap n, m, m canh. Dem so thanh phan lien thong cua do thi vo huong.',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

vector<int> ke[1000];
bool daXet[1000];

void dfs(int u){
    // DFS

}

int main(){
    int n, m; cin >> n >> m;
    // Nhap canh, dem thanh phan lien thong

    return 0;
}`,
      tests:[{input:'5 2\n1 2\n4 5', expected:'3', hint:''}]}
  ],
  "16.6": [
    { id:'ex1', title:'Tong ket chuong 16', points:25,
      desc:'Nhap n, m, m canh. Kiem tra do thi vo huong co chu trinh khong. In "CO" hoac "KHONG".',
      starterCode:`#include <iostream>
#include <vector>
using namespace std;

vector<int> ke[1000];
bool daXet[1000];

bool dfs(int u, int cha){
    // DFS kiem tra chu trinh

    return false;
}

int main(){
    int n, m; cin >> n >> m;
    // Nhap canh, kiem tra chu trinh

    return 0;
}`,
      tests:[{input:'3 3\n1 2\n2 3\n3 1', expected:'CO', hint:''}, {input:'3 2\n1 2\n2 3', expected:'KHONG', hint:''}]}
  ],
  "17.1": [
    { id:'ex1', title:'Dien tich tam giac', points:20,
      desc:'Nhap toa do 3 diem (x1,y1), (x2,y2), (x3,y3). Tinh dien tich tam giac.',
      starterCode:`#include <iostream>
#include <cmath>
using namespace std;

int main(){
    double x1, y1, x2, y2, x3, y3;
    cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3;
    // Tinh dien tich bang cong thuc det

    return 0;
}`,
      tests:[{input:'0 0\n4 0\n0 3', expected:'6', hint:{cpp:'double s = abs(x1*(y2-y3) + x2*(y3-y1) + x3*(y1-y2)) / 2; cout << s;',python:'abs(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2))/2',java:'double s = Math.abs(...)/2;'}}] }
  ],
  "17.2": [
    { id:'ex1', title:'Kiem tra tam giac', points:20,
      desc:'Nhap 3 canh a, b, c. Kiem tra co lap thanh tam giac khong. In "LAP DUOC" hoac "KHONG LAP DUOC".',
      starterCode:`#include <iostream>
using namespace std;

int main(){
    int a, b, c;
    cin >> a >> b >> c;
    // Kiem tra bat buoc tam giac

    return 0;
}`,
      tests:[{input:'3 4 5', expected:'LAP DUOC', hint:''}, {input:'1 1 3', expected:'KHONG LAP DUOC', hint:''}]}
  ],
  "17.3": [
    { id:'ex1', title:'Khoang cach 2 diem', points:15,
      desc:'Nhap 2 diem (x1,y1), (x2,y2). Tinh khoang cach giua chung lam tron den 2 chu so.',
      starterCode:`#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main(){
    double x1, y1, x2, y2;
    cin >> x1 >> y1 >> x2 >> y2;
    // Tinh khoang cach

    return 0;
}`,
      tests:[{input:'0 0\n3 4', expected:'5.00', hint:{cpp:'double d = hypot(x2-x1, y2-y1); cout << fixed << setprecision(2) << d;',python:'print(f"{((x2-x1)**2+(y2-y1)**2)**0.5:.2f}")',java:'System.out.printf("%.2f", Math.hypot(x2-x1, y2-y1));'}}] }
  ],
  "17.4": [
    { id:'ex1', title:'Dien tich duong tron', points:15,
      desc:'Nhap ban kinh r. In dien tich duong tron (PI = 3.14159) voi 2 chu so thap phan.',
      starterCode:`#include <iostream>
#include <iomanip>
using namespace std;

int main(){
    double r;
    cin >> r;
    // Tinh dien tich

    return 0;
}`,
      tests:[{input:'5', expected:'78.54', hint:''}]}
  ],
  "17.5": [
    { id:'ex1', title:'Tong ket mon hoc', points:30,
      desc:'Nhap n, n so nguyen. In ra so lon nhat, so nho nhat va tong tat ca cac so.',
      starterCode:`#include <iostream>
#include <algorithm>
using namespace std;

int main(){
    int n; cin >> n;
    int a[1000];
    // Nhap mang, tim max, min, tong

    return 0;
}`,
      tests:[{input:'5\n3 9 1 7 5', expected:'9 1 25', hint:''}]}
  ],
};