# 1. Giải thích cho tôi khái niệm Render-blocking trong quá trình tải trang web. Tại sao đặt script trong thẻ <head> lại gây ra hiện tượng này?
## Response
1. Render-blocking là gì?
Render-blocking (chặn hiển thị) là hiện tượng trình duyệt phải trì hoãn việc hiển thị nội dung trang web lên màn hình vì đang chờ tải hoặc xử lý một tài nguyên nào đó, chẳng hạn như CSS hoặc JavaScript.

Thông thường, trình duyệt xử lý trang web theo quy trình:
Tải HTML

Phân tích HTML (Parsing)
DOM
Cấu trúc HTML

CSSOM
Cấu trúc CSS


Render Tree
Layout (Tính toán bố cục)
Paint (Hiển thị lên màn hình)


2. Tại sao đặt script trong thẻ <head> lại gây ra hiện tượng này?
Ví dụ:
<!DOCTYPE html>
<html>
<head>
    <script src="app.js"></script>
</head>
<body>
    <h1>Hello World</h1>
</body>
</html>


Trình duyệt phân tích HTML từ trên xuống dưới. Khi gặp thẻ <script> thông thường, trình duyệt sẽ:
1. Tạm dừng phân tích HTML.
2. Tải file app.js.
3. Thực thi JavaScript.
4. Tiếp tục phân tích HTML.
5. Hiển thị nội dung trang web.
Lý do trình duyệt phải dừng lại là vì JavaScript có khả năng đọc, thay đổi hoặc bổ sung cấu trúc DOM. Trình duyệt cần đảm bảo thứ tự thực thi chính xác.

Về mặt kỹ thuật, đây trực tiếp là hiện tượng Parser-blocking (chặn phân tích HTML), từ đó có thể làm chậm quá trình render trang web.
3. Cách khắc phục
Minh họa tiến trình tải và xử lý HTML, JavaScript
Phân tích HTML

Tải JS

Thực thi JS

Script thông thường

Script với async

Script với defer

Thời gian từ trái sang phải. Độ dài các giai đoạn chỉ mang tính minh họa.
Cách 1: Đặt script cuối thẻ body
<body>
    <h1>Hello World</h1>

    <script src="app.js"></script>
</body>


Trình duyệt phân tích được phần nội dung HTML trước khi gặp JavaScript.
Cách 2: Sử dụng defer
<head>
    <script src="app.js" defer></script>
</head>


JavaScript được tải song song với quá trình phân tích HTML, nhưng chỉ thực thi sau khi HTML được phân tích hoàn tất.
Cách 3: Sử dụng async
<head>
    <script src="app.js" async></script>
</head>


JavaScript được tải song song với quá trình phân tích HTML và thực thi ngay khi tải xong. Quá trình thực thi vẫn có thể tạm dừng việc phân tích HTML.
4. So sánh
Đặc điểm	Normal	Async	Defer
Tải song song với phân tích HTML	Không	Có	Có
Có thể chặn phân tích HTML	Có	Có	Không
Chờ HTML phân tích xong mới thực thi	Không	Không	Có
Đảm bảo thứ tự thực thi giữa các script cùng loại	Có	Không	Có
Trường hợp sử dụng	Script cần chạy ngay	Analytics, tracking	Logic ứng dụng, thao tác DOM

Best Practice: Ưu tiên sử dụng defer khi đặt JavaScript trong thẻ <head> đối với các script phục vụ logic ứng dụng thông thường.

Liên tưởng đến SwiftUI: việc thực thi JavaScript đồng bộ làm trì hoãn hiển thị trang web tương tự như việc thực hiện một tác vụ nặng trên Main Thread khiến giao diện ứng dụng bị trì hoãn cập nhật. Hai cơ chế không hoàn toàn giống nhau, nhưng có chung vấn đề về việc chặn quá trình xử lý giao diện.

# 2. Tôi đang phân vân giữa việc đặt thẻ script ở cuối body và việc đặt thẻ script trên head nhưng thêm thuộc tính defer. Ưu nhược điểm của hai cách này trong thực tế là gì?

