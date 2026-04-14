import { Search } from 'lucide-react'
import { useOngStore } from '../../store/ongStore'
import { CIDADES, CATEGORIAS } from '../../utils/constants'
import Button from '../ui/Button'

export default function Sidebar() {
  const { filtros, toggleCidade, toggleCategoria, setFiltros, clearFiltros } = useOngStore()
  const hasFilters = filtros.cidades.length > 0 || filtros.categorias.length > 0 || filtros.search

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-20">
      {/* Busca */}
      <div className="mb-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={filtros.search}
            onChange={(e) => setFiltros({ search: e.target.value })}
            placeholder="Buscar ONG..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-[#4C8BF5]"
          />
        </div>
      </div>

      {/* Cidade */}
      <div className="mb-5">
        <h3 className="font-bold text-sm text-gray-900 mb-2">Cidade</h3>
        <div className="space-y-1.5 max-h-44 overflow-y-auto">
          {CIDADES.map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-[#4C8BF5]">
              <input
                type="checkbox"
                checked={filtros.cidades.includes(c)}
                onChange={() => toggleCidade(c)}
                className="rounded border-gray-300 accent-[#4C8BF5]"
              />
              {c}
            </label>
          ))}
        </div>
      </div>

      {/* Categoria */}
      <div>
        <h3 className="font-bold text-sm text-gray-900 mb-2">Tipo de causa</h3>
        <div className="space-y-1.5">
          {CATEGORIAS.map((c) => (
            <label key={c.nome} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-[#4C8BF5]">
              <input
                type="checkbox"
                checked={filtros.categorias.includes(c.nome)}
                onChange={() => toggleCategoria(c.nome)}
                className="rounded border-gray-300 accent-[#4C8BF5]"
              />
              {c.nome}
            </label>
          ))}
        </div>
      </div>

      {hasFilters && (
        <Button variant="danger" size="sm" className="w-full mt-4" onClick={clearFiltros}>
          Limpar filtros
        </Button>
      )}
    </div>
  )
}
