import { Sun, Moon, ChefHat, Plus } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function Header({ onAdd, onHome }) {
  const { dark, toggle } = useTheme()

  return (
    <header className="sticky top-0 z-40 w-full bg-harlem-darker dark:bg-harlem-darker border-b-2 border-harlem-orange shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <button
          onClick={onHome}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 rounded-xl bg-harlem-yellow flex items-center justify-center shadow">
            <ChefHat size={20} className="text-harlem-dark" />
          </div>
          <div className="hidden sm:block">
            <span className="text-harlem-yellow font-black text-xl tracking-tight leading-none block">
              HARLEM
            </span>
            <span className="text-harlem-orange text-[10px] font-bold tracking-widest uppercase leading-none">
              Fichas Técnicas
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            title={dark ? 'Modo claro' : 'Modo escuro'}
            className="w-10 h-10 rounded-xl border-2 border-harlem-border flex items-center justify-center transition-all hover:border-harlem-yellow hover:bg-harlem-card"
          >
            {dark
              ? <Sun size={18} className="text-harlem-yellow" />
              : <Moon size={18} className="text-harlem-orange" />}
          </button>

          <button
            onClick={onAdd}
            className="flex items-center gap-2 btn-primary text-sm"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Nova Receita</span>
          </button>
        </div>
      </div>
    </header>
  )
}
