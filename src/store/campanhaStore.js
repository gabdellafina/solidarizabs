import { create } from 'zustand'
import * as campanhaService from '../services/campanhaService'

export const useCampanhaStore = create((set, get) => ({
  campanhas: [],
  isLoading: false,

  fetchCampanhas: async () => {
    set({ isLoading: true })
    try {
      const campanhas = await campanhaService.getAll()
      set({ campanhas, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  getByOngId: (ongId) => get().campanhas.filter((c) => c.ongId === ongId),

  getAtivas: () => get().campanhas.filter((c) => c.ativa),

  create: async (data) => {
    const nova = await campanhaService.create(data)
    set((state) => ({ campanhas: [...state.campanhas, nova] }))
    return nova
  },

  update: async (id, data) => {
    const updated = await campanhaService.update(id, data)
    set((state) => ({
      campanhas: state.campanhas.map((c) => (c.id === id ? { ...c, ...updated } : c)),
    }))
    return updated
  },

  remove: async (id) => {
    await campanhaService.remove(id)
    set((state) => ({ campanhas: state.campanhas.filter((c) => c.id !== id) }))
  },

  toggleAtiva: async (id) => {
    const updated = await campanhaService.toggleAtiva(id)
    set((state) => ({
      campanhas: state.campanhas.map((c) => (c.id === id ? { ...c, ...updated } : c)),
    }))
  },
}))
