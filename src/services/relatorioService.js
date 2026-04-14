import * as ongService from './ongService'
import * as campanhaService from './campanhaService'
import * as authService from './authService'

export const getDashboardStats = async () => {
  const ongs = await ongService.getAll()
  const campanhas = await campanhaService.getAll()
  const users = await authService.getUsers()

  const totalOngs = ongs.length
  const pendentes = ongs.filter((o) => o.status === 'pendente').length
  const aprovadas = ongs.filter((o) => o.status === 'aprovado').length
  const rejeitadas = ongs.filter((o) => o.status === 'rejeitado').length
  const totalUsers = users.length
  const totalCampanhas = campanhas.length
  const campanhasAtivas = campanhas.filter((c) => c.ativa).length
  const totalArrecadado = campanhas.reduce((sum, c) => sum + c.arrecadado, 0)
  const totalMeta = campanhas.reduce((sum, c) => sum + c.meta, 0)

  return {
    totalOngs,
    pendentes,
    aprovadas,
    rejeitadas,
    totalUsers,
    totalCampanhas,
    campanhasAtivas,
    totalArrecadado,
    totalMeta,
  }
}

export const getOngsPorCidade = async () => {
  const ongs = await ongService.getAll()
  const cidades = {}
  ongs.forEach((o) => {
    cidades[o.cidade] = (cidades[o.cidade] || 0) + 1
  })
  return Object.entries(cidades).map(([cidade, count]) => ({ cidade, count }))
}

export const getOngsPorCategoria = async () => {
  const ongs = await ongService.getAll()
  const categorias = {}
  ongs.forEach((o) => {
    categorias[o.categoria] = (categorias[o.categoria] || 0) + 1
  })
  return Object.entries(categorias).map(([categoria, count]) => ({ categoria, count }))
}

export const getCampanhasRanking = async () => {
  const campanhas = await campanhaService.getAll()
  const ongs = await ongService.getAll()

  return campanhas
    .filter((c) => c.arrecadado > 0)
    .sort((a, b) => b.arrecadado - a.arrecadado)
    .map((c) => ({
      ...c,
      ongNome: ongs.find((o) => o.id === c.ongId)?.nome || 'Desconhecida',
    }))
}
