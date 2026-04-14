import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import LoginForm from '../components/forms/LoginForm'

export default function LoginPage() {
  const { isLogged, isAdmin, isOng } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isLogged) {
      if (isAdmin) navigate('/admin')
      else if (isOng) navigate('/ong/dashboard')
      else navigate('/')
    }
  }, [isLogged, isAdmin, isOng, navigate])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50/30 flex items-start justify-center">
      <div className="w-full max-w-sm mx-4 mt-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
