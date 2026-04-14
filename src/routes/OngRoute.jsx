import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function OngRoute() {
  const { isLogged, isOng } = useAuth()

  if (!isLogged) return <Navigate to="/login" replace />
  if (!isOng) return <Navigate to="/" replace />

  return <Outlet />
}
