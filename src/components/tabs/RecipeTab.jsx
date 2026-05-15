import { Printer, ChefHat } from 'lucide-react'

export default function RecipeTab({ recipe }) {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-5 no-print">
        <p className="text-gray-400 text-sm">Ingredientes e modo de preparo</p>
        <button onClick={() => window.print()} className="flex items-center gap-2 btn-primary text-sm">
          <Printer size={15} />
          Imprimir / PDF
        </button>
      </div>

      <div className="print-area grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Ingredients */}
        <div className="bg-harlem-card dark:bg-harlem-card rounded-2xl border border-harlem-border overflow-hidden">
          <div className="bg-harlem-orange/10 border-b border-harlem-border px-5 py-4 flex items-center gap-2">
            <span className="text-harlem-orange font-black text-sm uppercase tracking-widest">
              Ingredientes
            </span>
            <span className="ml-auto text-gray-500 text-xs">
              {recipe.servings} porção{recipe.servings !== 1 ? 'ões' : ''}
            </span>
          </div>
          <div className="divide-y divide-harlem-border">
            {recipe.ingredients.map((ing, idx) => (
              <div key={ing.id ?? idx} className="px-5 py-3 flex items-start justify-between gap-3 hover:bg-white/[0.02] transition-colors">
                <div>
                  <span className="text-white font-semibold text-sm">{ing.name}</span>
                  {ing.note && (
                    <span className="block text-gray-500 text-xs mt-0.5">{ing.note}</span>
                  )}
                </div>
                <span className="text-harlem-yellow font-bold text-sm whitespace-nowrap">
                  {ing.qty} {ing.unit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Preparation */}
        <div className="bg-harlem-card dark:bg-harlem-card rounded-2xl border border-harlem-border overflow-hidden">
          <div className="bg-harlem-yellow/10 border-b border-harlem-border px-5 py-4 flex items-center gap-2">
            <ChefHat size={16} className="text-harlem-yellow" />
            <span className="text-harlem-yellow font-black text-sm uppercase tracking-widest">
              Modo de Preparo
            </span>
          </div>
          <div className="px-5 py-4">
            {recipe.preparation ? (
              <ol className="space-y-3">
                {recipe.preparation.split('\n').filter(Boolean).map((step, i) => {
                  const clean = step.replace(/^\d+\.\s*/, '')
                  return (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-harlem-orange flex items-center justify-center text-white text-xs font-black mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-gray-300 text-sm leading-relaxed">{clean}</span>
                    </li>
                  )
                })}
              </ol>
            ) : (
              <p className="text-gray-500 text-sm italic">Modo de preparo não cadastrado.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
