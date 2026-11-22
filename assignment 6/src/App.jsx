import { useMemo, useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import AddUser from './components/AddUser';
import UserList from './components/UserList';

const initialUsers = [
  { id: 1, name: 'Nguyễn Hữu Quân', email: 'quan@example.com', role: 'Sinh viên' },
  { id: 2, name: 'Trần Minh Anh', email: 'anh@example.com', role: 'Biên tập viên' },
  { id: 3, name: 'Lê Hoàng Nam', email: 'nam@example.com', role: 'Quản trị viên' },
];

const emptyUser = { name: '', email: '', role: 'Sinh viên' };

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [kw, setKw] = useState('');
  const [newUser, setNewUser] = useState(emptyUser);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const filteredUsers = useMemo(() => {
    const normalizedKeyword = kw.trim().toLowerCase();
    if (!normalizedKeyword) return users;

    return users.filter((user) =>
      [user.name, user.email, user.role].some((value) =>
        value.toLowerCase().includes(normalizedKeyword),
      ),
    );
  }, [kw, users]);

  const handleNewUserChange = (event) => {
    const { name, value } = event.target;
    setNewUser((currentUser) => ({ ...currentUser, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = newUser.name.trim();
    const email = newUser.email.trim();

    if (!name || !email) {
      setMessage('Vui lòng nhập đầy đủ họ tên và email.');
      return;
    }

    if (editingId !== null) {
      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingId ? { ...user, name, email, role: newUser.role } : user,
        ),
      );
      setMessage('Đã cập nhật thông tin người dùng.');
    } else {
      setUsers((currentUsers) => [
        ...currentUsers,
        { id: Date.now(), name, email, role: newUser.role },
      ]);
      setMessage('Đã thêm người dùng mới.');
    }

    setNewUser(emptyUser);
    setEditingId(null);
  };

  const handleEdit = (user) => {
    setNewUser({ name: user.name, email: user.email, role: user.role });
    setEditingId(user.id);
    setMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    const user = users.find((item) => item.id === id);
    if (!user || !window.confirm('Bạn có chắc muốn xóa ' + user.name + '?')) return;

    setUsers((currentUsers) => currentUsers.filter((item) => item.id !== id));
    if (editingId === id) {
      setNewUser(emptyUser);
      setEditingId(null);
    }
    setMessage('Đã xóa người dùng.');
  };

  const handleCancelEdit = () => {
    setNewUser(emptyUser);
    setEditingId(null);
    setMessage('');
  };

  return (
    <div className="app-shell">
      <Header totalUsers={users.length} />

      <main className="container">
        <section className="hero-card">
          <div>
            <p className="eyebrow">ASSIGNMENT 6 · REACT CRUD</p>
            <h1>Quản lý người dùng</h1>
            <p className="hero-description">
              Thêm, tìm kiếm, chỉnh sửa và xóa người dùng với React Hooks.
            </p>
          </div>
          <div className="hero-stat">
            <span className="stat-number">{filteredUsers.length}</span>
            <span className="stat-label">kết quả hiển thị</span>
          </div>
        </section>

        <section className="workspace-grid">
          <div className="form-column">
            <AddUser
              newUser={newUser}
              editingId={editingId}
              onNewUserChange={handleNewUserChange}
              onSubmit={handleSubmit}
              onCancel={handleCancelEdit}
            />
            {message && <p className="message" role="status">{message}</p>}
          </div>

          <div className="list-column">
            <SearchForm kw={kw} onKeywordChange={setKw} />
            <UserList
              users={filteredUsers}
              keyword={kw}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </section>
      </main>

      <footer className="footer">React CRUD · Component-based UI · State lifting</footer>
    </div>
  );
}

export default App;
