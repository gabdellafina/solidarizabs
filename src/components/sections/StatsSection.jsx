import { Building2, Users, Heart, TrendingUp } from 'lucide-react'
import { useOngs } from '../../hooks/useOngs'
import { useCampanhas } from '../../hooks/useCampanhas'
import { formatCurrency } from '../../utils/formatters'
import { useIntersection } from '../../hooks/useIntersection'
import StatCard from '../cards/StatCard'

export default function StatsSection() {
  const { getApproved } = useOngs()
  const { campanhas, getAtivas } = useCampanhas()
  const { ref, isVisible } = useIntersection()

  const approved = getApproved()
  const cidades = [...new Set(approved.map((o) => o.cidade))].length
  const totalArrecadado = campanhas.reduce((a, c) => a + c.arrecadado, 0)

  return (
    <section
      ref={ref}
      className={`py-12 bg-white transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Building2} label="ONGs Cadastradas" value={approved.length} />
          <StatCard icon={Users} label="Cidades Atendidas" value={cidades} />
          <StatCard icon={Heart} label="Campanhas Ativas" value={getAtivas().length} />
          <StatCard icon={TrendingUp} label="Já Arrecadado" value={formatCurrency(totalArrecadado)} />
        </div>
      </div>
    </section>
  )
}
