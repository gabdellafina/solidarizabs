import { Routes, Route } from 'react-router-dom'

// Pages públicas
import HomePage from '../pages/HomePage'
import ProjetosPage from '../pages/ProjetosPage'
import OngDetailPage from '../pages/OngDetailPage'
import CadastroPage from '../pages/CadastroPage'
import LoginPage from '../pages/LoginPage'

// Pages ONG
import OngDashboard from '../pages/ong/OngDashboard'
import OngCampanhas from '../pages/ong/OngCampanhas'
import OngPerfil from '../pages/ong/OngPerfil'

// Pages Admin
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminPendentes from '../pages/admin/AdminPendentes'
import AdminOngs from '../pages/admin/AdminOngs'
import AdminUsuarios from '../pages/admin/AdminUsuarios'
import AdminRelatorios from '../pages/admin/AdminRelatorios'

// Layouts
import AdminLayout from '../components/layout/AdminLayout'
import DashboardLayout from '../components/layout/DashboardLayout'

// Guards
import OngRoute from './OngRoute'
import AdminRoute from './AdminRoute'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<HomePage />} />
      <Route path="/projetos" element={<ProjetosPage />} />
      <Route path="/projetos/:id" element={<OngDetailPage />} />
      <Route path="/cadastro" element={<CadastroPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* ONG (protegida) */}
      <Route element={<OngRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/ong/dashboard" element={<OngDashboard />} />
          <Route path="/ong/campanhas" element={<OngCampanhas />} />
          <Route path="/ong/perfil" element={<OngPerfil />} />
        </Route>
      </Route>

      {/* Admin (protegida) */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/pendentes" element={<AdminPendentes />} />
          <Route path="/admin/ongs" element={<AdminOngs />} />
          <Route path="/admin/usuarios" element={<AdminUsuarios />} />
          <Route path="/admin/relatorios" element={<AdminRelatorios />} />
        </Route>
      </Route>
    </Routes>
  )
}
