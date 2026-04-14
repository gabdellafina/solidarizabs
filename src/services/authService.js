import api from './api'
import { mockUsers } from '../data/mockUsers'

// =============================================================================
// AUTH SERVICE
// =============================================================================
// Este serviço gerencia autenticação (login, registro, logout).
//
// MODO ATUAL: MOCK (dados locais em memória)
// PARA ATIVAR O BACKEND:
//   1. Descomente os blocos "// >>> BACKEND" abaixo de cada função
//   2. Comente ou remova os blocos "// >>> MOCK"
//   3. Garanta que o backend está rodando e VITE_API_URL está configurado no .env
//
// ENDPOINTS ESPERADOS NO BACKEND:
//   POST   /auth/register   → { nome, email, senha, tipo } → { user, token }
//   POST   /auth/login      → { email, senha }             → { user, token }
//   POST   /auth/logout      → (header Authorization)       → { message }
//   GET    /auth/me          → (header Authorization)       → { user }
//   POST   /auth/refresh     → (header Authorization)       → { token }
//   GET    /users            → (header Authorization)       → { users[] }
//
// O backend deve retornar JWT no campo "token".
// O frontend armazena o token em localStorage('solidarizabs_token').
// =============================================================================

// Cópia local dos mocks (mutável, simula banco de dados)
let users = [...mockUsers]

// ---------------------------------------------------------------------------
// LOGIN
// ---------------------------------------------------------------------------
export const login = async (email, senha) => {
  // >>> MOCK (remover quando backend estiver pronto) -------------------------
  const user = users.find((u) => u.email === email && u.senha === senha)
  if (!user) throw new Error('E-mail ou senha incorretos')
  const { senha: _, ...userSemSenha } = user
  // Simula token
  localStorage.setItem('solidarizabs_token', `mock_token_${user.id}`)
  return userSemSenha
  // --------------------------------------------------------------------------

  // >>> BACKEND (descomentar quando backend estiver pronto) -------------------
  // const { data } = await api.post('/auth/login', { email, senha })
  // localStorage.setItem('solidarizabs_token', data.token)
  // return data.user
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// REGISTER
// ---------------------------------------------------------------------------
// O parâmetro "tipo" pode ser: 'doador' | 'ong'
// Para tipo 'ong', os dados adicionais da ONG (nome, cnpj, etc.)
// devem ser enviados separadamente via ongService.create()
// ---------------------------------------------------------------------------
export const register = async (data, tipo) => {
  // >>> MOCK -----------------------------------------------------------------
  const emailToCheck = data.email || data.emailInst
  const exists = users.find((u) => u.email === emailToCheck)
  if (exists) throw new Error('E-mail já cadastrado')

  const newUser = {
    id: users.length + 1,
    nome: data.nome || data.responsavel,
    email: emailToCheck,
    senha: data.senha,
    tipo,
    criadoEm: new Date().toISOString().split('T')[0],
  }
  users.push(newUser)
  const { senha: _, ...userSemSenha } = newUser
  localStorage.setItem('solidarizabs_token', `mock_token_${newUser.id}`)
  return userSemSenha
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const payload = {
  //   nome: data.nome || data.responsavel,
  //   email: data.email || data.emailInst,
  //   senha: data.senha,
  //   tipo,                         // 'doador' ou 'ong'
  //   nascimento: data.nascimento,  // apenas para doador
  // }
  // const { data: res } = await api.post('/auth/register', payload)
  // localStorage.setItem('solidarizabs_token', res.token)
  // return res.user
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// LOGOUT
// ---------------------------------------------------------------------------
export const logout = async () => {
  // >>> MOCK -----------------------------------------------------------------
  localStorage.removeItem('solidarizabs_token')
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // try {
  //   await api.post('/auth/logout')
  // } catch {
  //   // Ignora erro — o importante é limpar o token local
  // } finally {
  //   localStorage.removeItem('solidarizabs_token')
  // }
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// GET ME (buscar dados do usuário logado pelo token)
// ---------------------------------------------------------------------------
// Usar no App.jsx para restaurar sessão ao recarregar a página:
//
//   useEffect(() => {
//     const token = localStorage.getItem('solidarizabs_token')
//     if (token) {
//       authService.getMe().then(user => setUser(user)).catch(() => logout())
//     }
//   }, [])
//
// ---------------------------------------------------------------------------
export const getMe = async () => {
  // >>> MOCK -----------------------------------------------------------------
  const token = localStorage.getItem('solidarizabs_token')
  if (!token) throw new Error('Não autenticado')
  const id = parseInt(token.replace('mock_token_', ''))
  const user = users.find((u) => u.id === id)
  if (!user) throw new Error('Usuário não encontrado')
  const { senha: _, ...userSemSenha } = user
  return userSemSenha
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/auth/me')
  // return data.user
  // --------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// GET USERS (admin)
// ---------------------------------------------------------------------------
export const getUsers = async () => {
  // >>> MOCK -----------------------------------------------------------------
  return users.map(({ senha, ...rest }) => rest)
  // --------------------------------------------------------------------------

  // >>> BACKEND --------------------------------------------------------------
  // const { data } = await api.get('/users')
  // return data.users   // ou data, dependendo do formato do backend
  // --------------------------------------------------------------------------
}
