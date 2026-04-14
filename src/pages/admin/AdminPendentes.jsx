import { CheckCircle2, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useOngs } from '../../hooks/useOngs'
import Button from '../../components/ui/Button'

export default function AdminPendentes() {
  const { getPending, approveOng, rejectOng } = useOngs()
  const pendentes = getPending()

  const handleApprove = async (id) => {
    await approveOng(id)
    toast.success('ONG aprovada!')
  }

  const handleReject = async (id) => {
    await rejectOng(id)
    toast.error('ONG rejeitada.')
  }

  return (
    <div>
      <h2 className="font-bold text-gray-900 mb-4">ONGs Pendentes de Aprovação</h2>

      {pendentes.length === 0 ? (
        <div className="text-center py-12">
          <CheckCircle2 size={48} className="mx-auto text-green-300 mb-3" />
          <p className="text-gray-500">Nenhuma ONG pendente!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {pendentes.map((ong) => (
            <div key={ong.id} className="border border-gray-100 rounded-xl p-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900">{ong.nome}</h3>
                  <p className="text-xs text-gray-500">
                    {ong.cidade} · {ong.categoria} · CNPJ: {ong.cnpj}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {ong.descricao?.slice(0, 120)}...
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button size="sm" variant="success" onClick={() => handleApprove(ong.id)}>
                    <CheckCircle2 size={14} /> Aprovar
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleReject(ong.id)}>
                    <XCircle size={14} /> Rejeitar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
