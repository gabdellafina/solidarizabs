import { NavLink, Outlet } from 'react-router-dom'
import { BarChart3, Building2, Clock, Users, Layers } from 'lucide-react'
import clsx from 'clsx'

const links = [
  { to: '/admin', icon: BarChart3, label: 'Dashboard', end: true },
  { to: '/admin/pendentes', icon: Clock, label: 'Pendentes' },
  { to: '/admin/ongs', icon: Building2, label: 'ONGs' },
  { to: '/admin/usuarios', icon: Users, label: 'Usuários' },
  { to: '/admin/relatorios', icon: Layers, label: 'Relatórios' },
]

export default function AdminLayout() {
  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50/30">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Painel Administrativo</h1>
        <p className="text-gray-500 text-sm mb-6">Gerencie ONGs, usuários e relatórios</p>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 overflow-x-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                clsx(
                  'px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5',
                  isActive ? 'bg-white text-[#4C8BF5] shadow-sm' : 'text-gray-500 hover:text-gray-700'
                )
              }
            >
              <link.icon size={14} />
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Conteúdo da rota filha */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
