import { Upload, ImageIcon, FileText, Printer } from 'lucide-react'
import { useRef } from 'react'
import { useRecipes } from '../../context/RecipeContext'

export default function VisualTab({ recipe }) {
  const { updateRecipe } = useRecipes()
  const inputRef = useRef()

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      const data = ev.target.result
      const type = file.type === 'application/pdf' ? 'pdf' : 'image'
      updateRecipe(recipe.id, {
        fichaImage: type === 'image' ? data : null,
        fichaFile: { type, data, name: file.name },
      })
    }
    reader.readAsDataURL(file)
  }

  function handlePrint() {
    window.print()
  }

  const hasFicha = recipe.fichaFile || recipe.fichaImage

  return (
    <div className="animate-fade-in">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4 no-print">
        <p className="text-gray-400 text-sm">
          Ficha visual / mapa de camadas da preparação
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => inputRef.current.click()}
            className="flex items-center gap-2 btn-ghost text-sm"
          >
            <Upload size={15} />
            {hasFicha ? 'Trocar arquivo' : 'Upload ficha'}
          </button>
          {hasFicha && (
            <button onClick={handlePrint} className="flex items-center gap-2 btn-primary text-sm">
              <Printer size={15} />
              Imprimir / PDF
            </button>
          )}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        className="hidden"
        onChange={handleFile}
      />

      {/* Content */}
      <div className="print-area">
        {!hasFicha ? (
          <button
            onClick={() => inputRef.current.click()}
            className="w-full h-80 rounded-2xl border-2 border-dashed border-harlem-border hover:border-harlem-orange flex flex-col items-center justify-center gap-3 transition-colors group"
          >
            <div className="w-16 h-16 rounded-full bg-harlem-card flex items-center justify-center group-hover:bg-harlem-orange/10 transition-colors">
              <ImageIcon size={28} className="text-harlem-border group-hover:text-harlem-orange transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-gray-300 font-semibold">Clique para enviar a ficha visual</p>
              <p className="text-gray-500 text-xs mt-1">PNG, JPG ou PDF — mapa de camadas / passo a passo</p>
            </div>
          </button>
        ) : recipe.fichaFile?.type === 'pdf' ? (
          <div className="rounded-2xl overflow-hidden border border-harlem-border">
            <div className="bg-harlem-card px-4 py-3 flex items-center gap-2 border-b border-harlem-border">
              <FileText size={16} className="text-harlem-orange" />
              <span className="text-gray-300 text-sm">{recipe.fichaFile.name}</span>
            </div>
            <iframe
              src={recipe.fichaFile.data}
              title="Ficha técnica PDF"
              className="w-full"
              style={{ height: '70vh' }}
            />
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden border border-harlem-border bg-harlem-darker">
            <img
              src={recipe.fichaFile?.data || recipe.fichaImage}
              alt={`Ficha técnica — ${recipe.name}`}
              className="w-full object-contain max-h-[80vh]"
            />
          </div>
        )}
      </div>
    </div>
  )
}
