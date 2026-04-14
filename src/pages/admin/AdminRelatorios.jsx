import { useOngs } from '../../hooks/useOngs'
import { useCampanhas } from '../../hooks/useCampanhas'
import { formatCurrency } from '../../utils/formatters'
import { getCategoriaStyle, pct } from '../../utils/helpers'
import { CATEGORIAS } from '../../utils/constants'
import ProgressBar from '../../components/ui/ProgressBar'

export default function AdminRelatorios() {
  const { ongs } = useOngs()
  const { campanhas } = useCampanhas()

  // Campanhas rankeadas
  const ranking = campanhas
    .filter((c) => c.arrecadado > 0)
    .sort((a, b) => b.arrecadado - a.arrecadado)
    .map((c) => ({
      ...c,
      ongNome: ongs.find((o) => o.id === c.ongId)?.nome || 'Desconhecida',
    }))

  // ONGs por cidade
  const porCidade = Object.entries(
    ongs.reduce((acc, o) => {
      acc[o.cidade] = (acc[o.cidade] || 0) + 1
      return acc
    }, {})
  ).map(([cidade, count]) => ({ cidade, count }))

  // ONGs por categoria
  const porCategoria = CATEGORIAS.filter((cat) =>
    ongs.some((o) => o.categoria === cat.nome)
  ).map((cat) => ({
    ...cat,
    count: ongs.filter((o) => o.categoria === cat.nome).length,
  }))

  return (
    <div>
      <h2 className="font-bold text-gray-900 mb-4">Relatórios</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Ranking de campanhas */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-3">Doações por Campanha</h3>
          <div className="space-y-3">
            {ranking.map((c) => (
              <div key={c.id} className="border border-gray-100 rounded-xl p-3">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <p className="text-xs font-bold text-gray-900">{c.titulo}</p>
                    <p className="text-[10px] text-gray-500">{c.ongNome}</p>
                  </div>
                  <span className="text-xs font-bold text-[#4C8BF5]">
                    {formatCurrency(c.arrecadado)}
                  </span>
                </div>
                <ProgressBar value={c.arrecadado} max={c.meta} />
              </div>
            ))}
          </div>
        </div>

        {/* Distribuição */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-3">ONGs por Cidade</h3>
          <div className="space-y-2 mb-6">
            {porCidade.map(({ cidade, count }) => (
              <div key={cidade} className="flex items-center justify-between border border-gray-100 rounded-xl p-3">
                <span className="text-sm font-medium text-gray-900">{cidade}</span>
                <span className="text-xs font-bold bg-blue-50 text-[#4C8BF5] px-2 py-0.5 rounded-full">
                  {count}
                </span>
              </div>
            ))}
          </div>

          <h3 className="text-sm font-bold text-gray-700 mb-3">ONGs por Categoria</h3>
          <div className="space-y-2">
            {porCategoria.map(({ nome, cor, count }) => (
              <div key={nome} className="flex items-center justify-between border border-gray-100 rounded-xl p-3">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cor}`}>
                  {nome}
                </span>
                <span className="text-xs font-bold text-gray-600">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
