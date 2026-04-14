import { Clock, Layers, CheckCircle2, DollarSign, TrendingUp } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useOngs } from '../../hooks/useOngs'
import { useCampanhas } from '../../hooks/useCampanhas'
import { formatCurrency } from '../../utils/formatters'
import StatCard from '../../components/cards/StatCard'
import CampanhaCard from '../../components/cards/CampanhaCard'

export default function OngDashboard() {
  const { user } = useAuth()
  const { getByUserId } = useOngs()
  const { getByOngId } = useCampanhas()

  const myOng = getByUserId(user?.id)
  const myCampanhas = myOng ? getByOngId(myOng.id) : []
  const ativas = myCampanhas.filter((c) => c.ativa)
  const totalArrecadado = myCampanhas.reduce((a, c) => a + c.arrecadado, 0)
  const totalMeta = myCampanhas.reduce((a, c) => a + c.meta, 0)

  return (
    <div>
      {/* Aviso pendente */}
      {myOng?.status === 'pendente' && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 mb-6 flex items-start gap-3">
          <Clock size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-yellow-800 text-sm">Aguardando aprovação</h3>
            <p className="text-yellow-700 text-xs mt-1">
              Sua ONG será analisada por um administrador. Enquanto isso, você pode preparar suas campanhas.
            </p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Layers} label="Campanhas" value={myCampanhas.length} />
        <StatCard icon={CheckCircle2} label="Ativas" value={ativas.length} />
        <StatCard icon={DollarSign} label="Arrecadado" value={formatCurrency(totalArrecadado)} />
        <StatCard icon={TrendingUp} label="Meta Total" value={formatCurrency(totalMeta)} />
      </div>

      {/* Campanhas recentes */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 mb-4">Campanhas recentes</h2>
        {myCampanhas.length === 0 ? (
          <p className="text-gray-400 text-sm">Nenhuma campanha criada ainda. Vá em "Campanhas" para criar uma.</p>
        ) : (
          <div className="space-y-3">
            {myCampanhas.slice(0, 5).map((c) => (
              <CampanhaCard key={c.id} campanha={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
