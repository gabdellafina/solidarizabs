import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Mail, MapPin, CheckCircle2, Smartphone, Download } from 'lucide-react'
import { useOngs } from '../hooks/useOngs'
import { useCampanhas } from '../hooks/useCampanhas'
import { getCategoriaStyle } from '../utils/helpers'
import { formatDate } from '../utils/formatters'
import { InstagramIcon, WhatsAppIcon } from '../components/ui/SocialIcons'
import CampanhaCard from '../components/cards/CampanhaCard'
import Button from '../components/ui/Button'

function QrCodeMock() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="white" rx="8" />
      <rect x="16" y="16" width="48" height="48" rx="4" fill="#1a1a2e" />
      <rect x="24" y="24" width="32" height="32" rx="2" fill="white" />
      <rect x="30" y="30" width="20" height="20" rx="1" fill="#1a1a2e" />
      <rect x="136" y="16" width="48" height="48" rx="4" fill="#1a1a2e" />
      <rect x="144" y="24" width="32" height="32" rx="2" fill="white" />
      <rect x="150" y="30" width="20" height="20" rx="1" fill="#1a1a2e" />
      <rect x="16" y="136" width="48" height="48" rx="4" fill="#1a1a2e" />
      <rect x="24" y="144" width="32" height="32" rx="2" fill="white" />
      <rect x="30" y="150" width="20" height="20" rx="1" fill="#1a1a2e" />
      <rect x="76" y="16" width="12" height="12" fill="#1a1a2e" />
      <rect x="100" y="16" width="12" height="12" fill="#1a1a2e" />
      <rect x="76" y="40" width="12" height="12" fill="#1a1a2e" />
      <rect x="112" y="40" width="12" height="12" fill="#1a1a2e" />
      <rect x="76" y="76" width="12" height="12" fill="#1a1a2e" />
      <rect x="100" y="76" width="12" height="12" fill="#1a1a2e" />
      <rect x="88" y="88" width="12" height="12" fill="#1a1a2e" />
      <rect x="112" y="88" width="12" height="12" fill="#1a1a2e" />
      <rect x="76" y="100" width="12" height="12" fill="#1a1a2e" />
      <rect x="100" y="100" width="12" height="12" fill="#1a1a2e" />
      <rect x="136" y="76" width="12" height="12" fill="#1a1a2e" />
      <rect x="160" y="76" width="12" height="12" fill="#1a1a2e" />
      <rect x="148" y="88" width="12" height="12" fill="#1a1a2e" />
      <rect x="136" y="136" width="12" height="12" fill="#1a1a2e" />
      <rect x="160" y="136" width="12" height="12" fill="#1a1a2e" />
      <rect x="148" y="148" width="12" height="12" fill="#1a1a2e" />
      <rect x="136" y="160" width="12" height="12" fill="#1a1a2e" />
      <rect x="172" y="160" width="12" height="12" fill="#1a1a2e" />
      <rect x="160" y="172" width="12" height="12" fill="#1a1a2e" />
    </svg>
  )
}

export default function OngDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getById } = useOngs()
  const { getByOngId } = useCampanhas()

  const ong = getById(id)
  const campanhas = ong ? getByOngId(ong.id).filter((c) => c.ativa) : []

  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (!ong) {
    return (
      <div className="pt-20 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">ONG não encontrada.</p>
          <Button variant="secondary" onClick={() => navigate('/projetos')}>Voltar aos projetos</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50/30">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header com foto */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
          <div className="h-48 md:h-56 overflow-hidden bg-gray-100">
            <img
              src={ong.foto}
              alt={ong.nome}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = `https://picsum.photos/seed/fallback${ong.id}/800/400` }}
            />
          </div>
          <div className="p-6">
            <h1 className="text-2xl font-extrabold text-gray-900">{ong.nome}</h1>
            <p className="text-sm text-gray-500 mt-1">
              Fundada em {formatDate(ong.criadoEm)} | {ong.cidade}, SP
            </p>
            <span className={`inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full border ${getCategoriaStyle(ong.categoria)}`}>
              {ong.categoria}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Sobre */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-3">Sobre nós</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{ong.descricao}</p>
          </div>

          {/* Apoie — QR Code para baixar o app */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-3">Apoie a ONG</h2>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 size={16} className="text-[#4C8BF5]" /> ONG verificada e segura
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Smartphone size={16} className="text-[#4C8BF5]" /> Doações pelo aplicativo
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
              <p className="text-xs font-semibold text-gray-700 mb-3">Baixe o app para realizar doações via Pix</p>
              <div className="w-32 h-32 mx-auto mb-3"><QrCodeMock /></div>
              <div className="flex flex-col gap-2">
                <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition-colors">
                  <Download size={14} /> Google Play
                </a>
                <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition-colors">
                  <Download size={14} /> App Store
                </a>
              </div>
            </div>
          </div>

          {/* Campanhas */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4">Campanhas em andamento</h2>
            {campanhas.length === 0 ? (
              <p className="text-gray-400 text-sm">Nenhuma campanha ativa no momento.</p>
            ) : (
              <div className="space-y-4">
                {campanhas.map((c) => <CampanhaCard key={c.id} campanha={c} />)}
              </div>
            )}
          </div>

          {/* Contato */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4">Entre em Contato</h2>
            <div className="space-y-3">
              {ong.email && (
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail size={16} className="text-blue-400 flex-shrink-0" /> {ong.email}
                </div>
              )}
              {ong.telefone && (
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <WhatsAppIcon size={16} className="text-green-500 flex-shrink-0" /> {ong.telefone}
                </div>
              )}
              {ong.instagram && (
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <InstagramIcon size={16} className="text-pink-500 flex-shrink-0" /> {ong.instagram}
                </div>
              )}
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={16} className="text-blue-400 flex-shrink-0" /> {ong.endereco}
              </div>
            </div>
          </div>
        </div>

        <button onClick={() => navigate('/projetos')} className="mt-6 text-sm text-[#4C8BF5] font-semibold hover:underline">
          ← Voltar aos projetos
        </button>
      </div>
    </div>
  )
}
