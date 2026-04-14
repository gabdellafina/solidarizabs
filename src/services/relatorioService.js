import api from './api'
import * as ongService from './ongService'
import * as campanhaService from './campanhaService'
import * as authService from './authService'

// =============================================================================
// RELATÓRIO SERVICE
// =============================================================================
// Gera dados para dashboards e relatórios administrativos.
//
// MODO ATUAL: MOCK (calcula a partir dos outros services)
// PARA ATIVAR O BACKEND: o ideal é ter endpoints dedicados que façam
// as agregações diretamente no banco, evitando múltiplas requisições.
//
// ENDPOINTS ESPERADOS NO BACKEND:
//   GET /reports/dashboard       → stats gerais (total ongs, pendentes, arrecadado...)
//   GET /reports/ong/:id         → relatório de uma ONG específica
//   GET /reports/campanhas       → ranking de campanhas por arrecadação
//   GET /reports/ongs-por-cidade → contagem de ONGs por cidade
//   GET /reports/ongs-por-categoria → contagem por categoria
//
// FORMATO ESPERADO DE /reports/dashboard:
//   {
//     "totalOngs": number,
//     "pendentes": number,
//     "aprovadas": number,
//     "rejeitadas": number,
//     "totalUsers": number,
//     "totalCampanhas": number,
//     "campanhasAtivas": number,
//     "totalArrecadado": number,
//     "totalMeta": number
//   }
// =============================================================================

// ---------------------------------------------------------------------------
// STATS DO DASHBOARD (admin)
// ---------------------------------------------------------------------------
export const getDashboardStats = async () => {
  // >>> MOCK -----------------------------------------------------------------
  const ongs = await ongService.getAll()
  const campanhas = await campanhaService.getAll()
  const users = await authService.getUsers()

  return {
    totalOngs: ongs.length,
    pendentes: ongs.filter((o) => o.status === 'pendente').length,
    aprovadas: ongs.filter((o) => o.status === 'aprovado').length,
    rejeitadas: ongs.filter((o) => o.status === 'rejeitado').length,
    totalUsers: users.length,
    totalCampanhas: campanhas.length,
    campanhasAtivas: campanhas.filter((c) => c.ativa).length,
    totalArrecadado: campanhas.reduce((sum, c) => sum + c.arrecadado, 0),
    totalMeta: campanhas.reduce((sum, c) => sum + c.meta, 0),
  }
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/reports/dashboard')
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// ONGs POR CIDADE
// ---------------------------------------------------------------------------
export const getOngsPorCidade = async () => {
  // >>> MOCK -----------------------------------------------------------------
  const ongs = await ongService.getAll()
  const cidades = {}
  ongs.forEach((o) => {
    cidades[o.cidade] = (cidades[o.cidade] || 0) + 1
  })
  return Object.entries(cidades).map(([cidade, count]) => ({ cidade, count }))
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/reports/ongs-por-cidade')
  // return data   // espera-se [{ cidade, count }, ...]
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// ONGs POR CATEGORIA
// ---------------------------------------------------------------------------
export const getOngsPorCategoria = async () => {
  // >>> MOCK -----------------------------------------------------------------
  const ongs = await ongService.getAll()
  const categorias = {}
  ongs.forEach((o) => {
    categorias[o.categoria] = (categorias[o.categoria] || 0) + 1
  })
  return Object.entries(categorias).map(([categoria, count]) => ({ categoria, count }))
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/reports/ongs-por-categoria')
  // return data
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// RANKING DE CAMPANHAS
// ---------------------------------------------------------------------------
export const getCampanhasRanking = async () => {
  // >>> MOCK -----------------------------------------------------------------
  const campanhas = await campanhaService.getAll()
  const ongs = await ongService.getAll()

  return campanhas
    .filter((c) => c.arrecadado > 0)
    .sort((a, b) => b.arrecadado - a.arrecadado)
    .map((c) => ({
      ...c,
      ongNome: ongs.find((o) => o.id === c.ongId)?.nome || 'Desconhecida',
    }))
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/reports/campanhas')
  // return data   // espera-se array ordenado com campo ongNome incluído
  // --------------------------------------------------------------------------
}
