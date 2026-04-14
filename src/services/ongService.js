// import api from './api'
import { mockOngs } from '../data/mockOngs'

let ongs = [...mockOngs]

export const getAll = async () => {
  // API: const { data } = await api.get('/ongs')
  return [...ongs]
}

export const getApproved = async () => {
  // API: const { data } = await api.get('/ongs?status=aprovado')
  return ongs.filter((o) => o.status === 'aprovado')
}

export const getById = async (id) => {
  // API: const { data } = await api.get(`/ongs/${id}`)
  const ong = ongs.find((o) => o.id === Number(id))
  if (!ong) throw new Error('ONG não encontrada')
  return ong
}

export const getByUserId = async (userId) => {
  return ongs.find((o) => o.userId === userId) || null
}

export const getPending = async () => {
  // API: const { data } = await api.get('/ongs/admin/pending')
  return ongs.filter((o) => o.status === 'pendente')
}

export const create = async (data) => {
  // API: const { data: res } = await api.post('/ongs', data)
  const newOng = {
    id: ongs.length + 1,
    ...data,
    status: 'pendente',
    criadoEm: new Date().toISOString().split('T')[0],
  }
  ongs.push(newOng)
  return newOng
}

export const update = async (id, data) => {
  // API: const { data: res } = await api.put(`/ongs/${id}`, data)
  ongs = ongs.map((o) => (o.id === id ? { ...o, ...data } : o))
  return ongs.find((o) => o.id === id)
}

export const approve = async (id) => {
  // API: await api.patch(`/ongs/${id}/approve`)
  ongs = ongs.map((o) => (o.id === id ? { ...o, status: 'aprovado' } : o))
  return ongs.find((o) => o.id === id)
}

export const reject = async (id) => {
  // API: await api.patch(`/ongs/${id}/reject`)
  ongs = ongs.map((o) => (o.id === id ? { ...o, status: 'rejeitado' } : o))
  return ongs.find((o) => o.id === id)
}

export const remove = async (id) => {
  // API: await api.delete(`/ongs/${id}`)
  ongs = ongs.filter((o) => o.id !== id)
}
