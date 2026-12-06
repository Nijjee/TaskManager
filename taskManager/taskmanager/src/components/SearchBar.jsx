function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <svg
        className="search-icon"
        width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="16.5" y1="16.5" x2="21" y2="21" />
      </svg>
      <input
        className="search-input"
        type="text"
        placeholder="Поиск по названию…"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Поиск задач по названию"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange('')}
          title="Очистить поиск"
          aria-label="Очистить поиск"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default SearchBar;