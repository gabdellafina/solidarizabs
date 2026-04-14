import { useEffect } from 'react'
import { useAuthStore } from './store/authStore'
import Header from './components/layout/Header'
import Spinner from './components/ui/Spinner'
import AppRoutes from './routes'

export default function App() {
  const { restoreSession, isRestoring } = useAuthStore()

  // Restaura sessão ao carregar o app (verifica token salvo)
  useEffect(() => {
    restoreSession()
  }, [restoreSession])

  // Mostra loading enquanto verifica sessão
  if (isRestoring) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <Spinner size={32} className="text-[#4C8BF5] mx-auto mb-3" />
          <p className="text-sm text-gray-400 font-medium">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <AppRoutes />
    </div>
  )
}
