import { useEffect } from 'react'
import { Search } from 'lucide-react'
import { useOngs } from '../hooks/useOngs'
import Sidebar from '../components/layout/Sidebar'
import OngCard from '../components/cards/OngCard'

export default function ProjetosPage() {
  const { getFiltered } = useOngs()
  const filtered = getFiltered()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50/30">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-8">Projetos</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <Sidebar />
          </div>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Search size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">
                  Nenhuma ONG encontrada com os filtros selecionados.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filtered.map((ong) => (
                  <OngCard key={ong.id} ong={ong} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
