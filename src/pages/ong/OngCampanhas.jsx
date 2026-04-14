import { useState } from 'react'
import { Edit3, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../hooks/useAuth'
import { useOngs } from '../../hooks/useOngs'
import { useCampanhas } from '../../hooks/useCampanhas'
import { formatCurrency } from '../../utils/formatters'
import { pct } from '../../utils/helpers'
import ProgressBar from '../../components/ui/ProgressBar'
import Badge from '../../components/ui/Badge'
import CampanhaForm from '../../components/forms/CampanhaForm'

export default function OngCampanhas() {
  const { user } = useAuth()
  const { getByUserId } = useOngs()
  const { getByOngId, remove } = useCampanhas()
  const [editData, setEditData] = useState(null)

  const myOng = getByUserId(user?.id)
  const myCampanhas = myOng ? getByOngId(myOng.id) : []

  const handleDelete = async (id) => {
    await remove(id)
    toast.success('Campanha removida.')
  }

  if (!myOng) return <p className="text-gray-400 text-sm">ONG não encontrada.</p>

  return (
    <div>
      {/* Form criar/editar */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4">
          {editData ? 'Editar Campanha' : 'Nova Campanha'}
        </h2>
        <CampanhaForm
          ongId={myOng.id}
          editData={editData}
          onDone={() => setEditData(null)}
        />
      </div>

      {/* Lista */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 mb-4">Suas Campanhas ({myCampanhas.length})</h2>

        {myCampanhas.length === 0 ? (
          <p className="text-gray-400 text-sm">Nenhuma campanha criada ainda.</p>
        ) : (
          <div className="space-y-3">
            {myCampanhas.map((c) => (
              <div key={c.id} className="border border-gray-100 rounded-xl p-4 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-gray-900">{c.titulo}</h3>
                    <Badge className={c.ativa ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}>
                      {c.ativa ? 'Ativa' : 'Encerrada'}
                    </Badge>
                  </div>
                  <p className="text-gray-500 text-xs mt-1">{c.descricao}</p>
                  <div className="mt-2">
                    <ProgressBar value={c.arrecadado} max={c.meta} />
                    <p className="text-xs text-gray-400 mt-1">
                      {formatCurrency(c.arrecadado)} / {formatCurrency(c.meta)} ({pct(c.arrecadado, c.meta)}%)
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => setEditData(c)}
                    className="p-2 bg-blue-50 text-[#4C8BF5] rounded-lg hover:bg-blue-100 transition-colors"
                    title="Editar"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                    title="Remover"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
