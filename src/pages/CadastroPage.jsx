import { useState, useEffect } from 'react'
import RegisterDoadorForm from '../components/forms/RegisterDoadorForm'
import RegisterOngForm from '../components/forms/RegisterOngForm'

export default function CadastroPage() {
  const [tipo, setTipo] = useState('doador')

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50/30 flex items-start justify-center">
      <div className="w-full max-w-lg mx-4 mt-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          {/* Tabs */}
          <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setTipo('doador')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                tipo === 'doador' ? 'bg-[#4C8BF5] text-white shadow-md' : 'text-gray-500'
              }`}
            >
              Conta pessoal
            </button>
            <button
              onClick={() => setTipo('ong')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                tipo === 'ong' ? 'bg-[#4C8BF5] text-white shadow-md' : 'text-gray-500'
              }`}
            >
              Tenho uma ONG
            </button>
          </div>

          {tipo === 'doador' ? <RegisterDoadorForm /> : <RegisterOngForm />}
        </div>
      </div>
    </div>
  )
}
