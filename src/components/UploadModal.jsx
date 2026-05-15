import { X, Plus, Trash2, Upload, Save } from 'lucide-react'
import { useRef, useState } from 'react'
import { useRecipes } from '../context/RecipeContext'

export default function UploadModal({ recipe, onClose }) {
  const { updateRecipe, addRecipe } = useRecipes()
  const isNew = !recipe?.id
  const thumbRef = useRef()

  const [form, setForm] = useState({
    name:        recipe?.name        ?? '',
    category:    recipe?.category    ?? 'Hambúrgueres',
    description: recipe?.description ?? '',
    salePrice:   recipe?.salePrice   ?? '',
    preparation: recipe?.preparation ?? '',
    servings:    recipe?.servings    ?? 1,
    thumbnail:   recipe?.thumbnail   ?? null,
    ingredients: recipe?.ingredients?.length
      ? recipe.ingredients.map(i => ({ ...i }))
      : [{ id: Date.now(), name: '', qty: '', unit: 'g', unitCost: '', note: '' }],
  })

  function setField(k, v) { setForm(p => ({ ...p, [k]: v })) }

  function setIngredient(idx, k, v) {
    setForm(p => {
      const arr = [...p.ingredients]
      arr[idx] = { ...arr[idx], [k]: v }
      return { ...p, ingredients: arr }
    })
  }

  function addIngredient() {
    setForm(p => ({
      ...p,
      ingredients: [...p.ingredients, { id: Date.now(), name: '', qty: '', unit: 'g', unitCost: '', note: '' }],
    }))
  }

  function removeIngredient(idx) {
    setForm(p => ({ ...p, ingredients: p.ingredients.filter((_, i) => i !== idx) }))
  }

  function handleThumb(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setField('thumbnail', ev.target.result)
    reader.readAsDataURL(file)
  }

  function handleSave() {
    const data = {
      ...form,
      salePrice: parseFloat(form.salePrice) || 0,
      servings:  parseInt(form.servings)    || 1,
      ingredients: form.ingredients
        .filter(i => i.name)
        .map(i => ({ ...i, qty: parseFloat(i.qty) || 0, unitCost: parseFloat(i.unitCost) || 0 })),
    }
    if (isNew) {
      addRecipe(data)
    } else {
      updateRecipe(recipe.id, data)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm overflow-y-auto py-6 px-4">
      <div className="bg-harlem-card border border-harlem-border rounded-2xl w-full max-w-2xl shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-harlem-border">
          <h2 className="text-harlem-yellow font-black text-lg uppercase tracking-tight">
            {isNew ? 'Nova Receita' : `Editar — ${recipe.name}`}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Thumbnail */}
          <div className="flex items-center gap-4">
            <div
              onClick={() => thumbRef.current.click()}
              className="w-20 h-20 rounded-xl border-2 border-dashed border-harlem-border hover:border-harlem-orange cursor-pointer flex items-center justify-center overflow-hidden flex-shrink-0 transition-colors"
            >
              {form.thumbnail
                ? <img src={form.thumbnail} alt="" className="w-full h-full object-cover" />
                : <Upload size={20} className="text-harlem-border" />}
            </div>
            <div className="flex-1 grid grid-cols-2 gap-3">
              <input
                placeholder="Nome da receita *"
                value={form.name}
                onChange={e => setField('name', e.target.value)}
                className="col-span-2 input-field"
              />
              <input
                placeholder="Categoria"
                value={form.category}
                onChange={e => setField('category', e.target.value)}
                className="input-field"
              />
              <input
                placeholder="Porções"
                type="number"
                min="1"
                value={form.servings}
                onChange={e => setField('servings', e.target.value)}
                className="input-field"
              />
            </div>
            <input ref={thumbRef} type="file" accept="image/*" className="hidden" onChange={handleThumb} />
          </div>

          <input
            placeholder="Descrição (opcional)"
            value={form.description}
            onChange={e => setField('description', e.target.value)}
            className="input-field w-full"
          />

          {/* Ingredients */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-harlem-orange font-bold text-xs uppercase tracking-widest">
                Ingredientes
              </label>
              <button onClick={addIngredient} className="flex items-center gap-1 text-xs text-harlem-yellow hover:text-white transition-colors">
                <Plus size={13} /> Adicionar
              </button>
            </div>
            <div className="space-y-2">
              {form.ingredients.map((ing, idx) => (
                <div key={ing.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    placeholder="Ingrediente"
                    value={ing.name}
                    onChange={e => setIngredient(idx, 'name', e.target.value)}
                    className="input-field col-span-4"
                  />
                  <input
                    placeholder="Qtd"
                    type="number"
                    value={ing.qty}
                    onChange={e => setIngredient(idx, 'qty', e.target.value)}
                    className="input-field col-span-2"
                  />
                  <select
                    value={ing.unit}
                    onChange={e => setIngredient(idx, 'unit', e.target.value)}
                    className="input-field col-span-2"
                  >
                    {['g', 'kg', 'ml', 'L', 'un', 'tbsp', 'tsp'].map(u => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                  <input
                    placeholder="Custo/un"
                    type="number"
                    step="0.01"
                    value={ing.unitCost}
                    onChange={e => setIngredient(idx, 'unitCost', e.target.value)}
                    className="input-field col-span-3"
                  />
                  <button
                    onClick={() => removeIngredient(idx)}
                    className="col-span-1 text-gray-600 hover:text-red-400 transition-colors flex justify-center"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preparation */}
          <div>
            <label className="block text-harlem-yellow font-bold text-xs uppercase tracking-widest mb-2">
              Modo de Preparo
            </label>
            <textarea
              placeholder="1. Primeiro passo&#10;2. Segundo passo&#10;..."
              value={form.preparation}
              onChange={e => setField('preparation', e.target.value)}
              rows={5}
              className="input-field w-full resize-none"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-harlem-yellow font-bold text-xs uppercase tracking-widest mb-2">
              Preço de Venda (R$)
            </label>
            <input
              placeholder="Ex: 52.00"
              type="number"
              step="0.01"
              value={form.salePrice}
              onChange={e => setField('salePrice', e.target.value)}
              className="input-field w-48"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-harlem-border">
          <button onClick={onClose} className="btn-ghost text-sm">Cancelar</button>
          <button onClick={handleSave} className="flex items-center gap-2 btn-primary text-sm">
            <Save size={15} />
            Salvar Receita
          </button>
        </div>
      </div>
    </div>
  )
}
