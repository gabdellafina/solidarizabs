import { useNavigate } from 'react-router-dom'
import { getCategoriaStyle } from '../../utils/helpers'

export default function OngCard({ ong }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/projetos/${ong.id}`)}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex-shrink-0"
    >
      {/* Foto da ONG */}
      <div className="h-36 overflow-hidden bg-gray-100">
        <img
          src={ong.foto}
          alt={ong.nome}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/fallback${ong.id}/400/300`
          }}
        />
      </div>

      {/* Conteúdo */}
      <div className="p-4">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getCategoriaStyle(ong.categoria)}`}>
          {ong.cidade}
        </span>

        <h3 className="font-bold text-gray-900 text-sm mt-2 leading-tight line-clamp-2">
          {ong.nome}
        </h3>

        <span
          className={`inline-block mt-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${getCategoriaStyle(ong.categoria)}`}
        >
          {ong.categoria}
        </span>

        <button className="mt-3 w-full py-2 text-xs font-bold text-[#4C8BF5] bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
          Conhecer
        </button>
      </div>
    </div>
  )
}
