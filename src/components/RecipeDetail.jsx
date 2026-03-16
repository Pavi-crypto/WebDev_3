/**
 * RecipeDetail – expanded view rendered inside a RecipeCard
 * Shows ingredients + measures and full cooking instructions.
 */
export default function RecipeDetail({ recipe }) {
  // ── Extract ingredients (MealDB stores them as strIngredient1…20) ──────────
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`]
    const measure = recipe[`strMeasure${i}`]
    if (ing && ing.trim()) {
      ingredients.push({ name: ing.trim(), measure: measure?.trim() || '' })
    }
  }

  return (
    <div className="recipe-detail-inner">
      {/* Ingredients */}
      <div>
        <p className="detail-section-title">🧂 Ingredients</p>
        <div className="ingredients-grid">
          {ingredients.map((ing, idx) => (
            <div key={idx} className="ingredient-tag">
              {ing.name}
              {ing.measure && <span>{ing.measure}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      {recipe.strInstructions && (
        <div>
          <p className="detail-section-title">📋 Instructions</p>
          <p className="instructions-text">{recipe.strInstructions}</p>
        </div>
      )}

      {/* External Links */}
      <div className="detail-links">
        {recipe.strYoutube && (
          <a
            href={recipe.strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-link"
            aria-label={`Watch ${recipe.strMeal} on YouTube`}
          >
            ▶️ Watch on YouTube
          </a>
        )}
        {recipe.strSource && (
          <a
            href={recipe.strSource}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-link"
            aria-label={`Original recipe for ${recipe.strMeal}`}
          >
            🔗 Original Recipe
          </a>
        )}
      </div>
    </div>
  )
}
