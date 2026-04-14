import { useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import AppRoutes from './routes'

export default function App() {
  const location = useLocation()

  // Páginas que NÃO devem mostrar o Footer (ele já está dentro da HomePage)
  // Header aparece em TODAS as páginas
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <AppRoutes />
    </div>
  )
}
