import { useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useScrollTo } from '../../hooks/useScrollTo'
import { useClickOutside } from '../../hooks/useClickOutside'
import { useUiStore } from '../../store/uiStore'
import { getInitials } from '../../utils/helpers'
import LoginForm from '../forms/LoginForm'
import logoSvg from '../../assets/logo.svg'

export default function Header() {
  const { user, logout, isLogged, isAdmin, isOng } = useAuth()
  const { scrollTo } = useScrollTo()
  const navigate = useNavigate()
  const { loginDropdownOpen, mobileMenuOpen, toggleLoginDropdown, toggleMobileMenu, closeAll } = useUiStore()
  const dropdownRef = useRef(null)

  useClickOutside(dropdownRef, useCallback(() => {
    if (loginDropdownOpen) closeAll()
  }, [loginDropdownOpen, closeAll]))

  const handleNav = (path) => { closeAll(); navigate(path) }
  const handleScroll = (id) => { closeAll(); scrollTo(id) }
  const handleLogout = () => { logout(); closeAll(); navigate('/') }
  const getDashboardPath = () => isAdmin ? '/admin' : isOng ? '/ong/dashboard' : '/'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" onClick={closeAll} className="flex items-center gap-2">
          <img src={logoSvg} alt="SolidarizaBS" className="w-7 h-7" />
          <span className="font-extrabold text-lg tracking-tight text-gray-900">
            Solidariza<span className="text-[#4C8BF5]">BS</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {/* Ordem invertida: Projetos primeiro, depois Como Funciona */}
          <button onClick={() => handleScroll('projetos-preview')} className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#4C8BF5] rounded-lg hover:bg-blue-50 transition-colors hover:cursor-grab">Projetos</button>
          <button onClick={() => handleScroll('como-funciona')} className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#4C8BF5] rounded-lg hover:bg-blue-50 transition-colors hover:cursor-grab">Como Funciona</button>
          <button onClick={() => handleScroll('sobre')} className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#4C8BF5] rounded-lg hover:bg-blue-50 transition-colors hover:cursor-grab">Sobre</button>

          {isLogged ? (
            <div className="flex items-center gap-2 ml-2">
              <button onClick={() => handleNav(getDashboardPath())} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-50 text-[#4C8BF5] text-sm font-semibold hover:bg-blue-100 transition-colors">
                <div className="w-6 h-6 rounded-full bg-[#4C8BF5] text-white flex items-center justify-center text-xs font-bold">{getInitials(user.nome)}</div>
                {user.nome.split(' ')[0]}
              </button>
              <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Sair"><LogOut size={16} /></button>
            </div>
          ) : (
            <div className="relative ml-2" ref={dropdownRef}>
              <button onClick={toggleLoginDropdown} className="px-5 py-2 bg-[#4C8BF5] text-white text-sm font-bold rounded-xl hover:bg-[#3B7AE4] transition-colors shadow-md shadow-blue-200">
                Minha conta
              </button>
              {loginDropdownOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5">
                  <LoginForm />
                </div>
              )}
            </div>
          )}
        </nav>

        <button onClick={toggleMobileMenu} className="md:hidden p-2 text-gray-600">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2 animate-fade-in">
          {/* Ordem invertida no mobile também */}
          <button onClick={() => handleScroll('projetos-preview')} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-blue-50">Projetos</button>
          <button onClick={() => handleScroll('como-funciona')} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-blue-50">Como Funciona</button>
          <button onClick={() => handleScroll('sobre')} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-blue-50">Sobre</button>
          {isLogged ? (
            <>
              <button onClick={() => handleNav(getDashboardPath())} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-[#4C8BF5] rounded-lg hover:bg-blue-50">Dashboard</button>
              <button onClick={handleLogout} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-red-500 rounded-lg hover:bg-red-50">Sair</button>
            </>
          ) : (
            <>
              <button onClick={() => handleNav('/login')} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-[#4C8BF5] rounded-lg hover:bg-blue-50">Entrar</button>
              <button onClick={() => handleNav('/cadastro')} className="block w-full py-2.5 bg-[#4C8BF5] text-white font-bold rounded-xl text-sm text-center">Criar conta</button>
            </>
          )}
        </div>
      )}
    </header>
  )
}
