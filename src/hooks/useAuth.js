import { useAuthStore } from '../store/authStore'
import { USER_TIPOS } from '../utils/constants'

export const useAuth = () => {
  const { user, login, logout, register, isLoading, isRestoring } = useAuthStore()

  return {
    user,
    login,
    logout,
    register,
    isLoading,
    isRestoring,
    isLogged: !!user,
    isAdmin: user?.tipo === USER_TIPOS.ADMIN,
    isOng: user?.tipo === USER_TIPOS.ONG,
    isDoador: user?.tipo === USER_TIPOS.DOADOR,
  }
}