## Response
Cả hai cách đều giúp hạn chế hiện tượng Render-blocking, nhưng khác nhau chủ yếu ở thời điểm trình duyệt phát hiện, tải xuống và thực thi JavaScript.
1. Đặt script ở cuối body
<body>
    <h1>Hello World</h1>
    <p>Welcome to my website</p>

    <script src="app.js"></script>
</body>
Trình duyệt phân tích gần như toàn bộ HTML trước khi gặp thẻ script. Khi gặp script, trình phân tích sẽ dừng để chờ tải và thực thi JavaScript.

Ưu điểm:
- Đơn giản, dễ triển khai.
- Các phần tử DOM phía trên script đã được tạo khi JavaScript thực thi.
- Tương thích tốt với các trình duyệt cũ.
Nhược điểm:
- Trình phân tích HTML chính phát hiện JavaScript muộn hơn.
- Có thể kéo dài tổng thời gian tải trang.
- Vẫn gây Parser-blocking tại vị trí đặt script.
- Khó quản lý khi có nhiều file JavaScript ở cuối trang.
2. Đặt script trong head với defer
<head>
    <script src="app.js" defer></script>
</head>
<body>
    <h1>Hello World</h1>
    <p>Welcome to my website</p>
</body>
Trình duyệt phát hiện JavaScript sớm và có thể tải xuống song song với quá trình phân tích HTML. JavaScript chỉ thực thi sau khi HTML được phân tích hoàn tất.

Ưu điểm:
- Tận dụng khả năng tải tài nguyên song song.
- Không chặn quá trình phân tích HTML.
- Đảm bảo DOM đã được tạo hoàn chỉnh trước khi thực thi.
- Đảm bảo thứ tự thực thi giữa các script defer.
- Dễ quản lý các tài nguyên trong head.
Nhược điểm:
- Không phù hợp với script bắt buộc phải thực thi ngay trong quá trình phân tích HTML.
- Không có tác dụng với JavaScript inline thông thường (script không có src).
- JavaScript nặng vẫn có thể làm chậm quá trình hiển thị khi thực thi.
3. So sánh trực quan
Phân tích HTML
Tải JavaScript
Thực thi JavaScript
Script ở cuối body
Script trong head với defer
Mô hình lý tưởng hóa. Trong thực tế, trình duyệt hiện đại có Preload Scanner giúp phát hiện và tải trước cả những script ở cuối body, nên chênh lệch có thể nhỏ hơn.
4. Bảng so sánh tổng hợp
Tiêu chí	Cuối body	head + defer
Phát hiện tài nguyên	Muộn hơn	Sớm hơn
Tải song song	Có thể nhờ Preload Scanner	Có
Parser-blocking	Có	Không
DOM hoàn chỉnh khi thực thi	Gần như hoàn chỉnh	Hoàn chỉnh
Đảm bảo thứ tự thực thi	Có	Có
Chạy trước DOMContentLoaded	Có	Có
Khả năng quản lý code	Tốt	Tốt
Tiềm năng tối ưu hiệu suất	Tốt	Tốt hơn
5. Best Practice trong thực tế
Tôi khuyên bạn ưu tiên sử dụng head kết hợp với defer khi xây dựng website bằng HTML, CSS và JavaScript thuần.
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Website</title>

    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
</head>
<body>
    <h1>Hello World</h1>
</body>
</html>
Tư duy cốt lõi cần ghi nhớ:
- Cuối body: ưu tiên phân tích nội dung HTML trước khi gặp JavaScript.
- head + defer: tải JavaScript sớm nhưng trì hoãn thực thi.
defer thường tối ưu hơn vì thay vì phải lựa chọn giữa xử lý HTML và tải JavaScript, trình duyệt có thể thực hiện cả hai công việc song song.

