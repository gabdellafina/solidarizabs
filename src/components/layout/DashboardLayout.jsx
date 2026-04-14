import { NavLink, Outlet } from 'react-router-dom'
import { BarChart3, Layers, Settings } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../../hooks/useAuth'
import { useOngs } from '../../hooks/useOngs'
import Badge from '../ui/Badge'

const links = [
  { to: '/ong/dashboard', icon: BarChart3, label: 'Dashboard', end: true },
  { to: '/ong/campanhas', icon: Layers, label: 'Campanhas' },
  { to: '/ong/perfil', icon: Settings, label: 'Perfil' },
]

export default function DashboardLayout() {
  const { user } = useAuth()
  const { getByUserId } = useOngs()
  const myOng = getByUserId(user?.id)

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50/30">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Dashboard ONG</h1>
            <p className="text-gray-500 text-sm">{myOng?.nome || 'Sua organização'}</p>
          </div>
          {myOng && <Badge status={myOng.status}>{myOng.status === 'aprovado' ? 'Aprovada' : myOng.status === 'pendente' ? 'Pendente' : 'Rejeitada'}</Badge>}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                clsx(
                  'px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5',
                  isActive ? 'bg-white text-[#4C8BF5] shadow-sm' : 'text-gray-500 hover:text-gray-700'
                )
              }
            >
              <link.icon size={14} />
              {link.label}
            </NavLink>
          ))}
        </div>

        <Outlet />
      </div>
    </div>
  )
}
