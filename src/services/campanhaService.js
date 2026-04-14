// import api from './api'
import { mockCampanhas } from '../data/mockCampanhas'

let campanhas = [...mockCampanhas]

export const getAll = async () => {
  return [...campanhas]
}

export const getByOngId = async (ongId) => {
  return campanhas.filter((c) => c.ongId === ongId)
}

export const getById = async (id) => {
  const campanha = campanhas.find((c) => c.id === id)
  if (!campanha) throw new Error('Campanha não encontrada')
  return campanha
}

export const create = async (data) => {
  const nova = {
    id: campanhas.length + 1,
    ...data,
    arrecadado: 0,
    ativa: true,
    criadoEm: new Date().toISOString().split('T')[0],
  }
  campanhas.push(nova)
  return nova
}

export const update = async (id, data) => {
  campanhas = campanhas.map((c) => (c.id === id ? { ...c, ...data } : c))
  return campanhas.find((c) => c.id === id)
}

export const remove = async (id) => {
  campanhas = campanhas.filter((c) => c.id !== id)
}

export const toggleAtiva = async (id) => {
  campanhas = campanhas.map((c) =>
    c.id === id ? { ...c, ativa: !c.ativa } : c
  )
  return campanhas.find((c) => c.id === id)
}
