// import api from './api'
import { mockUsers } from '../data/mockUsers'

// ===== VERSÃO MOCK (substituir por API depois) =====

let users = [...mockUsers]

export const login = async (email, senha) => {
  // API: const { data } = await api.post('/auth/login', { email, senha })
  const user = users.find((u) => u.email === email && u.senha === senha)
  if (!user) throw new Error('E-mail ou senha incorretos')
  const { senha: _, ...userSemSenha } = user
  return userSemSenha
}

export const register = async (data, tipo) => {
  // API: const { data: res } = await api.post('/auth/register', { ...data, tipo })
  const exists = users.find((u) => u.email === (data.email || data.emailInst))
  if (exists) throw new Error('E-mail já cadastrado')

  const newUser = {
    id: users.length + 1,
    nome: data.nome || data.responsavel,
    email: data.email || data.emailInst,
    senha: data.senha,
    tipo,
    criadoEm: new Date().toISOString().split('T')[0],
  }
  users.push(newUser)
  const { senha: _, ...userSemSenha } = newUser
  return userSemSenha
}

export const getUsers = async () => {
  // API: const { data } = await api.get('/users')
  return users.map(({ senha, ...rest }) => rest)
}

export const logout = async () => {
  // API: await api.post('/auth/logout')
  localStorage.removeItem('solidarizabs_token')
}
