// ============================================================
// EXAMS BANK — 100 đề luyện chuẩn thi chuyên Tin 9
// Format: 40 câu trắc nghiệm (0.25đ/câu = 10đ) + 2 bài tự luận (5đ/bài = 10đ)
// Tổng: 20đ, 180 phút. Đề tự soạn theo format đề thi HSG Tin 9.
// Pool câu hỏi do AI tổng hợp + kiểm tra đáp án (không bịa nguồn tỉnh).
// ============================================================
const EXAM_MC_BANK = [
{t:'cpp',q:"Câu lệnh nào dùng để xuất dữ liệu ra màn hình trong C++?",o:["cout","cin","printf() (không cần <stdio.h>)","console.log"],a:0},
{t:'cpp',q:"Bộ chỉ thị (format specifier) nào in ra màn hình một số nguyên trong C++?",o:["cout << 5","printf(\"%d\", 5)","print(5)","echo 5"],a:0},
{t:'cpp',q:"Hàm nào bắt buộc phải có trong mọi chương trình C++?",o:["main","start","run","init"],a:0},
{t:'cpp',q:"Thư viện chuẩn nào cần khai báo để dùng cin/cout?",o:["<iostream>","<math.h>","<array>","<file>"],a:0},
{t:'cpp',q:"Lệnh nào dùng để đọc một số nguyên từ bàn phím?",o:["cin >> x;","cout << x;","scan(x)","read(x)"],a:0},
{t:'cpp',q:"Ký tự nào dùng để kết thúc một câu lệnh C++?",o:[";",".","!",":"],a:0},
{t:'cpp',q:"Comment đa dòng trong C++ được viết bằng?",o:["/* ... */","<!-- ... -->","# ...",".. .."],a:0},
{t:'cpp',q:"Comment một dòng trong C++ được viết bằng?",o:["// ...","** ...","-- ...",";; ..."],a:0},
{t:'cpp',q:"C++ là ngôn ngữ thuộc nhóm nào?",o:["Biên dịch (compiled)","Dịch (interpreted) chỉ","Lệnh SQL","Thẻ HTML"],a:0},
{t:'cpp',q:"return 0; trong hàm main thường có nghĩa là gì?",o:["Chương trình kết thúc bình thường","Chương trình bị treo","Xóa bộ nhớ","Tắt máy"],a:0},
{t:'cpp',q:"Lệnh nào in xuống dòng trong C++?",o:["endl","nextline()","break","\r"],a:0},
{t:'cpp',q:"Tên biến hợp lệ trong C++ là?",o:["diemToan","2diem","diem-thi","int"],a:0},
{t:'cpp',q:"Từ khóa nào không được dùng làm tên biến?",o:["int","n","so","flag"],a:0},
{t:'cpp',q:"Hàm main trả về kiểu gì trong các đề thi HSG?",o:["int","void","char","string"],a:0},
{t:'cpp',q:"Thư viện <bits/stdc++.h> dùng để làm gì?",o:["Đưa vào tất cả thư viện chuẩn C++","Chỉ đọc file","Chỉ xử lý chuỗi","Biên dịch nhanh hơn"],a:0},
{t:'cpp',q:"Khi chưa khai báo dùng namespace std, để dùng cout ta viết:",o:["std::cout","stdcout","Cout","System.out"],a:0},
{t:'type',q:"Kiểu dữ liệu nào phù hợp nhất cho số nguyên dương ≤ 10^9?",o:["long long","char","float","bool"],a:0},
{t:'type',q:"Độ lớn của kiểu int trong C++ thông thường là bao nhiêu bit?",o:["32 bit","8 bit","64 bit","16 bit"],a:0},
{t:'type',q:"Giá trị của biểu thức 7 / 2 trong C++ (int) là?",o:["3","3.5","4","Lỗi"],a:0},
{t:'type',q:"Giá trị của biểu thức 7 % 2 là?",o:["1","0","3","7"],a:0},
{t:'type',q:"Kiểu dữ liệu char lưu được bao nhiêu bit thông thường?",o:["8","16","32","64"],a:0},
{t:'type',q:"Biểu thức nào cho kết quả true?",o:["5 > 3","3 > 5","5 = 3","5 == 3 + 3"],a:0},
{t:'type',q:"Toán tử tăng giá trị biến lên 1 (sau khi thực hiện) là?",o:["i++","i--","i*","i++1"],a:0},
{t:'type',q:"Trình tự ưu tiên đúng là?",o:["Nhân/chia > Cộng/trừ > So sánh","Cộng > Nhân > So sánh","So sánh > Nhân > Cộng","Tất cả bằng nhau"],a:0},
{t:'type',q:"Giá trị của (2 + 3) * 4 là?",o:["20","14","24","8"],a:0},
{t:'type',q:"Giá trị của 2 + 3 * 4 là?",o:["14","20","35","9"],a:0},
{t:'type',q:"Kiểu double dùng để lưu dữ liệu gì?",o:["Số thực độ chính xác kép","Số nguyên","Chữ cái","Đúng/sai"],a:0},
{t:'type',q:"Toán tử dịch trái 1 bit của số a (a << 1) tương đương với:",o:["a * 2","a / 2","a + 1","a ^ 2"],a:0},
{t:'type',q:"Toán tử nào là phép AND logic (cả hai phía true mới true)?",o:["&&","||","!","^"],a:0},
{t:'type',q:"Toán tử nào là phép OR logic (một trong hai true)?",o:["||","&&","==","="],a:0},
{t:'type',q:"Toán tử phủ định (NOT) trong C++ là?",o:["!","~","not","#"],a:0},
{t:'type',q:"Kiểu dữ liệu nào nhận giá trị true hoặc false?",o:["bool","int","char","float"],a:0},
{t:'type',q:"Giá trị của 10 - 4 * 2 là?",o:["2","12","4","8"],a:0},
{t:'type',q:"Biểu thức so sánh nào cho false?",o:["3 == 4","3 != 3","3 < 4","3 <= 3"],a:0},
{t:'type',q:"Khai báo hằng số trong C++ thường dùng từ khóa:",o:["const","hằng","final","static"],a:0},
{t:'type',q:"Biến x kiểu long long = 1000000007, x % 10 cho kết quả?",o:["7","0","1","100"],a:0},
{t:'cond',q:"Cấu trúc nào dùng để lựa chọn một trong nhiều nhánh cố định?",o:["switch","if (chỉ một)","while","for"],a:0},
{t:'cond',q:"Trong switch, câu lệnh nào thoát khỏi switch?",o:["break","continue","return","stop"],a:0},
{t:'cond',q:"Nếu thiếu break trong switch, điều gì xảy ra?",o:["Trượt xuống case kế tiếp (fall-through)","Lỗi biên dịch","Chương trình dừng","case đó bị bỏ qua"],a:0},
{t:'cond',q:"Cụm \"else if\" dùng để làm gì?",o:["Kiểm tra thêm điều kiện khi các if trước sai","Lặp lại if","Đóng khối if","Bắt lỗi"],a:0},
{t:'cond',q:"Biểu thức điều kiện hợp lệ cho if là?",o:["n % 2 == 0","n = 0","n -> 0","n?"],a:0},
{t:'cond',q:"Cấu trúc if lồng nhau (if bên trong if) dùng khi nào?",o:["Cần kiểm tra điều kiện phụ trong một nhánh","Mọi chương trình","Khi muốn code ngắn","Không bao giờ"],a:0},
{t:'cond',q:"case nào khớp với x = 5 trong switch(x)?",o:["case 5","case 4","default","case x"],a:0},
{t:'cond',q:"default trong switch có ý nghĩa gì?",o:["Ngành mặc định khi không case nào khớp","Ngành bắt buộc đầu tiên","Ngành chỉ chạy một lần","Lệnh thoát"],a:0},
{t:'cond',q:"Đoạn: if (a > b) cout << \"LON\"; else cout << \"NHO\"; — với a = 3, b = 5 in ra?",o:["NHO","LON","3","5"],a:0},
{t:'cond',q:"Toán tử ba ngôi (a > b ? a : b) cho kết quả gì?",o:["Giá trị lớn hơn của a, b","Luôn luôn a","Luôn luôn b","Tổng a + b"],a:0},
{t:'cond',q:"Điều kiện nào đúng với số chẵn n?",o:["n % 2 == 0","n / 2 == 0","n % 2 != 0","n < 0"],a:0},
{t:'cond',q:"switch chỉ dùng được với kiểu dữ liệu nào?",o:["Số nguyên / ký tự (rời rạc)","float","double","mọi kiểu"],a:0},
{t:'loop',q:"Vòng lặp nào thực hiện thân TRƯỚC rồi mới kiểm tra điều kiện?",o:["do - while","for","while","lặp vô hạn"],a:0},
{t:'loop',q:"for (int i = 1; i <= 10; i++) sẽ lặp bao nhiêu lần?",o:["10","11","9","Vô hạn"],a:0},
{t:'loop',q:"Câu lệnh nào thoát khỏi vòng lặp ngay lập tức?",o:["break","continue","stop","exit loop"],a:0},
{t:'loop',q:"continue có tác dụng gì trong vòng lặp?",o:["Bỏ qua phần còn lại của vòng lặp hiện tại, sang vòng tiếp theo","Thoát hẳn vòng lặp","Dừng chương trình","Chạy lại từ đầu vòng lặp"],a:0},
{t:'loop',q:"Vòng lặp nào DỄ gây lỗi nhất nếu điều kiện không bao giờ sai?",o:["Vòng lặp vô hạn (infinite loop) for/while","do-while","for (đúng cấu trúc)","while (có kiểm tra)"],a:0},
{t:'loop',q:"i++ ở phần thứ 3 của for được thực hiện khi nào?",o:["Sau mỗi vòng lặp, trước khi kiểm tra điều kiện","Trước thân vòng lặp","Khi thoát vòng lặp","Không bao giờ"],a:0},
{t:'loop',q:"Tính tổng 1+2+...+n bằng vòng lặp, biến tổng S cần khởi tạo bằng bao nhiêu?",o:["0","1","n","-1"],a:0},
{t:'loop',q:"while (n > 0) { n /= 2; } với n = 15 chạy bao nhiêu lần?",o:["4","3","5","15"],a:0},
{t:'loop',q:"Vòng lặp lồng nhau (for trong for) với m, n lần ngoài/trong chạy thân bao nhiêu lần?",o:["m × n","m + n","max(m, n)","m^2"],a:0},
{t:'loop',q:"for (int i = n; i >= 1; i--) sẽ in các số?",o:["n, n-1, ..., 1","1, 2, ..., n","n, n, ..., n","Vô hạn"],a:0},
{t:'loop',q:"Đếm số chữ số của n (n > 0) bằng vòng lặp chia liên tục cho 10, điều kiện lặp là?",o:["n > 0","n > 10","n != 1","n < 0"],a:0},
{t:'loop',q:"Vòng lặp nào phù hợp khi không biết số lần lặp trước, chỉ biết dừng khi thỏa điều kiện?",o:["while / do-while","for (số lần cố định)","Vòng lặp lồng nhau","Không có vòng lặp nào"],a:0},
{t:'arr',q:"Cho mảng int a[5] = {1, 2, 3};. Giá trị của a[3] bằng bao nhiêu?",o:["0","3","2","Lỗi biên dịch"],a:0},
{t:'arr',q:"Với mảng int a[10];, các chỉ số hợp lệ để truy cập phần tử là?",o:["Từ 1 đến 10","Từ 0 đến 9","Từ 1 đến 9","Từ 0 đến 10"],a:1},
{t:'arr',q:"Mảng int a[] = {4, 7, 2, 9, 3}; có bao nhiêu phần tử?",o:["4","5","6","7"],a:1},
{t:'arr',q:"Khi tìm phần tử lớn nhất của mảng bằng duyệt tuyến tính, giá trị khởi tạo của biến max tốt nhất là?",o:["max = 0","max = a[0]","max = a[n-1]","max = -1"],a:1},
{t:'arr',q:"Tổng các phần tử của mảng a[4] = {1, 2, 3, 4} bằng bao nhiêu?",o:["9","10","12","4"],a:1},
{t:'arr',q:"Mảng a = {5, 8, 12, 4}. Giá trị trung bình tính bằng chia int (29 / 4) bằng bao nhiêu?",o:["7","7.25","8","6"],a:0},
{t:'arr',q:"Dùng tìm kiếm tuyến tính để tìm số 9 trong mảng {3, 1, 4, 1, 5, 9, 2}. Chỉ số (index) của 9 là?",o:["4","5","6","7"],a:1},
{t:'arr',q:"Đảo ngược mảng {1, 2, 3, 4} ta được?",o:["{4, 3, 2, 1}","{2, 1, 4, 3}","{4, 1, 3, 2}","{3, 2, 1, 4}"],a:0},
{t:'arr',q:"Đảo ngược mảng 10 phần tử bằng hai con trỏ (giao a[i] và a[n-1-i]), cần số lần swap là?",o:["4","5","9","10"],a:1},
{t:'arr',q:"Xóa phần tử ở chỉ số 1 của mảng {5, 8, 3, 2, 9} (dịch các phần tử phía sau lên 1). Mảng còn lại là?",o:["{5, 3, 2, 9}","{8, 3, 2, 9}","{5, 8, 2, 9}","{5, 3, 8, 2}"],a:0},
{t:'arr',q:"Mảng có n phần tử, sau khi xóa 1 phần tử thì số phần tử mới là?",o:["n","n - 1","n + 1","n - 2"],a:1},
{t:'arr',q:"Chèn số 7 vào vị trí thứ 2 (chỉ số 2, xen giữa a[1] và a[2] hiện tại) của mảng {1, 2, 3} ta được?",o:["{1, 2, 7, 3}","{1, 7, 2, 3}","{7, 1, 2, 3}","{1, 2, 3, 7}"],a:0},
{t:'arr',q:"Với mảng int a[5];, việc đọc a[5] có kết quả gì?",o:["a[5] = 0","a[5] là phần tử cuối","Lỗi biên dịch ngay lập tức","Vượt phạm vi, kết quả không xác định"],a:3},
{t:'arr',q:"Mảng int a[2] = {1500000000, 1500000000};. Tính tổng 2 phần tử bằng biến kiểu int sẽ?",o:["Được 3000000000","Xảy ra tràn dấu (overflow), kết quả sai","Được 1500000000","Lỗi biên dịch"],a:1},
{t:'arr',q:"Muốn kiểm tra 2 mảng int có bằng nhau hay không, cách đúng là?",o:["Dùng a == b","Dùng a >= b","C++ không hỗ trợ == cho mảng, phải duyệt so từng phần tử","Chỉ cần so a[0] và a[n-1]"],a:2},
{t:'arr',q:"Lệnh cout << a; (a là mảng int) in ra điều gì?",o:["Chuỗi các phần tử","Địa chỉ (trỏ) của mảng","Lỗi biên dịch","Số 0"],a:1},
{t:'arr',q:"Tìm min mảng {7, 3, 5, 1, 9} với m = a[0] rồi cập nhật khi a[i] < m. Biến m bị cập nhật (gán giá trị mới) bao nhiêu lần?",o:["1","2","3","4"],a:1},
{t:'arr',q:"Với mảng {1, 2, 3, 4, 5}, xét các cặp (a[i], a[n-1-i]). Giá trị lớn nhất của tổng 1 cặp là?",o:["5","6","7","10"],a:1},
{t:'arr',q:"Trong mảng {3, 7, 7, 1, 7} có bao nhiêu lần xuất hiện số 7?",o:["2","3","4","5"],a:1},
{t:'arr',q:"Dịch trái mảng 8 phần tử 1 vị trí (đưa a[1] về a[0], a[2] về a[1], ...) cần dịch bao nhiêu phần tử?",o:["6","7","8","9"],a:1},
{t:'arr',q:"Với mảng int a[10];, việc truy cập a[10] là?",o:["Lấy giá trị 0","Lấy phần tử thứ 10","Vượt phạm vi (index chỉ chạy từ 0 đến 9)","Lấy giá trị -1"],a:2},
{t:'arr',q:"Một lượt (pass) bubble sort tăng dần trên mảng {5, 1, 4, 2} cho kết quả?",o:["{1, 4, 2, 5}","{4, 1, 2, 5}","{1, 2, 4, 5}","{2, 1, 4, 5}"],a:0},
{t:'arr',q:"Mảng {2, 2, 3} có tổng bằng 7. Trung bình tính bằng chia int (7 / 3) bằng bao nhiêu?",o:["2","2.333","3","1"],a:0},
{t:'arr',q:"Mảng float f[3] = {1, 2};. Giá trị f[2] là?",o:["0.0","Lỗi biên dịch","NaN","2"],a:0},
{t:'arr',q:"Đặt mảng ký tự char s[5] chứa 3 ký tự A, B, C ở 3 ô đầu (các ô còn lại rỗng). Giá trị s[2] là?",o:["B","C","D","Ký tự kết thúc chuỗi"],a:1},
{t:'arr',q:"Với mảng n phần tử, chỉ số của phần tử cuối cùng là?",o:["n","n - 1","n + 1","n / 2"],a:1},
{t:'arr',q:"Tìm kiếm tuyến tính giá trị x trong mảng n phần tử. Trường hợp xấu nhất cần so sánh tối đa bao nhiêu phần tử?",o:["n - 1","n","n + 1","log2(n)"],a:1},
{t:'arr',q:"Đảo ngược mảng 5 phần tử bằng hai con trỏ, cần bao nhiêu lần swap?",o:["2","3","4","5"],a:0},
{t:'arr',q:"Mảng n phần tử, sau khi xóa k phần tử thì số phần tử còn lại là?",o:["n - k","n + k","n * k","k"],a:0},
{t:'arr',q:"Mảng có kích thước n, hiện chứa t phần tử (t < n). Để thêm x vào cuối mảng, thao tác đúng là?",o:["a[t] = x rồi t++","a[t - 1] = x rồi t++","a[t] = x rồi t--","a[n] = x rồi t++"],a:0},
{t:'arr',q:"Kiểm tra mảng 5 phần tử có đối xứng (a[i] = a[n-1-i]) bằng so sánh từng cặp. Số cặp so sánh tối thiểu là?",o:["3","2","5","4"],a:1},
{t:'arr',q:"Mảng {9, 8, 7, 6, 5} có tổng 35. Trung bình tính bằng chia int (35 / 5) bằng bao nhiêu?",o:["6","7","8","9"],a:1},
{t:'arr',q:"Tìm max của mảng {3, 9, 1, 7, 5} với ma = a[0], cập nhật khi a[i] > ma. Giá trị ma sau khi duyệt hết là?",o:["5","7","9","3"],a:2},
{t:'arr',q:"Mảng int a[6] = {3, 0};. Giá trị của a[2] là?",o:["3","0","Chưa xác định","Lỗi biên dịch"],a:1},
{t:'arr',q:"Đảo ngược mảng {1, 2, 3, 4, 5} bằng hai con trỏ. Sau swap đầu tiên (a[0] với a[4]), mảng là?",o:["{5, 2, 3, 4, 1}","{4, 2, 3, 4, 1}","{1, 2, 3, 4, 1}","{5, 4, 3, 2, 1}"],a:0},
{t:'mat',q:"Mảng 2 chiều int a[3][4]; có kích thước bao nhiêu?",o:["3 hàng, 4 cột","4 hàng, 3 cột","3 hàng, 3 cột","12 hàng, 12 cột"],a:0},
{t:'mat',q:"Với mảng m[2][3], việc truy cập m[1][3] có kết quả gì?",o:["Hợp lệ, giá trị 0","Vượt phạm vi cột (chỉ số cột hợp lệ là 0, 1, 2)","Vượt phạm vi hàng","Lỗi biên dịch"],a:1},
{t:'mat',q:"Ma trận vuông cấp 4 (4x4) có bao nhiêu phần tử thuộc đường chéo chính?",o:["3","4","8","16"],a:1},
{t:'mat',q:"Đường chéo phụ của ma trận 5x5 gồm các phần tử a[0][4], a[1][3], a[2][2], a[3][1], a[4][0]. Có bao nhiêu phần tử?",o:["4","5","6","10"],a:1},
{t:'mat',q:"Ma trận 3x3: hàng 0 = 1 2 3, hàng 1 = 4 5 6, hàng 2 = 7 8 9. Tổng hàng có chỉ số 2 bằng bao nhiêu?",o:["12","15","24","30"],a:2},
{t:'mat',q:"Ma trận 3x3 như trên (1 2 3 / 4 5 6 / 7 8 9). Tổng cột có chỉ số 1 bằng bao nhiêu?",o:["12","15","6","24"],a:1},
{t:'mat',q:"Ma trận 3x3 như trên. Tổng đường chéo chính (a[0][0] + a[1][1] + a[2][2]) bằng bao nhiêu?",o:["3","9","15","25"],a:2},
{t:'mat',q:"Ma trận 3x3 như trên. Tổng đường chéo phụ (a[0][2] + a[1][1] + a[2][0]) bằng bao nhiêu?",o:["12","14","15","16"],a:2},
{t:'mat',q:"Ma trận vuông cấp 4, để kiểm tra tính đối xứng chỉ cần so a[i][j] với a[j][i] khi i < j. Số cặp so sánh cần là?",o:["4","6","8","10"],a:1},
{t:'mat',q:"Ma trận [[1, 2], [2, 1]] có đối xứng qua đường chéo chính không?",o:["Đúng, vì a[0][1] = a[1][0] = 2","Sai, vì ma trận không vuông","Sai, vì a[0][0] phải bằng a[1][1]","Không thể kết luận"],a:0},
{t:'mat',q:"Ma trận [[1, 2, 3], [4, 5, 6]] có phải ma trận đối xứng không?",o:["Đúng","Sai, vì ma trận không vuông nên không thể đối xứng","Sai, vì a[0][0] khác a[1][1]","Đúng, vì a[0][1] = a[1][0]"],a:1},
{t:'mat',q:"Trong ma trận cấp 4x4, có bao nhiêu ma trận con kích thước 2x2 (liền kề)?",o:["4","6","9","16"],a:2},
{t:'mat',q:"Ma trận 3x4 chứa đúng 12 số 1, 2, 3, ..., 12 (hàng 0: 1-4, hàng 1: 5-8, hàng 2: 9-12). Tổng toàn ma trận bằng bao nhiêu?",o:["66","78","84","90"],a:1},
{t:'mat',q:"Ma trận 3x4 đó, tổng hàng có chỉ số 0 (1 + 2 + 3 + 4) bằng bao nhiêu?",o:["10","15","20","12"],a:0},
{t:'mat',q:"Ma trận 3x4 đó, tổng cột có chỉ số 3 (4 + 8 + 12) bằng bao nhiêu?",o:["21","22","24","28"],a:2},
{t:'mat',q:"Mảng int a[2][2] = {{1, 2}, {3, 4}};. Giá trị a[1][0] là?",o:["2","3","4","1"],a:1},
{t:'mat',q:"Mảng int a[2][3] = {{1, 2, 3}};. Giá trị a[1][1] là?",o:["0","1","3","Lỗi biên dịch"],a:0},
{t:'mat',q:"Ma trận [[5, 1, 2], [1, 7, 3], [2, 3, 9]] có đối xứng qua đường chéo chính không?",o:["Đúng, vì a[i][j] = a[j][i] với mọi i, j","Sai, vì a[0][1] khác a[1][0]","Sai, vì a[1][2] khác a[2][1]","Không xác định được"],a:0},
{t:'mat',q:"Tổng 10 phần tử, mỗi phần tử = 300000000, tính bằng biến int (INT_MAX = 2147483647) sẽ?",o:["Được 3000000000 đúng","Xảy ra tràn dấu (overflow), kết quả sai","Được 300000000","Lỗi biên dịch"],a:1},
{t:'mat',q:"Muốn so sánh 2 ma trận 3x3 có bằng nhau không, cách đúng là?",o:["Dùng A == B","Dùng A >= B","C++ không hỗ trợ == cho mảng 2 chiều, phải so từng phần tử","Chỉ so 2 góc A[0][0] và B[2][2]"],a:2},
{t:'mat',q:"Ma trận 5x5: đường chéo chính có 5 phần tử, đường chéo phụ có 5 phần tử, chúng gặp nhau ở a[2][2]. Số phần tử thuộc ít nhất một trong hai đường chéo là?",o:["10","9","8","5"],a:1},
{t:'mat',q:"Tìm phần tử lớn nhất của ma trận n x n bằng duyệt tuyến tính, giá trị khởi tạo tốt nhất là?",o:["max = a[0][0]","max = a[1][1]","max = 0","max = a[n-1][n-1]"],a:0},
{t:'mat',q:"Trong ma trận cấp 6x6, có bao nhiêu ma trận con kích thước 2x2 (liền kề)?",o:["16","25","36","24"],a:1},
{t:'mat',q:"Nhân hai ma trận 2x2: A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]. Giá trị C[1][0] của tích C = A x B là?",o:["43","34","40","31"],a:0},
{t:'mat',q:"Ma trận 4 hàng, tổng các hàng lần lượt là 10, 25, 7, 18. Hàng có tổng lớn nhất là hàng có chỉ số?",o:["0","1","2","3"],a:1},
{t:'mat',q:"Ma trận đơn vị 3x3 (đường chéo chính toàn 1, các phần tử còn lại toàn 0). Số phần tử không đường chéo chính là?",o:["3","6","9","12"],a:1},
{t:'mat',q:"Tính tổng hàng i của ma trận n x n bằng duyệt cột j. Số vòng lặp j của mỗi hàng là?",o:["n","n - 1","n + 1","log n"],a:0},
{t:'mat',q:"Mảng int a[4][4] = {};. Giá trị a[2][2] là?",o:["0","Chưa xác định","Lỗi biên dịch","1"],a:0},
{t:'mat',q:"Ma trận vuông cấp n có bao nhiêu phần tử?",o:["n","2n","n bình phương (n * n)","n + 1"],a:2},
{t:'mat',q:"Có bao nhiêu ma trận 2x2 mà mọi phần tử đều là 0 hoặc 1?",o:["8","16","32","4"],a:1},
{t:'str',q:"Cho s = 'Hanoi'; giá trị của s.size() là bao nhiêu?",o:["4","5","3","2"],a:1},
{t:'str',q:"Nối hai xâu AB và CD bằng toán tử + trong C++ cho kết quả là xâu nào?",o:["ACBD","ABCD","AB CD","ABDC"],a:1},
{t:'str',q:"Cho s = 'Vn'; s.substr(1, 2) cho kết quả gì?",o:["n","V","nn","Vn"],a:0},
{t:'str',q:"Cho s = 'abcde'; s.find('c') trả về giá trị nào?",o:["0","1","2","3"],a:2},
{t:'str',q:"Cho s = 'abc'; sau lệnh thay 1 ký tự ở vị trí 1 (index 1) bằng X (s.replace(1, 1, X)) thì s bằng gì?",o:["Xbc","aXc","Xac","abcX"],a:1},
{t:'str',q:"Cho s = 'ab', t = 'ba'; biểu thức s.compare(t) > 0 cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:1},
{t:'str',q:"Hàm stoll (chương <string>) nhận xâu 123 cho kết quả là bao nhiêu?",o:["123","12","3","1234"],a:0},
{t:'str',q:"Hàm stoi (chương <string>) nhận xâu 42 cho kết quả là bao nhiêu?",o:["42","24","4.2","0"],a:0},
{t:'str',q:"to_string(7) (chương <string>) trả về xâu nào?",o:["7","07","70","7.0"],a:0},
{t:'str',q:"Đưa xâu 12 34 (giữa hai số là một dấu cách) vào stringstream rồi đọc 2 số nguyên n1, n2 lần lượt (ss >> n1 >> n2) thì n1, n2 bằng bao nhiêu?",o:["n1 = 12, n2 = 34","n1 = 1234, n2 = 0","n1 = 1, n2 = 234","lỗi biên dịch"],a:0},
{t:'str',q:"Cho s là xâu rỗng (s.size() bằng 0); s.empty() cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:0},
{t:'str',q:"Xâu racecar (biết là palindrom) có bao nhiêu ký tự?",o:["5","6","7","8"],a:2},
{t:'str',q:"Ký tự l xuất hiện bao nhiêu lần trong xâu hello?",o:["1","2","3","0"],a:1},
{t:'str',q:"Xâu abc def ghi (các từ cách nhau đúng 1 dấu cách, không có dấu cách thừa) có bao nhiêu từ?",o:["2","3","4","5"],a:1},
{t:'str',q:"Cho s là xâu 12+34; kết quả của s + 56 (56 ở đây là xâu, dùng toán tử +) là gì?",o:["12+3456","12+34+56","34","lỗi biên dịch"],a:0},
{t:'str',q:"Cho s = 'abc'; s.find('d') trả về gì?",o:["3","string::npos","-1","0"],a:1},
{t:'str',q:"Cho s = 'abc'; s[0] bằng ký tự nào?",o:["a","b","c","truy cập vượt phạm vi"],a:0},
{t:'str',q:"Cho s = 'xyz'; sau lệnh chèn xâu -- từ vị trí 1 (s.insert(1, --)) thì s bằng gì?",o:["x--yz","--xyz","xyz--","x-"],a:0},
{t:'str',q:"Cho s = 'abc'; sau lệnh s.erase(1) (xóa 1 ký tự từ vị trí 1) thì s bằng gì?",o:["ac","bc","ab","a"],a:0},
{t:'str',q:"So sánh xâu: abc < abd cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:0},
{t:'str',q:"So sánh xâu theo thứ tự từ điển (lexicographic): 123 < 45 cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:0},
{t:'str',q:"Cho s = 'AB'; giá trị của s[0] trừ mã của ký tự A (s[0] - A, kết quả dạng int) bằng bao nhiêu?",o:["0","1","65","97"],a:0},
{t:'str',q:"Cho s = 'abc'; s.find(bc) (tìm vị trí xâu con bc) trả về giá trị nào?",o:["0","1","2","string::npos"],a:1},
{t:'str',q:"Khi không tìm thấy ký tự, s.find(c) trả về hằng nào?",o:["string::npos","0","-1","NULL"],a:0},
{t:'str',q:"Cho s = 'hello'; s.substr(3) (không truyền tham số thứ hai) cho kết quả gì?",o:["lo","llo","hello","o"],a:0},
{t:'str',q:"Giá trị của stoi (nhận xâu 00123) là bao nhiêu?",o:["123","00123","12","0"],a:0},
{t:'str',q:"Giá trị của stoll (nhận xâu 12.5) là bao nhiêu?",o:["12","12.5","125","lỗi biên dịch"],a:0},
{t:'str',q:"Xâu 9876 (chỉ gồm các chữ số) có bao nhiêu ký tự?",o:["3","4","5","6"],a:1},
{t:'str',q:"Cho s = 'a'; thực hiện s * 3 trong C++ sẽ xảy ra điều gì?",o:["s bằng aaa","lỗi biên dịch vì string không có toán tử *","s bằng 3","tràn bộ nhớ"],a:1},
{t:'str',q:"Ký tự s xuất hiện bao nhiêu lần trong xâu mississippi?",o:["3","4","5","6"],a:1},
{t:'str',q:"Biểu thức so xâu: abc == ABC (hoa và thường khác nhau) cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:1},
{t:'str',q:"Ký tự a xuất hiện bao nhiêu lần trong xâu banana?",o:["2","3","4","5"],a:1},
{t:'str',q:"Nối ba xâu AB, CD, EF bằng toán tử + trong C++ cho kết quả là xâu nào?",o:["ABCDEF","AB CDE F","ACEF","lỗi biên dịch"],a:0},
{t:'str',q:"Cho s là xâu 1; kết quả của s + 2 (2 là xâu) là gì?",o:["3","12","21","lỗi biên dịch"],a:1},
{t:'str',q:"Cho s là xâu 100 (string); kết quả của s + 200 (200 là số nguyên) là gì?",o:["100200","300","200100","lỗi biên dịch"],a:0},
{t:'str',q:"to_string(1000) trả về xâu nào?",o:["1000","0001","100","0"],a:0},
{t:'str',q:"Cho s là xâu 42, stringstream ss(s), số nguyên n; sau lệnh ss >> n thì n bằng bao nhiêu?",o:["42","24","4","0"],a:0},
{t:'str',q:"Xâu 12321 (biết là palindrom) có độ dài bao nhiêu?",o:["4","5","6","7"],a:1},
{t:'str',q:"Xâu a b c (các từ cách nhau đúng 1 dấu cách) có bao nhiêu từ?",o:["1","2","3","4"],a:2},
{t:'str',q:"Cú pháp string(5, a) (tạo xâu gồm 5 lần ký tự a) tạo ra xâu nào?",o:["aaaaa","5a","a","lỗi biên dịch"],a:0},
{t:'char',q:"Mã ASCII của ký tự A (chữ hoa) là bao nhiêu?",o:["64","65","97","0"],a:1},
{t:'char',q:"Mã ASCII của ký tự a (chữ thường) là bao nhiêu?",o:["65","96","97","122"],a:2},
{t:'char',q:"Mã ASCII của ký tự 0 (số 0) là bao nhiêu?",o:["0","47","48","50"],a:2},
{t:'char',q:"Mã ASCII của ký tự z (chữ thường) là bao nhiêu?",o:["120","121","122","123"],a:2},
{t:'char',q:"Kết quả của tolower(A) (chương <cctype>) là ký tự nào?",o:["A","a","65","lỗi biên dịch"],a:1},
{t:'char',q:"Kết quả của toupper(a) (chương <cctype>) là ký tự nào?",o:["a","A","97","lỗi biên dịch"],a:1},
{t:'char',q:"Giá trị của biểu thức b - a (hai ký tự b và a, kết quả dạng int) bằng bao nhiêu?",o:["0","1","97","98"],a:1},
{t:'char',q:"Biểu thức A < a (so sánh hai ký tự) cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:0},
{t:'char',q:"Cho ký tự c là 5; giá trị của c - 0 (hai ký tự, kết quả dạng int) bằng bao nhiêu?",o:["5","50","49","65"],a:0},
{t:'char',q:"Biểu thức 3 + 0 (số 3 cộng ký tự 0, kết quả là char) cho ký tự nào?",o:["3","03","1","4"],a:0},
{t:'char',q:"Biểu thức A + 1 (kết quả là char) cho ký tự nào?",o:["B","b","C","a"],a:0},
{t:'char',q:"Biểu thức Z + 1 (kết quả là char) cho ký tự nào?",o:["[","{","A","a"],a:0},
{t:'char',q:"Biểu thức a + 25 (kết quả là char) cho ký tự nào?",o:["y","z","A","Z"],a:1},
{t:'char',q:"isdigit(9) (chương <cctype>) cho kết quả gì?",o:["true","false","9","lỗi biên dịch"],a:0},
{t:'char',q:"isalpha(5) (chương <cctype>) cho kết quả gì?",o:["true","false","5","lỗi biên dịch"],a:1},
{t:'char',q:"Kết quả của tolower(Z) (chương <cctype>) là ký tự nào?",o:["Z","z","90","lỗi biên dịch"],a:1},
{t:'char',q:"Mã ASCII của ký tự \n (newline) là bao nhiêu?",o:["9","10","11","13"],a:1},
{t:'char',q:"Mã ASCII của ký tự \t (tab) là bao nhiêu?",o:["8","9","10","12"],a:1},
{t:'char',q:"Giá trị của biểu thức 9 - 0 (hai ký tự 9 và 0, kết quả dạng int) bằng bao nhiêu?",o:["9","57","48","58"],a:0},
{t:'char',q:"Biểu thức a > Z (so sánh hai ký tự) cho kết quả gì?",o:["true","false","lỗi biên dịch","vòng lặp vô hạn"],a:0},
{t:'char',q:"Biểu thức A + 32 (kết quả là char) cho ký tự nào?",o:["a","B","C","A"],a:0},
{t:'char',q:"Biểu thức a - 32 (kết quả là char) cho ký tự nào?",o:["A","b","B","ký tự trống"],a:0},
{t:'char',q:"isupper(a) (chương <cctype>) cho kết quả gì?",o:["true","false","97","lỗi biên dịch"],a:1},
{t:'char',q:"Cho c là ký tự M; biểu thức c >= A && c <= Z (kiểm tra chữ hoa) cho kết quả gì?",o:["true","false","M không thuộc phạm vi A-Z","lỗi biên dịch"],a:0},
{t:'char',q:"Biểu thức 0 + 5 (ký tự 0 cộng số 5, kết quả là char) cho ký tự nào?",o:["5","05","6","4"],a:0},
{t:'func',q:"Hàm f trả về giá trị 13 khi f được định nghĩa là?",o:["int f(int x){ return x + 3; } và gọi f(10)","int f(int x){ return x + 1; } và gọi f(10)","int f(int x){ return x * 3; } và gọi f(4)","int f(int x){ return x - 3; } và gọi f(16)"],a:0},
{t:'func',q:"Khai báo nào là cú pháp hợp lệ cho một hàm C++ có tên f?",o:["int f(int x)","f(int x)","int (f) x","f x int"],a:0},
{t:'func',q:"Hàm void không trả về giá trị. Phát biểu nào đúng?",o:["Không thể gán giá trị của lời gọi hàm void cho một biến","void luôn trả về 0","void chỉ dùng được trong main","void phải khai báo sau main"],a:0},
{t:'func',q:"int f(){ int x = 1; } (không có câu lệnh return). Người gọi f nhận được?",o:["Giá trị không xác định (undefined behavior)","Luôn nhận 1","Luôn nhận 0","Lỗi biên dịch ngay"],a:0},
{t:'func',q:"Biến x khai báo bên trong thân hàm f có phạm vi (scope)?",o:["Chỉ tồn tại trong thân f, mất khi f kết thúc","Tồn tại toàn chương trình","Tồn tại trong tất cả các hàm khác","Tồn tại đến khi kết thúc chương trình"],a:0},
{t:'func',q:"for (int i = 0; i < 5; i++) f(); với f(){ int x = 0; x++; cout << x; } sẽ in ra?",o:["1 1 1 1 1","1 2 3 4 5","0 1 2 3 4","5 5 5 5 5"],a:0},
{t:'func',q:"void f(int x){ x = 99; } gọi f(5) với biến int x = 5 (ngoài f). Giá trị x ở ngoài sau gọi là?",o:["5","99","0","Lỗi chương trình"],a:0},
{t:'func',q:"int f(int x){ return 2 * x; } Giá trị f(21) là?",o:["42","21","41","2"],a:0},
{t:'func',q:"void f(int &x){ x = x * 2; } với x = 4 ở ngoài, sau f(x) thì x bằng?",o:["8","4","16","0"],a:0},
{t:'func',q:"Tham số có dấu & trong khai báo (void f(int &x)) được truyền kiểu gì?",o:["Tham chiếu (pass-by-reference)","Giá trị (pass-by-value)","Trỏ (pointer)","Mảng"],a:0},
{t:'func',q:"Tham số không có dấu & (void f(int x)) được truyền kiểu gì?",o:["Giá trị (pass-by-value)","Tham chiếu (pass-by-reference)","Đổi chỗ (swap)","Trỏ (pointer)"],a:0},
{t:'func',q:"int f(){ int x = 1; x = x + 1; cout << x; } gọi 3 lần sẽ in?",o:["1 1 1","2 2 2","2 3 4","1 2 3"],a:1},
{t:'func',q:"int x = 5 (biến toàn cục). void add(){ x = x + 5; } gọi add() hai lần, x bằng?",o:["15","10","5","0"],a:0},
{t:'func',q:"int f(int n){ int n = n + 1; return n; } — biến n trong f che (shadow) biến toàn cục. f(4) trả về?",o:["5","4","9","Lỗi biên dịch"],a:0},
{t:'func',q:"Hàm f phải được khai báo (định nghĩa) trước khi dùng ở đâu trong chương trình?",o:["Trước vị trí gọi f (bên trên hoặc có khai báo trước)","Sau vị trí gọi, bất kể đâu","Không cần, trình biên dịch tự tìm","Chỉ cần trong cùng một file"],a:0},
{t:'func',q:"int x = 5 (toàn cục). void f(){ int x = 10; } sau f() thì x toàn cục bằng?",o:["5","10","15","0"],a:0},
{t:'func',q:"Hai hàm cùng tên nhưng khác kiểu/số lượng tham số gọi là gì?",o:["Overloading (quá tải hàm)","Recursion (đệ quy)","Inheritance (kế thừa)","Exception (ngoại lệ)"],a:0},
{t:'func',q:"int g(int a, int b = 2){ return a + b; } Giá trị g(10) là?",o:["12","10","2","Lỗi vì thiếu tham số"],a:0},
{t:'func',q:"Tham số có giá trị mặc định (default argument) đặt ở đâu?",o:["Bên phải (sau) các tham số không mặc định","Bên trái, trước các tham số khác","Bất kỳ vị trí nào","Chỉ được một tham số duy nhất"],a:0},
{t:'func',q:"int h(int a, int b){ if (a > b) return a; return b; } Kết quả h(3, 7) là?",o:["7","3","10","0"],a:0},
{t:'func',q:"Câu lệnh return có tác dụng gì trong hàm?",o:["Kết thúc hàm và (nếu có kiểu trả về) trả giá trị về cho người gọi","Xóa biến toàn cục","Tạo biến mới","Chuyển sang vòng lặp"],a:0},
{t:'func',q:"int add(int a, int b){ return a + b; } Giá trị add(add(1, 2), add(3, 4)) là?",o:["10","7","9","12"],a:0},
{t:'func',q:"Hàm int f(int n) gọi f(n - 1) cho đến khi n = 0 thì f(5) gọi f bao nhiêu lần (không kể lần gọi ban đầu)?",o:["5","4","6","0"],a:0},
{t:'func',q:"int f(int a, int b){ return a + b; } — f(1) hợp lệ không?",o:["Không, thiếu một tham số","Có, b nhận giá trị mặc định","Có, tự động b = 0","Lỗi runtime"],a:0},
{t:'func',q:"int f(int n){ return 3.7; } (chuyển đổi ngầm) f(1) trả về?",o:["3","4","3.7","Lỗi biên dịch"],a:0},
{t:'rec',q:"Hàm đệ quy mà không có (hoặc không bao giờ đạt được) điều kiện dừng (base case) sẽ?",o:["Gây đệ quy vô hạn và tràn bộ nhớ stack (stack overflow)","Chạy bình thường không giới hạn","Tự dừng sau 1000 lần","Biên dịch lỗi"],a:0},
{t:'rec',q:"Phần của hàm đệ quy dừng quá trình gọi lại (không gọi tiếp) gọi là gì?",o:["Base case (trường hợp cơ sở)","Recursion case","Overload","Pointer"],a:0},
{t:'rec',q:"int f(int n){ if (n == 1) return 1; return n * f(n - 1); } — f(5) (giai thừa 5) bằng?",o:["120","25","10","5"],a:0},
{t:'rec',q:"int f(int n){ if (n == 0) return 1; return n * f(n - 1); } — f(0) bằng?",o:["1","0","Lỗi","1!"],a:0},
{t:'rec',q:"int f(int n){ if (n == 0) return 1; return n * f(n - 1); } — f(6) bằng?",o:["720","120","360","6"],a:0},
{t:'rec',q:"int s(int n){ if (n < 10) return n; return n % 10 + s(n / 10); } — s(1234) (tổng các chữ số) bằng?",o:["10","7","8","1234"],a:0},
{t:'rec',q:"int cnt(int n){ if (n < 10) return 1; return 1 + cnt(n / 10); } — cnt(100) (số chữ số) bằng?",o:["3","2","1","4"],a:0},
{t:'rec',q:"int cnt(int n){ if (n < 10) return 1; return 1 + cnt(n / 10); } — cnt(999) bằng?",o:["3","2","9","999"],a:0},
{t:'rec',q:"Đảo ngược các chữ số của số 1234 (gọi là đảo số) ta được?",o:["4321","1234","3421","9999"],a:0},
{t:'rec',q:"Số 12321 (đảo lại vẫn 12321) được gọi là gì?",o:["Số palindromic (số đối xứng)","Số nguyên tố","Số hoàn hảo","Số lũy thừa"],a:0},
{t:'rec',q:"int f(int n){ if (n == 0 || n == 1) return n; return f(n - 1) + f(n - 2); } — f(10) (Fibonacci) bằng?",o:["55","34","89","144"],a:0},
{t:'rec',q:"int f(int n){ if (n == 0 || n == 1) return n; return f(n - 1) + f(n - 2); } — f(12) bằng?",o:["144","89","233","21"],a:0},
{t:'rec',q:"int f(int n){ if (n == 0 || n == 1) return n; return f(n - 1) + f(n - 2); } — f(5) bằng?",o:["5","3","13","8"],a:0},
{t:'rec',q:"Hàm Fibonacci trên: f(5) được gọi là gốc, tổng số lần thực hiện hàm f (kể cả các lời gọi lồng nhau) bằng?",o:["15","14","11","5"],a:0},
{t:'rec',q:"Hàm Fibonacci trên: f(6) được gọi là gốc, tổng số lần thực hiện f (kể cả lời gọi gốc f(6)) bằng?",o:["25","21","14","8"],a:0},
{t:'rec',q:"int f(int a, int b){ if (b == 0) return a; return f(a + b, b - 1); } — f(2, 1) bằng?",o:["3","2","1","4"],a:0},
{t:'rec',q:"void f(int n){ if (n > 9) return; cout << n; f(n + 2); } — f(1) in ra?",o:["1 3 5 7 9","1 3 5 7 9 11","1 2 3 4 5","Vô hạn"],a:0},
{t:'rec',q:"int g(int n){ if (n == 0) return 0; return g(n - 1) + (n % 2 == 0 ? n : 0); } — g(5) (tổng các số chẵn từ 1 đến 5) bằng?",o:["6","0","10","5"],a:0},
{t:'rec',q:"int f(int n){ if (n == 0) return 1; return f(n - 2); } — f(5) sẽ?",o:["Đệ quy vô hạn (không bao giờ đạt base case n = 0)","Trở về 1","Trở về 0","Lỗi biên dịch"],a:0},
{t:'rec',q:"Đệ quy f(n) = f(n - 1) + f(n - 2) (Fibonacci naive) có độ phức tạp theo n là?",o:["O(2^n)","O(n)","O(log n)","O(n^2)"],a:0},
{t:'sort',q:"Điều kiện bắt buộc để áp dụng tìm kiếm nhị phân (binary search) trên mảng là?",o:["Mảng đã sắp xếp (tăng hoặc giảm)","Mảng bất kỳ","Mảng có số lượng chẵn","Mảng không có phần tử trùng"],a:0},
{t:'sort',q:"Số bước (số lần kiểm tra phần tử giữa) TỐI ĐA của tìm kiếm nhị phân trên mảng 1000 phần tử là?",o:["10","9","1000","500"],a:0},
{t:'sort',q:"Độ phức tạp thời gian của tìm kiếm nhị phân (binary search) là?",o:["O(log n)","O(n)","O(n log n)","O(n^2)"],a:0},
{t:'sort',q:"Tìm kiếm tuần tự (linear search) trên mảng 1000 phần tử đã sắp xếp, trường hợp xấu nhất cần bao nhiêu lần so sánh?",o:["1000","500","10","9"],a:0},
{t:'sort',q:"Trường hợp xấu nhất (worst case) của sắp xếp nổi bọt (bubble sort) là?",o:["Mảng sắp xếp ngược (giảm dần)","Mảng đã sắp xếp tăng","Mảng có một phần tử","Mảng toàn phần tử bằng nhau"],a:0},
{t:'sort',q:"Độ phức tạp thời gian của sắp xếp nổi bọt (bubble sort) là?",o:["O(n^2)","O(n)","O(log n)","O(n log n)"],a:0},
{t:'sort',q:"Số lần so sánh tối đa của sắp xếp nổi bọt (bubble sort) chuẩn (giảm dần phạm vi trong mỗi lượt) trên mảng n phần tử là?",o:["n(n-1)/2","n^2","n(n+1)/2","n log n"],a:0},
{t:'sort',q:"Đổi chỗ 1 lần đầu tiên (pass 1) của sắp xếp nổi bọt (giảm n lần lặp) trên mảng [3, 1, 4, 2] cho kết quả?",o:["1, 3, 2, 4","1, 3, 4, 2","3, 1, 2, 4","2, 3, 1, 4"],a:0},
{t:'sort',q:"Sau 2 pass của sắp xếp nổi bọt trên mảng [3, 1, 4, 2], mảng là?",o:["1, 2, 3, 4","1, 3, 2, 4","3, 1, 2, 4","1, 2, 4, 3"],a:0},
{t:'sort',q:"Sắp xếp chọn (selection sort) mỗi lượt chọn phần tử nhỏ nhất rồi đặt đúng chỗ. Số lần đổi chỗ tối đa trên mảng n phần tử là?",o:["n - 1","n","n^2","log n"],a:0},
{t:'sort',q:"Sắp xếp chọn (selection sort) trên mảng 6 phần tử luôn cần chính xác bao nhiêu lần so sánh (bất kể thứ tự ban đầu)?",o:["15","21","10","6"],a:0},
{t:'sort',q:"Sắp xếp chèn (insertion sort) có hiệu quả nhất khi?",o:["Mảng gần như đã sắp xếp","Mảng hoàn toàn ngược","Mảng ngẫu nhiên","Mảng toàn phần tử bằng nhau"],a:0},
{t:'sort',q:"Trường hợp tốt nhất (best case) của sắp xếp chèn (insertion sort) có độ phức tạp là?",o:["O(n)","O(n log n)","O(n^2)","O(log n)"],a:0},
{t:'sort',q:"Mỗi bước của tìm kiếm nhị phân làm gì với khoảng cần tìm?",o:["Loại bỏ khoảng nửa còn lại","Đảo khoảng đó","Đếm phần tử","Xóa phần tử giữa"],a:0},
{t:'sort',q:"Số bước tối đa của tìm kiếm nhị phân trên mảng 64 phần tử là?",o:["7","6","8","5"],a:0},
{t:'sort',q:"Số bước tối đa của tìm kiếm nhị phân trên mảng 100 phần tử là?",o:["7","6","8","100"],a:0},
{t:'sort',q:"Tìm kiếm nhị phân trên mảng CHƯA sắp xếp sẽ cho kết quả đúng không?",o:["Không, chỉ đúng với mảng đã sắp xếp","Có, luôn đúng","Đúng 50% trường hợp","Đúng nếu mảng có ít hơn 10 phần tử"],a:0},
{t:'sort',q:"Sắp xếp chọn (selection sort) trên mảng 4 phần tử cần bao nhiêu lần so sánh?",o:["6","10","4","8"],a:0},
{t:'sort',q:"Đổi chỗ (swap) lần đầu của sắp xếp chọn trên mảng [5, 3, 8, 1] (chọn phần tử nhỏ nhất) cho kết quả?",o:["1, 3, 8, 5","1, 3, 5, 8","5, 1, 8, 3","3, 5, 8, 1"],a:0},
{t:'sort',q:"Để tìm một phần tử trong mảng 1000 phần tử ĐÃ SẮP XẾP, thuật toán tối ưu (ít so sánh nhất trong các phương án) là?",o:["Tìm kiếm nhị phân","Tìm kiếm tuần tự","Sắp xếp lại rồi tìm kiếm tuần tự","Đảo mảng rồi tìm kiếm tuần tự"],a:0},
{t:'oob',q:"Trong C++, điểm khác nhau chính giữa struct và class là gì?",o:["Chỉ struct có kế thừa","Chỉ class có kế thừa","Quyền truy cập mặc định khác nhau","struct không thể có constructor"],a:2},
{t:'oob',q:"Trong struct, quyền truy cập mặc định của dữ liệu là gì?",o:["public","private","protected","không"],a:0},
{t:'oob',q:"Trong class, quyền truy cập mặc định của dữ liệu là gì?",o:["public","private","protected","không"],a:1},
{t:'oob',q:"Kích thước của struct rỗng trong C++ thường là bao nhiêu byte?",o:["0","1","2","8"],a:1},
{t:'oob',q:"Default constructor được dùng khi nào?",o:["Khi khởi tạo object không có tham số","Khi gán object","Khi hủy object","Khi copy object"],a:0},
{t:'oob',q:"Một class có nhiều constructor khác nhau được gọi là gì?",o:["Constructor overload","Constructor override","Constructor virtual","Constructor abstract"],a:0},
{t:'oob',q:"Copy constructor được gọi khi nào?",o:["Khi khởi tạo object từ object khác cùng loại","Khi gán object","Khi hủy object","Khi khởi tạo object không tham số"],a:0},
{t:'oob',q:"Khi thực hiện a = b với a, b cùng class, C++ gọi gì?",o:["Copy assignment operator","Copy constructor","Destructor","Default constructor"],a:0},
{t:'oob',q:"Một class quản lý vùng nhớ động bằng con trỏ nên định nghĩa ba thành phần nào?",o:["Destructor, copy constructor, copy assignment","Constructor, destructor, operator new","Copy constructor, move constructor, destructor","Copy assignment, move assignment, destructor"],a:0},
{t:'oob',q:"Destructor có thể nhận tham số không?",o:["Không","Được","Được nếu là const","Được nếu là static"],a:0},
{t:'oob',q:"Mục đích chính của virtual destructor trong class base là gì?",o:["Đảm bảo hủy đúng khi dùng con trỏ base đến object derived","Tăng tốc hủy object","Cho phép khai báo nhiều destructor","Tạo object mới"],a:0},
{t:'oob',q:"Trong khởi tạo object derived, constructor của base class được gọi như thế nào?",o:["Trước constructor derived","Sau constructor derived","Khi destructor derived","Không gọi"],a:0},
{t:'oob',q:"Trong hủy object derived, destructor của base class được gọi như thế nào?",o:["Sau destructor derived","Trước destructor derived","Trùng với destructor derived","Không gọi"],a:0},
{t:'oob',q:"Khi kế thừa public, thành viên public của class base trong class derived có quyền truy cập là gì?",o:["public","protected","private","không truy cập"],a:0},
{t:'oob',q:"Khi kế thừa private, thành viên public của class base trong class derived có quyền truy cập là gì?",o:["public","protected","private","không truy cập"],a:2},
{t:'oob',q:"Khi kế thừa protected, thành viên public của class base trong class derived có quyền truy cập là gì?",o:["public","protected","private","không truy cập"],a:1},
{t:'oob',q:"Quyền protected cho phép ai truy cập thành viên?",o:["Chỉ class gốc","Class gốc và class kế thừa","Tất cả","Chỉ class derived"],a:1},
{t:'oob',q:"Friend function có thể truy cập thành viên nào của class?",o:["Chỉ public","Chỉ private","Chỉ protected","Cả private và protected"],a:3},
{t:'oob',q:"Static member của class khác với member thường ở điểm nào?",o:["Chỉ có một bản cho cả class, không phụ thuộc object","Có thể có nhiều bản mỗi object","Không thể là dữ liệu","Không thể là hàm"],a:0},
{t:'oob',q:"Const member của class phải được khởi tạo ở đâu?",o:["Trong danh sách khởi tạo constructor","Sau constructor","Trong bất kỳ hàm","Không cần khởi tạo"],a:0},
{t:'oob',q:"Reference member của class phải được khởi tạo ở đâu?",o:["Trong danh sách khởi tạo constructor","Sau constructor","Trong bất kỳ hàm","Không cần khởi tạo"],a:0},
{t:'oob',q:"Khi muốn overload toán tử cho phép hạng tử trái không phải kiểu class, ta nên khai báo gì?",o:["Friend function","Static member","Protected member","Destructor"],a:0},
{t:'oob',q:"Operator<< thường nên được khai báo như thế nào?",o:["Non-member hoặc friend","Static member","Const member","Protected member"],a:0},
{t:'oob',q:"Operator+ của class số thường nên trả về gì?",o:["Giá trị","Tham chiếu đến chính object","Void","Pointer"],a:0},
{t:'oob',q:"Operator[] của container thường nên trả về gì?",o:["Tham chiếu đến phần tử","Giá trị copy","Void","Pointer"],a:0},
{t:'oob',q:"Prefix ++ ( ++obj ) thường nên trả về gì?",o:["Tham chiếu đến object","Giá trị copy","Void","Pointer"],a:0},
{t:'oob',q:"Postfix ++ ( obj++ ) thường nên trả về gì?",o:["Giá trị cũ","Giá trị mới","Void","Pointer"],a:0},
{t:'oob',q:"Cụm default constructor = default; trong class có ý nghĩa gì?",o:["Yêu cầu compiler sinh constructor mặc định","Xóa constructor","Khai báo constructor trống","Tạo constructor có tham số"],a:0},
{t:'oob',q:"Hàm thành viên const có thể làm gì với object?",o:["Chỉ đọc, không thay đổi dữ liệu","Thay đổi dữ liệu","Chỉ thay đổi static member","Xóa object"],a:0},
{t:'oob',q:"Class có ít nhất một hàm virtual thuần được gọi là gì?",o:["Abstract class","Concrete class","Friend class","Template class"],a:0},
{t:'adv',q:"Khi tính tổng 10^6 số, mỗi số tới 10^9, ta nên dùng kiểu dữ liệu nào?",o:["int","long long","short","char"],a:1},
{t:'adv',q:"Khi n = 10^5 và cần tính n^2 = 10^10, int có đủ không?",o:["Đủ","Không đủ","Tùy máy","Chỉ khi mod"],a:1},
{t:'adv',q:"Khi tính tích hai số tới 10^9, ta nên dùng gì?",o:["int","long long","float","char"],a:1},
{t:'adv',q:"Trong modulo p, khi nhân hai số x, y (x, y < p, p ~ 10^9), ta nên dùng gì?",o:["long long","int","float","double"],a:0},
{t:'adv',q:"Khi p = 10^9 + 7, giá trị modulo của một số không âm nằm trong khoảng nào?",o:["0 đến p - 1","1 đến p","0 đến p","1 đến p - 1"],a:0},
{t:'adv',q:"Khi dùng bitmask để lưu tập hợp k phần tử, ta cần bao nhiêu bit?",o:["k","k + 1","2^k","log2(k)"],a:0},
{t:'adv',q:"Để kiểm tra phần tử thứ i (0-based) trong bitmask x, ta dùng biểu thức nào?",o:["(x >> i) & 1","x & i","x ^ i","(x << i) & 1"],a:0},
{t:'adv',q:"Để thêm phần tử thứ i vào bitmask x, ta dùng gì?",o:["x | (1 << i)","x & (1 << i)","x ^ (1 << i)","x + i"],a:0},
{t:'adv',q:"Để xóa phần tử thứ i khỏi bitmask x, ta dùng gì?",o:["x & ~(1 << i)","x | (1 << i)","x ^ (1 << i)","x - i"],a:0},
{t:'adv',q:"Để liệt kê tất cả tập con của n phần tử bằng bitmask, ta duyệt m từ 0 đến giá trị nào?",o:["(1 << n) - 1","n - 1","2n","n^2"],a:0},
{t:'adv',q:"Priority queue mặc định của C++ là gì?",o:["Max-heap","Min-heap","Hàng đợi FIFO","Stack"],a:0},
{t:'adv',q:"Để dùng priority_queue như min-heap với int, ta cần khai báo gì?",o:["greater<int>","less<int>","int","vector<int>"],a:0},
{t:'adv',q:"set lưu các phần tử như thế nào?",o:["Sắp xếp tăng dần và không trùng","Không sắp xếp và trùng","Giữ thứ tự chèn","Lặp lại"],a:0},
{t:'adv',q:"map lưu các cặp key-value như thế nào?",o:["Sắp xếp theo key tăng dần và key không trùng","Sắp xếp theo value","Giữ thứ tự chèn","Key có thể trùng"],a:0},
{t:'adv',q:"unordered_map khác map ở điểm nào?",o:["Không sắp xếp, tìm kiếm trung bình O(1)","Sắp xếp theo key","Chỉ dùng số","Chỉ dùng chuỗi"],a:0},
{t:'adv',q:"multiset khác set ở điểm nào?",o:["Cho phép phần tử trùng","Không cho phần tử trùng","Sắp xếp ngược","Chỉ dùng số"],a:0},
{t:'adv',q:"Để mở file chỉ đọc bằng ifstream, ta cần gì?",o:["ios::in","ios::out","ios::app","ios::binary"],a:0},
{t:'adv',q:"Để mở file chỉ ghi bằng ofstream, ta cần gì?",o:["ios::out","ios::in","ios::app","ios::binary"],a:0},
{t:'adv',q:"Để nối thêm vào cuối file mà không xóa nội dung, ta dùng gì?",o:["ios::app","ios::trunc","ios::binary","ios::in"],a:0},
{t:'adv',q:"Để xóa nội dung file khi mở, ta dùng gì?",o:["ios::trunc","ios::app","ios::binary","ios::in"],a:0},
{t:'adv',q:"Để đọc/ghi byte thô không chuyển đổi dòng, ta dùng gì?",o:["ios::binary","không dùng ios::binary","ios::app","ios::trunc"],a:0},
{t:'adv',q:"Để mở cùng lúc đọc và ghi bằng fstream, ta dùng gì?",o:["ios::in | ios::out","ios::in","ios::out","ios::binary"],a:0},
{t:'adv',q:"Để đọc một dòng từ file, ta thường dùng gì?",o:["getline","cin","scanf","read"],a:0},
{t:'adv',q:"Để đọc từng token từ file, ta dùng gì?",o:["operator >>","getline","fread","gets"],a:0},
{t:'adv',q:"Sau khi dùng file, ta nên làm gì để giải phóng tài nguyên?",o:["file.close()","file.open()","file.flush()","delete file"],a:0},
{t:'adv',q:"Khi đọc file, nếu đến hết file, bit nào được đặt?",o:["eofbit","failbit","badbit","setpos"],a:0},
{t:'adv',q:"Khi đọc vào biến không hợp lệ, bit nào được đặt?",o:["failbit","eofbit","badbit","tellg"],a:0},
{t:'adv',q:"Sau khi đọc x bằng >> rồi getline(s), getline thường đọc dòng gì nếu không ignore newline?",o:["Dòng rỗng","Dòng kế tiếp","Dòng cuối","Không đọc"],a:0},
{t:'adv',q:"Trước khi getline, ta dùng cin.ignore() để làm gì?",o:["Bỏ ký tự newline còn trong buffer","Đóng file","Tạo file","Xóa buffer"],a:0},
{t:'adv',q:"endl và ký tự xuống dòng khác nhau ở điểm nào?",o:["endl flush buffer, ký tự xuống dòng không","ký tự xuống dòng flush buffer, endl không","Giống hệt","endl chỉ dùng cho int"],a:0},
{t:'adv',q:"Khi in output, thiếu hoặc thừa xuống dòng cuối có thể gây gì?",o:["Thất điểm nếu strict","Không ảnh hưởng","Luôn đúng","Chỉ ảnh hưởng file input"],a:0},
{t:'adv',q:"Với lệnh diff, chế độ nào so sánh chính xác từng ký tự?",o:["diff","diff -w","diff -r","diff -i"],a:0},
{t:'adv',q:"Khi muốn bỏ qua khác biệt khoảng trắng, ta nên dùng gì?",o:["diff -w","diff","cmp","md5sum"],a:0},
{t:'adv',q:"Khi cần tăng tốc I/O, ta thường dùng gì?",o:["ios::sync_with_stdio(false); cin.tie(0);","system()","sleep()","exit()"],a:0},
{t:'adv',q:"Trong đệ quy + memoization, memoization giúp gì?",o:["Tránh tính lại trạng thái đã gặp","Xóa đệ quy","Tăng stack","Giảm bộ nhớ"],a:0},
];

const EXAM_BANK_DEF = {
  "exam5": {
    name: "Đề luyện 1: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [0,16,42,55,91,98,144,178,204,230,235,277,318,2,30,41,52,93,107,163,189,206,223,245,263,299,11,19,36,58,70,95,142,171,203,234,236,278,294,6]
  },
  "exam6": {
    name: "Đề luyện 2: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [22,41,54,73,117,128,175,199,232,243,272,314,15,29,37,55,74,118,141,189,214,234,238,261,302,10,23,38,51,78,121,147,187,201,220,253,273,300,5,18]
  },
  "exam7": {
    name: "Đề luyện 3: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [43,59,80,99,148,166,198,220,237,256,289,15,16,38,53,87,107,147,175,190,233,241,283,317,10,35,36,49,79,100,142,167,202,227,236,281,290,2,25,37]
  },
  "exam8": {
    name: "Đề luyện 4: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [59,75,112,161,176,190,219,237,267,309,10,16,36,56,92,122,140,174,200,215,253,273,311,9,34,40,55,66,119,156,165,205,233,250,280,316,11,32,43,57]
  },
  "exam9": {
    name: "Đề luyện 5: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [67,122,149,182,197,234,238,283,308,5,20,37,48,71,104,128,174,194,222,236,280,317,8,24,38,55,74,101,130,176,205,217,244,282,305,14,21,43,56,85]
  },
  "exam10": {
    name: "Đề luyện 6: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [110,141,180,201,217,254,257,313,15,35,45,50,62,121,155,170,199,215,242,258,315,3,21,37,53,90,96,134,174,192,219,247,283,289,6,32,46,51,86,111]
  },
  "exam11": {
    name: "Đề luyện 7: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [158,186,206,219,254,283,319,10,20,43,51,71,97,142,168,199,223,250,266,289,13,27,36,57,81,100,154,171,205,230,247,260,300,4,18,46,52,93,121,139]
  },
  "exam12": {
    name: "Đề luyện 8: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [168,198,228,254,279,316,14,26,41,50,89,108,129,165,204,225,242,273,298,2,32,46,58,77,119,142,176,196,232,243,263,309,13,24,45,56,92,114,163,172]
  },
  "exam13": {
    name: "Đề luyện 9: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [200,231,248,276,308,14,32,40,57,90,106,146,168,204,234,249,266,300,6,19,45,50,80,102,126,183,192,220,237,256,315,3,24,43,55,86,110,138,166,191]
  },
  "exam14": {
    name: "Đề luyện 10: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [229,241,276,302,8,33,44,50,61,110,162,180,193,217,243,281,298,3,23,38,57,78,105,163,170,190,230,240,265,310,6,30,47,56,74,117,126,165,195,233]
  },
  "exam15": {
    name: "Đề luyện 11: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [235,278,310,4,23,45,55,61,104,131,177,208,218,249,279,285,7,17,40,50,86,120,130,182,201,221,244,264,307,6,35,39,53,93,99,154,179,207,220,250]
  },
  "exam16": {
    name: "Đề luyện 12: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [264,294,11,16,38,57,79,122,148,184,190,231,238,262,292,2,24,46,52,69,115,131,187,200,228,247,258,298,14,17,42,58,91,98,162,181,194,222,241,274]
  },
  "exam17": {
    name: "Đề luyện 13: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [307,11,31,45,48,86,109,155,186,200,226,253,261,313,9,22,40,56,73,103,151,176,207,217,252,281,312,5,18,43,50,72,106,136,181,206,229,237,267,299]
  },
  "exam18": {
    name: "Đề luyện 14: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [14,20,45,54,90,117,141,180,193,216,237,255,293,5,16,41,52,76,106,137,181,210,224,251,259,290,7,24,40,51,84,122,160,175,201,228,240,279,303,3]
  },
  "exam19": {
    name: "Đề luyện 15: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [20,44,57,70,116,153,172,201,222,249,275,289,4,34,40,55,74,103,140,174,206,217,239,271,297,7,18,39,54,94,102,142,175,205,219,247,280,303,10,19]
  },
  "exam20": {
    name: "Đề luyện 16: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [42,50,88,96,147,182,195,221,248,265,292,3,21,41,58,87,107,129,174,200,227,243,284,295,9,30,46,53,92,114,158,189,211,231,254,272,299,2,29,47]
  },
  "exam21": {
    name: "Đề luyện 17: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [58,82,120,157,175,206,217,238,283,319,12,22,39,48,68,123,140,188,199,223,247,276,310,15,31,36,54,75,100,135,174,202,222,254,275,304,14,34,45,57]
  },
  "exam22": {
    name: "Đề luyện 18: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [64,98,159,179,196,227,236,255,292,9,22,41,51,82,115,129,174,208,222,244,272,287,7,30,47,52,67,108,142,188,214,215,252,259,303,8,26,42,58,84]
  },
  "exam23": {
    name: "Đề luyện 19: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [108,148,186,198,217,246,284,315,7,21,46,54,72,100,127,171,200,226,242,268,303,5,22,40,50,81,121,143,181,205,225,245,264,294,3,27,36,51,94,110]
  },
  "exam24": {
    name: "Đề luyện 20: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [154,166,212,217,254,272,316,11,31,46,52,81,106,155,177,200,223,241,266,301,7,29,36,49,74,121,145,178,213,220,236,257,313,6,16,42,56,94,97,138]
  },
  "exam25": {
    name: "Đề luyện 21: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [166,203,233,252,278,303,12,27,36,54,92,116,140,173,212,226,242,259,298,7,25,37,58,89,113,131,170,201,218,251,274,307,4,29,45,52,65,115,132,171]
  },
  "exam26": {
    name: "Đề luyện 22: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [198,215,253,273,307,8,30,40,51,65,109,157,175,212,221,248,266,319,6,26,42,52,81,112,159,176,211,226,243,271,292,1,32,45,55,76,117,139,170,190]
  },
  "exam27": {
    name: "Đề luyện 23: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [227,245,283,298,7,25,43,51,80,119,126,188,200,223,249,280,300,12,23,42,53,83,106,137,167,208,226,244,275,291,13,30,39,59,69,108,138,166,198,233]
  },
  "exam28": {
    name: "Đề luyện 24: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [253,284,318,2,22,41,54,64,120,142,179,190,224,235,258,286,7,28,40,55,74,124,130,165,198,215,240,271,319,13,23,37,58,65,96,141,186,209,225,249]
  },
  "exam29": {
    name: "Đề luyện 25: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [262,301,15,34,38,53,76,124,129,167,192,217,244,272,304,3,23,41,52,82,106,137,188,208,225,241,282,305,4,25,47,57,70,103,157,174,200,224,246,271]
  },
  "exam30": {
    name: "Đề luyện 26: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [304,14,16,44,48,73,106,157,174,208,228,239,269,289,15,23,40,51,74,115,138,180,206,223,250,273,306,8,26,37,55,68,119,143,178,198,234,237,274,299]
  },
  "exam31": {
    name: "Đề luyện 27: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [13,24,36,53,90,106,137,181,206,222,239,264,303,10,22,42,52,61,107,153,172,213,224,238,283,316,3,28,45,57,63,119,136,180,197,221,246,279,309,4]
  },
  "exam32": {
    name: "Đề luyện 28: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [19,46,48,67,116,138,170,203,233,254,277,299,8,21,44,56,75,120,141,183,197,219,239,281,290,2,35,42,59,76,113,137,185,210,216,241,257,305,13,17]
  },
  "exam33": {
    name: "Đề luyện 29: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [41,52,61,123,146,172,193,222,239,273,295,8,27,45,49,89,107,151,175,209,220,246,255,306,5,24,43,56,69,97,133,186,197,234,252,264,308,3,34,47]
  },
  "exam34": {
    name: "Đề luyện 30: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [57,89,97,153,174,197,216,239,269,294,13,28,42,52,79,124,141,177,200,230,240,281,312,4,27,45,51,82,110,155,185,199,231,237,272,293,2,34,36,58]
  },
  "exam35": {
    name: "Đề luyện 31: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [61,104,128,177,195,220,254,257,311,14,23,44,55,93,124,131,175,197,223,250,262,291,8,16,46,48,94,114,155,174,200,233,239,265,297,3,31,42,49,81]
  },
  "exam36": {
    name: "Đề luyện 32: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [105,156,167,196,216,239,281,317,0,26,47,57,81,110,140,173,201,217,243,279,291,8,22,44,48,71,115,152,165,191,233,244,276,301,2,19,39,52,66,109]
  },
  "exam37": {
    name: "Đề luyện 33: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [151,171,193,215,253,260,313,12,21,38,53,91,114,127,185,201,224,252,267,315,2,32,36,54,68,112,138,182,197,229,243,284,293,9,33,39,58,60,102,139]
  },
  "exam38": {
    name: "Đề luyện 34: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [188,208,217,250,278,290,11,28,42,57,60,95,151,180,195,227,243,275,299,14,18,37,58,67,109,161,165,207,225,241,256,303,10,32,44,49,76,117,139,169]
  },
  "exam39": {
    name: "Đề luyện 35: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [196,219,238,270,306,2,28,41,57,76,111,129,182,194,228,250,267,302,7,34,37,53,82,122,153,169,208,230,251,255,307,0,20,47,51,64,124,141,176,190]
  },
  "exam40": {
    name: "Đề luyện 36: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [226,249,260,295,7,18,42,51,63,97,129,170,207,230,235,282,300,4,24,47,49,87,107,150,188,201,221,250,256,308,2,28,44,50,66,99,146,167,203,232]
  },
  "exam41": {
    name: "Đề luyện 37: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [252,260,292,0,22,36,53,66,106,154,181,197,229,241,269,287,7,18,41,59,62,98,131,173,193,230,235,278,296,5,31,37,50,71,122,128,167,210,226,248]
  },
  "exam42": {
    name: "Đề luyện 38: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [259,308,3,32,37,48,73,95,150,174,194,223,249,281,315,4,24,47,53,60,97,141,188,191,221,235,276,312,9,35,40,56,86,110,152,166,207,225,250,270]
  },
  "exam43": {
    name: "Đề luyện 39: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [301,2,20,42,59,60,103,160,187,190,229,245,278,299,5,24,40,56,74,96,126,182,208,231,246,264,298,13,32,44,58,65,102,150,175,192,218,238,280,297]
  },
  "exam44": {
    name: "Đề luyện 40: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [12,28,39,52,89,124,133,183,194,227,240,273,312,0,29,42,53,79,106,127,165,191,224,245,278,306,2,33,36,50,75,114,154,185,196,215,250,281,317,5]
  },
  "exam45": {
    name: "Đề luyện 41: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [17,37,51,63,115,163,168,204,224,240,279,309,13,27,38,56,75,106,140,167,214,222,239,261,285,14,31,46,52,92,96,132,171,213,234,235,265,305,0,18]
  },
  "exam46": {
    name: "Đề luyện 42: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [40,54,70,120,146,188,191,223,249,282,298,12,32,37,53,90,107,132,174,194,234,248,255,318,3,19,42,58,80,111,149,182,208,217,247,284,315,4,18,47]
  },
  "exam47": {
    name: "Đề luyện 43: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [56,61,104,150,174,212,234,240,255,304,14,34,46,55,92,95,141,165,199,217,253,256,313,9,24,41,49,90,120,133,169,196,219,241,270,318,6,35,38,57]
  },
  "exam48": {
    name: "Đề luyện 44: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [93,110,138,174,195,232,252,259,294,3,25,36,58,68,104,131,176,210,222,238,282,297,9,23,44,56,87,122,128,187,208,230,248,269,292,15,16,43,51,80]
  },
  "exam49": {
    name: "Đề luyện 45: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [103,164,173,193,216,252,278,319,8,32,36,49,91,119,153,172,201,227,242,261,314,10,22,38,58,62,109,161,174,204,221,240,260,306,15,34,43,52,74,108]
  },
  "exam50": {
    name: "Đề luyện 46: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [147,176,199,233,253,279,309,13,32,41,54,67,122,139,168,202,223,243,266,293,12,35,37,58,63,105,130,188,205,218,251,281,308,11,29,46,49,61,109,137]
  },
  "exam51": {
    name: "Đề luyện 47: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [186,213,222,248,277,312,9,29,37,49,63,104,162,188,203,228,243,262,298,4,32,40,58,79,105,149,183,212,232,251,268,297,2,35,43,57,84,118,147,168]
  },
  "exam52": {
    name: "Đề luyện 48: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [194,223,243,268,305,12,26,42,52,86,114,140,189,203,234,251,267,287,6,21,45,55,82,102,146,187,202,233,237,270,285,14,30,37,50,89,101,143,180,214]
  },
  "exam53": {
    name: "Đề luyện 49: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [224,253,267,291,6,30,41,52,82,106,132,177,214,216,242,283,300,14,23,39,57,92,108,163,184,195,219,254,265,289,9,25,37,51,61,119,156,168,208,232]
  },
  "exam54": {
    name: "Đề luyện 50: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [250,266,300,15,21,44,52,68,122,125,183,204,215,246,278,288,6,29,40,51,86,102,133,181,214,225,252,255,307,11,18,47,56,76,118,156,173,210,232,247]
  },
  "exam55": {
    name: "Đề luyện 51: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [257,315,7,30,37,56,69,97,132,181,197,228,235,261,291,3,24,42,52,74,116,147,189,200,218,250,271,285,14,23,45,54,64,113,146,183,213,225,254,272]
  },
  "exam56": {
    name: "Đề luyện 52: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [298,5,25,41,59,82,101,162,176,197,231,250,256,311,10,23,40,51,73,107,152,187,208,217,242,258,291,0,18,36,50,61,115,156,172,207,224,239,257,297]
  },
  "exam57": {
    name: "Đề luyện 53: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [10,32,41,50,88,113,129,184,208,233,242,281,287,4,16,43,53,63,106,143,181,194,224,252,273,298,14,18,39,57,90,111,131,189,191,228,235,282,290,2]
  },
  "exam58": {
    name: "Đề luyện 54: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [35,39,54,60,114,148,165,206,234,246,282,319,1,32,41,57,75,122,140,177,205,224,240,271,313,10,26,36,55,73,106,128,181,193,230,249,272,305,4,16]
  },
  "exam59": {
    name: "Đề luyện 55: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [39,57,78,118,145,179,213,224,240,261,301,1,18,41,58,91,107,154,174,201,227,251,256,294,0,34,38,48,90,96,164,181,192,220,246,275,289,6,22,47]
  },
  "exam60": {
    name: "Đề luyện 56: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [54,68,111,146,173,203,232,241,271,314,0,19,37,59,69,96,142,179,199,225,247,259,312,1,22,39,58,63,100,153,178,193,227,244,265,306,11,16,42,55]
  },
  "exam61": {
    name: "Đề luyện 57: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [90,116,147,172,194,225,250,260,313,7,27,39,49,79,113,132,176,199,222,245,272,301,9,30,42,54,80,98,141,173,192,229,237,274,288,10,20,45,55,78]
  },
  "exam62": {
    name: "Đề luyện 58: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [100,132,179,191,215,244,275,286,1,18,37,52,66,98,127,173,201,219,242,271,304,12,23,41,56,88,104,131,182,214,229,238,272,313,14,28,46,53,81,109]
  },
  "exam63": {
    name: "Đề luyện 59: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [144,181,205,231,252,268,306,14,23,45,55,77,100,152,176,202,223,254,266,305,7,18,37,49,92,97,162,168,213,227,239,277,288,15,29,42,52,63,116,135]
  },
  "exam64": {
    name: "Đề luyện 60: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [184,193,227,246,276,299,8,30,43,52,66,112,133,170,212,228,243,278,298,10,25,40,58,90,99,140,180,195,218,240,280,294,9,18,39,54,92,119,157,167]
  },
  "exam65": {
    name: "Đề luyện 61: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [192,227,247,265,304,6,24,43,58,61,116,152,170,210,220,251,268,306,7,29,41,56,83,112,139,181,197,218,242,283,298,13,17,39,49,78,108,144,187,214]
  },
  "exam66": {
    name: "Đề luyện 62: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [222,237,274,288,6,23,40,53,65,115,135,184,196,223,249,284,301,7,24,44,52,62,107,138,179,213,234,239,275,306,15,22,42,54,91,109,127,169,214,230]
  },
  "exam67": {
    name: "Đề luyện 63: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [248,272,308,13,21,40,51,70,108,137,185,212,220,253,258,289,6,20,41,57,75,106,133,165,209,219,246,262,318,3,27,46,48,83,115,145,180,211,216,245]
  },
  "exam68": {
    name: "Đề luyện 64: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [284,286,11,28,37,51,66,99,153,188,199,234,241,269,303,4,24,36,53,86,107,152,189,208,215,245,264,294,2,34,39,52,79,119,141,175,193,226,238,270]
  },
  "exam69": {
    name: "Đề luyện 65: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [295,8,30,40,59,69,98,125,189,204,233,236,264,287,14,24,41,57,74,118,140,165,209,223,240,279,285,3,25,43,54,92,96,164,170,199,229,241,262,298]
  },
  "exam70": {
    name: "Đề luyện 66: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [9,16,44,49,87,102,125,186,196,219,244,260,296,10,23,42,53,82,107,157,173,199,225,238,269,288,11,22,45,51,67,109,147,168,213,223,241,283,298,2]
  },
  "exam71": {
    name: "Đề luyện 67: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [33,41,57,91,113,133,188,207,225,252,284,294,5,19,45,56,75,108,141,185,197,228,240,281,309,6,23,39,59,89,119,164,166,198,229,242,278,307,8,16]
  },
  "exam72": {
    name: "Đề luyện 68: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [38,59,86,115,144,169,211,226,250,269,304,6,23,45,49,91,108,135,175,210,220,254,256,307,14,29,36,52,67,110,140,178,202,224,243,265,298,4,26,46]
  },
  "exam73": {
    name: "Đề luyện 69: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [53,75,118,142,173,194,230,243,257,289,1,25,40,51,80,96,143,166,200,233,240,264,314,6,18,47,57,71,109,131,188,191,215,248,262,296,15,16,43,56]
  },
  "exam74": {
    name: "Đề luyện 70: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [87,122,157,169,194,217,248,262,296,12,28,42,53,90,124,133,176,212,223,253,261,306,9,17,39,50,72,104,154,185,202,227,244,279,319,4,26,45,57,78]
  },
  "exam75": {
    name: "Đề luyện 71: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [97,140,185,213,215,237,273,288,9,24,38,56,75,108,141,174,200,229,243,283,293,14,23,45,54,78,96,139,189,201,217,236,255,319,11,21,36,52,89,107]
  },
  "exam76": {
    name: "Đề luyện 72: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [141,186,211,229,252,257,303,15,33,36,56,87,109,164,184,202,223,244,267,319,2,20,38,53,86,119,154,174,195,217,247,274,302,3,26,40,55,64,122,133]
  },
  "exam77": {
    name: "Đề luyện 73: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [182,198,232,244,275,286,6,32,37,56,69,121,144,178,194,228,243,264,299,0,19,43,59,67,124,129,174,201,224,250,261,291,1,22,39,50,66,118,125,166]
  },
  "exam78": {
    name: "Đề luyện 74: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [190,231,252,262,303,0,22,43,53,71,119,163,177,193,226,251,269,289,7,16,37,58,84,122,132,174,194,222,248,267,312,11,27,41,48,66,115,145,167,213]
  },
  "exam79": {
    name: "Đề luyện 75: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [221,241,281,285,6,35,39,54,84,123,139,166,203,228,235,255,301,15,23,36,49,66,108,151,176,207,231,244,256,288,4,20,37,56,87,100,136,170,194,230]
  },
  "exam80": {
    name: "Đề luyện 76: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [247,278,317,12,20,47,50,72,124,148,187,194,226,239,267,290,6,31,40,49,62,109,134,173,206,234,244,268,295,11,34,44,54,88,111,131,185,212,220,248]
  },
  "exam81": {
    name: "Đề luyện 77: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [282,293,14,26,36,59,63,101,134,170,201,220,246,278,314,4,24,43,52,65,96,158,165,192,232,239,258,301,8,22,41,50,94,124,137,169,200,226,242,268]
  },
  "exam82": {
    name: "Đề luyện 78: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [292,11,35,39,59,91,95,127,177,211,234,242,272,298,3,24,42,52,73,100,126,168,208,230,236,270,313,7,31,36,48,88,110,132,166,192,233,241,268,295]
  },
  "exam83": {
    name: "Đề luyện 79: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [8,20,47,48,86,121,162,187,209,225,245,269,306,14,29,42,54,66,106,132,165,201,226,244,263,314,6,26,36,56,81,104,164,173,210,216,246,284,303,1]
  },
  "exam84": {
    name: "Đề luyện 80: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [32,44,59,88,113,158,186,209,216,237,257,304,10,25,36,56,75,95,140,170,214,230,242,262,302,1,18,42,50,70,101,160,176,201,226,236,258,309,11,35]
  },
  "exam85": {
    name: "Đề luyện 81: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [37,49,60,112,143,185,208,227,241,278,306,10,29,36,54,92,108,157,174,195,234,236,257,318,11,23,46,55,79,124,154,175,214,226,243,256,307,5,31,45]
  },
  "exam86": {
    name: "Đề luyện 82: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [52,82,95,138,172,209,228,244,273,299,2,31,44,55,91,98,144,180,199,220,253,267,315,11,35,43,54,78,119,150,173,213,224,250,257,285,3,17,46,57]
  },
  "exam87": {
    name: "Đề luyện 83: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [84,98,126,167,193,230,246,264,315,0,30,46,56,66,104,135,177,201,222,240,282,310,10,23,37,59,67,113,128,172,212,224,254,284,314,15,31,44,58,78]
  },
  "exam88": {
    name: "Đề luyện 84: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [95,148,166,211,234,249,270,290,2,29,39,59,85,117,153,175,201,219,242,264,316,0,23,37,52,68,121,147,173,213,224,254,268,289,10,35,41,53,61,105]
  },
  "exam89": {
    name: "Đề luyện 85: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [137,166,192,227,251,276,299,0,24,39,57,62,117,136,169,204,223,236,266,297,13,23,37,58,81,110,147,181,205,226,235,270,317,5,22,47,56,66,98,132]
  },
  "exam90": {
    name: "Đề luyện 86: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [180,203,217,242,275,308,5,33,44,59,72,99,155,186,202,229,244,281,298,6,31,43,58,79,119,158,170,206,231,239,271,286,8,24,37,57,75,121,133,166]
  },
  "exam91": {
    name: "Đề luyện 87: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "3.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "5.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [212,215,237,259,303,10,21,44,59,81,121,135,184,200,233,252,269,308,6,24,45,48,85,102,126,167,211,227,236,281,290,9,34,42,57,91,95,148,173,210]
  },
  "exam92": {
    name: "Đề luyện 88: mảng 2 chiều & kiểu dữ liệu & toán tử",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "4.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "6.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [219,245,259,316,5,28,38,54,68,102,142,174,210,234,241,255,300,8,23,41,57,72,109,164,171,199,226,249,266,303,12,18,42,58,83,121,147,170,200,229]
  },
  "exam93": {
    name: "Đề luyện 89: character & ASCII & cấu trúc điều kiện",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "5.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [245,284,290,10,20,43,49,74,110,160,189,201,231,246,277,292,7,22,40,54,86,114,134,181,202,228,239,274,306,2,23,44,59,94,106,158,167,213,224,248]
  },
  "exam94": {
    name: "Đề luyện 90: struct/class & vòng lặp",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "9.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [279,300,2,24,36,54,94,103,155,177,203,226,252,258,290,6,25,38,52,77,117,163,165,200,229,254,283,310,13,33,46,49,73,99,131,186,207,227,245,267]
  },
  "exam95": {
    name: "Đề luyện 91: kỹ thuật thi & I/O file & mảng 1 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "8.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "10.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [289,14,19,38,58,78,122,129,166,193,216,248,281,309,8,26,42,59,73,110,153,172,210,218,253,262,306,11,18,41,52,85,121,138,188,209,221,241,275,294]
  },
  "exam96": {
    name: "Đề luyện 92: C++ cơ bản & I/O & xâu ký tự",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "9.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "11.6", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [6,24,38,59,85,110,158,189,197,230,247,277,316,3,35,44,53,84,106,146,181,205,225,252,258,304,5,30,40,49,60,101,139,176,207,231,250,255,311,1]
  },
  "exam97": {
    name: "Đề luyện 93: kiểu dữ liệu & toán tử & hàm & tham số",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "10.6", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "13.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [30,46,50,84,112,144,183,210,226,243,259,314,14,32,40,57,76,110,140,179,205,233,241,272,296,12,35,44,55,88,113,156,187,204,223,250,265,310,13,34]
  },
  "exam98": {
    name: "Đề luyện 94: cấu trúc điều kiện & đệ quy",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "12.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "14.2", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [36,52,68,109,142,176,206,228,252,257,309,15,34,41,57,93,108,138,174,204,226,239,259,294,8,18,44,56,89,107,130,171,198,231,238,277,316,5,35,46]
  },
  "exam99": {
    name: "Đề luyện 95: vòng lặp & sắp xếp & tìm kiếm",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "13.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "15.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [51,89,102,134,171,200,226,245,258,309,4,17,47,59,67,98,144,168,199,228,247,272,315,0,31,40,52,87,99,128,183,211,232,254,284,308,8,19,36,55]
  },
  "exam100": {
    name: "Đề luyện 96: mảng 1 chiều & mảng 2 chiều",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "14.3", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "16.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [81,104,136,189,192,222,244,266,299,5,31,37,59,76,114,135,176,214,223,248,272,315,10,29,36,55,94,119,141,183,197,221,241,259,310,11,16,46,49,75]
  },
  "exam101": {
    name: "Đề luyện 97: xâu ký tự & character & ASCII",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "15.4", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "17.5", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [122,156,172,208,234,242,267,293,10,35,40,51,94,96,126,176,201,229,243,276,304,2,23,41,50,93,114,158,181,199,231,253,281,296,7,28,43,55,68,105]
  },
  "exam102": {
    name: "Đề luyện 98: hàm & tham số & struct/class",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "16.5", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "2.1", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [134,171,198,225,251,264,296,1,34,43,58,72,95,150,176,205,224,246,267,310,8,25,38,49,75,104,139,186,212,216,242,268,297,7,20,44,50,66,106,131]
  },
  "exam103": {
    name: "Đề luyện 99: đệ quy & kỹ thuật thi & I/O file",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "1.1", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [178,208,221,240,274,295,3,34,38,51,75,108,126,169,211,230,245,266,299,12,25,46,59,91,114,148,165,210,217,249,284,318,13,28,36,55,84,122,142,166]
  },
  "exam104": {
    name: "Đề luyện 100: sắp xếp & tìm kiếm & C++ cơ bản & I/O",
    timeLimit: 180,
    description: "Phần I: 40 câu trắc nghiệm (10đ). Phần II: 2 bài tự luận (10đ). Thời gian 180 phút.",
    source: "Tự soạn theo format đề thi chọn học sinh giỏi Tin học lớp 9 (trắc nghiệm + tự luận, tổng 20đ).",
    exercises: [
      { lessonKey: "2.2", exId: "ex1", fileConfig: { inp: "bai1.inp", out: "bai1.out" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { inp: "bai2.inp", out: "bai2.out" } }
    ],
    mcBank: [210,219,242,256,302,4,19,45,53,91,124,147,166,207,221,253,269,292,6,31,41,49,84,112,160,186,206,232,243,266,305,8,23,46,57,79,102,148,178,212]
  },
};

// Resolve mcBank indices -> mcQuestions (schema mà views.js dùng)
;(function(){
  for (const id of Object.keys(EXAM_BANK_DEF)) {
    const ex = EXAM_BANK_DEF[id];
    // Normalize pool {t,q,o,a} -> views.js schema {text, options, correct}
    ex.mcQuestions = (ex.mcBank || []).map(i => {
      const p = EXAM_MC_BANK[i];
      return { text: p.q, options: p.o, correct: p.a };
    });
    delete ex.mcBank;
  }
  Object.assign(EXAMS, EXAM_BANK_DEF);
})()