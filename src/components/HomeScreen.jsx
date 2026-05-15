import { Search, BookOpen } from 'lucide-react'
import { useState } from 'react'
import { useRecipes } from '../context/RecipeContext'
import RecipeCard from './RecipeCard'

export default function HomeScreen({ onSelect }) {
  const { recipes } = useRecipes()
  const [search, setSearch] = useState('')

  const filtered = recipes.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  )

  const categories = [...new Set(recipes.map(r => r.category))]

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 animate-fade-in">
      {/* Hero */}
      <div className="mb-8 text-center">
        <h1 className="text-harlem-yellow font-black text-4xl sm:text-5xl uppercase tracking-tighter">
          Fichas Técnicas
        </h1>
        <p className="text-gray-400 mt-1 text-sm">
          Selecione uma preparação para ver ingredientes, modo de preparo e custos
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-lg mx-auto">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar receita..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-harlem-card dark:bg-harlem-card border-2 border-harlem-border focus:border-harlem-orange outline-none text-white placeholder-gray-500 transition-colors"
        />
      </div>

      {/* Category badges */}
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSearch(cat)}
              className="text-xs font-bold px-3 py-1.5 rounded-full border border-harlem-border text-gray-300 hover:border-harlem-yellow hover:text-harlem-yellow transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
          <BookOpen size={40} className="text-harlem-border" />
          <p className="text-gray-400 text-sm">Nenhuma receita encontrada.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} onClick={() => onSelect(recipe.id)} />
          ))}
        </div>
      )}
    </div>
  )
}
