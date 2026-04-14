import { create } from 'zustand'
import * as authService from '../services/authService'

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: false,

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

  logout: () => {
    authService.logout()
    set({ user: null })
  },

  setUser: (user) => set({ user }),
}))
