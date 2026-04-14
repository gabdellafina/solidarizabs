import { Search, Smartphone, Heart, Edit3, Shield, CheckCircle2 } from 'lucide-react'
import { useIntersection } from '../../hooks/useIntersection'

function StepCard({ step, icon: Icon, title, desc, color = 'blue' }) {
  const bgMap = { blue: 'bg-blue-100 group-hover:bg-[#4C8BF5]', green: 'bg-green-100 group-hover:bg-green-500' }
  const iconMap = { blue: 'text-[#4C8BF5] group-hover:text-white', green: 'text-green-600 group-hover:text-white' }
  const badgeMap = { blue: 'bg-blue-50 text-[#4C8BF5]', green: 'bg-green-50 text-green-600' }

  return (
    <div className="text-center group">
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors ${bgMap[color]}`}>
        <Icon className={`w-7 h-7 transition-colors ${iconMap[color]}`} />
      </div>
      <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-extrabold text-sm mb-3 ${badgeMap[color]}`}>
        {step}
      </div>
      <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm">{desc}</p>
    </div>
  )
}

export default function ComoFuncionaSection() {
  const { ref: ref1, isVisible: v1 } = useIntersection()
  const { ref: ref2, isVisible: v2 } = useIntersection()

  return (
    <section id="como-funciona" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Como doar */}
        <div ref={ref1} className={`transition-all duration-700 ${v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Como doar</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard step={1} icon={Search} title="Conheça as ONGs" desc="Explore ONGs da Baixada Santista por cidade, categoria ou busca." />
            <StepCard step={2} icon={Smartphone} title="Baixe o App" desc="Baixe o aplicativo para acessar doações via Pix de forma rápida." />
            <StepCard step={3} icon={Heart} title="Faça a doação" desc="Escolha uma campanha e doe via Pix pelo app de forma segura." />
          </div>
        </div>

        {/* Como cadastrar ONG */}
        <div ref={ref2} className={`mt-20 transition-all duration-700 ${v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Como cadastrar sua ONG</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard step={1} icon={Edit3} title="Crie sua conta" desc="Preencha o formulário com os dados da sua instituição em 3 etapas simples." color="green" />
            <StepCard step={2} icon={Shield} title="Chave Pix ativa" desc="Tenha certeza que sua chave Pix esteja ativa para receber doações." color="green" />
            <StepCard step={3} icon={CheckCircle2} title="Pronto!" desc="Após aprovação do administrador, sua ONG estará visível na plataforma." color="green" />
          </div>
        </div>
      </div>
    </section>
  )
}
