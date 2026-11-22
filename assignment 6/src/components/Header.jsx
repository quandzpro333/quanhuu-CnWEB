import { Users } from 'lucide-react';

function Header({ totalUsers }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark"><Users size={20} /></div>
        <span>USERSPACE</span>
      </div>
      <span className="topbar-count">{totalUsers} người dùng</span>
    </header>
  );
}

export default Header;
