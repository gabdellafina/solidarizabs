import { useIntersection } from '../../hooks/useIntersection'

const EQUIPE = [
  'Anthony Fernandes',
  'Gabriela Mendes',
  'Guilherme Almeida',
  'Guilherme Pereira',
  'Julio Anselmo',
]

export default function SobreSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section
      id="sobre"
      ref={ref}
      className={`py-16 bg-gray-50/50 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Sobre Nós</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          O SolidarizaBS é um sistema multiplataforma desenvolvido por estudantes do curso de
          Desenvolvimento de Software Multiplataforma da FATEC Praia Grande. Nosso objetivo é
          centralizar, divulgar e apoiar as Organizações da Sociedade Civil (OSCs) da região da
          Baixada Santista.
        </p>
        <p className="text-gray-600 leading-relaxed mb-8">
          Acreditamos que a tecnologia pode fortalecer o capital social regional, conectando
          doadores a causas importantes e ampliando a visibilidade das organizações que fazem a
          diferença na nossa comunidade.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {EQUIPE.map((name) => (
            <span
              key={name}
              className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 border border-gray-200 shadow-sm"
            >
              {name}
            </span>
          ))}
        </div>

        <p className="text-xs text-gray-400 mt-6">
          FATEC Praia Grande — Prof.ª Me. Eulaliane Gonçalves — 2026
        </p>
      </div>
    </section>
  )
}
