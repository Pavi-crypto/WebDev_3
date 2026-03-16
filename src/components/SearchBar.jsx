export default function SearchBar({ query, setQuery, onSearch, showVegOnly, setShowVegOnly, loading }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch()
  }

  return (
    <section className="search-section" aria-label="Recipe search">
      <label className="search-label" htmlFor="recipe-search-input">
        🔍 Search Ingredients or Dishes
      </label>

      <div className="search-row">
        <div className="search-input-wrap">
          <span className="search-icon" aria-hidden="true">🥘</span>
          <input
            id="recipe-search-input"
            type="text"
            className="search-input"
            placeholder="e.g. chicken, pasta, salmon…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Search for a recipe"
            autoComplete="off"
          />
        </div>

        <button
          id="search-btn"
          className="btn btn-primary"
          onClick={onSearch}
          disabled={loading || !query.trim()}
          aria-label="Search recipes"
        >
          {loading ? '⏳ Searching…' : '🔍 Search'}
        </button>
      </div>

      {/* Vegetarian Filter Chip */}
      <div className="filter-row">
        <button
          id="veg-filter-btn"
          className={`filter-chip ${showVegOnly ? 'active' : ''}`}
          onClick={() => setShowVegOnly(prev => !prev)}
          aria-pressed={showVegOnly}
          aria-label="Filter vegetarian recipes"
        >
          🥦 Vegetarian Only
          {showVegOnly && <span>✓</span>}
        </button>
      </div>
    </section>
  )
}
