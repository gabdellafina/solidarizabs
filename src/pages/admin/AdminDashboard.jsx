import { Building2, Clock, CheckCircle2, Users, DollarSign } from 'lucide-react'
import { useOngs } from '../../hooks/useOngs'
import { useCampanhas } from '../../hooks/useCampanhas'
import { formatCurrency } from '../../utils/formatters'
import StatCard from '../../components/cards/StatCard'

export default function AdminDashboard() {
  const { ongs, getPending, getApproved } = useOngs()
  const { campanhas } = useCampanhas()

  const totalArrecadado = campanhas.reduce((a, c) => a + c.arrecadado, 0)

  return (
    <div>
      <h2 className="font-bold text-gray-900 mb-4">Visão Geral</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard icon={Building2} label="ONGs Total" value={ongs.length} />
        <StatCard icon={Clock} label="Pendentes" value={getPending().length} iconColor="text-yellow-500" />
        <StatCard icon={CheckCircle2} label="Aprovadas" value={getApproved().length} iconColor="text-green-500" />
        <StatCard icon={Users} label="Campanhas" value={campanhas.length} />
        <StatCard icon={DollarSign} label="Arrecadado" value={formatCurrency(totalArrecadado)} />
      </div>
    </div>
  )
}
