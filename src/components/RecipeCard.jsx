import { ChefHat, DollarSign, ArrowRight } from 'lucide-react'

function calcTotal(ingredients) {
  return ingredients.reduce((sum, i) => sum + i.qty * i.unitCost, 0)
}

function cmvPercent(ingredients, salePrice) {
  if (!salePrice) return null
  return ((calcTotal(ingredients) / salePrice) * 100).toFixed(1)
}

export default function RecipeCard({ recipe, onClick }) {
  const total = calcTotal(recipe.ingredients)
  const cmv = cmvPercent(recipe.ingredients, recipe.salePrice)

  return (
    <button
      onClick={onClick}
      className="card group w-full text-left bg-harlem-card dark:bg-harlem-card border-2 border-harlem-border hover:border-harlem-orange hover:shadow-harlem-orange/20 hover:shadow-xl transition-all duration-200 hover:-translate-y-1 animate-slide-up"
    >
      {/* Thumbnail */}
      <div className="relative h-44 bg-harlem-darker overflow-hidden">
        {recipe.thumbnail ? (
          <img
            src={recipe.thumbnail}
            alt={recipe.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-harlem-dark to-harlem-darker">
            <ChefHat size={36} className="text-harlem-border" />
            <span className="text-harlem-border text-xs">Sem foto</span>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className="bg-harlem-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
            {recipe.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-harlem-yellow font-black text-lg uppercase tracking-tight leading-tight mb-1">
          {recipe.name}
        </h3>
        {recipe.description && (
          <p className="text-gray-400 text-xs line-clamp-2 mb-3">{recipe.description}</p>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-harlem-border">
          <div className="flex items-center gap-1">
            <DollarSign size={13} className="text-harlem-orange" />
            <span className="text-white text-sm font-bold">
              R$ {total.toFixed(2).replace('.', ',')}
            </span>
            {cmv && (
              <span className={`ml-1 text-xs font-semibold px-1.5 py-0.5 rounded-full ${
                parseFloat(cmv) <= 35
                  ? 'bg-green-900 text-green-300'
                  : parseFloat(cmv) <= 45
                    ? 'bg-yellow-900 text-yellow-300'
                    : 'bg-red-900 text-red-300'
              }`}>
                CMV {cmv}%
              </span>
            )}
          </div>
          <ArrowRight size={16} className="text-harlem-orange group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </button>
  )
}
