import RecipeDetail from './RecipeDetail'

export default function RecipeCard({ recipe, isExpanded, isFavorited, onToggleExpand, onToggleFavorite }) {
  const isVeg = recipe.strCategory === 'Vegetarian'

  return (
    <article className="recipe-card" aria-label={recipe.strMeal}>
      {/* Image */}
      <div className="card-image-wrap">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="card-image"
          loading="lazy"
        />
        {recipe.strCategory && (
          <span className={`card-category-badge ${isVeg ? 'veg' : ''}`}>
            {isVeg ? '🥦 ' : ''}{recipe.strCategory}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="card-body">
        <h2 className="card-title">{recipe.strMeal}</h2>

        {recipe.strArea && (
          <p className="card-area">
            🌍 <span>{recipe.strArea} Cuisine</span>
          </p>
        )}

        {/* Actions */}
        <div className="card-actions">
          <button
            id={`toggle-detail-${recipe.idMeal}`}
            className={`btn-detail ${isExpanded ? 'open' : ''}`}
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            aria-controls={`detail-${recipe.idMeal}`}
          >
            {isExpanded ? '🔼 Hide Details' : '🔽 Show Details'}
          </button>

          <button
            id={`fav-btn-${recipe.idMeal}`}
            className={`btn-fav ${isFavorited ? 'favorited' : ''}`}
            onClick={onToggleFavorite}
            aria-pressed={isFavorited}
            aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorited ? '❤️' : '🤍'}
          </button>
        </div>
      </div>

      {/* Expanded Detail */}
      <div
        id={`detail-${recipe.idMeal}`}
        className={`recipe-detail ${isExpanded ? 'open' : ''}`}
        aria-hidden={!isExpanded}
      >
        {isExpanded && <RecipeDetail recipe={recipe} />}
      </div>
    </article>
  )
}
