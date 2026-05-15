import { Printer, TrendingUp, TrendingDown, Minus } from 'lucide-react'

function calcTotal(ingredients) {
  return ingredients.reduce((sum, i) => sum + i.qty * i.unitCost, 0)
}

export default function CostTab({ recipe }) {
  const totalCost = calcTotal(recipe.ingredients)
  const salePrice = recipe.salePrice || 0
  const cmv = salePrice ? (totalCost / salePrice) * 100 : null
  const margin = salePrice ? salePrice - totalCost : null

  function cmvStatus(pct) {
    if (pct <= 35) return { label: 'Ótimo', color: 'text-green-400', bg: 'bg-green-900/30 border-green-700', Icon: TrendingDown }
    if (pct <= 45) return { label: 'Regular', color: 'text-yellow-400', bg: 'bg-yellow-900/30 border-yellow-700', Icon: Minus }
    return { label: 'Alto', color: 'text-red-400', bg: 'bg-red-900/30 border-red-700', Icon: TrendingUp }
  }

  const status = cmv ? cmvStatus(cmv) : null

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-5 no-print">
        <p className="text-gray-400 text-sm">Custo de mercadoria vendida (CMV)</p>
        <button onClick={() => window.print()} className="flex items-center gap-2 btn-primary text-sm">
          <Printer size={15} />
          Imprimir / PDF
        </button>
      </div>

      <div className="print-area space-y-5">
        {/* KPI cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <KpiCard label="Custo Total" value={`R$ ${totalCost.toFixed(2).replace('.', ',')}`} sub="por porção" accent="orange" />
          <KpiCard label="Preço de Venda" value={salePrice ? `R$ ${salePrice.toFixed(2).replace('.', ',')}` : '—'} sub="configurado" accent="yellow" />
          <KpiCard
            label="CMV"
            value={cmv ? `${cmv.toFixed(1)}%` : '—'}
            sub={status?.label ?? ''}
            accent={cmv ? (cmv <= 35 ? 'green' : cmv <= 45 ? 'yellow' : 'red') : 'gray'}
          />
          <KpiCard
            label="Margem Bruta"
            value={margin ? `R$ ${margin.toFixed(2).replace('.', ',')}` : '—'}
            sub="por venda"
            accent={margin && margin > 0 ? 'green' : 'red'}
          />
        </div>

        {/* CMV indicator */}
        {cmv && status && (
          <div className={`rounded-xl border px-5 py-4 flex items-center gap-3 ${status.bg}`}>
            <status.Icon size={20} className={status.color} />
            <div>
              <span className={`font-bold text-sm ${status.color}`}>CMV {cmv.toFixed(1)}% — {status.label}</span>
              <p className="text-gray-400 text-xs mt-0.5">
                {cmv <= 35 ? 'Custo dentro do ideal (≤ 35%).' : cmv <= 45 ? 'CMV acima do ideal. Revise fornecedores ou preço.' : 'CMV crítico. Reajuste de preço ou reformulação recomendada.'}
              </p>
            </div>
          </div>
        )}

        {/* Breakdown table */}
        <div className="bg-harlem-card rounded-2xl border border-harlem-border overflow-hidden">
          <div className="bg-harlem-orange/10 border-b border-harlem-border px-5 py-4">
            <span className="text-harlem-orange font-black text-sm uppercase tracking-widest">
              Composição de Custo
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-harlem-border text-gray-500 text-xs uppercase tracking-wide">
                  <th className="text-left px-5 py-3">Ingrediente</th>
                  <th className="text-right px-4 py-3">Qtd</th>
                  <th className="text-right px-4 py-3">Un.</th>
                  <th className="text-right px-4 py-3">Custo/Un</th>
                  <th className="text-right px-5 py-3">Total</th>
                  <th className="text-right px-5 py-3">% Custo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-harlem-border">
                {recipe.ingredients.map((ing, idx) => {
                  const line = ing.qty * ing.unitCost
                  const pct = totalCost > 0 ? (line / totalCost) * 100 : 0
                  return (
                    <tr key={ing.id ?? idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3 text-white font-medium">{ing.name}</td>
                      <td className="px-4 py-3 text-right text-gray-300">{ing.qty}</td>
                      <td className="px-4 py-3 text-right text-gray-400">{ing.unit}</td>
                      <td className="px-4 py-3 text-right text-gray-300">
                        R$ {ing.unitCost.toFixed(2).replace('.', ',')}
                      </td>
                      <td className="px-5 py-3 text-right text-harlem-yellow font-bold">
                        R$ {line.toFixed(2).replace('.', ',')}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 bg-harlem-border rounded-full h-1.5 overflow-hidden">
                            <div
                              className="h-full bg-harlem-orange rounded-full"
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                          <span className="text-gray-400 text-xs w-9 text-right">{pct.toFixed(0)}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-harlem-orange bg-harlem-orange/5">
                  <td className="px-5 py-4 text-harlem-orange font-black uppercase text-sm" colSpan={4}>
                    TOTAL
                  </td>
                  <td className="px-5 py-4 text-right text-harlem-yellow font-black text-base">
                    R$ {totalCost.toFixed(2).replace('.', ',')}
                  </td>
                  <td className="px-5 py-4 text-right text-gray-400 text-xs">100%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

function KpiCard({ label, value, sub, accent }) {
  const accents = {
    orange: 'text-harlem-orange border-harlem-orange/30',
    yellow: 'text-harlem-yellow border-harlem-yellow/30',
    green:  'text-green-400 border-green-700',
    red:    'text-red-400 border-red-700',
    gray:   'text-gray-400 border-harlem-border',
  }
  return (
    <div className={`bg-harlem-card rounded-xl border px-4 py-4 ${accents[accent] || accents.gray}`}>
      <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">{label}</p>
      <p className={`font-black text-xl leading-tight ${accents[accent]?.split(' ')[0]}`}>{value}</p>
      {sub && <p className="text-gray-500 text-xs mt-0.5">{sub}</p>}
    </div>
  )
}
