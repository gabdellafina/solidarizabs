import api, { uploadFile } from './api'
import { mockOngs } from '../data/mockOngs'

// =============================================================================
// ONG SERVICE
// =============================================================================
// Gerencia CRUD de ONGs, aprovação/rejeição, e upload de foto.
//
// MODO ATUAL: MOCK (dados locais em memória)
// PARA ATIVAR O BACKEND:
//   1. Descomente os blocos "// >>> BACKEND"
//   2. Comente ou remova os blocos "// >>> MOCK"
//
// ENDPOINTS ESPERADOS NO BACKEND:
//   GET    /ongs                → lista ONGs aprovadas (público)
//   GET    /ongs/all            → lista TODAS as ONGs (admin, com auth)
//   GET    /ongs/:id            → detalhes de uma ONG (público)
//   GET    /ongs/me             → ONG do usuário logado (auth, tipo=ong)
//   POST   /ongs                → cadastrar ONG (auth, tipo=ong)
//   PUT    /ongs/:id            → atualizar ONG (auth, dono ou admin)
//   DELETE /ongs/:id            → remover ONG (auth, admin)
//   PATCH  /ongs/:id/approve    → aprovar ONG (auth, admin)
//   PATCH  /ongs/:id/reject     → rejeitar ONG (auth, admin)
//   GET    /ongs/admin/pending  → listar pendentes (auth, admin)
//   POST   /ongs/:id/foto       → upload foto da ONG (multipart/form-data)
//
// FORMATO DO BODY PARA POST /ongs:
//   {
//     "nome": "string",
//     "descricao": "string",
//     "categoria": "string",
//     "cidade": "string",
//     "endereco": "string",
//     "cnpj": "string",
//     "pixChave": "string",
//     "pixTipo": "string",
//     "email": "string",
//     "telefone": "string",
//     "instagram": "string"
//   }
//
// A foto deve ser enviada separadamente via POST /ongs/:id/foto (FormData).
// =============================================================================

let ongs = [...mockOngs]

// ---------------------------------------------------------------------------
// LISTAR TODAS (admin)
// ---------------------------------------------------------------------------
export const getAll = async () => {
  // >>> MOCK -----------------------------------------------------------------
  return [...ongs]
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/ongs/all')
  // return data   // espera-se um array de ONGs
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// LISTAR APROVADAS (público)
// ---------------------------------------------------------------------------
export const getApproved = async () => {
  // >>> MOCK -----------------------------------------------------------------
  return ongs.filter((o) => o.status === 'aprovado')
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/ongs')
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// BUSCAR POR ID (público)
// ---------------------------------------------------------------------------
export const getById = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  const ong = ongs.find((o) => o.id === Number(id))
  if (!ong) throw new Error('ONG não encontrada')
  return ong
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get(`/ongs/${id}`)
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// BUSCAR ONG DO USUÁRIO LOGADO
// ---------------------------------------------------------------------------
export const getByUserId = async (userId) => {
  // >>> MOCK -----------------------------------------------------------------
  return ongs.find((o) => o.userId === userId) || null
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/ongs/me')
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// LISTAR PENDENTES (admin)
// ---------------------------------------------------------------------------
export const getPending = async () => {
  // >>> MOCK -----------------------------------------------------------------
  return ongs.filter((o) => o.status === 'pendente')
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/ongs/admin/pending')
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// CRIAR ONG
// ---------------------------------------------------------------------------
// Chamado após o register do usuário tipo 'ong'.
// O campo "foto" aqui recebe uma URL (mock) ou será enviado via uploadFoto().
// ---------------------------------------------------------------------------
export const create = async (data) => {
  // >>> MOCK -----------------------------------------------------------------
  const newOng = {
    id: ongs.length + 1,
    ...data,
    status: 'pendente',
    criadoEm: new Date().toISOString().split('T')[0],
  }
  ongs.push(newOng)
  return newOng
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data: res } = await api.post('/ongs', {
  //   nome: data.nome,
  //   descricao: data.descricao,
  //   categoria: data.categoria,
  //   cidade: data.cidade,
  //   endereco: data.endereco,
  //   cnpj: data.cnpj,
  //   pixChave: data.pixChave,
  //   pixTipo: data.pixTipo,
  //   email: data.email,
  //   telefone: data.telefone,
  //   instagram: data.instagram || '',
  // })
  //
  // // Se tiver arquivo de foto, envia separadamente:
  // // if (fotoFile) {
  // //   await uploadFoto(res.id, fotoFile)
  // // }
  //
  // return res
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// UPLOAD DE FOTO DA ONG
// ---------------------------------------------------------------------------
// Usar após criar a ONG, enviando o arquivo como multipart/form-data.
//
// Exemplo de uso no RegisterOngForm:
//   const ong = await ongService.create(ongData)
//   if (fotoFile) {
//     await ongService.uploadFoto(ong.id, fotoFile)
//   }
// ---------------------------------------------------------------------------
export const uploadFoto = async (ongId, file) => {
  // >>> MOCK -----------------------------------------------------------------
  // No mock, converte para data URL e salva direto
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      ongs = ongs.map((o) => o.id === ongId ? { ...o, foto: reader.result } : o)
      resolve({ url: reader.result })
    }
    reader.readAsDataURL(file)
  })
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await uploadFile(`/ongs/${ongId}/foto`, file)
  // return data   // espera-se { url: "https://..." }
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// ATUALIZAR ONG
// ---------------------------------------------------------------------------
export const update = async (id, data) => {
  // >>> MOCK -----------------------------------------------------------------
  ongs = ongs.map((o) => (o.id === id ? { ...o, ...data } : o))
  return ongs.find((o) => o.id === id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data: res } = await api.put(`/ongs/${id}`, data)
  // return res
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// APROVAR ONG (admin)
// ---------------------------------------------------------------------------
export const approve = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  ongs = ongs.map((o) => (o.id === id ? { ...o, status: 'aprovado' } : o))
  return ongs.find((o) => o.id === id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.patch(`/ongs/${id}/approve`)
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// REJEITAR ONG (admin)
// ---------------------------------------------------------------------------
export const reject = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  ongs = ongs.map((o) => (o.id === id ? { ...o, status: 'rejeitado' } : o))
  return ongs.find((o) => o.id === id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.patch(`/ongs/${id}/reject`)
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// REMOVER ONG (admin)
// ---------------------------------------------------------------------------
export const remove = async (id) => {
  // >>> MOCK -----------------------------------------------------------------
  ongs = ongs.filter((o) => o.id !== id)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // await api.delete(`/ongs/${id}`)
  // --------------------------------------------------------------------------
}
