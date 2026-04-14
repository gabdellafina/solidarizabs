import logoSvg from '../../assets/logo.svg'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <img src={logoSvg} alt="SolidarizaBS" className="w-6 h-6" />
          <span className="font-bold text-white">SolidarizaBS</span>
        </div>
        <p className="text-sm">Conectando boas intenções na Baixada Santista</p>
        <p className="text-xs mt-4">© 2026 SolidarizaBS — Projeto acadêmico — FATEC Praia Grande</p>
      </div>
    </footer>
  )
}
