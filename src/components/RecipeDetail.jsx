import { ArrowLeft, Image, BookOpen, BarChart2, Edit2 } from 'lucide-react'
import { useState } from 'react'
import { useRecipes } from '../context/RecipeContext'
import VisualTab from './tabs/VisualTab'
import RecipeTab from './tabs/RecipeTab'
import CostTab from './tabs/CostTab'
import UploadModal from './UploadModal'

const TABS = [
  { key: 'visual',  label: 'Visual',  Icon: Image,    desc: 'Ficha / Foto' },
  { key: 'recipe',  label: 'Receita', Icon: BookOpen,  desc: 'Ingredientes e preparo' },
  { key: 'cost',    label: 'Custos',  Icon: BarChart2, desc: 'CMV e composição' },
]

export default function RecipeDetail({ recipeId, onBack }) {
  const { getRecipe } = useRecipes()
  const recipe = getRecipe(recipeId)
  const [tab, setTab] = useState('visual')
  const [editing, setEditing] = useState(false)

  if (!recipe) return null

  return (
    <>
      {editing && <UploadModal recipe={recipe} onClose={() => setEditing(false)} />}

      <div className="max-w-5xl mx-auto px-4 py-6 animate-fade-in">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-5 no-print">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-harlem-yellow transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Todas as receitas
          </button>
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 btn-ghost text-sm"
          >
            <Edit2 size={14} />
            Editar receita
          </button>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          {recipe.thumbnail ? (
            <img
              src={recipe.thumbnail}
              alt={recipe.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-harlem-orange flex-shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-xl bg-harlem-card border-2 border-harlem-border flex items-center justify-center flex-shrink-0">
              <BookOpen size={22} className="text-harlem-border" />
            </div>
          )}
          <div>
            <span className="text-harlem-orange text-xs font-bold uppercase tracking-widest">
              {recipe.category}
            </span>
            <h2 className="text-harlem-yellow font-black text-3xl uppercase tracking-tight leading-none mt-0.5">
              {recipe.name}
            </h2>
            {recipe.description && (
              <p className="text-gray-400 text-sm mt-1">{recipe.description}</p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-harlem-darker rounded-xl p-1 no-print">
          {TABS.map(({ key, label, Icon, desc }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                tab === key
                  ? 'bg-harlem-orange text-white shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-harlem-card'
              }`}
            >
              <Icon size={15} />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'visual' && <VisualTab recipe={recipe} />}
        {tab === 'recipe' && <RecipeTab recipe={recipe} />}
        {tab === 'cost'   && <CostTab   recipe={recipe} />}
      </div>
    </>
  )
}
