import { create } from 'zustand'
import * as authService from '../services/authService'

// =============================================================================
// AUTH STORE
// =============================================================================
// Gerencia o estado de autenticação global.
//
// A função `restoreSession` deve ser chamada uma vez no App.jsx (useEffect)
// para verificar se há um token salvo e restaurar o usuário logado.
//
// Exemplo no App.jsx:
//   const { restoreSession } = useAuthStore()
//   useEffect(() => { restoreSession() }, [])
// =============================================================================

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: false,
  isRestoring: true, // true até verificar se há sessão salva

  // -------------------------------------------------------------------------
  // RESTAURAR SESSÃO (verificar token salvo ao carregar o app)
  // -------------------------------------------------------------------------
  restoreSession: async () => {
    const token = localStorage.getItem('solidarizabs_token')
    if (!token) {
      set({ isRestoring: false })
      return
    }

    try {
      const user = await authService.getMe()
      set({ user, isRestoring: false })
    } catch {
      // Token inválido ou expirado
      localStorage.removeItem('solidarizabs_token')
      set({ user: null, isRestoring: false })
    }
  },

  // -------------------------------------------------------------------------
  // LOGIN
  // -------------------------------------------------------------------------
  login: async (email, senha) => {
    set({ isLoading: true })
    try {
      const user = await authService.login(email, senha)
      set({ user, isLoading: false })
      return { success: true }
    } catch (err) {
      set({ isLoading: false })
      return { success: false, error: err.message }
    }
  },

  // -------------------------------------------------------------------------
  // REGISTER
  // -------------------------------------------------------------------------
  register: async (data, tipo) => {
    set({ isLoading: true })
    try {
      const user = await authService.register(data, tipo)
      set({ user, isLoading: false })
      return { success: true, user }
    } catch (err) {
      set({ isLoading: false })
      return { success: false, error: err.message }
    }
  },

  // -------------------------------------------------------------------------
  // LOGOUT
  // -------------------------------------------------------------------------
  logout: () => {
    authService.logout()
    set({ user: null })
  },

  setUser: (user) => set({ user }),
}))
