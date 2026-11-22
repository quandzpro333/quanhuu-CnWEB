import { Search, X } from 'lucide-react';

function SearchForm({ kw, onKeywordChange }) {
  return (
    <div className="search-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DANH SÁCH</p>
          <h2>Tìm người dùng</h2>
        </div>
        <Search size={21} className="heading-icon" />
      </div>
      <div className="search-input-wrap">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={kw}
          onChange={(event) => onKeywordChange(event.target.value)}
          placeholder="Tìm theo tên, email hoặc vai trò..."
          aria-label="Từ khóa tìm kiếm"
        />
        {kw && (
          <button type="button" className="clear-button" onClick={() => onKeywordChange('')} aria-label="Xóa từ khóa">
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchForm;
