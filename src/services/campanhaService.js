import api from './api'
import { mockCampanhas } from '../data/mockCampanhas'

// =============================================================================
// CAMPANHA SERVICE
// =============================================================================
// Gerencia CRUD de campanhas vinculadas a ONGs.
//
// MODO ATUAL: MOCK
// PARA ATIVAR O BACKEND: mesma lógica dos outros services.
//
// ENDPOINTS ESPERADOS NO BACKEND:
//   GET    /campaigns              → lista todas campanhas (público)
//   GET    /campaigns/:id          → detalhes (público)
//   GET    /campaigns?ongId=X      → campanhas de uma ONG (público)
//   POST   /campaigns              → criar (auth, tipo=ong, body: { ongId, titulo, descricao, meta })
//   PUT    /campaigns/:id          → atualizar (auth, dono ou admin)
//   DELETE /campaigns/:id          → remover (auth, dono ou admin)
//   PATCH  /campaigns/:id/toggle   → ativar/desativar (auth, dono ou admin)
//
// FORMATO DO BODY PARA POST /campaigns:
//   {
//     "ongId": number,
//     "titulo": "string",
//     "descricao": "string",
//     "meta": number
//   }
//
// O backend deve inicializar arrecadado=0 e ativa=true automaticamente.
// =============================================================================

let campanhas = [...mockCampanhas]

// ---------------------------------------------------------------------------
// LISTAR TODAS
// ---------------------------------------------------------------------------
export const getAll = async () => {
  // >>> MOCK -----------------------------------------------------------------
  return [...campanhas]
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/campaigns')
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// LISTAR POR ONG
// ---------------------------------------------------------------------------
export const getByOngId = async (ongId) => {
  // >>> MOCK -----------------------------------------------------------------
  return campanhas.filter((c) => c.ongId === ongId)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get(`/campaigns?ongId=${ongId}`)
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// BUSCAR POR ID
// ---------------------------------------------------------------------------
export const getById = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  const campanha = campanhas.find((c) => c.id === id)
  if (!campanha) throw new Error('Campanha não encontrada')
  return campanha
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get(`/campaigns/${id}`)
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// CRIAR CAMPANHA
// ---------------------------------------------------------------------------
export const create = async (data) => {
  // >>> MOCK -----------------------------------------------------------------
  const nova = {
    id: campanhas.length + 1,
    ...data,
    arrecadado: 0,
    ativa: true,
    criadoEm: new Date().toISOString().split('T')[0],
  }
  campanhas.push(nova)
  return nova
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data: res } = await api.post('/campaigns', {
  //   ongId: data.ongId,
  //   titulo: data.titulo,
  //   descricao: data.descricao,
  //   meta: Number(data.meta),
  // })
  // return res
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// ATUALIZAR CAMPANHA
// ---------------------------------------------------------------------------
export const update = async (id, data) => {
  // >>> MOCK -----------------------------------------------------------------
  campanhas = campanhas.map((c) => (c.id === id ? { ...c, ...data } : c))
  return campanhas.find((c) => c.id === id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data: res } = await api.put(`/campaigns/${id}`, {
  //   titulo: data.titulo,
  //   descricao: data.descricao,
  //   meta: Number(data.meta),
  // })
  // return res
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// REMOVER CAMPANHA
// ---------------------------------------------------------------------------
export const remove = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  campanhas = campanhas.filter((c) => c.id !== id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // await api.delete(`/campaigns/${id}`)
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// ATIVAR / DESATIVAR CAMPANHA
// ---------------------------------------------------------------------------
export const toggleAtiva = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  campanhas = campanhas.map((c) =>
    c.id === id ? { ...c, ativa: !c.ativa } : c
  )
  return campanhas.find((c) => c.id === id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.patch(`/campaigns/${id}/toggle`)
  // return data
  // --------------------------------------------------------------------------
}
