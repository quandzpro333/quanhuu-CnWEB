# BÁO CÁO BÀI TẬP — XÂY DỰNG ỨNG DỤNG CRUD ĐƠN GIẢN VỚI REACT

**Học phần:** Công nghệ Web và Dịch vụ trực tuyến  
**Bài tập:** Assignment 6  
**Sinh viên:** Nguyễn Hữu Quân — 20235198

## 1. Mục tiêu và kết quả

Ứng dụng được xây dựng bằng React, sử dụng các component chức năng và React Hooks (useState, useMemo). Ứng dụng quản lý danh sách người dùng với bốn thao tác CRUD:

- **Create:** nhập họ tên, email, vai trò và thêm người dùng.
- **Read:** hiển thị danh sách người dùng.
- **Update:** chọn nút sửa, thay đổi thông tin và lưu.
- **Delete:** chọn nút xóa và xác nhận thao tác.
- Tìm kiếm theo họ tên, email hoặc vai trò.

## 2. Sơ đồ Component Tree

![Sơ đồ Component Tree](component-tree.png)

App
├── Header (totalUsers)
├── AddUser (newUser, editingId, onNewUserChange, onSubmit, onCancel)
├── SearchForm (kw, onKeywordChange)
└── UserList (users, keyword, onEdit, onDelete)
    └── UserItem (user, onEdit, onDelete)

Luồng hiển thị chính là: App giữ dữ liệu và hàm xử lý → truyền props xuống component con → component con phát sinh sự kiện → gọi callback để cập nhật state tại App.

## 3. Sơ đồ luồng dữ liệu — State Lifting

![Sơ đồ State Lifting](state-lifting.png)

Người dùng nhập từ khóa
        │
        ▼
SearchForm ── onKeywordChange(value) ──► App.setKw
                                             │
                                             ▼
                                  kw + users → filteredUsers
                                             │
                                             ▼
                                      UserList → UserItem

Người dùng nhập form
        │
        ▼
AddUser ── onNewUserChange(field/value) ──► App.setNewUser
                                             │
                                             ▼
                                 App.handleSubmit() cập nhật users
                                             │
                                             ▼
                                       UserList hiển thị lại

### Vì sao kw đặt ở App?

kw không chỉ là dữ liệu nội bộ của ô tìm kiếm. Giá trị này quyết định danh sách nào được hiển thị trong UserList. Nếu kw đặt trong SearchForm, UserList sẽ không đọc được trực tiếp; khi đó phải truyền dữ liệu vòng qua hoặc tạo thêm cơ chế chia sẻ state. Đặt kw tại component cha gần nhất (App) giúp SearchForm nhận giá trị và callback, còn App dùng kw để tính filteredUsers rồi truyền kết quả xuống UserList.

### Vì sao newUser đặt ở App?

newUser là dữ liệu form dùng để tạo hoặc cập nhật phần tử trong mảng users, mà mảng users cũng được quản lý ở App. Khi đặt newUser tại App, AddUser chỉ chịu trách nhiệm hiển thị form và phát sự kiện; App mới là nơi quyết định thêm mới hay cập nhật, reset form và đồng bộ với danh sách. Cách này giữ một nguồn dữ liệu duy nhất và tránh tình trạng form hiển thị khác với danh sách.

## 4. Bảng Props

| Component nhận props | Prop | Kiểu dữ liệu | Mục đích |
|---|---|---|---|
| Header | totalUsers | number | Hiển thị tổng số người dùng. |
| AddUser | newUser | object | Dữ liệu hiện tại của form. |
| AddUser | editingId | number \| null | Xác định form đang thêm hay sửa. |
| AddUser | onNewUserChange | function | Cập nhật trường nhập liệu thông qua App. |
| AddUser | onSubmit | function | Xử lý thêm mới hoặc cập nhật. |
| AddUser | onCancel | function | Hủy chế độ chỉnh sửa và reset form. |
| SearchForm | kw | string | Giá trị từ khóa tìm kiếm hiện tại. |
| SearchForm | onKeywordChange | function | Gửi từ khóa mới lên App. |
| UserList | users | array | Danh sách sau khi đã lọc. |
| UserList | keyword | string | Hiển thị nhãn từ khóa đang lọc. |
| UserList | onEdit | function | Callback chuyển người dùng lên form sửa. |
| UserList | onDelete | function | Callback xóa người dùng. |
| UserItem | user | object | Thông tin một người dùng. |
| UserItem | onEdit | function | Gọi thao tác sửa cho người dùng hiện tại. |
| UserItem | onDelete | function | Gọi thao tác xóa theo user.id. |

## 5. Lỗi/Warning gặp trong quá trình code

### Hiện tượng

Khi render danh sách bằng map, trình duyệt hiển thị cảnh báo trong console:

Warning: Each child in a list should have a unique "key" prop.

Giao diện vẫn hiển thị nhưng React không có định danh ổn định để theo dõi từng phần tử khi danh sách thay đổi.

### Nguyên nhân

Các phần tử UserItem được tạo từ users.map(...) nhưng chưa truyền thuộc tính key duy nhất. React cần key để so sánh danh sách cũ và mới hiệu quả, đặc biệt khi thêm, sửa hoặc xóa.

### Cách sửa

Đã thêm key bằng mã định danh duy nhất của người dùng ở component UserList:

{users.map((user) => (
  <UserItem key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
))}

Sau khi thêm key={user.id}, cảnh báo không còn xuất hiện và React cập nhật đúng phần tử bị thay đổi.

## 6. Địa chỉ triển khai

Ứng dụng được triển khai độc lập dưới đường dẫn phụ của website cá nhân để không ảnh hưởng đến trang chủ:

**Link ứng dụng:** https://chacha.id.vn/assignment-6/

File Excel nộp bài có thể gắn trực tiếp đường dẫn trên. Cấu hình Vite sử dụng base path /assignment-6/ để các file JavaScript, CSS và tài nguyên được nạp đúng khi chạy dưới thư mục con.

## 7. Kết luận

Bài tập đã hoàn thành một ứng dụng CRUD cơ bản có cấu trúc component rõ ràng. Việc lifting state về App giúp SearchForm, AddUser và UserList phối hợp qua props/callback mà vẫn duy trì một nguồn dữ liệu duy nhất. Cấu trúc này có thể mở rộng thêm lưu dữ liệu vào API hoặc localStorage trong các bài tiếp theo.
