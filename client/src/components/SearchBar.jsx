import './SearchBar.css';

const SearchBar = ({ onSearch, placeholder = 'Search campus...', initialValue = '' }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query && onSearch) {
      onSearch(query);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          name="search"
          className="search-input"
          placeholder={placeholder}
          defaultValue={initialValue}
          aria-label="Search campus locations"
        />
        <button type="submit" className="search-submit btn btn-primary">
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
