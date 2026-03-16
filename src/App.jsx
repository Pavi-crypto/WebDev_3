import { useState, useEffect, useCallback } from 'react'
import SearchBar from './components/SearchBar'
import RecipeCard from './components/RecipeCard'
import FavoritesPanel from './components/FavoritesPanel'

const API_BASE = 'https://www.themealdb.com/api/json/v1/1/search.php?s='

export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [query, setQuery]             = useState('')
  const [recipes, setRecipes]         = useState([])
  const [favorites, setFavorites]     = useState([])
  const [expandedId, setExpandedId]   = useState(null)
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState(null)
  const [showVegOnly, setShowVegOnly] = useState(false)
  const [showFavPanel, setShowFavPanel] = useState(false)
  const [searched, setSearched]       = useState(false)

  // ── API Call ───────────────────────────────────────────────────────────────
  const fetchRecipes = useCallback(async (searchTerm) => {
    if (!searchTerm.trim()) return
    setLoading(true)
    setError(null)
    setSearched(true)
    setExpandedId(null)

    try {
      const res = await fetch(`${API_BASE}${encodeURIComponent(searchTerm.trim())}`)
      if (!res.ok) throw new Error(`Network error: ${res.status}`)
      const data = await res.json()
      setRecipes(data.meals || [])
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Derive displayed recipes (apply vegetarian filter) ─────────────────────
  const displayedRecipes = showVegOnly
    ? recipes.filter(r => r.strCategory === 'Vegetarian')
    : recipes

  // ── Toggle expanded details ────────────────────────────────────────────────
  const handleToggleExpand = (id) => {
    setExpandedId(prev => (prev === id ? null : id))
  }

  // ── Favorite helpers ───────────────────────────────────────────────────────
  const isFavorited = (id) => favorites.some(f => f.idMeal === id)

  const handleToggleFavorite = (recipe) => {
    setFavorites(prev =>
      isFavorited(recipe.idMeal)
        ? prev.filter(f => f.idMeal !== recipe.idMeal)
        : [...prev, recipe]
    )
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-emoji">🍲</span>
            Recipe<span>Finder</span>
          </div>
          <div className="header-actions">
            <button
              className="fav-btn-header"
              onClick={() => setShowFavPanel(true)}
              id="open-favorites-btn"
              aria-label="Open favorites panel"
            >
              ❤️ My Favorites
              {favorites.length > 0 && (
                <span className="badge">{favorites.length}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main className="app-container">
        {/* Hero */}
        <section className="hero">
          <h1>
            Discover <span className="gradient-text">Delicious</span> Recipes
          </h1>
          <p>Enter any ingredient or dish name to find amazing meals from around the world.</p>
        </section>

        {/* Search */}
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={() => fetchRecipes(query)}
          showVegOnly={showVegOnly}
          setShowVegOnly={setShowVegOnly}
          loading={loading}
        />

        {/* Error */}
        {error && (
          <div className="error-banner" role="alert">
            ⚠️ {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="state-center">
            <div className="spinner" aria-label="Loading recipes…" />
            <p className="state-subtitle">Searching for recipes…</p>
          </div>
        )}

        {/* Welcome state */}
        {!loading && !searched && !error && (
          <div className="state-center">
            <div className="state-icon">🍴</div>
            <p className="state-title">What are you craving?</p>
            <p className="state-subtitle">
              Type an ingredient like <strong>chicken</strong>, <strong>pasta</strong>, or{' '}
              <strong>salmon</strong> and hit Search!
            </p>
          </div>
        )}

        {/* Empty state */}
        {!loading && searched && displayedRecipes.length === 0 && !error && (
          <div className="state-center">
            <div className="state-icon">🔍</div>
            <p className="state-title">No recipes found</p>
            <p className="state-subtitle">
              Try a different ingredient or turn off the vegetarian filter.
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && displayedRecipes.length > 0 && (
          <>
            <div className="results-meta">
              <p className="results-count">
                Showing <strong>{displayedRecipes.length}</strong> recipe
                {displayedRecipes.length !== 1 ? 's' : ''}
                {showVegOnly ? ' (vegetarian)' : ''}
              </p>
            </div>
            <div className="recipe-grid">
              {displayedRecipes.map(recipe => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  isExpanded={expandedId === recipe.idMeal}
                  isFavorited={isFavorited(recipe.idMeal)}
                  onToggleExpand={() => handleToggleExpand(recipe.idMeal)}
                  onToggleFavorite={() => handleToggleFavorite(recipe)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* ── FAVORITES PANEL ── */}
      <FavoritesPanel
        favorites={favorites}
        isOpen={showFavPanel}
        onClose={() => setShowFavPanel(false)}
        onRemove={(recipe) => handleToggleFavorite(recipe)}
      />
    </>
  )
}
