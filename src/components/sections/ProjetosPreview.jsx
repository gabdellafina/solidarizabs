import { useRef } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useOngs } from '../../hooks/useOngs'
import { useIntersection } from '../../hooks/useIntersection'
import OngCard from '../cards/OngCard'
import Button from '../ui/Button'

export default function ProjetosPreview() {
  const navigate = useNavigate()
  const { getApproved } = useOngs()
  const approved = getApproved()
  const { ref: sectionRef, isVisible } = useIntersection()
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (!scrollRef.current) return
    const amount = 280
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="projetos-preview"
      ref={sectionRef}
      className={`py-16 bg-gray-50/50 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Título + setas */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">+{approved.length} projetos</h2>
            <p className="text-gray-500 mt-1">por toda Baixada Santista</p>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#4C8BF5] transition-colors shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#4C8BF5] transition-colors shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carrossel horizontal */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {approved.map((ong) => (
            <div key={ong.id} className="snap-start w-[220px] md:w-[250px] shrink-0">
              <OngCard ong={ong} />
            </div>
          ))}
        </div>

        {/* Botão ver todos */}
        <div className="text-center mt-8">
          <Button className={'hover:cursor-grab'} onClick={() => navigate('/projetos')}>
            Ver todos os projetos <ArrowRight size={14} />
          </Button>
        </div>
      </div>

      {/* CSS para esconder scrollbar */}
      <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
    </section>
  )
}
