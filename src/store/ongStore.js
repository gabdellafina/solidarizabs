import { create } from 'zustand'
import * as ongService from '../services/ongService'

export const useOngStore = create((set, get) => ({
  ongs: [],
  isLoading: false,

  filtros: {
    cidades: [],
    categorias: [],
    search: '',
  },

  // Carrega todas as ONGs
  fetchOngs: async () => {
    set({ isLoading: true })
    try {
      const ongs = await ongService.getAll()
      set({ ongs, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  // Getters derivados
  getApproved: () => get().ongs.filter((o) => o.status === 'aprovado'),

  getPending: () => get().ongs.filter((o) => o.status === 'pendente'),

  getFiltered: () => {
    const { ongs, filtros } = get()
    return ongs.filter((o) => {
      if (o.status !== 'aprovado') return false
      if (filtros.cidades.length && !filtros.cidades.includes(o.cidade)) return false
      if (filtros.categorias.length && !filtros.categorias.includes(o.categoria)) return false
      if (filtros.search && !o.nome.toLowerCase().includes(filtros.search.toLowerCase())) return false
      return true
    })
  },

  getById: (id) => get().ongs.find((o) => o.id === Number(id)),

  getByUserId: (userId) => get().ongs.find((o) => o.userId === userId),

  // Filtros
  setFiltros: (filtros) => set((state) => ({ filtros: { ...state.filtros, ...filtros } })),

  toggleCidade: (cidade) =>
    set((state) => ({
      filtros: {
        ...state.filtros,
        cidades: state.filtros.cidades.includes(cidade)
          ? state.filtros.cidades.filter((c) => c !== cidade)
          : [...state.filtros.cidades, cidade],
      },
    })),

  toggleCategoria: (categoria) =>
    set((state) => ({
      filtros: {
        ...state.filtros,
        categorias: state.filtros.categorias.includes(categoria)
          ? state.filtros.categorias.filter((c) => c !== categoria)
          : [...state.filtros.categorias, categoria],
      },
    })),

  clearFiltros: () => set({ filtros: { cidades: [], categorias: [], search: '' } }),

  // CRUD
  createOng: async (data) => {
    const newOng = await ongService.create(data)
    set((state) => ({ ongs: [...state.ongs, newOng] }))
    return newOng
  },

  updateOng: async (id, data) => {
    const updated = await ongService.update(id, data)
    set((state) => ({ ongs: state.ongs.map((o) => (o.id === id ? updated : o)) }))
    return updated
  },

  approveOng: async (id) => {
    await ongService.approve(id)
    set((state) => ({
      ongs: state.ongs.map((o) => (o.id === id ? { ...o, status: 'aprovado' } : o)),
    }))
  },

  rejectOng: async (id) => {
    await ongService.reject(id)
    set((state) => ({
      ongs: state.ongs.map((o) => (o.id === id ? { ...o, status: 'rejeitado' } : o)),
    }))
  },
}))
