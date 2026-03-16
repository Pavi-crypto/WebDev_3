/**
 * FavoritesPanel – slide-in drawer showing saved recipes
 */
export default function FavoritesPanel({ favorites, isOpen, onClose, onRemove }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fav-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className={`fav-panel ${isOpen ? 'open' : ''}`}
        aria-label="Favorites panel"
        aria-hidden={!isOpen}
        role="dialog"
        id="favorites-panel"
      >
        <div className="fav-header">
          <h2>
            ❤️ My Favorites
            {favorites.length > 0 && (
              <span className="fav-count-badge">{favorites.length}</span>
            )}
          </h2>
          <button
            className="btn-close"
            onClick={onClose}
            aria-label="Close favorites panel"
            id="close-favorites-btn"
          >
            ✕
          </button>
        </div>

        {favorites.length === 0 ? (
          <div className="fav-empty">
            <span className="fav-empty-icon">🤍</span>
            <p>No favorites yet!</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              Press ❤️ on any recipe card to save it here.
            </p>
          </div>
        ) : (
          <ul className="fav-list" role="list">
            {favorites.map(recipe => (
              <li key={recipe.idMeal} className="fav-item">
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="fav-item-img"
                  loading="lazy"
                />
                <div className="fav-item-info">
                  <p className="fav-item-name">{recipe.strMeal}</p>
                  <p className="fav-item-cat">
                    {recipe.strCategory} · {recipe.strArea}
                  </p>
                </div>
                <button
                  className="btn-fav-remove"
                  onClick={() => onRemove(recipe)}
                  aria-label={`Remove ${recipe.strMeal} from favorites`}
                  title="Remove from favorites"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </>
  )
}
