import { UserPlus } from 'lucide-react';

function AddUser({ newUser, editingId, onNewUserChange, onSubmit, onCancel }) {
  return (
    <form className="user-form card" onSubmit={onSubmit}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">{editingId ? 'CHỈNH SỬA' : 'CRUD · CREATE'}</p>
          <h2>{editingId ? 'Cập nhật người dùng' : 'Thêm người dùng'}</h2>
        </div>
        <UserPlus size={21} className="heading-icon" />
      </div>

      <label htmlFor="name">Họ và tên</label>
      <input id="name" name="name" value={newUser.name} onChange={onNewUserChange} placeholder="Ví dụ: Nguyễn Văn A" />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" value={newUser.email} onChange={onNewUserChange} placeholder="name@example.com" />

      <label htmlFor="role">Vai trò</label>
      <select id="role" name="role" value={newUser.role} onChange={onNewUserChange}>
        <option>Sinh viên</option>
        <option>Biên tập viên</option>
        <option>Quản trị viên</option>
      </select>

      <div className="form-actions">
        <button className="primary-button" type="submit">{editingId ? 'Lưu thay đổi' : 'Thêm người dùng'}</button>
        {editingId && <button className="secondary-button" type="button" onClick={onCancel}>Hủy</button>}
      </div>
    </form>
  );
}

export default AddUser;
