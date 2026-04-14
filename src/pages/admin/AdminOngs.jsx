import { CheckCircle2, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useOngs } from '../../hooks/useOngs'
import { getCategoriaStyle } from '../../utils/helpers'
import Badge from '../../components/ui/Badge'

export default function AdminOngs() {
  const { ongs, approveOng, rejectOng } = useOngs()

  return (
    <div>
      <h2 className="font-bold text-gray-900 mb-4">Todas as ONGs ({ongs.length})</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Nome</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Cidade</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Categoria</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Status</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Ações</th>
            </tr>
          </thead>
          <tbody>
            {ongs.map((ong) => (
              <tr key={ong.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 font-medium text-gray-900">{ong.nome}</td>
                <td className="py-3 text-gray-600">{ong.cidade}</td>
                <td className="py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getCategoriaStyle(ong.categoria)}`}>
                    {ong.categoria}
                  </span>
                </td>
                <td className="py-3">
                  <Badge status={ong.status}>{ong.status}</Badge>
                </td>
                <td className="py-3">
                  <div className="flex gap-1">
                    {ong.status !== 'aprovado' && (
                      <button
                        onClick={async () => { await approveOng(ong.id); toast.success('Aprovada!') }}
                        className="p-1.5 bg-green-50 text-green-500 rounded-lg hover:bg-green-100"
                        title="Aprovar"
                      >
                        <CheckCircle2 size={12} />
                      </button>
                    )}
                    {ong.status !== 'rejeitado' && (
                      <button
                        onClick={async () => { await rejectOng(ong.id); toast.error('Rejeitada.') }}
                        className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"
                        title="Rejeitar"
                      >
                        <XCircle size={12} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
