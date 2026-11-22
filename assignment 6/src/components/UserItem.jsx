import { Edit3, Mail, Trash2 } from 'lucide-react';

function UserItem({ user, onEdit, onDelete }) {
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(-2)
    .join('')
    .toUpperCase();

  return (
    <article className="user-item">
      <div className="avatar">{initials}</div>
      <div className="user-info">
        <h3>{user.name}</h3>
        <p><Mail size={14} /> {user.email}</p>
      </div>
      <span className="role-badge">{user.role}</span>
      <div className="item-actions">
        <button type="button" className="icon-button edit" onClick={() => onEdit(user)} aria-label={'Sửa ' + user.name} title="Sửa">
          <Edit3 size={16} />
        </button>
        <button type="button" className="icon-button delete" onClick={() => onDelete(user.id)} aria-label={'Xóa ' + user.name} title="Xóa">
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}

export default UserItem;