# 3. Hàm prompt() trả về kiểu dữ liệu gì khi người dùng nhập chuỗi trống và khi người dùng bấm nút Cancel (Hủy)? Làm sao để dùng câu lệnh if kiểm tra cả 2 trường hợp này gọn nhất?
## Response
Hàm prompt() trong JavaScript có thể trả về hai kiểu giá trị: String hoặc null.
Hành động của người dùng	Giá trị trả về	Kiểu dữ liệu
Nhập "Hello" và nhấn OK	"Hello"	String
Không nhập gì và nhấn OK	""	String (chuỗi rỗng)
Nhấn Cancel	null	Null
Nhập "123" và nhấn OK	"123"	String

Cách 1: Kiểm tra tường minh
let username = prompt("Nhập tên của bạn:");

if (username === "" || username === null) {
    alert("Bạn chưa nhập tên!");
}


Cách 2: Kiểm tra ngắn gọn nhất
let username = prompt("Nhập tên của bạn:");

if (!username) {
    alert("Bạn chưa nhập tên!");
}


Cách này hoạt động vì cả "" và null đều là Falsy values trong JavaScript. Khi sử dụng toán tử phủ định !, cả hai đều cho kết quả true.
Cách 3: Kiểm tra cả trường hợp chỉ nhập dấu cách
Trong thực tế, người dùng có thể nhập "   " để vượt qua điều kiện kiểm tra chuỗi rỗng. Khi đó, nên sử dụng:
let username = prompt("Nhập tên của bạn:");

if (!username || !username.trim()) {
    alert("Tên không hợp lệ!");
}


JavaScript sử dụng cơ chế Short-circuit evaluation (đánh giá ngắn mạch). Nếu !username đã là true, JavaScript sẽ không thực thi username.trim(), tránh lỗi khi giá trị là null.

Ghi nhớ: Nếu chỉ cần kiểm tra chuỗi rỗng và Cancel, if (!username) là cách ngắn gọn nhất.

# 4. Đóng vai một người dùng cố tình muốn phá luồng tương tác nhập tên của tôi, bạn sẽ làm những thao tác gì với hàm prompt() trên trình duyệt để gây ra lỗi hiển thị (ví dụ: in ra chữ 'Chào null')?
## Response
Nếu đóng vai một người dùng cố tình phá luồng tương tác, tôi sẽ thử các Edge Cases (trường hợp biên) sau.

Giả sử đoạn code của bạn là:
let username = prompt("Nhập tên của bạn:");
alert("Chào " + username);


1. Các trường hợp kiểm thử (Test Cases)
Test case	Thao tác của tôi	Kết quả hiển thị	Vấn đề
TC01	Nhấn Cancel	Chào null	Không xử lý null
TC02	Không nhập gì, nhấn OK	Chào	Không kiểm tra chuỗi rỗng
TC03	Chỉ nhập dấu cách	Chào	Không kiểm tra khoảng trắng
TC04	Nhập 123456	Chào 123456	Không xác thực định dạng tên
TC05	Nhập !@#$%^&*	Chào !@#$%^&*	Không kiểm tra ký tự đặc biệt
TC06	Nhập 10.000 ký tự	Chuỗi rất dài	Có thể gây lỗi bố cục nếu hiển thị trên trang
TC07	Nhập null	Chào null	Chuỗi "null" khác giá trị null
TC08	Nhập undefined	Chào undefined	Dữ liệu không phù hợp
TC09	Nhập  Hiếu	Chào   Hiếu	Không chuẩn hóa dữ liệu

2. Thử nghiệm trực tiếp
Mô phỏng prompt()
Nhập tên của bạn:
Cancel
OK


3. Cách khắc phục cơ bản
let username = prompt("Nhập tên của bạn:");

if (!username || !username.trim()) {
    alert("Bạn chưa nhập tên hợp lệ!");
} else {
    alert("Chào " + username.trim());
}


Đoạn code trên xử lý được null, chuỗi rỗng và khoảng trắng thừa. Tuy nhiên, nó chưa kiểm tra độ dài, định dạng tên hay các chuỗi như "null" và "undefined".

Tư duy lập trình cần ghi nhớ: Không bao giờ mặc định rằng người dùng sẽ nhập dữ liệu đúng như mình mong muốn. Đây chính là nguyên tắc cơ bản của Input Validation và Defensive Programming (lập trình phòng thủ).