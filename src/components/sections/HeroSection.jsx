import { ArrowRight, MapPin, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useOngs } from '../../hooks/useOngs'
import Button from '../ui/Button'
import logoSvg from '../../assets/logo.svg'

export default function HeroSection() {
  const navigate = useNavigate()
  const { getApproved } = useOngs()
  const approvedCount = getApproved().length

  return (
    <section className="relative overflow-hidden bg-linear-to-br bg-w-300">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full opacity-30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#4C8BF5] text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-blue-100">
              <Heart size={12} className="fill-current" /> +{approvedCount} projetos na Baixada Santista
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-4">
              Solidariza<span className="text-[#4C8BF5]">BS</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 font-medium mb-2">
              Conectando boas intenções na Baixada Santista
            </p>
            <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
              Descubra ONGs próximas e faça a diferença
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" onClick={() => navigate('/projetos')}>
                Apoiar algum projeto <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate('/cadastro')}>
                Tenho uma instituição
              </Button>
            </div>
          </div>

          {/* Ilustração */}
          <div className="hidden md:flex justify-center">
            <div className="relative">
              <img src={logoSvg} alt="SolidarizaBS" className="w-90" />
              <div className="absolute -top-2 right-0 bg-white rounded-xl shadow-lg p-2.5 flex items-center gap-2 text-xs font-bold text-gray-700 animate-bounce-slow">
                <MapPin size={14} className="text-[#efc880]" /> Santos
              </div>
              <div className="absolute bottom-8 right-3 bg-white rounded-xl shadow-lg p-2.5 flex items-center gap-2 text-xs font-bold text-gray-700 animate-bounce-slow">
                <MapPin size={14} className="text-[#aae378]" /> Praia Grande
              </div>
              <div className="absolute -bottom-2 left-0 bg-white rounded-xl shadow-lg p-2.5 flex items-center gap-2 text-xs font-bold text-gray-700 animate-bounce-slow">
                <MapPin size={14} className="text-[#4C8BF5]" /> Mongaguá
              </div>
              <div className="absolute top-5 left-1 bg-white rounded-xl shadow-lg p-2.5 flex items-center gap-2 text-xs font-bold text-gray-700 animate-bounce-slow">
                <MapPin size={14} className="text-[#bc82ee]" /> São Vicente
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
