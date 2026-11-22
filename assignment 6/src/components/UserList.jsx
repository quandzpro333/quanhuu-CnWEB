import { Inbox } from 'lucide-react';
import UserItem from './UserItem';

function UserList({ users, keyword, onEdit, onDelete }) {
  return (
    <div className="user-list">
      <div className="list-header">
        <span>{users.length} người dùng</span>
        {keyword && <span className="filter-pill">Từ khóa: “{keyword}”</span>}
      </div>

      {users.length === 0 ? (
        <div className="empty-state">
          <Inbox size={34} />
          <h3>Không tìm thấy người dùng</h3>
          <p>Thử một từ khóa khác hoặc thêm người dùng mới.</p>
        </div>
      ) : (
        <div className="user-items">
          {users.map((user) => (
            <UserItem key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserList;
