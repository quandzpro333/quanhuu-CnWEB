# Assignment 6 — React CRUD

Ứng dụng CRUD người dùng đơn giản bằng React + Vite.

Sau khi GitHub Actions deploy thành công, ứng dụng được truy cập tại:
https://chacha.id.vn/assignment-6/

## Chạy ứng dụng

Chạy lệnh: npm install, sau đó npm run dev.

Mở địa chỉ Vite hiển thị trong terminal. Tính năng gồm thêm, tìm kiếm, sửa và xóa người dùng.

## Cấu trúc component

App
├── Header
├── AddUser
├── SearchForm
└── UserList
    └── UserItem

kw và newUser được quản lý tại App vì chúng lần lượt phục vụ việc lọc danh sách và cập nhật dữ liệu người dùng. Báo cáo đầy đủ nằm trong thư mục report.
